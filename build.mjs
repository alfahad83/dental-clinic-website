// يولّد صفحات الموقع من البيانات أدناه:  node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const box = {};
new Function("window", readFileSync(path.join(DIR, "config.js"), "utf8"))(box);
const C = box.CLINIC;

/* ───────────── المحتوى ───────────── */
const SERVICES = [
  { id: "checkup", img: "tool", n: "الفحص والتنظيف", s: "كشف كامل وإزالة الجير وتلميع الأسنان.", t: "٤٥ دقيقة", v: "زيارة واحدة", from: 200,
    d: "أساس العناية بالفم. نفحص الأسنان واللثة، ونلتقط أشعة عند الحاجة، ثم نزيل الجير المتراكم الذي لا تزيله الفرشاة.",
    w: ["نزيف اللثة عند التفريش", "رائحة فم مستمرة", "مرور أكثر من ستة أشهر على آخر فحص"], a: "قد تشعر بحساسية بسيطة من البارد ليوم أو يومين." },
  { id: "fillings", img: "root", n: "الحشوات وعلاج العصب", s: "علاج التسوس وإنقاذ السن قبل التفكير في خلعه.", t: "٣٠ إلى ٩٠ دقيقة", v: "زيارة إلى ثلاث", from: 250,
    d: "نزيل التسوس ونعيد بناء السن بحشوة بلونه. وإذا وصل الالتهاب إلى العصب ننظف القنوات ونغلقها لنحافظ على السن.",
    w: ["ألم من الحلو أو البارد", "ألم ينبض ويوقظك ليلاً", "كسر أو ثقب ظاهر في السن"], a: "تجنّب المضغ على الجهة المعالجة حتى يزول أثر التخدير." },
  { id: "implants", img: "implant", n: "زراعة الأسنان", s: "بديل ثابت للسن المفقود من الجذر إلى التاج.", t: "ساعة للجلسة الجراحية", v: "عدة أشهر على مراحل", from: 3500,
    d: "نثبّت جذراً من التيتانيوم في عظم الفك، وننتظر التحامه بالعظم، ثم نركّب فوقه تاجاً يشبه أسنانك المجاورة.",
    w: ["فقدان سن أو أكثر", "طقم متحرك غير مريح", "رغبة في تعويض السن دون برد ما حوله"], a: "طعام لين وكمادات باردة في أول يومين، وموعد متابعة خلال أسبوع." },
  { id: "ortho", img: "ortho", n: "تقويم الأسنان", s: "تقويم ثابت أو شفاف لرصف الأسنان وضبط الإطباق.", t: "٣٠ دقيقة للمتابعة", v: "من ٦ إلى ٢٤ شهراً", from: 6000,
    d: "نبدأ بصور وقياسات للفكين، ثم نعرض عليك الخطة والمدة المتوقعة والفرق بين أنواع التقويم قبل أن تقرر.",
    w: ["تزاحم أو تباعد بين الأسنان", "بروز الأسنان الأمامية", "صعوبة في القضم أو المضغ"], a: "المثبّت بعد انتهاء العلاج ضروري حتى لا تعود الأسنان إلى مواضعها." },
  { id: "whitening", img: "clean", n: "تبييض الأسنان", s: "تفتيح لون الأسنان في العيادة أو بقوالب منزلية.", t: "٦٠ دقيقة", v: "جلسة أو جلستان", from: 900,
    d: "نفحص الأسنان أولاً ونعالج أي تسوس، ثم نختار درجة تناسب لون بشرتك وأسنانك. التبييض لا يغيّر لون التيجان والحشوات.",
    w: ["تصبغ من القهوة أو الشاي", "اصفرار مع التقدم في العمر", "استعداد لمناسبة قريبة"], a: "ابتعد عن القهوة والشاي والمشروبات الملونة يومين على الأقل." },
  { id: "crowns", img: "crown", n: "التيجان والجسور", s: "تركيبات تعيد للسن شكله وقوته.", t: "٦٠ دقيقة", v: "زيارتان", from: 1200,
    d: "نغطي السن الضعيف بتاج مصنوع على مقاسه، أو نعوّض سناً مفقوداً بجسر يستند إلى الأسنان المجاورة.",
    w: ["سن ضعيف بعد علاج العصب", "كسر كبير لا تكفيه الحشوة", "فقدان سن واحد بين سنين"], a: "استخدم خيط الأسنان حول التاج كل يوم كما تفعل مع أسنانك." },
  { id: "kids", img: "kids", n: "أسنان الأطفال", s: "زيارات قصيرة وهادئة تناسب عمر الطفل.", t: "٣٠ دقيقة", v: "كل ستة أشهر", from: 150,
    d: "نعرّف الطفل على الأدوات قبل استخدامها، ونطبّق الفلورايد والحشوات الوقائية، ونعلّمه طريقة التفريش بحضورك.",
    w: ["بلوغ الطفل عامه الأول", "بقع بيضاء أو بنية على الأسنان", "سن لبني لم يسقط في موعده"], a: "لا طعام ولا شراب لنصف ساعة بعد الفلورايد." },
  { id: "surgery", img: "surgery", n: "الخلع وضرس العقل", s: "خلع عادي أو جراحي تحت تخدير موضعي.", t: "٣٠ إلى ٦٠ دقيقة", v: "زيارة ومتابعة", from: 300,
    d: "نخلع السن حين يتعذر علاجه فقط. وفي ضرس العقل المطمور نراجع الأشعة معك ونشرح الخطوات قبل الجراحة.",
    w: ["ألم أو تورم خلف آخر ضرس", "سن لا يمكن ترميمه", "ضغط ضرس العقل على ما يجاوره"], a: "اضغط على الشاش نصف ساعة، وتجنّب التدخين والمصاصة ثلاثة أيام." },
];

