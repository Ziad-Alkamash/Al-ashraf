const { onRequest } = require('firebase-functions/v2/https');
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { getMessaging } = require('firebase-admin/messaging');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue, FieldPath } = require('firebase-admin/firestore');
const { getStorage } = require('firebase-admin/storage');
const { randomUUID } = require('node:crypto');
const sharp = require('sharp');

initializeApp();
const db = getFirestore();
const col = name => db.collection('community' + name);
const cats = ['quran', 'hadith', 'azkar', 'thought', 'story', 'benefit', 'qa', 'advice'];
const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
const str = (v, max, required = false) => {
  if (typeof v !== 'string' || v.length > max || (required && !v.trim())) fail(400, 'بيانات غير صالحة');
  return v.trim();
};
const id = v => { if (typeof v !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(v)) fail(400, 'معرّف غير صالح'); return v; };
const pair = (a, b) => `${id(a)}_${id(b)}`;
const now = () => Date.now();
const admin = token => token.admin === true;
const publicProfile = (uid, p) => ({ uid, name: p.name, username: p.username, bio: p.bio || '', avatar: p.avatar || '', createdAt: p.createdAt, posts: p.posts || 0, followers: p.followers || 0, following: p.following || 0 });
const notify = (tx, uid, actor, type, postId, commentId = '') => {
  if (uid === actor) return;
  tx.set(col('Notifications').doc(), { uid, actor, type, postId, commentId, createdAt: now(), read: false });
};
const notifyMentions = async (text, actor, postId = '', commentId = '') => {
  const usernames = [...new Set([...String(text || '').matchAll(/@([a-z0-9_]{3,24})/gi)].map(m => m[1].toLowerCase()))].slice(0, 10);
  for (const username of usernames) {
    const name = await col('Names').doc(username).get();
    if (name.exists && name.data().uid !== actor) await col('Notifications').add({ uid: name.data().uid, actor, type: 'mention', postId, commentId, createdAt: now(), read: false });
  }
};
const allowedOrigins = new Set(['https://almushaf-alashraf-b284b.web.app', 'https://almushaf-alashraf-b284b.firebaseapp.com', 'http://localhost', 'https://localhost', 'capacitor://localhost']);

