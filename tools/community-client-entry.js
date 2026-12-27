import { initializeApp } from 'firebase/app';
import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import { initializeAuth, browserLocalPersistence, browserPopupRedirectResolver, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification, GoogleAuthProvider, signInWithPopup, linkWithPopup, signInWithCredential, linkWithCredential, reload, signOut } from 'firebase/auth';
import { createCommunityStore } from './community-firestore-rest.js';
import { hydratePostAvatars } from './community-author-avatars.mjs';
import { hydratePostShares } from './community-shared-previews.mjs';

const categories = ['quran','hadith','azkar','thought','story','benefit','qa','advice'];
const app = initializeApp(window.FIREBASE_KHATMA_CONFIG, 'ashraf-community');
const auth = initializeAuth(app, { persistence: browserLocalPersistence, popupRedirectResolver: browserPopupRedirectResolver });
// Earlier community versions stored REST credentials before the SDK was introduced.
// Keep those sessions usable until the user signs in through the current client.
const legacyKey='almus-hraf:communityAuth';
let legacy=null, legacyRefresh=null;
try { legacy=JSON.parse(localStorage.getItem(legacyKey)||'null'); } catch (_) {}
function tokenClaims(token) {
  try {
    const part=token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    return JSON.parse(decodeURIComponent(Array.from(atob(part),c=>'%'+c.charCodeAt(0).toString(16).padStart(2,'0')).join('')));
  } catch (_) { return {}; }
}
function clearLegacy() { legacy=null; try { localStorage.removeItem(legacyKey); } catch (_) {} }
async function legacyToken(force=false) {
  if(!legacy?.refresh) throw new Error('سجّل الدخول أولًا');
  if(force || !legacy.token || Number(legacy.expires)<Date.now()+60000) {
    if(!legacyRefresh) legacyRefresh=(async()=>{
      const response=await fetch('https://securetoken.googleapis.com/v1/token?key='+encodeURIComponent(window.FIREBASE_KHATMA_CONFIG.apiKey),{
        method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams({grant_type:'refresh_token',refresh_token:legacy.refresh}),signal:AbortSignal.timeout(20000)
      });
      const data=await response.json();
      if(!response.ok) { const e=new Error('انتهت جلسة الدخول. سجّل الدخول مجددًا.'); e.code='auth/session-expired'; throw e; }
      legacy={token:data.id_token,refresh:data.refresh_token,expires:Date.now()+Number(data.expires_in)*1000};
      try { localStorage.setItem(legacyKey,JSON.stringify(legacy)); } catch (_) {}
    })().finally(()=>{legacyRefresh=null;});
    await legacyRefresh;
  }
  return legacy.token;
}
const legacyUser={
  get uid() { const c=tokenClaims(legacy?.token||''); return c.user_id||c.sub; },
  getIdToken:legacyToken,
  async getIdTokenResult() { return {claims:tokenClaims(await legacyToken())}; }
};
const sessionAuth={get currentUser() { return auth.currentUser || (legacy?.refresh?legacyUser:null); }};
const { db, doc, collection, getDoc, getDocs, setDoc, updateDoc, deleteDoc, query, where, orderBy, limit, startAfter, runTransaction, writeBatch, increment, getCountFromServer } = createCommunityStore(sessionAuth,window.FIREBASE_KHATMA_CONFIG.projectId);
const ref = (c,id) => doc(db, 'community'+c, id);
const coll = c => collection(db, 'community'+c);
const read = async (c,id) => { const s=await getDoc(ref(c,id)); return s.exists()?{id:s.id,...s.data()}:null; };
const list = async (c,...q) => (await getDocs(query(coll(c),...q))).docs.map(s=>({id:s.id,...s.data()}));
const uid = () => { if (!sessionAuth.currentUser) throw new Error('سجّل الدخول أولًا'); return sessionAuth.currentUser.uid; };
const pair = (a,b) => a+'_'+b;
const id = () => doc(coll('Posts')).id;
const stamp = () => Date.now();
const count = async (c,field,value) => (await getCountFromServer(query(coll(c),where(field,'==',value)))).data().count;
const storageBase = () => `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(window.FIREBASE_KHATMA_CONFIG.storageBucket)}/o`;
async function communityStorageRequest(path,method,blob) {
  const token=await sessionAuth.currentUser?.getIdToken();if(!token)throw new Error('سجّل الدخول أولًا');
  const url=method==='POST'?`${storageBase()}?uploadType=media&name=${encodeURIComponent(path)}`:`${storageBase()}/${encodeURIComponent(path)}`;
  const response=await fetch(url,{method,headers:{Authorization:`Bearer ${token}`,...(blob?{'Content-Type':blob.type}:{})},body:blob});
  const data=await response.json().catch(()=>null);
  if(!response.ok)throw new Error(data?.error?.message||'تعذّر رفع الملف إلى المجتمع');
  return data;
}
const profile = async u => {
  const p=await read('Profiles',u); if(!p) return null;
  const [posts,edge]=await Promise.all([count('Posts','uid',u),u===uid()?Promise.resolve(null):read('Follows',pair(uid(),u))]);
  let followers,following;
  if(u===uid()) [followers,following]=await Promise.all([count('Follows','target',u),count('Follows','uid',u)]);
  return {...p,uid:u,posts,followers,following,isFollowing:!!edge};
};
const notify = async (target,type,postId='',commentId='') => {
  if(target===uid()) return;
  await setDoc(ref('Notifications',id()),{uid:target,actor:uid(),type,postId,commentId,createdAt:stamp(),read:false});
};
const notifyFollowersAboutPost = async postId => {
  try {
    const followers=await list('Follows',where('target','==',uid()));
    for(let i=0;i<followers.length;i+=8){
      await Promise.all(followers.slice(i,i+8).map(edge=>notify(edge.uid,'newPost',postId).catch(()=>{})));
    }
  } catch (error) { console.warn('Could not notify post followers',error?.code||error?.message||'unknown'); }
};
const notifyMentions = async (text,postId='',commentId='') => {
  const names=[...new Set([...String(text||'').matchAll(/@([a-z0-9_]{3,24})/gi)].map(m=>m[1].toLowerCase()))].slice(0,10);
  for(const name of names){const record=await read('Names',name).catch(()=>null);if(record?.uid&&record.uid!==uid()) await notify(record.uid,'mention',postId,commentId).catch(()=>{});}
};
const recordShare = async (postId,sharePostId='') => {
  if(typeof postId!=='string'||!postId) return false;
  let post=await read('Posts',postId);const seen=new Set();
  while(post?.sharedPost?.id&&seen.size<12&&!seen.has(post.id)){seen.add(post.id);const original=await read('Posts',post.sharedPost.id);if(!original)break;post=original;}
  if(!post||post.uid===uid()) return false;
  const eventId=pair(uid(),postId);if(await read('ShareEvents',eventId).catch(()=>null))return false;
  try { const batch=writeBatch(db);batch.set(ref('ShareEvents',eventId),{uid:uid(),postId,sharePostId,createdAt:stamp()});batch.update(ref('Posts',postId),{shares:increment(1)});await batch.commit(); }
  catch (_) { return false; }
  await notify(post.uid,'share',postId,sharePostId).catch(()=>{});
  return true;
};
async function decorate(p) {
  const [like,save,comments,following,reshare]=await Promise.allSettled([read('Likes',pair(uid(),p.id)),read('Bookmarks',pair(uid(),p.id)),count('Comments','postId',p.id),p.uid===uid()?Promise.resolve(null):read('Follows',pair(uid(),p.uid)),read('ShareEvents',pair(uid(),p.id))]);
  const originalId=p.sharedPost?.id||p.id,ownReshare=originalId!==p.id?await read('ShareEvents',pair(uid(),originalId)).catch(()=>null):null;
  return {...p,likes:Number(p.likes)||0,shares:Number(p.shares)||0,saves:Number(p.saves)||0,comments:comments.status==='fulfilled'?comments.value:0,liked:like.status==='fulfilled'&&!!like.value,saved:save.status==='fulfilled'&&!!save.value,isFollowing:following.status==='fulfilled'&&!!following.value,resharedByMe:originalId!==p.id?!!ownReshare:reshare.status==='fulfilled'&&!!reshare.value};
}
async function decoratePosts(posts) {
  const expanded=await hydratePostShares(posts,id=>read('Posts',id));
  const nodes=[];
  function collect(p) { nodes.push(p); if(p.sharedPost?.content!==undefined) collect(p.sharedPost); }
  expanded.forEach(collect);
  const hydrated=await hydratePostAvatars(nodes,uid=>read('Profiles',uid));
  let index=0;
  function restore(p) {
    const result=hydrated[index++];
    if(p.sharedPost?.content!==undefined) result.sharedPost=restore(p.sharedPost);
    return result;
  }
  return Promise.all(expanded.map(restore).map(decorate));
}
async function api(action,b={}) {
  const u=uid();
  if(action==='profileSave') {
    const username=String(b.username||'').trim().toLowerCase(), name=String(b.name||'').trim();
    if(!/^[a-z0-9_]{3,24}$/.test(username)||!name||name.length>60) throw new Error('تحقق من الاسم واسم المستخدم');
    await runTransaction(db,async tx=>{
      const [old,claim]=await Promise.all([tx.get(ref('Profiles',u)),tx.get(ref('Names',username))]);
      if(claim.exists()&&claim.data().uid!==u) throw new Error('اسم المستخدم مستخدم');
      if(old.exists()&&old.data().username!==username) tx.delete(ref('Names',old.data().username));
      tx.set(ref('Names',username),{uid:u});
      tx.set(ref('Profiles',u),{...(old.data()||{}),uid:u,name,username,bio:String(b.bio||'').slice(0,200),avatar:old.data()?.avatar||'',createdAt:old.data()?.createdAt||stamp()});
    }); return {...(await read('Profiles',u)),uid:u};
  }
  if(action==='me') {
    const p=await read('Profiles',u);
    if(!p) throw new Error('أنشئ ملف المجتمع أولًا');
    let admin=false;
    try { admin=!!(await sessionAuth.currentUser.getIdTokenResult()).claims.admin; } catch (_) {}
    return {profile:{...p,uid:u},admin};
  }
  const me=await read('Profiles',u); if(!me) throw new Error('أنشئ ملف المجتمع أولًا');
  if(action==='searchUsers') {
    const term=String(b.term||'').trim().replace(/^@/,'').toLowerCase();
    if(!/^[a-z0-9_]{1,24}$/.test(term)) return [];
    return list('Profiles',where('username','>=',term),where('username','<=',term+'\uf8ff'),orderBy('username'),limit(20));
  }
  if(action==='searchPosts') {
    const term=String(b.term||'').trim().toLocaleLowerCase();
    if(term.length<2||term.length>100)return [];
    const [raw,edges]=await Promise.all([list('Posts',orderBy('createdAt','desc'),limit(100)),list('Blocks',where('uid','==',u)).catch(()=>[])]);
    const blocked=new Set(edges.map(edge=>edge.target));
    const matches=raw.filter(post=>!blocked.has(post.uid)&&`${post.content||''} ${post.name||''} ${post.username||''} ${(post.tags||[]).join(' ')}`.toLocaleLowerCase().includes(term));
    return decoratePosts(matches.slice(0,30));
  }
  if(action==='linkKhatma') {
    const bytes=new Uint8Array(32); crypto.getRandomValues(bytes);
    const proof=Array.from(bytes,x=>x.toString(16).padStart(2,'0')).join('');
    await setDoc(ref('KhatmaPairs',u),{khatmaUid:b.khatmaUid,proof});
    try { await window.AppBridge.kgLinkCommunity(u,proof); }
    catch(e) { await deleteDoc(ref('KhatmaPairs',u)).catch(()=>{}); throw e; }
    return true;
  }
  if(action==='khatmaLink') return read('KhatmaPairs',u);
  if(action==='pinnedKhatma') {
    const pin=await read('PinnedKhatmas',b.uid||u);
    if(!pin) return null;
    const post=await read('Posts',pin.postId);
    return post?.uid===(b.uid||u)&&post.khatma ? post : null;
  }
  if(action==='pinKhatma') {
    if(!b.postId) {await deleteDoc(ref('PinnedKhatmas',u)); return true;}
    const post=await read('Posts',b.postId);
    if(!post||post.uid!==u||!post.khatma) throw new Error('اختر منشور ختمة من حسابك');
    await setDoc(ref('PinnedKhatmas',u),{postId:b.postId}); return true;
  }
  if(action==='region') return read('Regions',u);
  if(action==='setRegion') {
    if(!b.enabled) {await deleteDoc(ref('Regions',u)); return true;}
    if(!Number.isFinite(b.lat)||!Number.isFinite(b.lng)||Math.abs(b.lat)>90||Math.abs(b.lng)>180) throw new Error('الموقع غير متاح');
    await setDoc(ref('Regions',u),{lat:Math.round(b.lat),lng:Math.round(b.lng)}); return true;
  }
  if(action==='profile') return profile(b.uid);
  if(action==='upload') {
    if(typeof b.image!=='string'||!/^data:image\/(jpeg|webp);base64,/.test(b.image)||b.image.length>180000) throw new Error('الصورة كبيرة');
    if(b.avatar) await updateDoc(ref('Profiles',u),{avatar:b.image});
    return {path:b.image,url:b.image};
  }
  if(action==='mediaUpload') {
    const blob=b.blob,type=String(b.type||blob?.type||''),name=String(b.name||'ملف').replace(/[\\/\0-\x1f]/g,'_').slice(0,100);
    const allowed=type.startsWith('image/')?['image/jpeg','image/png','image/webp'].includes(type):['audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/webm','audio/wav','audio/x-wav'].includes(type);
    const max=type.startsWith('audio/')?12*1024*1024:8*1024*1024;
    if(!(blob instanceof Blob)||!allowed||blob.size<1||blob.size>max)throw new Error(type.startsWith('audio/')?'اختر مقطعًا صوتيًا مدعومًا أقل من 12 ميغابايت':'اختر صورة JPG أو PNG أو WebP أقل من 8 ميغابايت');
    const kind=type.startsWith('audio/')?'audio':'image',ext={ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','audio/mpeg':'mp3','audio/mp4':'m4a','audio/aac':'aac','audio/ogg':'ogg','audio/webm':'webm','audio/wav':'wav','audio/x-wav':'wav' }[type];
    const path=`community/${u}/${id()}.${ext}`,metadata=await communityStorageRequest(path,'POST',blob),token=metadata.downloadTokens?.split(',')[0];
    if(!token)throw new Error('تم رفع الملف لكن تعذّر تجهيز رابطه');
    return {path,url:`${storageBase()}/${encodeURIComponent(path)}?alt=media&token=${encodeURIComponent(token)}`,kind,name,type,size:blob.size};
  }
  if(action==='mediaDelete') {
    const path=String(b.path||'');if(!path.startsWith(`community/${u}/`))return false;
    try{await communityStorageRequest(path,'DELETE');}catch(error){if(!/not found|object does not exist/i.test(error.message))throw error;}return true;
  }
  if(action==='postCreate'||action==='postEdit') {
    const content=String(b.content||'').trim(); if(content.length>5000) throw new Error('نص المنشور طويل جدًا');
    const media=Array.isArray(b.media)?b.media.slice(0,4).map(item=>({kind:item?.kind==='audio'?'audio':'image',path:String(item?.path||'').slice(0,300),url:String(item?.url||'').slice(0,1500),name:String(item?.name||'ملف').slice(0,100),type:String(item?.type||'').slice(0,80),size:Math.max(0,Number(item?.size)||0)})):[];
    if(media.some(item=>!item.path.startsWith(`community/${u}/`)||!item.url.startsWith('https://firebasestorage.googleapis.com/')))throw new Error('ملف الوسائط غير صالح');
    if(media.filter(item=>item.kind==='image').length>3||media.filter(item=>item.kind==='audio').length>1)throw new Error('الحد الأقصى 3 صور ومقطع صوتي واحد في المنشور');
    let sharedPost=null, originalPost=null;
    if(action==='postCreate' && b.sharedPostId) {
      originalPost=await read('Posts',b.sharedPostId);
      if(!originalPost) throw new Error('المنشور الأصلي غير متاح');
      const seen=new Set([originalPost.id]);
      for(let depth=0;originalPost.sharedPost?.id&&depth<12;depth++){
        const nextId=originalPost.sharedPost.id;
        if(seen.has(nextId))throw new Error('تعذّر تحديد المنشور الأصلي للمشاركة');
        const next=await read('Posts',nextId);
        if(!next)throw new Error('المنشور الأصلي غير متاح');
        originalPost=next;seen.add(nextId);
      }
      sharedPost={id:originalPost.id,name:originalPost.name};
    }
    if(!content && !sharedPost && !media.length && action!=='postEdit') throw new Error('اكتب نص المنشور أو أرفق صورة أو مقطعًا صوتيًا');
    if(!content && action==='postEdit') {
      const existing=await read('Posts',b.id);
      if(!existing?.sharedPost?.id) throw new Error('اكتب نص المنشور');
    }
    const allowedTags=['تدبر','حديث','سؤال','ختمة','ذكر','فائدة','تذكير'];
    const tags=Array.isArray(b.tags)?[...new Set(b.tags.filter(t=>allowedTags.includes(t)))].slice(0,5):[];
    const fields={content,category:categories.includes(b.category)?b.category:'advice',reference:String(b.reference||'').slice(0,300),tags,image:'',imagePath:'',media,updatedAt:stamp()};
    if(action==='postEdit') { await updateDoc(ref('Posts',b.id),fields); await notifyMentions(content,b.id); return {id:b.id}; }
    const n=id(),batch=writeBatch(db),postRef=ref('Posts',n);let firstShare=false;batch.set(postRef,{...fields,audience:'public',uid:u,name:me.name,username:me.username,avatar:me.avatar||'',createdAt:stamp(),likes:0,comments:0,shares:0,saves:0,sharedPost,...(b.khatma?{khatma:{id:b.khatma.id,title:String(b.khatma.title).slice(0,79),code:String(b.khatma.inviteCode).slice(0,32)}}:{})}); if(originalPost){const eventId=pair(u,originalPost.id);if(!await read('ShareEvents',eventId)){firstShare=true;batch.update(ref('Posts',originalPost.id),{shares:increment(1)});batch.set(ref('ShareEvents',eventId),{uid:u,postId:originalPost.id,sharePostId:n,createdAt:stamp()});}} await batch.commit(); await notifyFollowersAboutPost(n); await notifyMentions(content,n); if(firstShare)await notify(originalPost.uid,'share',originalPost.id,n).catch(()=>{}); return {id:n,sharedPostId:originalPost?.id||''};
  }
  if(action==='postDelete') { const post=await read('Posts',b.id); if(!post)throw new Error('المنشور غير موجود');if(post.uid!==u)throw new Error('لا يمكنك حذف هذا المنشور');const batch=writeBatch(db);batch.delete(ref('Posts',b.id));let stillShared=false,sharedPostId='',shareChain=[];if(post.sharedPost?.id){let original=await read('Posts',post.sharedPost.id),seen=new Set([b.id]);shareChain.push(post.sharedPost.id);while(original?.sharedPost?.id&&shareChain.length<12&&!seen.has(original.id)){seen.add(original.id);shareChain.push(original.sharedPost.id);original=await read('Posts',original.sharedPost.id);}sharedPostId=original?.id||post.sharedPost.id;const ownPosts=await list('Posts',where('uid','==',u),limit(200));for(const candidate of ownPosts){if(candidate.id===b.id||!candidate.sharedPost?.id)continue;let linked=candidate,checked=new Set([candidate.id]);for(let depth=0;linked?.sharedPost?.id&&depth<12&&!checked.has(linked.sharedPost.id);depth++){const nextId=linked.sharedPost.id;if(nextId===sharedPostId){stillShared=true;break;}checked.add(nextId);linked=await read('Posts',nextId);}if(stillShared)break;}if(!stillShared){for(const targetId of new Set([...shareChain,sharedPostId])){const eventId=pair(u,targetId),event=await read('ShareEvents',eventId),target=await read('Posts',targetId);if(event){if(Number(target?.shares)>0)batch.update(ref('Posts',targetId),{shares:increment(-1)});batch.delete(ref('ShareEvents',eventId));}}}}await batch.commit();await Promise.all((post.media||[]).map(item=>communityStorageRequest(item.path,'DELETE').catch(()=>{})));return {id:b.id,sharedPostId,stillShared}; }
  if(action==='postGet') {const p=await read('Posts',b.id); if(!p) throw new Error('المنشور غير موجود'); return (await decoratePosts([p]))[0];}
  if(action==='feed') {
    if(b.mode==='recommended') {
      const [following,blocks,region,raw]=await Promise.all([
        list('Follows',where('uid','==',u)),list('Blocks',where('uid','==',u)).catch(()=>null),
        read('Regions',u).catch(()=>null),list('Posts',orderBy('createdAt','desc'),limit(80))
      ]);
      const followed=new Set(following.map(x=>x.target));
      const blocked=blocks?new Set(blocks.map(x=>x.target)):new Set();
      if(!blocks) {
        const authors=[...new Set(raw.map(p=>p.uid).filter(a=>a!==u))];
        for(let i=0;i<authors.length;i+=12) {
          const batch=authors.slice(i,i+12), edges=await Promise.all(batch.map(a=>read('Blocks',pair(u,a))));
          batch.forEach((a,j)=>{if(edges[j]) blocked.add(a);});
        }
      }
      const authors=region?[...new Set(raw.map(p=>p.uid))]:[], regions=new Map();
      for(let i=0;i<authors.length;i+=12) {
        const batch=authors.slice(i,i+12);
        const docs=await Promise.all(batch.map(a=>read('Regions',a).catch(()=>null)));
        batch.forEach((a,j)=>regions.set(a,docs[j]));
      }
      const distance=(a,z)=>{
        if(!a||!z) return Infinity;
        const rad=x=>x*Math.PI/180, h=Math.sin(rad(z.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(z.lat))*Math.sin(rad(z.lng-a.lng)/2)**2;
        return Math.asin(Math.sqrt(Math.min(1,h)));
      };
      const hidden=new Set(Array.isArray(b.hiddenCategories)?b.hiddenCategories:[]);
      const rows=raw.filter(p=>!blocked.has(p.uid)&&(!b.category||p.category===b.category)&&(b.category||!hidden.has(p.category)))
        .sort((a,z)=>b.sortPreference==='popular'?(Number(z.likes||0)-Number(a.likes||0)||z.createdAt-a.createdAt):b.sortPreference==='latest'?z.createdAt-a.createdAt:Number(followed.has(z.uid))-Number(followed.has(a.uid)) ||
          (distance(region,regions.get(a.uid))-distance(region,regions.get(z.uid))) || z.createdAt-a.createdAt);
      const offset=Number(b.cursor)||0, page=rows.slice(offset,offset+12);
      return {posts:await decoratePosts(page),cursor:offset+12<rows.length?String(offset+12):null};
    }
    let edges, ids;
    if(b.mode==='saved') {edges=await list('Bookmarks',where('uid','==',u),orderBy('createdAt','desc')); const all=await Promise.all(edges.map(e=>read('Posts',e.target))); const filtered=all.filter(p=>p&&(!b.category||p.category===b.category)); const offset=Number(b.cursor)||0; return {posts:await decoratePosts(filtered.slice(offset,offset+12)),cursor:offset+12<filtered.length?String(offset+12):null};}
    if(b.mode==='following') { edges=await list('Follows',where('uid','==',u)); ids=new Set(edges.map(e=>e.target)); }
    let blocked;
    try { blocked=new Set((await list('Blocks',where('uid','==',u))).map(e=>e.target)); }
    catch (_) { blocked=null; }
    const constraints=[]; if(b.mode==='profile') constraints.push(where('uid','==',b.uid||u));
    if(b.category) constraints.push(where('category','==',b.category));
    if(b.mode==='popular') constraints.push(orderBy('likes','desc'));
    constraints.push(orderBy('createdAt','desc'));
    // Cursor is a document id so the same ordering is used on subsequent requests.
    if(b.cursor) {const s=await getDoc(ref('Posts',b.cursor)); if(s.exists()) constraints.push(startAfter(s));}
    constraints.push(limit(40)); const raw=await list('Posts',...constraints);
    // Some older rule deployments cannot authorize a collection query for blocks.
    // Check the caller's own edge directly in that case before showing any post.
    if(!blocked) {
      const authors=[...new Set(raw.map(p=>p.uid).filter(a=>a!==u))];
      const edges=await Promise.all(authors.map(a=>read('Blocks',pair(u,a))));
      blocked=new Set(authors.filter((_,i)=>!!edges[i]));
    }
    const hidden=new Set(Array.isArray(b.hiddenCategories)?b.hiddenCategories:[]);
    const visible=raw.filter(p=>!blocked.has(p.uid)&&(!ids||ids.has(p.uid))&&(b.category||!hidden.has(p.category))); const page=visible.slice(0,12);
    const last=page.length===12?page[11]:raw[raw.length-1];
    return {posts:await decoratePosts(page),cursor:last&&(raw.length===40||visible.length>12)?last.id:null};
  }
  if(action==='newPosts') {
    const known=new Set(Array.isArray(b.knownIds)?b.knownIds:[]), since=Number(b.since)||0;
    let raw=await list('Posts',where('createdAt','>=',since),orderBy('createdAt','desc'),limit(30));
    raw=raw.filter(p=>!known.has(p.id)&&(!b.category||p.category===b.category));
    if(b.mode==='following') {
      const followed=new Set((await list('Follows',where('uid','==',u))).map(x=>x.target));
      raw=raw.filter(p=>followed.has(p.uid));
    }
    if(!b.category) {const hidden=new Set(Array.isArray(b.hiddenCategories)?b.hiddenCategories:[]);raw=raw.filter(p=>!hidden.has(p.category));}
    let blocked;
    try {blocked=new Set((await list('Blocks',where('uid','==',u))).map(x=>x.target));}
    catch (_) {blocked=null;}
    if(!blocked) {
      const authors=[...new Set(raw.map(p=>p.uid).filter(a=>a!==u))];
      const edges=await Promise.all(authors.map(a=>read('Blocks',pair(u,a))));
      blocked=new Set(authors.filter((_,i)=>!!edges[i]));
    }
    return decoratePosts(raw.filter(p=>!blocked.has(p.uid)));
  }
  if(action==='recordShare') return recordShare(b.postId);
  if(['like','bookmark','follow','block'].includes(action)) {
    const c={like:'Likes',bookmark:'Bookmarks',follow:'Follows',block:'Blocks'}[action], target=b.id, edge=ref(c,pair(u,target));
    const p=await read(action==='like'||action==='bookmark'?'Posts':'Profiles',target); if(!p) throw new Error('المحتوى غير موجود');
    const batch=writeBatch(db); const enabled=b.enabled===true;
    const old=await getDoc(edge); if(old.exists()===enabled) return true;
    if(enabled) batch.set(edge,{uid:u,target,createdAt:stamp()}); else batch.delete(edge);
    if(action==='like') batch.update(ref('Posts',target),{likes:increment(enabled?1:-1)});
    if(action==='bookmark' && (enabled || typeof p.saves==='number')) batch.update(ref('Posts',target),{saves:increment(enabled?1:-1)});
    await batch.commit();
    if(enabled&&action==='like') await notify(p.uid,'like',target).catch(()=>{});
    if(enabled&&action==='follow') await notify(target,'follow').catch(()=>{});
    return true;
  }
  if(action==='comments') {
    const comments=await list('Comments',where('postId','==',b.id),orderBy('createdAt','asc'),limit(100));
    const withAvatars=await hydratePostAvatars(comments,authorUid=>read('Profiles',authorUid));
    return Promise.all(withAvatars.map(async c=>({ ...c, likes:Number(c.likes)||0, liked:!!(await read('CommentLikes',pair(u,c.id)).catch(()=>null)) })));
  }
  if(action==='commentLike') {
    const target=b.id,comment=await read('Comments',target);if(!comment)throw new Error('التعليق غير موجود');
    const edge=ref('CommentLikes',pair(u,target)),old=await getDoc(edge),enabled=b.enabled===true;
    if(old.exists()===enabled)return {liked:enabled,likes:Number(comment.likes)||0};
    const batch=writeBatch(db);if(enabled)batch.set(edge,{uid:u,target,postId:comment.postId,createdAt:stamp()});else batch.delete(edge);
    batch.update(ref('Comments',target),{likes:increment(enabled?1:-1)});await batch.commit();
    const likes=Math.max(0,(Number(comment.likes)||0)+(enabled?1:-1));if(enabled)await notify(comment.uid,'commentLike',comment.postId,target).catch(()=>{});
    return {liked:enabled,likes};
  }
  if(action==='commentSave') {
    const content=String(b.content||'').trim(); if(!content||content.length>1500) throw new Error('تعليق غير صالح');
    const n=b.id||id(); if(b.id) {await updateDoc(ref('Comments',n),{content,updatedAt:stamp()}); return {id:n};}
    const p=await read('Posts',b.postId); if(!p) throw new Error('المنشور غير موجود');
    await setDoc(ref('Comments',n),{uid:u,name:me.name,postId:b.postId,parentId:b.parentId||'',content,likes:0,createdAt:stamp()});
    await notify(p.uid,'comment',b.postId,n).catch(()=>{});
    await notifyMentions(content,b.postId,n);
    if(b.parentId) {const parent=await read('Comments',b.parentId); if(parent&&parent.uid!==p.uid) await notify(parent.uid,'reply',b.postId,n).catch(()=>{});}
    return {id:n};
  }
  if(action==='commentDelete') { await deleteDoc(ref('Comments',b.id)); return true; }
  if(action==='notifications' || action==='unreadNotifications') {
    if(action==='unreadNotifications') return (await list('Notifications',where('uid','==',u),where('read','==',false),limit(1))).length>0;
    let listItems=await list('Notifications',where('uid','==',u),orderBy('createdAt','desc'),limit(50));
    await Promise.all(listItems.filter(n=>!n.read).map(n=>updateDoc(ref('Notifications',n.id),{read:true}).catch(()=>{})));
    listItems=listItems.map(n=>({...n,read:true}));
    const actors=[...new Set(listItems.map(n=>n.actor).filter(Boolean))], names=new Map(), avatars=new Map();
    for(let i=0;i<actors.length;i+=12) {
      const batch=actors.slice(i,i+12), profiles=await Promise.all(batch.map(a=>read('Profiles',a).catch(()=>null)));
      batch.forEach((a,j)=>{names.set(a,profiles[j]?.name||'عضو المجتمع');avatars.set(a,profiles[j]?.avatar||'');});
    }
    return listItems.map(n=>({...n,actorName:names.get(n.actor)||'عضو المجتمع',actorAvatar:avatars.get(n.actor)||''}));
  }
  if(action==='notificationGet') {
    const item=await read('Notifications',b.id);if(!item||item.uid!==u)throw new Error('الإشعار غير متاح');
    if(!item.read)await updateDoc(ref('Notifications',b.id),{read:true}).catch(()=>{});
    const actor=item.actor?await read('Profiles',item.actor).catch(()=>null):null;
    return {...item,read:true,actorName:actor?.name||'عضو المجتمع',actorAvatar:actor?.avatar||''};
  }
  if(action==='connections') {
    if(b.uid!==u) throw new Error('يمكنك عرض متابعيك ومتابَعيك فقط');
    const [a,z]=await Promise.all([list('Follows',where('target','==',u),limit(100)),list('Follows',where('uid','==',u),limit(100))]);
    return {followers:(await Promise.all(a.map(e=>read('Profiles',e.uid)))).filter(Boolean),following:(await Promise.all(z.map(e=>read('Profiles',e.target)))).filter(Boolean)};
  }
  if(action==='readNotification') {await updateDoc(ref('Notifications',b.id),{read:true}); return true;}
  if(action==='blocked') {const a=await list('Blocks',where('uid','==',u),limit(100)); return (await Promise.all(a.map(e=>profile(e.target)))).filter(Boolean);}
  if(action==='report') {await setDoc(ref('Reports',u+'_'+b.kind+'_'+b.id),{uid:u,kind:b.kind==='comment'?'comment':'post',target:b.id,reason:String(b.reason||'').slice(0,300),status:'pending',createdAt:stamp()}); return true;}
  if(action.startsWith('admin')) {
    if(!(await sessionAuth.currentUser.getIdTokenResult()).claims.admin) throw new Error('للمشرفين فقط');
    if(action==='adminDashboard') {const [users,posts,comments,reports,items]=await Promise.all([getCountFromServer(coll('Profiles')),getCountFromServer(coll('Posts')),getCountFromServer(coll('Comments')),getCountFromServer(coll('Reports')),list('Reports',where('status','==','pending'),limit(50))]); return {users:users.data().count,posts:posts.data().count,comments:comments.data().count,reports:reports.data().count,pending:items.length,reportedPosts:items.filter(x=>x.kind==='post').length,reportedComments:items.filter(x=>x.kind==='comment').length,items};}
    if(action==='adminUser') {const p=await profile(b.uid); return p?{...p,banned:!!(await read('Bans',b.uid))?.active}:null;}
    if(action==='adminInspect') return read(b.kind==='comment'?'Comments':'Posts',b.id);
    if(action==='adminBan') {await setDoc(ref('Bans',b.uid),{active:b.enabled===true}); return true;}
    if(action==='adminResolve') {const r=await read('Reports',b.id); if(!r) throw new Error('البلاغ غير موجود'); if(b.remove) await deleteDoc(ref(r.kind==='comment'?'Comments':'Posts',r.target)); await updateDoc(ref('Reports',b.id),{status:'reviewed'}); return true;}
  }
  throw new Error('العملية غير متاحة');
}
window.CommunityFirebase = {
  ready:()=>auth.authStateReady(), signedIn:()=>!!sessionAuth.currentUser,
  currentUid:()=>auth.currentUser?.uid||'',
  authenticate:async (email,password,register)=>{
    const result=await (register?createUserWithEmailAndPassword(auth,email,password):signInWithEmailAndPassword(auth,email,password));
    let verificationSent=null;
    if(register) { auth.languageCode='ar'; try { await sendEmailVerification(result.user); verificationSent=true; } catch (_) { verificationSent=false; } }
    clearLegacy(); return { ...result, verificationSent };
  },
  currentEmail:()=>auth.currentUser?.email||'',
  googleLinked:()=>!!auth.currentUser?.providerData?.some(provider=>provider.providerId==='google.com'),
  isEmailVerified:()=>!auth.currentUser||auth.currentUser.emailVerified,
  reloadUser:async()=>{const user=auth.currentUser;if(!user)return true;await reload(user);await user.getIdToken(true);return user.emailVerified;},
  resendVerification:async()=>{if(!auth.currentUser) throw new Error('سجّل الدخول أولًا'); auth.languageCode='ar'; await sendEmailVerification(auth.currentUser);},
  signInGoogle:async()=>{
    const provider=new GoogleAuthProvider();
    let result;
    if(Capacitor.getPlatform()==='android') {
      const native=await FirebaseAuthentication.signInWithGoogle({useCredentialManager:true});
      const googleIdToken=native.credential?.idToken;
      const googleAccessToken=native.credential?.accessToken;
      if(!googleIdToken&&!googleAccessToken) throw new Error('لم يرجع Google بيانات الدخول. تحقق من إعداد Google Sign-In لهذا التطبيق.');
      const credential=GoogleAuthProvider.credential(googleIdToken||null,googleAccessToken||null);
      const user=auth.currentUser;
      result=user?(user.providerData.some(item=>item.providerId==='google.com')?{user}:await linkWithCredential(user,credential)):await signInWithCredential(auth,credential);
    } else {
      const user=auth.currentUser;
      result=user?(user.providerData.some(item=>item.providerId==='google.com')?{user}:await linkWithPopup(user,provider)):await signInWithPopup(auth,provider);
    }
    await reload(result.user); clearLegacy(); return result;
  },
  signOut:async()=>{ await signOut(auth); clearLegacy(); }, api
};
