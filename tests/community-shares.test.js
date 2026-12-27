const { test } = require('node:test');
const assert = require('node:assert/strict');

test('old shares expand the original content and deduplicate reads', async () => {
  const { hydratePostShares } = await import('../tools/community-shared-previews.mjs');
  const calls=[];
  const posts=await hydratePostShares([{id:'a',content:'caption',sharedPost:{id:'x',name:'old'}},{id:'b',sharedPost:{id:'x'}}], async id=>{
    calls.push(id); return {id,name:'Author',content:'Original'};
  });
  assert.equal(posts[0].content,'caption');
  assert.equal(posts[0].sharedPost.content,'Original');
  assert.equal(posts[1].sharedPost.name,'Author');
  assert.deepEqual(calls,['x']);
});

test('deleted originals and share cycles are safe without nested share chains', async () => {
  const { hydratePostShares } = await import('../tools/community-shared-previews.mjs');
  const [missing,cycle]=await hydratePostShares([{id:'a',sharedPost:{id:'missing'}},{id:'b',sharedPost:{id:'x'}}],async id=>id==='x'?{id:'x',content:'text',sharedPost:{id:'b'}}:null);
  assert.equal(missing.sharedPost.unavailable,true);
  assert.equal(cycle.sharedPost.unavailable,true);
  assert.equal(cycle.sharedPost.sharedPost,undefined);
});