const DOCTORS = [
  { id: "layan", n: "د. ليان الحربي", r: "طب الأسنان العام والتجميل", f: true, skin: "#f0c6a4", top: "#0c5c62", does: ["checkup", "fillings", "whitening", "crowns"], b: "تبدأ كل زيارة بعرض صور أسنانك على الشاشة وشرح ما تراه قبل أي إجراء.", days: "الأحد إلى الأربعاء", wd: [0, 1, 2, 3] },
  { id: "omar", n: "د. عمر الشمري", r: "زراعة الأسنان وجراحة الفم", beard: true, skin: "#d9a57c", top: "#12a596", does: ["implants", "surgery"], b: "يراجع الأشعة معك خطوة بخطوة، ويعطيك خطة مكتوبة بالمراحل والمواعيد.", days: "السبت والاثنين والأربعاء", wd: [6, 1, 3] },
  { id: "reem", n: "د. ريم القحطاني", r: "طب أسنان الأطفال", f: true, glasses: true, skin: "#e6b48f", top: "#e65c4e", does: ["kids"], b: "تخصص الزيارة الأولى للتعارف إن كان الطفل خائفاً، دون أي علاج.", days: "الأحد والثلاثاء والخميس", wd: [0, 2, 4] },
  { id: "khaled", n: "د. خالد الزهراني", r: "تقويم الأسنان", glasses: true, skin: "#c98f66", top: "#0a4a50", does: ["ortho"], b: "يقارن لك بين التقويم الثابت والشفاف بحسب حالتك وميزانيتك.", days: "السبت والثلاثاء والجمعة", wd: [6, 2, 5] },
];

const TEETH = [
  { id: "incisor", n: "القواطع", c: "٨ أسنان أمامية", d: "تقضم الطعام وتظهر أولاً حين تبتسم. أكثر ما يصيبها التصبغ والكسر الطرفي والتباعد.", go: ["whitening", "ortho", "crowns"] },
  { id: "canine", n: "الأنياب", c: "٤ أسنان مدببة", d: "تمزّق الطعام وتوجّه حركة الفك. جذورها طويلة، وقد تنطمر فتحتاج إلى تقويم.", go: ["ortho", "checkup"] },
  { id: "premolar", n: "الضواحك", c: "٨ أسنان خلف الأنياب", d: "تبدأ طحن الطعام. يختبئ التسوس بينها كثيراً ولا يظهر إلا في الأشعة.", go: ["fillings", "checkup"] },
  { id: "molar", n: "الأضراس", c: "٨ أسنان طاحنة", d: "تتحمل معظم قوة المضغ. شقوقها العميقة تجمع بقايا الطعام، فيكثر فيها التسوس وألم العصب.", go: ["fillings", "crowns", "implants"] },
  { id: "wisdom", n: "ضرس العقل", c: "حتى ٤ أضراس أخيرة", d: "يظهر عادة بين ١٧ و٢٥ سنة، وقد لا يجد مكاناً كافياً فيسبب ألماً أو تورماً خلف الفم.", go: ["surgery", "checkup"] },
];

