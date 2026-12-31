(() => {
  const MODS_DATA = [
    {
      category: 'wings',
      titleAr: 'أجنحة فالكون النفاثة الميكانيكية',
      titleEn: 'Mechanical Falcon Jet Wings',
      badgeAr: 'الأكثر طلباً',
      badgeEn: 'Most Popular',
      descAr: 'أجنحة تيتانيوم ميكانيكية نفاثة مع محركات توربينية للتحليق الفائق والمناورة بين ناطحات السحاب مع حماية كاملة من السقوط.',
      descEn: 'Titanium mechanical jet wings with dual thrusters, supersonic boost, and fall damage immunity.',
      hotkeyAr: '[ J ] نشر الأجنحة | [ Space ] تحليق | [ Shift ] سرعة نفاثة',
      hotkeyEn: '[ J ] Deploy Wings | [ Space ] Fly | [ Shift ] Supersonic Boost'
    },
    {
      category: 'wings',
      titleAr: 'بذلة الطيران الشراعي وأجنحة الملاك',
      titleEn: 'Wingsuit Glider & Golden Archangel',
      badgeAr: '4 أشكال متاحة',
      badgeEn: '4 Styles Included',
      descAr: 'اختر بين بذلة الطيران الشراعي الانسيابي، أجنحة الملاك الذهبية النورانية، أو عباءة الخفاش التكتيكية من نافذة الأشكال.',
      descEn: 'Pick from Tactical Wingsuit Glider, Golden Archangel Wings, or Stealth Bat-Glider Cape in the variant selector.',
      hotkeyAr: '[ J ] تفعيل الأجنحة | [ Space ] صعود / انزلاق هوائي',
      hotkeyEn: '[ J ] Equip Wings | [ Space ] Ascend / Air Glide'
    },
    {
      category: 'heroes',
      titleAr: 'بدلات سوبرمان (4 إصدارات 4K)',
      titleEn: 'Superman Suits (4 Versions)',
      badgeAr: 'سوبرمان + هوملاندر',
      badgeEn: 'Classic + Man of Steel',
      descAr: 'تشمل البدلة الكلاسيكية، بدلة زاك سنايدر السوداء، جاستس ليج 4K، وبدلة هوملاندر مع أشعة الليزر والنَفَس الثلجي والطيران الفائق.',
      descEn: 'Includes Classic Suit, Zack Snyder Black Suit, Justice League 4K, and Homelander with heat vision & freeze breath.',
      hotkeyAr: '[ Ctrl + N ] قائمة البدلات | [ Suit On ] ارتداء البدلة',
      hotkeyEn: '[ Ctrl + N ] Open Suits Menu | [ Suit On ] Equip'
    },
    {
      category: 'heroes',
      titleAr: 'باتمان أركام نايت وسبايدرمان',
      titleEn: 'Batman Arkham Knight & Spider-Man',
      badgeAr: 'خوارق وأسلحة',
      badgeEn: 'Superheroes',
      descAr: 'درع باتمان المضاد للرصاص مع قاذف الخطاف للأبراج، وبدلة سبايدرمان بأجنحة الشباك للتأرجح الواقعي وتسلق ناطحات السحاب.',
      descEn: 'Bulletproof Arkham Knight armor with grapnel gun, plus Spider-Man with underarm web-wings and physics web-swinging.',
      hotkeyAr: '[ Ctrl + N ] البدلات | [ F ] خطاف باتمان | [ E ] شباك سبايدرمان',
      hotkeyEn: '[ Ctrl + N ] Suits | [ F ] Grapnel | [ E ] Web Swing'
    },
    {
      category: 'water',
      titleAr: 'المشي وقيادة السيارات فوق الماء',
      titleEn: 'Walk & Drive Cars on Water',
      badgeAr: 'شخصيات + مركبات',
      badgeEn: 'Peds + Vehicles',
      descAr: 'امشِ واركض أو قُد أي سيارة أو دراجة نارية فوق مياه المحيط والأمواج وكأنها شارع سريع مع حماية كاملة للمحرك من الغرق.',
      descEn: 'Walk, sprint, or drive any supercar, bike, or truck across ocean surfaces with full engine flood protection.',
      hotkeyAr: '[ Shift + O ] تفعيل أو إيقاف المشي والقيادة على الماء',
      hotkeyEn: '[ Shift + O ] Toggle Water Walk / Water Drive'
    },
    {
      category: 'gameplay',
      titleAr: 'قائمة منيو الشاملة + مود الزومبي',
      titleEn: 'Menyoo PC Trainer & Simple Zombies',
      badgeAr: 'تحكم وبقاء',
      badgeEn: 'Trainer & Survival',
      descAr: 'ولّد أي سيارة أو طائرة وتحكم بالطقس والحماية اللانهائية عبر Menyoo، أو حوّل لوس سانتوس إلى مدينة زومبي وبناء حصون للبقاء.',
      descEn: 'Spawn any vehicle, control weather & god mode with Menyoo, or turn Los Santos into a zombie survival wasteland.',
      hotkeyAr: '[ F8 ] فتح قائمة منيو | [ F10 ] قائمة النجاة والزومبي',
      hotkeyEn: '[ F8 ] Open Menyoo | [ F10 ] Zombie Survival Menu'
    }
  ];

  const GALLERY_ITEMS = [
    {
      src: './assets/screen-main-modded.png',
      titleAr: 'الواجهة الرئيسية — وضع المودات والقصة',
      titleEn: 'Main Dashboard — Modded Story Mode',
      descAr: 'تظهر الشارة البنفسجية بعدد المودات المفعّلة، مع بطاقتي الأونلاين والقصة وصندوق التثبيت التلقائي الذكي.',
      descEn: 'Displays active mod count, Online Safe vs. Modded Story cards, and the 1-Click Autonomous Mod Injector.'
    },
    {
      src: './assets/screen-online-clean.png',
      titleAr: 'الواجهة الرئيسية — وضع الأونلاين الآمن 100%',
      titleEn: 'Main Dashboard — 100% Safe Online Mode',
      descAr: 'بعد سحب وتنظيف كافة المودات تتحول الشارة إلى «أونلاين آمن 100%» ويتفعل زر تشغيل GTA Online بأمان كامل.',
      descEn: 'After Panic Clean, the status turns green (Online Safe 100%) and Play Online unlocks safely.'
    },
    {
      src: './assets/screen-variants.png',
      titleAr: 'نافذة اختيار أشكال وإصدارات المودات',
      titleEn: 'Smart Mod Variant Picker',
      descAr: 'يعرض لك البرنامج عدة أشكال لكل مود مع الصور والمميزات واختصارات لوحة المفاتيح قبل التثبيت الفوري.',
      descEn: 'Browse multiple styles per mod with previews, feature tags, and exact in-game hotkeys before 1-click install.'
    },
    {
      src: './assets/screen-settings.png',
      titleAr: 'الإعدادات المتقدمة — 5 تبويبات شاملة',
      titleEn: 'Advanced Settings — 5 Integrated Tabs',
      descAr: 'اكتشاف تلقائي لمجلد اللعبة، اختيار طريقة الحقن (Copy / Symlinks)، إدارة المودات، حماية BattlEye، والتشخيص الذكي.',
      descEn: 'Auto-detect GTA V directory, pick injection strategy, manage installed mods, BattlEye safeguards, diagnostics, and audit logs.'
    },
    {
      src: './assets/screen-main-en.png',
      titleAr: 'الواجهة الإنجليزية الكاملة (Bilingual)',
      titleEn: 'Full English Interface (Bilingual)',
      descAr: 'تبديل فوري بضغطة زر بين اللغة العربية والإنجليزية لجميع الشاشات والإعدادات والرسائل.',
      descEn: 'Switch instantly between Arabic (RTL) and English (LTR) without restarting the app.'
    },
    {
      src: './assets/hero-banner.jpg',
      titleAr: 'تصميم مستوحى من أجواء لوس سانتوس الليلية',
      titleEn: 'Los Santos Night Aesthetic',
      descAr: 'واجهة داكنة مريحة للعين تتماشى مع أجواء Grand Theft Auto V وتبرز حالة الأمان بوضوح.',
      descEn: 'High-contrast dark cockpit design built for GTA V players with unmistakable safety indicators.'
    },
    {
      src: './assets/zero-trace-shield.jpg',
      titleAr: 'نظام العزل الذكي Zero-Trace لحماية BattlEye',
      titleEn: 'Zero-Trace Isolation & BattlEye Shield',
      descAr: 'عزل كامل لخزينة المودات عن ملفات اللعبة الأصلية لضمان عدم ترك أي أثر عند الدخول للأونلاين.',
      descEn: 'Complete isolation between the Mod Vault and vanilla GTA V game files so BattlEye sees a 100% pristine game.'
    },
    {
      src: './assets/superpowers-showcase.jpg',
      titleAr: 'استعراض مودات الخوارق والطيران النفاث',
      titleEn: 'Superpowers & Jet Wings Showcase',
      descAr: 'مجموعة جاهزة من مودات الطيران والأبطال الخارقين تُحقن بضغطة زر واحدة مع كامل متطلباتها.',
      descEn: 'Curated superpowers and flight mods injected in one click along with all required script loaders.'
    }
  ];

  const I18N = {
    ar: {
      navModes: 'الأوضاع والحماية',
      navGallery: 'صور البرنامج',
      navMods: 'المودات والأزرار',
      navSteps: 'طريقة الاستخدام',
      navFaq: 'الأسئلة الشائعة',
      shareBtn: 'مشاركة الموقع',
      heroBadge: 'حماية BattlEye للأونلاين 100% — نظام Zero-Trace',
      heroTitle: 'مدير مودات جراند 5 الذكي — ركّب أي مود بضغطة زر وادخل الأونلاين بأمان تام',
      heroLead: 'برنامج AuraMod Agent (GTA ModVault) يكتشف مجلد لعبتك تلقائياً، يحقن مودات الخوارق والسيارات والسكربتات بدون أي تعديل يدوي، ويسحب جميع الملفات بضغطة واحدة لتعود لعبتك أصلية 100% قبل دخول GTA Online.',
      heroCtaGallery: 'تصفح صور البرنامج الكاملة',
      heroCtaModes: 'كيف يحمي حسابك من الباند؟',
      fact1Label: 'حماية الأونلاين',
      fact1Val: 'صفر ملفات متبقية (Zero-Trace)',
      fact2Label: 'المشغلات المدعومة',
      fact3Label: 'اللغات والنظام',
      fact3Val: 'عربي / إنجليزي — Windows',
      zoomHint: 'اضغط للتكبير',
      heroFigcaption: 'لقطة حقيقية من الواجهة الرئيسية لبرنامج AuraMod Agent — التبديل بين وضع الأونلاين الآمن ووضع القصة والمودات، مع صندوق الحقن التلقائي الذكي.',
      modesTitle: 'وضعان رئيسيان بضغطة زر واحدة',
      modesSub: 'لا حاجة لنسختين من اللعبة ولا حذف يدوي للملفات — بدّل بين اللعب الأونلاين الآمن وطور القصة بالمودات في ثوانٍ.',
      tabOnline: '🛡️ وضع الأونلاين الآمن (100% Clean)',
      tabStory: '⚡ وضع المودات والقصة (Modded Story)',
      onlinePill: 'آمن لمضاد الغش BattlEye',
      onlineHeading: 'تنظيف الطوارئ الشامل (PANIC ZERO-TRACE)',
      onlineDesc: 'عند الضغط على زر «سحب وتنظيف كل المودات»، يقوم المحرك فوراً بنقل وحفظ كل ملفات المودات والسكربتات إلى خزينة آمنة داخل جهازك، ثم يفحص مجلد اللعبة مقابل القائمة البيضاء الرسمية لروكستار.',
      onlineImgCap: 'الواجهة الحقيقية بعد التنظيف: الشارة الخضراء «أونلاين آمن 100%» وزر تشغيل أونلاين مفعّل',
      storyPill: 'حقن ذري سريع وآمن',
      storyHeading: 'إرجاع كافة المودات وتشغيل القصة فوراً',
      storyDesc: 'عندما تريد العودة لطور القصة والاستمتاع بالمودات، اضغط «إرجاع كافة المودات» ليقوم البرنامج بإعادة حقن جميع بدلاتك، سياراتك، وقوائمك مع التأكد من وجود كل المكتبات المطلوبة تلقائياً.',
      storyImgCap: 'الواجهة الحقيقية في وضع المودات: عرض عدد المودات المفعّلة وزر تشغيل القصة الفوري',
      archTitle: 'كيف يعمل نظام العزل الذكي (Vanilla Whitelist)؟',
      archDesc: 'يحتوي البرنامج على قائمة بيضاء ثابتة لجميع ملفات Grand Theft Auto V الأصلية. أي ملف خارج هذه القائمة يُكتشف فوراً ويُعزل في الخزينة بضغطة زر لحماية حسابك.',
      galleryTitle: 'معرض صور البرنامج الكامل',
      gallerySub: 'اضغط على أي صورة لفتحها بحجم الشاشة الكامل والتنقل بين جميع شاشات البرنامج الحقيقية.',
      gal0Title: '1. الواجهة الرئيسية (وضع المودات النشطة)',
      gal0Desc: 'تعرض حالة اللعبة، بطاقتي الأونلاين والقصة، وصندوق الحقن التلقائي الذكي مع أزرار الاختصارات السريعة.',
      gal1Title: '2. وضع الأونلاين الآمن 100%',
      gal1Desc: 'بعد تنظيف الطوارئ تتحول الشارة إلى اللون الأخضر ويتفعل زر «تشغيل أونلاين» بأمان كامل.',
      gal2Title: '3. اختيار أشكال المودات (Smart Variants)',
      gal2Desc: 'عند كتابة «مود أجنحة» أو «سوبرمان» يعرض لك الوكيل الذكي كل الأشكال بالصور والمميزات وأزرار التشغيل.',
      gal3Title: '4. الإعدادات والفحص الذكي وسجل العمليات',
      gal3Desc: 'تضم 5 تبويبات: مجلد اللعبة، المودات المثبتة، حماية الأونلاين، التشخيص التلقائي، وسجل العمليات.',
      gal4Title: '5. دعم كامل للغتين العربية والإنجليزية',
      gal4Desc: 'تبديل فوري بضغطة زر بين الواجهة العربية (RTL) والإنجليزية (LTR) بدون إعادة تشغيل البرنامج.',
      aiPill: '100% تلقائي — بدون تحميل يدوي',
      aiTitle: 'الوكيل الذكي لتثبيت المودات بضغطة زر',
      aiDesc: 'اكتب اسم أي مود بالعربية أو الإنجليزية (مثل: «سوبرمان»، «أجنحة»، «مشي على ماء»، «باتمان»، «منيو»، «زومبي»). يقوم الوكيل الذكي بعرض الأشكال المتاحة، فحص المتطلبات تلقائياً، وحقن الملفات مع إظهار أزرار اللعب.',
      catAll: 'الكل',
      catWings: '🦅 أجنحة وطيران',
      catHeroes: '🦸‍♂️ أبطال خارقون',
      catWater: '🌊 المشي والقيادة على الماء',
      catGameplay: '📋 منيو وزومبي',
      stepsTitle: 'كيف تستخدم البرنامج في 4 خطوات بسيطة',
      stepsSub: 'مصمم ليكون واضحاً وسريعاً حتى لو كانت هذه أول مرة تركّب فيها مودات في جراند 5.',
      step1Title: 'تشغيل البرنامج واكتشاف اللعبة تلقائياً',
      step1Desc: 'افتح AuraMod Agent.exe. يقوم البرنامج تلقائياً بفحص سجل ويندوز (Steam و Epic و Rockstar) لتحديد مجلد GTA V، أو يمكنك اختياره يدوياً.',
      step2Title: 'اختر المود أو اكتب اسمه للوكيل الذكي',
      step2Desc: 'اضغط على أحد الأمثلة السريعة أو اكتب اسم المود المطلوب، اختر الشكل الذي يعجبك، وسيتم الحقن وتجهيز المتطلبات تلقائياً.',
      step3Title: 'العب طور القصة واستمتع بالخوارق',
      step3Desc: 'اضغط «تشغيل القصة» واستخدم أزرار التحكم التي يعرضها لك البرنامج داخل اللعبة مباشرة.',
      step4Title: 'تنظيف فوري قبل دخول GTA Online',
      step4Desc: 'قبل اللعب أونلاين، اضغط «سحب وتنظيف كل المودات». بمجرد ظهور الشارة الخضراء، اضغط «تشغيل أونلاين» بأمان تام.',
      faqTitle: 'الأسئلة الشائعة',
      faq1Q: 'هل يسبب البرنامج حظر (باند) في GTA Online؟',
      faq1A: 'لا. عند استخدام زر «سحب وتنظيف كل المودات»، يزيل البرنامج كافة ملفات الـ DLL والـ ASI والسكربتات ويطابق مجلد اللعبة مع القائمة البيضاء الرسمية قبل السماح بفتح الأونلاين، مما يحمي حسابك من مضاد الغش BattlEye.',
      faq2Q: 'هل أحتاج لتثبيت ScriptHookV أو ملفات إضافية يدوياً؟',
      faq2A: 'لا أبداً. يحتوي البرنامج على محلل متطلبات ذكي يكتشف تلقائياً ما يحتاجه كل مود ويحقن المتطلبات تلقائياً دون تدخل يدوي منك.',
      faq3Q: 'هل تُحذف موداتي نهائياً عندما أنظف اللعبة للأونلاين؟',
      faq3A: 'لا، المودات تُنقل إلى خزينة آمنة داخل جهازك (Stash). في أي وقت تريد العودة لطور القصة، ضغطة واحدة على «إرجاع كافة المودات» تعيد كل شيء كما كان.',
      faq4Q: 'ما هي نسخ GTA V المدعومة؟',
      faq4A: 'يدعم البرنامج جميع النسخ الأصلية على نظام Windows: متجر Steam، متجر Epic Games، ومشغل Rockstar Games Launcher.',
      shareCardTitle: 'شارك الدليل مع أصدقائك',
      shareCardDesc: 'هذا الموقع منشور على الإنترنت ويعمل من أي جهاز وأي شبكة — انسخ الرابط أو أرسله مباشرة عبر واتساب وتيليجرام.',
      copyLinkBtn: 'نسخ رابط الموقع',
      whatsappBtn: 'مشاركة عبر واتساب',
      footerCopy: 'GTA ModVault (AuraMod Agent) — محرك إدارة مودات جراند 5 وحماية الأونلاين الشاملة.',
      footerNote: 'مخصص لطور القصة فقط — التزم دائماً بوضع التنظيف الشامل قبل دخول GTA Online.',
      copiedMsg: 'تم نسخ رابط الموقع! يمكنك إرساله الآن لأي شخص.'
    },
    en: {
      navModes: 'Modes & Safety',
      navGallery: 'Screenshots',
      navMods: 'Mods & Hotkeys',
      navSteps: 'How It Works',
      navFaq: 'FAQ',
      shareBtn: 'Share Site',
      heroBadge: '100% BattlEye Safe Online — Zero-Trace Engine',
      heroTitle: 'Smart GTA V Mod Manager — Install Any Mod in 1 Click & Play Online Safely',
      heroLead: 'AuraMod Agent (GTA ModVault) auto-detects your GTA V folder, injects superpowers, vehicles, and trainers with zero manual file editing, and purges everything in one click so your game is 100% vanilla before launching GTA Online.',
      heroCtaGallery: 'Explore Full Screenshots',
      heroCtaModes: 'How It Prevents Bans',
      fact1Label: 'Online Safety',
      fact1Val: 'Zero-Trace Vanilla Clean',
      fact2Label: 'Launchers',
      fact3Label: 'Languages & OS',
      fact3Val: 'Arabic / English — Windows',
      zoomHint: 'Click to zoom',
      heroFigcaption: 'Real screenshot of AuraMod Agent — switch between Safe Online Mode and Modded Story Mode with the 1-Click Autonomous Mod Injector.',
      modesTitle: 'Two Master Modes, One Click Away',
      modesSub: 'No duplicate GTA V installs and no manual file deleting — switch between Safe Online and Modded Story in seconds.',
      tabOnline: '🛡️ Safe Online Mode (100% Clean)',
      tabStory: '⚡ Modded Story Mode',
      onlinePill: 'BattlEye Anti-Cheat Verified',
      onlineHeading: 'PANIC ZERO-TRACE Total Cleanup',
      onlineDesc: 'Clicking "Purge All Mods" immediately stashes all mod files, hooks, and scripts into a local vault and audits your game folder against Rockstar’s official vanilla whitelist.',
      onlineImgCap: 'Real screenshot after cleanup: Green "Online Safe 100%" badge and Play Online unlocked',
      storyPill: 'Fast Atomic Injection',
      storyHeading: 'Restore All Mods & Launch Story Mode',
      storyDesc: 'Ready for Story Mode? Click "Restore All Mods" to re-inject all your suits, vehicles, and trainers with automatic dependency verification.',
      storyImgCap: 'Real screenshot in Modded Mode: shows active mod count and instant Story Mode launch',
      archTitle: 'How the Vanilla Whitelist Isolation Works',
      archDesc: 'AuraMod Agent maintains an immutable whitelist of official GTA V files. Any foreign DLL, ASI, or script folder is instantly detected and safely stashed before BattlEye runs.',
      galleryTitle: 'Complete App Screenshot Gallery',
      gallerySub: 'Click any image to inspect every real screen of AuraMod Agent in full resolution.',
      gal0Title: '1. Main Dashboard (Modded Story Active)',
      gal0Desc: 'Live game status, Online/Story master cards, and the 1-Click Autonomous Injector with quick mod ideas.',
      gal1Title: '2. 100% Safe Online Mode',
      gal1Desc: 'After Panic Clean, the header badge turns green and Play Online unlocks with zero foreign files left behind.',
      gal2Title: '3. Smart Mod Variant Picker',
      gal2Desc: 'Typing "wings" or "superman" presents visual styles, feature tags, and in-game hotkeys for instant install.',
      gal3Title: '4. Advanced Settings, Diagnostics & Logs',
      gal3Desc: '5 integrated tabs: Game Folder auto-detect, Installed Mods, Online Safety, Health Diagnostics, and Audit History.',
      gal4Title: '5. Full Bilingual Support (AR / EN)',
      gal4Desc: 'Switch instantaneously between Arabic (RTL) and English (LTR) with no restart required.',
      aiPill: '100% Autonomous — Zero Manual Setup',
      aiTitle: '1-Click Autonomous Mod Injector',
      aiDesc: 'Type any mod name in Arabic or English (Superman, Wings, Water Walk, Batman, Menyoo, Zombies). The Smart Agent resolves dependencies, injects every file, and displays exact in-game controls.',
      catAll: 'All',
      catWings: '🦅 Wings & Flight',
      catHeroes: '🦸‍♂️ Superheroes',
      catWater: '🌊 Walk & Drive on Water',
      catGameplay: '📋 Menyoo & Zombies',
      stepsTitle: 'Get Started in 4 Simple Steps',
      stepsSub: 'Built to be effortless even if it is your first time modding GTA V.',
      step1Title: 'Launch & Auto-Detect GTA V',
      step1Desc: 'Open AuraMod Agent.exe. It scans Windows Registry for Steam, Epic Games, and Rockstar Launcher automatically.',
      step2Title: 'Pick or Type Any Mod',
      step2Desc: 'Click a quick mod idea or type a mod name, pick your favorite style, and let the agent install everything automatically.',
      step3Title: 'Play Story Mode with Hotkeys',
      step3Desc: 'Click Play Story and use the exact in-game hotkeys displayed on the success card.',
      step4Title: '1-Click Clean Before GTA Online',
      step4Desc: 'Before going online, click Purge All Mods. Once the green Online Safe badge appears, launch GTA Online worry-free.',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Will this get me banned in GTA Online?',
      faq1A: 'No. Using "Purge All Mods" removes all DLLs, ASI plugins, and scripts and verifies the game directory against the official vanilla whitelist before allowing GTA Online to launch.',
      faq2Q: 'Do I need to install ScriptHookV manually?',
      faq2A: 'Never. The built-in Dependency Resolver automatically detects and injects required loaders for every mod.',
      faq3Q: 'Are my mods deleted permanently when I clean for Online?',
      faq3A: 'No — they are safely stashed in your local vault. One click on "Restore All Mods" brings everything right back for Story Mode.',
      faq4Q: 'Which GTA V PC versions are supported?',
      faq4A: 'Steam, Epic Games Store, and Rockstar Games Launcher on Windows.',
      shareCardTitle: 'Share This Guide With Friends',
      shareCardDesc: 'This site is live on the public web and works from any device or network — copy the link or send it on WhatsApp.',
      copyLinkBtn: 'Copy Website Link',
      whatsappBtn: 'Share on WhatsApp',
      footerCopy: 'GTA ModVault (AuraMod Agent) — GTA V Mod Manager & Zero-Trace Online Safe Engine.',
      footerNote: 'For Single-Player Story Mode only — always run Zero-Trace Clean before entering GTA Online.',
      copiedMsg: 'Link copied! You can send it to anyone now.'
    }
  };

  let currentLang = 'ar';
  let currentFilter = 'all';
  let lightboxIndex = 0;

  const modsGrid = document.getElementById('modsGrid');
  const langToggle = document.getElementById('langToggle');
  const langToggleText = document.getElementById('langToggleText');
  const toastEl = document.getElementById('toast');
  const dialog = document.getElementById('lightboxDialog');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const whatsappBtn = document.getElementById('whatsappShareBtn');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  function renderMods() {
    const items = currentFilter === 'all'
      ? MODS_DATA
      : MODS_DATA.filter(m => m.category === currentFilter);

    modsGrid.innerHTML = items.map(mod => {
      const title = currentLang === 'ar' ? mod.titleAr : mod.titleEn;
      const badge = currentLang === 'ar' ? mod.badgeAr : mod.badgeEn;
      const desc = currentLang === 'ar' ? mod.descAr : mod.descEn;
      const hotkey = currentLang === 'ar' ? mod.hotkeyAr : mod.hotkeyEn;
      return `
        <article class="mod-card">
          <div class="mod-card-head">
            <h3>${title}</h3>
            <span class="mod-badge">${badge}</span>
          </div>
          <p>${desc}</p>
          <div class="mod-hotkey">🎮 ${hotkey}</div>
        </article>
      `;
    }).join('');
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    langToggleText.textContent = lang === 'ar' ? 'English' : 'عربي';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    updateWhatsAppLink();
    renderMods();
    if (dialog.open) renderLightbox();
  }

  function updateWhatsAppLink() {
    const url = window.location.href;
    const text = currentLang === 'ar'
      ? `شاهد شرح برنامج GTA ModVault (AuraMod Agent) لتركيب مودات جراند 5 بضغطة زر والدخول للأونلاين بأمان 100%: ${url}`
      : `Check out GTA ModVault (AuraMod Agent) — 1-Click GTA V Mod Manager with 100% Safe Online Mode: ${url}`;
    whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  async function shareSite() {
    const url = window.location.href;
    const title = 'GTA ModVault (AuraMod Agent)';
    const text = currentLang === 'ar'
      ? 'شرح كامل ومصور لبرنامج مودات جراند 5 الآمن للأونلاين'
      : 'Complete illustrated guide to GTA ModVault (AuraMod Agent)';

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast(I18N[currentLang].copiedMsg);
    } catch {
      showToast(url);
    }
  }

  // Lightbox
  function renderLightbox() {
    const item = GALLERY_ITEMS[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = currentLang === 'ar' ? item.titleAr : item.titleEn;
    lightboxTitle.textContent = currentLang === 'ar' ? item.titleAr : item.titleEn;
    lightboxDesc.textContent = currentLang === 'ar' ? item.descAr : item.descEn;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${GALLERY_ITEMS.length}`;
  }

  function openLightbox(index) {
    lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderLightbox();
    dialog.showModal();
  }

  document.querySelectorAll('[data-lightbox-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.getAttribute('data-lightbox-index')));
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', () => dialog.close());
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderLightbox();
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % GALLERY_ITEMS.length;
    renderLightbox();
  });

  // Light-dismiss on backdrop click
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });

  document.addEventListener('keydown', e => {
    if (!dialog.open) return;
    if (e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex + (currentLang === 'ar' ? 1 : -1) + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      renderLightbox();
    } else if (e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + (currentLang === 'ar' ? -1 : 1) + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      renderLightbox();
    }
  });

  // Mode Switcher
  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-mode');
      document.querySelectorAll('.mode-tab').forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.getElementById('modePanelOnline').classList.toggle('is-hidden', mode !== 'online');
      document.getElementById('modePanelStory').classList.toggle('is-hidden', mode !== 'story');
    });
  });

  // Mod Filter Chips
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      currentFilter = chip.getAttribute('data-filter');
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('is-active', c === chip));
      renderMods();
    });
  });

  // Language & Share events
  langToggle.addEventListener('click', () => applyLanguage(currentLang === 'ar' ? 'en' : 'ar'));
  document.getElementById('headerShareBtn').addEventListener('click', shareSite);
  document.getElementById('copyLinkBtn').addEventListener('click', shareSite);

  // Init
  renderMods();
  updateWhatsAppLink();
})();
