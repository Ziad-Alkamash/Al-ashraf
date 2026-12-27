// Firestore REST transport for WebView environments where WebChannel can stall.
export function createCommunityStore(auth, projectId) {
  const base='https://firestore.googleapis.com/v1/projects/'+projectId+'/databases/(default)/documents';
  const name=(c,id)=>'projects/'+projectId+'/databases/(default)/documents/'+c+'/'+id;
  const ref=(c,id)=>({c,id});
  const val=v=>v===null?{nullValue:null}:typeof v==='string'?{stringValue:v}:typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?{integerValue:String(v)}:Array.isArray(v)?{arrayValue:{values:v.map(val)}}:{mapValue:{fields:fields(v)}};
  const fields=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v!==undefined).map(([k,v])=>[k,val(v)]));
  const decode=v=>v==null?null:'stringValue'in v?v.stringValue:'integerValue'in v?Number(v.integerValue):'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:'arrayValue'in v?(v.arrayValue.values||[]).map(decode):'mapValue'in v?unfields(v.mapValue.fields||{}):null;
  const unfields=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,decode(v)]));
  async function request(url,method='GET',body) {
    const token=await auth.currentUser?.getIdToken();
    if(!token) throw new Error('سجّل الدخول أولًا');
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),20000);
    try {
      const send=token=>fetch(url,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal});
      let r=await send(token);
      if(r.status===401 && auth.currentUser) r=await send(await auth.currentUser.getIdToken(true));
      const data=await r.json().catch(()=>null);
      if(!r.ok) {const e=new Error(data?.error?.message||'تعذّر الاتصال بالمجتمع'); e.code=data?.error?.status||'network'; e.status=r.status; if(r.status===404) return null; throw e;}
      return data;
    } finally {clearTimeout(timer);}
  }
  const snapshot=(r,d)=>({id:r.id,exists:()=>!!d,data:()=>d?unfields(d.fields):undefined});
  async function getDoc(r) {return snapshot(r,await request(base+'/'+r.c+'/'+r.id));}
  const where=(f,op,v)=>({type:'where',f,op,v});
  const orderBy=(f,d='asc')=>({type:'order',f,d});
  const limit=n=>({type:'limit',n});
  const startAfter=s=>({type:'cursor',s});
  const query=(c,...constraints)=>({c:typeof c==='string'?c:c.c,constraints});
  async function getDocs(q) {
    const sq={from:[{collectionId:q.c}]}, filters=[], orders=[];
    for(const x of q.constraints) {
      if(x.type==='where') filters.push({fieldFilter:{field:{fieldPath:x.f},op:({'==':'EQUAL','>':'GREATER_THAN','>=':'GREATER_THAN_OR_EQUAL','<=':'LESS_THAN_OR_EQUAL'})[x.op]||'EQUAL',value:val(x.v)}});
      if(x.type==='order') orders.push({field:{fieldPath:x.f},direction:x.d==='desc'?'DESCENDING':'ASCENDING'});
      if(x.type==='limit') sq.limit=x.n;
      if(x.type==='cursor') sq.startAt={values:orders.map(o=>val(x.s.data()[o.field.fieldPath])),before:false};
    }
    if(filters.length) sq.where=filters.length===1?filters[0]:{compositeFilter:{op:'AND',filters}};
    if(orders.length) sq.orderBy=orders;
    const rows=await request(base+':runQuery','POST',{structuredQuery:sq});
    return {docs:(rows||[]).filter(x=>x.document).map(x=>snapshot({id:x.document.name.split('/').pop()},x.document))};
  }
  const write=(r,data,merge=false)=>({update:{name:name(r.c,r.id),fields:fields(data)},...(merge?{updateMask:{fieldPaths:Object.keys(data)}}:{})});
  const remove=r=>({delete:name(r.c,r.id)});
  const commit=writes=>request(base+':commit','POST',{writes});
  const setDoc=(r,d)=>commit([write(r,d)]);
  const updateDoc=(r,d)=>commit([write(r,d,true)]);
  const deleteDoc=r=>commit([remove(r)]);
  const increment=n=>({__increment:n});
  function writeBatch() {
    const writes=[];
    return {set:(r,d)=>writes.push(write(r,d)),delete:r=>writes.push(remove(r)),update:(r,d)=>{
      const transforms=Object.entries(d).filter(([,v])=>v&&typeof v==='object'&&'__increment'in v);
      if(transforms.length) writes.push({transform:{document:name(r.c,r.id),fieldTransforms:transforms.map(([k,v])=>({fieldPath:k,increment:val(v.__increment)}))}});
      else writes.push(write(r,d,true));
    },commit:()=>commit(writes)};
  }
  // Name claims are checked atomically by security rules and create-only preconditions.
  async function runTransaction(_db,fn) {
    const writes=[];
    const tx={get:getDoc,set:(r,d)=>writes.push(write(r,d)),delete:r=>writes.push(remove(r))};
    const result=await fn(tx); await commit(writes); return result;
  }
  async function getCountFromServer(q) {
    const sq={from:[{collectionId:q.c}]};
    const filters=q.constraints.filter(x=>x.type==='where').map(x=>({fieldFilter:{field:{fieldPath:x.f},op:'EQUAL',value:val(x.v)}}));
    if(filters.length) sq.where=filters.length===1?filters[0]:{compositeFilter:{op:'AND',filters}};
    const rows=await request(base+':runAggregationQuery','POST',{structuredAggregationQuery:{structuredQuery:sq,aggregations:[{alias:'count',count:{}}]}});
    return {data:()=>({count:Number(rows?.[0]?.result?.aggregateFields?.count?.integerValue||0)})};
  }
  const doc=(db,c,id)=>typeof c==='string'?ref(c,id):ref(db.c,crypto.randomUUID().replace(/-/g,''));
  return {db:{},doc,collection:(db,c)=>({c:typeof db==='string'?db:c}),getDoc,getDocs,setDoc,updateDoc,deleteDoc,query,where,orderBy,limit,startAfter,runTransaction,writeBatch,increment,getCountFromServer,initializeFirestore:()=>({}),memoryLocalCache:()=>({}),getFirestore:()=>({})};
}
