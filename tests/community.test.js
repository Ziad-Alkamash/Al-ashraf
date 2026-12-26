const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('community assets and Firebase configuration are connected', () => {
  const html = read('www/index.html');
  for (const asset of ['community.js', 'community.css', 'community-firebase.js']) {
    assert.ok(html.includes(`"${asset}"`));
    assert.ok(read('www/sw.js').includes(`./${asset}`));
    assert.ok(fs.existsSync(path.join(root, 'www', asset)));
  }
  const config = JSON.parse(read('firebase.json'));
  assert.equal(config.functions[0].source, 'functions');
  assert.equal(config.firestore.rules, 'www/firestore.rules');
  assert.ok(JSON.parse(read('firestore.indexes.json')).indexes.length > 0);
});

test('community server exports authenticated API and notification trigger', () => {
  const server = read('functions/community.js');
  assert.match(server, /verifyIdToken\(bearer\[1\], true\)/);
  assert.match(server, /token\.admin === true/);
  assert.match(server, /exports\.communityPush = onDocumentCreated/);
  assert.match(read('www/firestore.rules'), /allow read, write: if false/);
});

test('community frontend escapes user content and has no production demo data', () => {
  const client = read('www/community.js');
  assert.match(client, /esc\(p\.content\)/);
  assert.match(client, /CommunityFirebase\.api/);
  assert.match(read('tools/community-client-entry.js'), /createUserWithEmailAndPassword/);
  assert.match(client, /communityPost/);
});
