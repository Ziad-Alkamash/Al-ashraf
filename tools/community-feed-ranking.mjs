const HOUR = 60 * 60 * 1000;

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, Number(value) || 0));
}

function engagement(post) {
  return Math.max(0,
    (Number(post.likes) || 0) +
    (Number(post.comments) || 0) * 2.2 +
    (Number(post.shares) || 0) * 3 +
    (Number(post.saves) || 0) * 1.6 +
    (Number(post.poll?.total) || 0) * 1.4
  );
}

function balancedScore(post, { now, followed, affinity }) {
  const ageHours = Math.max(0, (now - (Number(post.createdAt) || now)) / HOUR);
  const activity = engagement(post);
  const freshness = Math.exp(-ageHours / 72);
  const engagementScore = 1 - Math.exp(-activity / 16);
  const velocity = 1 - Math.exp(-(activity / (ageHours + 4)) / 3.5);
  const followsAuthor = followed.has(post.uid);
  const categoryAffinity = clamp((Number(affinity[post.category]) || 0) / 5);
  const hasUsefulContext = !!(post.reference || post.tags?.length || post.poll);
  const hasMeaningfulText = String(post.content || '').trim().length >= 80;
  const quality = (hasUsefulContext ? 0.55 : 0) + (hasMeaningfulText ? 0.45 : 0);

  return freshness * 0.36 + engagementScore * 0.2 + velocity * 0.16 +
    (followsAuthor ? 0.17 : 0) + categoryAffinity * 0.08 + quality * 0.03;
}

/** Rank a recent candidate pool and diversify authors without hiding their posts. */
export function rankCommunityFeed(posts, {
  preference = 'balanced', followedAuthors = [], categoryAffinity = {}, now = Date.now(),
  authorLimit = 2, pageSize = 12
} = {}) {
  const followed = new Set(followedAuthors);
  const candidates = posts.map((post, index) => ({
    post,
    index,
    score: preference === 'popular'
      ? engagement(post)
      : preference === 'latest'
        ? Number(post.createdAt) || 0
        : balancedScore(post, { now, followed, affinity: categoryAffinity })
  })).sort((a, b) => b.score - a.score ||
    (Number(b.post.createdAt) || 0) - (Number(a.post.createdAt) || 0) || a.index - b.index);

  if (preference !== 'balanced') return candidates.map(item => item.post);

  const ranked = [], remaining = candidates.slice(), authorCounts = new Map();
  while (remaining.length) {
    const nextIndex = remaining.findIndex(item => (authorCounts.get(item.post.uid) || 0) < authorLimit);
    const [next] = remaining.splice(nextIndex < 0 ? 0 : nextIndex, 1);
    ranked.push(next.post);
    authorCounts.set(next.post.uid, (authorCounts.get(next.post.uid) || 0) + 1);
    if (ranked.length >= pageSize && remaining.length) {
      const pageAuthors = new Set(ranked.slice(-pageSize).map(post => post.uid));
      if ([...remaining].some(item => !pageAuthors.has(item.post.uid))) {
        const diverseIndex = remaining.findIndex(item => !pageAuthors.has(item.post.uid));
        if (diverseIndex > 0) remaining.splice(0, 0, ...remaining.splice(diverseIndex, 1));
      }
    }
  }
  return ranked;
}