exports.communityApi = onRequest({ region: 'us-central1', timeoutSeconds: 60, memory: '512MiB' }, async (req, res) => {
  const origin = req.get('origin');
  if (origin && !allowedOrigins.has(origin) && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return res.status(403).json({ error: 'Origin denied' });
  if (origin) { res.set('Access-Control-Allow-Origin', origin); res.set('Vary', 'Origin'); }
  res.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const bearer = /^Bearer (.+)$/.exec(req.get('authorization') || '');
    if (!bearer) fail(401, 'سجّل الدخول أولًا');
    let token;
    try { token = await getAuth().verifyIdToken(bearer[1], true); } catch (_) { fail(401, 'انتهت الجلسة، حاول مجددًا'); }
    if (token.firebase?.sign_in_provider === 'anonymous') fail(403, 'سجّل حسابًا للمشاركة في المجتمع');
    const uid = token.uid;
    const b = req.body || {};
    const action = b.action;
    if (typeof action !== 'string') fail(400, 'عملية غير معروفة');
    const profileRef = col('Profiles').doc(uid);
    const profileSnap = await profileRef.get();
    const profile = profileSnap.data();
    const ban = await col('Bans').doc(uid).get();
    if (ban.exists && ban.data().active && !admin(token)) fail(403, 'الحساب موقوف في المجتمع');
    let result;
    if (action === 'profileSave') {
      const name = str(b.name, 60, true), username = str(b.username, 24, true).toLowerCase();
      if (!/^[a-z0-9_]{3,24}$/.test(username)) fail(400, 'اسم المستخدم من 3 إلى 24 حرفًا إنجليزيًا أو رقمًا أو _');
      const bio = str(b.bio || '', 200);
      await db.runTransaction(async tx => {
        const old = await tx.get(profileRef), claim = await tx.get(col('Names').doc(username));
        if (claim.exists && claim.data().uid !== uid) fail(409, 'اسم المستخدم مستخدم');
        const prev = old.data() || {};
        if (prev.username && prev.username !== username) tx.delete(col('Names').doc(prev.username));
        tx.set(col('Names').doc(username), { uid });
        tx.set(profileRef, { ...prev, name, username, bio, createdAt: prev.createdAt || now(), posts: prev.posts || 0, followers: prev.followers || 0, following: prev.following || 0, avatar: prev.avatar || '' });
      });
      result = publicProfile(uid, (await profileRef.get()).data());
    } else {
      if (!profile) fail(409, 'أنشئ ملف المجتمع أولًا');
      if (action === 'me') result = { profile: publicProfile(uid, profile), admin: admin(token) };
      else if (action === 'postGet') {
        const doc = await col('Posts').doc(id(b.id)).get();
        if (!doc.exists) fail(404, 'المنشور غير موجود');
        if ((await col('Blocks').doc(pair(uid, doc.data().uid)).get()).exists) fail(403, 'المستخدم محظور');
        const [like, saved, vote] = await Promise.all([col('Likes').doc(pair(uid, doc.id)).get(), col('Bookmarks').doc(pair(uid, doc.id)).get(), doc.data().poll ? col('PollVotes').doc(pair(uid, doc.id)).get() : Promise.resolve({ exists: false })]);
        result = { id: doc.id, ...doc.data(), liked: like.exists, saved: saved.exists, pollVote: vote.exists ? vote.data().option : null };
      } else if (action === 'connections') {
        const target = id(b.uid);
        if(target!==uid) fail(403,'يمكنك عرض قوائم حسابك فقط');
        const [followers, following] = await Promise.all([
          col('Follows').where('target', '==', target).limit(100).get(),
          col('Follows').where('uid', '==', target).limit(100).get()
        ]);
        const profiles = async ids => {
          const refs = [...new Set(ids)].map(n => col('Profiles').doc(n));
          if (!refs.length) return [];
          return (await db.getAll(...refs)).filter(s => s.exists).map(s => publicProfile(s.id, s.data()));
        };
        result = { followers: await profiles(followers.docs.map(d => d.data().uid)), following: await profiles(following.docs.map(d => d.data().target)) };
      } else if (action === 'blocked') {
        const edges = await col('Blocks').where('uid', '==', uid).limit(100).get();
        const refs = edges.docs.map(d => col('Profiles').doc(d.data().target));
        result = refs.length ? (await db.getAll(...refs)).filter(d => d.exists).map(d => publicProfile(d.id, d.data())) : [];
      } else if (action === 'profile') {
        const target = id(b.uid), snap = await col('Profiles').doc(target).get();
        if (!snap.exists) fail(404, 'الحساب غير موجود');
        result = { ...publicProfile(target, snap.data()), following: snap.data().following || 0, isFollowing: (await col('Follows').doc(pair(uid, target)).get()).exists };
      } else if (action === 'upload') {
        if (typeof b.image !== 'string' || b.image.length > 2800000 || !/^data:image\/(jpeg|png|webp);base64,/.test(b.image)) fail(400, 'الصورة غير صالحة أو كبيرة');
        await db.runTransaction(async tx => {
          const current = await tx.get(profileRef);
          const last = Number(current.data().lastUploadAt || 0);
          if (now() - last < 5000) fail(429, 'انتظر قليلًا قبل رفع صورة أخرى');
          tx.update(profileRef, { lastUploadAt: now() });
        });
        const raw = Buffer.from(b.image.split(',')[1], 'base64');
        if (raw.length > 2 * 1024 * 1024) fail(400, 'الصورة كبيرة');
        let bytes;
        try { bytes = await sharp(raw, { limitInputPixels: 25000000 }).rotate().resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toBuffer(); }
        catch (_) { fail(400, 'تعذّر قراءة الصورة'); }
        const path = `community/${uid}/${randomUUID()}.webp`, downloadToken = randomUUID();
        const bucket = getStorage().bucket();
        await bucket.file(path).save(bytes, { metadata: { contentType: 'image/webp', metadata: { firebaseStorageDownloadTokens: downloadToken } } });
        result = { path, url: `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(path)}?alt=media&token=${downloadToken}` };
        if (b.avatar === true) await profileRef.update({ avatar: result.url });
      } else if (action === 'feed') {
        const mode = ['latest', 'popular', 'following', 'saved', 'profile'].includes(b.mode) ? b.mode : 'latest';
        const limit = Math.min(20, Math.max(1, Math.floor(Number(b.limit) || 12)));
        const blocked = new Set((await col('Blocks').where('uid', '==', uid).limit(500).get()).docs.map(d => d.data().target));
        if (mode === 'saved') {
          const edges = col('Bookmarks');
          let edgeQuery = edges.where('uid', '==', uid).orderBy('createdAt', 'desc').orderBy(FieldPath.documentId(), 'desc');
          if (b.cursor) {
            const cursorDoc = await edges.doc(id(b.cursor)).get();
            if (cursorDoc.exists && cursorDoc.data().uid === uid) edgeQuery = edgeQuery.startAfter(cursorDoc);
          }
          const page = await edgeQuery.limit(limit).get();
          const refs = page.docs.map(d => col('Posts').doc(d.data().target));
          const docs = refs.length ? await db.getAll(...refs) : [];
          const posts = [];
          for (const doc of docs.filter(d => d.exists && !blocked.has(d.data().uid)).sort((a,b) => b.data().createdAt - a.data().createdAt).slice(0, limit)) {
            const [like, bookmark, vote] = await Promise.all([col('Likes').doc(pair(uid, doc.id)).get(), col('Bookmarks').doc(pair(uid, doc.id)).get(), doc.data().poll ? col('PollVotes').doc(pair(uid, doc.id)).get() : Promise.resolve({ exists: false })]);
            if (!b.category || doc.data().category === b.category) posts.push({ id: doc.id, ...doc.data(), liked: like.exists, saved: bookmark.exists, pollVote: vote.exists ? vote.data().option : null });
          }
          result = { posts, cursor: page.size === limit ? page.docs[page.docs.length - 1].id : null };
          return res.json({ result });
        }
        if (mode === 'following') {
          const follows = await col('Follows').where('uid', '==', uid).get();
          const ids = follows.docs.map(d => d.data().target);
          const cursorDoc = b.cursor ? await col('Posts').doc(id(b.cursor)).get() : null;
          const batches = [];
          for (let i = 0; i < ids.length; i += 30) {
            let query = col('Posts').where('uid', 'in', ids.slice(i, i + 30));
            if (b.category && cats.includes(b.category)) query = query.where('category', '==', b.category);
            query = query.orderBy('createdAt', 'desc').orderBy(FieldPath.documentId(), 'desc');
            if (cursorDoc?.exists) query = query.startAfter(cursorDoc);
            batches.push(query.limit(limit + 1).get());
          }
          const candidates = (await Promise.all(batches)).flatMap(s => s.docs)
            .filter(d => !blocked.has(d.data().uid)).sort((a,b) => b.data().createdAt - a.data().createdAt || b.id.localeCompare(a.id));
          const posts = [];
          for (const doc of candidates.slice(0, limit)) {
            const [like, saved, vote] = await Promise.all([col('Likes').doc(pair(uid, doc.id)).get(), col('Bookmarks').doc(pair(uid, doc.id)).get(), doc.data().poll ? col('PollVotes').doc(pair(uid, doc.id)).get() : Promise.resolve({ exists: false })]);
            posts.push({ id: doc.id, ...doc.data(), liked: like.exists, saved: saved.exists, pollVote: vote.exists ? vote.data().option : null });
          }
          return res.json({ result: { posts, cursor: candidates.length > limit ? posts[posts.length - 1].id : null } });
        }
        const following = null;
        const saved = null;
        let q = col('Posts');
        if (mode === 'profile') q = q.where('uid', '==', id(b.uid || uid));
        if (b.category && cats.includes(b.category)) q = q.where('category', '==', b.category);
        if (mode === 'popular') q = q.orderBy('likes', 'desc');
        q = q.orderBy('createdAt', 'desc').orderBy(FieldPath.documentId(), 'desc');
        let cursor = b.cursor ? await col('Posts').doc(id(b.cursor)).get() : null;
        if (cursor?.exists) q = q.startAfter(cursor);
        const posts = []; let last = null, more = false;
        for (let page = 0; page < 5 && posts.length < limit; page++) {
          const snap = await q.limit(limit).get();
          if (!snap.size) { more = false; break; }
          for (const doc of snap.docs) {
            last = doc; const p = doc.data();
            if (blocked.has(p.uid) || (following && !following.has(p.uid)) || (saved && !saved.has(doc.id))) continue;
            const [like, bookmark, vote] = await Promise.all([col('Likes').doc(pair(uid, doc.id)).get(), col('Bookmarks').doc(pair(uid, doc.id)).get(), p.poll ? col('PollVotes').doc(pair(uid, doc.id)).get() : Promise.resolve({ exists: false })]);
            posts.push({ id: doc.id, ...p, liked: like.exists, saved: bookmark.exists, pollVote: vote.exists ? vote.data().option : null });
            if (posts.length === limit) break;
          }
          more = snap.size === limit || last?.id !== snap.docs[snap.docs.length - 1].id;
          if (!more) break;
          q = q.startAfter(last);
        }
        result = { posts, cursor: more && last ? last.id : null };
      } else if (action === 'postCreate' || action === 'postEdit') {
        const content = str(b.content, 5000, true), category = cats.includes(b.category) ? b.category : 'advice';
        const reference = str(b.reference || '', 300), imagePath = str(b.imagePath || '', 200);
        const tags = Array.isArray(b.tags) ? [...new Set(b.tags.filter(t => ['تدبر','حديث','سؤال','ختمة','ذكر','فائدة','تذكير'].includes(t)))].slice(0, 5) : [];
        const pollOptions = Array.isArray(b.pollOptions) ? [...new Set(b.pollOptions.filter(value => typeof value === 'string').map(value => value.trim()).filter(Boolean))].slice(0, 6) : [];
        if (category === 'qa' && pollOptions.length < 2) fail(400, 'أضف إجابتين على الأقل للسؤال');
        if (category === 'qa' && pollOptions.some(option => option.length > 100)) fail(400, 'الإجابة طويلة جدًا');
        let sharedPost = null;
        if (b.sharedPostId) {
          const source = await col('Posts').doc(id(b.sharedPostId)).get();
          if (!source.exists) fail(404, 'المنشور الأصلي غير موجود');
          sharedPost = { id: source.id, name: source.data().name };
        }
        if (imagePath && !new RegExp(`^community/${uid}/[a-f0-9-]+\\.webp$`).test(imagePath)) fail(400, 'صورة غير صالحة');
        const ref = action === 'postCreate' ? col('Posts').doc() : col('Posts').doc(id(b.id));
        let image = '';
        if (imagePath) {
          const [meta] = await getStorage().bucket().file(imagePath).getMetadata();
          const t = meta.metadata?.firebaseStorageDownloadTokens;
          if (!t) fail(400, 'صورة غير صالحة');
          image = `https://firebasestorage.googleapis.com/v0/b/${getStorage().bucket().name}/o/${encodeURIComponent(imagePath)}?alt=media&token=${t}`;
        }
        await db.runTransaction(async tx => {
          const p = await tx.get(profileRef), old = await tx.get(ref);
          if (action === 'postEdit' && (!old.exists || old.data().uid !== uid)) fail(403, 'غير مسموح');
          if (action === 'postCreate' && now() - (p.data().lastPostAt || 0) < 15000) fail(429, 'انتظر قليلًا قبل النشر');
          const previousPoll = action === 'postEdit' && old.exists ? old.data().poll : null;
          const sameOptions = previousPoll && Array.isArray(previousPoll.options) && previousPoll.options.length === pollOptions.length && previousPoll.options.every((option,index) => option === pollOptions[index]);
          const poll = category === 'qa' ? { options: pollOptions, counts: sameOptions && Array.isArray(previousPoll.counts) ? previousPoll.counts : pollOptions.map(() => 0), total: sameOptions ? Number(previousPoll.total) || 0 : 0 } : null;
          const fields = { content, category, reference, tags, image, imagePath, poll, sharedPost: action === 'postEdit' ? old.data().sharedPost || null : sharedPost, updatedAt: now() };
          if (action === 'postCreate') {
            tx.set(ref, { ...fields, uid, name: profile.name, username: profile.username, avatar: profile.avatar || '', createdAt: now(), likes: 0, comments: 0 });
            tx.update(profileRef, { posts: FieldValue.increment(1), lastPostAt: now() });
          } else tx.update(ref, fields);
        });
        await notifyMentions(content, uid, ref.id);
        result = { id: ref.id };
      } else if (action === 'pollVote') {
        const postId = id(b.id), option = Number(b.option);
        if (!Number.isInteger(option) || option < 0 || option > 5) fail(400, 'إجابة غير صالحة');
        const postRef = col('Posts').doc(postId), voteRef = col('PollVotes').doc(pair(uid, postId));
        await db.runTransaction(async tx => {
          const [postSnap, voteSnap] = await Promise.all([tx.get(postRef), tx.get(voteRef)]);
          if (!postSnap.exists || !postSnap.data().poll || !Array.isArray(postSnap.data().poll.options)) fail(404, 'السؤال غير متاح');
          const poll = postSnap.data().poll;
          if (option >= poll.options.length) fail(400, 'إجابة غير صالحة');
          const previous = voteSnap.exists ? Number(voteSnap.data().option) : null;
          const counts = poll.options.map((_,index) => Math.max(0, Number(poll.counts?.[index]) || 0));
          let total = Math.max(0, Number(poll.total) || 0);
          if (previous === option) { result = { poll, pollVote: previous }; return; }
          if (Number.isInteger(previous) && previous >= 0 && previous < counts.length) counts[previous] = Math.max(0, counts[previous] - 1);
          else total += 1;
          counts[option] += 1;
          const updatedPoll = { options: poll.options, counts, total };
          tx.update(postRef, { poll: updatedPoll });
          tx.set(voteRef, { uid, postId, option, updatedAt: now() });
          result = { poll: updatedPoll, pollVote: option };
        });
      } else if (action === 'postDelete') {
        const ref = col('Posts').doc(id(b.id));
        await db.runTransaction(async tx => {
          const p = await tx.get(ref);
          if (!p.exists || (p.data().uid !== uid && !admin(token))) fail(403, 'غير مسموح');
          tx.delete(ref); tx.update(col('Profiles').doc(p.data().uid), { posts: FieldValue.increment(-1) });
        }); result = true;
      } else if (action === 'like' || action === 'bookmark' || action === 'follow' || action === 'block') {
        const target = id(b.id), enabled = b.enabled === true;
        const kind = { like: 'Likes', bookmark: 'Bookmarks', follow: 'Follows', block: 'Blocks' }[action];
        const edge = col(kind).doc(pair(uid, target));
        const targetRef = col(action === 'follow' || action === 'block' ? 'Profiles' : 'Posts').doc(target);
        await db.runTransaction(async tx => {
          const [e, t] = await Promise.all([tx.get(edge), tx.get(targetRef)]);
          if (!t.exists || ((action === 'follow' || action === 'block') && target === uid)) fail(400, 'غير مسموح');
          const targetUid = action === 'follow' || action === 'block' ? target : t.data().uid;
          if (enabled && action !== 'block') {
            const blocks = await Promise.all([tx.get(col('Blocks').doc(pair(uid, targetUid))), tx.get(col('Blocks').doc(pair(targetUid, uid)))]);
            if (blocks.some(d => d.exists)) fail(403, 'لا يمكن التفاعل مع هذا الحساب');
          }
          const unfollows = action === 'block' && enabled ? await Promise.all([
            tx.get(col('Follows').doc(pair(uid, target))), tx.get(col('Follows').doc(pair(target, uid)))
          ]) : [];
          if (e.exists === enabled) return;
          if (enabled) tx.set(edge, { uid, target, postId: target, createdAt: now() }); else tx.delete(edge);
          const delta = enabled ? 1 : -1;
          if (action === 'like') { tx.update(targetRef, { likes: FieldValue.increment(delta) }); if (enabled) notify(tx, t.data().uid, uid, 'like', target); }
          if (action === 'follow') {
            tx.update(targetRef, { followers: FieldValue.increment(delta) });
            tx.update(profileRef, { following: FieldValue.increment(delta) });
            if (enabled) notify(tx, target, uid, 'follow', '');
          }
          if (action === 'block' && enabled) {
            const [a, b] = unfollows;
            if (a.exists) { tx.delete(a.ref); tx.update(profileRef, { following: FieldValue.increment(-1) }); tx.update(targetRef, { followers: FieldValue.increment(-1) }); }
            if (b.exists) { tx.delete(b.ref); tx.update(targetRef, { following: FieldValue.increment(-1) }); tx.update(profileRef, { followers: FieldValue.increment(-1) }); }
          }
        }); result = true;
      } else if (action === 'comments') {
        const postId = id(b.id);
        if (!(await col('Posts').doc(postId).get()).exists) fail(404, 'المنشور غير موجود');
        const snap = await col('Comments').where('postId', '==', postId).orderBy('createdAt').limit(100).get();
        result = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      } else if (action === 'commentSave' || action === 'commentDelete') {
        const postId = id(b.postId), postRef = col('Posts').doc(postId);
        const ref = b.id ? col('Comments').doc(id(b.id)) : col('Comments').doc();
        const content = action === 'commentSave' ? str(b.content, 1500, true) : '';
        const parentId = b.parentId ? id(b.parentId) : '';
        await db.runTransaction(async tx => {
          const [post, old, p, current] = await Promise.all([tx.get(postRef), tx.get(ref), parentId ? tx.get(col('Comments').doc(parentId)) : Promise.resolve(null), tx.get(profileRef)]);
          if (!post.exists) fail(404, 'المنشور غير موجود');
          if (b.id && (!old.exists || old.data().postId !== postId || (old.data().uid !== uid && !(action === 'commentDelete' && admin(token))))) fail(403, 'غير مسموح');
          if (parentId && (!p?.exists || p.data().postId !== postId)) fail(400, 'رد غير صالح');
          if (action === 'commentDelete') { if (!old.exists) fail(404, 'التعليق غير موجود'); tx.delete(ref); tx.update(postRef, { comments: FieldValue.increment(-1) }); }
          else if (old.exists) tx.update(ref, { content, updatedAt: now() });
          else {
            const last = Number(current.data().lastCommentAt || 0);
            if (now() - last < 3000) fail(429, 'انتظر قليلًا');
            tx.set(ref, { postId, uid, name: profile.name, parentId, content, createdAt: now() });
            tx.update(profileRef, { lastCommentAt: now() }); tx.update(postRef, { comments: FieldValue.increment(1) });
            if (p?.exists) {
              notify(tx, p.data().uid, uid, 'reply', postId, ref.id);
              if (p.data().uid !== post.data().uid) notify(tx, post.data().uid, uid, 'comment', postId, ref.id);
            } else notify(tx, post.data().uid, uid, 'comment', postId, ref.id);
          }
        }); if (action === 'commentSave' && !b.id) await notifyMentions(content, uid, postId, ref.id); result = { id: ref.id };
      } else if (action === 'pushRegister') {
        const pushToken = str(b.token, 4096, true);
        await col('PushTokens').doc(uid).set({ token: pushToken, updatedAt: now() }); result = true;
      } else if (action === 'pushRemove') {
        await col('PushTokens').doc(uid).delete(); result = true;
      } else if (action === 'notifications') {
        const snap = await col('Notifications').where('uid', '==', uid).orderBy('createdAt', 'desc').limit(50).get();
        result = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      } else if (action === 'readNotification') {
        const ref = col('Notifications').doc(id(b.id)), doc = await ref.get();
        if (!doc.exists || doc.data().uid !== uid) fail(403, 'غير مسموح');
        await ref.update({ read: true }); result = true;
      } else if (action === 'report') {
        const kind = b.kind === 'comment' ? 'comment' : 'post', target = id(b.id);
        const doc = await col(kind === 'comment' ? 'Comments' : 'Posts').doc(target).get();
        if (!doc.exists) fail(404, 'المحتوى غير موجود');
        await col('Reports').doc(`${uid}_${kind}_${target}`).create({ uid, kind, target, reason: str(b.reason, 300, true), status: 'pending', createdAt: now() }).catch(e => { if (e.code !== 6) throw e; });
        result = true;
      } else if (action.startsWith('admin')) {
        if (!admin(token)) fail(403, 'للمشرفين فقط');
        if (action === 'adminDashboard') {
          const [users, posts, comments, reports, pending, reportedPosts, reportedComments] = await Promise.all(['Profiles', 'Posts', 'Comments', 'Reports'].map(n => col(n).count().get()).concat([
            col('Reports').where('status', '==', 'pending').count().get(),
            col('Reports').where('kind', '==', 'post').count().get(),
            col('Reports').where('kind', '==', 'comment').count().get()
          ]));
          const list = await col('Reports').where('status', '==', 'pending').limit(50).get();
          result = { users: users.data().count, posts: posts.data().count, comments: comments.data().count, reports: reports.data().count, pending: pending.data().count, reportedPosts: reportedPosts.data().count, reportedComments: reportedComments.data().count, items: list.docs.map(d => ({ id: d.id, ...d.data() })) };
        } else if (action === 'adminUser') {
          const target = id(b.uid), p = await col('Profiles').doc(target).get(), ban = await col('Bans').doc(target).get();
          result = p.exists ? { ...publicProfile(target, p.data()), banned: !!ban.data()?.active } : null;
        } else if (action === 'adminInspect') {
          const kind = b.kind === 'comment' ? 'Comments' : 'Posts';
          const doc = await col(kind).doc(id(b.id)).get();
          result = doc.exists ? { id: doc.id, ...doc.data() } : null;
        } else if (action === 'adminResolve') {
          const ref = col('Reports').doc(id(b.id)), doc = await ref.get();
          if (!doc.exists) fail(404, 'بلاغ غير موجود');
          if (b.remove === true) {
            const r = doc.data();
            if (r.kind === 'post') { const p = await col('Posts').doc(r.target).get(); if (p.exists) await db.runTransaction(async tx => { const s = await tx.get(p.ref); if (s.exists) { tx.delete(p.ref); tx.update(col('Profiles').doc(s.data().uid), { posts: FieldValue.increment(-1) }); } }); }
            else { const c = await col('Comments').doc(r.target).get(); if (c.exists) await db.runTransaction(async tx => { const s = await tx.get(c.ref); if (s.exists) { tx.delete(c.ref); tx.update(col('Posts').doc(s.data().postId), { comments: FieldValue.increment(-1) }); } }); }
          }
          await ref.update({ status: 'reviewed', reviewedBy: uid, reviewedAt: now() }); result = true;
        } else if (action === 'adminBan') { await col('Bans').doc(id(b.uid)).set({ active: b.enabled === true, by: uid, at: now() }); result = true; }
        else fail(400, 'عملية غير معروفة');
      } else fail(400, 'عملية غير معروفة');
    }
    return res.json({ result });
  } catch (e) {
    if (!e.status) console.error('community', e.message);
    return res.status(e.status || 500).json({ error: e.status ? e.message : 'تعذّر تنفيذ العملية، حاول مجددًا' });
  }
});

