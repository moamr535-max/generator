export const PROFILES = {
  clinic: { label:'عيادة / مركز طبي', kicker:'عيادة في {city}',
    h1:'{name} — رعاية طبية تبدأ بالاستماع',
    sub:'فريق طبي متخصص، مواعيد منظمة، ومتابعة بعد الزيارة. احجز ميعادك في دقيقة على الواتساب.',
    cta:'احجز ميعادك', cta2:'شوف التخصصات', servicesTitle:'التخصصات والخدمات',
    services:[['فحص وتشخيص','فحص شامل وتشخيص دقيق، مع خطة علاج واضحة مكتوبة لك.'],['علاج ومتابعة','جلسات علاج ومتابعة دورية، وتقرير بكل زيارة يوصلك على الواتساب.'],['استشارة سريعة','استشارة قصيرة للحالات البسيطة، بدون انتظار وبدون حجز مسبق.']],
    whyTitle:'ليه المرضى بيثقوا فينا',
    why:[['وقت محترم للميعاد','المواعيد بتلتزم — متوسط الانتظار أقل من ١٠ دقايق.'],['شرح واضح قبل العلاج','بنشرح التشخيص والخطة والتكلفة قبل ما تبدأ أي خطوة.'],['متابعة بعد الزيارة','بنتابع معاك بعد الزيارة، وبنرد على استفساراتك على الواتساب.']],
    stepsTitle:'زيارتك خطوة بخطوة',
    steps:[['احجز على الواتساب','ابعت اسمك والخدمة اللي محتاجها، وبنأكدلك الميعاد.'],['تأكيد قبل الزيارة','بنفكرك قبل الميعاد بيوم، وبنقولك تجهيزات الزيارة.'],['الزيارة والخطة','الكشف والشرح والتكلفة قبل أي إجراء.'],['متابعة بعد الزيارة','تقرير ومتابعة على الواتساب.']],
    reviews:[['دخلت العيادة والانتظار كان ٥ دقايق بس، والدكتور شرحلي كل حاجة قبل ما يكتب العلاج.','سارة م.','زيارة الشهر اللي فات'],['أحسن حاجة إنهم بيتابعوا بعد الزيارة. كلموني بعد ٣ أيام أتأكد إن الحالة أحسن.','أحمد ع.','متابعة علاج']],
    bookingTitle:'احجز ميعادك دلوقتي', bookingText:'ابعتلنا اسمك والخدمة اللي محتاجها على الواتساب، وهنرد عليك بمواعيد متاحة في نفس اليوم.',
    faq:[['محتاج أحجز قبلها؟','الحجز على الواتساب أفضل عشان تضمن ميعادك، بس بنستقبل حالات بدون حجز لو فيه مكان.'],['بتقبلوا تأمين؟','بنقبل عدد من شركات التأمين — كلمنا على الواتساب وهنقولك لو شركتك ضمنهم.'],['العيادة فين؟','العيادة في {city} — العنوان بالتفصيل بيتبعتلك مع تأكيد الميعاد.']] },
  gym: { label:'جيم / مركز لياقة', kicker:'جيم في {city}',
    h1:'{name} — ابدأ من بكرة، مش من يوم الاتنين',
    sub:'أجهزة جديدة، كوتش معاك في التمرين، وبرنامج شهر كامل على مقاسك. أول حصة تجريبية مجانية.',
    cta:'احجز حصة تجريبية', cta2:'شوف البرامج', servicesTitle:'البرامج والاشتراكات',
    services:[['تمرين فردي مع كوتش','برنامج مخصص لهدفك، ومتابعة أسبوعية للوزن والقياسات.'],['حصص جماعية','حصص ساعة كاملة: حديد، كارديو، وتمارين وظيفية في مجموعات صغيرة.'],['تغذية ومتابعة','خطة أكل بسيطة تناسب يومك، مع تعديل كل أسبوعين.']],
    whyTitle:'ليه الناس بتكمل معانا',
    why:[['مفيش زحمة','الجيم بيتقفل على عدد محدود، فمفيش انتظار على الأجهزة.'],['كوتش بيعرف اسمك','كل عضو معاه كوتش مسؤول، بيشوفه في كل تمرين.'],['متابعة بالقياسات','قياسات ووزن كل أسبوعين، وتقرير بيوصلك على الواتساب.']],
    stepsTitle:'أول أسبوع معاك',
    steps:[['حصة تجريبية مجانية','تعالى جرّب يوم كامل، من غير أي التزام.'],['قياسات وهدف','بنقيس ونحدد هدف واقعي في ٤ أسابيع.'],['برنامج على مقاسك','تمارين وأكل مناسبين ليومك ومستواك.'],['متابعة كل أسبوعين','تقرير تقدم وتعديل البرنامج.']],
    reviews:[['كنت بجدد الاشتراك كل سنة وبحضر شهرين. هنا الكوتش بيسأل عليّ لو غبت، وكملت ٤ شهور متواصلة.','محمود ر.','عضو من ٤ شهور'],['الأجهزة نضيفة والزحمة مش موجودة، وده اللي خلاني التزم.','منة ص.','عضو من ٧ شهور']],
    bookingTitle:'احجز حصتك التجريبية', bookingText:'ابعتلنا اسمك والوقت اللي يناسبك، وأول حصة على حسابنا.',
    faq:[['الحصة التجريبية بفلوس؟','لأ، مجانية تماماً ومن غير أي التزام.'],['فيه كوتش للسيدات؟','أيوه، فيه كوتشات سيدات وفترات مخصصة للسيدات.'],['الاشتراك بيبدأ إمتى؟','من أول يوم تدخل فيه الجيم، مش من يوم الدفع.']] },
  service: { label:'خدمة / نشاط تجاري', kicker:'خدمة في {city}',
    h1:'{name} — شغل بيتعمل مرة واحدة، صح',
    sub:'فريق متخصص، سعر واضح من الأول، وضمان على الشغل. اطلب معاينة أو عرض سعر في دقيقة على الواتساب.',
    cta:'اطلب عرض سعر', cta2:'شوف خدماتنا', servicesTitle:'خدماتنا',
    services:[['معاينة وتقييم','بنزور المكان أو نراجع التفاصيل، وبنطلعلك عرض سعر مكتوب.'],['تنفيذ بفريق متخصص','فريق ثابت، مواعيد متفق عليها، ونضافة بعد الشغل.'],['ضمان وصيانة','ضمان على الشغل، وصيانة سريعة لو حصل أي مشكلة.']],
    whyTitle:'ليه بتختارنا',
    why:[['سعر واضح من الأول','عرض سعر مكتوب قبل بدء الشغل، بدون إضافات بعد كده.'],['مواعيد بتلتزم','بنحدد ميعاد ونلتزم بيه، وبنبلغك لو حصل أي تغيير.'],['ضمان على الشغل','ضمان مكتوب، وخدمة ما بعد التنفيذ.']],
    stepsTitle:'إزاي بنشتغل',
    steps:[['كلمنا على الواتساب','ابعت تفاصيل الخدمة اللي محتاجها.'],['معاينة وعرض سعر','بنحدد ميعاد معاينة، وبعدها عرض سعر مكتوب.'],['تنفيذ في الميعاد','فريق متخصص بينفذ الشغل في الميعاد المتفق عليه.'],['تسليم وضمان','تسليم مع فحص، وضمان مكتوب.']],
    reviews:[['عرض السعر كان واضح من الأول، والشغل خلص في الميعاد بالظبط.','هدى ك.','عميلة'],['اتأخروا يوم واحد وبلغوني قبلها. الشغل نفسه ممتاز.','كريم ش.','عميل']],
    bookingTitle:'اطلب عرض سعر', bookingText:'ابعتلنا تفاصيل الخدمة على الواتساب، وهنرد عليك بعرض سعر في نفس اليوم.',
    faq:[['بتشتغلوا فين؟','بنشتغل في {city} والمناطق اللي حواليها.'],['الدفع إزاي؟','دفعة مقدمة بسيطة والباقي بعد التسليم.'],['فيه ضمان؟','أيوه، ضمان مكتوب على الشغل.']] }
};
PROFILES.education = { ...PROFILES.service, label:'مركز تعليمي', kicker:'مركز تعليمي في {city}',
  h1:'{name} — ابنك يفهم، مش بس يحفظ', sub:'مجموعات صغيرة، مدرسين متخصصين، وتقرير أسبوعي للأهل على الواتساب.',
  cta:'احجز حصة تجريبية', cta2:'شوف البرامج', servicesTitle:'البرامج', whyTitle:'ليه الأهل بيختارونا',
  bookingTitle:'احجز حصة تجريبية مجانية', bookingText:'ابعت اسم الطالب والصف على الواتساب، وهنكلمك في نفس اليوم.' };
