(() => {
  'use strict';
  const overlay = document.getElementById('community-overlay'), root = document.getElementById('community-content');
  if (!overlay || !root) return;
  const categories = { quran:'القرآن الكريم', hadith:'الحديث الشريف', azkar:'الأذكار والأدعية', thought:'خواطر إيمانية', story:'قصص إسلامية', benefit:'فوائد دينية', qa:'سؤال وجواب', advice:'تذكير ونصيحة' };
  const modes = { recommended:'لك', latest:'الأحدث', popular:'الأكثر تفاعلًا', following:'أتابعهم' };
  const tagOptions=['تدبر','حديث','سؤال','ختمة','ذكر','فائدة','تذكير'];
  const hiddenPrefKey=uid=>'ashraf:community-hidden:'+uid, draftKey=uid=>'ashraf:community-draft:'+uid;
  const expandedPosts=new Set(); let hiddenCategories=new Set(), quietReading=false;
  function loadCommunityPrefs(){try{hiddenCategories=new Set(JSON.parse(localStorage.getItem(hiddenPrefKey(me.uid))||'[]'));}catch(_){hiddenCategories=new Set();}}
  const actionWords={
    ar:['إعجاب','تعليق','مشاركة','حفظ'],en:['Like','Comment','Share','Save'],
    fa:['پسند','نظر','اشتراک','ذخیره'],fr:['J’aime','Commenter','Partager','Enregistrer'],
    tr:['Beğen','Yorum','Paylaş','Kaydet'],ur:['پسند','تبصرہ','شیئر','محفوظ'],
    id:['Suka','Komentar','Bagikan','Simpan'],ru:['Нравится','Комментарий','Поделиться','Сохранить'],
    es:['Me gusta','Comentar','Compartir','Guardar']
  };
  const words=()=>actionWords[window.appI18n?.getSavedLang?.()||'ar']||actionWords.ar;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    home:'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
    saved:'M6 3h12v18l-6-4-6 4z',
    notifications:'M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
    me:'M20 21v-2a7 7 0 0 0-14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    like:'M20 8c0 5-8 11-8 11S4 13 4 8a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2z',
    details:'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-4.2A8.5 8.5 0 1 1 21 11.5z',
    share:'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
    save:'M6 3h12v18l-6-4-6 4z',
    more:'M5 12h.1M12 12h.1M19 12h.1',
    copy:'M8 8h12v13H8zM16 8V4H4v13h4',
    flag:'M5 21V4m0 0c5-4 8 4 14 0v11c-6 4-9-4-14 0',
    block:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.6 5.6l12.8 12.8',
    editPost:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z',
    deletePost:'M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m4 4v7m6-7v7',
    compose:'M12 5v14M5 12h14',
    close:'M5 5l14 14M19 5 5 19',
    settings:'M4 6h16M4 12h16M4 18h16',
    search:'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
    back:'M4 12h15m-6-6 6 6-6 6'
  };
  const icon = (key, filled=false) => '<svg class="c-icon" viewBox="0 0 24 24" width="22" height="22" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[key]||'')+'"/></svg>';
  const navKeys = ['home','saved','compose','notifications','me'];
  overlay.querySelectorAll('.community-nav button').forEach((el,i)=>{
    if(i>=navKeys.length){el.remove();return;}
    const label=el.textContent.trim(); el.innerHTML=icon(navKeys[i])+'<span>'+esc(label)+'</span>'; el.setAttribute('aria-label',label); el.title=label;
  });
  const bell=overlay.querySelector('.community-nav [data-c-action="notifications"]');
  const dot=document.createElement('i'); dot.className='c-unread-dot'; dot.hidden=true; bell.append(dot);
  function setUnread(value) { dot.hidden=!value; bell.setAttribute('aria-label',value?'الإشعارات، توجد إشعارات غير مقروءة':'الإشعارات'); }
  async function refreshUnread() {
    try { setUnread(await api('unreadNotifications')); } catch (_) { setUnread(false); }
  }
  setInterval(()=>{if(me && overlay.classList.contains('open') && !document.hidden) refreshUnread();},60000);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) return;
    if(screen==='verifyEmail'){void syncVerification();return;}
    if(me && overlay.classList.contains('open')) refreshUnread();
  });
  window.addEventListener('focus',()=>{if(screen==='verifyEmail') void syncVerification();});
  const backButton=overlay.querySelector('.community-header [data-c-action="back"]');
  backButton.innerHTML=icon('close');
  overlay.querySelector('.community-header [data-c-action="userSearch"]').innerHTML=icon('search');
  const headerSettings=overlay.querySelector('.community-header [data-c-action="settings"]');
  if(headerSettings){headerSettings.innerHTML=icon('settings');headerSettings.setAttribute('aria-label','الإعدادات');headerSettings.title='الإعدادات';}
  const actionLabels = {like:'إعجاب',details:'التعليقات',share:'مشاركة',save:'حفظ',compose:'إنشاء منشور'};
  const btn = (a, label, id = '', extra = '') => `<button type="button" class="c-chip ${extra}" data-c-action="${a}" data-id="${esc(id)}"${label.includes('<svg') ? ` aria-label="${actionLabels[a]||a}"` : ''}>${label}</button>`;
  const menuItem=(a,label,key,id='',danger=false)=>`<button type="button" class="c-menu-item${danger?' danger':''}" data-c-action="${a}" data-id="${esc(id)}"><span class="c-menu-icon">${icon(key)}</span><span>${esc(label)}</span></button>`;
  const postURL=id=>{const url=new URL('https://almushaf-alashraf-b284b.web.app/');url.searchParams.set('communityPost',id);return String(url);};
  async function copyPostLink(id){const url=postURL(id);let copied=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);copied=true;}}catch(_){}if(!copied){const field=document.createElement('textarea');field.value=url;field.style.cssText='position:fixed;inset:-1000px auto auto -1000px;opacity:0';document.body.append(field);field.select();copied=document.execCommand('copy');field.remove();}if(!copied)throw new Error('تعذّر نسخ الرابط');await api('recordShare',{postId:id});notice('تم نسخ رابط المنشور');}
  const date = t => new Date(Number(t) || Date.now()).toLocaleString('ar', { dateStyle:'medium', timeStyle:'short' });
  const avatar = p => p.avatar ? `<img class="c-avatar" alt="" src="${esc(p.avatar)}">` : `<span class="c-avatar">${esc((p.name || 'م').slice(0,1))}</span>`;
  let me = null, isAdmin = false, screen = '', mode = 'recommended', category = '', cursor = null, posts = [], activePost = null, busy = false, generation = 0, imagePath = '', editing = '', reply = '', profileUid = '', sharedPostId = '', sharedKhatma = null;
  let pendingPost = new URL(location.href).searchParams.get('communityPost') || '';
  let khatmaLinked = false, feedScroll=0, searchGeneration=0, searchTimer, detailHistory=false;
  async function authenticate(email, password, register) {
    try { await window.CommunityFirebase.authenticate(email,password,register); }
    catch (e) {
      const messages = {'auth/email-already-in-use':'البريد مسجل بالفعل، سجّل الدخول.', 'auth/operation-not-allowed':'تسجيل البريد غير مفعّل حاليًا.', 'auth/invalid-credential':'البريد أو كلمة المرور غير صحيحة.', 'auth/weak-password':'اختر كلمة مرور من 8 أحرف على الأقل.', 'auth/too-many-requests':'تم طلب رسائل كثيرة خلال وقت قصير. انتظر قليلًا ثم أعد المحاولة.', 'auth/network-request-failed':'تعذّر الاتصال بخدمة البريد. تحقق من الإنترنت ثم أعد المحاولة.'};
      throw new Error(messages[e.code] || 'تعذّر إكمال الطلب. تحقق من البيانات والاتصال ثم أعد المحاولة.');
    }
  }
  function loginForm() {
    authForm(false);
  }
  function authForm(register) {
    show(`<section class="c-auth"><div class="c-brand-mark">✳</div><h2>${register?'إنشاء حساب':'تسجيل الدخول'}</h2><p>${register?'انضم إلى مجتمع الأشرف وشارك القراءة والختمات.':'مرحبًا بعودتك إلى مجتمع الأشرف.'}</p>
      <form id="c-login-form"><input type="hidden" name="register" value="${register?'yes':'no'}"><label>البريد الإلكتروني</label><input name="email" type="email" required autocomplete="email"><label>كلمة المرور</label><input name="password" type="password" ${register?'minlength="8"':''} required autocomplete="${register?'new-password':'current-password'}"><button class="c-primary" type="submit">${register?'إنشاء الحساب':'تسجيل الدخول'}</button></form>
      <button type="button" class="c-google-auth" data-c-action="googleSignIn"><span aria-hidden="true">G</span>المتابعة باستخدام Google</button>${btn(register?'signIn':'signUp',register?'لديك حساب؟ سجّل الدخول':'ليس لديك حساب؟ أنشئ حسابًا')}</section>`,register?'signup':'login');
  }
  function verificationPage(){const email=esc(window.CommunityFirebase.currentEmail?.()||'البريد الذي سجلت به');show(`<section class="c-auth c-verify"><div class="c-brand-mark">✉</div><h2>تحقق من بريدك الإلكتروني</h2><p>افتح رابط تحقق واحد من الرسائل التي وصلتك، ثم ارجع للتطبيق. مش محتاج تفتح كل الرسائل.</p><strong class="c-verify-email" dir="ltr">${email}</strong><p>لو فتحت الرابط ولسه التطبيق ما حدّثش الحالة، اضغط الزر بالأسفل. في Gmail راجع الوارد وSpam والعروض الترويجية.</p>${btn('checkVerification','تحديث حالة التحقق','','c-primary')}${btn('resendVerification','إعادة إرسال رسالة التحقق')}${btn('googleSignIn','المتابعة باستخدام Google')}${btn('logout','تسجيل الخروج')}</section>`,'verifyEmail');}
  let verificationBusy=false;
  async function syncVerification(){
    if(screen!=='verifyEmail'||verificationBusy) return false;
    verificationBusy=true;
    try {
      for(let attempt=0;attempt<3;attempt++){
        if(await window.CommunityFirebase.reloadUser()){
          if(screen==='verifyEmail'){notice('تم التحقق من البريد');await open();}
          return true;
        }
        if(attempt<2) await new Promise(resolve=>setTimeout(resolve,700));
      }
      return false;
    } finally {verificationBusy=false;}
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
    if(screen==='feed' && page!=='feed') feedScroll=root.scrollTop;
    screen = page; root.innerHTML = html; root.scrollTop = 0; overlay.classList.toggle('quiet-reading',quietReading);
    overlay.querySelectorAll('.community-nav button').forEach(el=>{
      const key=el.dataset.cAction;
      const active=key==='home'?page==='feed'&&!['saved','profile'].includes(mode):key==='saved'?page==='feed'&&mode==='saved':key==='notifications'?page==='notifications':key==='settings'?page==='settings':key==='me'&&page==='profile'&&profileUid===me?.uid;
      el.classList.toggle('active',active); if(active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    });
    const atHome=page==='feed' && !['saved','profile'].includes(mode);
    const exit=atHome||['login','signup','loading','error'].includes(page);
    backButton.innerHTML=icon(exit?'close':'back');
    backButton.setAttribute('aria-label',exit?'إغلاق المجتمع':'رجوع');
  }
  function error(e) { const el = document.createElement('p'); el.className = 'c-error'; el.textContent = e.message || 'تعذّر الاتصال، حاول مجددًا'; root.prepend(el); }
  function loading(page) { show('<div class="c-skeleton" role="status" aria-label="جارٍ التحميل"><div class="c-skeleton-head"></div><div class="c-skeleton-row"><i></i><div><b></b><b></b></div></div><div class="c-skeleton-row"><i></i><div><b></b><b></b></div></div></div>', page); }
  function notice(message) {
    overlay.querySelector('.c-toast')?.remove();
    const el=document.createElement('div'); el.className='c-toast'; el.setAttribute('role','status');
    el.innerHTML='<span>✓</span>'; el.append(document.createTextNode(message)); overlay.append(el);
    setTimeout(()=>el.remove(),3500);
  }
  function confirmLink() {
    return new Promise(resolve=>{
      const dialog=document.createElement('dialog'); dialog.className='c-confirm';
      dialog.innerHTML=`<div class="c-setting-icon">${icon('share')}</div><h2>ربط حساب الختمات</h2><p>اربط حسابك لتتمكن من مشاركة ختماتك العامة مع المجتمع.</p><div class="c-confirm-actions"><button type="button" class="c-primary" data-choice="yes">ربط الحساب</button><button type="button" data-choice="no">إلغاء</button></div>`;
      overlay.append(dialog);
      let accepted=false;
      dialog.addEventListener('click',e=>{const choice=e.target.closest('[data-choice]'); if(choice){accepted=choice.dataset.choice==='yes'; dialog.close();}});
      dialog.addEventListener('close',()=>{dialog.remove(); resolve(accepted);},{once:true});
      dialog.showModal();
    });
  }
  function settingsPage() {
    const row=(action,title,sub,ico)=>`<button class="c-setting-row" type="button" data-c-action="${action}"><span class="c-setting-icon">${icon(ico)}</span><span><strong>${title}</strong><small>${sub}</small></span><b aria-hidden="true">‹</b></button>`;
    const googleLinked=window.CommunityFirebase.googleLinked?.();
    show(`<section class="c-settings-intro"><div class="c-setting-icon">${icon('settings')}</div><div><h2>إعدادات المجتمع</h2><p>إدارة حسابك وتفضيلات مجتمع الأشرف</p></div></section>
      <h3 class="c-group-title">الحساب</h3><section class="c-setting-group">${row('editProfile','الملف الشخصي','الاسم واسم المستخدم والنبذة','me')}${row('googleSignIn',googleLinked?'Google مرتبط بالحساب':'ربط Google بالحساب',googleLinked?'يمكنك تسجيل الدخول باستخدام Google':'دخول أسرع بدون انتظار رسالة تحقق','me')}${row('linkKhatma',khatmaLinked?'حساب الختمات مرتبط':'ربط حساب الختمات',khatmaLinked?'عرض تفاصيل الربط':'مشاركة ختماتك مع المجتمع','share')}${row('shareKhatma','مشاركة ختمة','اختر ختمة عامة للنشر','saved')}</section>
      <h3 class="c-group-title">تفضيلات الخلاصة</h3><section class="c-setting-group"><div class="c-hidden-cats"><strong>إخفاء تصنيفات من الخلاصة</strong><small>تفضيل محفوظ على هذا الجهاز، ويمكن تغييره في أي وقت.</small>${Object.entries(categories).map(([k,v])=>`<label><input type="checkbox" data-hidden-category="${k}" ${hiddenCategories.has(k)?'checked':''}>${v}</label>`).join('')}</div></section>
      <h3 class="c-group-title">الخصوصية والإدارة</h3><section class="c-setting-group">${row('regionSettings','أولوية الموقع','تحكم في استخدام موقع تقريبي لترتيب المنشورات','settings')}${row('followers','متابعوك ومتابَعوهم','قوائم حسابك الخاصة','me')}${row('blocked','الحسابات المحظورة','إدارة الحسابات التي حظرتها','saved')}${isAdmin?row('admin','لوحة الإدارة','مراجعة البلاغات','settings'):''}${row('logout','تسجيل الخروج','إنهاء جلسة المجتمع على هذا الجهاز','back')}</section>`, 'settings');
  }
  function searchPage() {
    show(`<section class="c-search-page"><h2>البحث عن حساب</h2><p>ابحث باسم المستخدم للوصول إلى ملفه.</p><label class="c-search-field">${icon('search')}<input id="c-user-query" type="search" placeholder="اسم المستخدم" autocomplete="off" autocapitalize="none" spellcheck="false" dir="ltr"></label><div id="c-user-results" class="c-search-results"><p class="c-muted">اكتب اسم المستخدم للبحث.</p></div></section>`,'userSearch');
    root.querySelector('#c-user-query').focus();
  }
  async function searchUsers(term,gen) {
    const target=root.querySelector('#c-user-results'); if(!target) return;
    if(!/^[a-z0-9_]{1,24}$/i.test(term.replace(/^@/,''))) { target.innerHTML='<p class="c-muted">اكتب اسم مستخدم صالحًا للبحث.</p>'; return; }
    target.innerHTML='<div class="c-inline-loader" role="status" aria-label="جارٍ البحث"></div>';
    try {
      const users=await api('searchUsers',{term}); if(gen!==searchGeneration || !target.isConnected) return;
      target.innerHTML=users.map(p=>`<button class="c-user-result" data-c-action="profile" data-id="${esc(p.uid)}">${avatar(p)}<span><strong>${esc(p.name)}</strong><small dir="ltr">@${esc(p.username)}</small></span></button>`).join('')||'<p class="c-muted">لم نجد حسابات مطابقة.</p>';
    } catch(e) { if(gen===searchGeneration && target.isConnected) target.textContent=e.message; }
  }
  window.CommunityBack=(fromPop=false)=>{
    if(!overlay.classList.contains('open')) return false;
    if(screen==='details' && detailHistory) {
      if(!fromPop && history.state?.communityDetails) { history.back(); return true; }
      detailHistory=false; renderFeed(); root.scrollTop=feedScroll; return true;
    }
    if(screen!=='feed' && !['login','signup','loading','error','profileForm'].includes(screen) && me) {
      searchGeneration++; renderFeed(); root.scrollTop=feedScroll; return true;
    }
    if(screen==='feed' && ['saved','profile'].includes(mode)) { mode='latest'; profileUid=''; feed(); return true; }
    return false;
  };
  function sharedPreview(p, depth=0) {
    if (!p) return '';
    if (p.unavailable) return '<div class="c-shared-preview c-muted">المنشور الأصلي غير متاح</div>';
    return `<button type="button" class="c-shared-preview" data-c-action="sharedPost" data-id="${esc(p.id)}" aria-label="فتح المنشور الأصلي"><span class="c-share-label">منشور تمت مشاركته</span><span class="c-shared-author">${avatar(p)}<span><strong>${esc(p.name || 'عضو المجتمع')}</strong><small>${date(p.createdAt)}</small></span></span><span class="c-shared-content">${esc(p.content)}</span>${p.khatma?`<span class="c-shared-khatma">ختمة جماعية · ${esc(p.khatma.title)}</span>`:''}${p.sharedPost && depth<2 ? `<span class="c-shared-nested">${sharedPreviewText(p.sharedPost,depth+1)}</span>`:''}</button>`;
  }
  function sharedPreviewText(p, depth) {
    if (!p || p.unavailable) return '<span>المنشور الأصلي غير متاح</span>';
    return `<span><strong>${esc(p.name || 'عضو المجتمع')}</strong><span class="c-shared-content">${esc(p.content)}</span></span>${p.sharedPost && depth<2 ? sharedPreviewText(p.sharedPost,depth+1) : ''}`;
  }
  function card(p) {
    const labels=words();
    const action=(a,key,index,selected,count)=>`<button type="button" class="c-reaction ${selected?'selected':''}" data-c-action="${a}" data-id="${esc(p.id)}" ${['like','save'].includes(a)?`aria-pressed="${!!selected}"`:''}>${icon(key,!!selected&&a==='like')}<span>${esc(labels[index])}${count!=null?' · '+count:''}</span></button>`;
    const full=String(p.content||''), long=full.length>420, expanded=expandedPosts.has(p.id), visible=long&&!expanded?full.slice(0,420).trimEnd()+'…':full;
    return `<article class="c-post" id="community-post-${esc(p.id)}"><div class="c-row">${avatar(p)}<div class="c-author"><button class="c-link" data-c-action="profile" data-id="${esc(p.uid)}">${esc(p.name)}</button><span class="c-muted">${date(p.createdAt)}</span></div><button class="c-more" data-c-action="more" data-id="${esc(p.id)}" aria-label="المزيد">${icon('more')}</button></div><div class="c-post-body">
      ${p.content ? `<p style="white-space:pre-wrap">${esc(visible)}</p>${long?btn('togglePost',expanded?'عرض أقل':'عرض المزيد',p.id,'c-read-more'):''}` : ''}
      ${Array.isArray(p.tags)&&p.tags.length?`<div class="c-post-tags">${p.tags.map(t=>`<span>#${esc(t)}</span>`).join('')}</div>`:''}
      ${p.khatma ? `<div class="c-khatma-card"><small>ختمة جماعية</small><strong>${esc(p.khatma.title)}</strong>${btn('joinKhatma','عرض والانضمام',p.khatma.code)}</div>` : ''}
      ${p.sharedPost ? sharedPreview(p.sharedPost) : ''}
      ${p.reference ? `<p class="c-muted">المصدر المذكور: ${esc(p.reference)}</p>` : ''}
      <div class="c-actions c-reactions">${action('like','like',0,p.liked,p.likes||0)}${action('details','details',1,false,p.comments||0)}${action('share','share',2,false,null)}${action('save','save',3,p.saved,null)}</div></div></article>`;
  }
  function renderFeed() {
    const filters = ['saved','profile'].includes(mode) ? '' : `<div class="c-filters">${Object.entries(modes).map(([k,v]) => btn('mode',v,k,k===mode?'active':'')).join('')}</div>`;
    const title=mode==='saved'?'المحفوظات':mode==='profile'?'منشورات الحساب':'مساحة المجتمع';
    show(`<section class="c-feed-heading"><div class="c-feed-kicker"><span></span> مجتمع الأشرف</div><h2>${title}</h2><p>تواصل وشارك الفوائد والختمات.</p></section>
      <section class="c-compose-row">${me?avatar(me):''}<div class="c-compose-text">${btn('compose','شارك ما تود قوله…','', 'c-compose-link')}</div>${btn('compose',icon('compose'),'','c-compose-add')}</section>
      ${filters}<div class="c-feed-tools"><label for="c-category">التصنيف</label><select id="c-category" aria-label="تصنيف المنشورات"><option value="">كل التصنيفات</option>${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${category===k?'selected':''}>${v}</option>`).join('')}</select>${btn('toggleQuiet',quietReading?'إنهاء القراءة الهادئة':'قراءة هادئة','','c-quiet-toggle')}</div>
      ${me&&!khatmaLinked?`<aside class="c-link-prompt"><span>شارك ختماتك العامة بعد ربط حسابك</span>${btn('linkKhatma','ربط الحساب')}</aside>`:''}
      <div class="c-feed-list">${posts.length ? posts.map(card).join('') : '<div class="c-empty"><strong>لا توجد منشورات هنا بعد</strong><p>يمكنك بدء الحوار بمنشور جديد.</p></div>'}</div>${cursor ? btn('moreFeed','تحميل المزيد') : ''}`, 'feed');
  }
  async function feed(reset = true) {
    const g = ++generation;
    if (reset) { cursor = null; posts = []; renderFeed(); root.insertAdjacentHTML('beforeend','<p class="c-feed-status">جارٍ تحميل المنشورات…</p>'); }
    try {
      const result = await api('feed',{ mode, category, cursor, uid:profileUid || me.uid, sortPreference:'balanced', hiddenCategories:[...hiddenCategories] });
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
      if(window.CommunityFirebase.isEmailVerified && !window.CommunityFirebase.isEmailVerified()){verificationPage();return;}
      try { const r = await api('me'); me = r.profile; isAdmin = r.admin; }
      catch(e) { if (/أنشئ ملف المجتمع/.test(e.message)) { profileForm(); return; } throw e; }
      khatmaLinked=true;
      refreshUnread();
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
      loadCommunityPrefs(); mode = 'recommended'; category = ''; await feed();
    } catch(e) { show(`<div class="c-state"><div class="c-state-icon">↻</div><h2>تعذّر فتح المجتمع</h2><p class="c-muted">${esc(e.message)}</p>${btn('retry','إعادة المحاولة','','c-primary')}${btn('recoverSession','إعادة تسجيل الدخول')}</div>`, 'error'); }
  }
  function compose(p = null) {
    editing = p?.id || '';
    imagePath = '';
    const shared=p?.sharedPost || (sharedPostId && activePost?.id===sharedPostId ? activePost : null);
    let draft={}; if(!p&&!shared&&!sharedKhatma){try{draft=JSON.parse(localStorage.getItem(draftKey(me.uid))||'{}')||{};}catch(_){draft={};}}
    const val=p?.content??draft.content??'', cat=p?.category??draft.category??'advice', ref=p?.reference??draft.reference??'', tags=p?.tags??draft.tags??[];
    show(`<h2>${p?'تعديل المنشور':shared?'مشاركة المنشور':'إنشاء منشور'}</h2>${!p&&!shared&&!sharedKhatma&&draft.content?`<aside class="c-draft-banner"><span>وجدت مسودة محفوظة على هذا الجهاز</span>${btn('clearDraft','حذف المسودة')}</aside>`:''}<form id="c-post-form"><textarea name="content" maxlength="5000" ${shared?'':'required'} placeholder="${shared?'أضف تعليقًا على المشاركة…':'شارك فائدة أو تذكيرًا… استخدم @اسم_المستخدم للإشارة إلى شخص'}">${esc(val)}</textarea><div class="c-draft-status" aria-live="polite">المسودة تحفظ تلقائيًا على هذا الجهاز</div>${shared?sharedPreview(shared):''}${sharedKhatma?`<div class="c-khatma-card"><small>ختمة جماعية</small><strong>${esc(sharedKhatma.title)}</strong><label><input type="checkbox" name="pin" checked> تثبيت الختمة على ملفي الشخصي</label></div>`:''}<label class="c-form-label">التصنيف</label><select name="category">${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${cat===k?'selected':''}>${v}</option>`).join('')}</select><label class="c-form-label">وسوم اختيارية</label><div class="c-tag-picker">${tagOptions.map(t=>`<label><input type="checkbox" name="tags" value="${esc(t)}" ${tags.includes(t)?'checked':''}><span>#${esc(t)}</span></label>`).join('')}</div><input name="reference" maxlength="300" placeholder="المصدر أو المرجع إن وجد" value="${esc(ref)}"><button class="c-primary">نشر</button></form>${btn('home','إلغاء')}`, 'compose');
  }
  async function upload(file, avatarUpload = false) {
    if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('اختر صورة JPG أو PNG أو WebP');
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
    if(screen!=='details' && !detailHistory) {
      feedScroll=root.scrollTop;
      try { history.pushState({...history.state,communityDetails:true},'',''); detailHistory=true; } catch (_) {}
    }
    reply = ''; loading('details');
    const comments = await api('comments',{id});
    show(`${card(activePost)}<div class="c-section-title"><h3>التعليقات</h3>${btn('back','رجوع')}</div>${comments.map(c=>`<article class="c-card" id="community-comment-${esc(c.id)}"><strong>${esc(c.name)}</strong><p>${c.parentId?'رد · ':''}${esc(c.content)}</p><div class="c-actions">${btn('reply','رد',c.id)}${c.uid===me.uid?btn('editComment','تعديل',c.id)+btn('deleteComment','حذف',c.id):''}${btn('reportComment','إبلاغ',c.id)}</div></article>`).join('') || '<p class="c-muted">كن أول من يعلّق.</p>'}
      <form id="c-comment-form"><input name="content" maxlength="1500" required placeholder="اكتب تعليقًا أو أشر إلى شخص باستخدام @اسم_المستخدم"><p id="c-reply-label" class="c-muted"></p><button class="c-primary">إرسال</button></form>`, 'details');
    root._comments = comments;
  }
  async function profile(uid) {
    loading('profile'); const p=await api('profile',{uid});
    if(!p) throw new Error('الحساب غير موجود');
    profileUid=uid; const own=uid===me.uid;
    show(`<section class="c-profile-hero"><div class="c-profile-cover"></div><div class="c-profile-info">${avatar(p)}<h2>${esc(p.name)}</h2><span dir="ltr">@${esc(p.username)}</span><p>${esc(p.bio||'لم تُضف نبذة بعد.')}</p>
      <div class="c-profile-actions">${own?btn('editProfile','تعديل الملف')+btn('changeAvatar','تغيير الصورة')+btn('myActivity','نشاطي'):btn('follow',p.isFollowing?'إلغاء المتابعة':'متابعة',uid)+btn('block','حظر',uid)}</div><small>انضم في ${date(p.createdAt)}</small></div></section>
      <div class="c-profile-stats"><span><b>${p.posts||0}</b> منشور</span>${own?`<button data-c-action="followers" data-id="${esc(uid)}">${p.followers||0} متابع · ${p.following||0} يتابع</button>`:''}</div>
      <div class="c-section-title"><h3>المنشورات</h3>${btn('profilePosts','عرض الكل',uid)}</div>`, 'profile');
    const [r,pin]=await Promise.all([api('feed',{mode:'profile',uid}),api('pinnedKhatma',{uid}).catch(()=>null)]);
    if(screen==='profile' && profileUid===uid && pin) root.querySelector('.c-section-title')?.insertAdjacentHTML('beforebegin',
      `<section class="c-pin-card"><small>ختمة مثبتة</small><strong>${esc(pin.khatma.title)}</strong>${btn('joinKhatma','عرض الختمة والانضمام',pin.khatma.code)}${own?btn('unpinKhatma','إلغاء التثبيت'):''}</section>`);
    if(screen==='profile' && profileUid===uid) root.insertAdjacentHTML('beforeend',r.posts.map(card).join('')||'<div class="c-empty">لا توجد منشورات بعد.</div>');
  }
  async function activityPage(){
    loading('activity'); const [mine,saved,pin]=await Promise.all([api('feed',{mode:'profile',uid:me.uid}),api('feed',{mode:'saved',uid:me.uid}),api('pinnedKhatma',{uid:me.uid}).catch(()=>null)]);
    show(`<section class="c-notify-head"><h2>نشاطي</h2><p>منشوراتك ومحفوظاتك وختمتك المثبتة في مكان واحد.</p></section>${pin?.khatma?`<section class="c-pin-card"><small>ختمة مثبتة على ملفك</small><strong>${esc(pin.khatma.title)}</strong>${btn('joinKhatma','عرض والانضمام',pin.khatma.code)}</section>`:''}<div class="c-section-title"><h3>منشوراتي</h3>${btn('profilePosts','فتح القائمة',me.uid)}</div>${mine.posts.slice(0,4).map(card).join('')||'<p class="c-muted">لا توجد منشورات بعد.</p>'}<div class="c-section-title"><h3>آخر المحفوظات</h3>${btn('saved','عرض الكل')}</div>${saved.posts.slice(0,4).map(card).join('')||'<p class="c-muted">لا توجد محفوظات بعد.</p>'}`, 'activity');
  }
  async function notifications() {
    loading('notifications'); const list=await api('notifications');
    const labels={like:'أعجب بمنشورك',comment:'علّق على منشورك',share:'شارك منشورك',reply:'رد على تعليقك',follow:'بدأ متابعتك',mention:'أشار إليك في منشور أو تعليق'};
    const symbols={like:'like',comment:'details',share:'share',reply:'details',follow:'me',mention:'me'};
    show(`<section class="c-notify-head"><h2>الإشعارات</h2><p>آخر التفاعلات مع حسابك</p></section><div class="c-notify-list">${list.map(n=>`<article class="c-notify-item ${n.read?'':'unread'}"><span class="c-setting-icon">${icon(symbols[n.type]||'notifications')}</span><div>${n.actor?`<button type="button" class="c-notify-actor" data-c-action="profile" data-id="${esc(n.actor)}">${esc(n.actorName||'عضو المجتمع')}</button>`:`<strong>${esc(n.actorName||'عضو المجتمع')}</strong>`} <span>${labels[n.type]||'تفاعل مع حسابك'}</span><small>${date(n.createdAt)}</small><div>${n.postId?btn('openNotificationPost','فتح المنشور',n.id):''}${n.read?'':btn('read','تحديد كمقروء',n.id)}</div></div></article>`).join('')||'<div class="c-empty"><strong>لا توجد إشعارات بعد</strong><p>ستظهر تفاعلات المجتمع هنا.</p></div>'}</div>`, 'notifications');
    setUnread(list.some(n=>!n.read));
  }
  async function dashboard() {
    loading('admin'); const d = await api('adminDashboard');
    show(`<h2>إدارة المجتمع</h2><p>المستخدمون ${d.users} · المنشورات ${d.posts} · التعليقات ${d.comments}</p><p>البلاغات ${d.reports} · المعلقة ${d.pending}</p>${d.items.map(x=>`<article class="c-card"><p>${esc(x.kind)} · ${esc(x.target)}</p><p>${esc(x.reason)}</p>${btn('inspect','عرض المحتوى',x.id)}${btn('resolve','إغلاق البلاغ',x.id)}${btn('removeReport','حذف المحتوى',x.id)}</article>`).join('')}<form id="c-ban-form"><input name="uid" required placeholder="معرّف المستخدم"><button name="enabled" value="yes">إيقاف</button><button name="enabled" value="no">إلغاء الإيقاف</button></form>`, 'admin');
    root.insertAdjacentHTML('afterbegin', `<p class="c-muted">بلاغات المنشورات ${d.reportedPosts} · بلاغات التعليقات ${d.reportedComments}</p>`);
    root.insertAdjacentHTML('beforeend', btn('adminUser','البحث عن حساب'));
  }
  async function handle(a, id) {
    if (a==='back') { if(!window.CommunityBack()) window.AppBridge.closeOverlay('#community-overlay'); return; }
    if (a==='close') { generation++; window.AppBridge.closeOverlay('#community-overlay'); return; }
    if (a==='signIn' || a==='signUp') return authForm(a==='signUp');
    if(a==='googleSignIn'){try{await window.CommunityFirebase.signInGoogle();return open();}catch(e){if(e.code==='auth/credential-already-in-use'||e.code==='auth/account-exists-with-different-credential')throw new Error('حساب Google ده مربوط بحساب مجتمع آخر. سجّل الدخول بالحساب المرتبط أو استخدم Google المطابق للبريد الحالي.');if(e.code==='auth/popup-closed-by-user')return;throw e;}}
    if(a==='checkVerification'){if(!(await syncVerification())) notice('ما زال البريد غير مؤكد. افتح رابط تحقق واحد من رسائلك ثم أعد المحاولة.');return;}
    if(a==='resendVerification'){try{await window.CommunityFirebase.resendVerification();notice('طلبنا إعادة إرسال الرابط. راجع الوارد وSpam والعروض الترويجية.');}catch(e){if(e.code==='auth/too-many-requests')throw new Error('أُرسلت طلبات كثيرة. انتظر قليلًا قبل إعادة المحاولة.');throw new Error('تعذّر طلب رسالة التحقق الآن. تحقق من الاتصال وحاول بعد قليل.');}return;}
    if (a==='retry') return open();
    if (a==='retryFeed' && me) return feed();
    if (a==='recoverSession') { await window.CommunityFirebase.signOut(); me=null; return loginForm(); }
    if (!me) return open();
    if (a==='home' || a==='saved' || a==='mode' || a==='profilePosts') {
      mode = a==='saved'?'saved':a==='mode'?id:a==='profilePosts'?'profile':'recommended';
      if (a==='profilePosts') profileUid=id; else profileUid=''; category=''; return feed();
    }
    if (a==='moreFeed') return feed(false);
    if (a==='togglePost') { if(expandedPosts.has(id)) expandedPosts.delete(id); else expandedPosts.add(id); if(screen==='details') return details(id); if(screen==='profile') return profile(profileUid); if(screen==='activity') return activityPage(); return renderFeed(); }
    if (a==='toggleQuiet') { quietReading=!quietReading; renderFeed(); return; }
    if (a==='myActivity') return activityPage();
    if (a==='clearDraft') { localStorage.removeItem(draftKey(me.uid)); return compose(); }
    if (a==='openNotificationPost') { const n=(await api('notifications')).find(x=>x.id===id); if(!n?.postId) return; if(!n.read) await api('readNotification',{id}); activePost=await api('postGet',{id:n.postId}); await details(n.postId); if(n.commentId) setTimeout(()=>root.querySelector('#community-comment-'+CSS.escape(n.commentId))?.scrollIntoView({block:'center',behavior:'smooth'}),60); return refreshUnread(); }
    if (a==='compose') { sharedPostId=''; sharedKhatma=null; return compose(); }
    if (a==='me' || a==='profile') return profile(a==='me'?me.uid:id);
    if (a==='editProfile') return profileForm(me);
    if (a==='changeAvatar') {
      const input=document.createElement('input'); input.type='file'; input.accept='image/jpeg,image/png,image/webp';
      input.addEventListener('change',async()=>{if(!input.files[0]) return; try {await upload(input.files[0],true); const r=await api('me'); me=r.profile; await profile(me.uid); notice('تم تحديث صورة الملف الشخصي');} catch(e){error(e);}});
      input.click(); return;
    }
    if (a==='notifications') return notifications();
    if (a==='read') { await api('readNotification',{id}); await notifications(); return refreshUnread(); }
    if (a==='settings') return settingsPage();
    if (a==='regionSettings') {
      const region=await api('region');
      show(`<section class="c-settings-intro"><div class="c-setting-icon">${icon('settings')}</div><div><h2>أولوية الموقع</h2><p>اختيار اختياري لترتيب المنشورات القريبة.</p></div></section>
        <div class="c-card"><p>يُحفظ نطاق تقريبي بدقة درجة جغرافية، نحو 111 كم لخط العرض. النطاق التقريبي متاح لأعضاء المجتمع لترتيب المنشورات. يمكنك حذفه في أي وقت.</p>
        ${btn(region?'disableRegion':'enableRegion',region?'إيقاف وحذف الموقع':'تفعيل الموقع التقريبي','','c-primary')}</div>${btn('settings','رجوع')}`, 'regionSettings'); return;
    }
    if (a==='enableRegion') {
      if(!navigator.geolocation) throw new Error('الموقع غير متاح على هذا الجهاز');
      const pos=await new Promise((resolve,reject)=>navigator.geolocation.getCurrentPosition(resolve,()=>reject(new Error('تعذّر الحصول على إذن الموقع')), {enableHighAccuracy:false,timeout:15000,maximumAge:300000}));
      await api('setRegion',{enabled:true,lat:pos.coords.latitude,lng:pos.coords.longitude}); notice('تم تفعيل الموقع التقريبي'); return handle('regionSettings','');
    }
    if (a==='disableRegion') { await api('setRegion',{enabled:false}); notice('تم حذف الموقع التقريبي'); return handle('regionSettings',''); }
    if (a==='userSearch') { if(screen==='feed') feedScroll=root.scrollTop; return searchPage(); }
    if (a==='linkKhatma') {
      if(khatmaLinked) {
        const link=await api('khatmaLink');
        show(`<section class="c-settings-intro"><div class="c-setting-icon">${icon('share')}</div><div><h2>حساب الختمات مرتبط</h2><p>معرّف حساب الختمات</p></div></section><div class="c-card"><code dir="ltr">${esc(link?.khatmaUid||'')}</code><p>شارك ختمة عامة ثم ثبّتها لتظهر في ملفك الشخصي.</p>${btn('shareKhatma','اختيار ختمة للمشاركة','','c-primary')}</div>`, 'khatmaLink'); return;
      }
      if(!await confirmLink()) return;
      const uid=await window.AppBridge.kgEnsureCommunityUid?.();
      if(!uid) throw new Error('افتح الختمات أولًا لتجهيز الحساب');
      const link=await api('khatmaLink');
      if(link && link.khatmaUid!==uid) throw new Error('حساب المجتمع مرتبط بحساب ختمات آخر');
      await api('linkKhatma',{khatmaUid:uid});
      khatmaLinked=true; if(screen==='feed') renderFeed(); else settingsPage(); notice('تم ربط حساب المجتمع بحساب الختمات'); return;
    }
    if (a==='shareKhatma') {
      const uid=await window.AppBridge.kgEnsureCommunityUid?.();
      const link=await api('khatmaLink');
      if(!link || link.khatmaUid!==uid) throw new Error('اربط حساب الختمات من إعدادات المجتمع أولًا');
      const groups=await window.AppBridge.kgCommunityGroups();
      show(`<section class="c-settings-intro"><div class="c-setting-icon">${icon('share')}</div><div><h2>مشاركة ختمة</h2><p>اختر ختمة عامة نشطة أنشأتها لدعوة المجتمع.</p></div></section>
        ${groups.map(g=>`<article class="c-khatma-card"><strong>${esc(g.title)}</strong>${btn('publishKhatma','إنشاء دعوة للمنشور',g.inviteCode,'c-primary')}</article>`).join('')||'<div class="c-empty"><strong>لا توجد ختمات عامة نشطة</strong><p>أنشئ ختمة جماعية عامة لتتمكن من نشر دعوتها.</p></div>'}
        ${btn('openKhatmaHub','فتح الختمات الجماعية')}`,'khatmas'); return;
    }
    if(a==='openKhatmaHub') { window.AppBridge.closeOverlay('#community-overlay'); window.AppBridge.kgOpenHub?.(); return; }
    if (a==='publishKhatma') {
      const groups=await window.AppBridge.kgCommunityGroups(), g=groups.find(x=>x.inviteCode===id);
      if(!g) throw new Error('الختمة غير متاحة');
      sharedKhatma=g; sharedPostId=''; return compose();
    }
    if (a==='joinKhatma') { window.AppBridge.kgOpenInvite(id); return; }
    if (a==='pinKhatma') { await api('pinKhatma',{postId:id}); notice('تم تثبيت الختمة على ملفك الشخصي'); return profile(me.uid); }
    if (a==='unpinKhatma') { await api('pinKhatma',{postId:null}); notice('تم إلغاء التثبيت'); return profile(me.uid); }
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
    if (a==='more' && p) { activePost=p; show(`<section class="c-action-menu"><header><h2>خيارات المنشور</h2><p>إدارة المنشور ومشاركته</p></header>${menuItem('copyPostLink','نسخ الرابط','copy',p.id)}${menuItem('share','مشاركة المنشور','share',p.id)}${p.uid===me.uid?menuItem('editPost','تعديل المنشور','editPost',p.id)+menuItem('deletePost','حذف المنشور','deletePost',p.id,true)+(p.khatma?menuItem('pinKhatma','تثبيت الختمة على ملفي','saved',p.id):''):menuItem('report','إبلاغ عن المنشور','flag',p.id,true)+menuItem('block','حظر صاحب المنشور','block',p.uid,true)}</section>`, 'options'); return; }
    if (a==='editPost' && p) return compose(p);
    if (a==='deletePost') { if(confirm('حذف المنشور؟')) { await api('postDelete',{id}); return feed(); } return; }
    if (a==='report' || a==='reportComment') { const reason=prompt('سبب الإبلاغ'); if(reason) { await api('report',{id,kind:a==='report'?'post':'comment',reason}); root.prepend(document.createTextNode('تم إرسال البلاغ')); } return; }
    if (a==='reply') { reply=id; root.querySelector('#c-reply-label').textContent='الرد على تعليق'; root.querySelector('[name=content]').focus(); return; }
    if (a==='editComment' || a==='deleteComment') { const c=root._comments.find(x=>x.id===id); if (!c) return; if(a==='deleteComment') { if(!confirm('حذف التعليق؟')) return; await api('commentDelete',{id,postId:activePost.id}); } else { const content=prompt('تعديل التعليق',c.content); if(!content) return; await api('commentSave',{id,postId:activePost.id,content}); } return details(activePost.id); }
    if (a==='copyPostLink') return copyPostLink(id);
    if (a==='share' && p) { activePost=p; show(`<section class="c-action-menu"><header><h2>مشاركة المنشور</h2><p>اختار طريقة المشاركة</p></header>${menuItem('copyPostLink','نسخ الرابط','copy',id)}${menuItem('shareExternal','مشاركة خارج التطبيق','share',id)}${menuItem('shareInternal','إعادة النشر داخل المجتمع','compose',id)}</section>`, 'share'); return; }
    if (a==='shareInternal' && activePost) { sharedPostId=activePost.id; sharedKhatma=null; compose(); return; }
    if (a==='shareExternal' && activePost) { const post=activePost;const url=postURL(post.id);const data={title:'مجتمع الأشرف',text:`${post.name}\n${post.content.slice(0,300)}`,url};if(navigator.share){try{await navigator.share(data);await api('recordShare',{postId:post.id});notice('تمت مشاركة المنشور');}catch(e){if(e.name!=='AbortError')throw e;}}else return copyPostLink(post.id);return; }
    if (a==='sharedPost') { activePost=await api('postGet',{id}); return details(id); }
    if (a==='followers') { const r=await api('connections',{uid:me.uid}); show(`<h2>متابعوك</h2>${r.followers.map(x=>btn('profile',esc(x.name),x.uid)).join('')||'<p>لا يوجد متابعون بعد.</p>'}<h2>تتابعهم</h2>${r.following.map(x=>btn('profile',esc(x.name),x.uid)).join('')||'<p>لا تتابع حسابات بعد.</p>'}`, 'connections'); }
  }
  overlay.addEventListener('click', async e => {
    const b=e.target.closest('[data-c-action]'); if(!b || busy) return;
    busy=true; try { await handle(b.dataset.cAction,b.dataset.id || ''); } catch(err) { error(err); } finally { busy=false; }
  });
  overlay.addEventListener('change', async e => {
    if(e.target.closest('#c-post-form') && me && !editing){const f=e.target.form;if(f){const d={content:f.elements.content?.value||'',category:f.elements.category?.value||'advice',reference:f.elements.reference?.value||'',tags:[...f.querySelectorAll('[name="tags"]:checked')].map(x=>x.value),savedAt:Date.now()};try{localStorage.setItem(draftKey(me.uid),JSON.stringify(d));}catch(_){}}}
    if(e.target.id==='c-category') { category=e.target.value; await feed(); }
    if(e.target.matches('[data-hidden-category]')) { const k=e.target.dataset.hiddenCategory; e.target.checked?hiddenCategories.add(k):hiddenCategories.delete(k); localStorage.setItem(hiddenPrefKey(me.uid),JSON.stringify([...hiddenCategories])); if(screen==='feed') await feed(); }
    if(e.target.id==='c-avatar-upload' && e.target.files[0]) {
      try { await upload(e.target.files[0],true); const r=await api('me'); me=r.profile; await profile(me.uid); } catch(err) { error(err); }
    }
  });
  let draftTimer;
  overlay.addEventListener('input',e=>{
    if(e.target.closest('#c-post-form') && me) { clearTimeout(draftTimer); draftTimer=setTimeout(()=>{const f=e.target.form;if(!f||editing)return; const d={content:f.elements.content?.value||'',category:f.elements.category?.value||'advice',reference:f.elements.reference?.value||'',tags:[...f.querySelectorAll('[name="tags"]:checked')].map(x=>x.value),savedAt:Date.now()}; try{localStorage.setItem(draftKey(me.uid),JSON.stringify(d)); const status=f.querySelector('.c-draft-status'); if(status) status.textContent='تم حفظ المسودة على هذا الجهاز';}catch(_){}},350); }
    if(e.target.id!=='c-user-query') return;
    const term=e.target.value.trim(), gen=++searchGeneration;
    clearTimeout(searchTimer);
    if(!term) { root.querySelector('#c-user-results').innerHTML='<p class="c-muted">اكتب اسم المستخدم للبحث.</p>'; return; }
    searchTimer=setTimeout(()=>searchUsers(term,gen),250);
  });
  overlay.addEventListener('submit', async e => {
    e.preventDefault(); if(busy) return; busy=true;
    try {
      const f=new FormData(e.target);
      if(e.target.id==='c-login-form') { await authenticate(f.get('email'),f.get('password'),f.get('register')==='yes'); await open(); }
      else if(e.target.id==='c-profile-form') { me=await api('profileSave',Object.fromEntries(f)); await open(); }
      else if(e.target.id==='c-post-form') {
        const data=Object.fromEntries(f); data.tags=f.getAll('tags');
        const result=await api(editing?'postEdit':'postCreate',{...data,id:editing,imagePath,sharedPostId,khatma:sharedKhatma});
        if(!editing) localStorage.removeItem(draftKey(me.uid));
        if(sharedKhatma && f.has('pin') && result.id) {try {await api('pinKhatma',{postId:result.id}); notice('تم نشر الختمة وتثبيتها');} catch(e){notice('تم النشر، تعذّر التثبيت');}}
        sharedPostId=''; sharedKhatma=null; mode='recommended'; await feed();
      }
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
