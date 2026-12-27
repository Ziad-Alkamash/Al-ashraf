// Expand live originals for shared posts without following cycles or unbounded chains.
export async function hydratePostShares(posts, readPost, maxDepth = 3) {
  const reads = new Map();
  const load = id => {
    if (!reads.has(id)) reads.set(id, Promise.resolve().then(() => readPost(id)).catch(() => null));
    return reads.get(id);
  };
  async function expand(post, depth, seen) {
    const id = post.sharedPost?.id;
    if (!id) return post;
    if (depth >= maxDepth || seen.has(id) || !/^[A-Za-z0-9_-]{1,128}$/.test(id)) {
      return { ...post, sharedPost: { id, unavailable:true } };
    }
    const original = await load(id);
    if (!original || typeof original.content !== 'string') {
      return { ...post, sharedPost: { id, unavailable:true } };
    }
    return { ...post, sharedPost: await expand(original, depth + 1, new Set([...seen, id])) };
  }
  return Promise.all(posts.map(post => expand(post, 0, new Set([post.id]))));
}