PROFILES.store = { ...PROFILES.service, label:'متجر / منتجات', kicker:'متجر في {city}',
  h1:'{name} — منتجات مختارة وتوصيل لكل مصر', sub:'منتجات مختارة بعناية، دفع عند الاستلام، وتوصيل في ٢٤–٤٨ ساعة.',
  cta:'اطلب على واتساب', cta2:'شوف المنتجات', servicesTitle:'الأقسام', whyTitle:'ليه تشتري مننا',
  bookingTitle:'اطلب دلوقتي', bookingText:'ابعتلنا المنتج اللي عايزه على الواتساب، وهنأكدلك السعر والتوصيل.' };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill = (t, d) => String(t).replace(/\{(\w+)\}/g, (_, k) => d[k] ?? '');
export function renderSite(d) {
  const p = PROFILES[d.type] || PROFILES.service;
  const name = d.name || 'اسم النشاط', city = d.city || 'مدينتك';
  const accent = d.color || '#0F6B5C';
  const wa = String(d.phone || '').replace(/\D/g, '');
  const waLink = (msg) => `https://wa.me/${wa}?text=${encodeURIComponent(msg || '')}`;
  const T = s => esc(fill(s, { name, city }));
  const photo = d.photo
    ? `<img src="${esc(d.photo)}" alt="${esc(name)}">`
    : `<div class="ph"><span>${esc(name.trim().charAt(0))}</span><b>${esc(name)}</b><small>${esc(city)}</small></div>`;
  const svc = p.services.map(([t, x], i) => `<article class="card"><div class="ic">${['✦','◈','❖'][i % 3]}</div><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('');
  const why = p.why.map(([t, x]) => `<div class="why"><span class="tick">✓</span><div><b>${esc(t)}</b><p>${esc(x)}</p></div></div>`).join('');
  const steps = p.steps.map(([t, x], i) => `<div class="step"><span class="n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('');
  const revs = p.reviews.map(([q, n, m]) => `<figure class="rev"><div class="q">★★★★★</div><blockquote>${esc(q)}</blockquote><figcaption><span class="av">${esc(n.charAt(0))}</span><div><b>${esc(n)}</b><small>${esc(m)}</small></div></figcaption></figure>`).join('');
  const faq = p.faq.map(([q, a]) => `<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join('');
  return `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} | ${esc(city)}</title>
<meta name="description" content="${T(p.sub)}">
<meta name="theme-color" content="${esc(accent)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--a:${esc(accent)};--ink:#16202B;--ink2:#4B5A68;--mute:#7C8A97;--bg:#FBFCFC;--soft:#F2F6F6;--line:#E5ECEC}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:Cairo,system-ui,sans-serif;line-height:1.8;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
.wrap{width:min(1120px,100% - 36px);margin-inline:auto}
h1,h2,h3{line-height:1.3;font-weight:800}
.top{background:var(--a);color:#fff;font-size:.8rem;text-align:center;padding:8px 14px;font-weight:600}
header{position:sticky;top:0;z-index:50;background:rgba(251,252,252,.95);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:14px;height:72px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.1rem}
.logo i{width:40px;height:40px;border-radius:12px;background:var(--a);color:#fff;display:grid;place-items:center;font-style:normal;font-weight:800}
.nav .sp{flex:1}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;border-radius:12px;font-weight:700;font-size:.96rem;transition:.2s;border:1.5px solid transparent}
.btn-p{background:var(--a);color:#fff;box-shadow:0 14px 26px -16px var(--a)}
.btn-p:hover{filter:brightness(1.08);transform:translateY(-2px)}
.btn-o{border-color:var(--line);background:#fff;color:var(--a)}
.btn-o:hover{border-color:var(--a)}
.sm{padding:10px 18px;font-size:.88rem}
.hero{padding:56px 0 64px}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.kick{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 15px;font-size:.82rem;font-weight:700;color:var(--a);margin-bottom:18px}
.kick i{width:7px;height:7px;border-radius:50%;background:var(--a)}
h1{font-size:clamp(1.9rem,4vw,2.9rem);letter-spacing:-.01em}
.sub{color:var(--ink2);font-size:1.04rem;max-width:470px;margin:16px 0 26px}
.cta{display:flex;gap:11px;flex-wrap:wrap}
.hero .shot{position:relative}
.hero .shot img{border-radius:24px;width:100%;aspect-ratio:4/3.9;object-fit:cover;box-shadow:0 26px 50px -30px rgba(22,32,43,.55)}
.ph{aspect-ratio:4/3.6;border-radius:24px;background:linear-gradient(150deg,var(--a),#12222E);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 26px 50px -30px rgba(22,32,43,.55)}
.ph span{font-size:4.4rem;font-weight:800;opacity:.9;line-height:1}
.ph b{font-size:1.15rem}.ph small{opacity:.7;font-size:.85rem}
section{padding:64px 0}
.head{text-align:center;max-width:600px;margin:0 auto 36px}
.head .eb{color:var(--a);font-weight:800;font-size:.8rem;letter-spacing:.06em;margin-bottom:6px}
h2{font-size:clamp(1.45rem,2.7vw,2rem)}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px;transition:.25s}
.card:hover{transform:translateY(-3px);box-shadow:0 22px 44px -30px rgba(22,32,43,.5);border-color:var(--a)}
.card .ic{width:44px;height:44px;border-radius:12px;background:var(--soft);color:var(--a);display:grid;place-items:center;font-size:1.1rem;margin-bottom:14px}
.card h3{font-size:1.03rem;margin-bottom:6px}
.card p{font-size:.87rem;color:var(--mute);line-height:1.75}
.whys{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.why{background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px;display:flex;gap:12px;align-items:flex-start}
.why .tick{width:28px;height:28px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;flex:none;font-size:.85rem}
.why b{font-size:.98rem;display:block;margin-bottom:3px}
.why p{font-size:.85rem;color:var(--mute);line-height:1.7}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.step{background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px;position:relative}
.step .n{width:30px;height:30px;border-radius:9px;background:var(--a);color:#fff;display:grid;place-items:center;font-weight:800;font-size:.9rem;margin-bottom:12px}
.step h3{font-size:.96rem;margin-bottom:5px}
.step p{font-size:.84rem;color:var(--mute);line-height:1.7}
.revs{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.rev{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px}
.rev .q{color:#E0A32E;letter-spacing:2px;font-size:.9rem;margin-bottom:8px}
.rev blockquote{font-size:.92rem;color:var(--ink2);line-height:1.9}
.rev figcaption{display:flex;align-items:center;gap:10px;margin-top:14px}
.rev .av{width:36px;height:36px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;font-size:.85rem;flex:none}
.rev b{font-size:.87rem;display:block}.rev small{color:var(--mute);font-size:.75rem}
.band{background:linear-gradient(150deg,var(--a),#102A38);border-radius:24px;padding:44px;text-align:center;color:#fff}
.band h2{color:#fff;margin-bottom:10px}
.band p{color:rgba(255,255,255,.82);font-size:.96rem;max-width:520px;margin:0 auto 22px}
.band .btn{background:#fff;color:var(--a);padding:15px 32px;font-size:1.02rem}
.faq{max-width:780px;margin:0 auto}
details{background:#fff;border:1px solid var(--line);border-radius:13px;padding:16px 20px;margin-bottom:10px}
summary{font-weight:700;font-size:.94rem;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}
summary::-webkit-details-marker{display:none}
summary:after{content:"+";color:var(--a);font-size:1.25rem;font-weight:700;line-height:1}
details[open] summary:after{content:"−"}
details p{font-size:.88rem;color:var(--mute);line-height:1.9;padding-top:8px}
footer{background:#12212B;color:#9DB0BD;padding:44px 0 22px}
footer .wrap{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;align-items:flex-start}
footer b{color:#fff;display:block;margin-bottom:6px}
footer p,footer a{font-size:.86rem;line-height:2}
footer a:hover{color:#fff}
.copy{margin-top:22px;padding-top:16px;border-top:1px solid rgba(255,255,255,.1);font-size:.78rem;color:#7E93A1}
.sticky{display:none}
@media(max-width:900px){
 .hero .wrap{grid-template-columns:1fr;gap:28px}
 .grid3,.whys{grid-template-columns:1fr}
 .steps{grid-template-columns:1fr 1fr}
 .revs{grid-template-columns:1fr}
 .band{padding:30px 20px}
 footer .wrap{flex-direction:column}
}
@media(max-width:600px){
 .steps{grid-template-columns:1fr}
 .hero{padding:30px 0 40px}
 section{padding:44px 0}
 h1{font-size:1.65rem}
 .sticky{display:flex;position:fixed;bottom:0;inset-inline:0;z-index:60;background:rgba(255,255,255,.97);border-top:1px solid var(--line);padding:10px 14px;gap:10px;backdrop-filter:blur(8px)}
 .sticky .btn{flex:1}
 body{padding-bottom:72px}
}
</style></head><body>
<div class="top">${T(p.kicker)} — ${esc(name)}</div>
<header><div class="wrap nav">
  <a href="#" class="logo"><i>${esc(name.trim().charAt(0))}</i><span>${esc(name)}<small style="display:block;font-size:.66rem;color:var(--mute);font-weight:600">${esc(city)}</small></span></a>
  <span class="sp"></span>
  <a class="btn btn-p sm" href="${waLink('السلام عليكم، عايز أعرف تفاصيل أكتر عن ' + name)}">${esc(p.cta)}</a>
</div></header>
<div class="hero"><div class="wrap">
  <div>
    <span class="kick"><i></i>${T(p.kicker)}</span>
    <h1>${T(p.h1)}</h1>
    <p class="sub">${T(p.sub)}</p>
    <div class="cta">
      <a class="btn btn-p" href="${waLink('السلام عليكم، عايز أحجز في ' + name)}">${esc(p.cta)}</a>
      <a class="btn btn-o" href="#services">${esc(p.cta2)}</a>
    </div>
  </div>
  <div class="shot">${photo}</div>
</div></div>
<section id="services"><div class="wrap">
  <div class="head"><div class="eb">الخدمات</div><h2>${esc(p.servicesTitle)}</h2></div>
  <div class="grid3">${svc}</div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="head"><div class="eb">ليه إحنا</div><h2>${esc(p.whyTitle)}</h2></div>
  <div class="whys">${why}</div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="head"><div class="eb">الخطوات</div><h2>${esc(p.stepsTitle)}</h2></div>
  <div class="steps">${steps}</div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="head"><div class="eb">آراء العملاء</div><h2>كلام من اللي جرّبوا</h2></div>
  <div class="revs">${revs}</div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="band"><h2>${esc(p.bookingTitle)}</h2><p>${T(p.bookingText)}</p>
  <a class="btn" href="${waLink('السلام عليكم، عايز أحجز في ' + name + ' — ' + city)}">كلمنا على واتساب</a></div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="head"><div class="eb">أسئلة متكررة</div><h2>أسئلة بتتكرر</h2></div>
  <div class="faq">${faq}</div>
</div></section>
<footer><div class="wrap">
  <div><b>${esc(name)}</b><p>${esc(city)} — مصر<br>واتساب: ${esc(d.phoneText || d.phone || '')}</p></div>
  <div><b>تواصل</b><p><a href="${waLink('السلام عليكم')}">واتساب</a><br><a href="#services">${esc(p.servicesTitle)}</a></p></div>
  <div class="copy" style="width:100%;margin-top:0">© ${new Date().getFullYear()} ${esc(name)} — صفحة تجريبية أُنشئت بقالب جاهز.</div>
</div></footer>
<div class="sticky"><a class="btn btn-p" href="${waLink('السلام عليكم، عايز أحجز في ' + name)}">${esc(p.cta)}</a></div>
</body></html>`;
}