const FAQ = [
  ["هل علاج العصب مؤلم؟", "يُجرى تحت تخدير موضعي، والألم الذي يسبقه سببه الالتهاب نفسه. قد تشعر بعده بانزعاج خفيف لأيام، ويصف لك الطبيب مسكناً مناسباً."],
  ["كم مرة أزور طبيب الأسنان؟", "مرة كل ستة أشهر تناسب أغلب الناس. قد يقترح الطبيب مواعيد أقرب لمرضى السكري أو التهاب اللثة أو أثناء التقويم."],
  ["متى أحضر طفلي أول مرة؟", "عند ظهور أول سن أو قبل إكمال عامه الأول. الهدف من الزيارة الفحص والتعارف وشرح طريقة التنظيف."],
  ["هل يضر التبييض بالأسنان؟", "التبييض بإشراف الطبيب آمن لمعظم البالغين، وأكثر آثاره شيوعاً حساسية مؤقتة. لا ننصح به أثناء الحمل أو قبل علاج التسوس."],
  ["أنا حامل، هل أؤجل العلاج؟", "لا تؤجلي الألم أو الالتهاب. أخبرينا بشهر الحمل عند الحجز ليختار الطبيب الوقت والإجراء المناسبين."],
  ["كيف أغيّر موعدي أو ألغيه؟", "اتصل بالاستقبال قبل الموعد بيوم حتى نتيح الوقت لمراجع آخر."],
];

const PLANS = [
  { n: "زيارة الفحص", p: 200, s: "لمن لم يزر الطبيب منذ مدة", l: ["كشف كامل على الأسنان واللثة", "أشعة رقمية عند الحاجة", "خطة علاج مكتوبة"], go: "checkup" },
  { n: "ابتسامة نظيفة", p: 450, s: "فحص وتنظيف مع متابعة", l: ["كل ما في زيارة الفحص", "إزالة الجير والتلميع", "جلسة فلورايد", "موعد متابعة بعد ستة أشهر"], go: "checkup", hot: true },
  { n: "باقة الأطفال", p: 350, s: "زيارتان في السنة لطفل واحد", l: ["فحصان كل ستة أشهر", "فلورايد في كل زيارة", "تدريب على التفريش"], go: "kids" },
];

