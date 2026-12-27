(() => {
  'use strict';
  const overlay = document.getElementById('community-overlay'), root = document.getElementById('community-content');
  if (!overlay || !root) return;
  const categories = { quran:'القرآن الكريم', hadith:'الحديث الشريف', azkar:'الأذكار والأدعية', thought:'خواطر إيمانية', story:'قصص إسلامية', benefit:'فوائد دينية', qa:'سؤال وجواب', advice:'تذكير ونصيحة' };
  const modes = { latest:'أحدث المنشورات', popular:'الأكثر تفاعلًا', following:'أتابعهم' };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    home:'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
    saved:'M6 3h12v18l-6-4-6 4z',
    notifications:'M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
    me:'M20 21v-2a7 7 0 0 0-14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    like:'M20 8c0 5-8 11-8 11S4 13 4 8a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2z',
    details:'M21 11a9 9 0 0 1-9 9H5l1-4a9 9 0 1 1 15-5z',
    share:'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
    save:'M6 3h12v18l-6-4-6 4z',
    more:'M5 12h.1M12 12h.1M19 12h.1',
    compose:'M12 5v14M5 12h14',
    close:'M5 5l14 14M19 5 5 19',
    settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2'
  };
  const icon = (key, filled=false) => '<svg class="c-icon" viewBox="0 0 24 24" width="22" height="22" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[key]||'')+'"/></svg>';
  const navKeys = ['home','saved','compose','notifications','me'];
  overlay.querySelectorAll('.community-nav button').forEach((el,i)=>{
    const label=el.textContent.trim(); el.innerHTML=icon(navKeys[i]); el.setAttribute('aria-label',label); el.title=label;
  });
  overlay.querySelector('[data-c-action="close"]').innerHTML=icon('close');
  overlay.querySelector('[data-c-action="settings"]').innerHTML=icon('settings');
  const actionLabels = {like:'إعجاب',details:'التعليقات',share:'مشاركة',save:'حفظ',compose:'إنشاء منشور'};
  const btn = (a, label, id = '', extra = '') => `<button type="button" class="c-chip ${extra}" data-c-action="${a}" data-id="${esc(id)}"${label.includes('<svg') ? ` aria-label="${actionLabels[a]||a}"` : ''}>${label}</button>`;
  const date = t => new Date(Number(t) || Date.now()).toLocaleString('ar', { dateStyle:'medium', timeStyle:'short' });
  const avatar = p => p.avatar ? `<img class="c-avatar" alt="" src="${esc(p.avatar)}">` : `<span class="c-avatar">${esc((p.name || 'م').slice(0,1))}</span>`;
  let me = null, isAdmin = false, screen = '', mode = 'latest', category = '', cursor = null, posts = [], activePost = null, busy = false, generation = 0, imagePath = '', editing = '', reply = '', profileUid = '', sharedPostId = '', sharedKhatma = null;
  let pendingPost = new URL(location.href).searchParams.get('communityPost') || '';
  let khatmaLinked = false;
  async function authenticate(email, password, register) {
    try { await window.CommunityFirebase.authenticate(email,password,register); }
    catch (e) {
      const messages = {'auth/email-already-in-use':'البريد مسجل بالفعل، سجّل الدخول.', 'auth/operation-not-allowed':'تسجيل البريد غير مفعّل حاليًا.', 'auth/invalid-credential':'البريد أو كلمة المرور غير صحيحة.', 'auth/weak-password':'اختر كلمة مرور من 8 أحرف على الأقل.'};
      throw new Error(messages[e.code] || 'تعذّر تسجيل الدخول. تحقق من البيانات والاتصال.');
    }
  }
  function loginForm() {
    authForm(false);
  }
  function authForm(register) {
    show(`<section class="c-auth"><div class="c-brand-mark">✳</div><h2>${register?'إنشاء حساب':'تسجيل الدخول'}</h2><p>${register?'انضم إلى مجتمع الأشرف وشارك القراءة والختمات.':'مرحبًا بعودتك إلى مجتمع الأشرف.'}</p>
      <form id="c-login-form"><input type="hidden" name="register" value="${register?'yes':'no'}"><label>البريد الإلكتروني</label><input name="email" type="email" required autocomplete="email"><label>كلمة المرور</label><input name="password" type="password" ${register?'minlength="8"':''} required autocomplete="${register?'new-password':'current-password'}"><button class="c-primary" type="submit">${register?'إنشاء الحساب':'تسجيل الدخول'}</button></form>
      ${btn(register?'signIn':'signUp',register?'لديك حساب؟ سجّل الدخول':'ليس لديك حساب؟ أنشئ حسابًا')}</section>`,register?'signup':'login');
  }
  async function api(action, data = {}) {
    try {
      if(!window.CommunityFirebase) throw new Error('تعذّر تحميل خدمة المجتمع');
      await window.CommunityFirebase.ready();
      return await window.CommunityFirebase.api(action,data);
    }
    catch(e) {
      if (String(e.code||'').toUpperCase().includes('PERMISSION')) throw new Error('تعذّر الوصول إلى بيانات المجتمع. أعد تسجيل الدخول أو تحقق من صلاحيات الحساب.');
      if (e.code==='FAILED_PRECONDITION') throw new Error('تعذّر تحميل هذا التصنيف حاليًا. جرّب كل التصنيفات.');
      if (e.code || ['AbortError','TypeError','TimeoutError'].includes(e.name)) throw new Error('تعذّر الاتصال بالمجتمع، حاول مجددًا.');
      throw e;
    }
  }
  function show(html, page) {
    screen = page; root.innerHTML = html; root.scrollTop = 0;
    overlay.querySelectorAll('.community-nav button').forEach(el=>{
      const key=el.dataset.cAction;
      const active=key==='home'?page==='feed'&&!['saved','profile'].includes(mode):key==='saved'?page==='feed'&&mode==='saved':key==='notifications'?page==='notifications':key==='me'&&page==='profile'&&profileUid===me?.uid;
      el.classList.toggle('active',active); if(active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    });
  }
  function error(e) { const el = document.createElement('p'); el.className = 'c-error'; el.textContent = e.message || 'تعذّر الاتصال، حاول مجددًا'; root.prepend(el); }
  function loading(page) { show('<p class="c-muted">جارٍ التحميل…</p>', page); }
  function card(p) {
    return `<article class="c-post"><div class="c-row">${avatar(p)}<div class="c-author"><button class="c-link" data-c-action="profile" data-id="${esc(p.uid)}">${esc(p.name)}</button><span class="c-muted">${date(p.createdAt)}</span></div><button class="c-more" data-c-action="more" data-id="${esc(p.id)}" aria-label="المزيد">${icon('more')}</button></div><div class="c-post-body">
      <p style="white-space:pre-wrap">${esc(p.content)}</p>
      ${p.khatma ? `<div class="c-khatma-card"><small>ختمة جماعية</small><strong>${esc(p.khatma.title)}</strong>${btn('joinKhatma','عرض والانضمام',p.khatma.code)}</div>` : ''}
      ${p.sharedPost ? btn('sharedPost',`منشور ${esc(p.sharedPost.name)}`,p.sharedPost.id) : ''}
      ${p.reference ? `<p class="c-muted">المصدر المذكور: ${esc(p.reference)}</p>` : ''}
      <div class="c-actions">${btn('like',icon('like',p.liked)+' <span>'+p.likes+'</span>',p.id)}${btn('details',icon('details')+' <span>'+p.comments+'</span>',p.id)}${btn('share',icon('share'),p.id)}${btn('save',icon('save',p.saved),p.id)}</div></div></article>`;
  }
  function renderFeed() {
    const filters = ['saved','profile'].includes(mode) ? '' : `<div class="c-filters">${Object.entries(modes).map(([k,v]) => btn('mode',v,k,k===mode?'active':'')).join('')}</div>`;
    const title=mode==='saved'?'المحفوظات':mode==='profile'?'منشورات الحساب':'مساحة المجتمع';
    show(`<section class="c-feed-heading"><div class="c-feed-kicker"><span></span> مجتمع الأشرف</div><h2>${title}</h2><p>تواصل وشارك الفوائد والختمات.</p></section>
      <section class="c-compose-row">${me?avatar(me):''}<div class="c-compose-text">${btn('compose','شارك ما تود قوله…','', 'c-compose-link')}</div>${btn('compose',icon('compose'),'','c-compose-add')}</section>
      ${filters}<div class="c-feed-tools"><label for="c-category">التصنيف</label><select id="c-category" aria-label="تصنيف المنشورات"><option value="">كل التصنيفات</option>${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${category===k?'selected':''}>${v}</option>`).join('')}</select></div>
      ${me&&!khatmaLinked?`<aside class="c-link-prompt"><span>شارك ختماتك العامة بعد ربط حسابك</span>${btn('linkKhatma','ربط الحساب')}</aside>`:''}
      <div class="c-feed-list">${posts.length ? posts.map(card).join('') : '<div class="c-empty"><strong>لا توجد منشورات هنا بعد</strong><p>يمكنك بدء الحوار بمنشور جديد.</p></div>'}</div>${cursor ? btn('moreFeed','تحميل المزيد') : ''}`, 'feed');
  }
  async function feed(reset = true) {
    const g = ++generation;
    if (reset) { cursor = null; posts = []; renderFeed(); root.insertAdjacentHTML('beforeend','<p class="c-feed-status">جارٍ تحميل المنشورات…</p>'); }
    try {
      const result = await api('feed',{ mode, category, cursor, uid:profileUid || me.uid });
      if (g !== generation) return;
      posts.push(...result.posts); cursor = result.cursor; renderFeed();
    } catch (e) { if (g === generation) { if (reset) renderFeed(); root.insertAdjacentHTML('beforeend',`<div class="c-state"><p>${esc(e.message)}</p>${btn('retryFeed','إعادة تحميل المنشورات','','c-primary')}</div>`); } }
  }
  function profileForm(p = {}) {
    show(`<h2>ملف المجتمع</h2><p class="c-muted">اختر اسمًا يظهر للآخرين.</p><form id="c-profile-form"><label>الاسم</label><input name="name" maxlength="60" required value="${esc(p.name)}"><label>اسم المستخدم</label><input name="username" dir="ltr" pattern="[a-zA-Z0-9_]{3,24}" required value="${esc(p.username)}"><label>نبذة قصيرة</label><input name="bio" maxlength="200" value="${esc(p.bio)}"><button class="c-primary">حفظ الملف</button></form>${p.uid ? '<label>صورة الحساب</label><input type="file" id="c-avatar-upload" accept="image/jpeg,image/png,image/webp">' : ''}`, 'profileForm');
  }
  async function open() {
    window.AppBridge.openOverlay('#community-overlay'); loading('loading');
    try {
      await window.CommunityFirebase.ready();
      if (!window.CommunityFirebase.signedIn()) { loginForm(); return; }
      try { const r = await api('me'); me = r.profile; isAdmin = r.admin; }
      catch(e) { if (/أنشئ ملف المجتمع/.test(e.message)) { profileForm(); return; } throw e; }
      khatmaLinked=true;
      const sessionUid=me.uid;
      api('khatmaLink').then(link=>{
        if(me?.uid!==sessionUid) return;
        khatmaLinked=!!link;
        if(!link && screen==='feed' && !root.querySelector('.c-link-prompt')) {
          root.querySelector('.c-feed-list')?.insertAdjacentHTML('beforebegin',`<aside class="c-link-prompt"><span>شارك ختماتك العامة بعد ربط حسابك</span>${btn('linkKhatma','ربط الحساب')}</aside>`);
        }
      }).catch(()=>{});
      if (pendingPost && /^[A-Za-z0-9_-]{1,128}$/.test(pendingPost)) {
        const id = pendingPost;
        activePost = await api('postGet',{id});
        pendingPost = '';
        const url = new URL(location.href);
        if (url.searchParams.has('communityPost')) { url.searchParams.delete('communityPost'); history.replaceState(history.state,'',url); }
        return details(id);
      }
      mode = 'latest'; category = ''; await feed();
    } catch(e) { show(`<div class="c-state"><div class="c-state-icon">↻</div><h2>تعذّر فتح المجتمع</h2><p class="c-muted">${esc(e.message)}</p>${btn('retry','إعادة المحاولة','','c-primary')}${btn('recoverSession','إعادة تسجيل الدخول')}</div>`, 'error'); }
  }
  function compose(p = null) {
    editing = p?.id || '';
    imagePath = '';
    show(`<h2>${p?'تعديل المنشور':'إنشاء منشور'}</h2><form id="c-post-form"><textarea name="content" maxlength="5000" required placeholder="شارك فائدة أو تذكيرًا…">${esc(p?.content || '')}</textarea>${sharedKhatma?`<div class="c-khatma-card"><small>ختمة جماعية</small><strong>${esc(sharedKhatma.title)}</strong></div>`:''}<select name="category">${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${p?.category===k?'selected':''}>${v}</option>`).join('')}</select><input name="reference" maxlength="300" placeholder="المصدر أو المرجع إن وجد" value="${esc(p?.reference || '')}"><button class="c-primary">نشر</button></form>${btn('home','إلغاء')}`, 'compose');
  }
  async function upload(file, avatarUpload = false) {
    if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 2*1024*1024) throw new Error('اختر صورة JPG أو PNG أو WebP أقل من 2 MB');
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    let scale = Math.min(1, (avatarUpload?160:900)/Math.max(bitmap.width,bitmap.height));
    let data = '';
    try {
      for (let attempt=0; attempt<8; attempt++) {
        canvas.width=Math.max(1,Math.round(bitmap.width*scale)); canvas.height=Math.max(1,Math.round(bitmap.height*scale));
        canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
        data=canvas.toDataURL('image/jpeg',Math.max(.35,.78-attempt*.06));
        if (data.length<=175000) break;
        scale*=.8;
      }
    } finally { bitmap.close(); }
    if (data.length>175000) throw new Error('تعذّر تصغير الصورة');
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
    if (a==='signIn' || a==='signUp') return authForm(a==='signUp');
    if (a==='retry') return open();
    if (a==='retryFeed' && me) return feed();
    if (a==='recoverSession') { await window.CommunityFirebase.signOut(); me=null; return loginForm(); }
    if (!me) return open();
    if (a==='home' || a==='saved' || a==='mode' || a==='profilePosts') {
      mode = a==='saved'?'saved':a==='mode'?id:a==='profilePosts'?'profile':'latest';
      if (a==='profilePosts') profileUid=id; else profileUid=''; category=''; return feed();
    }
    if (a==='moreFeed') return feed(false);
    if (a==='compose') { sharedPostId=''; sharedKhatma=null; return compose(); }
    if (a==='me' || a==='profile') return profile(a==='me'?me.uid:id);
    if (a==='editProfile') return profileForm(me);
    if (a==='notifications') return notifications();
    if (a==='read') { await api('readNotification',{id}); return notifications(); }
    if (a==='settings') { show(`<h2>إعدادات المجتمع</h2>${btn('editProfile','تعديل الملف')}${btn('linkKhatma','ربط حساب الختمات')}${btn('shareKhatma','مشاركة ختمة')}${btn('blocked','الحسابات المحظورة')}${isAdmin?btn('admin','لوحة الإدارة'):''}${btn('logout','تسجيل الخروج')}<p class="c-muted">المحتوى المنشور من المستخدمين يحتاج مراجعة مصادره.</p>`, 'settings'); return; }
    if (a==='linkKhatma') {
      const uid=await window.AppBridge.kgEnsureCommunityUid?.();
      if(!uid) throw new Error('افتح الختمات أولًا لتجهيز الحساب');
      const link=await api('khatmaLink');
      if(link && link.khatmaUid!==uid) throw new Error('حساب المجتمع مرتبط بحساب ختمات آخر');
      await api('linkKhatma',{khatmaUid:uid});
      khatmaLinked=true; root.prepend(document.createTextNode('تم ربط الحسابين')); return;
    }
    if (a==='shareKhatma') {
      const uid=await window.AppBridge.kgEnsureCommunityUid?.();
      const link=await api('khatmaLink');
      if(!link || link.khatmaUid!==uid) throw new Error('اربط حساب الختمات من إعدادات المجتمع أولًا');
      const groups=await window.AppBridge.kgCommunityGroups();
      show(`<h2>مشاركة ختمة</h2><p>اختر ختمة من ختماتك النشطة.</p>${groups.map(g=>btn('publishKhatma',esc(g.title),g.inviteCode)).join('')||'<p>لا توجد ختمات نشطة أنشأتها.</p>'}`,'khatmas'); return;
    }
    if (a==='publishKhatma') {
      const groups=await window.AppBridge.kgCommunityGroups(), g=groups.find(x=>x.inviteCode===id);
      if(!g) throw new Error('الختمة غير متاحة');
      sharedKhatma=g; sharedPostId=''; return compose();
    }
    if (a==='joinKhatma') { window.AppBridge.kgOpenInvite(id); return; }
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
    if (a==='logout') { await window.CommunityFirebase.signOut(); me=null; isAdmin=false; loginForm(); return; }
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
    if (a==='shareInternal' && activePost) { sharedPostId=activePost.id; sharedKhatma=null; compose(); return; }
    if (a==='shareExternal' && activePost) { const url=new URL('https://almushaf-alashraf-b284b.web.app/'); url.searchParams.set('communityPost',activePost.id); const data={title:'مجتمع الأشرف',text:`${activePost.name}\n${activePost.content.slice(0,300)}`,url:String(url)}; if(navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(data.text+'\n'+url); return; }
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
  });
  overlay.addEventListener('submit', async e => {
    e.preventDefault(); if(busy) return; busy=true;
    try {
      const f=new FormData(e.target);
      if(e.target.id==='c-login-form') { await authenticate(f.get('email'),f.get('password'),f.get('register')==='yes'); await open(); }
      else if(e.target.id==='c-profile-form') { me=await api('profileSave',Object.fromEntries(f)); await open(); }
      else if(e.target.id==='c-post-form') { await api(editing?'postEdit':'postCreate',{...Object.fromEntries(f),id:editing,imagePath,sharedPostId,khatma:sharedKhatma}); sharedPostId=''; sharedKhatma=null; mode='latest'; await feed(); }
      else if(e.target.id==='c-comment-form') { await api('commentSave',{postId:activePost.id,content:f.get('content'),parentId:reply}); await details(activePost.id); }
      else if(e.target.id==='c-ban-form') { await api('adminBan',{uid:f.get('uid'),enabled:e.submitter.value==='yes'}); await dashboard(); }
    } catch(err) { error(err); } finally { busy=false; }
  });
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
