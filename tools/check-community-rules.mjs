import { initializeApp } from 'firebase/app';
import { initializeAuth, inMemoryPersistence, connectAuthEmulator, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, doc, setDoc, getDoc, writeBatch, updateDoc, increment } from 'firebase/firestore';
import assert from 'node:assert/strict';
const projectId='demo-alashraf-community';
function client(name) {
  const app=initializeApp({projectId,apiKey:'demo'},name);
  const auth=initializeAuth(app,{persistence:inMemoryPersistence});
  connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
  const db=getFirestore(app); connectFirestoreEmulator(db,'127.0.0.1',8080);
  return {auth,db};
}
const a=client('first'), b=client('second');
const u=(await createUserWithEmailAndPassword(a.auth,'first@example.test','Password123!')).user.uid;
const v=(await createUserWithEmailAndPassword(b.auth,'second@example.test','Password123!')).user.uid;
async function profile(db,uid,username) {
  const batch=writeBatch(db);
  batch.set(doc(db,'communityNames',username),{uid});
  batch.set(doc(db,'communityProfiles',uid),{uid,username,name:username,bio:'',avatar:'',createdAt:1});
  await batch.commit();
}
await profile(a.db,u,'first_user'); await profile(b.db,v,'second_user');
const post=doc(a.db,'communityPosts','post1');
await setDoc(post,{uid:u,name:'first_user',username:'first_user',avatar:'',content:'نص',category:'advice',reference:'',image:'',imagePath:'',sharedPost:null,createdAt:1,updatedAt:1,likes:0,comments:0});
await assert.rejects(updateDoc(doc(b.db,'communityPosts','post1'),{content:'تعديل غير مصرح'}));
await assert.rejects(updateDoc(doc(b.db,'communityPosts','post1'),{likes:increment(1)}));
await assert.rejects(setDoc(doc(a.db,'communityPosts','imagepost'),{uid:u,name:'first_user',content:'نص',image:'data:image/jpeg;base64,AA',imagePath:'',likes:0,comments:0}));
const batch=writeBatch(b.db);
batch.set(doc(b.db,'communityLikes',v+'_post1'),{uid:v,target:'post1',createdAt:1});
batch.update(doc(b.db,'communityPosts','post1'),{likes:increment(1)});
await batch.commit();
assert.equal((await getDoc(post)).data().likes,1);
await setDoc(doc(b.db,'communityComments','comment1'),{uid:v,name:'second_user',postId:'post1',parentId:'',content:'تعليق',createdAt:1});
await assert.rejects(updateDoc(doc(a.db,'communityComments','comment1'),{content:'غير مصرح'}));
console.log('Community rules checks passed');
process.exit(0);
