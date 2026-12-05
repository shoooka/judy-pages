/* Judy Marketing - productive families page. Built 2026-12-05. Source: productive-families/site */
(function(){
/* Page words (Arabic, no shadda). One source: build.mjs writes the Salla page body from it AND bundles it into pf.js. */
var PF_COPY = {
  h1: 'نصمم متجرك على سلة مجانًا دعمًا للأسر المنتجة',
  h1Mark: 'مجانًا',
  lead: 'تبيع من البيت وما عندك متجر؟ جودي ماركتينج تصمم متجرك على سلة مجانًا وتسلمه لك جاهز للبيع، ومتجرك يدخل دليل متاجر الأسر المنتجة.',
  ctaDesign: 'قدم على التصميم المجاني',
  ctaDir: 'تصفح دليل المتاجر',
  facts: ['التسجيل في الدليل مجاني', 'عندك متجر؟ أضفه للدليل'],

  howTitle: 'من طلبك لين متجرك يبيع، أربع خطوات',
  steps: [
    ['تقدم على الطلب', 'تعبي النموذج تحت باسم مشروعك ورقم الواتساب.'],
    ['نتواصل معك', 'نسألك عن منتجاتك وشكل المتجر اللي تبيه.'],
    ['نجهز متجرك', 'نركب القالب ونرتب الأقسام ونضيف أول منتجاتك.'],
    ['تستلم وتبيع', 'متجرك جاهز، ويظهر في الدليل وفي تطبيق جودي.']
  ],

  yesTitle: 'وش يشمل التصميم المجاني',
  yes: ['تركيب قالب يناسب منتجاتك', 'ترتيب الأقسام والصفحات الأساسية', 'إضافة أول منتجاتك بصورها وأسعارها', 'متجرك في دليل الأسر المنتجة وتطبيق جودي'],
  condTitle: 'قبل ما تقدم',
  cond: ['نصمم 10 متاجر كل شهر لين نكمل 50 أسرة، والأسبق أول', 'اشتراك سلة على صاحب المتجر', 'الإضافات اللي برا الباقة لها سعرها', 'بعد التسليم نطلب منك تقييمك للخدمة'],

  dirTitle: 'دليل متاجر الأسر المنتجة',
  dirSub: 'متاجر من البيت راجعناها، تواصل معهم مباشرة.',
  dirBody: 'الدليل مجاني لكل أسرة منتجة عندها متجر أو حساب تبيع منه، على سلة أو غيرها. نراجع كل متجر قبل ما يظهر، وتلقاه هنا وفي تطبيق جودي ماركتينج.',
  all: 'الكل',
  cats: ['حلويات', 'قهوة وتمور', 'أكلات بيتية', 'عطور وبخور', 'ملابس وتطريز', 'عناية', 'أخرى'],
  loading: 'نجهز لك المتاجر...',
  loadFail: 'ما قدرنا نعرض المتاجر الحين، جرب تحدث الصفحة بعد شوي.',
  visit: 'تصفح المتجر',
  waStore: 'واتساب المتجر',
  codeLabel: 'كود خصم',
  more: 'تصفح متاجر أكثر',
  emptyTitle: 'الدليل جديد، وأول المتاجر تنضاف بعد المراجعة',
  emptyText: 'عندك متجر من البيت؟ أضفه الحين مجانًا، وخل متجرك من أول المتاجر اللي تظهر هنا وفي تطبيق جودي.',
  emptyBtn: 'أضف متجرك',
  catEmpty: 'ما فيه متاجر في هالقسم للحين.',

  joinTitle: 'قدم الحين، واختار طلبك',
  joinSub: 'نفس النموذج للطلبين، ونرد عليك على الواتساب.',
  joinBody: 'اختار «أبي التصميم المجاني» لو تبينا نصمم متجرك على سلة، أو «عندي متجر وأبي أضيفه للدليل» لو متجرك جاهز. التسجيل في الدليل مجاني.',
  typeDesign: 'أبي التصميم المجاني',
  typeList: 'عندي متجر وأبي أضيفه للدليل',
  fName: 'اسم المشروع', fNamePh: 'مثال: معمول أم سارة',
  fCat: 'وش تبيع',
  fCity: 'المدينة', fCityPh: 'مثال: الرياض',
  fWa: 'رقم الواتساب', fWaPh: '05xxxxxxxx',
  fLinkD: 'حسابك في انستقرام أو أي رابط لشغلك', fLinkL: 'رابط متجرك',
  fLinkHelpL: 'رابط متجرك على سلة أو غيرها، أو حسابك في انستقرام.',
  fAboutD: 'حدثنا عن منتجاتك', fAboutDPh: 'وش تبيع، وكم منتج تقريبًا، وتبيع من متى',
  fAboutL: 'نبذة قصيرة عن متجرك', fAboutLPh: 'مثال: معمول وحلا بيتي طازج، توصيل داخل مكة',
  fCode: 'كود خصم لعملاء الدليل', fCodePh: 'مثال: JUDY10',
  fLogo: 'شعار متجرك', fLogoPick: 'اختار صورة الشعار', fLogoHint: 'صورة مربعة تطلع أحلى', fLogoDone: 'تم اختيار الشعار',
  optional: '(اختياري)',
  consentD: 'بإرسال الطلب توافق إننا نتواصل معك على الواتساب بخصوص طلبك.',
  consentL: 'بإرسال الطلب توافق إننا نعرض اسم متجرك ورابطه ورقم الواتساب في الدليل بعد المراجعة.',
  send: 'أرسل طلبي', sending: 'نرسل طلبك...',
  eName: 'اكتب اسم مشروعك', eCity: 'اكتب مدينتك', eWa: 'اكتب رقم واتساب يبدأ بـ 05 ومن 10 أرقام',
  eLink: 'اكتب الرابط كامل، يبدأ بـ https://', eLinkReq: 'اكتب رابط متجرك', eAbout: 'حدثنا باختصار عن منتجاتك',
  eSave: 'ما وصل الطلب، جرب مرة ثانية أو راسلنا على الواتساب.', eFix: 'فيه خانات تحتاج تعديل، راجعها تحت.',
  doneDTitle: 'وصل طلبك، الله يوفقك',
  doneDText: 'نراجع طلبك ونتواصل معك على الواتساب بإذن الله. نصمم 10 متاجر كل شهر لين نكمل 50 أسرة، والأسبق أول.',
  doneLTitle: 'وصل متجرك للمراجعة',
  doneLText: 'نراجع متجرك، وبعد الموافقة يظهر في الدليل هنا وفي تطبيق جودي.',
  doneWa: 'راسلنا على الواتساب', doneAgain: 'أرسل طلب ثاني',
  waHello: 'السلام عليكم، أنا من الأسر المنتجة وعندي سؤال عن التصميم المجاني',

  faqTitle: 'أسئلة عن التصميم المجاني والدليل',
  faq: [
    ['التصميم مجاني فعلًا؟', 'إيه، تصميم المتجر وترتيبه مجاني للأسر المنتجة اللي ينقبل طلبها. اشتراك سلة على صاحب المتجر.'],
    ['ليش الأماكن محدودة؟', 'عشان نعطي كل متجر حقه في الجودة، نصمم 10 متاجر كل شهر لين نكمل 50 أسرة. الأسبق أول، واللي ما يلحق في شهره ينضاف للشهر اللي بعده.'],
    ['عندي متجر جاهز، أقدر أضيفه للدليل؟', 'أكيد، اختار «عندي متجر وأبي أضيفه للدليل» في النموذج، ونراجعه ويظهر في الدليل مجانًا.'],
    ['الدليل لمتاجر سلة بس؟', 'لا، أي أسرة منتجة عندها متجر له رابط، على سلة أو غيرها أو حساب انستقرام، تقدر تضيفه.'],
    ['متى أستلم متجري؟', 'نتفق معك على الموعد في أول تواصل على الواتساب، حسب عدد منتجاتك.']
  ],

  credits: 'صور المنتجات من ويكيميديا كومنز:',
  photos: [
    { by: 'روتانا', lic: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ma%27amoul_Filled_with_Dates_and_Nuts.jpg', alt: 'معمول محشي بالتمر والمكسرات' },
    { by: 'Abdulla Al Muhairi', lic: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:A_dallah_of_Arabic_coffee.jpg', alt: 'دلة قهوة عربية' }
  ],

  seo: {
    title: 'تصميم متجر سلة مجاني للأسر المنتجة ودليل متاجرهم - جودي ماركتينج',
    desc: 'جودي ماركتينج تصمم متجر سلة مجاني للأسر المنتجة، وتعرض متجرك في دليل متاجر الأسر المنتجة. قدم طلبك أو أضف متجرك للدليل مجانًا.',
    service: 'تصميم متجر سلة مجاني للأسر المنتجة'
  }
};

var PF_CSS="body.pf-page .pf-hidden-host { display: none !important; }\nbody.pf-page .mobile-page-title { display: none !important; }\nbody.pf-page #main-content > .container { max-width: none !important; padding-left: 0 !important; padding-right: 0 !important; width: 100% !important; }\n#pf-app {\n--navy: #191744; --v: #5b47d6; --v2: #7b5cf0; --vd: #4e3bc9; --lav: #f1efff; --lav2: #f7f6ff; --line: #e6e2fb; --line2: #cfc6fb;\n--gold: #f5b301; --goldbg: #fff4d1; --gold-d: #7a5200;\n--ink: #191744; --ink2: #55527e; --ok: #12805c; --okbg: #e6f6ef; --bad: #b42318; --badbg: #fdecea; --wa: #13804a; --wad: #0e6b3d;\n--r-m: 16px; --r-l: 24px;\n--sh: 0 1px 2px rgba(25, 23, 68, .06), 0 8px 24px -8px rgba(25, 23, 68, .14);\n--sh-up: 0 2px 4px rgba(25, 23, 68, .06), 0 16px 32px -10px rgba(25, 23, 68, .22);\n--ease: cubic-bezier(.16, 1, .3, 1);\nfont-family: 'Almarai', system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;\ncolor: var(--ink); font-size: 16px; line-height: 1.7; text-align: start; direction: rtl;\n-webkit-font-smoothing: antialiased; background: #fff; overflow-x: clip;\n}\n#pf-app *, #pf-app *::before, #pf-app *::after { box-sizing: border-box; }\n#pf-app :where(h1, h2, h3, p, ul, ol, figure, fieldset, legend) { margin: 0; padding: 0; }\n#pf-app :where(ul, ol) { list-style: none; }\n#pf-app [hidden] { display: none !important; }\n#pf-app a { color: inherit; text-decoration: none; }\n#pf-app img { display: block; max-width: 100%; height: auto; }\n#pf-app :where(input, select, textarea, button) { font: inherit; color: inherit; margin: 0; }\n#pf-app ::selection { background: #ddd4ff; color: var(--navy); }\n#pf-app :focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; border-radius: 8px; }\n#pf-app .pf-num { font-variant-numeric: tabular-nums; }\n#pf-app .pf-sr { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }\n#pf-app .pf-wrap { width: min(1200px, 100% - 32px); margin-inline: auto; }\n#pf-app section { padding: 88px 0; }\n#pf-app h2 { font-size: clamp(26px, 3vw, 38px); line-height: 1.3; font-weight: 800; text-wrap: balance; color: inherit; }\n#pf-app .pf-ic { display: inline-flex; width: 20px; height: 20px; flex: none; }\n#pf-app .pf-ic.s { width: 16px; height: 16px; }\n#pf-app .pf-ic svg { width: 100%; height: 100%; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }\n#pf-app .pf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 22px; border-radius: 12px; font-weight: 700; font-size: 15px; border: 0; cursor: pointer; text-decoration: none; white-space: nowrap; transition: transform .18s var(--ease), box-shadow .25s var(--ease), background-color .2s, border-color .2s; }\n#pf-app .pf-btn:hover { transform: translateY(-2px); }\n#pf-app .pf-btn:active { transform: translateY(0) scale(.97); transition-duration: .08s; }\n#pf-app .pf-btn-p { background: var(--v); color: #fff; box-shadow: 0 8px 18px -6px rgba(91, 71, 214, .55); }\n#pf-app .pf-btn-p:hover { background: var(--vd); box-shadow: 0 12px 24px -8px rgba(91, 71, 214, .6); }\n#pf-app .pf-btn-o { background: #fff; color: var(--navy); border: 1.5px solid var(--line); }\n#pf-app .pf-btn-o:hover { border-color: var(--line2); }\n#pf-app .pf-btn-wa { background: var(--wa); color: #fff; }\n#pf-app .pf-btn-wa:hover { background: var(--wad); }\n#pf-app .pf-btn-sm { min-height: 44px; padding: 0 14px; font-size: 14px; border-radius: 10px; }\n#pf-app .pf-btn[disabled] { opacity: .6; cursor: progress; transform: none; }\n#pf-app .pf-hero { padding: 56px 0 72px; background: linear-gradient(180deg, var(--lav2), #fff); }\n#pf-app .pf-hero .pf-wrap { display: grid; grid-template-columns: 1.1fr .9fr; gap: 40px; align-items: center; }\n#pf-app .pf-h1 { font-size: clamp(34px, 5vw, 60px); line-height: 1.2; font-weight: 800; letter-spacing: -.01em; text-wrap: balance; color: var(--navy); margin: 0; }\n#pf-app .pf-h1 em { font-style: normal; color: var(--v); position: relative; white-space: nowrap; z-index: 0; }\n#pf-app .pf-h1 em::after { content: \"\"; position: absolute; inset: auto 0 .06em; height: .22em; background: var(--gold); opacity: .55; z-index: -1; border-radius: 4px; }\n#pf-app .pf-lead { font-size: 18px; color: var(--ink2); margin-top: 16px; max-width: 48ch; }\n#pf-app .pf-acts { display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap; }\n#pf-app .pf-facts { display: flex; gap: 10px 22px; flex-wrap: wrap; margin-top: 24px; font-size: 14px; font-weight: 700; }\n#pf-app .pf-facts li { display: inline-flex; align-items: center; gap: 6px; }\n#pf-app .pf-facts .pf-ic { color: var(--ok); }\n#pf-app .pf-stage { position: relative; aspect-ratio: 1 / 1; max-width: 500px; justify-self: center; width: 100%; }\n#pf-app .pf-stage .pf-disc { position: absolute; inset: 6%; border-radius: 50%; background: var(--v); }\n#pf-app .pf-stage .pf-ring { position: absolute; inset: 0; border-radius: 50%; border: 2px dashed var(--line2); }\n#pf-app .pf-stage .pf-judy { position: absolute; inset: auto 0 0 0; margin-inline: auto; width: 78%; filter: drop-shadow(0 24px 28px rgba(25, 23, 68, .3)); }\n#pf-app .pf-tile { position: absolute; width: 30%; aspect-ratio: 1; border-radius: 20px; overflow: hidden; border: 5px solid #fff; box-shadow: var(--sh-up); background: var(--lav); }\n#pf-app .pf-tile img { width: 100%; height: 100%; object-fit: cover; }\n#pf-app .pf-t1 { top: 2%; right: -2%; }\n#pf-app .pf-t2 { bottom: 8%; left: -4%; }\n#pf-app .pf-how { background: var(--navy); color: #fff; }\n#pf-app .pf-how h2 { max-width: 22ch; }\n#pf-app .pf-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 40px; position: relative; }\n#pf-app .pf-steps::before { content: \"\"; position: absolute; top: 27px; right: 28px; left: 28px; height: 2px; background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .25) 0 8px, transparent 8px 16px); }\n#pf-app .pf-st { position: relative; }\n#pf-app .pf-st b { width: 56px; height: 56px; border-radius: 50%; background: var(--gold); color: var(--navy); display: grid; place-items: center; font-size: 20px; font-weight: 800; box-shadow: 0 0 0 8px var(--navy); }\n#pf-app .pf-st h3 { font-size: 18px; margin-top: 18px; font-weight: 800; color: #fff; }\n#pf-app .pf-st p { color: #cfcdea; font-size: 15px; margin-top: 6px; }\n#pf-app .pf-deal .pf-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }\n#pf-app .pf-box { border-radius: var(--r-l); padding: 32px; border: 1px solid var(--line); }\n#pf-app .pf-box h2 { font-size: 22px; display: flex; align-items: center; gap: 10px; }\n#pf-app .pf-box ul { margin-top: 18px; display: flex; flex-direction: column; gap: 12px; }\n#pf-app .pf-box li { display: flex; gap: 10px; align-items: flex-start; }\n#pf-app .pf-box li .pf-ic { margin-top: 4px; }\n#pf-app .pf-yes { background: var(--lav); }\n#pf-app .pf-yes li .pf-ic { color: var(--ok); }\n#pf-app .pf-cond li .pf-ic, #pf-app .pf-box h2 .pf-ic { color: var(--v); }\n#pf-app .pf-dir { padding-top: 24px; }\n#pf-app .pf-dir-head { display: flex; justify-content: space-between; align-items: end; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }\n#pf-app .pf-dir-head p { color: var(--ink2); margin-top: 6px; }\n#pf-app .pf-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }\n#pf-app .pf-chip { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1.5px solid var(--line); background: #fff; font-size: 14px; font-weight: 700; cursor: pointer; transition: background-color .2s, border-color .2s, color .2s, transform .18s var(--ease); }\n#pf-app .pf-chip:hover { border-color: var(--line2); transform: translateY(-1px); }\n#pf-app .pf-chip[aria-pressed=\"true\"] { background: var(--navy); border-color: var(--navy); color: #fff; }\n#pf-app .pf-chip small { font-size: 12px; opacity: .7; }\n#pf-app .pf-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }\n#pf-app .pf-card { display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: var(--r-m); overflow: hidden; transition: transform .25s var(--ease), box-shadow .3s var(--ease); }\n#pf-app .pf-card:hover { transform: translateY(-2px); box-shadow: var(--sh-up); }\n#pf-app .pf-card .pf-ph { aspect-ratio: 4 / 3; background: var(--lav); display: grid; place-items: center; overflow: hidden; }\n#pf-app .pf-card .pf-ph img { width: 100%; height: 100%; object-fit: contain; padding: 18px; }\n#pf-app .pf-card .pf-ph .pf-letter { width: 76px; height: 76px; border-radius: 50%; background: var(--v); color: #fff; display: grid; place-items: center; font-size: 34px; font-weight: 800; }\n#pf-app .pf-card .pf-bd { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 6px; flex: 1; }\n#pf-app .pf-card h3 { font-size: 17px; font-weight: 800; line-height: 1.4; }\n#pf-app .pf-meta { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 13px; color: var(--ink2); }\n#pf-app .pf-meta span { display: inline-flex; align-items: center; gap: 4px; }\n#pf-app .pf-about { font-size: 14px; color: var(--ink2); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n#pf-app .pf-tag { align-self: flex-start; display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: var(--goldbg); color: var(--gold-d); }\n#pf-app .pf-card .pf-ft { display: flex; gap: 8px; margin-top: auto; padding-top: 10px; }\n#pf-app .pf-card .pf-ft .pf-btn { flex: 1; }\n#pf-app .pf-card .pf-ft .pf-btn-wa { flex: 0 0 48px; padding: 0; }\n#pf-app .pf-more { display: flex; justify-content: center; margin-top: 24px; }\n#pf-app .pf-empty { border: 1.5px dashed var(--line2); border-radius: var(--r-l); background: var(--lav2); padding: 36px 28px; display: grid; grid-template-columns: auto 1fr auto; gap: 24px; align-items: center; }\n#pf-app .pf-empty img { width: 120px; }\n#pf-app .pf-empty h3 { font-size: 20px; font-weight: 800; }\n#pf-app .pf-empty p { color: var(--ink2); margin-top: 4px; }\n#pf-app .pf-loading { color: var(--ink2); padding: 24px 0; }\n#pf-app .pf-join { background: var(--lav2); }\n#pf-app .pf-join .pf-wrap { max-width: 760px; }\n#pf-app .pf-join-head { text-align: center; }\n#pf-app .pf-join-head p { color: var(--ink2); margin-top: 8px; }\n#pf-app .pf-form { margin-top: 28px; background: #fff; border: 1px solid var(--line); border-radius: var(--r-l); padding: 32px; box-shadow: var(--sh); display: flex; flex-direction: column; gap: 18px; }\n#pf-app .pf-seg { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: var(--lav); padding: 6px; border-radius: 14px; border: 0; }\n#pf-app .pf-seg label { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; border-radius: 10px; font-weight: 700; font-size: 14px; cursor: pointer; text-align: center; padding: 6px 10px; color: var(--ink2); transition: background-color .2s, box-shadow .2s, color .2s; }\n#pf-app .pf-seg input { position: absolute; opacity: 0; pointer-events: none; }\n#pf-app .pf-seg label:has(input:checked) { background: #fff; box-shadow: var(--sh); color: var(--navy); }\n#pf-app .pf-seg label:has(input:focus-visible) { outline: 3px solid var(--gold); outline-offset: 2px; }\n#pf-app .pf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }\n#pf-app .pf-field { display: flex; flex-direction: column; gap: 6px; }\n#pf-app .pf-field > label { font-size: 14px; font-weight: 700; }\n#pf-app .pf-field > label small { font-weight: 400; color: var(--ink2); }\n#pf-app .pf-field .pf-help { font-size: 12.5px; color: var(--ink2); }\n#pf-app .pf-in { min-height: 50px; border: 1.5px solid var(--line); border-radius: 12px; padding: 0 14px; font-size: 16px; background: #fff; width: 100%; transition: border-color .2s, box-shadow .2s; -webkit-appearance: none; appearance: none; }\n#pf-app select.pf-in { background: #fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2355527e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\") no-repeat left 14px center / 18px 18px; padding-left: 42px; }\n#pf-app textarea.pf-in { padding: 12px 14px; min-height: 104px; resize: vertical; line-height: 1.6; }\n#pf-app .pf-in::placeholder { color: #7a77a0; }\n#pf-app .pf-in:focus { outline: none; border-color: var(--v2); box-shadow: 0 0 0 4px rgba(123, 92, 240, .15); }\n#pf-app .pf-field.is-bad .pf-in { border-color: var(--bad); }\n#pf-app .pf-err { font-size: 13px; color: var(--bad); font-weight: 700; }\n#pf-app .pf-upl { position: relative; display: flex; align-items: center; gap: 12px; min-height: 56px; border: 1.5px dashed var(--line2); border-radius: 12px; padding: 8px 14px; background: var(--lav2); cursor: pointer; font-weight: 700; font-size: 14px; transition: border-color .2s; }\n#pf-app .pf-upl:hover { border-color: var(--v2); }\n#pf-app .pf-upl input { position: absolute; opacity: 0; width: 1px; height: 1px; }\n#pf-app .pf-upl:has(input:focus-visible) { outline: 3px solid var(--gold); outline-offset: 2px; }\n#pf-app .pf-upl small { font-weight: 400; color: var(--ink2); }\n#pf-app .pf-upl img { width: 40px; height: 40px; object-fit: contain; border-radius: 8px; background: #fff; }\n#pf-app .pf-hp { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); opacity: 0; pointer-events: none; }\n#pf-app .pf-send { width: 100%; }\n#pf-app .pf-note { font-size: 13px; color: var(--ink2); text-align: center; }\n#pf-app .pf-msg { border-radius: 12px; padding: 12px 14px; font-weight: 700; font-size: 14px; }\n#pf-app .pf-msg.is-bad { background: var(--badbg); color: var(--bad); }\n#pf-app .pf-done { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; }\n#pf-app .pf-done .pf-ok { width: 64px; height: 64px; border-radius: 50%; background: var(--okbg); color: var(--ok); display: grid; place-items: center; }\n#pf-app .pf-done .pf-ok .pf-ic { width: 32px; height: 32px; }\n#pf-app .pf-done h3 { font-size: 22px; font-weight: 800; }\n#pf-app .pf-done p { color: var(--ink2); max-width: 44ch; }\n#pf-app .pf-done .pf-acts { justify-content: center; margin-top: 8px; }\n#pf-app .pf-faq { max-width: 860px; margin-top: 20px; }\n#pf-app .pf-faq details { border-bottom: 1px solid var(--line); }\n#pf-app .pf-faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0; font-weight: 800; font-size: 17px; min-height: 44px; }\n#pf-app .pf-faq summary::-webkit-details-marker { display: none; }\n#pf-app .pf-faq summary .pf-ic { transition: transform .3s var(--ease); color: var(--v); }\n#pf-app .pf-faq details[open] summary .pf-ic { transform: rotate(45deg); }\n#pf-app .pf-faq details p { padding: 0 0 20px; color: var(--ink2); max-width: 68ch; }\n#pf-app .pf-faq-sec { padding-top: 72px; }\n#pf-app .pf-credits { font-size: 12px; color: var(--ink2); padding: 0 0 32px; }\n#pf-app .pf-credits a { text-decoration: underline; text-underline-offset: 2px; }\n@keyframes pf-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }\n#pf-app .pf-enter > * { animation: pf-enter .8s var(--ease) both; }\n#pf-app .pf-enter > *:nth-child(2) { animation-delay: .08s; }\n#pf-app .pf-enter > *:nth-child(3) { animation-delay: .16s; }\n#pf-app .pf-enter > *:nth-child(4) { animation-delay: .24s; }\n#pf-app .pf-cards-in > * { animation: pf-enter .6s var(--ease) both; }\n@media (prefers-reduced-motion: reduce) {\n#pf-app *, #pf-app *::before, #pf-app *::after { animation: none !important; transition: none !important; }\n}\n@media (max-width: 1000px) { #pf-app .pf-grid { grid-template-columns: repeat(3, 1fr); } }\n@media (max-width: 900px) {\n#pf-app .pf-hero .pf-wrap, #pf-app .pf-deal .pf-wrap { grid-template-columns: 1fr; }\n#pf-app .pf-stage { max-width: 360px; }\n#pf-app .pf-steps { grid-template-columns: 1fr 1fr; gap: 32px; }\n#pf-app .pf-steps::before { display: none; }\n#pf-app .pf-empty { grid-template-columns: 1fr; text-align: center; justify-items: center; }\n}\n@media (max-width: 600px) {\n#pf-app section { padding: 64px 0; }\n#pf-app .pf-hero { padding-top: 32px; }\n#pf-app .pf-t2 { left: 0; bottom: 4%; }\n#pf-app .pf-t1 { right: 0; }\n#pf-app .pf-acts .pf-btn { width: 100%; }\n#pf-app .pf-btn { white-space: normal; }\n#pf-app .pf-steps { grid-template-columns: 1fr; }\n#pf-app .pf-grid { grid-template-columns: 1fr 1fr; gap: 12px; }\n#pf-app .pf-card .pf-bd { padding: 12px; }\n#pf-app .pf-card h3 { font-size: 15px; }\n#pf-app .pf-card .pf-ft { flex-direction: column; }\n#pf-app .pf-card .pf-ft .pf-btn-wa { flex: 1 1 auto; padding: 0 14px; }\n#pf-app .pf-row { grid-template-columns: 1fr; }\n#pf-app .pf-box, #pf-app .pf-form { padding: 22px; }\n#pf-app .pf-seg { grid-template-columns: 1fr; }\n}";
/* JUDY - PRODUCTIVE FAMILIES page (صفحة الأسر المنتجة) on judymarketing.com.
   Source: D:/Claude/Stores/clients/judymarketing.com/productive-families/site/ (build.mjs bundles copy.js + pf.css + this file).
   Reads approved stores from the app's Firestore (judy-marketing-app, collection stores) and sends:
     - listing  -> stores      {.., kind:'family', status:'pending'}  (shown after Judy approves it in /admin)
     - design   -> freeDesign  {name, cat, city, wa, about, link}     (write-only for the public)
   Globals the loader may set: PF_PAGES {pageId:true}, PF_ASSETS (image base URL), PF_HARNESS, PF_MOCK (local tests). */
(function () {
  'use strict';
  if (window.__pfLoaded) return; window.__pfLoaded = true;
  var C = PF_COPY;
  var CFG = {
    wa: '966552261549',
    fb: { apiKey: 'AIzaSyCKzCUYZq5yJMjQT3KdEKpbfGbCE2FD7uA', projectId: 'judy-marketing-app' },
    assets: window.PF_ASSETS || 'img/',
    pages: window.PF_PAGES || {},
    perPage: 12
  };
  var ICONS = {
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    chat: '<path d="M4 20l1.4-4A8 8 0 1 1 8 18.7z"/><path d="M9 10.5c.5 2 2 3.5 4 4"/>',
    out: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12v8h13v-8"/><path d="M10 20v-4.5h4V20"/>',
    brush: '<path d="M14.5 4.5 19.5 9.5 11 18l-5-5z"/><path d="M6 13c-2 0-3 1.5-3 3.5S2 20 2 20s3.5 0 5-1 2-3 2-3"/>',
    left: '<path d="M14 6l-6 6 6 6"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 16-5-5-9 8.5"/>'
  };

  /* ---------- tiny helpers ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k]; if (v == null || v === false) continue;
      if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'class') e.className = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    (kids || []).forEach(function (c) { if (c == null) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function ic(name, small) { return h('span', { class: 'pf-ic' + (small ? ' s' : ''), 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24">' + ICONS[name] + '</svg>' }); }
  function waUrl(text, phone) { return 'https://wa.me/' + (phone || CFG.wa) + (text ? '?text=' + encodeURIComponent(text) : ''); }
  function img(file, cls, alt, w, hgt, lazy) { return h('img', { class: cls, src: CFG.assets + file, alt: alt || '', width: w, height: hgt, loading: lazy ? 'lazy' : null, decoding: 'async' }); }
  function track(a) {
    try { if (typeof window.clarity !== 'function') window.clarity = function () { (window.clarity.q = window.clarity.q || []).push(arguments); }; window.clarity('event', 'pf_' + a); } catch (e) {}
    try { if (typeof window.gtag === 'function') window.gtag('event', 'pf_page', { pf_action: a }); } catch (e) {}
  }
  function safeUrl(u) { return /^https:\/\/[^\s"'<>]+\.[^\s"'<>]+$/i.test(u || '') ? u : null; }
  function intlWa(w) { return /^05\d{8}$/.test(w || '') ? '966' + w.slice(1) : null; }

  /* ---------- Firestore REST (same database as the app) ---------- */
  var BASE = 'https://firestore.googleapis.com/v1/projects/' + CFG.fb.projectId + '/databases/(default)/documents';
  var KEY = 'key=' + CFG.fb.apiKey;
  function toFields(o) { var f = {}; Object.keys(o).forEach(function (k) { if (o[k] !== undefined && o[k] !== '') f[k] = { stringValue: String(o[k]) }; }); return f; }
  function fromDoc(d) { var f = d.fields || {}, o = { id: d.name.split('/').pop() }; Object.keys(f).forEach(function (k) { var v = f[k]; o[k] = v.stringValue != null ? v.stringValue : (v.timestampValue || v.integerValue || v.booleanValue); }); return o; }
  function newId() { return (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/-/g, ''); }
  var DB = window.PF_MOCK || {
    create: function (col, data) {
      var name = 'projects/' + CFG.fb.projectId + '/databases/(default)/documents/' + col + '/' + newId();
      var body = { writes: [{ update: { name: name, fields: toFields(data) }, currentDocument: { exists: false }, updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }] }] };
      return fetch(BASE + ':commit?' + KEY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { if (!r.ok) throw new Error('save ' + r.status); return true; });
    },
    approved: function () {
      var body = { structuredQuery: { from: [{ collectionId: 'stores' }], where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'approved' } } }, limit: 500 } };
      return fetch(BASE + ':runQuery?' + KEY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { if (!r.ok) throw new Error('load ' + r.status); return r.json(); })
        .then(function (rows) { return rows.filter(function (x) { return x.document; }).map(function (x) { return fromDoc(x.document); }); });
    }
  };
  function shrinkImage(file, size) {
    size = size || 320;
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, size / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        var q = 0.82, out = c.toDataURL('image/webp', q);
        if (out.indexOf('data:image/webp') !== 0) out = c.toDataURL('image/jpeg', q); // old Safari: no WebP encoder
        while (out.length > 170000 && q > 0.4) { q -= 0.1; out = c.toDataURL(out.indexOf('image/webp') > 0 ? 'image/webp' : 'image/jpeg', q); }
        URL.revokeObjectURL(im.src); resolve(out);
      };
      im.onerror = reject;
      im.src = URL.createObjectURL(file);
    });
  }

  /* ---------- sections ---------- */
  function hero(title) {
    var t = title.textContent.trim() || C.h1, i = t.indexOf(C.h1Mark);
    var h1 = h('h1', { class: 'pf-h1' });
    if (i >= 0) { h1.appendChild(document.createTextNode(t.slice(0, i))); h1.appendChild(h('em', { text: C.h1Mark })); h1.appendChild(document.createTextNode(t.slice(i + C.h1Mark.length))); }
    else h1.textContent = t;
    return h('section', { class: 'pf-hero' }, [h('div', { class: 'pf-wrap' }, [
      h('div', { class: 'pf-enter' }, [
        h1,
        h('p', { class: 'pf-lead', text: C.lead }),
        h('div', { class: 'pf-acts' }, [
          h('a', { class: 'pf-btn pf-btn-p', href: '#pf-join', 'data-type': 'design' }, [ic('brush', 1), C.ctaDesign]),
          h('a', { class: 'pf-btn pf-btn-o', href: '#pf-dir' }, [C.ctaDir])
        ]),
        h('ul', { class: 'pf-facts' }, C.facts.map(function (f, n) {
          return h('li', {}, [ic('check', 1), n === 1 ? h('a', { href: '#pf-join', 'data-type': 'list', text: f }) : f]);
        }))
      ]),
      h('div', { class: 'pf-stage', 'aria-hidden': 'true' }, [
        h('div', { class: 'pf-ring' }), h('div', { class: 'pf-disc' }),
        h('div', { class: 'pf-tile pf-t1' }, [img('maamoul.webp', '', '', 320, 320)]),
        h('div', { class: 'pf-tile pf-t2' }, [img('dallah.webp', '', '', 320, 320)]),
        img('judy-painter.webp', 'pf-judy', '', 386, 520)
      ])
    ])]);
  }
  function how() {
    return h('section', { class: 'pf-how' }, [h('div', { class: 'pf-wrap' }, [
      h('h2', { text: C.howTitle }),
      h('ol', { class: 'pf-steps' }, C.steps.map(function (s, n) {
        return h('li', { class: 'pf-st' }, [h('b', { class: 'pf-num', text: String(n + 1) }), h('h3', { text: s[0] }), h('p', { text: s[1] })]);
      }))
    ])]);
  }
  function deal() {
    function box(cls, icon, title, items) {
      return h('div', { class: 'pf-box ' + cls }, [h('h2', {}, [ic(icon), title]), h('ul', {}, items.map(function (x) { return h('li', {}, [ic('check'), x]); }))]);
    }
    return h('section', { class: 'pf-deal' }, [h('div', { class: 'pf-wrap' }, [
      box('pf-yes', 'heart', C.yesTitle, C.yes), box('pf-cond', 'shield', C.condTitle, C.cond)
    ])]);
  }

  /* directory */
  var dirState = { all: null, cat: '', shown: CFG.perPage };
  function isFamily(s) { return s.kind === 'family' || s.cat === 'الأسر المنتجة'; }
  function card(s) {
    var link = safeUrl(s.link), wa = intlWa(s.wa);
    var logo = /^data:image\/(webp|png|jpe?g);base64,/.test(s.logo || '') ? h('img', { src: s.logo, alt: s.name, loading: 'lazy', width: 160, height: 120 }) : h('span', { class: 'pf-letter', 'aria-hidden': 'true', text: (s.name || '؟').trim().charAt(0) });
    return h('li', { class: 'pf-card' }, [
      h('div', { class: 'pf-ph' }, [logo]),
      h('div', { class: 'pf-bd' }, [
        h('h3', { text: s.name }),
        h('div', { class: 'pf-meta' }, [s.city ? h('span', {}, [ic('pin', 1), s.city]) : null, s.cat && s.cat !== 'الأسر المنتجة' ? h('span', { text: s.cat }) : null]),
        s.about ? h('p', { class: 'pf-about', text: s.about }) : null,
        s.code ? h('span', { class: 'pf-tag' }, [ic('tag', 1), C.codeLabel + ': ', h('b', { class: 'pf-num', dir: 'ltr', text: s.code })]) : null,
        h('div', { class: 'pf-ft' }, [
          link ? h('a', { class: 'pf-btn pf-btn-p pf-btn-sm', href: link, target: '_blank', rel: 'ugc nofollow noopener', 'data-act': 'visit' }, [C.visit, ic('out', 1)]) : null,
          wa ? h('a', { class: 'pf-btn pf-btn-wa pf-btn-sm', href: waUrl('', wa), target: '_blank', rel: 'nofollow noopener', 'aria-label': C.waStore + ' ' + s.name, 'data-act': 'store_wa' }, [ic('chat')]) : null
        ])
      ])
    ]);
  }
  function renderDir(box) {
    box.innerHTML = '';
    var list = dirState.all;
    if (list === null) { box.appendChild(h('p', { class: 'pf-loading', role: 'status', text: C.loading })); return; }
    if (list === false) { box.appendChild(h('p', { class: 'pf-loading', role: 'status', text: C.loadFail })); return; }
    if (!list.length) {
      box.appendChild(h('div', { class: 'pf-empty' }, [
        img('judy-heart.webp', '', '', 330, 520, true),
        h('div', {}, [h('h3', { text: C.emptyTitle }), h('p', { text: C.emptyText })]),
        h('a', { class: 'pf-btn pf-btn-p', href: '#pf-join', 'data-type': 'list' }, [ic('store', 1), C.emptyBtn])
      ]));
      return;
    }
    if (list.length >= 6) {
      var counts = {}; list.forEach(function (s) { counts[s.cat] = (counts[s.cat] || 0) + 1; });
      var chips = h('div', { class: 'pf-chips', role: 'group', 'aria-label': C.fCat });
      [''].concat(C.cats).forEach(function (c) {
        var n = c ? (counts[c] || 0) : list.length;
        if (c && !n) return;
        chips.appendChild(h('button', { type: 'button', class: 'pf-chip', 'aria-pressed': String(dirState.cat === c), onclick: function () { dirState.cat = c; dirState.shown = CFG.perPage; renderDir(box); } }, [c || C.all, h('small', { class: 'pf-num', text: String(n) })]));
      });
      box.appendChild(chips);
    }
    var rows = list.filter(function (s) { return !dirState.cat || s.cat === dirState.cat; });
    if (!rows.length) { box.appendChild(h('p', { class: 'pf-loading', text: C.catEmpty })); return; }
    var ul = h('ul', { class: 'pf-grid pf-cards-in' }, rows.slice(0, dirState.shown).map(card));
    box.appendChild(ul);
    if (rows.length > dirState.shown) box.appendChild(h('div', { class: 'pf-more' }, [h('button', { type: 'button', class: 'pf-btn pf-btn-o', onclick: function () { dirState.shown += CFG.perPage; renderDir(box); } }, [C.more])]));
  }
  function dir() {
    var box = h('div', { class: 'pf-dir-list', 'aria-live': 'polite' });
    var sec = h('section', { class: 'pf-dir', id: 'pf-dir' }, [h('div', { class: 'pf-wrap' }, [
      h('div', { class: 'pf-dir-head' }, [h('div', {}, [h('h2', { text: C.dirTitle }), h('p', { text: C.dirSub })])]),
      box
    ])]);
    if (dirState.all && dirState.all.length) renderDir(box);
    else {
      renderDir(box);
      DB.approved().then(function (rows) {
        dirState.all = rows.filter(isFamily).sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });
      }, function () { dirState.all = false; }).then(function () { renderDir(box); });
    }
    return sec;
  }

  /* join form */
  function field(id, label, input, opts) {
    opts = opts || {};
    return h('div', { class: 'pf-field', 'data-f': id, hidden: opts.hidden }, [
      h('label', { for: 'pf-' + id }, [label, opts.optional ? h('small', { text: ' ' + C.optional }) : null]),
      input,
      opts.help ? h('small', { class: 'pf-help', id: 'pf-' + id + '-help', text: opts.help }) : null,
      h('p', { class: 'pf-err', id: 'pf-' + id + '-err', hidden: true })
    ]);
  }
  function join() {
    var type = 'design', logoData = '';
    var f = {
      name: h('input', { class: 'pf-in', id: 'pf-name', name: 'name', placeholder: C.fNamePh, maxlength: 60, autocomplete: 'organization', required: true }),
      cat: h('select', { class: 'pf-in', id: 'pf-cat', name: 'cat' }, C.cats.map(function (c) { return h('option', { value: c, text: c }); })),
      city: h('input', { class: 'pf-in', id: 'pf-city', name: 'city', placeholder: C.fCityPh, maxlength: 40, autocomplete: 'address-level2', required: true }),
      wa: h('input', { class: 'pf-in pf-num', id: 'pf-wa', name: 'wa', inputmode: 'numeric', dir: 'ltr', placeholder: C.fWaPh, maxlength: 20, autocomplete: 'tel-national', required: true }),
      link: h('input', { class: 'pf-in', id: 'pf-link', name: 'link', type: 'url', inputmode: 'url', dir: 'ltr', placeholder: 'https://', maxlength: 200 }),
      about: h('textarea', { class: 'pf-in', id: 'pf-about', name: 'about', maxlength: 300, placeholder: C.fAboutDPh }),
      code: h('input', { class: 'pf-in', id: 'pf-code', name: 'code', dir: 'ltr', placeholder: C.fCodePh, maxlength: 30 }),
      hp: h('input', { name: 'website', tabindex: '-1', autocomplete: 'off' })
    };
    var logoIn = h('input', { type: 'file', id: 'pf-logo', accept: 'image/*' });
    var logoPrev = h('span', { hidden: true }), logoTxt = h('span', { text: C.fLogoPick });
    var logoLbl = h('label', { class: 'pf-upl', for: 'pf-logo' }, [ic('image'), logoPrev, h('span', {}, [logoTxt, h('br'), h('small', { text: C.fLogoHint })]), logoIn]);
    logoIn.addEventListener('change', function () {
      var file = logoIn.files && logoIn.files[0]; if (!file) return;
      shrinkImage(file).then(function (d) {
        logoData = d; logoPrev.innerHTML = ''; logoPrev.appendChild(h('img', { src: d, alt: '' })); logoPrev.hidden = false; logoTxt.textContent = C.fLogoDone;
      }, function () { logoData = ''; });
    });

    var linkLabel = h('span', { text: C.fLinkD }), aboutLabel = h('span', { text: C.fAboutD });
    var rows = {
      link: field('link', linkLabel, f.link, { optional: true }),
      about: field('about', aboutLabel, f.about),
      code: field('code', C.fCode, f.code, { optional: true, hidden: true }),
      logo: h('div', { class: 'pf-field', 'data-f': 'logo', hidden: true }, [h('span', { class: 'pf-field-l', style: 'font-size:14px;font-weight:700' }, [C.fLogo, h('small', { style: 'font-weight:400;color:var(--ink2)', text: ' ' + C.optional })]), logoLbl])
    };
    var seg = h('fieldset', { class: 'pf-seg' }, [h('legend', { class: 'pf-sr', text: C.joinTitle }),
      h('label', {}, [h('input', { type: 'radio', name: 'pf-type', value: 'design', checked: true }), h('span', { text: C.typeDesign })]),
      h('label', {}, [h('input', { type: 'radio', name: 'pf-type', value: 'list' }), h('span', { text: C.typeList })])
    ]);
    var consent = h('p', { class: 'pf-note', text: C.consentD });
    var msg = h('p', { class: 'pf-msg is-bad', role: 'alert', hidden: true });
    var send = h('button', { class: 'pf-btn pf-btn-p pf-send', type: 'submit' }, [C.send]);
    var form = h('form', { class: 'pf-form', novalidate: true }, [
      seg,
      h('div', { class: 'pf-row' }, [field('name', C.fName, f.name), field('cat', C.fCat, f.cat)]),
      h('div', { class: 'pf-row' }, [field('city', C.fCity, f.city), field('wa', C.fWa, f.wa)]),
      rows.link, rows.about, h('div', { class: 'pf-row' }, [rows.code, rows.logo]),
      h('div', { class: 'pf-hp', 'aria-hidden': 'true' }, [f.hp]),
      msg, send, consent
    ]);
    function setType(t) {
      type = t;
      [].forEach.call(seg.querySelectorAll('input'), function (r) { r.checked = r.value === t; });
      var L = t === 'list';
      linkLabel.textContent = L ? C.fLinkL : C.fLinkD;
      rows.link.querySelector('label small').hidden = L;
      var help = rows.link.querySelector('.pf-help');
      if (L && !help) rows.link.insertBefore(h('small', { class: 'pf-help', text: C.fLinkHelpL }), rows.link.querySelector('.pf-err'));
      if (!L && help) help.remove();
      aboutLabel.textContent = L ? C.fAboutL : C.fAboutD;
      var aboutOpt = rows.about.querySelector('label small');
      if (L && !aboutOpt) rows.about.querySelector('label').appendChild(h('small', { text: ' ' + C.optional }));
      if (!L && aboutOpt) aboutOpt.remove();
      f.about.placeholder = L ? C.fAboutLPh : C.fAboutDPh;
      rows.code.hidden = !L; rows.logo.hidden = !L;
      rows.code.parentNode.hidden = !L;
      consent.textContent = L ? C.consentL : C.consentD;
      clearErr();
    }
    seg.addEventListener('change', function (e) { if (e.target.name === 'pf-type') setType(e.target.value); });
    function err(id, text) {
      var row = form.querySelector('[data-f="' + id + '"]'), p = row.querySelector('.pf-err'), inp = row.querySelector('.pf-in');
      row.classList.add('is-bad'); p.textContent = text; p.hidden = false;
      if (inp) { inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', p.id); }
    }
    function clearErr(id) {
      [].forEach.call(form.querySelectorAll(id ? '[data-f="' + id + '"]' : '.pf-field.is-bad'), function (row) {
        row.classList.remove('is-bad'); var p = row.querySelector('.pf-err'); if (p) p.hidden = true;
        var inp = row.querySelector('.pf-in'); if (inp) { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
      });
      msg.hidden = true;
    }
    form.addEventListener('input', function (e) { var row = e.target.closest('.pf-field'); if (row && row.classList.contains('is-bad')) clearErr(row.getAttribute('data-f')); });
    f.wa.addEventListener('blur', function () { // accept +9665..., 9665..., Arabic digits, spaces
      var v = f.wa.value.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); }).replace(/[^\d]/g, '');
      if (/^9665\d{8}$/.test(v)) v = '0' + v.slice(3); else if (/^5\d{8}$/.test(v)) v = '0' + v;
      f.wa.value = v;
    });
    function val() {
      f.wa.dispatchEvent(new Event('blur'));
      var d = { name: f.name.value.trim(), cat: f.cat.value, city: f.city.value.trim(), wa: f.wa.value.trim(), link: f.link.value.trim(), about: f.about.value.trim(), code: f.code.value.trim() };
      if (d.link && !/^https?:\/\//i.test(d.link) && /\.[a-z]{2,}/i.test(d.link)) d.link = 'https://' + d.link.replace(/^\/+/, '');
      d.link = d.link.replace(/^http:\/\//i, 'https://');
      var bad = [];
      if (d.name.length < 2) bad.push(['name', C.eName]);
      if (d.city.length < 2) bad.push(['city', C.eCity]);
      if (!/^05\d{8}$/.test(d.wa)) bad.push(['wa', C.eWa]);
      if (type === 'list' && !d.link) bad.push(['link', C.eLinkReq]);
      else if (d.link && (d.link.length < 10 || !/^https:\/\/[^ ]+\.[^ ]+$/i.test(d.link))) bad.push(['link', C.eLink]);
      if (type === 'design' && d.about.length < 3) bad.push(['about', C.eAbout]);
      return { d: d, bad: bad };
    }
    var wrap = h('div', {}, [form]);
    form.addEventListener('submit', function (e) {
      e.preventDefault(); clearErr();
      if (f.hp.value) return; // bots
      var r = val();
      if (r.bad.length) { r.bad.forEach(function (b) { err(b[0], b[1]); }); msg.textContent = C.eFix; msg.hidden = false; form.querySelector('[data-f="' + r.bad[0][0] + '"] .pf-in').focus(); return; }
      var d = r.d, col, data;
      if (type === 'list') { col = 'stores'; data = { name: d.name, link: d.link, cat: d.cat, city: d.city, wa: d.wa, about: d.about, code: d.code, logo: logoData, kind: 'family', status: 'pending' }; }
      else { col = 'freeDesign'; data = { name: d.name, cat: d.cat, city: d.city, wa: d.wa, about: d.about, link: d.link }; }
      send.disabled = true; send.textContent = C.sending;
      DB.create(col, data).then(function () {
        track('sent_' + type);
        var L = type === 'list';
        var done = h('div', { class: 'pf-form pf-done', role: 'status', tabindex: '-1' }, [
          h('span', { class: 'pf-ok' }, [ic('check')]),
          h('h3', { text: L ? C.doneLTitle : C.doneDTitle }),
          h('p', { text: L ? C.doneLText : C.doneDText }),
          h('div', { class: 'pf-acts' }, [
            h('a', { class: 'pf-btn pf-btn-wa', href: waUrl(C.waHello), target: '_blank', rel: 'noopener', 'data-act': 'judy_wa' }, [ic('chat', 1), C.doneWa]),
            h('button', { type: 'button', class: 'pf-btn pf-btn-o', onclick: function () { wrap.replaceChild(form, done); form.reset(); logoData = ''; logoPrev.hidden = true; logoTxt.textContent = C.fLogoPick; setType(type); send.disabled = false; send.textContent = C.send; f.name.focus(); } }, [C.doneAgain])
          ])
        ]);
        wrap.replaceChild(done, form); done.focus();
      }, function () {
        msg.textContent = C.eSave; msg.hidden = false; send.disabled = false; send.textContent = C.send;
      });
    });
    var sec = h('section', { class: 'pf-join', id: 'pf-join' }, [h('div', { class: 'pf-wrap' }, [
      h('div', { class: 'pf-join-head' }, [h('h2', { text: C.joinTitle }), h('p', { text: C.joinSub })]),
      wrap
    ])]);
    sec.setType = setType;
    return sec;
  }
  function faq() {
    return h('section', { class: 'pf-faq-sec' }, [h('div', { class: 'pf-wrap' }, [
      h('h2', { text: C.faqTitle }),
      h('div', { class: 'pf-faq' }, C.faq.map(function (q, n) {
        return h('details', { open: n === 0 }, [h('summary', {}, [h('span', { text: q[0] }), ic('plus')]), h('p', { text: q[1] })]);
      }))
    ])]);
  }
  function credits() {
    var p = h('p', { class: 'pf-credits pf-wrap' }, [C.credits + ' ']);
    C.photos.forEach(function (x, n) { if (n) p.appendChild(document.createTextNode('، ')); p.appendChild(h('a', { href: x.page, target: '_blank', rel: 'nofollow noopener', text: x.by + ' (' + x.lic + ')' })); });
    return p;
  }

  function build(title) {
    var root = h('div', { id: 'pf-app', lang: 'ar', dir: 'rtl' });
    var j = join();
    [hero(title), how(), deal(), dir(), j, faq(), credits()].forEach(function (s) { root.appendChild(s); });
    // buttons that pick the form type, then scroll there
    root.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#pf-"]');
      if (a) {
        e.preventDefault();
        var t = a.getAttribute('data-type'); if (t) j.setType(t);
        var target = root.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        if (t) setTimeout(function () { var n = root.querySelector('#pf-name'); if (n) n.focus({ preventScroll: true }); }, 500);
        track(t ? 'cta_' + t : 'cta_dir');
        return;
      }
      var b = e.target.closest('[data-act]'); if (b) track(b.getAttribute('data-act'));
    });
    return root;
  }

  /* ---------- SEO extras: own description + Service/FAQ JSON-LD (Raed uses the whole page text as the description) ---------- */
  function seo() {
    function meta(attr, name, v) { var e = document.head.querySelector('meta[' + attr + '="' + name + '"]'); if (!e) { e = document.createElement('meta'); e.setAttribute(attr, name); document.head.appendChild(e); } if (e.getAttribute('content') !== v) e.setAttribute('content', v); }
    meta('name', 'description', C.seo.desc); meta('property', 'og:description', C.seo.desc); meta('name', 'twitter:description', C.seo.desc);
    meta('property', 'og:title', C.seo.title); meta('name', 'twitter:title', C.seo.title);
    if (document.getElementById('pf-ld')) return;
    var url = location.origin + location.pathname;
    var data = [
      { '@context': 'https://schema.org', '@type': 'Service', name: C.seo.service, description: C.seo.desc, url: url, inLanguage: 'ar', areaServed: { '@type': 'Country', name: 'SA' }, audience: { '@type': 'Audience', audienceType: 'الأسر المنتجة' },
        provider: { '@type': 'Organization', name: 'جودي ماركتينج', url: 'https://judymarketing.com/' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'SAR' } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: C.faq.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) }
    ];
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'pf-ld'; s.textContent = JSON.stringify(data); document.head.appendChild(s);
  }

  /* ---------- mount on Salla (Raed storefront re-renders; wait for hydration like the tools do) ---------- */
  function findHost() { return document.querySelector('.content.content--single-page'); }
  function isOurPage() {
    if (window.PF_HARNESS) return true;
    var p = decodeURIComponent(location.pathname);
    if (/^\/en(\/|$)/.test(p)) return false; // English page keeps its plain text
    var m = /page-(\d+)/.exec(p); return !!(m && CFG.pages[m[1]]);
  }
  var mounted = null, sig = '', t0 = Date.now(), seen = 0;
  function hydrated(card) {
    if (window.PF_HARNESS || Date.now() - t0 > 10000) return true;
    if (!Object.keys(card).some(function (k) { return k.indexOf('__react') === 0; })) return false;
    if (!seen) { seen = Date.now(); setTimeout(mount, 320); }
    return Date.now() - seen >= 300;
  }
  function unmount() {
    if (mounted && mounted.parentNode) mounted.parentNode.removeChild(mounted);
    [].forEach.call(document.querySelectorAll('.pf-hidden-host'), function (x) { x.classList.remove('pf-hidden-host'); });
    document.body.classList.remove('pf-page'); mounted = null; sig = '';
  }
  function mount() {
    if (!isOurPage()) { if (mounted || document.body.classList.contains('pf-page')) unmount(); return; }
    var card = findHost(); if (!card || !hydrated(card)) return;
    var t = card.querySelector('h1'); if (!t || !t.textContent.trim()) return;
    var now = location.pathname + '|' + t.textContent.trim();
    if (mounted && document.body.contains(mounted) && sig === now && card.parentElement.classList.contains('pf-hidden-host')) { seo(); return; }
    if (mounted) unmount();
    var app = build(t), row = card.parentElement;
    row.parentElement.insertBefore(app, row);
    row.classList.add('pf-hidden-host'); document.body.classList.add('pf-page');
    mounted = app; sig = now; seo(); track('open');
    if (location.hash === '#pf-join' || location.hash === '#pf-dir') { var x = app.querySelector(location.hash); if (x) x.scrollIntoView(); }
  }
  function start() {
    if (!document.getElementById('pf-css')) { var st = document.createElement('style'); st.id = 'pf-css'; st.textContent = PF_CSS; document.head.appendChild(st); }
    mount();
    var tries = 0, iv = setInterval(function () { mount(); if (++tries > 40) clearInterval(iv); }, 400);
    if (window.MutationObserver) { var q = false; new MutationObserver(function () { if (q) return; q = true; setTimeout(function () { q = false; mount(); }, 120); }).observe(document.body, { childList: true, subtree: true }); }
  }
  window.PF = { mount: mount, unmount: unmount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

})();