/* ───────────── أدوات ───────────── */
const svc = (id) => SERVICES.find((s) => s.id === id);
const num = (n) => n.toLocaleString("ar-SA-u-ca-gregory", { numberingSystem: "arab" });
const sar = (n) => `${num(n)} ريال`;
const I = {
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  go: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
const ic = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const ticks = (l) => `<ul class="ticks">${l.map((x) => `<li>${ic("ok")}${x}</li>`).join("")}</ul>`;
const cf = (k) => `<span data-c="${k}"${k === "phone" || k === "email" ? ' dir="ltr"' : ""}>${C[k]}</span>`;
const TOOTH = "M200 48C160 20 120 8 84 18C30 34 8 92 16 156C22 206 44 240 54 290C64 342 66 440 108 446C150 450 142 330 200 330C258 330 250 450 292 446C334 440 336 342 346 290C356 240 378 206 384 156C392 92 370 34 316 18C280 8 240 20 200 48Z";
const logo = `<svg class="mark" viewBox="0 0 400 460" aria-hidden="true"><path d="${TOOTH}" fill="currentColor"/><path d="M110 170C150 236 250 236 290 170" fill="none" stroke="#ff7a6b" stroke-width="34" stroke-linecap="round"/></svg>`;
const paste = `<svg class="paste" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[["#0a8f86", 86, 8], ["#fff", 80, 0], ["#12b5a6", 52, 0], ["#fff", 30, 0], ["#ff7a6b", 13, 0]].map(([c, w, y]) => `<path pathLength="1" transform="translate(0 ${y})" d="M-60 116C180 10 400 190 690 104S1180 34 1500 128" fill="none" stroke="${c}" stroke-width="${w}"/>`).join("")}</svg>`;

function portrait(d) {
  const hair = "#2b1a16";
  return `<svg viewBox="0 0 300 300" role="img" aria-label="رسم توضيحي: ${d.n}">
  <path d="M28 300C32 236 84 214 150 214S268 236 272 300Z" fill="#fff"/><path d="M96 300V222L150 262L204 222V300Z" fill="${d.top}"/>
  ${d.f ? `<path d="M150 40C92 40 76 92 80 146C82 192 70 218 60 244C112 276 188 276 240 244C230 218 218 192 220 146C224 92 208 40 150 40Z" fill="${d.top}"/><path d="M150 40C208 40 224 92 220 146C218 192 230 218 240 244C216 259 190 267 163 268C196 220 206 120 150 40Z" fill="#062f34" opacity=".18"/>` : `<rect x="128" y="176" width="44" height="60" rx="20" fill="${d.skin}"/><path d="M128 200C140 214 160 214 172 200V190H128Z" fill="#000" opacity=".12"/><circle cx="94" cy="132" r="12" fill="${d.skin}"/><circle cx="206" cy="132" r="12" fill="${d.skin}"/>`}
  <path d="M150 64C112 64 98 92 98 128C98 172 124 200 150 200S202 172 202 128C202 92 188 64 150 64Z" fill="${d.skin}"/>
  ${d.f ? "" : `<path d="M96 122C90 70 116 46 152 46C194 46 212 76 204 122C198 104 190 94 178 90C154 98 124 96 110 90C102 98 98 108 96 122Z" fill="${hair}"/>`}
  ${d.beard ? `<path d="M98 130C100 178 124 204 150 204S200 178 202 130C196 150 186 158 172 156C160 150 140 150 128 156C114 158 104 150 98 130Z" fill="${hair}"/>` : ""}
  <g fill="${hair}"><ellipse cx="129" cy="128" rx="5" ry="6"/><ellipse cx="171" cy="128" rx="5" ry="6"/></g>
  <g fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"><path d="M118 112q11-7 21-1M161 111q11-6 21 1"/></g>
  <path d="M150 130q-6 14 2 16" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="4" stroke-linecap="round"/>
  <path d="M132 164Q150 184 168 164Z" fill="#fff" stroke="#a6443d" stroke-width="3" stroke-linejoin="round"/>
  ${d.glasses ? `<g fill="none" stroke="#07343a" stroke-width="4"><rect x="111" y="115" width="33" height="27" rx="11"/><rect x="156" y="115" width="33" height="27" rx="11"/><path d="M144 125q6-4 12 0"/></g>` : ""}</svg>`;
}

function mouth() {
  const a = 125, b = 190;
  const W = [34, 26, 28, 27, 27, 38, 36, 32], D = [25, 23, 28, 31, 31, 39, 39, 34];
  const G = ["incisor", "incisor", "canine", "premolar", "premolar", "molar", "molar", "wisdom"];
  const at = (len) => { let t = 0, l = 0; while (l < len) { l += Math.hypot(a * Math.cos(t), b * Math.sin(t)) * 0.002; t += 0.002; } return t; };
  let out = "", pos = 0;
  W.forEach((w, i) => {
    const t = at(pos + w / 2); pos += w + 1.5;
    const x = a * Math.sin(t), y = b * Math.cos(t), r = (Math.atan2(b * Math.sin(t), a * Math.cos(t)) * 180) / Math.PI, d = D[i];
    const big = i > 2, shade = big ? `<path d="M${-w / 4} 0H${w / 4}M0 ${-d / 4}V${d / 4}"/>` : `<path d="M${-w / 4} ${d / 5}H${w / 4}"/>`;
    for (const up of [1, 0]) for (const s of [1, -1]) {
      const cx = 200 + s * x, cy = up ? 250 - y : 330 + y, rot = s * r * (up ? 1 : -1);
      out += `<g class="t" data-g="${G[i]}" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})"><rect x="${-w / 2}" y="${-d / 2}" width="${w}" height="${d}" rx="${big ? 11 : 9}"/>${shade}</g>`;
    }
  });
  const arch = (up) => up ? "M75 262C72 130 120 60 200 60S328 130 325 262" : "M75 318C72 450 120 520 200 520S328 450 325 318";
  return `<svg class="mouth" viewBox="20 14 360 552" aria-hidden="true"><g fill="none" stroke-linecap="round"><g stroke="#d9574b" stroke-width="72"><path d="${arch(1)}" fill="#b8463c"/><path d="${arch(0)}" fill="#b8463c"/></g><g stroke="#ff8e80" stroke-width="60"><path d="${arch(1)}"/><path d="${arch(0)}"/></g></g>
  <path d="M200 110V232M165 140q35 14 70 0M158 172q42 14 84 0M154 204q46 12 92 0" fill="none" stroke="#9c382f" stroke-width="5" stroke-linecap="round"/><path d="M140 352C136 430 160 474 200 474S264 430 260 352C240 338 160 338 140 352Z" fill="#f0776a"/><path d="M200 360V440" stroke="#d45a4e" stroke-width="5" stroke-linecap="round"/>${out}</svg>`;
}

/* ───────────── الهيكل ───────────── */
const NAV = [["index", "الرئيسية"], ["about", "عن العيادة"], ["services", "الخدمات"], ["doctors", "الأطباء"], ["prices", "الأسعار"], ["contact", "تواصل معنا"]];
const page = (id, title, desc, body, scripts = "") => {
  const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${id === "index" ? C.name : `${title} | ${C.name}`}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#c4f0e8">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@600;700;800&family=Readex+Pro:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body id="p-${id}">
<a class="skip" href="#main">انتقل إلى المحتوى</a>
<header class="bar"><div class="in">
  <a class="brand" href="index.html">${logo}<span data-c="name">${C.name}</span></a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="القائمة">${ic("menu")}</button>
  <nav id="nav" aria-label="القائمة الرئيسية">${NAV.map(([h, t]) => `<a href="${h}.html"${h === id ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn" href="booking.html">احجز موعدك</a></nav>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="in">
  <div><a class="brand" href="index.html">${logo}<span data-c="name">${C.name}</span></a><p>رعاية أسنان للكبار والصغار، بخطة واضحة قبل كل علاج.</p></div>
  <div><h2>الصفحات</h2>${NAV.slice(1).map(([h, t]) => `<a href="${h}.html">${t}</a>`).join("")}</div>
  <div><h2>الخدمات</h2>${SERVICES.slice(0, 5).map((s) => `<a href="services.html#${s.id}">${s.n}</a>`).join("")}</div>
  <div><h2>زورنا</h2><p>${cf("address")}</p><a data-tel href="tel:${C.phone.replace(/\s/g, "")}">${cf("phone")}</a><a data-mail href="mailto:${C.email}">${cf("email")}</a></div>
  <p class="note">الاسم والأطباء والأسعار وبيانات التواصل في هذا الموقع تجريبية.</p>
</div></footer>
<script src="config.js"></script>
${scripts}<script src="app.js"></script>
</body>
</html>
`;
  writeFileSync(path.join(DIR, id + ".html"), html);
};
const head = (h, p) => `<section class="band ph"><div class="in"><h1>${h}</h1><p>${p}</p></div></section>`;
const cta = `<section class="band cta"><div class="in"><h2>ألم مفاجئ أو فحص مؤجل؟ اختر الوقت الذي يناسبك</h2><div class="row"><a class="btn dark" href="booking.html">احجز موعدك</a><a class="btn line" data-tel href="tel:${C.phone.replace(/\s/g, "")}">${ic("tel")}${cf("phone")}</a></div></div></section>`;
const docs = (full) => `<ul class="docs">${DOCTORS.map((d) => `<li id="${d.id}"><div class="pic">${portrait(d)}</div><h3>${d.n}</h3><p class="role">${d.r}</p>${full ? `<p>${d.b}</p><p class="role">${ic("clock")}${d.days}</p><div class="tags">${d.does.map((x) => `<a href="services.html#${x}">${svc(x).n}</a>`).join("")}</div><a class="btn dark" href="booking.html?doctor=${d.id}">احجز مع ${d.n}</a>` : ""}</li>`).join("")}</ul>`;
const faq = FAQ.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("");
const hours = `<table class="hours"><tbody>${C.hoursText.map(([d, h]) => `<tr><th scope="row">${d}</th><td>${h}</td></tr>`).join("")}</tbody></table>`;

/* ───────────── الصفحات ───────────── */
page("index", "", "عيادة أسنان للعائلة: فحص وتنظيف، زراعة، تقويم، تبييض وأسنان أطفال. احجز موعدك بسهولة.", `
<section class="hero"><div class="in">
  <div class="say"><h1>أسنان سليمة تبدأ بزيارة لا تخاف منها</h1>
  <p>نفحص، ونشرح لك ما رأينا بالصور، ثم نتفق على الخطة والتكلفة قبل أن نبدأ أي علاج.</p>
  <div class="row"><a class="btn" href="booking.html">احجز موعدك</a><a class="btn line" href="services.html">تصفح الخدمات</a></div>
  <p class="open" data-open hidden></p></div>
  <svg class="tooth" viewBox="-30 -10 460 480" role="img" aria-label="طبيبة أسنان تفحص ابتسامة مراجعة"><defs><clipPath id="tc"><path d="${TOOTH}"/></clipPath></defs>
   <circle cx="325" cy="110" r="104" fill="#ff7a6b"/><path d="${TOOTH}" fill="#0a8f86" transform="translate(-12 14)"/><g clip-path="url(#tc)"><rect width="400" height="460" fill="#fff"/><image href="img/dentist.jpg" x="-185" y="-14" width="720" height="480" preserveAspectRatio="xMidYMid slice"/></g><path d="${TOOTH}" fill="none" stroke="#fff" stroke-width="10"/></svg>
</div>${paste}</section>
<section class="band facts"><div class="in">
  <div>${ic("clock")}<div><h2>أوقات العمل</h2><p>${C.hoursText.map((h) => h.join("، ")).join("<br>")}</p></div></div>
  <div>${ic("tel")}<div><h2>اتصل بنا</h2><p><a data-tel href="tel:${C.phone.replace(/\s/g, "")}">${cf("phone")}</a><br>للحجز والاستفسار وحالات الألم الشديد</p></div></div>
  <div>${ic("pin")}<div><h2>موقعنا</h2><p>${cf("address")}<br>مواقف مجانية أمام المبنى</p></div></div>
</div></section>
<section class="band"><div class="in">
  <div class="top"><h2>كل ما يحتاجه فمك في مكان واحد</h2><a class="more" href="services.html">تفاصيل الخدمات ${ic("go")}</a></div>
  <ul class="svcs">${SERVICES.map((s) => `<li><a href="services.html#${s.id}"><img src="img/${s.img}.jpg" alt="" loading="lazy"><h3>${s.n}</h3><p>${s.s}</p></a></li>`).join("")}</ul>
</div></section>
<section class="band map" id="map"><div class="in">
  ${mouth()}
  <div><h2>أين تشعر بالمشكلة؟</h2><p>المس السن في الرسم أو اختر اسمه، لتعرف وظيفته وما يصيبه عادة والخدمة المناسبة له.</p>
  <div class="chips" role="group" aria-label="أنواع الأسنان">${TEETH.map((t, i) => `<button type="button" data-t="${t.id}" aria-pressed="${!i}">${t.n}</button>`).join("")}</div>
  <div aria-live="polite">${TEETH.map((t, i) => `<div class="info" id="i-${t.id}"${i ? " hidden" : ""}><h3>${t.n} <small>${t.c}</small></h3><p>${t.d}</p><div class="tags">${t.go.map((g) => `<a href="services.html#${g}">${svc(g).n}</a>`).join("")}</div></div>`).join("")}</div>
  <p class="small">للتثقيف فقط، والتشخيص يكون بعد الفحص.</p></div>
</div></section>
<section class="band"><div class="in split">
  <img class="big" src="img/room.jpg" alt="غرفة علاج بيضاء فيها كرسي أسنان ووحدة أدوات" loading="lazy">
  <div><h2>زيارتك الأولى من الباب إلى الخطة</h2><ol class="steps"><li><h3>استقبال قصير</h3><p>نسجل تاريخك الصحي وأدويتك وأي حساسية لديك.</p></li><li><h3>فحص وصور</h3><p>يكشف الطبيب على الأسنان واللثة، ويطلب أشعة إن احتاج إليها.</p></li><li><h3>شرح على الشاشة</h3><p>ترى ما يراه الطبيب، وتسأل عن كل خيار.</p></li><li><h3>خطة بتكلفة واضحة</h3><p>تأخذها مكتوبة، والقرار لك.</p></li></ol><a class="btn dark" href="about.html">تعرّف على العيادة</a></div>
</div></section>
<section class="band soft"><div class="in"><div class="top"><h2>أطباء تعرفهم بأسمائهم</h2><a class="more" href="doctors.html">كل الأطباء ${ic("go")}</a></div>${docs(false)}</div></section>
<section class="band kids"><div class="in split"><div><h2>لطفلك وقت أطول وخوف أقل</h2><p>الزيارة الأولى للتعارف: يجلس على الكرسي، ويجرّب المرآة، ويعدّ أسنانه مع الطبيبة. العلاج يأتي حين يكون مستعداً.</p>${ticks(["يبقى أحد الوالدين بجانبه", "مواعيد بعد المدرسة", "تدريب عملي على التفريش"])}<a class="btn dark" href="booking.html?service=kids">احجز لطفلك</a></div><img class="big" src="img/kids.jpg" alt="طفل على كرسي الأسنان أثناء الفحص" loading="lazy"></div></section>
<section class="band"><div class="in faq"><div><h2>أسئلة نسمعها كل يوم</h2><p>لم تجد سؤالك؟ <a href="contact.html">راسلنا أو اتصل بنا</a>.</p></div><div>${faq}</div></div></section>
${cta}`);

page("about", "عن العيادة", "تعرف على طريقة عملنا وتجهيزات العيادة ومعايير التعقيم.", `
${head("نشرح أولاً، ثم نعالج", "عيادة أسنان للعائلة تقوم على فكرة بسيطة: لا يبدأ علاج قبل أن تفهمه وتوافق عليه.")}
<section class="band"><div class="in split"><img class="big" src="img/surgery.jpg" alt="وحدة علاج الأسنان وأدواتها" loading="lazy"><div><h2>ما الذي نلتزم به معك</h2>${ticks(["نعرض عليك أكثر من خيار حين يوجد أكثر من خيار", "نكتب التكلفة قبل العلاج ونستأذنك في أي تغيير", "نحافظ على السن الطبيعي ما دام ذلك ممكناً", "نتابعك باتصال بعد الإجراءات الجراحية"])}<a class="btn dark" href="booking.html">احجز موعدك</a></div></div></section>
<section class="band soft"><div class="in"><h2>رحلة الأداة قبل أن تصل إليك</h2><ol class="flow"><li><h3>تنظيف</h3><p>تُغسل الأدوات بعد كل مراجع لإزالة البقايا.</p></li><li><h3>فحص وتغليف</h3><p>تُفحص ثم توضع في أكياس محكمة.</p></li><li><h3>تعقيم بالبخار</h3><p>تدخل جهاز الأوتوكليف بحرارة وضغط عاليين.</p></li><li><h3>فتح أمامك</h3><p>يُفتح الكيس المعقم عند جلوسك على الكرسي.</p></li></ol></div></section>
<section class="band"><div class="in split"><div><h2>تجهيزات تخدم التشخيص</h2><p>نستخدم الأشعة الرقمية والقياسات الدقيقة لنرى المشكلة كاملة، ونصنع التركيبات على مقاس أسنانك.</p>${ticks(["أشعة رقمية تظهر فوراً على الشاشة", "نماذج دقيقة للفكين قبل التركيبات والتقويم", "غرفة مخصصة للأطفال"])}</div><img class="big" src="img/crown.jpg" alt="نموذج لأسنان الفك أثناء تجهيز التركيبات" loading="lazy"></div></section>
${cta}`);

page("services", "الخدمات", "خدمات العيادة: متى تحتاجها، وكم تستغرق، وماذا تفعل بعدها.", `
${head("خدمات العيادة", "لكل خدمة: متى تحتاجها، وكم تستغرق، وما الذي تفعله بعدها.")}
<div class="scroll"><nav class="in" aria-label="الخدمات">${SERVICES.map((s) => `<a href="#${s.id}">${s.n}</a>`).join("")}</nav></div>
${SERVICES.map((s, i) => `<section class="band svc${i % 2 ? " soft" : ""}" id="${s.id}"><div class="in split"><img class="big" src="img/${s.img}.jpg" alt="" loading="lazy"><div><h2>${s.n}</h2><p>${s.d}</p><h3>تحتاجها إذا لاحظت</h3>${ticks(s.w)}<dl><div><dt>مدة الجلسة</dt><dd>${s.t}</dd></div><div><dt>عدد الزيارات</dt><dd>${s.v}</dd></div><div><dt>يبدأ من</dt><dd>${sar(s.from)}</dd></div></dl><p class="after"><b>بعد الزيارة:</b> ${s.a}</p><a class="btn dark" href="booking.html?service=${s.id}">احجز هذه الخدمة</a></div></div></section>`).join("\n")}
${cta}`);

page("doctors", "الأطباء", "أطباء العيادة وتخصصاتهم وأيام وجودهم.", `
${head("أطباء العيادة", "اختر الطبيب بحسب حالتك، أو اترك لنا ترشيح الأنسب عند الحجز.")}
<section class="band"><div class="in">${docs(true)}</div></section>
${cta}`);

page("prices", "الأسعار", "باقات الفحص والتنظيف وأسعار البداية لكل خدمة.", `
${head("أسعار تعرفها قبل الجلوس على الكرسي", "هذه أسعار البداية. التكلفة النهائية تُكتب لك بعد الفحص وقبل العلاج.")}
<section class="band"><div class="in"><ul class="plans">${PLANS.map((p) => `<li${p.hot ? ' class="hot"' : ""}><h2>${p.n}</h2><p>${p.s}</p><p class="price">${num(p.p)} <small>ريال</small></p>${ticks(p.l)}<a class="btn${p.hot ? "" : " dark"}" href="booking.html?service=${p.go}">احجز الباقة</a></li>`).join("")}</ul></div></section>
<section class="band soft"><div class="in"><h2>أسعار الخدمات</h2><table class="list"><thead><tr><th scope="col">الخدمة</th><th scope="col">الزيارات</th><th scope="col">يبدأ من</th></tr></thead><tbody>${SERVICES.map((s) => `<tr><th scope="row"><a href="services.html#${s.id}">${s.n}</a></th><td>${s.v}</td><td>${sar(s.from)}</td></tr>`).join("")}</tbody></table><p class="small">الأسعار تجريبية للعرض، وتُستبدل بأسعار العيادة الفعلية.</p></div></section>
${cta}`);

page("contact", "تواصل معنا", "عنوان العيادة وأوقات العمل وطرق التواصل.", `
${head("تواصل معنا", "فريق الاستقبال يرد على اتصالك خلال أوقات العمل.")}
<section class="band"><div class="in split"><div class="reach">
<a data-tel href="tel:${C.phone.replace(/\s/g, "")}">${ic("tel")}<span><b>الهاتف</b>${cf("phone")}</span></a>
<a data-mail href="mailto:${C.email}">${ic("mail")}<span><b>البريد</b>${cf("email")}</span></a>
<a data-map href="${C.map}" target="_blank" rel="noopener">${ic("pin")}<span><b>العنوان</b>${cf("address")}</span></a>
</div><div><h2>أوقات العمل</h2>${hours}<p class="open" data-open hidden></p><a class="btn dark" href="booking.html">احجز موعدك</a></div></div></section>
<section class="band kids"><div class="in"><h2>متى تذهب إلى الطوارئ مباشرة؟</h2><div class="two">${ticks(["تورم في الوجه أو الرقبة يمتد بسرعة", "صعوبة في التنفس أو البلع"])}${ticks(["نزيف لا يتوقف مع الضغط المستمر", "إصابة قوية في الوجه أو الفك"])}</div><p>اتصل بالهلال الأحمر السعودي على الرقم <a href="tel:997"><b>٩٩٧</b></a>.</p></div></section>
<section class="band"><div class="in faq"><div><h2>أسئلة شائعة</h2></div><div>${faq}</div></div></section>`);

page("booking", "احجز موعدك", "اختر الخدمة والطبيب والوقت وجهّز طلب موعدك.", `
${head("احجز موعدك", "اختر الخدمة والوقت، وراجع البطاقة قبل الإرسال.")}
<section class="band"><div class="in book">
<form id="f" novalidate>
  <label for="f-s">الخدمة<select id="f-s" required></select></label>
  <label for="f-d">الطبيب<select id="f-d"></select></label>
  <label for="f-date">اليوم<input type="date" id="f-date" required></label>
  <fieldset><legend>الوقت</legend><div class="chips" id="f-t"><p class="small">اختر اليوم أولاً لتظهر الأوقات.</p></div></fieldset>
  <label for="f-n">الاسم<input id="f-n" autocomplete="name" required></label>
  <label for="f-p">رقم الجوال<input id="f-p" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="05xxxxxxxx" required></label>
  <label for="f-m" class="w">ملاحظة للطبيب (اختياري)<textarea id="f-m" rows="3"></textarea></label>
  <p class="err w" id="err" role="alert" hidden></p>
  <button class="btn w" type="submit">جهّز طلب الموعد</button>
</form>
<aside class="card"><h2>بطاقة الموعد</h2><dl id="sum"></dl><div id="done" role="status" hidden></div></aside>
</div></section>`, `<script>window.DATA=${JSON.stringify({ s: SERVICES.map(({ id, n }) => ({ id, n })), d: DOCTORS.map(({ id, n, does, days, wd }) => ({ id, n, does, days, wd })) })}</script>\n`);

page("404", "الصفحة غير موجودة", "الصفحة المطلوبة غير موجودة.", `<section class="band ph lost"><div class="in"><h1>هذه الصفحة مخلوعة من مكانها</h1><p>ربما تغيّر الرابط أو حُذفت الصفحة.</p><a class="btn" href="index.html">عد إلى الرئيسية</a></div></section>`);

writeFileSync(path.join(DIR, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -10 460 480"><path d="${TOOTH}" fill="#07343a"/><path d="M110 170C150 236 250 236 290 170" fill="none" stroke="#ff7a6b" stroke-width="34" stroke-linecap="round"/></svg>`);
console.log("تم توليد الصفحات");
