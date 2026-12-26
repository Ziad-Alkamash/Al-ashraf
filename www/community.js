(() => {
  'use strict';
  const overlay = document.getElementById('community-overlay'), root = document.getElementById('community-content');
  if (!overlay || !root) return;
  const config = window.FIREBASE_KHATMA_CONFIG;
  const endpoint = `https://us-central1-${config.projectId}.cloudfunctions.net/communityApi`;
  const categories = { quran:'القرآن الكريم', hadith:'الحديث الشريف', azkar:'الأذكار والأدعية', thought:'خواطر إيمانية', story:'قصص إسلامية', benefit:'فوائد دينية', qa:'سؤال وجواب', advice:'تذكير ونصيحة' };
  const modes = { latest:'أحدث المنشورات', popular:'الأكثر تفاعلًا', following:'أتابعهم' };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const btn = (a, label, id = '', extra = '') => `<button type="button" class="c-chip ${extra}" data-c-action="${a}" data-id="${esc(id)}">${label}</button>`;
  const date = t => new Date(Number(t) || Date.now()).toLocaleString('ar', { dateStyle:'medium', timeStyle:'short' });
  const avatar = p => p.avatar ? `<img class="c-avatar" alt="" src="${esc(p.avatar)}">` : `<span class="c-avatar">${esc((p.name || 'م').slice(0,1))}</span>`;
  let me = null, isAdmin = false, screen = '', mode = 'latest', category = '', cursor = null, posts = [], activePost = null, busy = false, generation = 0, imagePath = '', editing = '', reply = '', profileUid = '', sharedPostId = '';
  let pendingPost = new URL(location.href).searchParams.get('communityPost') || '';
  const sessionKey = 'almus-hraf:communityAuth';
  let session = null;
  try { session = JSON.parse(localStorage.getItem(sessionKey) || 'null'); } catch (_) {}
  function saveSession(s) { session = s; try { localStorage.setItem(sessionKey, JSON.stringify(s)); } catch (_) {} }
  async function authRequest(url, body, form = false) {
    const r = await fetch(url, { method:'POST', headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json'}, body:form?new URLSearchParams(body):JSON.stringify(body), signal:AbortSignal.timeout(20000) });
    const d = await r.json();
    if (!r.ok) throw new Error('تعذّر تسجيل الدخول. تحقق من البيانات أو الاتصال.');
    return d;
  }
  async function authenticate(email, password, register) {
    const d = await authRequest(`https://identitytoolkit.googleapis.com/v1/accounts:${register?'signUp':'signInWithPassword'}?key=${encodeURIComponent(config.apiKey)}`, {email,password,returnSecureToken:true});
    saveSession({token:d.idToken,refresh:d.refreshToken,expires:Date.now()+Number(d.expiresIn)*1000});
  }
  async function authToken() {
    if (!session?.refresh) throw new Error('سجّل الدخول أولًا');
    if (session.expires < Date.now()+60000) {
      const d = await authRequest(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(config.apiKey)}`, {grant_type:'refresh_token',refresh_token:session.refresh}, true);
      saveSession({token:d.id_token,refresh:d.refresh_token,expires:Date.now()+Number(d.expires_in)*1000});
    }
    return session.token;
  }
  function loginForm() {
    show(`<section class="c-hero"><h2>أهلًا بك في المجتمع</h2><p>سجّل الدخول للمشاركة وحفظ حسابك عبر الأجهزة.</p></section><form id="c-login-form"><label>البريد الإلكتروني</label><input name="email" type="email" required autocomplete="email"><label>كلمة المرور</label><input name="password" type="password" minlength="8" required autocomplete="current-password"><div class="c-actions"><button class="c-primary" name="action" value="login">تسجيل الدخول</button><button name="action" value="register">إنشاء حساب</button></div></form>`, 'login');
  }
  async function api(action, data = {}) {
    const token = await authToken();
    const r = await fetch(endpoint, { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:`Bearer ${token}` }, body:JSON.stringify({ action, ...data }), signal:AbortSignal.timeout(30000) });
    const body = await r.json();
    if (!r.ok) throw new Error(body.error || 'تعذّر الاتصال بالمجتمع');
    return body.result;
  }
  function show(html, page) { screen = page; root.innerHTML = html; root.scrollTop = 0; }
  function error(e) { const el = document.createElement('p'); el.className = 'c-error'; el.textContent = e.message || 'تعذّر الاتصال، حاول مجددًا'; root.prepend(el); }
  function loading(page) { show('<p class="c-muted">جارٍ التحميل…</p>', page); }
  function card(p) {
    return `<article class="c-card"><div class="c-row">${avatar(p)}<button class="c-link" data-c-action="profile" data-id="${esc(p.uid)}">${esc(p.name)}</button><span class="c-muted">${date(p.createdAt)}</span></div>
      <p class="c-muted">${esc(categories[p.category] || '')} · محتوى من المستخدم</p><p style="white-space:pre-wrap">${esc(p.content)}</p>
      ${p.sharedPost ? btn('sharedPost',`منشور ${esc(p.sharedPost.name)}`,p.sharedPost.id) : ''}
      ${p.reference ? `<p class="c-muted">المصدر المذكور: ${esc(p.reference)}</p>` : ''}${p.image ? `<img class="c-photo" src="${esc(p.image)}" alt="صورة المنشور" loading="lazy">` : ''}
      <div class="c-actions">${btn('like',`${p.liked ? '♥' : '♡'} ${p.likes}`,p.id)}${btn('details',`تعليقات ${p.comments}`,p.id)}${btn('save',p.saved ? 'إزالة الحفظ' : 'حفظ',p.id)}${btn('share','مشاركة',p.id)}${btn('more','المزيد',p.id)}</div></article>`;
  }
  function renderFeed() {
    const filters = ['saved','profile'].includes(mode) ? '' : `<div class="c-filters">${Object.entries(modes).map(([k,v]) => btn('mode',v,k,k===mode?'active':'')).join('')}</div>`;
    show(`<section class="c-hero"><p class="c-muted">المجتمع الإسلامي</p><h2>${mode==='saved'?'المنشورات المحفوظة':mode==='profile'?'منشورات الحساب':'مساحة للمعرفة والرفقة'}</h2>${btn('compose','＋ إنشاء منشور','', 'c-primary')}</section>
      ${filters}<select id="c-category" aria-label="تصنيف المنشورات"><option value="">كل التصنيفات</option>${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${category===k?'selected':''}>${v}</option>`).join('')}</select>
      ${posts.length ? posts.map(card).join('') : '<p class="c-muted">لا توجد منشورات هنا بعد.</p>'}${cursor ? btn('moreFeed','تحميل المزيد') : ''}`, 'feed');
  }
  async function feed(reset = true) {
    const g = ++generation;
    if (reset) { cursor = null; posts = []; loading('feed'); }
    try {
      const result = await api('feed',{ mode, category, cursor, uid:profileUid || me.uid });
      if (g !== generation) return;
      posts.push(...result.posts); cursor = result.cursor; renderFeed();
    } catch (e) { if (g === generation) { if (reset) renderFeed(); error(e); } }
  }
  function profileForm(p = {}) {
    show(`<h2>ملف المجتمع</h2><p class="c-muted">اختر اسمًا يظهر للآخرين.</p><form id="c-profile-form"><label>الاسم</label><input name="name" maxlength="60" required value="${esc(p.name)}"><label>اسم المستخدم</label><input name="username" dir="ltr" pattern="[a-zA-Z0-9_]{3,24}" required value="${esc(p.username)}"><label>نبذة قصيرة</label><input name="bio" maxlength="200" value="${esc(p.bio)}"><button class="c-primary">حفظ الملف</button></form>${p.uid ? '<label>صورة الحساب</label><input type="file" id="c-avatar-upload" accept="image/jpeg,image/png,image/webp">' : ''}`, 'profileForm');
  }
  async function open() {
    window.AppBridge.openOverlay('#community-overlay'); loading('loading');
    try {
      if (!session) { loginForm(); return; }
      try { const r = await api('me'); me = r.profile; isAdmin = r.admin; }
      catch(e) { if (/أنشئ ملف المجتمع/.test(e.message)) { profileForm(); return; } throw e; }
      if (pendingPost && /^[A-Za-z0-9_-]{1,128}$/.test(pendingPost)) {
        const id = pendingPost;
        activePost = await api('postGet',{id});
        pendingPost = '';
        const url = new URL(location.href);
        if (url.searchParams.has('communityPost')) { url.searchParams.delete('communityPost'); history.replaceState(history.state,'',url); }
        return details(id);
      }
      mode = 'latest'; category = ''; await feed();
    } catch(e) { show(`${btn('retry','إعادة المحاولة')}`, 'error'); error(e); }
  }
  function compose(p = null) {
    editing = p?.id || ''; imagePath = p?.imagePath || '';
    show(`<h2>${p?'تعديل المنشور':'إنشاء منشور'}</h2><form id="c-post-form"><textarea name="content" maxlength="5000" required placeholder="شارك فائدة أو تذكيرًا…">${esc(p?.content || '')}</textarea><select name="category">${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${p?.category===k?'selected':''}>${v}</option>`).join('')}</select><input name="reference" maxlength="300" placeholder="المصدر أو المرجع إن وجد" value="${esc(p?.reference || '')}"><label>إرفاق صورة</label><input type="file" id="c-image" accept="image/jpeg,image/png,image/webp"><div id="c-preview">${p?.image?`<img class="c-photo" src="${esc(p.image)}" alt="معاينة">`:''}</div>${btn('removeImage','إزالة الصورة')}<button class="c-primary">نشر</button></form>${btn('home','إلغاء')}`, 'compose');
  }
  async function upload(file, avatarUpload = false) {
    if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 2*1024*1024) throw new Error('اختر صورة JPG أو PNG أو WebP أقل من 2 MB');
    const data = await new Promise((resolve,reject) => { const r = new FileReader(); r.onload=()=>resolve(r.result); r.onerror=reject; r.readAsDataURL(file); });
    return api('upload',{ image:data, avatar:avatarUpload });
  }
  async function details(id) {
    activePost = posts.find(p=>p.id===id) || activePost;
    if (!activePost || activePost.id !== id) throw new Error('افتح المنشور من القائمة');
    reply = ''; loading('details');
    const comments = await api('comments',{id});
    show(`${card(activePost)}<h3>التعليقات</h3>${comments.map(c=>`<article class="c-card"><strong>${esc(c.name)}</strong><p>${c.parentId?'رد · ':''}${esc(c.content)}</p><div class="c-actions">${btn('reply','رد',c.id)}${c.uid===me.uid?btn('editComment','تعديل',c.id)+btn('deleteComment','حذف',c.id):''}${btn('reportComment','إبلاغ',c.id)}</div></article>`).join('')}
      <form id="c-comment-form"><input name="content" maxlength="1500" required placeholder="اكتب تعليقًا"><p id="c-reply-label" class="c-muted"></p><button class="c-primary">إرسال</button></form>`, 'details');
    root._comments = comments;
  }
  async function profile(uid) {
    loading('profile'); const p = await api('profile',{uid});
    profileUid = uid;
    show(`<section class="c-card"><div class="c-row">${avatar(p)}<h2>${esc(p.name)}</h2></div><p dir="ltr">@${esc(p.username)}</p><p>${esc(p.bio)}</p><p class="c-muted">منذ ${date(p.createdAt)} · ${p.posts} منشور · ${p.followers} متابع · ${p.following} يتابع</p>
      ${uid===me.uid?btn('editProfile','تعديل الملف'):btn('follow',p.isFollowing?'إلغاء المتابعة':'متابعة',uid)+btn('block','حظر المستخدم',uid)}</section>${btn('profilePosts','عرض المنشورات',uid)}${btn('followers','المتابعون والمتابَعون',uid)}`, 'profile');
  }
  async function notifications() {
    loading('notifications'); const list = await api('notifications');
    const labels = {like:'أعجب بمنشورك',comment:'علّق على منشورك',reply:'رد على تعليقك',follow:'بدأ متابعتك'};
    show(`<h2>الإشعارات</h2>${list.map(n=>`<article class="c-card"><p>${labels[n.type] || ''} ${n.read?'':'●'}</p><p class="c-muted">${date(n.createdAt)}</p>${n.postId?btn('sharedPost','فتح المنشور',n.postId):''}${btn('read','تحديد كمقروء',n.id)}</article>`).join('') || '<p>لا توجد إشعارات.</p>'}`, 'notifications');
  }
  async function dashboard() {
    loading('admin'); const d = await api('adminDashboard');
    show(`<h2>إدارة المجتمع</h2><p>المستخدمون ${d.users} · المنشورات ${d.posts} · التعليقات ${d.comments}</p><p>البلاغات ${d.reports} · المعلقة ${d.pending}</p>${d.items.map(x=>`<article class="c-card"><p>${esc(x.kind)} · ${esc(x.target)}</p><p>${esc(x.reason)}</p>${btn('inspect','عرض المحتوى',x.id)}${btn('resolve','إغلاق البلاغ',x.id)}${btn('removeReport','حذف المحتوى',x.id)}</article>`).join('')}<form id="c-ban-form"><input name="uid" required placeholder="معرّف المستخدم"><button name="enabled" value="yes">إيقاف</button><button name="enabled" value="no">إلغاء الإيقاف</button></form>`, 'admin');
    root.insertAdjacentHTML('afterbegin', `<p class="c-muted">بلاغات المنشورات ${d.reportedPosts} · بلاغات التعليقات ${d.reportedComments}</p>`);
    root.insertAdjacentHTML('beforeend', btn('adminUser','البحث عن حساب'));
  }
  async function handle(a, id) {
    if (a==='close') { generation++; window.AppBridge.closeOverlay('#community-overlay'); return; }
    if (a==='retry') return open();
    if (a==='home' || a==='saved' || a==='mode' || a==='profilePosts') {
      mode = a==='saved'?'saved':a==='mode'?id:a==='profilePosts'?'profile':'latest';
      if (a==='profilePosts') profileUid=id; else profileUid=''; category=''; return feed();
    }
    if (a==='moreFeed') return feed(false);
    if (a==='compose') { sharedPostId=''; return compose(); }
    if (a==='me' || a==='profile') return profile(a==='me'?me.uid:id);
    if (a==='editProfile') return profileForm(me);
    if (a==='notifications') return notifications();
    if (a==='read') { await api('readNotification',{id}); return notifications(); }
    if (a==='settings') { show(`<h2>إعدادات المجتمع</h2>${btn('editProfile','تعديل الملف')}${btn('blocked','الحسابات المحظورة')}${btn('enablePush','تفعيل إشعارات الجهاز')}${btn('disablePush','إيقاف إشعارات الجهاز')}${isAdmin?btn('admin','لوحة الإدارة'):''}${btn('logout','تسجيل الخروج')}<p class="c-muted">المحتوى المنشور من المستخدمين يحتاج مراجعة مصادره.</p>`, 'settings'); return; }
    if (a==='enablePush') {
      const plugin=window.Capacitor?.Plugins?.PushNotifications;
      if (!plugin) throw new Error('إشعارات الجهاز متاحة في التطبيق المثبت');
      let permission=await plugin.checkPermissions();
      if (permission.receive!=='granted') permission=await plugin.requestPermissions();
      if (permission.receive!=='granted') throw new Error('لم يُمنح إذن الإشعارات');
      const listener=await plugin.addListener('registration',async t=>{
        try { await api('pushRegister',{token:t.value}); root.prepend(document.createTextNode('تم تفعيل الإشعارات')); }
        catch(e) { error(e); } finally { await listener.remove(); }
      });
      try { await plugin.register(); } catch(e) { await listener.remove(); throw e; } return;
    }
    if (a==='disablePush') { await api('pushRemove'); root.prepend(document.createTextNode('تم إيقاف الإشعارات')); return; }
    if (a==='logout') { try { await api('pushRemove'); } catch (_) {} saveSession(null); me=null; isAdmin=false; loginForm(); return; }
    if (a==='admin') return dashboard();
    if (a==='adminUser') {
      const uid=prompt('معرّف المستخدم'); if (!uid) return;
      const p=await api('adminUser',{uid});
      if (!p) throw new Error('الحساب غير موجود');
      show(`<h2>إدارة الحساب</h2><article class="c-card"><p>${esc(p.name)} · @${esc(p.username)}</p><p>${p.banned?'موقوف':'نشط'}</p>${btn(p.banned?'unbanUser':'banUser',p.banned?'إلغاء الإيقاف':'إيقاف الحساب',uid)}</article>${btn('admin','رجوع')}`, 'adminUser'); return;
    }
    if (a==='banUser' || a==='unbanUser') { if(confirm('تغيير حالة الحساب؟')) { await api('adminBan',{uid:id,enabled:a==='banUser'}); return dashboard(); } return; }
    if (a==='inspect') {
      const reports=await api('adminDashboard'); const report=reports.items.find(x=>x.id===id);
      if (!report) throw new Error('البلاغ غير موجود');
      const item=await api('adminInspect',{kind:report.kind,id:report.target});
      show(`<h2>مراجعة المحتوى</h2><article class="c-card"><p>${esc(item?.name || '')}</p><p>${esc(item?.content || 'المحتوى غير متاح')}</p></article>${btn('admin','رجوع')}`, 'inspect'); return;
    }
    if (a==='resolve' || a==='removeReport') { if (a==='removeReport' && !confirm('حذف المحتوى؟')) return; await api('adminResolve',{id,remove:a==='removeReport'}); return dashboard(); }
    if (a==='details') return details(id);
    const p = posts.find(x=>x.id===id) || (activePost?.id===id?activePost:null);
    if (['like','save'].includes(a) && p) { const key=a==='like'?'liked':'saved'; await api(a==='like'?'like':'bookmark',{id,enabled:!p[key]}); p[key]=!p[key]; if(a==='like') p.likes+=p[key]?1:-1; if(screen==='details') return details(p.id); return renderFeed(); }
    if (a==='follow' || a==='block' || a==='unblock') { const pr=await api('profile',{uid:id}); await api(a==='unblock'?'block':a,{id,enabled:a==='block'?true:a==='unblock'?false:!pr.isFollowing}); return a==='block'?feed():profile(id); }
    if (a==='blocked') { const list=await api('blocked'); show(`<h2>الحسابات المحظورة</h2>${list.map(p=>`<article class="c-card">${esc(p.name)} ${btn('unblock','إلغاء الحظر',p.uid)}</article>`).join('') || '<p>لا توجد حسابات محظورة.</p>'}`, 'blocked'); return; }
    if (a==='manageBlocks') return handle('blocked','');
    if (a==='more' && p) { activePost=p; show(`<h2>خيارات المنشور</h2>${p.uid===me.uid?btn('editPost','تعديل',id)+btn('deletePost','حذف',id):''}${btn('report','إبلاغ',id)}${btn('block','حظر صاحب المنشور',p.uid)}${btn('home','رجوع')}`, 'options'); return; }
    if (a==='editPost' && p) return compose(p);
    if (a==='deletePost') { if(confirm('حذف المنشور؟')) { await api('postDelete',{id}); return feed(); } return; }
    if (a==='report' || a==='reportComment') { const reason=prompt('سبب الإبلاغ'); if(reason) { await api('report',{id,kind:a==='report'?'post':'comment',reason}); root.prepend(document.createTextNode('تم إرسال البلاغ')); } return; }
    if (a==='reply') { reply=id; root.querySelector('#c-reply-label').textContent='الرد على تعليق'; root.querySelector('[name=content]').focus(); return; }
    if (a==='editComment' || a==='deleteComment') { const c=root._comments.find(x=>x.id===id); if (!c) return; if(a==='deleteComment') { if(!confirm('حذف التعليق؟')) return; await api('commentDelete',{id,postId:activePost.id}); } else { const content=prompt('تعديل التعليق',c.content); if(!content) return; await api('commentSave',{id,postId:activePost.id,content}); } return details(activePost.id); }
    if (a==='share' && p) { activePost=p; show(`<h2>مشاركة المنشور</h2>${btn('shareInternal','مشاركة داخل المجتمع',id)}${btn('shareExternal','مشاركة خارجية',id)}`, 'share'); return; }
    if (a==='shareInternal' && activePost) { sharedPostId=activePost.id; compose(); return; }
    if (a==='shareExternal' && activePost) { const url=new URL('https://almushaf-alashraf-b284b.web.app/'); url.searchParams.set('communityPost',activePost.id); const data={title:'المجتمع الإسلامي',text:`${activePost.name}\n${activePost.content.slice(0,300)}`,url:String(url)}; if(navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(data.text+'\n'+url); return; }
    if (a==='sharedPost') { activePost=await api('postGet',{id}); return details(id); }
    if (a==='followers') { const r=await api('connections',{uid:id}); show(`<h2>المتابعون</h2>${r.followers.map(x=>btn('profile',esc(x.name),x.uid)).join('')}<h2>يتابع</h2>${r.following.map(x=>btn('profile',esc(x.name),x.uid)).join('')}`, 'connections'); }
  }
  overlay.addEventListener('click', async e => {
    const b=e.target.closest('[data-c-action]'); if(!b || busy) return;
    busy=true; try { await handle(b.dataset.cAction,b.dataset.id || ''); } catch(err) { error(err); } finally { busy=false; }
  });
  overlay.addEventListener('change', async e => {
    if(e.target.id==='c-category') { category=e.target.value; await feed(); }
    if(e.target.id==='c-avatar-upload' && e.target.files[0]) {
      try { await upload(e.target.files[0],true); const r=await api('me'); me=r.profile; await profile(me.uid); } catch(err) { error(err); }
    }
    if(e.target.id==='c-image' && e.target.files[0]) {
      try { const file=e.target.files[0]; const result=await upload(file); imagePath=result.path; root.querySelector('#c-preview').innerHTML=`<img class="c-photo" src="${esc(result.url)}" alt="معاينة">`; } catch(err) { error(err); }
    }
  });
  overlay.addEventListener('submit', async e => {
    e.preventDefault(); if(busy) return; busy=true;
    try {
      const f=new FormData(e.target);
      if(e.target.id==='c-login-form') { await authenticate(f.get('email'),f.get('password'),e.submitter?.value==='register'); await open(); }
      else if(e.target.id==='c-profile-form') { me=await api('profileSave',Object.fromEntries(f)); await open(); }
      else if(e.target.id==='c-post-form') { await api(editing?'postEdit':'postCreate',{...Object.fromEntries(f),id:editing,imagePath,sharedPostId}); sharedPostId=''; mode='latest'; await feed(); }
      else if(e.target.id==='c-comment-form') { await api('commentSave',{postId:activePost.id,content:f.get('content'),parentId:reply}); await details(activePost.id); }
      else if(e.target.id==='c-ban-form') { await api('adminBan',{uid:f.get('uid'),enabled:e.submitter.value==='yes'}); await dashboard(); }
    } catch(err) { error(err); } finally { busy=false; }
  });
  root.addEventListener('click', e => { if(e.target.closest('[data-c-action="removeImage"]')) { imagePath=''; root.querySelector('#c-preview').replaceChildren(); root.querySelector('#c-image').value=''; } });
  let startY = null;
  root.addEventListener('touchstart', e => { startY = root.scrollTop===0 ? e.touches[0].clientY : null; }, {passive:true});
  root.addEventListener('touchend', e => { if(screen==='feed' && startY!==null && e.changedTouches[0].clientY-startY>90 && !busy) feed(); startY=null; }, {passive:true});
  window.openIslamicCommunity = open;
  if (pendingPost && /^[A-Za-z0-9_-]{1,128}$/.test(pendingPost)) window.addEventListener('load', () => setTimeout(open, 2500));
  const push = window.Capacitor?.Plugins?.PushNotifications;
  if (push) Promise.resolve(push.addListener('pushNotificationActionPerformed', event => {
    const id = event?.notification?.data?.communityPost;
    if (typeof id === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(id)) { pendingPost = id; open(); }
  })).catch(() => {});
})();
