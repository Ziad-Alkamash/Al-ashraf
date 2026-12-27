const { test } = require('node:test');
const assert = require('node:assert/strict');

test('posts use the current profile photo, including old posts and repeated authors', async () => {
  const { hydratePostAvatars } = await import('../tools/community-author-avatars.mjs');
  const calls = [];
  const posts = [{uid:'a',avatar:''},{uid:'a',avatar:'old'},{uid:'b',avatar:'old'}];
  const result = await hydratePostAvatars(posts, async uid => {
    calls.push(uid);
    return {avatar:uid === 'a' ? 'current' : ''};
  });
  assert.deepEqual(result.map(p => p.avatar), ['current','current','']);
  assert.deepEqual(calls, ['a','b']);
  assert.equal(posts[0].avatar, '');
});

test('a failed profile lookup leaves the stored photo available', async () => {
  const { hydratePostAvatars } = await import('../tools/community-author-avatars.mjs');
  const result = await hydratePostAvatars([{uid:'a',avatar:'saved'}], async () => { throw Error('offline'); });
  assert.equal(result[0].avatar, 'saved');
});
