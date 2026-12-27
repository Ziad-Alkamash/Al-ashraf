// Resolve the current profile photo for each author, including older posts.
export async function hydratePostAvatars(posts, readProfile) {
  const authors = [...new Set(posts.map(post => post.uid).filter(Boolean))];
  const profiles = new Map();
  for (let i = 0; i < authors.length; i += 12) {
    const batch = authors.slice(i, i + 12);
    const results = await Promise.all(batch.map(uid => readProfile(uid).catch(() => null)));
    batch.forEach((uid, index) => profiles.set(uid, results[index]));
  }
  return posts.map(post => {
    const profile = profiles.get(post.uid);
    // An existing profile with no photo means the user removed it.
    return { ...post, avatar: profile ? (profile.avatar || '') : (post.avatar || '') };
  });
}
