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

export const THEMES = {
  iron:   { label:'حديدي داكن', a:'#FF6B2C', a2:'#E4551A', gold:'#FFB48F', bg:'#101010', card:'#191919', soft:'#202020', line:'#2C2C2C', ink:'#F6F6F6', ink2:'#C9C9C9', mute:'#8C8C8C', foot:'#0A0A0A', footText:'#9A9A9A', dark:true, font:'cairo', radius:'sharp', hero:'center', cards:'line', density:'normal', type:'display' },
  dental: { label:'عيادة (كحلي/ذهبي)', a:'#173B55', a2:'#0F2A3D', gold:'#D9C6A5', bg:'#F3F8FA', card:'#FFFFFF', soft:'#E9F0F1', line:'#DCE7EA', ink:'#12232E', ink2:'#4C606B', mute:'#7B8991', foot:'#0E2532', footText:'#A8BCC4', font:'cairo', radius:'soft', hero:'split', cards:'soft', density:'normal', type:'editorial' },
  airy:   { label:'فاتح وهادي', a:'#3A7D74', a2:'#2A5F58', gold:'#B9A67C', bg:'#FCFDFD', card:'#FFFFFF', soft:'#F4F9F8', line:'#E7EFEE', ink:'#1B2A2E', ink2:'#4E6166', mute:'#83979B', foot:'#14312F', footText:'#A6BDBB', font:'cairo', radius:'round', hero:'center', cards:'flat', density:'normal', type:'quiet' },
  earth:  { label:'دافي ترابي', a:'#8C5A2B', a2:'#6B431E', gold:'#C49A5E', bg:'#FBF7F1', card:'#FFFDF9', soft:'#F6EFE4', line:'#EBE0CF', ink:'#241B12', ink2:'#5C4C3B', mute:'#95836F', foot:'#241A11', footText:'#C2AE97', font:'cairo', radius:'soft', hero:'split', cards:'soft', density:'normal', type:'editorial' },
  mono:   { label:'بسيط جداً', a:'#111111', a2:'#000000', gold:'#8A8A8A', bg:'#FFFFFF', card:'#FFFFFF', soft:'#F5F5F5', line:'#E4E4E4', ink:'#0A0A0A', ink2:'#444444', mute:'#8A8A8A', foot:'#0A0A0A', footText:'#A3A3A3', font:'cairo', radius:'sharp', hero:'center', cards:'flat', density:'compact', type:'quiet' },
  teal:   { label:'أخضر طبي', a:'#0F6B5C', a2:'#0A4A40', gold:'#E0A32E', bg:'#FBFCFC', card:'#FFFFFF', soft:'#F1F6F5', line:'#E3ECEA', ink:'#16202B', ink2:'#4B5A68', mute:'#7C8A97', foot:'#12212B', footText:'#9DB0BD', font:'cairo', radius:'soft', hero:'split', cards:'soft', density:'normal', type:'editorial' }
};

export const FONTS = {
  cairo:   { label:'كايرو', css:'Cairo:wght@400;600;700;800', family:'Cairo' },
  tajawal: { label:'تجوال', css:'Tajawal:wght@400;500;700;800', family:'Tajawal' },
  almarai: { label:'المراعي', css:'Almarai:wght@400;700;800', family:'Almarai' },
  messiri: { label:'المسيري', css:'El+Messiri:wght@400;600;700', family:'El Messiri' },
  plex:    { label:'IBM بلكس', css:'IBM+Plex+Sans+Arabic:wght@400;500;600;700', family:'IBM Plex Sans Arabic' }
};

export const RADII = { soft:'دائري', round:'أكثر استدارة', sharp:'حواف حادة' };
const R = { soft:18, round:26, sharp:8 };

export const SECTIONS = [
  ['services','الخدمات / البرامج'],
  ['why','ليه إحنا'],
  ['steps','الخطوات'],
  ['reviews','آراء العملاء'],
  ['band','بانر الحجز / العرض'],
  ['faq','الأسئلة الشائعة']
];

export function defaultData(type = 'clinic') {
  return { name:'', type, city:'', phone:'', phoneText:'', address:'', hours:'', slug:'',
    theme:'teal', color:'', font:'cairo', radius:'soft', h1:'', sub:'', cta:'', badge:'', photo:'',
    services:null, sections:{ services:true, why:true, steps:true, reviews:true, band:true, faq:true } };
}