// Deliver optional pushes using the existing app's registered FCM token.
// The in-app notification remains available when no device token exists.
exports.communityPush = onDocumentCreated({ document: 'communityNotifications/{notificationId}', region: 'us-central1' }, async event => {
  const n = event.data?.data();
  if (!n) return;
  const token = await col('PushTokens').doc(n.uid).get();
  if (!token.exists || !token.data().token) return;
  const bodies = { like: 'أعجب أحدهم بمنشورك', comment: 'هناك تعليق جديد على منشورك', commentLike: 'أعجب أحدهم بتعليقك', reply: 'هناك رد جديد على تعليقك', share: 'شارك أحدهم منشورك', follow: 'بدأ أحدهم متابعتك', mention: 'أشار إليك أحدهم في منشور أو تعليق' };
  try {
    await getMessaging().send({
      token: token.data().token,
      notification: { title: 'مجتمع الأشرف', body: bodies[n.type] || 'لديك إشعار جديد في مجتمع الأشرف' },
      data: { communityPost: n.postId || '', communityNotification: event.params.notificationId, communityType: n.type || '' },
      android: { priority: 'high', notification: { channelId: 'community_updates', sound: 'default' } },
      apns: { headers: { 'apns-priority': '10' }, payload: { aps: { sound: 'default', badge: 1 } } }
    });
  } catch (e) {
    if (['messaging/registration-token-not-registered','messaging/invalid-registration-token'].includes(e.code)) await token.ref.delete().catch(() => {});
    console.warn('Community push delivery failed', e.code);
  }
});
