// Resolve shared posts to one original post. Never render a nested share chain.
export async function hydratePostShares(posts, readPost, maxDepth = 3) {
  const reads = new Map();
  const load = id => {
    if (!reads.has(id)) reads.set(id, Promise.resolve().then(() => readPost(id)).catch(() => null));
    return reads.get(id);
  };
  async function resolve(post, depth, seen) {
    const id = post.sharedPost?.id;
    if (!id) return post;
    if (depth >= maxDepth || seen.has(id) || !/^[A-Za-z0-9_-]{1,128}$/.test(id)) return { id, unavailable:true };
    const original = await load(id);
    if (!original || typeof original.content !== 'string') return { id, unavailable:true };
    return resolve(original, depth + 1, new Set([...seen, id]));
  }
  return Promise.all(posts.map(async post => {
    if (!post.sharedPost?.id) return post;
    return { ...post, sharedPost: await resolve(post, 0, new Set([post.id])) };
  }));
}