const ICONS = {
 plus:'<path d="M12 5v14M5 12h14"/>',
 heart:'<path d="M20.8 8.6a5 5 0 0 0-8.8-2.4 5 5 0 0 0-8.8 2.4c0 4.3 5.6 8.4 8.8 10.4 3.2-2 8.8-6.1 8.8-10.4Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"/>',
 shield:'<path d="M12 3l7 3v6c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3Z"/>',
 star:'<path d="M12 4l2.4 5.1 5.6.7-4.1 3.9 1.1 5.5L12 16.6 6.9 19.2 8 13.7 4 9.8l5.6-.7L12 4Z"/>',
 tag:'<path d="M20 12l-8 8-8-8V4h8l8 8Z"/><circle cx="8" cy="8" r="1.4"/>',
 truck:'<path d="M3 7h10v8H3zM13 10h4l3 3v2h-7z"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
 book:'<path d="M4 5h7a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H4zM20 5h-3a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
 wrench:'<path d="M15 4a4 4 0 0 0-3.4 6.1L4 17.7 6.3 20l7.6-7.6A4 4 0 1 0 15 4Z"/>',
 cutlery:'<path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11M15 3c2 2 2 5 0 7v11"/>',
 dumbbell:'<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>'
};
const ICON_SETS = { clinic:['plus','heart','clock'], gym:['dumbbell','star','clock'], service:['wrench','shield','chat'], education:['book','star','clock'], store:['tag','truck','star'] };
const icon = (type, i) => { const set = ICON_SETS[type] || ICON_SETS.service; const k = set[i % set.length]; return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[k] || ICONS.star) + '</svg>'; };

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill = (t, d) => String(t).replace(/\{(\w+)\}/g, (_, k) => d[k] ?? '');

