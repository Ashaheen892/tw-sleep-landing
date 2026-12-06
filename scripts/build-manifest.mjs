import { L, px, text, area, plain, color, image, url, collection, buyHint, headerFields, footerFields, statsFields, brandsFields, partnersFields, contactFields, reelsFields, offerFields, writeBundle } from "./kit.mjs";

const IMG = {
  hero: px(27638174, 1000),
  a: px(10060884, 700), b: px(18036792, 700), c: px(7587775, 700), d: px(6489093, 700), e: px(7598137, 700),
  f: px(6489100, 700), g: px(6585759, 700), h: px(8089081, 700), i: px(6489083, 700), pillow: px(12200060, 700),
  pillows: px(9252955, 700), pink: px(4271665, 700), cosy: px(33312399, 700), sheet: px(10061393, 700), velvet: px(6266188, 700),
  green: px(11036444, 700), sleeper: px(6541074, 700), mask: px(7445173, 700), white: px(7623557, 700), boy: px(36729598, 700),
  woman: px(7556641, 700), face: px(6541063, 700), grey: px(7445081, 700), book: px(7445040, 700), linen: px(9893931, 700),
  olive: px(20801059, 700), duvet: px(4153160, 700), tray: px(22481807, 700), crumple: px(3030684, 700), lamp: px(13581754, 700),
  blue: px(12642108, 700), night: px(10217037, 700), side: px(10969601, 700), glow: px(5390122, 700), clock: px(5490723, 700), fold: px(22711513, 700),
  thumb: px(12200060, 200),
};

