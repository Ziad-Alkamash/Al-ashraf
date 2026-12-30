(() => {
  'use strict';
  const overlay = document.getElementById('community-overlay'), root = document.getElementById('community-content');
  if (!overlay || !root) return;
  const categories = { quran:'القرآن الكريم', hadith:'الحديث الشريف', azkar:'الأذكار والأدعية', thought:'خواطر إيمانية', story:'قصص إسلامية', benefit:'فوائد دينية', qa:'سؤال وجواب', advice:'تذكير ونصيحة' };
  const modes = { recommended:'لك', following:'أتابعهم' };
  const tagOptions=['تدبر','حديث','سؤال','ختمة','ذكر','فائدة','تذكير'];
  const hiddenPrefKey=uid=>'ashraf:community-hidden:'+uid, draftKey=uid=>'ashraf:community-draft:'+uid;
  const expandedPosts=new Set(), expandedSharedPosts=new Set(), expandedReplyThreads=new Set(); let hiddenCategories=new Set();
  function loadCommunityPrefs(){try{hiddenCategories=new Set(JSON.parse(localStorage.getItem(hiddenPrefKey(me.uid))||'[]'));}catch(_){hiddenCategories=new Set();}}
  const communityLangKey='ashraf:community-language';
  const languageNames={ar:'العربية',fa:'فارسی',en:'English',fr:'Français',tr:'Türkçe',ur:'اردو',id:'Bahasa Indonesia',ru:'Русский',es:'Español'};
  function communityLanguage(){try{return localStorage.getItem(communityLangKey)||window.appI18n?.getSavedLang?.()||'ar';}catch(_){return window.appI18n?.getSavedLang?.()||'ar';}}
  function communityIsRTL(lang=communityLanguage()){return ['ar','fa','ur'].includes(lang);}
  const communityCopy={
    en:{'مجتمع الأشرف':'Al-Ashraf Community','مساحة المجتمع':'Community','تواصل وشارك الفوائد والختمات.':'Connect and share reflections and reading goals.','شارك ما تود قوله…':'Share what is on your mind…','التصنيف':'Category','كل التصنيفات':'All categories','الأنسب لك':'For you','الأحدث':'Recent','الأكثر تفاعلًا':'Popular','أتابعهم':'Following','المحفوظات':'Saved','منشورات الحساب':'Posts','الإشعارات':'Notifications','آخر التفاعلات مع حسابك':'Recent activity on your account','لا توجد إشعارات بعد':'No notifications yet','ستظهر تفاعلات المجتمع هنا.':'Community activity will appear here.','أعجب بمنشورك':'liked your post','علّق على منشورك':'commented on your post','أعجب بتعليقك':'liked your comment','شارك منشورك':'shared your post','رد على تعليقك':'replied to your comment','بدأ متابعتك':'started following you','أشار إليك في منشور أو تعليق':'mentioned you in a post or comment','خيارات المنشور':'Post options','إدارة المنشور ومشاركته':'Manage and share this post','مشاركة المنشور':'Share post','اختار طريقة المشاركة':'Choose how to share','إعادة النشر داخل المجتمع':'Repost in community','مشاركة خارج التطبيق':'Share outside the app','نسخ الرابط':'Copy link','تعديل المنشور':'Edit post','حذف المنشور':'Delete post','تثبيت الختمة على ملفي':'Pin khatma to profile','إبلاغ عن المنشور':'Report post','حظر صاحب المنشور':'Block author','التعليقات':'Comments','كن أول من يعلّق.':'Be the first to comment.','رد':'Reply','إخفاء الردود':'Hide replies','عرض الردود':'Show replies','رد على':'Replying to','اكتب تعليقًا…':'Write a comment…','نشر التعليق':'Post comment','إلغاء':'Cancel','تعديل':'Edit','حذف':'Delete','إبلاغ':'Report','الإعدادات':'Settings','إعدادات المجتمع':'Community settings','إدارة حسابك وتفضيلات مجتمع الأشرف':'Manage your account and community preferences','الحساب':'Account','الملف الشخصي':'Profile','الاسم واسم المستخدم والنبذة':'Name, username, and bio','ربط حساب الختمات':'Link khatma account','مشاركة ختمة':'Share a khatma','تفضيلات الخلاصة':'Feed preferences','الخصوصية والإدارة':'Privacy and moderation','تسجيل الخروج':'Sign out','حفظ':'Save','حفظ التغييرات':'Save changes','إنشاء حساب':'Create account','تسجيل الدخول':'Sign in','البريد الإلكتروني':'Email','كلمة المرور':'Password','المتابعة باستخدام Google':'Continue with Google','تحقق من بريدك الإلكتروني':'Verify your email','تحديث حالة التحقق':'Refresh verification status','إعادة إرسال رسالة التحقق':'Resend verification email','تحديث':'Refresh','كل شيء جاهز':'All set','إنهاء القراءة الهادئة':'Exit quiet reading','قراءة هادئة':'Quiet reading','عرض المزيد':'Read more','عرض أقل':'Show less','جارٍ تحميل المنشورات…':'Loading posts…','تحميل المزيد':'Load more','لا توجد منشورات هنا بعد':'No posts here yet','يمكنك بدء الحوار بمنشور جديد.':'Start the conversation with a post.','إنشاء منشور':'Create post','التصنيف':'Category','التصنيفات':'Categories','التصنيفات المخفية':'Hidden categories','إخفاء تصنيفات من الخلاصة':'Hide categories from feed','تفضيل محفوظ على هذا الجهاز، ويمكن تغييره في أي وقت.':'Saved on this device. You can change it anytime.','مستخدم المجتمع':'Community member','ربط Google بالحساب':'Link Google account','Google مرتبط بالحساب':'Google linked to account','دخول أسرع بدون انتظار رسالة تحقق':'Sign in faster without waiting for an email','تعديل الحساب':'Edit account','المتابعون':'Followers','يتابع':'Following','النشر':'Post','نشر':'Publish','إلغاء':'Cancel','الرد على':'Reply to','إخفاء الردود':'Hide replies','تم نسخ رابط المنشور':'Post link copied','تعذّر نسخ الرابط':'Could not copy link','تمت مشاركة المنشور':'Post shared','أنت غير متصل. هذه منشورات محفوظة من زيارتك السابقة.':'You are offline. Showing posts saved from your last visit.','التعليقات والنشر يتطلبان اتصالًا':'Commenting and posting require a connection.'},
    fr:{'مجتمع الأشرف':'Communauté Al-Ashraf','مساحة المجتمع':'Communauté','التصنيف':'Catégorie','كل التصنيفات':'Toutes les catégories','الأحدث':'Récentes','الأكثر تفاعلًا':'Populaires','أتابعهم':'Abonnements','المحفوظات':'Enregistrés','الإشعارات':'Notifications','خيارات المنشور':'Options de publication','مشاركة المنشور':'Partager la publication','إعادة النشر داخل المجتمع':'Republier dans la communauté','مشاركة خارج التطبيق':'Partager ailleurs','نسخ الرابط':'Copier le lien','تعديل المنشور':'Modifier la publication','حذف المنشور':'Supprimer la publication','إبلاغ عن المنشور':'Signaler la publication','حظر صاحب المنشور':'Bloquer l’auteur','التعليقات':'Commentaires','رد':'Répondre','إخفاء الردود':'Masquer les réponses','الإعدادات':'Paramètres','تسجيل الخروج':'Se déconnecter','إنشاء حساب':'Créer un compte','تسجيل الدخول':'Se connecter','البريد الإلكتروني':'E-mail','كلمة المرور':'Mot de passe','حفظ':'Enregistrer','نشر':'Publier','إلغاء':'Annuler'},
    tr:{'مجتمع الأشرف':'Al-Ashraf Topluluğu','مساحة المجتمع':'Topluluk','التصنيف':'Kategori','كل التصنيفات':'Tüm kategoriler','الأحدث':'En yeni','الأكثر تفاعلًا':'Popüler','أتابعهم':'Takip ettiklerim','المحفوظات':'Kaydedilenler','الإشعارات':'Bildirimler','خيارات المنشور':'Gönderi seçenekleri','مشاركة المنشور':'Gönderiyi paylaş','إعادة النشر داخل المجتمع':'Toplulukta yeniden paylaş','مشاركة خارج التطبيق':'Uygulama dışında paylaş','نسخ الرابط':'Bağlantıyı kopyala','تعديل المنشور':'Gönderiyi düzenle','حذف المنشور':'Gönderiyi sil','إبلاغ عن المنشور':'Gönderiyi bildir','حظر صاحب المنشور':'Yazarı engelle','التعليقات':'Yorumlar','رد':'Yanıtla','إخفاء الردود':'Yanıtları gizle','الإعدادات':'Ayarlar','تسجيل الخروج':'Çıkış yap','إنشاء حساب':'Hesap oluştur','تسجيل الدخول':'Giriş yap','البريد الإلكتروني':'E-posta','كلمة المرور':'Şifre','حفظ':'Kaydet','نشر':'Yayınla','إلغاء':'İptal'},
    es:{'مجتمع الأشرف':'Comunidad Al-Ashraf','مساحة المجتمع':'Comunidad','التصنيف':'Categoría','كل التصنيفات':'Todas las categorías','الأحدث':'Recientes','الأكثر تفاعلًا':'Popular','أتابعهم':'Siguiendo','المحفوظات':'Guardados','الإشعارات':'Notificaciones','خيارات المنشور':'Opciones de publicación','مشاركة المنشور':'Compartir publicación','إعادة النشر داخل المجتمع':'Compartir en la comunidad','مشاركة خارج التطبيق':'Compartir fuera de la app','نسخ الرابط':'Copiar enlace','تعديل المنشور':'Editar publicación','حذف المنشور':'Eliminar publicación','إبلاغ عن المنشور':'Reportar publicación','حظر صاحب المنشور':'Bloquear autor','التعليقات':'Comentarios','رد':'Responder','إخفاء الردود':'Ocultar respuestas','الإعدادات':'Ajustes','تسجيل الخروج':'Cerrar sesión','إنشاء حساب':'Crear cuenta','تسجيل الدخول':'Iniciar sesión','البريد الإلكتروني':'Correo electrónico','كلمة المرور':'Contraseña','حفظ':'Guardar','نشر':'Publicar','إلغاء':'Cancelar'},
    id:{'مجتمع الأشرف':'Komunitas Al-Ashraf','مساحة المجتمع':'Komunitas','التصنيف':'Kategori','كل التصنيفات':'Semua kategori','الأحدث':'Terbaru','الأكثر تفاعلًا':'Populer','أتابعهم':'Mengikuti','المحفوظات':'Tersimpan','الإشعارات':'Notifikasi','خيارات المنشور':'Opsi postingan','مشاركة المنشور':'Bagikan postingan','إعادة النشر داخل المجتمع':'Bagikan ulang di komunitas','مشاركة خارج التطبيق':'Bagikan ke aplikasi lain','نسخ الرابط':'Salin tautan','تعديل المنشور':'Edit postingan','حذف المنشور':'Hapus postingan','إبلاغ عن المنشور':'Laporkan postingan','حظر صاحب المنشور':'Blokir penulis','التعليقات':'Komentar','رد':'Balas','إخفاء الردود':'Sembunyikan balasan','الإعدادات':'Pengaturan','تسجيل الخروج':'Keluar','إنشاء حساب':'Buat akun','تسجيل الدخول':'Masuk','البريد الإلكتروني':'Email','كلمة المرور':'Kata sandi','حفظ':'Simpan','نشر':'Posting','إلغاء':'Batal'},
    ru:{'مجتمع الأشرف':'Сообщество Аль-Ашраф','مساحة المجتمع':'Сообщество','التصنيف':'Категория','كل التصنيفات':'Все категории','الأحدث':'Новые','الأكثر تفاعلًا':'Популярные','أتابعهم':'Подписки','المحفوظات':'Сохранённое','الإشعارات':'Уведомления','خيارات المنشور':'Параметры публикации','مشاركة المنشور':'Поделиться публикацией','إعادة النشر داخل المجتمع':'Поделиться в сообществе','مشاركة خارج التطبيق':'Поделиться вне приложения','نسخ الرابط':'Скопировать ссылку','تعديل المنشور':'Изменить публикацию','حذف المنشور':'Удалить публикацию','إبلاغ عن المنشور':'Пожаловаться на публикацию','حظر صاحب المنشور':'Заблокировать автора','التعليقات':'Комментарии','رد':'Ответить','إخفاء الردود':'Скрыть ответы','الإعدادات':'Настройки','تسجيل الخروج':'Выйти','إنشاء حساب':'Создать аккаунт','تسجيل الدخول':'Войти','البريد الإلكتروني':'Электронная почта','كلمة المرور':'Пароль','حفظ':'Сохранить','نشر':'Опубликовать','إلغاء':'Отмена'},
    fa:{'مجتمع الأشرف':'جامعه‌ٔ الاشرف','مساحة المجتمع':'جامعه','التصنيف':'دسته‌بندی','كل التصنيفات':'همه دسته‌بندی‌ها','الأحدث':'جدیدترین','الأكثر تفاعلًا':'محبوب','أتابعهم':'دنبال‌شده‌ها','المحفوظات':'ذخیره‌شده‌ها','الإشعارات':'اعلان‌ها','خيارات المنشور':'گزینه‌های پست','مشاركة المنشور':'اشتراک‌گذاری پست','إعادة النشر داخل المجتمع':'بازنشر در جامعه','مشاركة خارج التطبيق':'اشتراک‌گذاری بیرون برنامه','نسخ الرابط':'کپی پیوند','تعديل المنشور':'ویرایش پست','حذف المنشور':'حذف پست','إبلاغ عن المنشور':'گزارش پست','حظر صاحب المنشور':'مسدودکردن نویسنده','التعليقات':'دیدگاه‌ها','رد':'پاسخ','إخفاء الردود':'پنهان‌کردن پاسخ‌ها','الإعدادات':'تنظیمات','تسجيل الخروج':'خروج','إنشاء حساب':'ساخت حساب','تسجيل الدخول':'ورود','البريد الإلكتروني':'ایمیل','كلمة المرور':'گذرواژه','حفظ':'ذخیره','نشر':'انتشار','إلغاء':'لغو'},
    ur:{'مجتمع الأشرف':'الاشرف کمیونٹی','مساحة المجتمع':'کمیونٹی','التصنيف':'زمرہ','كل التصنيفات':'تمام زمرے','الأحدث':'تازہ ترین','الأكثر تفاعلًا':'مقبول','أتابعهم':'فالو کر رہے ہیں','المحفوظات':'محفوظ شدہ','الإشعارات':'اطلاعات','خيارات المنشور':'پوسٹ کے اختیارات','مشاركة المنشور':'پوسٹ شیئر کریں','إعادة النشر داخل المجتمع':'کمیونٹی میں دوبارہ شیئر','مشاركة خارج التطبيق':'ایپ سے باہر شیئر','نسخ الرابط':'لنک کاپی کریں','تعديل المنشور':'پوسٹ میں ترمیم','حذف المنشور':'پوسٹ حذف کریں','إبلاغ عن المنشور':'پوسٹ رپورٹ کریں','حظر صاحب المنشور':'مصنف کو بلاک کریں','التعليقات':'تبصرے','رد':'جواب','إخفاء الردود':'جوابات چھپائیں','الإعدادات':'ترتیبات','تسجيل الخروج':'لاگ آؤٹ','إنشاء حساب':'اکاؤنٹ بنائیں','تسجيل الدخول':'سائن ان','البريد الإلكتروني':'ای میل','كلمة المرور':'پاس ورڈ','حفظ':'محفوظ کریں','نشر':'پوسٹ کریں','إلغاء':'منسوخ'},
  };
  const sharedCommunityPhrases={
    en:{'تواصل وشارك الفوائد والختمات.':'Connect and share benefits and khatmas.','الاسم واسم المستخدم والنبذة':'Name, username, and bio','إدارة حسابك وتفضيلات مجتمع الأشرف':'Manage your Al-Ashraf Community account and preferences','الحساب':'Account','اللغة':'Language','لغة المجتمع':'Community language','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'Follow the app language or choose a separate language for this section.','لغة التطبيق تلقائيًا':'Use app language','تفضيلات الخلاصة':'Feed preferences','إخفاء تصنيفات من الخلاصة':'Hide categories from feed','تفضيل محفوظ على هذا الجهاز، ويمكن تغييره في أي وقت.':'Saved on this device. You can change it anytime.','الخصوصية والإدارة':'Privacy and moderation','أولوية الموقع':'Location priority','تحكم في استخدام موقع تقريبي لترتيب المنشورات':'Control the use of approximate location to rank posts','متابعوك ومتابَعوهم':'Your followers and following','قوائم حسابك الخاصة':'Your private account lists','الحسابات المحظورة':'Blocked accounts','إدارة الحسابات التي حظرتها':'Manage accounts you blocked','لوحة الإدارة':'Admin dashboard','مراجعة البلاغات':'Review reports','إنهاء جلسة المجتمع على هذا الجهاز':'Sign out of the community on this device','الملف الشخصي':'Profile','ربط حساب الختمات':'Link khatma account','مشاركة ختمة':'Share a khatma','تسجيل الخروج':'Sign out','حفظ التغييرات':'Save changes','إنشاء حساب':'Create account','تسجيل الدخول':'Sign in','البريد الإلكتروني':'Email','كلمة المرور':'Password','المتابعة باستخدام Google':'Continue with Google','تحقق من بريدك الإلكتروني':'Verify your email','تحديث حالة التحقق':'Refresh verification status','إعادة إرسال رسالة التحقق':'Resend verification email','تم التحقق من البريد':'Email verified','كل شيء جاهز':'All set','إنهاء القراءة الهادئة':'Exit quiet reading','قراءة هادئة':'Quiet reading','عرض المزيد':'Read more','عرض أقل':'Show less','تحميل المزيد':'Load more','لا توجد منشورات هنا بعد':'No posts here yet','يمكنك بدء الحوار بمنشور جديد.':'Start the conversation with a post.','إنشاء منشور':'Create post','التصنيفات':'Categories','التصنيفات المخفية':'Hidden categories','مستخدم المجتمع':'Community member','تعديل الحساب':'Edit account','المتابعون':'Followers','يتابع':'Following','النشر':'Post','نشر':'Publish','رد على':'Replying to','تم نسخ رابط المنشور':'Post link copied','تعذّر نسخ الرابط':'Could not copy link','تمت مشاركة المنشور':'Post shared','أنت غير متصل. هذه منشورات محفوظة من زيارتك السابقة.':'You are offline. Showing posts saved from your last visit.','التعليقات والنشر يتطلبان اتصالًا':'Commenting and posting require a connection.','البحث عن حساب':'Find an account','ابحث باسم المستخدم للوصول إلى ملفه.':'Search by username to open a profile.','اسم المستخدم':'Username','اكتب اسم المستخدم للبحث.':'Enter a username to search.','اكتب اسم مستخدم صالحًا للبحث.':'Enter a valid username.','لم نجد حسابات مطابقة.':'No matching accounts found.','المنشورات':'Posts','منشور تمت مشاركته':'Shared post','ختمة جماعية':'Group khatma','عرض والانضمام':'View and join','المصدر المذكور:':'Source:','عضو المجتمع':'Community member','رد':'Reply','إخفاء الردود':'Hide replies','عرض الردود':'Show replies','اكتب تعليقًا…':'Write a comment…','نشر التعليق':'Post comment','إلغاء':'Cancel','إبلاغ':'Report','حذف':'Delete','تعديل':'Edit','إعدادات المجتمع':'Community settings','جارٍ تحميل المنشورات…':'Loading posts…','آخر التفاعلات مع حسابك':'Recent activity on your account','لا توجد إشعارات بعد':'No notifications yet','ستظهر تفاعلات المجتمع هنا.':'Community activity will appear here.','أعجب بمنشورك':'liked your post','علّق على منشورك':'commented on your post','أعجب بتعليقك':'liked your comment','شارك منشورك':'shared your post','رد على تعليقك':'replied to your comment','بدأ متابعتك':'started following you','أشار إليك في منشور أو تعليق':'mentioned you in a post or comment'},
    fr:{'تواصل وشارك الفوائد والختمات.':'Échangez et partagez des bienfaits et des khatmas.','اللغة':'Langue','لغة المجتمع':'Langue de la communauté','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'Suivez la langue de l’application ou choisissez une langue distincte.','لغة التطبيق تلقائيًا':'Langue de l’application','الحساب':'Compte','الملف الشخصي':'Profil','إنشاء منشور':'Créer une publication','إنشاء حساب':'Créer un compte','تسجيل الدخول':'Se connecter','البريد الإلكتروني':'E-mail','كلمة المرور':'Mot de passe','المتابعة باستخدام Google':'Continuer avec Google','جارٍ تحميل المنشورات…':'Chargement des publications…','لا توجد منشورات هنا بعد':'Aucune publication pour le moment','يمكنك بدء الحوار بمنشور جديد.':'Lancez la conversation avec une publication.','اكتب تعليقًا…':'Écrire un commentaire…','نشر التعليق':'Publier le commentaire','رد':'Répondre','عرض الردود':'Afficher les réponses','إخفاء الردود':'Masquer les réponses','حفظ':'Enregistrer','إلغاء':'Annuler','حذف':'Supprimer','تعديل':'Modifier','البحث عن حساب':'Rechercher un compte','اسم المستخدم':'Nom d’utilisateur','تحميل المزيد':'Charger plus','لا توجد إشعارات بعد':'Aucune notification','آخر التفاعلات مع حسابك':'Activité récente sur votre compte'},
    tr:{'تواصل وشارك الفوائد والختمات.':'Faydalı bilgileri ve hatimleri paylaşın.','اللغة':'Dil','لغة المجتمع':'Topluluk dili','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'Uygulama dilini kullanın veya bu bölüm için ayrı bir dil seçin.','لغة التطبيق تلقائيًا':'Uygulama dili','الحساب':'Hesap','الملف الشخصي':'Profil','إنشاء منشور':'Gönderi oluştur','إنشاء حساب':'Hesap oluştur','تسجيل الدخول':'Giriş yap','البريد الإلكتروني':'E-posta','كلمة المرور':'Şifre','جارٍ تحميل المنشورات…':'Gönderiler yükleniyor…','لا توجد منشورات هنا بعد':'Henüz gönderi yok','يمكنك بدء الحوار بمنشور جديد.':'Yeni bir gönderiyle sohbete başlayın.','اكتب تعليقًا…':'Yorum yaz…','نشر التعليق':'Yorumu gönder','رد':'Yanıtla','عرض الردود':'Yanıtları göster','إخفاء الردود':'Yanıtları gizle','تحميل المزيد':'Daha fazla yükle','البحث عن حساب':'Hesap ara','اسم المستخدم':'Kullanıcı adı','إلغاء':'İptal','حذف':'Sil','تعديل':'Düzenle'},
    es:{'تواصل وشارك الفوائد والختمات.':'Comparte beneficios y lecturas.','اللغة':'Idioma','لغة المجتمع':'Idioma de la comunidad','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'Usa el idioma de la app o elige otro solo para esta sección.','لغة التطبيق تلقائيًا':'Idioma de la app','الحساب':'Cuenta','الملف الشخصي':'Perfil','إنشاء منشور':'Crear publicación','إنشاء حساب':'Crear cuenta','تسجيل الدخول':'Iniciar sesión','البريد الإلكتروني':'Correo electrónico','كلمة المرور':'Contraseña','جارٍ تحميل المنشورات…':'Cargando publicaciones…','لا توجد منشورات هنا بعد':'Todavía no hay publicaciones','يمكنك بدء الحوار بمنشور جديد.':'Empieza la conversación con una publicación.','اكتب تعليقًا…':'Escribe un comentario…','نشر التعليق':'Publicar comentario','رد':'Responder','عرض الردود':'Mostrar respuestas','إخفاء الردود':'Ocultar respuestas','تحميل المزيد':'Cargar más','البحث عن حساب':'Buscar una cuenta','اسم المستخدم':'Nombre de usuario','إلغاء':'Cancelar','حذف':'Eliminar','تعديل':'Editar'},
    id:{'تواصل وشارك الفوائد والختمات.':'Berbagi manfaat dan khatam bersama.','اللغة':'Bahasa','لغة المجتمع':'Bahasa komunitas','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'Ikuti bahasa aplikasi atau pilih bahasa khusus untuk bagian ini.','لغة التطبيق تلقائيًا':'Bahasa aplikasi','الحساب':'Akun','الملف الشخصي':'Profil','إنشاء منشور':'Buat postingan','إنشاء حساب':'Buat akun','تسجيل الدخول':'Masuk','البريد الإلكتروني':'Email','كلمة المرور':'Kata sandi','جارٍ تحميل المنشورات…':'Memuat postingan…','لا توجد منشورات هنا بعد':'Belum ada postingan','يمكنك بدء الحوار بمنشور جديد.':'Mulai percakapan dengan postingan baru.','اكتب تعليقًا…':'Tulis komentar…','نشر التعليق':'Kirim komentar','رد':'Balas','عرض الردود':'Lihat balasan','إخفاء الردود':'Sembunyikan balasan','تحميل المزيد':'Muat lainnya','البحث عن حساب':'Cari akun','اسم المستخدم':'Nama pengguna','إلغاء':'Batal','حذف':'Hapus','تعديل':'Edit'},
    ru:{'تواصل وشارك الفوائد والختمات.':'Делитесь полезным и чтением Корана.','اللغة':'Язык','لغة المجتمع':'Язык сообщества','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'Использовать язык приложения или выбрать отдельный язык.','لغة التطبيق تلقائيًا':'Язык приложения','الحساب':'Аккаунт','الملف الشخصي':'Профиль','إنشاء منشور':'Создать публикацию','إنشاء حساب':'Создать аккаунт','تسجيل الدخول':'Войти','البريد الإلكتروني':'Электронная почта','كلمة المرور':'Пароль','جارٍ تحميل المنشورات…':'Загрузка публикаций…','لا توجد منشورات هنا بعد':'Публикаций пока нет','يمكنك بدء الحوار بمنشور جديد.':'Начните общение с новой публикации.','اكتب تعليقًا…':'Написать комментарий…','نشر التعليق':'Опубликовать комментарий','رد':'Ответить','عرض الردود':'Показать ответы','إخفاء الردود':'Скрыть ответы','تحميل المزيد':'Загрузить ещё','البحث عن حساب':'Найти аккаунт','اسم المستخدم':'Имя пользователя','إلغاء':'Отмена','حذف':'Удалить','تعديل':'Изменить'},
    fa:{'تواصل وشارك الفوائد والختمات.':'دانسته‌ها و ختم‌ها را به اشتراک بگذارید.','اللغة':'زبان','لغة المجتمع':'زبان جامعه','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'از زبان برنامه پیروی کنید یا زبانی جدا انتخاب کنید.','لغة التطبيق تلقائيًا':'زبان برنامه','الحساب':'حساب','الملف الشخصي':'نمایه','إنشاء منشور':'ایجاد پست','إنشاء حساب':'ایجاد حساب','تسجيل الدخول':'ورود','البريد الإلكتروني':'ایمیل','كلمة المرور':'گذرواژه','جارٍ تحميل المنشورات…':'در حال بارگذاری پست‌ها…','لا توجد منشورات هنا بعد':'هنوز پستی وجود ندارد','يمكنك بدء الحوار بمنشور جديد.':'با یک پست تازه گفتگو را آغاز کنید.','اكتب تعليقًا…':'دیدگاهی بنویسید…','نشر التعليق':'ارسال دیدگاه','رد':'پاسخ','عرض الردود':'نمایش پاسخ‌ها','إخفاء الردود':'پنهان‌کردن پاسخ‌ها','تحميل المزيد':'بارگذاری بیشتر','البحث عن حساب':'جستجوی حساب','اسم المستخدم':'نام کاربری','إلغاء':'لغو','حذف':'حذف','تعديل':'ویرایش'},
    ur:{'تواصل وشارك الفوائد والختمات.':'فائدہ مند باتیں اور ختمے شیئر کریں۔','اللغة':'زبان','لغة المجتمع':'کمیونٹی کی زبان','اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.':'ایپ کی زبان اپنائیں یا اس حصے کے لیے الگ زبان منتخب کریں۔','لغة التطبيق تلقائيًا':'ایپ کی زبان','الحساب':'اکاؤنٹ','الملف الشخصي':'پروفائل','إنشاء منشور':'پوسٹ بنائیں','إنشاء حساب':'اکاؤنٹ بنائیں','تسجيل الدخول':'سائن اِن','البريد الإلكتروني':'ای میل','كلمة المرور':'پاس ورڈ','جارٍ تحميل المنشورات…':'پوسٹس لوڈ ہو رہی ہیں…','لا توجد منشورات هنا بعد':'ابھی کوئی پوسٹ نہیں','يمكنك بدء الحوار بمنشور جديد.':'نئی پوسٹ سے گفتگو شروع کریں۔','اكتب تعليقًا…':'تبصرہ لکھیں…','نشر التعليق':'تبصرہ پوسٹ کریں','رد':'جواب','عرض الردود':'جوابات دکھائیں','إخفاء الردود':'جوابات چھپائیں','تحميل المزيد':'مزید لوڈ کریں','البحث عن حساب':'اکاؤنٹ تلاش کریں','اسم المستخدم':'صارف نام','إلغاء':'منسوخ','حذف':'حذف','تعديل':'ترمیم'}
  };
  for(const [lang,phrases] of Object.entries(sharedCommunityPhrases))Object.assign(communityCopy[lang]||= {},phrases);
  const postNotificationLabels={
    en:{'نشر منشورًا جديدًا':'published a new post','تمت إعادة نشر المنشور':'Reposted'},fr:{'نشر منشورًا جديدًا':'a publié une nouvelle publication','تمت إعادة نشر المنشور':'Publication repartagée'},tr:{'نشر منشورًا جديدًا':'yeni bir gönderi paylaştı','تمت إعادة نشر المنشور':'Yeniden paylaşıldı'},es:{'نشر منشورًا جديدًا':'publicó una nueva publicación','تمت إعادة نشر المنشور':'Republicado'},id:{'نشر منشورًا جديدًا':'menerbitkan postingan baru','تمت إعادة نشر المنشور':'Diposting ulang'},ru:{'نشر منشورًا جديدًا':'опубликовал новую запись','تمت إعادة نشر المنشور':'Опубликовано повторно'},fa:{'نشر منشورًا جديدًا':'یک پست جدید منتشر کرد','تمت إعادة نشر المنشور':'بازنشر شد'},ur:{'نشر منشورًا جديدًا':'ایک نئی پوسٹ شائع کی','تمت إعادة نشر المنشور':'دوبارہ پوسٹ کر دیا گیا'}
  };
  for(const [lang,phrases] of Object.entries(postNotificationLabels))Object.assign(communityCopy[lang]||= {},phrases);
  const passwordLabels={
    en:{'إظهار كلمة المرور':'Show password','إخفاء كلمة المرور':'Hide password'},fr:{'إظهار كلمة المرور':'Afficher le mot de passe','إخفاء كلمة المرور':'Masquer le mot de passe'},
    tr:{'إظهار كلمة المرور':'Parolayı göster','إخفاء كلمة المرور':'Parolayı gizle'},es:{'إظهار كلمة المرور':'Mostrar contraseña','إخفاء كلمة المرور':'Ocultar contraseña'},
    id:{'إظهار كلمة المرور':'Tampilkan kata sandi','إخفاء كلمة المرور':'Sembunyikan kata sandi'},ru:{'إظهار كلمة المرور':'Показать пароль','إخفاء كلمة المرور':'Скрыть пароль'},
    fa:{'إظهار كلمة المرور':'نمایش گذرواژه','إخفاء كلمة المرور':'پنهان‌کردن گذرواژه'},ur:{'إظهار كلمة المرور':'پاس ورڈ دکھائیں','إخفاء كلمة المرور':'پاس ورڈ چھپائیں'}
  };
  for(const [lang,phrases] of Object.entries(passwordLabels))Object.assign(communityCopy[lang]||= {},phrases);
  const followLabels={en:{'متابعة':'Follow','متابع':'Following','حظر':'Block'},fr:{'متابعة':'Suivre','متابع':'Suivi','حظر':'Bloquer'},tr:{'متابعة':'Takip et','متابع':'Takip ediliyor','حظر':'Engelle'},es:{'متابعة':'Seguir','متابع':'Siguiendo','حظر':'Bloquear'},id:{'متابعة':'Ikuti','متابع':'Mengikuti','حظر':'Blokir'},ru:{'متابعة':'Подписаться','متابع':'Подписан','حظر':'Заблокировать'},fa:{'متابعة':'دنبال کردن','متابع':'دنبال‌شده','حظر':'مسدود کردن'},ur:{'متابعة':'فالو کریں','متابع':'فالو ہے','حظر':'بلاک کریں'}};
  for(const [lang,phrases] of Object.entries(followLabels))Object.assign(communityCopy[lang]||= {},phrases);
  const searchLabels={
    en:{'اكتشف المجتمع':'Explore community','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'Find people by username or posts by a word in the text.','الأشخاص':'People','المنشورات':'Posts','ابحث باسم المستخدم':'Search usernames','ابحث في نص المنشورات':'Search post text','اكتب اسم المستخدم للبحث.':'Enter a username to search.','اكتب كلمة للبحث في المنشورات.':'Enter a word to search posts.','اكتب كلمتين على الأقل للبحث في المنشورات.':'Enter at least two characters to search posts.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'No matching posts found in recent posts.'},
    fr:{'اكتشف المجتمع':'Explorer la communauté','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'Recherchez des personnes par nom ou des publications par texte.','الأشخاص':'Personnes','المنشورات':'Publications','ابحث باسم المستخدم':'Rechercher un nom','ابحث في نص المنشورات':'Rechercher dans les publications','اكتب اسم المستخدم للبحث.':'Saisissez un nom d’utilisateur.','اكتب كلمة للبحث في المنشورات.':'Saisissez un mot à rechercher.','اكتب كلمتين على الأقل للبحث في المنشورات.':'Saisissez au moins deux caractères.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'Aucune publication récente correspondante.'},
    tr:{'اكتشف المجتمع':'Topluluğu keşfet','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'Kullanıcı adıyla kişileri, metinle gönderileri arayın.','الأشخاص':'Kişiler','المنشورات':'Gönderiler','ابحث باسم المستخدم':'Kullanıcı adı ara','ابحث في نص المنشورات':'Gönderi metninde ara','اكتب اسم المستخدم للبحث.':'Aramak için kullanıcı adı yazın.','اكتب كلمة للبحث في المنشورات.':'Gönderilerde aramak için bir kelime yazın.','اكتب كلمتين على الأقل للبحث في المنشورات.':'En az iki karakter yazın.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'Son gönderilerde eşleşme bulunamadı.'},
    es:{'اكتشف المجتمع':'Explorar comunidad','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'Busca personas por usuario o publicaciones por texto.','الأشخاص':'Personas','المنشورات':'Publicaciones','ابحث باسم المستخدم':'Buscar usuario','ابحث في نص المنشورات':'Buscar publicaciones','اكتب اسم المستخدم للبحث.':'Escribe un nombre de usuario.','اكتب كلمة للبحث في المنشورات.':'Escribe una palabra para buscar publicaciones.','اكتب كلمتين على الأقل للبحث في المنشورات.':'Escribe al menos dos caracteres.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'No hay publicaciones recientes que coincidan.'},
    id:{'اكتشف المجتمع':'Jelajahi komunitas','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'Cari orang lewat nama pengguna atau postingan lewat teks.','الأشخاص':'Orang','المنشورات':'Postingan','ابحث باسم المستخدم':'Cari nama pengguna','ابحث في نص المنشورات':'Cari teks postingan','اكتب اسم المستخدم للبحث.':'Masukkan nama pengguna.','اكتب كلمة للبحث في المنشورات.':'Masukkan kata untuk mencari postingan.','اكتب كلمتين على الأقل للبحث في المنشورات.':'Masukkan minimal dua karakter.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'Postingan terbaru yang cocok tidak ditemukan.'},
    ru:{'اكتشف المجتمع':'Поиск в сообществе','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'Ищите людей по имени, а публикации по тексту.','الأشخاص':'Люди','المنشورات':'Публикации','ابحث باسم المستخدم':'Имя пользователя','ابحث في نص المنشورات':'Текст публикации','اكتب اسم المستخدم للبحث.':'Введите имя пользователя.','اكتب كلمة للبحث في المنشورات.':'Введите слово для поиска публикаций.','اكتب كلمتين على الأقل للبحث في المنشورات.':'Введите минимум два символа.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'Совпадений среди новых публикаций нет.'},
    fa:{'اكتشف المجتمع':'جستجو در جامعه','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'افراد را با نام کاربری و پست‌ها را با متن جستجو کنید.','الأشخاص':'افراد','المنشورات':'پست‌ها','ابحث باسم المستخدم':'جستجوی نام کاربری','ابحث في نص المنشورات':'جستجو در متن پست‌ها','اكتب اسم المستخدم للبحث.':'نام کاربری را وارد کنید.','اكتب كلمة للبحث في المنشورات.':'واژه‌ای برای جستجو وارد کنید.','اكتب كلمتين على الأقل للبحث في المنشورات.':'حداقل دو نویسه وارد کنید.','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'پست تازه‌ای پیدا نشد.'},
    ur:{'اكتشف المجتمع':'کمیونٹی دریافت کریں','ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.':'لوگوں کو صارف نام اور پوسٹس کو متن سے تلاش کریں۔','الأشخاص':'لوگ','المنشورات':'پوسٹس','ابحث باسم المستخدم':'صارف نام تلاش کریں','ابحث في نص المنشورات':'پوسٹ کا متن تلاش کریں','اكتب اسم المستخدم للبحث.':'صارف نام درج کریں۔','اكتب كلمة للبحث في المنشورات.':'پوسٹس تلاش کرنے کے لیے لفظ لکھیں۔','اكتب كلمتين على الأقل للبحث في المنشورات.':'کم از کم دو حروف لکھیں۔','لم نجد منشورات مطابقة ضمن آخر المنشورات.':'حالیہ پوسٹس میں نتیجہ نہیں ملا۔'}
  };
  for(const [lang,phrases] of Object.entries(searchLabels))Object.assign(communityCopy[lang]||= {},phrases);
  const profileLabels={
    en:{'مشاركة الملف':'Share profile','ما الذي تود مشاركته؟':'What would you like to share?','المنشورات':'Posts','إعادات النشر':'Reposts','لا توجد إعادات نشر بعد.':'No reposts yet.','لا توجد منشورات بعد.':'No posts yet.','متابعون':'followers','يتابعهم':'following','حسابك الشخصي':'Your community profile','عضو في مجتمع الأشرف':'Al-Ashraf Community member'},
    fr:{'مشاركة الملف':'Partager le profil','ما الذي تود مشاركته؟':'Que souhaitez-vous partager ?','المنشورات':'Publications','إعادات النشر':'Republications','لا توجد إعادات نشر بعد.':'Aucune republication.','لا توجد منشورات بعد.':'Aucune publication.','متابعون':'abonnés','يتابعهم':'abonnements','حسابك الشخصي':'Votre profil communautaire','عضو في مجتمع الأشرف':'Membre de la communauté Al-Ashraf'},
    tr:{'مشاركة الملف':'Profili paylaş','ما الذي تود مشاركته؟':'Ne paylaşmak istersiniz?','المنشورات':'Gönderiler','إعادات النشر':'Yeniden paylaşımlar','لا توجد إعادات نشر بعد.':'Henüz yeniden paylaşım yok.','لا توجد منشورات بعد.':'Henüz gönderi yok.','متابعون':'takipçi','يتابعهم':'takip','حسابك الشخصي':'Topluluk profiliniz','عضو في مجتمع الأشرف':'Al-Aşraf Topluluğu üyesi'},
    es:{'مشاركة الملف':'Compartir perfil','ما الذي تود مشاركته؟':'¿Qué quieres compartir?','المنشورات':'Publicaciones','إعادات النشر':'Republicaciones','لا توجد إعادات نشر بعد.':'Aún no hay republicaciones.','لا توجد منشورات بعد.':'Aún no hay publicaciones.','متابعون':'seguidores','يتابعهم':'siguiendo','حسابك الشخصي':'Tu perfil de comunidad','عضو في مجتمع الأشرف':'Miembro de Al-Ashraf'},
    id:{'مشاركة الملف':'Bagikan profil','ما الذي تود مشاركته؟':'Apa yang ingin Anda bagikan?','المنشورات':'Postingan','إعادات النشر':'Posting ulang','لا توجد إعادات نشر بعد.':'Belum ada posting ulang.','لا توجد منشورات بعد.':'Belum ada postingan.','متابعون':'pengikut','يتابعهم':'mengikuti','حسابك الشخصي':'Profil komunitas Anda','عضو في مجتمع الأشرف':'Anggota Komunitas Al-Ashraf'},
    ru:{'مشاركة الملف':'Поделиться профилем','ما الذي تود مشاركته؟':'Чем хотите поделиться?','المنشورات':'Публикации','إعادات النشر':'Репосты','لا توجد إعادات نشر بعد.':'Репостов пока нет.','لا توجد منشورات بعد.':'Публикаций пока нет.','متابعون':'подписчики','يتابعهم':'подписки','حسابك الشخصي':'Ваш профиль сообщества','عضو في مجتمع الأشرف':'Участник сообщества Аль-Ашраф'},
    fa:{'مشاركة الملف':'اشتراک‌گذاری نمایه','ما الذي تود مشاركته؟':'چه چیزی می‌خواهید به اشتراک بگذارید؟','المنشورات':'پست‌ها','إعادات النشر':'بازنشرها','لا توجد إعادات نشر بعد.':'هنوز بازنشری نیست.','لا توجد منشورات بعد.':'هنوز پستی نیست.','متابعون':'دنبال‌کننده','يتابعهم':'دنبال‌شده','حسابك الشخصي':'نمایه جامعه شما','عضو في مجتمع الأشرف':'عضو جامعه الاشرف'},
    ur:{'مشاركة الملف':'پروفائل شیئر کریں','ما الذي تود مشاركته؟':'آپ کیا شیئر کرنا چاہتے ہیں؟','المنشورات':'پوسٹس','إعادات النشر':'ری پوسٹس','لا توجد إعادات نشر بعد.':'ابھی کوئی ری پوسٹ نہیں۔','لا توجد منشورات بعد.':'ابھی کوئی پوسٹ نہیں۔','متابعون':'فالوورز','يتابعهم':'فالو کیے گئے','حسابك الشخصي':'آپ کا کمیونٹی پروفائل','عضو في مجتمع الأشرف':'الاشرف کمیونٹی کا رکن'}
  };
  for(const [lang,phrases] of Object.entries(profileLabels))Object.assign(communityCopy[lang]||= {},phrases);
  function tx(text){const lang=communityLanguage();return lang==='ar'?text:(communityCopy[lang]?.[text]||text);}
  const followNavCopy={
    en:{'المنشورات':'Posts','الإشعارات':'Notifications','إنشاء منشور':'Create post','طلبات المتابعة':'Follow requests','الملف الشخصي':'Profile','لا توجد طلبات متابعة الآن':'No follow requests right now','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'Requests will appear here when someone wants to follow your private account.','قبول':'Accept','رفض':'Decline','تم إرسال الطلب':'Requested','إلغاء الطلب':'Cancel request','حساب خاص':'Private account','حساب عام':'Public account','خصوصية الحساب':'Account privacy','المتابعة مفتوحة للجميع.':'Anyone can follow you.','تحتاج طلبات المتابعة إلى موافقتك.':'You approve follow requests.'},
    fr:{'المنشورات':'Publications','الإشعارات':'Notifications','إنشاء منشور':'Créer une publication','طلبات المتابعة':'Demandes d’abonnement','الملف الشخصي':'Profil','لا توجد طلبات متابعة الآن':'Aucune demande pour le moment','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'Les demandes apparaîtront ici pour votre compte privé.','قبول':'Accepter','رفض':'Refuser','تم إرسال الطلب':'Demandé','إلغاء الطلب':'Annuler la demande','حساب خاص':'Compte privé','حساب عام':'Compte public','خصوصية الحساب':'Confidentialité du compte','المتابعة مفتوحة للجميع.':'Tout le monde peut vous suivre.','تحتاج طلبات المتابعة إلى موافقتك.':'Vous approuvez les demandes.'},
    tr:{'المنشورات':'Gönderiler','الإشعارات':'Bildirimler','إنشاء منشور':'Gönderi oluştur','طلبات المتابعة':'Takip istekleri','الملف الشخصي':'Profil','لا توجد طلبات متابعة الآن':'Şu an takip isteği yok','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'Özel hesabınız için istekler burada görünür.','قبول':'Kabul et','رفض':'Reddet','تم إرسال الطلب':'İstek gönderildi','إلغاء الطلب':'İsteği iptal et','حساب خاص':'Gizli hesap','حساب عام':'Herkese açık hesap','المتابعة مفتوحة للجميع.':'Herkes sizi takip edebilir.','تحتاج طلبات المتابعة إلى موافقتك.':'Takip isteklerini siz onaylarsınız.'},
    es:{'المنشورات':'Publicaciones','الإشعارات':'Notificaciones','إنشاء منشور':'Crear publicación','طلبات المتابعة':'Solicitudes de seguimiento','الملف الشخصي':'Perfil','لا توجد طلبات متابعة الآن':'No hay solicitudes ahora','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'Las solicitudes aparecerán aquí para tu cuenta privada.','قبول':'Aceptar','رفض':'Rechazar','تم إرسال الطلب':'Solicitado','إلغاء الطلب':'Cancelar solicitud','حساب خاص':'Cuenta privada','حساب عام':'Cuenta pública','المتابعة مفتوحة للجميع.':'Cualquiera puede seguirte.','تحتاج طلبات المتابعة إلى موافقتك.':'Tú apruebas las solicitudes.'},
    id:{'المنشورات':'Postingan','الإشعارات':'Notifikasi','إنشاء منشور':'Buat postingan','طلبات المتابعة':'Permintaan mengikuti','الملف الشخصي':'Profil','لا توجد طلبات متابعة الآن':'Belum ada permintaan mengikuti','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'Permintaan untuk akun privat Anda akan muncul di sini.','قبول':'Terima','رفض':'Tolak','تم إرسال الطلب':'Diminta','إلغاء الطلب':'Batalkan permintaan','حساب خاص':'Akun privat','حساب عام':'Akun publik','المتابعة مفتوحة للجميع.':'Siapa pun dapat mengikuti Anda.','تحتاج طلبات المتابعة إلى موافقتك.':'Anda menyetujui permintaan mengikuti.'},
    ru:{'المنشورات':'Публикации','الإشعارات':'Уведомления','إنشاء منشور':'Создать публикацию','طلبات المتابعة':'Запросы на подписку','الملف الشخصي':'Профиль','لا توجد طلبات متابعة الآن':'Запросов пока нет','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'Здесь появятся запросы для закрытого профиля.','قبول':'Принять','رفض':'Отклонить','تم إرسال الطلب':'Запрошено','إلغاء الطلب':'Отменить запрос','حساب خاص':'Закрытый аккаунт','حساب عام':'Открытый аккаунт','المتابعة مفتوحة للجميع.':'Подписаться может любой.','تحتاج طلبات المتابعة إلى موافقتك.':'Запросы подтверждаете вы.'},
    fa:{'المنشورات':'پست‌ها','الإشعارات':'اعلان‌ها','إنشاء منشور':'ایجاد پست','طلبات المتابعة':'درخواست‌های دنبال‌کردن','الملف الشخصي':'نمایه','لا توجد طلبات متابعة الآن':'درخواستی وجود ندارد','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'درخواست‌های حساب خصوصی اینجا نمایش داده می‌شوند.','قبول':'پذیرش','رفض':'رد','تم إرسال الطلب':'درخواست شد','إلغاء الطلب':'لغو درخواست','حساب خاص':'حساب خصوصی','حساب عام':'حساب عمومی','المتابعة مفتوحة للجميع.':'همه می‌توانند شما را دنبال کنند.','تحتاج طلبات المتابعة إلى موافقتك.':'درخواست‌ها را شما تأیید می‌کنید.'},
    ur:{'المنشورات':'پوسٹس','الإشعارات':'اطلاعات','إنشاء منشور':'پوسٹ بنائیں','طلبات المتابعة':'فالو کی درخواستیں','الملف الشخصي':'پروفائل','لا توجد طلبات متابعة الآن':'ابھی کوئی درخواست نہیں','طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.':'نجی اکاؤنٹ کی درخواستیں یہاں دکھائی دیں گی۔','قبول':'قبول کریں','رفض':'رد کریں','تم إرسال الطلب':'درخواست بھیج دی','إلغاء الطلب':'درخواست منسوخ کریں','حساب خاص':'نجی اکاؤنٹ','حساب عام':'عوامی اکاؤنٹ','المتابعة مفتوحة للجميع.':'ہر کوئی آپ کو فالو کر سکتا ہے۔','تحتاج طلبات المتابعة إلى موافقتك.':'فالو درخواستیں آپ منظور کرتے ہیں۔'}
  };
  for(const [lang,phrases] of Object.entries(followNavCopy))Object.assign(communityCopy[lang]||={},phrases);
  const privacyTitleCopy={tr:'Hesap gizliliği',es:'Privacidad de la cuenta',id:'Privasi akun',ru:'Конфиденциальность аккаунта',fa:'حریم خصوصی حساب',ur:'اکاؤنٹ کی رازداری'};
  for(const [lang,label] of Object.entries(privacyTitleCopy))communityCopy[lang]['خصوصية الحساب']=label;
  const followAcceptedCopy={en:'Follow request accepted',fr:'Demande acceptée',tr:'Takip isteği kabul edildi',es:'Solicitud aceptada',id:'Permintaan diterima',ru:'Запрос принят',fa:'درخواست پذیرفته شد',ur:'فالو کی درخواست قبول ہو گئی'};
  for(const [lang,label] of Object.entries(followAcceptedCopy))communityCopy[lang]['تم قبول طلب المتابعة']=label;
  const profileSaveCopy={
    en:['Saving…','Profile saved'],fr:['Enregistrement…','Profil enregistré'],tr:['Kaydediliyor…','Profil kaydedildi'],
    es:['Guardando…','Perfil guardado'],id:['Menyimpan…','Profil tersimpan'],ru:['Сохранение…','Профиль сохранён'],
    fa:['در حال ذخیره…','نمایه ذخیره شد'],ur:['محفوظ ہو رہا ہے…','پروفائل محفوظ ہو گیا']
  };
  for(const [lang,[saving,saved]] of Object.entries(profileSaveCopy))Object.assign(communityCopy[lang],{'جارٍ الحفظ…':saving,'تم حفظ الملف الشخصي':saved});
  Object.assign(communityCopy.en||={}, {'إجابات الاختيار من متعدد':'Multiple-choice answers','أضف من إجابتين إلى 6 إجابات، ويمكن لكل شخص اختيار إجابة واحدة.':'Add 2–6 answers. Each person can choose one.','إضافة إجابة':'Add answer','اكتب السؤال هنا…':'Write your question…','اختيارات السؤال':'Question choices','صوت':'votes'});
  const pollOptionLabel=index=>communityLanguage()==='en'?`Answer ${index+1}`:`الإجابة ${index+1}`;
  function applyCommunityLocale(scope=root){
    const lang=communityLanguage();
    scope.dir=communityIsRTL(lang)?'rtl':'ltr';
    const skipped='.c-post-body,.c-comment-text,.c-shared-content,.c-author,.c-username,[data-user-content]';
    const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode, parent=node.parentElement;
      if(!parent||parent.closest(skipped)||!node.nodeValue.trim())continue;
      if(!node._communitySource)node._communitySource=node.nodeValue;
      const source=node._communitySource, translated=tx(source.trim());
      node.nodeValue=source.replace(source.trim(),translated);
    }
    scope.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{
      for(const attr of ['placeholder','aria-label','title'])if(el.hasAttribute(attr)){
        const sourceAttr='data-community-source-'+attr;
        if(!el.hasAttribute(sourceAttr))el.setAttribute(sourceAttr,el.getAttribute(attr));
        el.setAttribute(attr,tx(el.getAttribute(sourceAttr)||''));
      }
    });
  }
  const feedCacheKey=(uid,feedMode,feedCategory,owner='')=>`ashraf:community-feed:${uid}:${feedMode}:${feedCategory||'all'}:${owner||''}`;
  const categorySignalsKey=uid=>`ashraf:community-interest:${uid}`;
  function categoryAffinity(uid=me?.uid){
    if(!uid)return{};
    try{
      const saved=JSON.parse(localStorage.getItem(categorySignalsKey(uid))||'null');
      if(!saved||typeof saved.weights!=='object')return{};
      const ageDays=Math.max(0,(Date.now()-(Number(saved.updatedAt)||Date.now()))/86400000);
      const decay=Math.pow(.5,ageDays/30),result={};
      for(const key of Object.keys(categories))result[key]=Math.max(0,Math.min(20,(Number(saved.weights[key])||0)*decay));
      return result;
    }catch(_){return{};}
  }
  function recordCategorySignal(post,delta){
    if(!me?.uid||!categories[post?.category]||!Number.isFinite(delta))return;
    const weights=categoryAffinity(me.uid);
    weights[post.category]=Math.max(0,Math.min(20,(weights[post.category]||0)+delta));
    try{localStorage.setItem(categorySignalsKey(me.uid),JSON.stringify({updatedAt:Date.now(),weights}));}catch(_){}
  }
  const deletedPostsKey=uid=>`ashraf:community-deleted-posts:${uid}`;
  const profileCacheKey=uid=>`ashraf:community-profile:${uid}`;
  const reshareKey=uid=>`ashraf:community-reshared:${uid}`;
  function loadReshares(uid){try{const value=JSON.parse(localStorage.getItem(reshareKey(uid))||'[]');return new Set(Array.isArray(value)?value.filter(x=>typeof x==='string'):[]);}catch(_){return new Set();}}
  let resharedPosts=new Set();
  function offlineProfile(uid){try{const p=JSON.parse(localStorage.getItem(profileCacheKey(uid))||'null');return p?.uid===uid?p:null;}catch(_){return null;}}
  function storeProfile(p){try{const safe={uid:p.uid,name:p.name,username:p.username,bio:p.bio||'',private:p.private===true,followers:Math.max(0,Number(p.followers)||0),following:Math.max(0,Number(p.following)||0),posts:Math.max(0,Number(p.posts)||0),avatar:typeof p.avatar==='string'&&p.avatar.length<30000?p.avatar:''};localStorage.setItem(profileCacheKey(p.uid),JSON.stringify(safe));}catch(_){}}
  function safeCachedPost(p){const safe={...p,avatar:typeof p.avatar==='string'&&p.avatar.length<30000?p.avatar:''};if(p.sharedPost)safe.sharedPost=safeCachedPost(p.sharedPost);return safe;}
  function deletedPostIds(uid){try{const ids=JSON.parse(localStorage.getItem(deletedPostsKey(uid))||'[]');return new Set(Array.isArray(ids)?ids.filter(x=>typeof x==='string'):[]);}catch(_){return new Set();}}
  function markPostDeleted(uid,id){try{const ids=deletedPostIds(uid);ids.add(id);while(ids.size>500)ids.delete(ids.values().next().value);localStorage.setItem(deletedPostsKey(uid),JSON.stringify([...ids]));}catch(_){}}
  function readFeedCache(uid,feedMode=mode,feedCategory=category,owner=profileUid){try{const rows=JSON.parse(localStorage.getItem(feedCacheKey(uid,feedMode,feedCategory,owner))||'[]');const deleted=deletedPostIds(uid);return Array.isArray(rows)?rows.filter(p=>!deleted.has(p.id)):[];}catch(_){return[];}}
  function storeFeedCache(items){try{const deleted=deletedPostIds(me.uid),key=feedCacheKey(me.uid,mode,category,profileUid),merged=new Map(readFeedCache(me.uid,mode,category,profileUid).map(p=>[p.id,p]));for(const p of items)if(!deleted.has(p.id))merged.set(p.id,safeCachedPost(p));const rows=[...merged.values()].filter(p=>!deleted.has(p.id)).sort((a,b)=>Number(b.createdAt)-Number(a.createdAt)).slice(0,48);localStorage.setItem(key,JSON.stringify(rows));}catch(_){}}
  const feedModeCache=new Map(),feedPrefetchBusy=new Set(),feedPrefetchQueued=new Set(),feedRequestBusy=new Set();
  function cachedModeFeed(feedMode){const cached=feedModeCache.get(feedMode);if(cached){if(['recommended','following'].includes(feedMode))cached.posts=cached.posts.filter(p=>p.uid!==me?.uid||p.id===justPublishedPostId);return cached;}let rows=readFeedCache(me.uid,feedMode,'','');if(['recommended','following'].includes(feedMode))rows=rows.filter(p=>p.uid!==me?.uid||p.id===justPublishedPostId);const snapshot={posts:rows.slice(0,12),cursor:rows.length>12?'offline-more':null,at:0};if(rows.length)feedModeCache.set(feedMode,snapshot);return snapshot;}
  function storeModeFeed(feedMode,items,nextCursor){const safe=items.filter(p=>!['recommended','following'].includes(feedMode)||p.uid!==me?.uid||p.id===justPublishedPostId).map(safeCachedPost);feedModeCache.set(feedMode,{posts:safe,cursor:nextCursor,at:Date.now()});try{const key=feedCacheKey(me.uid,feedMode,'',''),merged=new Map(readFeedCache(me.uid,feedMode,'','').filter(p=>!['recommended','following'].includes(feedMode)||p.uid!==me?.uid||p.id===justPublishedPostId).map(p=>[p.id,p]));for(const p of safe)merged.set(p.id,p);localStorage.setItem(key,JSON.stringify([...merged.values()].sort((a,b)=>Number(b.createdAt)-Number(a.createdAt)).slice(0,48)));}catch(_){}}
  function clearCachedReshare(uid,originalId){for(const feedMode of ['recommended','following']){const cached=readFeedCache(uid,feedMode,'','').map(p=>p.id===originalId?{...p,resharedByMe:false,shares:Math.max(0,(Number(p.shares)||0)-1)}:p);try{localStorage.setItem(feedCacheKey(uid,feedMode,'',''),JSON.stringify(cached));}catch(_){}const snapshot=feedModeCache.get(feedMode);if(snapshot)snapshot.posts=snapshot.posts.map(p=>p.id===originalId?{...p,resharedByMe:false,shares:Math.max(0,(Number(p.shares)||0)-1)}:p);}}
  function preloadFeedMode(feedMode){const cached=feedModeCache.get(feedMode);if(!me||!navigator.onLine||feedRequestBusy.has(feedMode)||feedPrefetchBusy.has(feedMode)||feedPrefetchQueued.has(feedMode)||['saved','profile'].includes(feedMode)||(cached&&Date.now()-cached.at<45000))return;feedPrefetchQueued.add(feedMode);const run=async()=>{feedPrefetchQueued.delete(feedMode);if(!me||!navigator.onLine||document.hidden||!overlay.classList.contains('open')||screen!=='feed'||feedRequestBusy.has(feedMode)||feedPrefetchBusy.has(feedMode))return;feedPrefetchBusy.add(feedMode);try{const result=await api('feed',{mode:feedMode,category:'',cursor:null,uid:me.uid,sortPreference:'balanced',categoryAffinity:categoryAffinity(),hiddenCategories:[...hiddenCategories]});if(me&&screen==='feed')storeModeFeed(feedMode,result.posts,result.cursor);}catch(_){}finally{feedPrefetchBusy.delete(feedMode);}};setTimeout(run,0);}
  const actionWords={
    ar:['إعجاب','تعليق','إعادة النشر','حفظ'],en:['Like','Comment','Repost','Save'],
    fa:['پسند','نظر','بازنشر','ذخیره'],fr:['J’aime','Commenter','Republier','Enregistrer'],
    tr:['Beğen','Yorum','Yeniden paylaş','Kaydet'],ur:['پسند','تبصرہ','دوبارہ پوسٹ کریں','محفوظ'],
    id:['Suka','Komentar','Posting ulang','Simpan'],ru:['Нравится','Комментарий','Репост','Сохранить'],
    es:['Me gusta','Comentar','Republicar','Guardar']
  };
  const words=()=>actionWords[communityLanguage()]||actionWords.ar;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    home:'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
    saved:'M6 3h12v18l-6-4-6 4z',
    notifications:'M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
    me:'M20 21v-2a7 7 0 0 0-14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    followRequests:'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M16 11h6',
    like:'M20 8c0 5-8 11-8 11S4 13 4 8a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2z',
    details:'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-4.2A8.5 8.5 0 1 1 21 11.5z',
    share:'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
    audio:'M9 18V5l12-2v13M9 10l12-2M6 18.5a3.5 2.5 0 1 1-7 0 3.5 2.5 0 0 1 7 0zm12-2a3.5 2.5 0 1 1-7 0 3.5 2.5 0 0 1 7 0z',
    reshare:'M7 2 3 6l4 4M21 11V9a3 3 0 0 0-3-3H3M17 22l4-4-4-4M3 13v2a3 3 0 0 0 3 3h15',
    send:'M4 12h15m-6-6 6 6-6 6',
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
    sparkle:'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z',
    forYou:'M12 2.8a9.2 9.2 0 1 0 0 18.4 9.2 9.2 0 0 0 0-18.4zM14.8 9.2l-1.7 4-3.9 1.7 1.7-4 3.9-1.7z',
    users:'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M20 8a3 3 0 0 1-2.3 2.9M22 21v-2a4 4 0 0 0-3-3.9',
    chart:'M4 19V5m0 14h17M8 15v-4m5 4V7m5 8V3',
    eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    eyeOff:'M3 3l18 18M10.6 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a14 14 0 0 1-3.1 3.8M6.2 6.3C3.5 8.1 2 12 2 12s3.5 7 10 7c1.5 0 2.8-.4 4-1M9.9 9.9a3 3 0 0 0 4.2 4.2',
    quiet:'M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13z',
    camera:'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm8 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
    back:'M4 12h15m-6-6 6 6-6 6'
  };
  const navSymbols={home:['icon-home','icon-home-solid'],saved:['icon-bookmark-outline','icon-bookmark'],notifications:['icon-bell','icon-bell-solid'],me:['icon-user','icon-user-solid'],compose:['icon-plus','icon-plus']};
  const icon = (key, filled=false) => {
    const symbols=navSymbols[key];
    if(symbols){const symbol=symbols[filled?1:0];return '<svg class="c-icon c-icon-app" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><use href="#'+symbol+'"></use></svg>';}
    return '<svg class="c-icon'+(key==='reshare'?' c-reshare-icon':'')+'" viewBox="0 0 24 24" width="22" height="22" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(key==='reshare'?'2.1':'1.8')+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[key]||'')+'"/></svg>';
  };
  overlay.querySelectorAll('.community-nav button').forEach((el,i)=>{
    const key=el.dataset.cAction,label=el.textContent.trim();el.dataset.navLabel=label;el.innerHTML=icon(key)+'<span>'+esc(label)+'</span>';el.setAttribute('aria-label',label);el.title=label;
  });
  const composeFab=document.createElement('button');composeFab.type='button';composeFab.className='community-compose-fab';composeFab.dataset.cAction='compose';composeFab.setAttribute('aria-label',tx('إنشاء منشور'));composeFab.title=tx('إنشاء منشور');composeFab.innerHTML=icon('compose');overlay.querySelector('.community-shell')?.append(composeFab);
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
  window.addEventListener('online',()=>{if(me&&offlineMode&&overlay.classList.contains('open')){offlineMode=false;void feed();}});
  const backButton=overlay.querySelector('.community-header [data-c-action="back"]');
  backButton.innerHTML=icon('close');
  overlay.querySelector('.community-header [data-c-action="userSearch"]').innerHTML=icon('search');
  const headerSettings=overlay.querySelector('.community-header [data-c-action="settings"]');
  if(headerSettings){headerSettings.innerHTML=icon('settings');headerSettings.setAttribute('aria-label','الإعدادات');headerSettings.title='الإعدادات';}
  const actionLabels = {like:'إعجاب',details:'التعليقات',share:'إعادة النشر',save:'حفظ',compose:'إنشاء منشور',myActivity:'نشاطي',userSearch:'البحث عن مستخدم',settings:'الإعدادات'};
  const btn = (a, label, id = '', extra = '') => `<button type="button" class="c-chip ${extra}" data-c-action="${a}" data-id="${esc(id)}"${label.includes('<svg') ? ` aria-label="${tx(actionLabels[a]||a)}"` : ''}>${label.includes('<svg')?label:tx(label)}</button>`;
  const menuItem=(a,label,key,id='',danger=false)=>`<button type="button" class="c-menu-item${danger?' danger':''}" data-c-action="${a}" data-id="${esc(id)}"><span class="c-menu-icon">${icon(key)}</span><span>${esc(tx(label))}</span></button>`;
  function openPostSheet(post,kind){
    overlay.querySelector('.c-action-sheet')?.remove();
    const items=kind==='share'
      ? menuItem('shareInternal','إعادة النشر داخل المجتمع','compose',post.id)+menuItem('shareExternal','مشاركة خارج التطبيق','share',post.id)+menuItem('copyPostLink','نسخ الرابط','copy',post.id)
      : menuItem('copyPostLink','نسخ الرابط','copy',post.id)+menuItem('share','مشاركة المنشور','share',post.id)+(post.uid===me.uid?menuItem('editPost','تعديل المنشور','editPost',post.id)+menuItem('deletePost','حذف المنشور','deletePost',post.id,true)+(post.khatma?menuItem('pinKhatma','تثبيت الختمة على ملفي','saved',post.id):''):menuItem('report','إبلاغ عن المنشور','flag',post.id,true)+menuItem('block','حظر صاحب المنشور','block',post.uid,true));
  const dialog=document.createElement('dialog');dialog.className='c-action-sheet';dialog.innerHTML=`<div class="c-sheet-grabber"></div><header><div><h2>${tx(kind==='share'?'مشاركة المنشور':'خيارات المنشور')}</h2><p>${tx(kind==='share'?'اختار طريقة المشاركة':'إدارة المنشور ومشاركته')}</p></div><button type="button" class="c-sheet-close" data-c-action="closeSheet" aria-label="${tx('إغلاق')}">×</button></header><div class="c-action-menu">${items}</div>`;applyCommunityLocale(dialog);
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});overlay.append(dialog);dialog.showModal();
  }
  const postURL=id=>{const url=new URL('https://almushaf-alashraf-b284b.web.app/');url.searchParams.set('communityPost',id);return String(url);};
  async function copyPostLink(id){const url=postURL(id);let copied=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);copied=true;}}catch(_){}if(!copied){const field=document.createElement('textarea');field.value=url;field.style.cssText='position:fixed;inset:-1000px auto auto -1000px;opacity:0';document.body.append(field);field.select();copied=document.execCommand('copy');field.remove();}if(!copied)throw new Error('تعذّر نسخ الرابط');await api('recordShare',{postId:id});notice('تم نسخ رابط المنشور');}
  const date = t => new Date(Number(t) || Date.now()).toLocaleString(({ar:'ar',fa:'fa',en:'en',fr:'fr',tr:'tr',ur:'ur',id:'id',ru:'ru',es:'es'})[communityLanguage()]||'ar', { dateStyle:'medium', timeStyle:'short' });
  const avatar = p => {const uid=p.uid?` data-avatar-uid="${esc(p.uid)}" role="button" tabindex="0" aria-label="${esc(p.name||'الملف الشخصي')}"`:'';return p.avatar ? `<img class="c-avatar" alt="" src="${esc(p.avatar)}"${uid}>` : `<span class="c-avatar"${uid}>${esc((p.name || 'م').slice(0,1))}</span>`;};
  const avatarPicker = p => `<div class="c-avatar-picker">${avatar(p)}<button type="button" class="c-avatar-camera" data-c-action="changeAvatar" aria-label="${tx('تغيير الصورة')}">${icon('camera')}</button></div>`;
  let me = null, isAdmin = false, screen = '', mode = 'recommended', category = '', cursor = null, posts = [], searchPostsCache=[], activePost = null, activeProfile=null, busy = false, generation = 0, imagePath = '', editing = '', reply = '', profileUid = '', sharedPostId = '', sharedKhatma = null, offlineMode=false, justPublishedPostId='';
  const notificationCache=new Map();
  const notificationStorageKey=uid=>`ashraf:community-notifications:${uid}`;
  function readNotificationCache(){try{const rows=JSON.parse(localStorage.getItem(notificationStorageKey(me?.uid))||'[]');return Array.isArray(rows)?rows:[];}catch(_){return[];}}
  function writeNotificationCache(rows){try{localStorage.setItem(notificationStorageKey(me?.uid),JSON.stringify(rows.slice(0,50)));}catch(_){}}
  const connectionsStorageKey=uid=>`ashraf:community-connections:${uid}`;
  function readConnectionsCache(uid){try{const row=JSON.parse(localStorage.getItem(connectionsStorageKey(uid))||'null');return row?.uid===uid?row.value:null;}catch(_){return null;}}
  function writeConnectionsCache(uid,value){try{localStorage.setItem(connectionsStorageKey(uid),JSON.stringify({uid,value}));}catch(_){}}
  let pendingPost = new URL(location.href).searchParams.get('communityPost') || '';
  let pendingCommunityUser = new URL(location.href).searchParams.get('communityProfile') || '';
  let pendingNotification = new URL(location.href).searchParams.get('communityNotification') || '';
  let khatmaLinked = false, feedScroll=0, searchGeneration=0, searchTimer, searchKind='users', detailHistory=false;
  async function authenticate(email, password, register) {
    try { return await window.CommunityFirebase.authenticate(email,password,register); }
    catch (e) {
      const messages = {'auth/email-already-in-use':'البريد مسجل بالفعل. سجّل الدخول بهذا البريد وكلمة المرور بدل إنشاء الحساب مرة أخرى.', 'auth/operation-not-allowed':'تسجيل البريد غير مفعّل حاليًا. جرّب Google أو تواصل مع الدعم.', 'auth/invalid-credential':'البريد أو كلمة المرور غير صحيحة.', 'auth/invalid-email':'صيغة البريد الإلكتروني غير صحيحة.', 'auth/missing-password':'اكتب كلمة المرور.', 'auth/weak-password':'اختر كلمة مرور من 8 أحرف على الأقل.', 'auth/too-many-requests':'تم طلب محاولات كثيرة خلال وقت قصير. انتظر قليلًا ثم أعد المحاولة.', 'auth/network-request-failed':'تعذّر الاتصال بخدمة الحسابات. تحقق من الإنترنت ثم أعد المحاولة.', 'auth/invalid-api-key':'تعذّر إعداد خدمة الحسابات. حدّث التطبيق وحاول مجددًا.', 'auth/unauthorized-domain':'هذا النطاق غير مسموح له بتسجيل الحساب. جرّب من التطبيق أو تواصل مع الدعم.', 'auth/popup-blocked':'تعذّر فتح نافذة Google. اسمح بالنوافذ المنبثقة أو استخدم التطبيق.', 'auth/popup-closed-by-user':'أُغلق تسجيل Google قبل اكتماله.', 'auth/account-exists-with-different-credential':'هذا البريد مرتبط بطريقة دخول أخرى. استخدم طريقة الدخول التي أنشأت بها الحساب أول مرة.'};
      throw new Error(messages[e.code] || 'تعذّر إكمال الطلب. تحقق من البيانات والاتصال ثم أعد المحاولة.');
    }
  }
  function loginForm() {
    authForm(false);
  }
  function authForm(register) {
    show(`<section class="c-auth"><div class="c-brand-mark">✳</div><h2>${register?'إنشاء حساب':'تسجيل الدخول'}</h2><p>${register?'انضم إلى مجتمع الأشرف وشارك القراءة والختمات.':'مرحبًا بعودتك إلى مجتمع الأشرف.'}</p>
      <form id="c-login-form"><input type="hidden" name="register" value="${register?'yes':'no'}"><label>البريد الإلكتروني</label><input name="email" type="email" required autocomplete="email"><label>كلمة المرور</label><div class="c-password-field"><input id="c-login-password" name="password" type="password" ${register?'minlength="8"':''} required autocomplete="${register?'new-password':'current-password'}"><button type="button" data-c-action="togglePassword" data-id="c-login-password" aria-label="إظهار كلمة المرور">${icon('eye')}</button></div><button class="c-primary" type="submit">${register?'إنشاء الحساب':'تسجيل الدخول'}</button></form>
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
  let communityPageBackdrop=null,lastMainFeedMode='recommended';
  function show(html, page) {
    root.classList.remove('is-community-dismissing');
    if(screen==='feed' && page!=='feed') feedScroll=root.scrollTop;
    const pageChanged=screen!==page;
    const feedSubpage=page==='feed'&&mode==='profile';
    if(!communityPageBackdrop&&screen==='feed'&&page!=='feed'&&!['login','signup','loading','error'].includes(page)){
      communityPageBackdrop={html:root.innerHTML,scrollTop:root.scrollTop,mode:root.querySelector('.c-feed-tab.active')?.dataset.id||lastMainFeedMode};
    }else if(!communityPageBackdrop&&feedSubpage&&root.querySelector('.c-feed-panel')){
      communityPageBackdrop={html:root.innerHTML,scrollTop:root.scrollTop,mode:lastMainFeedMode};
    }
    if(page==='feed'&&!feedSubpage)communityPageBackdrop=null;
    root.classList.remove('c-page-enter');
    screen = page;
    root.innerHTML=communityPageBackdrop?`<div class="c-screen-foreground">${html}</div><div class="c-screen-underlay" aria-hidden="true" inert>${communityPageBackdrop.html}</div>`:html;
    root.scrollTop = 0;applyCommunityLocale(overlay);
    const shell=overlay.querySelector('.community-shell');
    shell?.classList.remove('nav-hidden');
    shell?.classList.toggle('community-feed-active',page==='feed'&&mode!=='profile');
    lastContentScroll=0;
    if(pageChanged){
      requestAnimationFrame(()=>{
        const enterEl = root.querySelector('.c-screen-foreground') || root;
        enterEl.classList.add('c-page-enter');
        if (page === 'settings') enterEl.classList.add('c-settings-page-enter');
      });
    }
    overlay.querySelectorAll('.community-nav button').forEach(el=>{
      const key=el.dataset.cAction;
      const active=key==='home'?page==='feed'&&mode!=='profile':key==='notifications'?page==='notifications':key==='followRequests'?page==='followRequests':key==='settings'?page==='settings':key==='me'&&page==='profile'&&profileUid===me?.uid;
      if(key==='followRequests')el.hidden=!me?.private;
      el.classList.toggle('active',active);
      const navIcon=el.querySelector('.c-icon');if(navIcon)navIcon.outerHTML=icon(key,active);
      if(active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
    });
    const atHome=page==='feed' && mode!=='profile';
    const exit=atHome||['login','signup','loading','error'].includes(page);
    backButton.innerHTML=icon(exit?'close':'back');
    backButton.setAttribute('aria-label',tx(exit?'إغلاق المجتمع':'رجوع'));
  }
  function restoreCommunityFeed(){
    if(!communityPageBackdrop)return false;
    const saved=communityPageBackdrop,scrollTop=saved.scrollTop||0;
    mode=saved.mode||'recommended';profileUid='';
    show(saved.html,'feed');
    root.scrollTop=scrollTop;lastContentScroll=scrollTop;
    return true;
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
    show(`<div class="c-settings-page"><h3 class="c-group-title c-settings-section-title">الحساب</h3><section class="c-setting-group">${row('editProfile','الملف الشخصي','الاسم واسم المستخدم والنبذة','me')}${row('googleSignIn',googleLinked?'Google مرتبط بالحساب':'ربط Google بالحساب',googleLinked?'يمكنك تسجيل الدخول باستخدام Google':'دخول أسرع بدون انتظار رسالة تحقق','me')}${row('linkKhatma',khatmaLinked?'حساب الختمات مرتبط':'ربط حساب الختمات',khatmaLinked?'عرض تفاصيل الربط':'مشاركة ختماتك مع المجتمع','share')}${row('shareKhatma','مشاركة ختمة','اختر ختمة عامة للنشر','saved')}</section>
      <h3 class="c-group-title">اللغة</h3><section class="c-setting-group c-community-language"><label for="c-community-language">لغة المجتمع</label><small>اتبع لغة التطبيق أو اختر لغة مستقلة لهذا القسم.</small><select id="c-community-language"><option value="app" ${localStorage.getItem(communityLangKey)?'':'selected'}>لغة التطبيق تلقائيًا</option>${Object.entries(languageNames).map(([code,name])=>`<option value="${code}" ${localStorage.getItem(communityLangKey)===code?'selected':''}>${name}</option>`).join('')}</select></section>
      <h3 class="c-group-title">الخصوصية والإدارة</h3><section class="c-setting-group">${row('regionSettings','أولوية الموقع','تحكم في استخدام موقع تقريبي لترتيب المنشورات','settings')}${row('followers','متابعوك ومتابَعوهم','قوائم حسابك الخاصة','me')}${row('blocked','الحسابات المحظورة','إدارة الحسابات التي حظرتها','saved')}${isAdmin?row('admin','لوحة الإدارة','مراجعة البلاغات','settings'):''}${row('logout','تسجيل الخروج','إنهاء جلسة المجتمع على هذا الجهاز','back')}</section>
      <h3 class="c-group-title">تفضيلات الخلاصة</h3><section class="c-feed-preferences"><header><span class="c-feed-pref-icon">${icon('settings')}</span><span><strong>خصّص ما يظهر لك</strong><small>اخفِ التصنيفات التي لا تناسب اهتمامك.</small></span><span class="c-local-badge">على هذا الجهاز</span></header><div class="c-hidden-cats">${Object.entries(categories).map(([k,v])=>`<label><span>${esc(v)}</span><input type="checkbox" data-hidden-category="${k}" ${hiddenCategories.has(k)?'checked':''}><i aria-hidden="true"></i></label>`).join('')}</div><footer><span class="c-pref-live-dot"></span><span>تُطبّق التغييرات مباشرة على خلاصتك</span></footer></section></div>`, 'settings');
  }
  function searchPage() {
    show(`<section class="c-search-page"><h2>${tx('اكتشف المجتمع')}</h2><p>${tx('ابحث عن حساب باسم المستخدم أو عن منشور بكلمة من محتواه.')}</p><label class="c-search-field">${icon('search')}<input id="c-user-query" type="search" placeholder="${tx('ابحث باسم المستخدم')}" autocomplete="off" autocapitalize="none" spellcheck="false" dir="auto"></label><div class="c-search-tabs" role="tablist"><button type="button" data-c-action="searchKind" data-id="users" class="${searchKind==='users'?'active':''}" role="tab" aria-selected="${searchKind==='users'}">${tx('الأشخاص')}</button><button type="button" data-c-action="searchKind" data-id="posts" class="${searchKind==='posts'?'active':''}" role="tab" aria-selected="${searchKind==='posts'}">${tx('المنشورات')}</button></div><div id="c-user-results" class="c-search-results"><p class="c-muted">${tx('اكتب اسم المستخدم للبحث.')}</p></div></section>`,'userSearch');
    const input=root.querySelector('#c-user-query');input.placeholder=tx(searchKind==='users'?'ابحث باسم المستخدم':'ابحث في نص المنشورات');input.focus();
  }
  async function searchUsers(term,gen) {
    const target=root.querySelector('#c-user-results'); if(!target) return;
    if(searchKind==='users'&&!/^[a-z0-9_]{1,24}$/i.test(term.replace(/^@/,''))) { target.innerHTML='<p class="c-muted">اكتب اسم مستخدم صالحًا للبحث.</p>'; return; }
    if(searchKind==='posts'&&term.trim().length<2){target.innerHTML=`<p class="c-muted">${tx('اكتب كلمتين على الأقل للبحث في المنشورات.')}</p>`;return;}
    target.innerHTML='<div class="c-inline-loader" role="status" aria-label="جارٍ البحث"></div>';
    try {
      if(searchKind==='users'){
        const users=await api('searchUsers',{term}); if(gen!==searchGeneration || !target.isConnected) return;
        target.innerHTML=users.map(p=>`<button class="c-user-result" data-c-action="profile" data-id="${esc(p.uid)}">${avatar(p)}<span><strong>${esc(p.name)}</strong><small dir="ltr">@${esc(p.username)}</small></span></button>`).join('')||'<p class="c-muted">لم نجد حسابات مطابقة.</p>';
      }else{
        const found=await api('searchPosts',{term});if(gen!==searchGeneration||!target.isConnected)return;
        searchPostsCache=found;target.innerHTML=found.map(card).join('')||`<p class="c-muted">${tx('لم نجد منشورات مطابقة ضمن آخر المنشورات.')}</p>`;
      }
      applyCommunityLocale(target);
    } catch(e) { if(gen===searchGeneration && target.isConnected) target.textContent=e.message; }
  }
  window.CommunityBack=(fromPop=false)=>{
    if(!overlay.classList.contains('open')) return false;
    const actionSheet=overlay.querySelector('.c-action-sheet[open]');if(actionSheet){actionSheet.close();return true;}
    if(screen==='details' && detailHistory) {
      if(!fromPop && history.state?.communityDetails) { history.back(); return true; }
      detailHistory=false;if(restoreCommunityFeed())return true;renderFeed(); root.scrollTop=feedScroll; return true;
    }
    if(screen==='profileForm'){profile(activeProfile?.uid||me.uid);return true;}
    if(screen!=='feed' && !['login','signup','loading','error','profileForm'].includes(screen) && me) {
      searchGeneration++;if(restoreCommunityFeed())return true;renderFeed(); root.scrollTop=feedScroll; return true;
    }
    if(screen==='feed' && mode==='profile') { if(restoreCommunityFeed())return true;mode='recommended'; profileUid=''; feed(); return true; }
    return false;
  };
  function sharedPreview(p, depth=0, ownerId='') {
    if (!p) return '';
    if (p.unavailable) return '<div class="c-shared-preview c-muted">المنشور الأصلي غير متاح</div>';
    const expanded=ownerId&&expandedSharedPosts.has(ownerId);
    return `<div class="c-shared-preview"><span class="c-share-label">منشور تمت مشاركته</span><button type="button" class="c-shared-author" data-c-action="sharedPost" data-id="${esc(p.id)}" aria-label="فتح المنشور الأصلي">${avatar(p)}<span><strong>${esc(p.name || 'عضو المجتمع')}</strong><small>${date(p.createdAt)}</small></span></button><div class="c-shared-copy${expanded?' is-expanded':''}"><span class="c-shared-content${expanded?'':' is-collapsed'}">${esc(p.content)}</span>${ownerId?btn('toggleSharedPost',expanded?'عرض أقل':'عرض المزيد',ownerId,'c-read-more c-shared-read-more'):''}</div>${p.khatma?`<span class="c-shared-khatma">ختمة جماعية · ${esc(p.khatma.title)}</span>`:''}${p.sharedPost && depth<2 ? `<span class="c-shared-nested">${sharedPreviewText(p.sharedPost,depth+1)}</span>`:''}</div>`;
  }
  function sharedPreviewText(p, depth) {
    if (!p || p.unavailable) return '<span>المنشور الأصلي غير متاح</span>';
    return `<span><strong>${esc(p.name || 'عضو المجتمع')}</strong><span class="c-shared-content">${esc(p.content)}</span></span>${p.sharedPost && depth<2 ? sharedPreviewText(p.sharedPost,depth+1) : ''}`;
  }
  function pollMarkup(p){
    const poll=p.poll;if(!poll||!Array.isArray(poll.options)||poll.options.length<2)return '';
    const counts=poll.options.map((_,index)=>Math.max(0,Number(poll.counts?.[index])||0)),total=counts.reduce((sum,count)=>sum+count,0),selected=Number.isInteger(p.pollVote)?p.pollVote:null;
    return `<section class="c-poll-card" data-poll-post="${esc(p.id)}" aria-label="${tx('اختيارات السؤال')}">${poll.options.map((option,index)=>{const percent=total?Math.round(counts[index]*100/total):0;return `<button type="button" class="c-poll-choice${selected===index?' selected':''}" data-c-action="pollVote" data-id="${esc(p.id)}" data-option="${index}" aria-pressed="${selected===index}" ${offlineMode?'disabled aria-disabled="true"':''}><span class="c-poll-choice-copy"><i aria-hidden="true">${selected===index?'✓':''}</i><span>${esc(option)}</span></span>${selected!==null?`<span class="c-poll-result-track"><i style="width:${percent}%"></i></span><b class="c-poll-percent">${percent}%</b>`:''}</button>`;}).join('')}<small class="c-poll-total">${new Intl.NumberFormat(communityLanguage(),{useGrouping:false}).format(total)} ${tx('صوت')}</small></section>`;
  }
  async function votePoll(postId,option,button){
    const post=posts.find(item=>item.id===postId)||searchPostsCache.find(item=>item.id===postId)||profilePostRows.find(item=>item.id===postId)||activePost;
    if(!post?.poll||!Number.isInteger(option)||option<0||option>=post.poll.options.length||offlineMode)return;
    const oldVote=Number.isInteger(post.pollVote)?post.pollVote:null;if(oldVote===option)return;
    const group=button.closest('[data-poll-post]');if(!group)return;
    group.querySelectorAll('button').forEach(item=>item.disabled=true);
    const counts=post.poll.options.map((_,index)=>Math.max(0,Number(post.poll.counts?.[index])||0));
    if(oldVote!==null)counts[oldVote]=Math.max(0,counts[oldVote]-1);else post.poll.total=(Number(post.poll.total)||0)+1;
    counts[option]+=1;post.poll={...post.poll,counts};post.pollVote=option;
    group.innerHTML=pollMarkup(post).replace(/^<section[^>]*>|<\/section>$/g,'');
    try{const result=await api('pollVote',{id:postId,option});if(result?.poll){post.poll=result.poll;post.pollVote=result.pollVote;}group.innerHTML=pollMarkup(post).replace(/^<section[^>]*>|<\/section>$/g,'');}
    catch(err){post.poll.counts=counts.map((count,index)=>Math.max(0,count+(index===option?-1:0)+(index===oldVote?1:0)));if(oldVote===null)post.poll.total=Math.max(0,(Number(post.poll.total)||1)-1);post.pollVote=oldVote;group.innerHTML=pollMarkup(post).replace(/^<section[^>]*>|<\/section>$/g,'');error(err);}
  }
  function card(p) {
    const labels=words();
    const number=value=>new Intl.NumberFormat(communityLanguage(),{useGrouping:false}).format(Math.max(0,Number(value)||0));
    const action=(a,key,index,selected,count)=>{const amount=count==null?0:number(count);return `<button type="button" class="c-reaction ${selected?'selected':''}" data-c-action="${a}" data-id="${esc(p.id)}" aria-label="${esc(labels[index])}: ${amount}" ${offlineMode?'disabled aria-disabled="true"':''} ${['like','save'].includes(a)?`aria-pressed="${!!selected}"`:''}>${icon(key,!!selected&&a==='like')}<span class="c-reaction-count">${amount}</span></button>`;};
    const full=String(p.content||''), expanded=expandedPosts.has(p.id),follow=p.uid!==me?.uid?`<button type="button" class="c-follow-inline${p.isFollowing?' following':''}${p.followRequestedByMe?' requested':''}" data-c-action="follow" data-id="${esc(p.uid)}" aria-pressed="${!!(p.isFollowing||p.followRequestedByMe)}">${tx(p.isFollowing?'متابع':p.followRequestedByMe?'تم إرسال الطلب':'متابعة')}</button>`:'';
    return `<article class="c-post" id="community-post-${esc(p.id)}"><div class="c-row">${avatar(p)}<div class="c-author"><button class="c-link" data-c-action="profile" data-id="${esc(p.uid)}">${esc(p.name)}</button>${follow}<span class="c-muted">${date(p.createdAt)}</span></div><button class="c-more" data-c-action="more" data-id="${esc(p.id)}" aria-label="المزيد" ${offlineMode?'disabled':''}>${icon('more')}</button></div><div class="c-post-body">
      ${p.content ? `<div class="c-post-copy${expanded?' is-expanded':''}"><p class="c-post-text${expanded?'':' is-collapsed'}" style="white-space:pre-wrap">${esc(full)}</p>${btn('togglePost',expanded?'عرض أقل':'عرض المزيد',p.id,'c-read-more')}</div>` : ''}
      ${Array.isArray(p.tags)&&p.tags.length?`<div class="c-post-tags">${p.tags.map(t=>`<span>#${esc(t)}</span>`).join('')}</div>`:''}
      ${p.khatma ? `<div class="c-khatma-card"><small>ختمة جماعية</small><strong>${esc(p.khatma.title)}</strong>${btn('joinKhatma','عرض والانضمام',p.khatma.code)}</div>` : ''}
      ${pollMarkup(p)}
      ${p.sharedPost ? sharedPreview(p.sharedPost,0,p.id) : ''}
      ${p.reference ? `<p class="c-muted">المصدر المذكور: ${esc(p.reference)}</p>` : ''}
      <div class="c-actions c-reactions">${action('like','like',0,p.liked,p.likes||0)}${action('details','details',1,false,p.comments||0)}${action('reshare','reshare',2,p.resharedByMe===undefined?offlineMode&&resharedPosts.has(p.id):!!p.resharedByMe,p.shares||0)}</div></div></article>`;
  }
  let nextFeedMotion='',useSwipeTransition=false;
  function renderFeed() {
    if(modes[mode])lastMainFeedMode=mode;
    const keepScroll=screen==='feed'?root.scrollTop:null,keepNavHidden=screen==='feed'&&overlay.querySelector('.community-shell')?.classList.contains('nav-hidden');
    const feedLabels={ar:{recommended:'لك',following:'أتابعهم'},en:{recommended:'For you',following:'Following'},fa:{recommended:'برای شما',following:'دنبال‌شده‌ها'},fr:{recommended:'Pour vous',following:'Abonnements'},tr:{recommended:'Sana özel',following:'Takip ettiklerim'},ur:{recommended:'آپ کے لیے',following:'فالو کر رہے ہیں'},id:{recommended:'Untuk Anda',following:'Mengikuti'},ru:{recommended:'Для вас',following:'Подписки'},es:{recommended:'Para ti',following:'Siguiendo'}}[communityLanguage()]||modes;
    const tabs = mode==='profile' ? '' : `<nav class="c-feed-switcher" dir="${communityIsRTL()?'rtl':'ltr'}" aria-label="خلاصات المجتمع" role="tablist">${Object.keys(modes).map(k=>`<button type="button" class="c-feed-tab${k===mode?' active':''}" data-c-action="mode" data-id="${k}" role="tab" aria-label="${esc(feedLabels[k])}" title="${esc(feedLabels[k])}" aria-selected="${k===mode}">${icon(k==='recommended'?'forYou':'users')}<span class="c-feed-tab-label">${esc(feedLabels[k])}</span></button>`).join('')}</nav>`;
    const motion=nextFeedMotion;nextFeedMotion='';
    show(`<div class="c-feed-panel${motion?` c-feed-panel-enter ${motion}`:''}">${offlineMode?'<aside class="c-offline-banner"><span>◌</span> أنت غير متصل. هذه منشورات محفوظة من زيارتك السابقة.</aside>':`<section class="c-compose-row">${me?avatar(me):''}<div class="c-compose-text">${btn('compose','شارك ما تود قوله…','', 'c-compose-link')}</div>${btn('compose',icon('compose'),'','c-compose-add')}</section>`}
      ${tabs}
      ${me&&!offlineMode&&!khatmaLinked?`<aside class="c-link-prompt"><span>شارك ختماتك العامة بعد ربط حسابك</span>${btn('linkKhatma','ربط الحساب')}</aside>`:''}
      <div class="c-feed-list">${posts.length ? posts.map(card).join('') : feedRequestBusy.has(mode)?'':'<div class="c-empty"><strong>لا توجد منشورات هنا بعد</strong><p>يمكنك بدء الحوار بمنشور جديد.</p></div>'}</div>${cursor ? btn('moreFeed','تحميل المزيد') : ''}</div>`, 'feed');
    if(keepScroll!==null){root.scrollTop=keepScroll;if(keepNavHidden)overlay.querySelector('.community-shell')?.classList.add('nav-hidden');lastContentScroll=keepScroll;}
    if(motion)requestAnimationFrame(()=>root.querySelector('.c-feed-panel-enter')?.classList.add('settled'));
    requestAnimationFrame(()=>{
      root.querySelectorAll('.c-post').forEach(post=>{
        const text=post.querySelector('.c-post-text'), button=post.querySelector('.c-read-more');
        if(!text||!button)return;
        const expanded=expandedPosts.has(button.dataset.id);
        text.classList.remove('is-collapsed');
        const fullHeight=text.getBoundingClientRect().height;
        text.classList.add('is-collapsed');
        const collapsedHeight=text.getBoundingClientRect().height;
        const needsMore=fullHeight>collapsedHeight+1;
        text.classList.toggle('is-collapsed',!expanded);
        button.hidden=!needsMore;
        button.textContent=tx(expanded?'عرض أقل':'عرض المزيد');
      });
      root.querySelectorAll('.c-shared-copy').forEach(copy=>{
        const text=copy.querySelector('.c-shared-content'),button=copy.querySelector('.c-shared-read-more');
        if(!text||!button)return;
        const expanded=expandedSharedPosts.has(button.dataset.id);
        text.classList.remove('is-collapsed');const fullHeight=text.getBoundingClientRect().height;text.classList.add('is-collapsed');
        const needsMore=fullHeight>text.getBoundingClientRect().height+1;
        text.classList.toggle('is-collapsed',!expanded);copy.classList.toggle('is-expanded',expanded);button.hidden=!needsMore;button.textContent=tx(expanded?'عرض أقل':'عرض المزيد');
      });
    });
  }
  async function feed(reset = true, quiet = false) {
    const g = ++generation;
    if(offlineMode&&!navigator.onLine){let cached=readFeedCache(me.uid);if(['recommended','following'].includes(mode)&&!profileUid)cached=cached.filter(p=>p.uid!==me.uid||p.id===justPublishedPostId);if(reset){posts=cached.slice(0,12);}else{const seen=new Set(posts.map(p=>p.id));posts.push(...cached.filter(p=>!seen.has(p.id)).slice(0,12));}const seen=new Set(posts.map(p=>p.id));cursor=cached.some(p=>!seen.has(p.id))?'offline-more':null;renderFeed();return;}
    const requestMode=mode;feedRequestBusy.add(requestMode);
    let refreshIndicator=null;
    if (reset && !quiet) { const warm=mode==='recommended'&&!profileUid?cachedModeFeed('recommended'):null;offlineMode=false;cursor=null;if(warm?.posts.length){posts=warm.posts.slice();cursor=warm.cursor;renderFeed();}else{posts=[];renderFeed();root.insertAdjacentHTML('beforeend',`<div class="c-feed-status" role="status"><span class="c-feed-spinner" aria-hidden="true"></span><span>${tx('جارٍ تحميل المنشورات…')}</span></div>`);} }
    else if(reset&&quiet){offlineMode=false;cursor=null;}
    try {
      const result = await api('feed',{ mode, category, cursor, uid:profileUid || me.uid, sortPreference:'balanced', categoryAffinity:categoryAffinity(), hiddenCategories:[...hiddenCategories] });
      if (g !== generation) return;
      offlineMode=false;let incoming=result.posts||[];
      if(reset&&['recommended','following'].includes(mode)&&!profileUid){const own=posts.filter(p=>p.uid===me.uid&&p.id===justPublishedPostId),fromServer=incoming.find(p=>p.id===justPublishedPostId);if(fromServer)own.splice(0,own.length,fromServer);incoming=[...own,...incoming.filter(p=>p.uid!==me.uid)];if(own.length)justPublishedPostId='';}
      if(reset)posts=incoming;else posts.push(...incoming); cursor = result.cursor;storeFeedCache(posts);if(['recommended','following'].includes(mode))storeModeFeed(mode,posts,cursor);renderFeed();
    } catch (e) { if (g === generation) { const cached=readFeedCache(me.uid);if(cached.length&&(!navigator.onLine||/تعذّر الاتصال|offline|unavailable/i.test(e.message))){offlineMode=true;if(reset&&!quiet)posts=cached.slice(0,12);else if(!reset){const seen=new Set(posts.map(p=>p.id));posts.push(...cached.filter(p=>!seen.has(p.id)).slice(0,12));}const seen=new Set(posts.map(p=>p.id));cursor=cached.some(p=>!seen.has(p.id))?'offline-more':null;renderFeed();return;}if(reset&&!quiet)renderFeed();if(quiet)notice('تعذّر تحديث هذا الفلتر، ما زالت المنشورات السابقة ظاهرة.');else root.insertAdjacentHTML('beforeend',`<div class="c-state"><p>${esc(e.message)}</p>${btn('retryFeed','إعادة تحميل المنشورات','','c-primary')}</div>`); } }
    finally {refreshIndicator?.remove();feedRequestBusy.delete(requestMode);if(g===generation&&screen==='feed'&&mode===requestMode&&!posts.length)renderFeed();}
  }
  let manualRefreshBusy=false;
  async function pullToRefreshFeed(){
    if(manualRefreshBusy||!me||!navigator.onLine||screen!=='feed'||mode==='profile')return;
    manualRefreshBusy=true;
    const indicator=document.createElement('div');indicator.className='c-refresh-indicator';indicator.setAttribute('role','status');indicator.setAttribute('aria-label',tx('جارٍ تحديث المنشورات'));indicator.innerHTML='<span></span>';root.prepend(indicator);
    try{
      const knownIds=posts.map(p=>p.id),since=posts.length?Math.max(...posts.map(p=>Number(p.createdAt)||0)):0;
      const fresh=await api('newPosts',{since,knownIds,mode,category,hiddenCategories:[...hiddenCategories]});
      if(fresh.length&&screen==='feed'){
        const seen=new Set(posts.map(p=>p.id));posts=[...fresh.filter(p=>!seen.has(p.id)&&(p.uid!==me.uid||p.id===justPublishedPostId)),...posts];storeFeedCache(posts);renderFeed();root.scrollTop=0;
      }
    }catch(_){}finally{indicator.remove();manualRefreshBusy=false;}
  }
  function profileForm(p = {}) {
    show(`<section class="c-profile-edit"><h2>تعديل الملف الشخصي</h2><p class="c-muted">حدّث صورتك ومعلومات حسابك.</p>${p.uid?avatarPicker(p):''}<form id="c-profile-form" data-existing="${p.uid?'true':'false'}" data-current-private="${p.private===true}"><label>الاسم</label><input name="name" maxlength="60" required value="${esc(p.name)}"><label>اسم المستخدم</label><input name="username" dir="ltr" pattern="[a-zA-Z0-9_]{3,24}" required value="${esc(p.username)}"><label>نبذة قصيرة</label><input name="bio" maxlength="200" value="${esc(p.bio)}"><fieldset class="c-profile-privacy"><legend>${tx('خصوصية الحساب')}</legend><label class="c-privacy-choice"><input type="radio" name="privacy" value="public" ${p.private===true?'':'checked'}><span><strong>${tx('حساب عام')}</strong><small>${tx('المتابعة مفتوحة للجميع.')}</small></span></label><label class="c-privacy-choice"><input type="radio" name="privacy" value="private" ${p.private===true?'checked':''}><span><strong>${tx('حساب خاص')}</strong><small>${tx('تحتاج طلبات المتابعة إلى موافقتك.')}</small></span></label></fieldset><button class="c-primary">حفظ الملف</button></form></section>`, 'profileForm');
  }
  async function open() {
    window.AppBridge.openOverlay('#community-overlay');
    try {
      await window.CommunityFirebase.ready();
      if (!window.CommunityFirebase.signedIn()) { loginForm(); return; }
      if(window.CommunityFirebase.isEmailVerified && !window.CommunityFirebase.isEmailVerified()){verificationPage();return;}
      const cachedUid=window.CommunityFirebase.currentUid?.()||'',cached=offlineProfile(cachedUid),cachedPosts=readFeedCache(cachedUid,'recommended','','').filter(p=>p.uid!==cachedUid||p.id===justPublishedPostId);
      const hasCachedFeed=!!(cached&&cachedPosts.length);
      if(hasCachedFeed){me=cached;resharedPosts=loadReshares(me.uid);isAdmin=false;mode='recommended';category='';profileUid='';offlineMode=!navigator.onLine;posts=cachedPosts.slice(0,12);cursor=cachedPosts.length>12?'offline-more':null;khatmaLinked=true;renderFeed();if(!navigator.onLine){loadCommunityPrefs();return;}}
      try { const r = await api('me'); me = r.profile; resharedPosts=loadReshares(me.uid); isAdmin = r.admin; storeProfile(me); offlineMode=false; }
      catch(e) {
        if (/أنشئ ملف المجتمع/.test(e.message)) { profileForm(); return; }
        if(hasCachedFeed&&(!navigator.onLine||/تعذّر الاتصال|offline|unavailable/i.test(e.message))){me=cached;isAdmin=false;khatmaLinked=true;loadCommunityPrefs();mode='recommended';category='';profileUid='';offlineMode=true;posts=cachedPosts.slice(0,12);cursor=cachedPosts.length>12?'offline-more':null;renderFeed();return;}
        throw e;
      }
      khatmaLinked=true;
      refreshUnread();
      void api('notifications').then(rows=>writeNotificationCache(rows)).catch(()=>{});
      const sessionUid=me.uid;
      api('khatmaLink').then(link=>{
        if(me?.uid!==sessionUid) return;
        khatmaLinked=!!link;
        if(!link && screen==='feed' && !root.querySelector('.c-link-prompt')) {
          root.querySelector('.c-feed-list')?.insertAdjacentHTML('beforebegin',`<aside class="c-link-prompt"><span>شارك ختماتك العامة بعد ربط حسابك</span>${btn('linkKhatma','ربط الحساب')}</aside>`);
        }
      }).catch(()=>{});
      if(pendingNotification&&/^[A-Za-z0-9_-]{1,128}$/.test(pendingNotification)){
        const notificationId=pendingNotification;pendingNotification='';
        const notification=notificationCache.get(notificationId)||await api('notificationGet',{id:notificationId});
        notificationCache.set(notificationId,notification);return openNotification(notification);
      }
      if (pendingPost && /^[A-Za-z0-9_-]{1,128}$/.test(pendingPost)) {
        const id = pendingPost;
        activePost = await api('postGet',{id});
        pendingPost = '';
        const url = new URL(location.href);
        if (url.searchParams.has('communityPost')) { url.searchParams.delete('communityPost'); history.replaceState(history.state,'',url); }
        return details(id);
      }
      if (pendingCommunityUser && /^[A-Za-z0-9_-]{1,128}$/.test(pendingCommunityUser)) {
        const uid=pendingCommunityUser;pendingCommunityUser='';
        const url=new URL(location.href);url.searchParams.delete('communityProfile');history.replaceState(history.state,'',url);
        return profile(uid);
      }
      loadCommunityPrefs(); mode = 'recommended'; category = ''; profileUid='';offlineMode=false;await feed(true,hasCachedFeed);void preloadFeedMode('following');
    } catch(e) { show(`<div class="c-state"><div class="c-state-icon">↻</div><h2>تعذّر فتح المجتمع</h2><p class="c-muted">${esc(e.message)}</p>${btn('retry','إعادة المحاولة','','c-primary')}${btn('recoverSession','إعادة تسجيل الدخول')}</div>`, 'error'); }
  }
  function compose(p = null) {
    editing = p?.id || '';
    imagePath = '';
    const shared=p?.sharedPost || (sharedPostId && activePost?.id===sharedPostId ? activePost : null);
    if(shared){
      overlay.querySelector('.c-share-compose-sheet')?.remove();
      const dialog=document.createElement('dialog');
      dialog.className='c-action-sheet c-share-compose-sheet';
      dialog.innerHTML=`<div class="c-sheet-grabber"></div><header><div><h2>${tx('إعادة النشر داخل المجتمع')}</h2><p>${tx('أضف تعليقًا على المشاركة…')}</p></div><button type="button" class="c-sheet-close" data-c-action="cancelCompose" aria-label="${tx('إلغاء')}">×</button></header><form id="c-post-form" class="c-share-compose-form"><textarea name="content" maxlength="5000" rows="2" placeholder="${tx('أضف تعليقًا على المشاركة…')}">${esc(p?.content||'')}</textarea>${sharedPreview(shared)}<div class="c-share-compose-actions"><button type="button" class="c-chip" data-c-action="cancelCompose">${tx('إلغاء')}</button><button class="c-primary" type="submit">${tx('نشر')}</button></div></form>`;
      applyCommunityLocale(dialog);overlay.append(dialog);dialog.showModal();dialog.querySelector('textarea')?.focus({preventScroll:true});return;
    }
    let draft={}; if(!p&&!shared&&!sharedKhatma){try{draft=JSON.parse(localStorage.getItem(draftKey(me.uid))||'{}')||{};}catch(_){draft={};}}
    const val=p?.content??draft.content??'', cat=p?.category??draft.category??'advice', ref=p?.reference??draft.reference??'', tags=p?.tags??draft.tags??[],pollOptions=p?.poll?.options??draft.pollOptions??['',''];
    const pollFields=(options)=>options.map((option,index)=>`<label class="c-poll-edit-option"><span>${index+1}</span><input name="pollOption" maxlength="100" value="${esc(option)}" placeholder="${pollOptionLabel(index)}">${options.length>2?`<button type="button" data-c-action="removePollOption" data-id="${index}" aria-label="حذف الإجابة">×</button>`:''}</label>`).join('');
    show(`<h2>${p?'تعديل المنشور':'إنشاء المنشور'}</h2>${!p&&!sharedKhatma&&draft.content?`<aside class="c-draft-banner"><span>وجدت مسودة محفوظة على هذا الجهاز</span>${btn('clearDraft','حذف المسودة')}</aside>`:''}<form id="c-post-form"><textarea name="content" maxlength="5000" placeholder="${cat==='qa'?tx('اكتب السؤال هنا…'):'شارك فائدة أو تذكيرًا… استخدم @اسم_المستخدم للإشارة إلى شخص'}">${esc(val)}</textarea><div class="c-draft-status" aria-live="polite">المسودة تحفظ تلقائيًا على هذا الجهاز</div>${sharedKhatma?`<div class="c-khatma-card"><small>ختمة جماعية</small><strong>${esc(sharedKhatma.title)}</strong><label><input type="checkbox" name="pin" checked> تثبيت الختمة على ملفي الشخصي</label></div>`:''}<label class="c-form-label">التصنيف</label><select name="category" id="c-post-category">${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${k===cat?'selected':''}>${v}</option>`).join('')}</select><section class="c-poll-editor" data-poll-editor ${cat==='qa'?'':'hidden'}><div><strong>${tx('إجابات الاختيار من متعدد')}</strong><small>${tx('أضف من إجابتين إلى 6 إجابات، ويمكن لكل شخص اختيار إجابة واحدة.')}</small></div><div class="c-poll-edit-options">${pollFields(pollOptions.length>=2?pollOptions.slice(0,6):['',''])}</div><button type="button" class="c-poll-add-option" data-c-action="addPollOption">＋ ${tx('إضافة إجابة')}</button></section><label class="c-form-label">وسوم اختيارية</label><div class="c-tag-picker">${tagOptions.map(t=>`<label><input type="checkbox" name="tags" value="${esc(t)}" ${tags.includes(t)?'checked':''}><span>#${esc(t)}</span></label>`).join('')}</div><input name="reference" maxlength="300" placeholder="المصدر أو المرجع إن وجد" value="${esc(ref)}"><div class="c-form-actions"><button class="c-primary">نشر</button>${btn('home','إلغاء')}</div></form>`, 'compose');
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
  function commentView(c,byId,childrenByParent) {
    const children=childrenByParent.get(c.id)||[], expanded=expandedReplyThreads.has(c.id), parent=c.parentId?byId.get(c.parentId):null;
    const canEdit=c.uid===me.uid, canDelete=canEdit||activePost?.uid===me.uid;
    return `<article class="c-comment${c.parentId?' c-comment-reply':''}" id="community-comment-${esc(c.id)}">${avatar(c)}<div class="c-comment-main"><div class="c-comment-meta"><strong>${esc(c.name||'عضو المجتمع')}</strong><time>${date(c.createdAt)}</time></div>${parent?`<p class="c-comment-context">رد على <b>${esc(parent.name||'عضو المجتمع')}</b></p>`:''}<p class="c-comment-text">${esc(c.content)}</p><div class="c-comment-actions"><button type="button" class="c-comment-like${c.liked?' selected':''}" data-c-action="commentLike" data-id="${esc(c.id)}" aria-pressed="${!!c.liked}">${icon('like',!!c.liked)}<span>${Number(c.likes)||0}</span></button><button type="button" data-c-action="reply" data-id="${esc(c.id)}">رد</button>${children.length?`<button type="button" class="c-comment-toggle" data-c-action="toggleReplies" data-id="${esc(c.id)}">${expanded?'إخفاء الردود':`عرض الردود · ${children.length}`}</button>`:''}${canEdit?btn('editComment','تعديل',c.id,'c-comment-chip'):''}${canDelete?btn('deleteComment','حذف',c.id,'c-comment-chip c-danger-text'):btn('reportComment','إبلاغ',c.id,'c-comment-chip c-danger-text')}</div>${expanded&&children.length?`<div class="c-comment-thread">${children.map(child=>commentView(child,byId,childrenByParent)).join('')}</div>`:''}</div></article>`;
  }
  function expandReplyPath(commentId,comments){const byId=new Map(comments.map(c=>[c.id,c]));let current=byId.get(commentId);while(current?.parentId){expandedReplyThreads.add(current.parentId);current=byId.get(current.parentId);}}
  async function details(id, options={}) {
    activePost = posts.find(p=>p.id===id) || searchPostsCache.find(p=>p.id===id) || activePost;
    if (!activePost || activePost.id !== id) throw new Error('افتح المنشور من القائمة');
    if(screen!=='details' && !detailHistory) {
      feedScroll=root.scrollTop;
      try { history.pushState({...history.state,communityDetails:true},'',''); detailHistory=true; } catch (_) {}
    }
    reply = '';
    if(options.immediate){
      show(`${card(activePost)}<div class="c-section-title"><h3>التعليقات</h3>${btn('back','رجوع')}</div><section class="c-comment-list"><div class="c-inline-loader" role="status" aria-label="جارٍ تحميل التعليقات"></div></section>
        <div class="c-comment-composer"><form id="c-comment-form"><textarea id="c-comment-content" name="content" rows="1" maxlength="1500" required placeholder="اكتب تعليقًا…"></textarea><button class="c-comment-send" type="submit" aria-label="نشر التعليق">${icon('send')}</button></form></div>`, 'details');
      root._comments=[];
      void api('comments',{id}).then(comments=>{
        if(screen!=='details'||activePost?.id!==id)return;
        const byId=new Map(comments.map(c=>[c.id,c])),childrenByParent=new Map();
        for(const c of comments)if(c.parentId){if(!childrenByParent.has(c.parentId))childrenByParent.set(c.parentId,[]);childrenByParent.get(c.parentId).push(c);}
        const topLevel=comments.filter(c=>!c.parentId||!byId.has(c.parentId));
        const list=root.querySelector('.c-comment-list');if(!list)return;
        list.innerHTML=topLevel.map(c=>commentView(c,byId,childrenByParent)).join('')||'<p class="c-muted c-comment-empty">كن أول من يعلّق.</p>';
        root._comments=comments;
        if(options.commentId){expandReplyPath(options.commentId,comments);const target=comments.find(c=>c.id===options.commentId);if(target?.parentId)expandedReplyThreads.add(target.parentId);list.innerHTML=topLevel.map(c=>commentView(c,byId,childrenByParent)).join('')||'<p class="c-muted c-comment-empty">كن أول من يعلّق.</p>';requestAnimationFrame(()=>root.querySelector('#community-comment-'+CSS.escape(options.commentId))?.scrollIntoView({block:'center',behavior:'smooth'}));}
      }).catch(err=>{const list=root.querySelector('.c-comment-list');if(list&&screen==='details'&&activePost?.id===id)list.innerHTML=`<p class="c-muted">${esc(err.message||'تعذّر تحميل التعليقات')}</p>`;});
      return;
    }
    loading('details');
    const comments=await api('comments',{id}),byId=new Map(comments.map(c=>[c.id,c])),childrenByParent=new Map();
    for(const c of comments)if(c.parentId){if(!childrenByParent.has(c.parentId))childrenByParent.set(c.parentId,[]);childrenByParent.get(c.parentId).push(c);}
    const topLevel=comments.filter(c=>!c.parentId||!byId.has(c.parentId)),replyTarget=reply?byId.get(reply):null;
    show(`${card(activePost)}<div class="c-section-title"><h3>التعليقات</h3>${btn('back','رجوع')}</div><section class="c-comment-list">${topLevel.map(c=>commentView(c,byId,childrenByParent)).join('')||'<p class="c-muted c-comment-empty">كن أول من يعلّق.</p>'}</section>
      <div class="c-comment-composer">${replyTarget?`<div class="c-replying-to"><span>الرد على <b>${esc(replyTarget.name||'عضو المجتمع')}</b></span>${btn('cancelReply','إلغاء')}</div>`:''}<form id="c-comment-form"><textarea id="c-comment-content" name="content" rows="1" maxlength="1500" required placeholder="${replyTarget?`رد على ${esc(replyTarget.name||'عضو المجتمع')}…`:'اكتب تعليقًا…'}"></textarea><button class="c-comment-send" type="submit" aria-label="نشر التعليق">${icon('send')}</button></form></div>`, 'details');
    root._comments = comments;
  }
  let profileTab='posts',profilePostRows=[];
  async function profile(uid) {
    const own=uid===me.uid;profileUid=uid;profileTab='posts';
    if(own)void refreshConnections(uid);
    profilePostRows=[];
    const paintPosts=()=>{
      const list=root.querySelector('#c-profile-posts');if(!list)return;
      const visible=profileTab==='reshares'?profilePostRows.filter(p=>p.sharedPost):profilePostRows;
      list.innerHTML=visible.map(card).join('')||`<div class="c-empty"><strong>${profileTab==='reshares'?'لا توجد إعادات نشر بعد.':'لا توجد منشورات بعد.'}</strong></div>`;
    };
    const render=(p,items=[])=>{
      profilePostRows=items;
      show(`<section class="c-profile-page"><header class="c-profile-summary"><div class="c-profile-identity"><h2 class="c-profile-title">${esc(p.name)}</h2><span dir="ltr">@${esc(p.username)}</span><small class="c-profile-account-type ${p.private?'is-private':'is-public'}">${tx(p.private?'حساب خاص':'حساب عام')}</small></div>${own?avatarPicker(p):avatar(p)}</header>
        ${p.bio?`<p class="c-profile-bio">${esc(p.bio)}</p>`:''}<p class="c-profile-recommendation">${own?'مجتمع الأشرف · حسابك الشخصي':'عضو في مجتمع الأشرف'}</p>
        <div class="c-profile-stats"><span><b>${p.posts??'—'}</b> منشور</span>${own?`<button type="button" data-c-action="followers" data-id="${esc(uid)}" aria-label="فتح قائمة المتابعين والمتابَعين"><b data-profile-followers>${p.followers??'—'}</b> متابعون <span aria-hidden="true">·</span> <b data-profile-following>${p.following??'—'}</b> يتابعهم</button>`:p.private?`<span class="c-profile-private-count">قوائم المتابعة خاصة</span>`:`<span><b>${p.followers??'—'}</b> متابعون</span>`}</div>
        <div class="c-profile-actions">${own?btn('editProfile','تعديل الملف')+btn('shareProfile','مشاركة الملف'):`<button type="button" class="c-profile-follow${p.isFollowing?' following':''}${p.followRequestedByMe?' requested':''}" data-c-action="follow" data-id="${esc(uid)}" aria-pressed="${!!(p.isFollowing||p.followRequestedByMe)}">${tx(p.isFollowing?'متابع':p.followRequestedByMe?'تم إرسال الطلب':'متابعة')}</button>`+btn('shareProfile','مشاركة الملف')+btn('block','حظر',uid,'c-profile-block')}</div>
      </section>
      <nav class="c-profile-tabs" role="tablist" aria-label="منشورات الحساب"><button type="button" data-c-action="profileTab" data-id="posts" class="${profileTab==='posts'?'active':''}" role="tab" aria-selected="${profileTab==='posts'}">المنشورات</button><button type="button" data-c-action="profileTab" data-id="reshares" class="${profileTab==='reshares'?'active':''}" role="tab" aria-selected="${profileTab==='reshares'}">إعادات النشر</button></nav>
      ${own?`<button type="button" class="c-profile-compose" data-c-action="compose">${avatar(p)}<span>ما الذي تود مشاركته؟</span><b aria-hidden="true">＋</b></button>`:''}
      <div id="c-profile-posts" class="c-profile-posts">${items.length?items.map(card).join(''):own?'<div class="c-empty"><strong>لا توجد منشورات بعد.</strong></div>':'<div class="c-inline-loader" aria-label="جارٍ التحميل"></div>'}</div>`, 'profile');
    };
    const cachedConnections=own?readConnectionsCache(uid):null;
    const cachedProfile=offlineProfile(uid);
    const cachedBase=own?{...me,...(cachedProfile||{})}:cachedProfile;
    const cached=cachedBase?{...cachedBase,...(cachedConnections?{followers:cachedConnections.followers.length,following:cachedConnections.following.length}:{})}:null;
    const cachedPosts=readFeedCache(me.uid,'profile','',uid);
    if(cached)render(cached,cachedPosts.slice(0,12));else loading('profile');
    let p;try{p=await api('profile',{uid});}catch(err){if(screen==='profile'&&profileUid===uid&&!cached){show(`<div class="c-state"><p>${esc(err.message||'تعذّر فتح الملف الشخصي.')}</p>${btn('profile','إعادة المحاولة',uid,'c-primary')}</div>`,'profile');}throw err;}if(!p)throw new Error('الحساب غير موجود');
    if(screen!=='profile'||profileUid!==uid)return;
    const previousProfile=offlineProfile(uid)||{};
    const resolvedProfile={...previousProfile,...p,followers:p.followers??previousProfile.followers,following:p.following??previousProfile.following,posts:p.posts??previousProfile.posts};
    activeProfile=resolvedProfile;storeProfile(resolvedProfile);if(own)me={...me,...resolvedProfile};render(resolvedProfile,cachedPosts.slice(0,12));
    void Promise.all([api('feed',{mode:'profile',uid}),api('pinnedKhatma',{uid}).catch(()=>null)]).then(([r,pin])=>{
      if(screen!=='profile'||profileUid!==uid)return;
      if(own&&me?.uid===uid){const previousMode=mode,previousOwner=profileUid;mode='profile';profileUid=uid;storeFeedCache(r.posts);mode=previousMode;profileUid=previousOwner;}
      if(pin?.khatma&&!root.querySelector('.c-profile-pin')) root.querySelector('.c-profile-tabs')?.insertAdjacentHTML('beforebegin',
        `<section class="c-pin-card c-profile-pin"><small>ختمة مثبتة</small><strong>${esc(pin.khatma.title)}</strong>${btn('joinKhatma','عرض الختمة والانضمام',pin.khatma.code)}${own?btn('unpinKhatma','إلغاء التثبيت'):''}</section>`);
      profilePostRows=r.posts;paintPosts();
    }).catch(()=>{});
  }
  function setProfileTab(tab,{animate=true,swipeDirection=0}={}){
    if(!['posts','reshares'].includes(tab)||screen!=='profile'||profileTab===tab)return false;
    const list=root.querySelector('#c-profile-posts');if(!list)return false;
    const rows=tab==='reshares'?profilePostRows.filter(p=>p.sharedPost):profilePostRows;
    const html=rows.map(card).join('')||`<div class="c-empty"><strong>${tab==='reshares'?'لا توجد إعادات نشر بعد.':'لا توجد منشورات بعد.'}</strong></div>`;
    profileTab=tab;
    root.querySelectorAll('.c-profile-tabs [data-c-action="profileTab"]').forEach(button=>{const selected=button.dataset.id===tab;button.classList.toggle('active',selected);button.setAttribute('aria-selected',String(selected));});
    if(!animate){list.innerHTML=html;return true;}
    list.classList.remove('is-profile-tab-enter');list.classList.add('is-profile-tab-exit');
    list.style.setProperty('--profile-swipe-out',`${swipeDirection}px`);
    setTimeout(()=>{
      if(screen!=='profile'||profileTab!==tab||!list.isConnected)return;
      list.innerHTML=html;list.style.setProperty('--profile-swipe-in',`${-swipeDirection||24}px`);
      list.classList.remove('is-profile-tab-exit');list.classList.add('is-profile-tab-enter');
      requestAnimationFrame(()=>list.classList.add('is-profile-tab-settled'));
      setTimeout(()=>{list.classList.remove('is-profile-tab-enter','is-profile-tab-settled');list.style.removeProperty('--profile-swipe-out');list.style.removeProperty('--profile-swipe-in');},190);
    },95);
    return true;
  }
  async function activityPage(){
    loading('activity'); const [mine,pin]=await Promise.all([api('feed',{mode:'profile',uid:me.uid}),api('pinnedKhatma',{uid:me.uid}).catch(()=>null)]);
    show(`<section class="c-notify-head"><h2>نشاطي</h2><p>منشوراتك وختمتك المثبتة في مكان واحد.</p></section>${pin?.khatma?`<section class="c-pin-card"><small>ختمة مثبتة على ملفك</small><strong>${esc(pin.khatma.title)}</strong>${btn('joinKhatma','عرض والانضمام',pin.khatma.code)}</section>`:''}<div class="c-section-title"><h3>منشوراتي</h3>${btn('profilePosts','فتح القائمة',me.uid)}</div>${mine.posts.slice(0,4).map(card).join('')||'<p class="c-muted">لا توجد منشورات بعد.</p>'}`, 'activity');
  }
  async function notifications() {
    const cached=readNotificationCache();
    if(cached.length){renderNotifications(cached);void refreshNotifications();return;}
    loading('notifications');await refreshNotifications(true);
  }
  async function refreshNotifications(throwOnError=false) {
    try {
      const list=await api('notifications');
      if(screen!=='notifications')return;
      const scrollTop=root.scrollTop;writeNotificationCache(list);renderNotifications(list);root.scrollTop=scrollTop;
    } catch(err) { if(throwOnError)throw err; }
  }
  function renderNotifications(list) {
    notificationCache.clear();for(const n of list)notificationCache.set(n.id,n);
    const labels={like:'أعجب بمنشورك',comment:'علّق على منشورك',commentLike:'أعجب بتعليقك',share:'شارك منشورك',reply:'رد على تعليقك',follow:'بدأ متابعتك',mention:'أشار إليك في منشور أو تعليق',newPost:'نشر منشورًا جديدًا'};
    const grouped=[],index=new Map();
    for(const n of list){const canGroup=['like','comment','commentLike','share'].includes(n.type)&&n.postId,key=canGroup?`${n.type}:${n.postId}`:'';const previous=key?index.get(key):null;if(previous&&previous.items.length<8&&previous.items.at(-1).createdAt-Number(n.createdAt)<15*60*1000)previous.items.push(n);else{const group={latest:n,items:[n]};grouped.push(group);if(key)index.set(key,group);}}
    show(`<section class="c-notify-head"><h2>الإشعارات</h2><p>آخر التفاعلات مع حسابك</p></section><div class="c-notify-list">${grouped.map(group=>{const n=group.latest,others=group.items.length-1;return `<button type="button" class="c-notify-item" data-c-action="openNotificationPost" data-id="${esc(n.id)}">${avatar({uid:n.actor,name:n.actorName,avatar:n.actorAvatar})}<span class="c-notify-copy"><strong>${esc(n.actorName||'عضو المجتمع')}</strong> <span>${labels[n.type]||'تفاعل مع حسابك'}</span>${others?`<b class="c-notify-group-count">+${others}</b>`:''}<small>${date(n.createdAt)}</small></span></button>`;}).join('')||'<div class="c-empty"><strong>لا توجد إشعارات بعد</strong><p>ستظهر تفاعلات المجتمع هنا.</p></div>'}</div>`, 'notifications');
    setUnread(false);
  }
  function renderConnections(r) {
    const list=(items,empty)=>items.map(x=>`<button class="c-connection-row" type="button" data-c-action="profile" data-id="${esc(x.uid)}">${avatar(x)}<span><strong>${esc(x.name)}</strong><small dir="ltr">@${esc(x.username||'')}</small></span><b aria-hidden="true">›</b></button>`).join('')||`<p class="c-muted c-connection-empty">${empty}</p>`;
    show(`<section class="c-connections-page"><h2>المتابعون والمتابَعون</h2><section><h3>المتابعون <span>${r.followers.length}</span></h3>${list(r.followers,'لا يوجد متابعون بعد.')}</section><section><h3>تتابعهم <span>${r.following.length}</span></h3>${list(r.following,'لا تتابع حسابات بعد.')}</section></section>`, 'connections');
  }
  async function followRequestsPage(){
    if(!me?.private){settingsPage();return;}
    loading('followRequests');let requests;try{requests=await api('followRequests');}catch(err){if(screen==='followRequests')show(`<div class="c-state"><span class="c-state-icon">${icon('followRequests')}</span><h2>طلبات المتابعة</h2><p>${esc(err.message||'تعذّر تحميل الطلبات الآن.')}</p>${btn('followRequests','إعادة المحاولة','','c-primary')}</div>`,'followRequests');return;}if(screen!=='followRequests')return;
    const rows=requests.map(request=>`<article class="c-follow-request" data-request-uid="${esc(request.uid)}"><button type="button" class="c-follow-request-person" data-c-action="profile" data-id="${esc(request.uid)}">${avatar(request)}<span><strong>${esc(request.name||'عضو المجتمع')}</strong><small dir="ltr">@${esc(request.username||'')}</small></span></button><div class="c-follow-request-actions">${btn('acceptFollowRequest','قبول',request.uid,'c-primary')}${btn('rejectFollowRequest','رفض',request.uid,'c-secondary')}</div></article>`).join('');
    show(`<section class="c-follow-requests-page"><header><span class="c-follow-requests-mark">${icon('followRequests')}</span><div><h2>طلبات المتابعة</h2><p>وافق على طلبات متابعة حسابك الخاص أو ارفضها.</p></div></header><div class="c-follow-request-list">${rows||`<div class="c-empty"><strong>${tx('لا توجد طلبات متابعة الآن')}</strong><p>${tx('طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.')}</p></div>`}</div></section>`,'followRequests');
  }
  async function refreshConnections(uid){
    try{const r=await api('connections',{uid});writeConnectionsCache(uid,r);if(uid===me?.uid){me={...me,followers:r.followers.length,following:r.following.length};storeProfile(me);if(screen==='profile'&&profileUid===uid){const followers=root.querySelector('[data-profile-followers]'),following=root.querySelector('[data-profile-following]');if(followers)followers.textContent=String(r.followers.length);if(following)following.textContent=String(r.following.length);}}if(screen==='connections'&&profileUid===uid){const scrollTop=root.scrollTop;renderConnections(r);root.scrollTop=scrollTop;}}catch(_){}
  }
  async function openNotification(n){
    if(!n)return;
    if(n.type==='follow'){await profile(n.actor);await refreshUnread();return;}
    if(!n.postId)return;
    const postId=n.type==='share'&&n.commentId?n.commentId:n.postId;
    activePost=posts.find(p=>p.id===postId)||await api('postGet',{id:postId});
    await details(postId,{immediate:true,commentId:['comment','commentLike','reply','mention'].includes(n.type)?n.commentId:''});
    await refreshUnread();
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
    if (a==='closeSheet') { overlay.querySelector('.c-action-sheet[open]')?.close(); return; }
    if(a==='cancelCompose'){overlay.querySelector('.c-share-compose-sheet')?.remove();sharedPostId='';sharedKhatma=null;return;}
    if (a==='togglePassword') return;
    if (a==='signIn' || a==='signUp') return authForm(a==='signUp');
    if(a==='googleSignIn'){try{await window.CommunityFirebase.signInGoogle();return open();}catch(e){if(e.code==='auth/credential-already-in-use'||e.code==='auth/account-exists-with-different-credential')throw new Error('حساب Google ده مربوط بحساب مجتمع آخر. سجّل الدخول بالحساب المرتبط أو استخدم Google المطابق للبريد الحالي.');if(e.code==='auth/popup-closed-by-user')return;throw e;}}
    if(a==='checkVerification'){if(!(await syncVerification())) notice('ما زال البريد غير مؤكد. افتح رابط تحقق واحد من رسائلك ثم أعد المحاولة.');return;}
    if(a==='resendVerification'){try{await window.CommunityFirebase.resendVerification();notice('طلبنا إعادة إرسال الرابط. راجع الوارد وSpam والعروض الترويجية.');}catch(e){if(e.code==='auth/too-many-requests')throw new Error('أُرسلت طلبات كثيرة. انتظر قليلًا قبل إعادة المحاولة.');throw new Error('تعذّر طلب رسالة التحقق الآن. تحقق من الاتصال وحاول بعد قليل.');}return;}
    if (a==='retry') return open();
    if (a==='retryFeed' && me) return feed();
    if (a==='recoverSession') { await window.CommunityFirebase.signOut(); me=null; return loginForm(); }
    if (!me) return open();
    if(a==='home'){
      mode='recommended';profileUid='';category='';
      const cached=cachedModeFeed('recommended');
      if(cached.posts.length){posts=cached.posts.slice();cursor=cached.cursor;offlineMode=!navigator.onLine;renderFeed();const fresh=cached.at>0&&Date.now()-cached.at<45000;if(!fresh&&navigator.onLine)void feed(true,true);void preloadFeedMode('following');return;}
      return feed();
    }
    if (a==='mode' || a==='profilePosts') {
      const previousMode=mode;
      mode = a==='mode'?id:a==='profilePosts'?'profile':'recommended';
      if (a==='profilePosts') profileUid=id; else profileUid=''; category='';
      if(a==='mode'){if(previousMode===mode)return;nextFeedMotion=useSwipeTransition?'':((mode==='recommended')===communityIsRTL()?'from-right':'from-left');useSwipeTransition=false;const cached=cachedModeFeed(mode),hasCache=!!cached.posts.length;if(hasCache){posts=cached.posts.slice();cursor=cached.cursor;offlineMode=!navigator.onLine;renderFeed();}else{cursor=null;renderFeed();}const cacheFresh=hasCache&&cached.at>0&&Date.now()-cached.at<45000;if(!cacheFresh)void feed(true,true);void preloadFeedMode(mode==='recommended'?'following':'recommended');return;}
      return feed();
    }
    if (a==='moreFeed') return feed(false);
    if (a==='togglePost') { if(expandedPosts.has(id)) expandedPosts.delete(id); else expandedPosts.add(id); if(screen==='details') return details(id); if(screen==='profile'){const button=[...root.querySelectorAll('.c-read-more')].find(item=>item.dataset.id===id);const text=button?.closest('.c-post')?.querySelector('.c-post-text');if(text&&button){const expanded=expandedPosts.has(id);text.classList.toggle('is-collapsed',!expanded);button.textContent=tx(expanded?'عرض أقل':'عرض المزيد');}return;} if(screen==='activity') return activityPage(); return renderFeed(); }
    if (a==='toggleSharedPost') { if(expandedSharedPosts.has(id))expandedSharedPosts.delete(id);else expandedSharedPosts.add(id);if(screen==='profile'){const button=[...root.querySelectorAll('.c-shared-read-more')].find(item=>item.dataset.id===id);const copy=button?.closest('.c-shared-copy'),text=copy?.querySelector('.c-shared-content');if(copy&&text&&button){const expanded=expandedSharedPosts.has(id);copy.classList.toggle('is-expanded',expanded);text.classList.toggle('is-collapsed',!expanded);button.textContent=tx(expanded?'عرض أقل':'عرض المزيد');}return;}const scroll=root.scrollTop;renderFeed();root.scrollTop=scroll;return; }
    if (a==='myActivity') return activityPage();
    if (a==='clearDraft') { localStorage.removeItem(draftKey(me.uid)); return compose(); }
    if (a==='openNotificationPost') { loading('notificationPost');const n=notificationCache.get(id)||await api('notificationGet',{id});notificationCache.set(id,n);return openNotification(n); }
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
    if (a==='followRequests') return followRequestsPage();
    if (a==='acceptFollowRequest' || a==='rejectFollowRequest') {const accepted=a==='acceptFollowRequest';await api('followRequestRespond',{uid:id,accept:accepted});const row=root.querySelector(`[data-request-uid="${CSS.escape(id)}"]`);row?.remove();if(accepted){me={...me,followers:Math.max(0,Number(me.followers)||0)+1};storeProfile(me);const count=root.querySelector('[data-profile-followers]');if(count)count.textContent=String(me.followers);notice(tx('تم قبول طلب المتابعة'));}if(!root.querySelector('.c-follow-request'))root.querySelector('.c-follow-request-list')?.insertAdjacentHTML('beforeend',`<div class="c-empty"><strong>${tx('لا توجد طلبات متابعة الآن')}</strong><p>${tx('طلبات المتابعة ستظهر هنا عندما يريد أحد متابعة حسابك الخاص.')}</p></div>`);return;}
    if (a==='regionSettings') {
      loading('regionSettings');const region=await api('region');
      show(`<section class="c-region-page"><div class="c-region-heading"><span class="c-region-mark">${icon('settings')}</span><div><small>ترتيب الخلاصة</small><h2>أولوية الموقع</h2><p>استخدم نطاقًا تقريبيًا لإظهار المنشورات الأقرب أولًا.</p></div></div><div class="c-region-card"><span class="c-region-status ${region?'is-on':''}">${region?'مفعّل':'متوقف'}</span><strong>${region?'الموقع التقريبي مفعّل':'خلاصتك بدون موقع'}</strong><p>لا يظهر موقعك الدقيق للآخرين. يمكنك إيقاف هذه الميزة وحذف بياناتها في أي وقت.</p>${btn(region?'disableRegion':'enableRegion',region?'إيقاف وحذف الموقع':'تفعيل الموقع التقريبي','','c-primary')}</div>${btn('settings','العودة للإعدادات','', 'c-region-back')}</section>`, 'regionSettings'); return;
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
      loading('khatmas');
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
    const p = posts.find(x=>x.id===id) || searchPostsCache.find(x=>x.id===id) || (activePost?.id===id?activePost:null);
    if (a==='details'&&p) {activePost=p;return details(id);}
    if (a==='toggleReplies') {if(expandedReplyThreads.has(id))expandedReplyThreads.delete(id);else expandedReplyThreads.add(id);return details(activePost.id);}
    if (a==='commentLike') {const comment=root._comments?.find(c=>c.id===id);if(!comment)return;const result=await api('commentLike',{id,enabled:!comment.liked});comment.liked=result.liked;comment.likes=result.likes;return details(activePost.id);}
    if (a==='save' && p) return;
    if (a==='follow') {
      const buttons=[...overlay.querySelectorAll(`[data-c-action="follow"][data-id="${CSS.escape(id)}"]`)],current=activeProfile?.uid===id?activeProfile:null,wasFollowing=current?!!current.isFollowing:(buttons[0]?.textContent.trim()===tx('متابع')),wasRequested=current?!!current.followRequestedByMe:(buttons[0]?.textContent.trim()===tx('تم إرسال الطلب')),enabled=!(wasFollowing||wasRequested);
      buttons.forEach(button=>{button.disabled=true;button.classList.add('is-pending');});
      try{const result=await api('follow',{id,enabled});const following=!!result?.following,requested=!!result?.requested;if(current){current.isFollowing=following;current.followRequestedByMe=requested;}buttons.forEach(button=>{button.setAttribute('aria-pressed',String(following||requested));button.classList.toggle('following',following);button.classList.toggle('requested',requested);button.textContent=tx(following?'متابع':requested?'تم إرسال الطلب':'متابعة');});}catch(err){throw err;}finally{buttons.forEach(button=>{button.disabled=false;button.classList.remove('is-pending');});}return;
    }
    if (a==='block' || a==='unblock') { await api(a==='unblock'?'block':a,{id,enabled:a==='block'}); return a==='block'?feed():profile(id); }
    if (a==='blocked') { const list=await api('blocked'); show(`<h2>الحسابات المحظورة</h2>${list.map(p=>`<article class="c-card">${esc(p.name)} ${btn('unblock','إلغاء الحظر',p.uid)}</article>`).join('') || '<p>لا توجد حسابات محظورة.</p>'}`, 'blocked'); return; }
    if (a==='manageBlocks') return handle('blocked','');
    if (a==='more' && p) { activePost=p;openPostSheet(p,'post');return; }
    if (a==='editPost' && p) return compose(p);
    if (a==='deletePost') { if(confirm('حذف المنشور؟')) { const deleted=posts.find(x=>x.id===id)||searchPostsCache.find(x=>x.id===id)||activePost,result=await api('postDelete',{id});markPostDeleted(me.uid,id);const originalId=result?.sharedPostId||(deleted?.uid===me?.uid?deleted?.sharedPost?.id:'');if(originalId&&!result?.stillShared){resharedPosts.delete(originalId);for(const item of [...posts,...searchPostsCache,...[...feedModeCache.values()].flatMap(snapshot=>snapshot.posts)])if(item.id===originalId){item.resharedByMe=false;item.shares=Math.max(0,(Number(item.shares)||0)-1);}clearCachedReshare(me.uid,originalId);try{localStorage.setItem(reshareKey(me.uid),JSON.stringify([...resharedPosts]));}catch(_){}}posts=posts.filter(p=>p.id!==id);for(const [feedMode,snapshot] of feedModeCache){snapshot.posts=snapshot.posts.filter(p=>p.id!==id);storeModeFeed(feedMode,snapshot.posts,snapshot.cursor);}searchPostsCache=searchPostsCache.filter(p=>p.id!==id);storeFeedCache(posts);renderFeed();void feed(true,true);return; } return; }
    if (a==='report' || a==='reportComment') { const reason=prompt('سبب الإبلاغ'); if(reason) { await api('report',{id,kind:a==='report'?'post':'comment',reason}); root.prepend(document.createTextNode('تم إرسال البلاغ')); } return; }
    if (a==='reply') { reply=id; expandReplyPath(id,root._comments||[]);root.querySelector('#c-comment-content')?.focus();return; }
    if (a==='cancelReply') {reply='';return details(activePost.id);}
    if (a==='editComment' || a==='deleteComment') { const c=root._comments.find(x=>x.id===id); if (!c) return; if(a==='deleteComment') { if(!confirm('حذف التعليق؟')) return; await api('commentDelete',{id,postId:activePost.id}); } else { const content=prompt('تعديل التعليق',c.content); if(!content) return; await api('commentSave',{id,postId:activePost.id,content}); } return details(activePost.id); }
    if (a==='copyPostLink') return copyPostLink(id);
    if (a==='reshare' && p) { const result=await api('postCreate',{content:'',sharedPostId:p.id});const originalId=result?.sharedPostId||p.sharedPost?.id||p.id;resharedPosts.add(originalId);p.resharedByMe=true;try{localStorage.setItem(reshareKey(me.uid),JSON.stringify([...resharedPosts]));}catch(_){}return result; }
    if (a==='share' && p) { activePost=p;openPostSheet(p,'share');return; }
    if (a==='shareInternal' && activePost) { sharedPostId=activePost.id; sharedKhatma=null; compose(); return; }
    if (a==='shareExternal' && activePost) { const post=activePost;const url=postURL(post.id);const data={title:'مجتمع الأشرف',text:`${post.name}\n${post.content.slice(0,300)}`,url};if(navigator.share){try{await navigator.share(data);await api('recordShare',{postId:post.id});notice('تمت مشاركة المنشور');}catch(e){if(e.name!=='AbortError')throw e;}}else return copyPostLink(post.id);return; }
    if (a==='sharedPost') { loading('details');activePost=await api('postGet',{id}); return details(id,{immediate:true}); }
    if (a==='followers') {
      const cached=readConnectionsCache(me.uid);if(cached){renderConnections(cached);void refreshConnections(me.uid);return;}else loading('connections');
      const r=await api('connections',{uid:me.uid});if(screen!=='connections')return;writeConnectionsCache(me.uid,r);renderConnections(r);return;
    }
    if (a==='profileTab') {
      if(!['posts','reshares'].includes(id)||screen!=='profile')return;
      setProfileTab(id,{animate:false});return;
    }
    if (a==='shareProfile') {
      const target=activeProfile?.uid||me.uid,url=new URL(location.href);url.searchParams.set('communityProfile',target);
      const data={title:activeProfile?.name||me.name,text:`مجتمع الأشرف · @${activeProfile?.username||me.username}`,url:String(url)};
      if(navigator.share){try{await navigator.share(data);}catch(err){if(err.name!=='AbortError')throw err;}}
      else {try{await navigator.clipboard.writeText(String(url));notice('تم نسخ رابط الملف الشخصي');}catch(_){throw new Error('تعذّر مشاركة رابط الملف الشخصي');}}
      return;
    }
  }
  overlay.addEventListener('click', async e => {
    const photo=e.target.closest('.c-avatar[data-avatar-uid]');
    if(photo&&!photo.closest('.c-notify-item')&&!e.target.closest('[data-c-action="changeAvatar"]')){
      if(busy)return;e.preventDefault();e.stopPropagation();busy=true;
      try{await handle('profile',photo.dataset.avatarUid);}catch(err){error(err);}finally{busy=false;}
      return;
    }
    const b=e.target.closest('[data-c-action]'); if(!b) return;
    // Feed tabs are local navigation. Keep them responsive while an unrelated
    // network action is still pending; feed() generations discard stale replies.
    if(b.dataset.cAction==='mode'&&screen==='feed'){
      try{await handle('mode',b.dataset.id||'');}catch(err){error(err);}
      return;
    }
    if(busy)return;
    if(b.dataset.cAction==='addPollOption'||b.dataset.cAction==='removePollOption'){
      const form=root.querySelector('#c-post-form'),container=form?.querySelector('.c-poll-edit-options');if(!container)return;
      const values=[...container.querySelectorAll('[name="pollOption"]')].map(input=>input.value);
      if(b.dataset.cAction==='addPollOption'){if(values.length>=6)return;values.push('');}
      else if(values.length>2)values.splice(Number(b.dataset.id),1);
      container.innerHTML=values.map((value,index)=>`<label class="c-poll-edit-option"><span>${index+1}</span><input name="pollOption" maxlength="100" value="${esc(value)}" placeholder="${pollOptionLabel(index)}">${values.length>2?`<button type="button" data-c-action="removePollOption" data-id="${index}" aria-label="حذف الإجابة">×</button>`:''}</label>`).join('');
      container.querySelector(`[name="pollOption"]:last-of-type`)?.focus({preventScroll:true});return;
    }
    if(b.dataset.cAction==='pollVote'){await votePoll(b.dataset.id,Number(b.dataset.option),b);return;}
    if(b.dataset.cAction==='searchKind'){searchKind=b.dataset.id==='posts'?'posts':'users';overlay.querySelectorAll('.c-search-tabs [data-c-action="searchKind"]').forEach(tab=>{const selected=tab.dataset.id===searchKind;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected));});const input=root.querySelector('#c-user-query');if(input){input.value='';input.placeholder=tx(searchKind==='users'?'ابحث باسم المستخدم':'ابحث في نص المنشورات');input.focus();}const target=root.querySelector('#c-user-results');if(target)target.innerHTML=`<p class="c-muted">${tx(searchKind==='users'?'اكتب اسم المستخدم للبحث.':'اكتب كلمة للبحث في المنشورات.')}</p>`;return;}
    if(b.dataset.cAction==='openMedia'){const dialog=document.createElement('dialog');dialog.className='c-media-viewer';dialog.innerHTML=`<button type="button" class="c-media-viewer-close" aria-label="إغلاق">×</button><img src="${esc(b.dataset.url)}" alt="صورة من المنشور">`;dialog.addEventListener('click',event=>{if(event.target===dialog||event.target.closest('.c-media-viewer-close'))dialog.close();});dialog.addEventListener('close',()=>dialog.remove(),{once:true});overlay.append(dialog);dialog.showModal();return;}
    if(b.dataset.cAction==='reshare'){
      const postId=b.dataset.id,p=posts.find(x=>x.id===postId)||searchPostsCache.find(x=>x.id===postId)||activePost;
      if(!p||p.resharedByMe||offlineMode)return;
      b.classList.add('selected');b.setAttribute('aria-pressed','true');b.disabled=true;
      try{await handle('reshare',postId);recordCategorySignal(p,1.25);p.shares=(Number(p.shares)||0)+1;if(['recommended','following'].includes(mode))storeModeFeed(mode,posts,cursor);const count=b.querySelector('.c-reaction-count');if(count)count.textContent=new Intl.NumberFormat(communityLanguage(),{useGrouping:false}).format(p.shares);b.setAttribute('aria-label',`${words()[2]}: ${p.shares}`);}
      catch(err){b.classList.remove('selected');b.setAttribute('aria-pressed','false');error(err);}
      finally{b.disabled=false;}
      return;
    }
    if(b.dataset.cAction==='like'){
      const action=b.dataset.cAction,key='liked';
      const postId=b.dataset.id,p=posts.find(x=>x.id===postId)||searchPostsCache.find(x=>x.id===postId)||activePost;
      if(!p)return;
      const previous=!!p[key],previousCount=Number(action==='like'?p.likes:p.saves)||0;
      p[key]=!previous;p.likes=Math.max(0,previousCount+(p.liked?1:-1));
      b.classList.toggle('selected',p[key]);b.setAttribute('aria-pressed',String(p[key]));
      const label=b.querySelector('.c-reaction-count'),count=p.likes;if(label)label.textContent=new Intl.NumberFormat(communityLanguage(),{useGrouping:false}).format(count);b.setAttribute('aria-label',`${words()[0]}: ${count}`);
      b.disabled=true;
      try{await api('like',{id:postId,enabled:p[key]});recordCategorySignal(p,p[key]?1:-1);}
      catch(err){p[key]=previous;p.likes=previousCount;b.classList.toggle('selected',p[key]);b.setAttribute('aria-pressed',String(p[key]));if(label)label.textContent=new Intl.NumberFormat(communityLanguage(),{useGrouping:false}).format(previousCount);b.setAttribute('aria-label',`${words()[0]}: ${previousCount}`);error(err);}
      finally{b.disabled=false;}
      return;
    }
    const sheet=b.closest('.c-action-sheet');if(sheet&&b.dataset.cAction!=='closeSheet')sheet.close();
    busy=true; try { await handle(b.dataset.cAction,b.dataset.id || ''); } catch(err) { error(err); } finally { busy=false; }
  });
  overlay.addEventListener('keydown',e=>{
    const photo=e.target.closest('.c-avatar[data-avatar-uid]');
    if(photo&&!photo.closest('.c-notify-item')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();photo.click();}
  });
  overlay.addEventListener('click',e=>{
    const button=e.target.closest('[data-c-action="togglePassword"]');
    if(!button)return;
    e.preventDefault(); e.stopImmediatePropagation();
    const field=overlay.querySelector('#'+button.dataset.id);
    if(!field)return;
    const visible=field.type==='password';
    field.type=visible?'text':'password';
    button.setAttribute('aria-label',tx(visible?'إخفاء كلمة المرور':'إظهار كلمة المرور'));
    button.setAttribute('aria-pressed',String(visible));
    button.innerHTML=icon(visible?'eyeOff':'eye');
    field.focus({preventScroll:true});
    const end=field.value.length; try{field.setSelectionRange(end,end);}catch(_){}
  },true);
  overlay.addEventListener('change', async e => {
    if(e.target.id==='c-community-language') {try{if(e.target.value==='app')localStorage.removeItem(communityLangKey);else localStorage.setItem(communityLangKey,e.target.value);}catch(_){}applyCommunityLocale(overlay);return;}
    if(e.target.id==='c-post-category'){const editor=root.querySelector('[data-poll-editor]'),question=root.querySelector('#c-post-form [name="content"]');if(editor)editor.hidden=e.target.value!=='qa';if(question)question.placeholder=e.target.value==='qa'?tx('اكتب السؤال هنا…'):'شارك فائدة أو تذكيرًا… استخدم @اسم_المستخدم للإشارة إلى شخص';}
    if(e.target.closest('#c-post-form') && me && !editing){const f=e.target.form;if(f){const d={content:f.elements.content?.value||'',category:f.elements.category?.value||'advice',reference:f.elements.reference?.value||'',tags:[...f.querySelectorAll('[name="tags"]:checked')].map(x=>x.value),pollOptions:[...f.querySelectorAll('[name="pollOption"]')].map(x=>x.value),savedAt:Date.now()};try{localStorage.setItem(draftKey(me.uid),JSON.stringify(d));}catch(_){}}}
    if(e.target.id==='c-category') { category=e.target.value; await feed(); }
    if(e.target.matches('[data-hidden-category]')) { const k=e.target.dataset.hiddenCategory; e.target.checked?hiddenCategories.add(k):hiddenCategories.delete(k); localStorage.setItem(hiddenPrefKey(me.uid),JSON.stringify([...hiddenCategories])); if(screen==='feed') await feed(); }
    if(e.target.id==='c-avatar-upload' && e.target.files[0]) {
      try { await upload(e.target.files[0],true); const r=await api('me'); me=r.profile; await profile(me.uid); } catch(err) { error(err); }
    }
  });
  let draftTimer;
  overlay.addEventListener('input',e=>{
    if(e.target.id==='c-comment-content'){e.target.style.height='auto';e.target.style.height=Math.min(e.target.scrollHeight,128)+'px';}
    if(e.target.closest('#c-post-form') && me) { clearTimeout(draftTimer); draftTimer=setTimeout(()=>{const f=e.target.form;if(!f||editing)return; const d={content:f.elements.content?.value||'',category:f.elements.category?.value||'advice',reference:f.elements.reference?.value||'',tags:[...f.querySelectorAll('[name="tags"]:checked')].map(x=>x.value),pollOptions:[...f.querySelectorAll('[name="pollOption"]')].map(x=>x.value),savedAt:Date.now()}; try{localStorage.setItem(draftKey(me.uid),JSON.stringify(d)); const status=f.querySelector('.c-draft-status'); if(status) status.textContent='تم حفظ المسودة على هذا الجهاز';}catch(_){}},350); }
    if(e.target.id!=='c-user-query') return;
    const term=e.target.value.trim(), gen=++searchGeneration;
    clearTimeout(searchTimer);
    if(!term) { root.querySelector('#c-user-results').innerHTML='<p class="c-muted">اكتب اسم المستخدم للبحث.</p>'; return; }
    searchTimer=setTimeout(()=>searchUsers(term,gen),250);
  });
  overlay.addEventListener('submit', async e => {
    e.preventDefault(); if(busy) return; busy=true;
    const submittedForm=e.target,profileSubmit=submittedForm.id==='c-profile-form'?submittedForm.querySelector('button[type="submit"]'):null,profileSubmitLabel=profileSubmit?.textContent||'';
    if(profileSubmit){profileSubmit.disabled=true;profileSubmit.textContent=tx('جارٍ الحفظ…');profileSubmit.setAttribute('aria-busy','true');}
    try {
      const f=new FormData(e.target);
      if(e.target.id==='c-login-form') { const registering=f.get('register')==='yes';const result=await authenticate(f.get('email'),f.get('password'),registering); await open(); if(registering&&result?.verificationSent===false)notice('تم إنشاء الحساب بنجاح، لكن تعذّر إرسال رسالة التحقق الآن. اضغط «إعادة إرسال رسالة التحقق» بعد قليل.'); }
      else if(e.target.id==='c-profile-form') {
        const form=e.target,data=Object.fromEntries(f),makePrivate=data.privacy==='private',wasPrivate=form.dataset.currentPrivate==='true',existing=form.dataset.existing==='true';
        delete data.privacy;
        if(existing){
          me=await api('profileSave',{...data,private:makePrivate});
          if(makePrivate!==wasPrivate){
            const privacyUid=me.uid;
            // Persist account visibility with the profile first. Reconcile any
            // pending requests after returning to the profile, so a batch
            // issue cannot block the community UI.
            void api('profilePrivacy',{private:makePrivate}).catch(err=>console.warn('Could not reconcile follow requests after privacy change',err?.code||err?.message||'unknown'));
            storeProfile(me);notice(tx('تم حفظ الملف الشخصي'));void profile(privacyUid).catch(()=>{});
            return;
          }
        } else me=await api('profileSave',{...data,private:makePrivate});
        storeProfile(me);notice(tx('تم حفظ الملف الشخصي'));void profile(me.uid).catch(()=>{});
      }
      else if(e.target.id==='c-post-form') {
        const data=Object.fromEntries(f); data.tags=f.getAll('tags');
        if(!String(data.content||'').trim()&&!sharedPostId)throw new Error('اكتب نص المنشور');
        data.pollOptions=f.getAll('pollOption').map(option=>String(option||'').trim()).filter(Boolean);
        if(data.category==='qa'&&data.pollOptions.length<2)throw new Error('أضف إجابتين على الأقل للسؤال');
        delete data.pin;
        const result=await api(editing?'postEdit':'postCreate',{...data,media:[],id:editing,imagePath,sharedPostId,khatma:sharedKhatma});
        if(!editing) localStorage.removeItem(draftKey(me.uid));
        if(sharedKhatma && f.has('pin') && result?.id) {try {await api('pinKhatma',{postId:result.id}); notice('تم نشر الختمة وتثبيتها');} catch(e){notice('تم النشر، تعذّر التثبيت');}}
        sharedPostId=''; sharedKhatma=null; mode='recommended';category='';profileUid='';
        if(!editing&&result?.id){try{const created=await api('postGet',{id:result.id});justPublishedPostId=created.id;posts=[created,...posts.filter(post=>post.id!==created.id&&post.uid!==me.uid)];cursor=null;offlineMode=false;storeFeedCache(posts);storeModeFeed('recommended',posts,null);renderFeed();root.scrollTop=0;void feed(true,true);return;}catch(_){}}
        await feed(true,!!posts.length);
      }
      else if(e.target.id==='c-comment-form') {const parentId=reply;if(parentId)expandReplyPath(parentId,root._comments||[]);await api('commentSave',{postId:activePost.id,content:f.get('content'),parentId});if(parentId)expandedReplyThreads.add(parentId);reply='';await details(activePost.id);}
      else if(e.target.id==='c-ban-form') { await api('adminBan',{uid:f.get('uid'),enabled:e.submitter.value==='yes'}); await dashboard(); }
    } catch(err) { error(err); } finally { busy=false;if(profileSubmit?.isConnected){profileSubmit.disabled=false;profileSubmit.textContent=profileSubmitLabel;profileSubmit.removeAttribute('aria-busy');} }
  });
  let touchStart=null,refreshStartY=null,swipeLocked=false,swipeFrame=0,swipeDx=0,swipeWidth=1,swipeUnderlay=null;
  function swipeTarget(dx){const rtl=communityIsRTL();return dx>0?(rtl?'following':'recommended'):(rtl?'recommended':'following');}
  function clearSwipeUnderlay(){swipeUnderlay?.remove();swipeUnderlay=null;root.querySelector('.c-feed-panel')?.classList.remove('is-swipe-foreground');}
  function prepareSwipeUnderlay(targetMode){
    if(targetMode===mode){clearSwipeUnderlay();return;}
    if(swipeUnderlay?.dataset.feedMode===targetMode)return;
    clearSwipeUnderlay();
    const hasSnapshot=feedModeCache.has(targetMode)||readFeedCache(me.uid,targetMode,'','').length>0,panel=root.querySelector('.c-feed-panel');
    if(!panel||!hasSnapshot)return;
    const snapshot=cachedModeFeed(targetMode);
    const layer=panel.cloneNode(true);layer.className='c-feed-swipe-underlay';layer.removeAttribute('id');layer.setAttribute('aria-hidden','true');layer.dataset.feedMode=targetMode;layer.style.top=`${root.scrollTop}px`;layer.style.minHeight=`${root.clientHeight}px`;layer.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
    const list=layer.querySelector('.c-feed-list');if(list)list.innerHTML=snapshot.posts.map(card).join('');
    layer.querySelectorAll('.c-feed-tab').forEach(tab=>{const selected=tab.dataset.id===targetMode;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected));});
    layer.querySelector('.c-feed-tab-indicator')?.classList.toggle('following',targetMode==='following');
    root.appendChild(layer);swipeUnderlay=layer;panel.classList.add('is-swipe-foreground');
  }
  let profileSwipe=null,profileSwipeLayer=null;
  function clearProfileSwipe(){
    profileSwipeLayer?.remove();profileSwipeLayer=null;
    const list=root.querySelector('#c-profile-posts');if(list){list.classList.remove('is-profile-dragging','is-profile-snapback');list.style.removeProperty('transform');list.style.removeProperty('transition');list.style.removeProperty('z-index');}
  }
  root.addEventListener('touchstart',e=>{
    profileSwipe=null;
    if(screen!=='profile'||!e.touches||e.touches.length!==1)return;
    const target=e.target;if(!(target instanceof Element)||!target.closest('.c-profile-tabs,#c-profile-posts'))return;
    profileSwipe={x:e.touches[0].clientX,y:e.touches[0].clientY,lastX:e.touches[0].clientX,engaged:false};
  },{passive:true});
  root.addEventListener('touchmove',e=>{
    if(!profileSwipe||screen!=='profile'||!e.touches?.length)return;
    const t=e.touches[0],dx=t.clientX-profileSwipe.x,dy=t.clientY-profileSwipe.y;
    if(!profileSwipe.engaged){if(Math.abs(dy)>Math.abs(dx)+4){profileSwipe=null;return;}if(Math.abs(dx)<9)return;profileSwipe.engaged=true;
      const list=root.querySelector('#c-profile-posts');
      if(list&&list.offsetHeight){const next=profileTab==='posts'?'reshares':'posts',rows=next==='reshares'?profilePostRows.filter(p=>p.sharedPost):profilePostRows,layer=document.createElement('div');layer.className='c-profile-swipe-underlay';layer.setAttribute('aria-hidden','true');layer.innerHTML=rows.map(card).join('')||`<div class="c-empty"><strong>${next==='reshares'?'لا توجد إعادات نشر بعد.':'لا توجد منشورات بعد.'}</strong></div>`;layer.style.top=`${list.offsetTop}px`;layer.style.minHeight=`${list.offsetHeight}px`;list.before(layer);profileSwipeLayer=layer;list.classList.add('is-profile-dragging');list.style.zIndex='2';}
    }
    if(!profileSwipe.engaged)return;
    if(e.cancelable)e.preventDefault();profileSwipe.lastX=t.clientX;
    const list=root.querySelector('#c-profile-posts');if(list)list.style.transform=`translate3d(${dx}px,0,0)`;
  },{passive:false});
  root.addEventListener('touchend',()=>{
    if(!profileSwipe)return;const drag=profileSwipe;profileSwipe=null;if(!drag.engaged){clearProfileSwipe();return;}
    const dx=drag.lastX-drag.x,rtl=communityIsRTL(),logical=dx*(rtl?-1:1),next=logical<0?'reshares':'posts',current=profileTab,list=root.querySelector('#c-profile-posts');
    const shouldSwitch=Math.abs(dx)>48&&Math.abs(dx)>24;
    if(shouldSwitch&&next!==current){
      if(list){list.style.transition='transform .14s cubic-bezier(.2,.75,.25,1)';list.style.transform=`translate3d(${dx<0?'-100%':'100%'},0,0)`;}
      setTimeout(()=>{clearProfileSwipe();setProfileTab(next,{animate:false});const updated=root.querySelector('#c-profile-posts');updated?.classList.add('is-profile-tab-settled');setTimeout(()=>updated?.classList.remove('is-profile-tab-settled'),170);},145);
    }else if(list){list.classList.add('is-profile-snapback');list.style.transition='transform .18s cubic-bezier(.2,.75,.25,1)';list.style.transform='translate3d(0,0,0)';setTimeout(clearProfileSwipe,190);}else clearProfileSwipe();
  },{passive:true});
  root.addEventListener('touchcancel',()=>{profileSwipe=null;clearProfileSwipe();},{passive:true});
  root.addEventListener('touchstart',e=>{
    const t=e.changedTouches[0],target=e.target;
    refreshStartY=root.scrollTop===0?t.clientY:null;
    touchStart=screen==='feed'&&mode!=='profile'&&!target.closest('button,input,textarea,select,audio,video,[contenteditable="true"]')?{x:t.clientX,y:t.clientY}:null;
    swipeWidth=Math.max(1,root.clientWidth);
    swipeLocked=false;
  },{passive:true});
  root.addEventListener('touchmove',e=>{
    if(!touchStart||screen!=='feed')return;
    const t=e.changedTouches[0],dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;
    if(!swipeLocked){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)<=Math.abs(dy)*1.12){touchStart=null;return;}swipeLocked=true;}
    e.preventDefault();swipeDx=dx;
    prepareSwipeUnderlay(swipeTarget(dx));
    if(swipeFrame)return;
    swipeFrame=requestAnimationFrame(()=>{
      swipeFrame=0;if(!swipeLocked||screen!=='feed')return;
      const rtl=communityIsRTL(),progress=Math.max(0,Math.min(1,(mode==='following'?1:0)+swipeDx/swipeWidth*(rtl?1:-1)));
      const indicator=root.querySelector('.c-feed-tab-indicator');if(indicator){indicator.style.transition='none';indicator.style.transform=`translateX(${(rtl?-1:1)*progress*((indicator.parentElement.clientWidth-6)/2)}px)`;const preview=progress>.5?'following':'recommended';root.querySelectorAll('.c-feed-tab').forEach(tab=>{const selected=tab.dataset.id===preview;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected));});}
      const panel=root.querySelector('.c-feed-panel');if(panel){const bounded=Math.max(-swipeWidth,Math.min(swipeWidth,swipeDx));panel.classList.add('is-dragging');panel.style.transform=`translate3d(${bounded}px,0,0)`;panel.style.opacity='1';}
    });
  },{passive:false});
  root.addEventListener('touchend',e=>{
    const t=e.changedTouches[0],dx=touchStart?t.clientX-touchStart.x:0,dy=touchStart?t.clientY-touchStart.y:0;
    if(swipeFrame){cancelAnimationFrame(swipeFrame);swipeFrame=0;}
    let switched=false;
    if(swipeLocked&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.15&&!busy){
      const next=swipeTarget(dx);
      if(next!==mode&&swipeUnderlay?.dataset.feedMode===next){const previous=mode,panel=root.querySelector('.c-feed-panel'),button=root.querySelector(`.c-feed-tab[data-id="${next}"]`),indicator=root.querySelector('.c-feed-tab-indicator'),rtl=communityIsRTL();if(panel){panel.classList.remove('is-dragging');panel.classList.add('is-turning');panel.style.transform=`translate3d(${dx>0?'':'-'}${swipeWidth}px,0,0)`;panel.style.opacity='1';}if(indicator){const progress=next==='following'?1:0;indicator.style.transition='';indicator.style.transform=`translateX(${(rtl?-1:1)*progress*((indicator.parentElement.clientWidth-6)/2)}px)`;}root.querySelectorAll('.c-feed-tab').forEach(tab=>{const selected=tab.dataset.id===next;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected));});setTimeout(()=>{clearSwipeUnderlay();if(screen==='feed'&&mode===previous){useSwipeTransition=true;button?.click();}},235);switched=true;}
    }else if(!swipeLocked&&screen==='feed'&&refreshStartY!==null&&t.clientY-refreshStartY>64&&!busy)pullToRefreshFeed();
    if(swipeLocked){const panel=root.querySelector('.c-feed-panel'),indicator=root.querySelector('.c-feed-tab-indicator');if(panel&&!switched){panel.classList.remove('is-dragging');panel.classList.add('is-snapback');panel.style.transform='';panel.style.opacity='';setTimeout(()=>panel.classList.remove('is-snapback'),220);}if(indicator&&!switched){indicator.style.transition='';indicator.style.transform='';}if(!switched&&swipeUnderlay)setTimeout(clearSwipeUnderlay,220);}
    touchStart=null;refreshStartY=null;swipeLocked=false;
  },{passive:true});
  root.addEventListener('touchcancel',()=>{if(swipeFrame){cancelAnimationFrame(swipeFrame);swipeFrame=0;}const panel=root.querySelector('.c-feed-panel'),indicator=root.querySelector('.c-feed-tab-indicator');panel?.classList.remove('is-dragging');if(panel){panel.classList.add('is-snapback');panel.style.transform='';panel.style.opacity='';setTimeout(()=>panel.classList.remove('is-snapback'),220);}if(indicator){indicator.style.transition='';indicator.style.transform='';}clearSwipeUnderlay();root.querySelectorAll('.c-feed-tab').forEach(tab=>{const selected=tab.dataset.id===mode;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected));});touchStart=null;refreshStartY=null;swipeLocked=false;},{passive:true});
  // إغلاق الشاشات الداخلية في المجتمع بسحب الصفحة نفسها مع الإصبع.
  // لا نربط السحب بأزرار التحكم ولا نسمح به قبل رجوع مساحة المحتوى لأعلى الصفحة.
  const pageDismissIgnore='button,[role="button"],input,textarea,select,audio,video,a,[contenteditable="true"],.c-action-sheet';
  function isNestedCommunityPage(){
    if(!me)return false;
    if(screen==='profile')return false;
    if(screen==='feed')return mode==='profile';
    return !['','login','signup','loading','error'].includes(screen);
  }
  let pageDrag=null,pageClosePending=false;
  function communityPageMotion(){return overlay.querySelector('.c-screen-foreground')||overlay.querySelector('.community-shell');}
  function resetCommunityPageMotion(){
    const motion=communityPageMotion();if(!motion)return;
    motion.classList.remove('community-page-dragging','community-page-returning','community-page-snapback');
    motion.style.removeProperty('transition');motion.style.removeProperty('transform');motion.style.removeProperty('opacity');
    root.classList.remove('is-community-dismissing');
  }
  overlay.addEventListener('touchstart',e=>{
    pageDrag=null;
    if(!overlay.classList.contains('open')||pageClosePending||!isNestedCommunityPage()||root.scrollTop>2||!e.touches||e.touches.length!==1)return;
    const target=e.target;
    if(!(target instanceof Element)||!root.contains(target)||target.closest(pageDismissIgnore))return;
    pageDrag={x:e.touches[0].clientX,y:e.touches[0].clientY,lastY:e.touches[0].clientY,startedAt:Date.now(),engaged:false};
  },{passive:true});
  overlay.addEventListener('touchmove',e=>{
    if(!pageDrag||pageClosePending||!e.touches||!e.touches.length)return;
    const t=e.touches[0],dx=t.clientX-pageDrag.x,dy=t.clientY-pageDrag.y;
    if(!pageDrag.engaged){
      if(dy < -10 || (Math.abs(dx)>10&&Math.abs(dx)>Math.max(0,dy))) { pageDrag=null; return; }
      if(dy<10)return;
      if(root.scrollTop>2){pageDrag=null;return;}
      const motion=communityPageMotion();if(!motion){pageDrag=null;return;}
      pageDrag.engaged=true;
      motion.classList.add('community-page-dragging');
      root.classList.add('is-community-dismissing');
      motion.style.setProperty('transition','none','important');
    }
    if(e.cancelable)e.preventDefault();
    pageDrag.lastY=t.clientY;
    const distance=Math.max(0,dy);
    const motion=communityPageMotion();if(!motion)return;
      motion.style.setProperty('transform',`translate3d(0,${distance}px,0)`,'important');
    motion.style.opacity='1';
  },{passive:false});
  overlay.addEventListener('touchend',()=>{
    if(!pageDrag)return;
    const drag=pageDrag;pageDrag=null;
    if(!drag.engaged)return;
    const distance=Math.max(0,drag.lastY-drag.y),elapsed=Math.max(1,Date.now()-drag.startedAt),velocity=distance/elapsed;
    const shouldReturn=distance>88||(distance>42&&velocity>.9),motion=communityPageMotion();if(!motion)return;
    if(shouldReturn){
      pageClosePending=true;
      motion.classList.remove('community-page-dragging');motion.classList.add('community-page-returning');
      motion.style.setProperty('transition','transform .22s cubic-bezier(.2,.75,.25,1)','important');
      motion.style.setProperty('transform',`translate3d(0,${Math.max(window.innerHeight,motion.clientHeight)+24}px,0)`,'important');
      motion.style.opacity='1';
      setTimeout(()=>{
        if(!overlay.classList.contains('open')){resetCommunityPageMotion();pageClosePending=false;return;}
        resetCommunityPageMotion();
        const handled=window.CommunityBack();
        if(!handled)window.AppBridge.closeOverlay('#community-overlay');
        pageClosePending=false;
      },235);
    }else{
      motion.classList.remove('community-page-dragging');motion.classList.add('community-page-snapback');
      motion.style.setProperty('transition','transform .24s cubic-bezier(.16,1,.3,1)','important');
      motion.style.setProperty('transform','translate3d(0,0,0)','important');motion.style.opacity='1';
      setTimeout(resetCommunityPageMotion,250);
    }
  },{passive:true});
  overlay.addEventListener('touchcancel',()=>{if(pageDrag?.engaged){pageDrag=null;const motion=communityPageMotion();motion?.classList.add('community-page-snapback');motion?.style.setProperty('transition','transform .24s cubic-bezier(.16,1,.3,1)','important');motion?.style.setProperty('transform','translate3d(0,0,0)','important');if(motion)motion.style.opacity='1';setTimeout(resetCommunityPageMotion,250);}else pageDrag=null;},{passive:true});
  let lastContentScroll=0,scrollDirectionTimer=0,suppressNavScrollUntil=0;
  root.addEventListener('scroll',()=>{
    const current=root.scrollTop,shell=overlay.querySelector('.community-shell');
    if(!shell)return;
    if(current<12){shell.classList.remove('nav-hidden');lastContentScroll=current;return;}
    const delta=current-lastContentScroll;
    if(performance.now()<suppressNavScrollUntil){lastContentScroll=current;return;}
    if(Math.abs(delta)>=10){const shouldHide=delta>0;if(shell.classList.contains('nav-hidden')!==shouldHide){shell.classList.toggle('nav-hidden',shouldHide);suppressNavScrollUntil=performance.now()+320;requestAnimationFrame(()=>{lastContentScroll=root.scrollTop;});}lastContentScroll=current;}
    clearTimeout(scrollDirectionTimer);
    scrollDirectionTimer=setTimeout(()=>{if(root.scrollTop<12)shell.classList.remove('nav-hidden');},180);
  },{passive:true});
  window.openIslamicCommunity = open;
  if (pendingPost && /^[A-Za-z0-9_-]{1,128}$/.test(pendingPost)) window.addEventListener('load', () => setTimeout(open, 2500));
  const push = window.Capacitor?.Plugins?.PushNotifications;
  if (push) Promise.resolve(push.addListener('pushNotificationActionPerformed', event => {
    const data=event?.notification?.data||{},id=data.communityPost,notificationId=data.communityNotification;
    if(typeof notificationId==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(notificationId)){pendingNotification=notificationId;open();return;}
    if (typeof id === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(id)) { pendingPost = id; open(); }
  })).catch(() => {});
  window.appI18n?.onLanguageChange?.(()=>{
    if(localStorage.getItem(communityLangKey))return;
    applyCommunityLocale(overlay);
    const picker=root.querySelector('#c-community-language');if(picker)picker.value='app';
  });
})();