export function renderSite(d) {
  const p = PROFILES[d.type] || PROFILES.service;
  const name = (d.name || '').trim() || 'اسم النشاط';
  const city = (d.city || '').trim() || 'مدينتك';
  const th = THEMES[d.theme] || THEMES.teal;
  const accent = d.color || th.a;
  const font = FONTS[d.font] || FONTS[th.font] || FONTS.cairo;
  const r = R[d.radius] || R[th.radius] || R.soft;
  const wa = String(d.phone || '').replace(/\D/g, '');
  const waLink = (msg) => `https://wa.me/${wa}?text=${encodeURIComponent(msg || '')}`;
  const T = s => esc(fill(s, { name, city }));
  const h1 = d.h1 ? d.h1 : fill(p.h1, { name, city });
  const sub = d.sub ? d.sub : fill(p.sub, { name, city });
  const cta = d.cta || p.cta;
  const sec = Object.assign({ services:true, why:true, steps:true, reviews:true, band:true, faq:true }, d.sections || {});
  const services = (Array.isArray(d.services) && d.services.length ? d.services : p.services)
    .map(s => Array.isArray(s) ? { t: s[0], x: s[1] } : s)
    .filter(s => s && (s.t || s.x)).slice(0, 6);
  const photo = d.photo
    ? `<img src="${esc(d.photo)}" alt="${esc(name)}">`
    : `<div class="ph"><span>${esc(name.trim().charAt(0))}</span><b>${esc(name)}</b><small>${esc(city)}</small><em class="tag">صورة النشاط</em></div>`;
  const svc = services.map((s, i) => `<article class="card"><div class="ic">${icon(d.type, i)}</div><h3>${esc(s.t || '')}</h3><p>${esc(s.x || '')}</p></article>`).join('');
  const why = p.why.map(([t, x]) => `<div class="why"><span class="tick">✓</span><div><b>${esc(t)}</b><p>${esc(x)}</p></div></div>`).join('');
  const steps = p.steps.map(([t, x], i) => `<div class="step"><span class="n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('');
  const revs = p.reviews.map(([q, n, m]) => `<figure class="rev"><div class="q">★★★★★</div><blockquote>${esc(q)}</blockquote><figcaption><span class="av">${esc(n.charAt(0))}</span><div><b>${esc(n)}</b><small>${esc(m)}</small></div></figcaption></figure>`).join('');
  const faq = p.faq.map(([q, a]) => `<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join('');
  const footerLine = [city, d.address].filter(Boolean).map(esc).join(' — ');
  return `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} | ${esc(city)}</title>
<meta name="description" content="${T(sub)}">
<meta name="theme-color" content="${esc(accent)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${font.css}&display=swap" rel="stylesheet">
<style>
:root{--a:${esc(accent)};--a2:${esc(th.a2)};--bg:${esc(th.bg)};--card:${esc(th.card)};--soft:${esc(th.soft)};--line:${esc(th.line)};--ink:${esc(th.ink)};--ink2:${esc(th.ink2)};--mute:${esc(th.mute)};--foot:${esc(th.foot)};--footText:${esc(th.footText)};--gold:${esc(th.gold || accent)};--r:${r}px}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:'${font.family}',system-ui,sans-serif;line-height:1.8;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
.wrap{width:min(1120px,100% - 36px);margin-inline:auto}
h1,h2,h3{line-height:1.3;font-weight:800}
.top{background:var(--a);color:${th.dark ? '#06231F' : '#fff'};font-size:.8rem;text-align:center;padding:8px 14px;font-weight:700}
header{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:14px;height:72px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.1rem}
.logo i{width:40px;height:40px;border-radius:calc(var(--r) * .66);background:var(--a);color:${th.dark ? '#06231F' : '#fff'};display:grid;place-items:center;font-style:normal;font-weight:800}
.logo small{display:block;font-size:.66rem;color:var(--mute);font-weight:600}
.nav .sp{flex:1}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;border-radius:calc(var(--r) * .66);font-weight:700;font-size:.96rem;transition:.2s;border:1.5px solid transparent;cursor:pointer;font-family:inherit}
.btn-p{background:var(--a);color:${th.dark ? '#06231F' : '#fff'};box-shadow:0 14px 26px -18px var(--a)}
.btn-p:hover{filter:brightness(1.07);transform:translateY(-2px)}
.btn-o{border-color:var(--line);background:var(--card);color:var(--a)}
.btn-o:hover{border-color:var(--a)}
.sm{padding:10px 18px;font-size:.88rem}
.hero{padding:56px 0 64px}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.kick{display:inline-flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 15px;font-size:.82rem;font-weight:700;color:var(--a);margin-bottom:18px}
.kick i{width:7px;height:7px;border-radius:50%;background:var(--a)}
h1{font-size:clamp(1.9rem,4vw,2.9rem);letter-spacing:-.01em}
.sub{color:var(--ink2);font-size:1.04rem;max-width:470px;margin:16px 0 26px}
.cta{display:flex;gap:11px;flex-wrap:wrap}
.hero .shot{position:relative}
.hero .shot img{border-radius:var(--r);width:100%;aspect-ratio:4/3.9;object-fit:cover;box-shadow:0 26px 50px -34px rgba(10,20,30,.6)}
.ph{position:relative;overflow:hidden;aspect-ratio:4/3.4;border-radius:var(--r);background:linear-gradient(155deg,var(--a),var(--a2));color:${th.dark ? '#06231F' : '#fff'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;box-shadow:0 26px 50px -34px rgba(10,20,30,.6)}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 18% 10%,rgba(255,255,255,.22),transparent 55%),radial-gradient(90% 80% at 85% 88%,rgba(0,0,0,.30),transparent 60%),repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 9px,transparent 9px 18px)}
.ph span{position:relative;z-index:1;width:62px;height:62px;border-radius:50%;border:2px solid rgba(255,255,255,.4);display:grid;place-items:center;font-size:1.9rem;font-weight:800;line-height:1;background:rgba(255,255,255,.10)}
.ph b{position:relative;z-index:1;font-size:1.05rem}.ph small{position:relative;z-index:1;opacity:.8;font-size:.82rem}
.ph .tag{position:absolute;z-index:1;bottom:10px;inset-inline-start:12px;font-style:normal;font-size:.64rem;font-weight:700;letter-spacing:.02em;background:rgba(0,0,0,.34);color:#fff;padding:3px 10px;border-radius:999px}
section{padding:64px 0}
section+section{padding-top:0}
.head{text-align:center;max-width:620px;margin:0 auto 36px}
.head .eb{color:var(--a);font-weight:800;font-size:.8rem;letter-spacing:.06em;margin-bottom:6px}
h2{font-size:clamp(1.45rem,2.7vw,2rem)}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:26px;transition:.25s}
.card:hover{transform:translateY(-3px);box-shadow:0 22px 44px -34px rgba(10,20,30,.55);border-color:var(--a)}
.card .ic svg{width:21px;height:21px}
.card .ic{width:44px;height:44px;border-radius:calc(var(--r) * .6);background:var(--soft);color:var(--a);display:grid;place-items:center;font-size:1.1rem;margin-bottom:14px}
.card h3{font-size:1.03rem;margin-bottom:6px}
.card p{font-size:.87rem;color:var(--mute);line-height:1.75}
.whys{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.why{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px;display:flex;gap:12px;align-items:flex-start}
.why .tick{width:28px;height:28px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;flex:none;font-size:.85rem}
.why b{font-size:.98rem;display:block;margin-bottom:3px}
.why p{font-size:.85rem;color:var(--mute);line-height:1.7}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.step{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:24px}
.step .n{width:30px;height:30px;border-radius:calc(var(--r) * .5);background:var(--a);color:${th.dark ? '#06231F' : '#fff'};display:grid;place-items:center;font-weight:800;font-size:.9rem;margin-bottom:12px}
.step h3{font-size:.96rem;margin-bottom:5px}
.step p{font-size:.84rem;color:var(--mute);line-height:1.7}
.revs{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.rev{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:26px}
.rev .q{color:#E0A32E;letter-spacing:2px;font-size:.9rem;margin-bottom:8px}
.rev blockquote{font-size:.92rem;color:var(--ink2);line-height:1.9}
.rev figcaption{display:flex;align-items:center;gap:10px;margin-top:14px}
.rev .av{width:36px;height:36px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;font-size:.85rem;flex:none}
.rev b{font-size:.87rem;display:block}.rev small{color:var(--mute);font-size:.75rem}
.band{background:linear-gradient(150deg,var(--a),var(--a2));border-radius:calc(var(--r) * 1.3);padding:44px;text-align:center;color:${th.dark ? '#06231F' : '#fff'}}
.band h2{color:inherit;margin-bottom:10px}
.band p{opacity:.86;font-size:.96rem;max-width:520px;margin:0 auto 22px}
.band .btn{background:${th.dark ? '#06231F' : '#fff'};color:${th.dark ? '#EAF2F7' : accent};padding:15px 32px;font-size:1.02rem}
.faq{max-width:780px;margin:0 auto}
details{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .72);padding:16px 20px;margin-bottom:10px}
summary{font-weight:700;font-size:.94rem;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}
summary::-webkit-details-marker{display:none}
summary:after{content:"+";color:var(--a);font-size:1.25rem;font-weight:700;line-height:1}
details[open] summary:after{content:"−"}
details p{font-size:.88rem;color:var(--mute);line-height:1.9;padding-top:8px}
footer{background:var(--foot);color:var(--footText);padding:44px 0 22px}
footer .wrap{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;align-items:flex-start}
footer b{color:#fff;display:block;margin-bottom:6px}
footer p,footer a{font-size:.86rem;line-height:2}
footer a:hover{color:#fff}
.copy{margin-top:22px;padding-top:16px;border-top:1px solid rgba(255,255,255,.1);font-size:.78rem;color:var(--footText);opacity:.85}
.sticky{display:none}
.hero-center .hero .wrap{grid-template-columns:1fr;text-align:center;gap:34px}
.hero-center .hero .sub{margin-inline:auto}
.hero-center .hero .cta{justify-content:center}
.hero-center .hero .shot{order:2;max-width:660px;margin-inline:auto;width:100%}
.hero-center .ph{aspect-ratio:16/7.5;max-height:320px}
.hero-center .hero .shot img{aspect-ratio:16/8.5}
.cards-flat .card{background:transparent;border-color:transparent;box-shadow:none;padding-inline:0}
.cards-line .card{border-width:2px}
.cards-line .why{border-width:2px}
.dens-compact section{padding:46px 0}
.dens-compact .card,.dens-compact .why,.dens-compact .step,.dens-compact .rev{padding:20px}
.type-display h1{font-size:clamp(2.35rem,5.4vw,3.9rem);font-weight:900;letter-spacing:-.02em;line-height:1.15}
.type-display h2{font-size:clamp(1.7rem,3.4vw,2.5rem);font-weight:900}
.type-display .kick{border-radius:9px;font-weight:800}
.type-display .head .eb{color:var(--gold)}
.type-editorial .head .eb,.type-editorial .kick{color:var(--gold)}
.type-quiet h1{font-weight:700;letter-spacing:0;font-size:clamp(1.8rem,3.4vw,2.5rem)}
.type-quiet h2{font-weight:700;font-size:clamp(1.3rem,2.3vw,1.7rem)}
.type-quiet .head .eb{letter-spacing:.14em;font-size:.7rem;color:var(--mute)}
.type-quiet .card,.type-quiet .why,.type-quiet .step,.type-quiet .rev{box-shadow:none}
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
 .sticky{display:flex;position:fixed;bottom:0;inset-inline:0;z-index:60;background:color-mix(in srgb,var(--bg) 96%,transparent);border-top:1px solid var(--line);padding:10px 14px;gap:10px;backdrop-filter:blur(8px)}
 .sticky .btn{flex:1}
 body{padding-bottom:72px}
}
</style></head><body class="hero-${th.hero || 'split'} cards-${th.cards || 'soft'} dens-${th.density || 'normal'} type-${th.type || 'editorial'}">
<div class="top">${d.badge ? esc(d.badge) : `${T(p.kicker)} — ${esc(name)}`}</div>
<header><div class="wrap nav">
  <a href="#top" class="logo"><i>${esc(name.trim().charAt(0))}</i><span>${esc(name)}<small>${esc(city)}</small></span></a>
  <span class="sp"></span>
  <a class="btn btn-p sm" href="${waLink('السلام عليكم، عايز أعرف تفاصيل أكتر عن ' + name)}">${esc(cta)}</a>
</div></header>
<div class="hero" id="top"><div class="wrap">
  <div>
    <span class="kick"><i></i>${T(p.kicker)}</span>
    <h1>${T(h1)}</h1>
    <p class="sub">${T(sub)}</p>
    <div class="cta">
      <a class="btn btn-p" href="${waLink('السلام عليكم، عايز أحجز في ' + name)}">${esc(cta)}</a>
      ${sec.services ? `<a class="btn btn-o" href="#services">${esc(p.cta2)}</a>` : ''}
    </div>
  </div>
  <div class="shot">${photo}</div>
</div></div>
${sec.services ? `<section id="services"><div class="wrap">
  <div class="head"><div class="eb">الخدمات</div><h2>${esc(p.servicesTitle)}</h2></div>
  <div class="grid3">${svc}</div>
</div></section>` : ''}
${sec.why ? `<section><div class="wrap">
  <div class="head"><div class="eb">ليه إحنا</div><h2>${esc(p.whyTitle)}</h2></div>
  <div class="whys">${why}</div>
</div></section>` : ''}
${sec.steps ? `<section><div class="wrap">
  <div class="head"><div class="eb">الخطوات</div><h2>${esc(p.stepsTitle)}</h2></div>
  <div class="steps">${steps}</div>
</div></section>` : ''}
${sec.reviews ? `<section><div class="wrap">
  <div class="head"><div class="eb">آراء العملاء</div><h2>كلام من اللي جرّبوا</h2></div>
  <div class="revs">${revs}</div>
</div></section>` : ''}
${sec.band ? `<section><div class="wrap">
  <div class="band"><h2>${esc(p.bookingTitle)}</h2><p>${T(p.bookingText)}</p>
  <a class="btn" href="${waLink('السلام عليكم، عايز أحجز في ' + name + ' — ' + city)}">كلمنا على واتساب</a></div>
</div></section>` : ''}
${sec.faq ? `<section><div class="wrap">
  <div class="head"><div class="eb">أسئلة متكررة</div><h2>أسئلة بتتكرر</h2></div>
  <div class="faq">${faq}</div>
</div></section>` : ''}
<footer><div class="wrap">
  <div><b>${esc(name)}</b><p>${footerLine || esc(city)}<br>${d.hours ? 'المواعيد: ' + esc(d.hours) + '<br>' : ''}واتساب: ${esc(d.phoneText || d.phone || '')}</p></div>
  <div><b>تواصل</b><p><a href="${waLink('السلام عليكم')}">واتساب</a><br>${sec.services ? `<a href="#services">${esc(p.servicesTitle)}</a>` : ''}</p></div>
  <div class="copy" style="width:100%;margin-top:0">© ${new Date().getFullYear()} ${esc(name)} — صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.</div>
</div></footer>
<div class="sticky"><a class="btn btn-p" href="${waLink('السلام عليكم، عايز أحجز في ' + name)}">${esc(cta)}</a></div>
</body></html>`;
}