const components = [
  {
    title: "رأس سماء الليل",
    icon: "sicon-store",
    name: "night-bar",
    props: { "min-height": "90px" },
    fields: headerFields({
      thumbDesc: "المقاس المقترح 136×104 بكسل. تظهر بحجم ٣٤×٢٦ بكسل.",
      bars: [
        ["جرّب المرتبة ١٠٠ ليلة في بيتك", "Try the mattress for 100 nights at home", "image", "", IMG.thumb, "right"],
        ["توصيل وتركيب مجاني", "Free delivery and set-up", "icon", "sicon-shipping-fast", "", "still"],
        ["ضمان ١٠ سنوات", "10-year warranty", "icon", "sicon-award", "", "right"],
      ],
      brand: ["سُبات", "Subat"], mark: ["مراتب ومخدات", "mattresses & pillows"],
      links: [[["الصلابة", "Firmness"], "#firmness"], [["الطبقات", "Layers"], "#layers"], [["المقاسات", "Sizes"], "#sizes"], [["التجربة", "Trial"], "#trial"]],
      fontDesc: "الافتراضي خط المتجر من سلة. فعّله فقط إذا أردت خط نستعليق للعناوين وبالو بهيجان للنص.",
    }),
  },
  {
    title: "واجهة الحلم",
    icon: "sicon-image",
    name: "dream-hero",
    props: { "min-height": "640px" },
    fields: [
      text("kicker", "السطر العلوي", L("نوم أعمق", "Deeper sleep")),
      text("title", "العنوان", L("نَم كأنك", "Sleep like you are")),
      text("title_accent", "الكلمة الملونة", L("على غيمة", "on a cloud")),
      area("text", "النص", L("مرتبة من طبقات إسفنج الذاكرة والنوابض المغلّفة، تبرد في الصيف وتدعم ظهرك كل ليلة.", "Memory foam and pocket springs in layers that stay cool in summer and support your back every night.")),
      collection("perks", "ميزة", [text("label", "النص", L("", ""), { max: 24 })], [{ label: L("١٠٠ ليلة تجربة", "100-night trial") }, { label: L("قماش بارد", "Cooling fabric") }, { label: L("ضمان ١٠ سنوات", "10-year warranty") }], 0, 4),
      image("image", "الصورة", "المقاس المقترح 1000×800 بكسل. تُقص على شكل مخدة.", IMG.hero),
      plain("price", "السعر (رقم)", "2490"),
      text("button", "نص الزر", L("اختر مرتبتك", "Choose your mattress")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "مقياس الصلابة",
    icon: "sicon-filter",
    name: "firmness-finder",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("الصلابة", "Firmness")),
      text("title", "العنوان", L("طري أم صلب؟ وضعية نومك تقرر", "Soft or firm? Your position decides")),
      area("text", "النص", L("", "")),
      collection("poses", "وضعية", [text("name", "الاسم", L("", ""), { max: 20 }), plain("base", "الصلابة الأساسية من ١٠", "5")], [
        { name: L("على الجنب", "Side"), base: "4" }, { name: L("على الظهر", "Back"), base: "6" }, { name: L("على البطن", "Stomach"), base: "7" }, { name: L("أتقلّب", "Mixed"), base: "5" },
      ], 1, 6),
      collection("picks", "مرتبة", [text("name", "الاسم", L("", ""), { max: 30 }), plain("from", "من صلابة", "1"), plain("to", "إلى صلابة", "4")], [
        { name: L("غيمة — طرية", "Cloud — soft"), from: "1", to: "4" }, { name: L("توازن — متوسطة", "Balance — medium"), from: "5", to: "6" }, { name: L("سند — صلبة", "Support — firm"), from: "7", to: "10" },
      ], 1, 6),
      text("button", "نص الزر", L("شاهد المرتبة", "See the mattress")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "حاسبة دورات النوم",
    icon: "sicon-time",
    name: "cycle-clock",
    props: { "min-height": "440px" },
    fields: [
      text("kicker", "السطر العلوي", L("دورات النوم", "Sleep cycles")),
      text("title", "العنوان", L("متى تنام لتصحو نشيطاً؟", "When to sleep to wake up fresh?")),
      area("text", "النص", L("", "")),
      plain("fall_minutes", "دقائق حتى تغفو", "15"),
      text("note", "ملاحظة", L("كل دورة نوم ٩٠ دقيقة تقريباً، والاستيقاظ بين الدورات أخف.", "Each cycle is about 90 minutes; waking between cycles feels lighter.")),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "طبقات المرتبة",
    icon: "sicon-list",
    name: "layer-peek",
    props: { "min-height": "480px" },
    fields: [
      text("kicker", "السطر العلوي", L("من الداخل", "Inside")),
      text("title", "العنوان", L("ست طبقات تحتك", "Six layers beneath you")),
      area("text", "النص", L("", "")),
      collection("items", "طبقة", [text("name", "الاسم", L("", ""), { max: 30 }), plain("cm", "السماكة سم", "4"), area("text", "الوصف", L("", ""))], [
        { name: L("قماش بارد", "Cooling cover"), cm: "1", text: L("يسحب الحرارة ويُغسل.", "Draws heat away and is washable.") },
        { name: L("إسفنج ذاكرة", "Memory foam"), cm: "4", text: L("يحتضن الكتف والورك.", "Cradles shoulders and hips.") },
        { name: L("لاتكس طبيعي", "Natural latex"), cm: "3", text: L("يرتد بسرعة ويمنع الغوص.", "Springs back fast so you do not sink.") },
        { name: L("نوابض مغلّفة", "Pocket springs"), cm: "16", text: L("كل نابض يعمل وحده فلا تشعر بحركة شريكك.", "Each spring works alone so you do not feel your partner move.") },
        { name: L("قاعدة صلبة", "Firm base"), cm: "4", text: L("ثبات وعمر أطول.", "Stability and longer life.") },
      ], 1, 8),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "المقاسات",
    icon: "sicon-ruler",
    name: "bed-sizes",
    props: { "min-height": "480px" },
    fields: [
      text("kicker", "السطر العلوي", L("المقاس", "Size")),
      text("title", "العنوان", L("كم مساحة تحتاج؟", "How much room do you need?")),
      area("text", "النص", L("", "")),
      collection("items", "مقاس", [text("name", "الاسم", L("", ""), { max: 20 }), plain("width", "العرض سم", "120"), plain("length", "الطول سم", "200"), plain("price", "السعر", "0")], [
        { name: L("مفرد", "Single"), width: "100", length: "200", price: "1690" },
        { name: L("مزدوج", "Double"), width: "160", length: "200", price: "2490" },
        { name: L("كينغ", "King"), width: "180", length: "200", price: "2890" },
        { name: L("سوبر كينغ", "Super king"), width: "200", length: "200", price: "3290" },
      ], 1, 6),
      text("button", "نص الزر", L("اطلب بهذا المقاس", "Order this size")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "ليالي التجربة",
    icon: "sicon-calendar",
    name: "trial-nights",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("بلا مخاطرة", "No risk")),
      text("title", "العنوان", L("١٠٠ ليلة لتقرر", "100 nights to decide")),
      area("text", "النص", L("", "")),
      collection("items", "مرحلة", [text("night", "الليلة", L("", ""), { max: 16 }), text("title", "العنوان", L("", ""), { max: 30 }), area("text", "الشرح", L("", ""))], [
        { night: L("الليلة ١", "Night 1"), title: L("التوصيل والتركيب", "Delivery and set-up"), text: L("نركّبها ونأخذ القديمة إن أردت.", "We set it up and take the old one away.") },
        { night: L("الليلة ١٤", "Night 14"), title: L("فترة التعوّد", "Settling in"), text: L("جسمك يحتاج أسبوعين ليتأقلم.", "Your body needs two weeks to adjust.") },
        { night: L("الليلة ٦٠", "Night 60"), title: L("تبديل الصلابة", "Firmness swap"), text: L("بدّلها بصلابة أخرى مجاناً.", "Swap to another firmness for free.") },
        { night: L("الليلة ١٠٠", "Night 100"), title: L("قرارك", "Your call"), text: L("احتفظ بها أو نستردها ونعيد مالك.", "Keep it or we collect it and refund you.") },
      ], 2, 5),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "قالوا في الصباح",
    icon: "sicon-chat",
    name: "morning-says",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("آراء", "Reviews")),
      text("title", "العنوان", L("صباح الخير من عملائنا", "Good morning from our customers")),
      area("text", "النص", L("", "")),
      collection("items", "رأي", [area("text", "الرأي", L("", "")), text("name", "الاسم", L("", ""), { max: 30 }), plain("hours", "ساعات النوم", "8")], [
        { text: L("أول مرة من سنين أصحى بدون ألم ظهر.", "First time in years I wake without back pain."), name: L("أبو خالد", "Abu Khalid"), hours: "8" },
        { text: L("ما أحس بزوجي وهو يتقلّب.", "I do not feel my husband turning over."), name: L("سلمى", "Salma"), hours: "7" },
        { text: L("بدلت للصلابة الأعلى بالليلة الأربعين وبدون أي تعقيد.", "I swapped to firmer on night 40, no hassle."), name: L("راكان", "Rakan"), hours: "8" },
      ], 1, 9),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "قصص قبل النوم (ريلز)",
    icon: "sicon-image",
    name: "sleep-reels",
    props: { "min-height": "560px" },
    fields: reelsFields({ kicker: ["قبل النوم", "Before bed"], title: ["قصص قصيرة عن نوم أعمق", "Short stories about deeper sleep"], text: ["", ""],
      items: [
        ["https://videos.pexels.com/video-files/6603298/6603298-sd_540_960_30fps.mp4", "https://images.pexels.com/videos/6603298/pexels-photo-6603298.jpeg?auto=compress&cs=tinysrgb&w=600", ["الاستلقاء", "Lying down"], ["أول ليلة", "The first night"], ["الصلابة", "Firmness"], "#firmness"],
        ["https://videos.pexels.com/video-files/6718232/6718232-sd_506_960_25fps.mp4", "https://images.pexels.com/videos/6718232/pexels-photo-6718232.jpeg?auto=compress&cs=tinysrgb&w=600", ["الحلم", "Dreaming"], ["بلا تقلّب", "No tossing"], ["الطبقات", "Layers"], "#layers"],
        ["https://videos.pexels.com/video-files/7131629/7131629-sd_506_960_30fps.mp4", "https://images.pexels.com/videos/7131629/pexels-photo-7131629.jpeg?auto=compress&cs=tinysrgb&w=600", ["الاستيقاظ", "Waking up"], ["صباح نشيط", "A fresh morning"], ["", ""], ""],
        ["https://videos.pexels.com/video-files/7131825/7131825-sd_506_960_30fps.mp4", "https://images.pexels.com/videos/7131825/pexels-photo-7131825.jpeg?auto=compress&cs=tinysrgb&w=600", ["الراحة", "Resting"], ["قيلولة العصر", "Afternoon nap"], ["التجربة", "Trial"], "#trial"],
      ] }),
  },
  {
    title: "أسئلة النوم",
    icon: "sicon-help",
    name: "sleep-faq",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("أسئلة", "Questions")),
      text("title", "العنوان", L("قبل النوم", "Before bed")),
      area("text", "النص", L("", "")),
      collection("items", "سؤال", [text("q", "السؤال", L("", ""), { max: 160 }), area("a", "الجواب", L("", ""))], [
        { q: L("كيف تصل المرتبة؟", "How does it arrive?"), a: L("مضغوطة في صندوق أو جاهزة مع فريق التركيب، كما تختار.", "Rolled in a box or ready with our set-up team, your choice.") },
        { q: L("هل التجربة مجانية فعلاً؟", "Is the trial really free?"), a: L("نعم، الاسترجاع خلال ١٠٠ ليلة بلا رسوم.", "Yes, returns within 100 nights are free.") },
        { q: L("هل القماش يُغسل؟", "Is the cover washable?"), a: L("نعم، بسحّاب ويُغسل على ٣٠ درجة.", "Yes, it zips off and washes at 30°C.") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "نجوم الأرقام (إحصائيات)",
    icon: "sicon-chart",
    name: "sleep-stats",
    props: { "min-height": "320px" },
    fields: statsFields({
      kicker: ["بالأرقام", "In numbers"], title: ["ليالٍ هادئة", "Quiet nights"],
      items: [[["٤٨٠٠٠", "48,000"], ["ليلة نوم كل أسبوع", "nights slept each week"]], [["١٠٠", "100"], ["ليلة تجربة", "trial nights"]], [["١٠", "10"], ["سنوات ضمان", "years warranty"]], [["٩٦", "96"], ["٪ احتفظوا بها", "% kept it"]]],
    }),
  },
  {
    title: "أقمار الأقسام (ماركات)",
    icon: "sicon-award",
    name: "sleep-brands",
    props: { "min-height": "320px" },
    fields: brandsFields({
      kicker: ["الأقسام", "Departments"], title: ["كل ما في غرفة النوم", "Everything in the bedroom"],
      items: [
        [["مراتب", "Mattresses"], ["٦ موديلات", "6 models"], IMG.d],
        [["مخدات", "Pillows"], ["٨ أنواع", "8 types"], IMG.pillows],
        [["مفارش", "Bedding"], ["قطن وكتان", "Cotton and linen"], IMG.linen],
        [["أغطية", "Duvets"], ["صيفي وشتوي", "Summer and winter"], IMG.duvet],
        [["إضاءة", "Lighting"], ["أباجورات", "Bedside lamps"], IMG.glow],
      ],
    }),
  },
  {
    title: "غيوم الشركاء (شركاء النجاح)",
    icon: "sicon-users",
    name: "sleep-partners",
    props: { "min-height": "300px" },
    fields: partnersFields({
      kicker: ["شركاء النجاح", "Our partners"], title: ["ينامون معنا", "They sleep with us"],
      text: ["فنادق ومستشفيات ومصانع نثق بها.", "Hotels, hospitals and factories we trust."],
      items: [[["فندق النخلة", "Palm hotel"], ["ضيافة", "Hospitality"]], [["عيادة الظهر", "Back clinic"], ["استشارة", "Advice"]], [["مصنع النوابض", "Spring factory"], ["تصنيع", "Making"]], [["فريق التركيب", "Set-up team"], ["توصيل", "Delivery"]]],
    }),
  },
  {
    title: "خط النوم (تواصل سريع)",
    icon: "sicon-phone",
    name: "sleep-line",
    props: { "min-height": "300px" },
    fields: contactFields({
      kicker: ["تواصل سريع", "Quick contact"], title: ["مستشار النوم يسمعك", "A sleep adviser is listening"],
      text: ["أخبرنا كيف تنام وأين يؤلمك ونقترح المرتبة المناسبة.", "Tell us how you sleep and where it aches; we suggest the right mattress."],
      phoneText: ["اتصل بالمستشار", "Call the adviser"], waText: ["أرسل سؤالك", "Send your question"],
      waMessage: ["مرحباً، أحتاج مساعدة في اختيار مرتبة", "Hello, I need help choosing a mattress"],
      hours: ["يومياً من ١٠ صباحاً حتى ١٢ ليلاً", "Daily 10 am to midnight"],
    }),
  },
  {
    title: "ضوء القمر (نافذة الخصم)",
    icon: "sicon-star",
    name: "sleep-offer",
    props: { "min-height": "320px" },
    fields: offerFields({ kicker: ["عرض الليلة فقط", "Tonight only"], title: ["خصم على مرتبتك", "Off your mattress"], text: ["استخدم الكود ونهديك مخدتين مع المرتبة.", "Use the code and get two pillows with the mattress."], percent: ["٢٥٪", "25%"], code: "SUBAT25", note: ["على المراتب المزدوجة فأكبر.", "On double size and up."], button: ["اختر مرتبتك", "Choose your mattress"], image: IMG.pillow }),
  },
  {
    title: "فوتر القمر",
    icon: "sicon-store",
    name: "moon-footer",
    props: { "min-height": "320px" },
    fields: footerFields({
      announce: ["١٠٠ ليلة تجربة — توصيل وتركيب مجاني", "100-night trial — free delivery and set-up"],
      brand: ["سُبات", "Subat"], mark: ["تصبح على خير", "Good night"],
      about: ["متجر سعودي للمراتب والمخدات ومستلزمات النوم.", "A Saudi store for mattresses, pillows and sleep essentials."],
      payBg: "#ffffff", payInk: "#1c1f3a", payAccent: "#3f4a8a",
      col1Title: ["المتجر", "Shop"],
      col1: [[["الصلابة", "Firmness"], "#firmness"], [["المقاسات", "Sizes"], "#sizes"], [["الطبقات", "Layers"], "#layers"]],
      col2: [[["التجربة", "Trial"], "#trial"], [["الأسئلة", "Questions"], "#faq"], [["تواصل معنا", "Contact"], "#contact"]],
      copyright: ["© ٢٠٢٦ سُبات. جميع الحقوق محفوظة.", "© 2026 Subat. All rights reserved."],
      waMessage: ["مرحباً، عندي سؤال عن المراتب", "Hello, I have a question about mattresses"],
      waBg: "#3f4a8a", waInk: "#ffffff", topBg: "#e9c46a", topInk: "#1c1f3a",
    }),
  },
];

const tail = ["sleep-stats", "sleep-brands", "sleep-partners", "sleep-line", "sleep-offer", "moon-footer"];
const templates = [
  { name: "subat", is_default: true, primary_color: "#3f4a8a", order: ["night-bar", "dream-hero", "firmness-finder", "cycle-clock", "layer-peek", "bed-sizes", "trial-nights", "morning-says", "sleep-reels", "sleep-faq", ...tail] },
  { name: "ghaima", is_default: false, primary_color: "#6a5aa8", order: ["night-bar", "dream-hero", "bed-sizes", "trial-nights", "morning-says", "sleep-reels", "sleep-faq", ...tail] },
];

writeBundle({
  slug: "tw-sleep-landing",
  name: { ar: "مجموعة المراتب والنوم", en: "Saji Mattresses and sleep" },
  description: {
    ar: "صفحتا هبوط لمتاجر المراتب. سُبات تعرض مقياس الصلابة وحاسبة دورات النوم وطبقات المرتبة والمقاسات وليالي التجربة، وغيمة تختصر الطريق إلى المقاسات والتجربة والآراء.",
    en: "Two landing pages for mattress stores. Subat shows a firmness finder, a sleep-cycle clock, mattress layers, sizes and the trial nights. Ghaima goes straight to sizes, the trial and reviews.",
  },
}, components, templates);
