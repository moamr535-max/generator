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
  split:   { label:'كلاسيك (كروت)', family:'split',     a:'#0F6B5C', a2:'#0A4A40', gold:'#E0A32E', bg:'#FBFCFC', card:'#FFFFFF', soft:'#F1F6F5', line:'#E3ECEA', ink:'#16202B', ink2:'#4B5A68', mute:'#7C8A97', foot:'#12212B', footText:'#9DB0BD', font:'cairo', radius:'soft' },
  iron:    { label:'حديدي داكن',  family:'iron',      a:'#FF6B2C', a2:'#E4551A', gold:'#FFB48F', bg:'#101010', card:'#191919', soft:'#202020', line:'#2C2C2C', ink:'#F6F6F6', ink2:'#C9C9C9', mute:'#8C8C8C', foot:'#0A0A0A', footText:'#9A9A9A', dark:true, font:'cairo', radius:'sharp' },
  dental:  { label:'عيادة (كحلي/ذهبي)', family:'editorial', a:'#173B55', a2:'#0F2A3D', gold:'#B08A4A', bg:'#F3F8FA', card:'#FFFFFF', soft:'#E9F0F1', line:'#D8E4E7', ink:'#12232E', ink2:'#4C606B', mute:'#7B8991', foot:'#0E2532', footText:'#A8BCC4', font:'cairo', radius:'soft' },
  boutique:{ label:'دافي (بوتيك)', family:'boutique',  a:'#8C5A2B', a2:'#6B431E', gold:'#C49A5E', bg:'#FBF7F1', card:'#FFFDF9', soft:'#F6EFE4', line:'#EADFCE', ink:'#241B12', ink2:'#5C4C3B', mute:'#95836F', foot:'#241A11', footText:'#C2AE97', font:'cairo', radius:'round' },
  refgym:  { label:'جيم داكن (IRON HOUSE)', family:'refgym', a:'#FF6B2C', a2:'#E4551A', gold:'#FFB48F', bg:'#0B0B0B', card:'#151515', soft:'#111111', line:'#262626', ink:'#F7F7F7', ink2:'#C6C6C6', mute:'#8A8A8A', foot:'#050505', footText:'#9A9A9A', dark:true, font:'cairo', radius:'sharp' },
  refclinic:{ label:'عيادة (كلينيك)', family:'refclinic', a:'#173B55', a2:'#0F2A3D', gold:'#D9C6A5', bg:'#FFFFFF', card:'#FFFFFF', soft:'#F3F8FA', line:'#E1EAEE', ink:'#12232E', ink2:'#4C606B', mute:'#7B8991', foot:'#102F45', footText:'#CBDCE5', font:'cairo', radius:'soft' },
  aurora:   { label:'أورورا (نيلي)', family:'aurora', a:'#4F46E5', a2:'#7C3AED', gold:'#06B6D4', bg:'#F7F8FF', card:'#FFFFFF', soft:'#EEF0FF', line:'#E1E4F5', ink:'#14162B', ink2:'#4A4F6E', mute:'#7A7F9C', foot:'#12132B', footText:'#A9AEDB', font:'tajawal', radius:'soft' },
  auroramint:{ label:'أورورا (زمردي)', family:'aurora', a:'#059669', a2:'#0891B2', gold:'#F59E0B', bg:'#F4FBF8', card:'#FFFFFF', soft:'#E6F6EF', line:'#D5ECE2', ink:'#10231D', ink2:'#42615A', mute:'#73908A', foot:'#0C2420', footText:'#9CC9BE', font:'tajawal', radius:'soft' },
  noir:     { label:'نوار (أسود وذهبي)', family:'noir', a:'#C9A24D', a2:'#A8832F', gold:'#D8B567', bg:'#0E0D0B', card:'#161512', soft:'#14130F', line:'#2A261D', ink:'#F4EFE3', ink2:'#BDB5A2', mute:'#8A8372', foot:'#080807', footText:'#A59D89', dark:true, font:'messiri', radius:'sharp' },
  noirgreen:{ label:'نوار (أخضر وذهبي)', family:'noir', a:'#C8A862', a2:'#A98A45', gold:'#D9BC75', bg:'#0B1612', card:'#11201A', soft:'#0E1C16', line:'#233A30', ink:'#F1EEE2', ink2:'#B7C2B8', mute:'#7F9488', foot:'#070F0C', footText:'#9DB0A4', dark:true, font:'messiri', radius:'sharp' },
  fresh:    { label:'فريش (مرجاني)', family:'fresh', a:'#F2603F', a2:'#C94527', gold:'#FFC84A', bg:'#FFF8F1', card:'#FFFFFF', soft:'#FFEBDD', line:'#F6DCC9', ink:'#2B1A12', ink2:'#6B4C3E', mute:'#9C8070', foot:'#2B1A12', footText:'#E2C4B2', font:'almarai', radius:'round' },
  freshsky: { label:'فريش (سماوي)', family:'fresh', a:'#2D7FF9', a2:'#1B5CC4', gold:'#FFD24A', bg:'#F5F9FF', card:'#FFFFFF', soft:'#E4EFFF', line:'#D0E1F8', ink:'#10213A', ink2:'#44587A', mute:'#7587A6', foot:'#10213A', footText:'#B5C8E8', font:'almarai', radius:'round' },
  bold:     { label:'بولد (أصفر)', family:'bold', a:'#FFD400', a2:'#E0B800', gold:'#FF7A59', bg:'#FFFBEA', card:'#FFFFFF', soft:'#FFF2B8', line:'#111111', ink:'#111111', ink2:'#3A3A3A', mute:'#666666', foot:'#111111', footText:'#CFCFCF', onA:'#111111', font:'cairo', radius:'sharp' },
  boldred:  { label:'بولد (أحمر)', family:'bold', a:'#E5322D', a2:'#B81F1B', gold:'#FFD400', bg:'#F4F0E6', card:'#FFFFFF', soft:'#EAE3D2', line:'#111111', ink:'#111111', ink2:'#3A3A3A', mute:'#666666', foot:'#111111', footText:'#CFCFCF', onA:'#FFFFFF', font:'cairo', radius:'sharp' },
  calm:     { label:'هادئ (أخضر مريمي)', family:'calm', a:'#5E7C66', a2:'#455F4D', gold:'#C8A27A', bg:'#FBFAF6', card:'#FFFFFF', soft:'#F0F2EA', line:'#E1E5DB', ink:'#243028', ink2:'#58665D', mute:'#8A978E', foot:'#2A3A30', footText:'#BCCABF', font:'plex', radius:'soft' },
  calmclay: { label:'هادئ (طيني)', family:'calm', a:'#A9654B', a2:'#864B35', gold:'#D9B48F', bg:'#FCF8F4', card:'#FFFFFF', soft:'#F5ECE4', line:'#EADCCF', ink:'#33231B', ink2:'#6A5448', mute:'#9B857A', foot:'#3A2820', footText:'#D4BFB1', font:'plex', radius:'soft' }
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
    theme:'split', color:'', font:'cairo', radius:'soft', h1:'', sub:'', cta:'', badge:'', photo:'',
    services:null, sections:{ services:true, why:true, steps:true, reviews:true, band:true, faq:true },
    real:false };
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

export { FAMILIES } from './families.js';
import { FAMILIES } from './families.js';

export function renderSite(d) {
  const p = PROFILES[d.type] || PROFILES.service;
  const th = THEMES[d.theme] || THEMES.split;
  const fam = FAMILIES[th.family] || FAMILIES.split;
  const font = FONTS[d.font] || FONTS[th.font] || FONTS.cairo;
  const R = { soft:18, round:26, sharp:8 };
  const r = R[d.radius] || R[th.radius] || R.soft;
  const accent = d.color || th.a;
  const name = (d.name || '').trim() || 'اسم النشاط';
  const city = (d.city || '').trim() || 'مدينتك';
  const wa = String(d.phone || '').replace(/\D/g, '');
  const waLink = (msg) => `https://wa.me/${wa}?text=${encodeURIComponent(msg || '')}`;
  const T = s => esc(fill(s, { name, city }));
  const sec = Object.assign({ services:true, why:true, steps:true, reviews:true, band:true, faq:true }, d.sections || {});
  const list = (Array.isArray(d.services) && d.services.length ? d.services : p.services)
    .map(x => Array.isArray(x) ? { t: x[0], x: x[1] } : x)
    .filter(x => x && (x.t || x.x)).slice(0, 6);
  const initial = name.trim().charAt(0);
  const phInner = `<span>${esc(initial)}</span><b>${esc(name)}</b><small>${esc(city)}</small><em class="tag">صورة النشاط</em>`;
  const photo = d.photo ? `<img src="${esc(d.photo)}" alt="${esc(name)}">` : `<div class="ph">${phInner}</div>`;
  const photoWide = `<div class="shot">${photo}</div>`;
  const ICON = {
    clinic: ['plus','heart','clock'], gym: ['dumbbell','star','clock'], service: ['wrench','shield','chat'],
    education: ['book','star','clock'], store: ['tag','truck','star']
  };
  const PATH = {
    plus:'<path d="M12 5v14M5 12h14"/>', heart:'<path d="M20.8 8.6a5 5 0 0 0-8.8-2.4 5 5 0 0 0-8.8 2.4c0 4.3 5.6 8.4 8.8 10.4 3.2-2 8.8-6.1 8.8-10.4Z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"/>',
    shield:'<path d="M12 3l7 3v6c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3Z"/>', star:'<path d="M12 4l2.4 5.1 5.6.7-4.1 3.9 1.1 5.5L12 16.6 6.9 19.2 8 13.7 4 9.8l5.6-.7L12 4Z"/>',
    tag:'<path d="M20 12l-8 8-8-8V4h8l8 8Z"/><circle cx="8" cy="8" r="1.4"/>', truck:'<path d="M3 7h10v8H3zM13 10h4l3 3v2h-7z"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
    book:'<path d="M4 5h7a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H4zM20 5h-3a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
    wrench:'<path d="M15 4a4 4 0 0 0-3.4 6.1L4 17.7 6.3 20l7.6-7.6A4 4 0 1 0 15 4Z"/>',
    dumbbell:'<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>'
  };
  const svg = (type, i) => { const set = ICON[type] || ICON.service; const k = set[i % set.length];
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${PATH[k]}</svg>`; };
  const act = (i, t) => `<div class="svc-act"><button type="button" class="btn btn-o btn-sm" data-svc="${i}">عرض الخدمة</button><a class="btn btn-p btn-sm" href="${waLink('السلام عليكم، عايز أطلب ' + t)}">اطلب</a></div>`;
  /* a price only appears when the page has one, so pages without prices render
     exactly as before */
  const sprice = x => (x && x.price ? ` <span class="sprice">${esc(x.price)}</span>` : '');
  const svcCards = list.map((x, i) => `<article class="card"><div class="ic">${svg(d.type, i)}</div><h3>${esc(x.t)}</h3><p>${esc(x.x)}${sprice(x)}</p>${act(i, x.t)}</article>`).join('');
  const svcList = list.map((x, i) => `<div class="item"><div class="no">${String(i + 1).padStart(2, '0')}</div><div><h3>${esc(x.t)}</h3><p>${esc(x.x)}${sprice(x)}</p>${act(i, x.t)}</div></div>`).join('');
  const svcRows = list.map((x, i) => `<tr><td>${esc(x.t)}${act(i, x.t)}</td><td>${esc(x.x)}${sprice(x)}</td><td>${String(i + 1).padStart(2, '0')}</td></tr>`).join('');
  const svcRowsBig = list.map((x, i) => `<div class="row"><div class="big">${String(i + 1).padStart(2, '0')}</div><div><h3>${esc(x.t)}</h3><p>${esc(x.x)}${sprice(x)}</p>${act(i, x.t)}</div></div>`).join('');
  const why = p.why.map(([t, x]) => `<div class="why"><span class="tick">✓</span><div><b>${esc(t)}</b><p>${esc(x)}</p></div></div>`).join('');
  const whyRows = p.why.map(([t, x]) => `<div class="w"><b>${esc(t)}</b><p>${esc(x)}</p></div>`).join('');
  const whyChecks = p.why.map(([t, x]) => `<div class="chk"><span class="tick">✓</span><div><b>${esc(t)}</b><p>${esc(x)}</p></div></div>`).join('');
  const steps = p.steps.map(([t, x], i) => `<div class="step"><div class="n">${String(i + 1).padStart(2, '0')}</div><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('');
  const revs = p.reviews.map(([q, n, m]) => `<figure class="rev"><div class="q">★★★★★</div><blockquote>${esc(q)}</blockquote><figcaption><span class="av">${esc(n.charAt(0))}</span><div><b>${esc(n)}</b><small>${esc(m)}</small></div></figcaption></figure>`).join('');
  const revsStack = p.reviews.map(([q, n, m]) => `<figure class="rev"><blockquote>${esc(q)}</blockquote><figcaption class="who"><b>${esc(n)}</b>${esc(m)}</figcaption></figure>`).join('');
  const faq = p.faq.map(([q, a]) => `<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join('');
  const demo = d.demo !== false;
  if (!demo) sec.reviews = false;   /* the seeded reviews are demo content */
  /* every number and price below is invented demo content. A real client page
     must never carry claims about the business (customer counts, years, ratings,
     membership prices) that nobody verified, so they render only while the page
     is still a demo — the same switch that drops the reviews, gallery, team and
     rating badge. */
  const stats = demo ? [['٤٧','عميل هذا الشهر'],['٩٢٪','رجعوا تاني'],['٦','سنين خبرة'],['٢٤س','رد على الواتساب']]
    .map(([b, s]) => `<div class="stat"><b>${b}</b><small>${s}</small></div>`).join('') : '';
  const overlap = demo ? [['٦','سنين خبرة'],['١٢٤٠','عميل'],['٤.٩','تقييم']]
    .map(([b, s]) => `<div class="ov"><b>${b}</b><small>${s}</small></div>`).join('') : '';
  const gallery = demo ? ['صورة ١','صورة ٢','صورة ٣'].map(t => `<div>${t}</div>`).join('') : '';
  const pricing = demo ? [['الأساسي','٥٠٠','جنيه / شهر',['الخدمة الأساسية','متابعة على الواتساب']],
                   ['المتوسط','٩٠٠','جنيه / شهر',['كل الخدمات','أولوية في المواعيد','تقرير شهري']],
                   ['الكامل','١٤٠٠','جنيه / شهر',['كل حاجة','متابعة أسبوعية','دعم مباشر']]]
    .map(([n, pr, per, items]) => `<div class="plan"><div class="pn">${n}</div><div class="pr">${pr} <small>${per}</small></div><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('') : '';
  const feat4 = [...p.why, ['رد سريع على الواتساب','بنرد على استفسارك في نفس يوم التواصل.']].slice(0, 4)
    .map(([t, x], i) => `<div class="f4"><div class="f4ic">${svg(d.type, i)}</div><b>${esc(t)}</b><small>${esc(x)}</small></div>`).join('');
  const team = demo ? [['أحمد سامي','المؤسس والمسؤول'],['منة الله حسن','استشاري أول'],['كريم فؤاد','مسؤول المتابعة']]
    .map(([n, ro], i) => `<article class="tcard"><div class="tph"><span>${esc(n.charAt(0))}</span>${demo ? '<em>صورة توضيحية</em>' : ''}</div><div class="tb"><b>${esc(n)}</b><small>${esc(ro)}</small><a href="${waLink('السلام عليكم، عايز أتكلم مع ' + n)}">كلم الفريق</a></div></article>`).join('') : '';
  const gal4 = demo ? ['داخل المكان','التجهيزات','فريق العمل','تفاصيل من الشغل']
    .map((t, i) => `<figure class="gtile"><div class="gph"><span>${String(i + 1).padStart(2, '0')}</span></div><figcaption>${t}</figcaption></figure>`).join('') : '';
  const plans = demo ? [['الباقة الأساسية','٥٠٠','جنيه / شهر',['الخدمة الأساسية','متابعة على الواتساب','مواعيد مرنة'],false],
                 ['الباقة الكاملة','٩٠٠','جنيه / شهر',['كل الخدمات','أولوية في المواعيد','تقرير شهري','دعم مباشر'],true],
                 ['باقة العائلة','١٤٠٠','جنيه / شهر',['حتى ٣ أفراد','كل المزايا','متابعة أسبوعية'],false]]
    .map(([n, pr, per, items, hot]) => `<article class="pcard${hot ? ' hot' : ''}">${hot ? '<span class="ptag">الأكثر طلباً</span>' : ''}<b class="pname">${n}</b><div class="pnum">${pr}<small>${per}</small></div><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul><a class="btn ${hot ? 'btn-p' : 'btn-o'}" href="${waLink('السلام عليكم، عايز أشترك في ' + n)}">اشترك الآن</a></article>`).join('') : '';
  const slots = ['١١:٠٠ ص','١٢:٣٠ م','٢:٠٠ م','٤:٣٠ م','٦:٠٠ م','٨:٠٠ م']
    .map((t, i) => `<label class="slot"><input type="radio" name="slot"${i === 1 ? ' checked' : ''}><span>${t}</span></label>`).join('');
  const footerLine = [city, d.address].filter(Boolean).map(esc).join(' — ');
  const c = {
    p, th, font, r, accent, name, city, esc, T, waLink, sec, photo, photoWide,
    initial, badge: d.badge || `${T(p.kicker)} — ${esc(name)}`,
    kicker: p.kicker, h1: d.h1 || p.h1, sub: d.sub || p.sub, cta: d.cta || p.cta, cta2: p.cta2,
    servicesTitle: p.servicesTitle, whyTitle: p.whyTitle, stepsTitle: p.stepsTitle,
    bookingTitle: p.bookingTitle, bookingText: p.bookingText,
    phoneText: d.phoneText || d.phone || '', hoursLine: d.hours ? 'المواعيد: ' + esc(d.hours) + '<br>' : '',
    footerLine: footerLine || esc(city), year: new Date().getFullYear(),
    demo: d.demo !== false,               /* demo wording until the page carries real client data */
    svcCards, svcList, svcRows, svcRowsBig, act, list, why, whyRows, whyChecks, steps, revs, revsStack, faq, stats, overlap, gallery, pricing,
    rev1: p.reviews[0], feat4, team, gal4, plans, slots,
    waNum: wa, svg, type: d.type, h1b: String(d.h1 || p.h1).replace(/^\{name\}\s*—\s*/, '')
  };
  const html = fam(c);
  const kit = `<div id="svcDlg" class="svc-dlg" aria-hidden="true"><div class="svc-box" role="dialog" aria-modal="true"><button type="button" class="svc-x" aria-label="إغلاق">×</button><div class="svc-eb">تفاصيل الخدمة</div><h3 id="svcT"></h3><p id="svcX"></p><a id="svcWa" class="btn btn-p" href="#">اطلب على واتساب</a></div></div>
<script>
window.__SVC=${JSON.stringify(list.map(x => ({ t: x.t, x: x.x })))};
window.__WA=${JSON.stringify(wa)};
(function(){
  var d=document.getElementById('svcDlg'), t=document.getElementById('svcT'), x=document.getElementById('svcX'), w=document.getElementById('svcWa');
  function close(){ d.classList.remove('on'); d.setAttribute('aria-hidden','true'); }
  document.addEventListener('click', function(e){
    var b=e.target.closest('[data-svc]');
    if(b){ var s=window.__SVC[+b.dataset.svc]||{}; t.textContent=s.t||''; x.textContent=s.x||'';
      w.href='https://wa.me/'+window.__WA+'?text='+encodeURIComponent('السلام عليكم، عايز أطلب '+(s.t||''));
      d.classList.add('on'); d.setAttribute('aria-hidden','false'); return; }
    if(e.target.closest('.svc-x') || e.target===d){ close(); }
  });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); });
})();
</script>
<style>${demo ? '' : '#gallery{display:none}'}${list.some(x => x.price) ? '.sprice{display:block;width:fit-content;margin-top:8px;padding:3px 12px;border:1px solid var(--a);border-radius:99px;font-weight:800;font-size:.92em;color:var(--a)}' : ''}.svc-dlg{position:fixed;inset:0;z-index:200;background:rgba(8,14,18,.55);display:none;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(3px)}
.svc-dlg.on{display:flex}
.svc-box{background:var(--card,#fff);color:var(--ink,#111);border-radius:16px;max-width:460px;width:100%;padding:28px;position:relative;box-shadow:0 40px 80px -40px rgba(0,0,0,.6)}
.svc-box .svc-eb{font-size:.7rem;font-weight:800;letter-spacing:.14em;color:var(--a,#0F6B5C);margin-bottom:8px}
.svc-box h3{font-size:1.2rem;margin-bottom:8px}
.svc-box p{font-size:.92rem;color:var(--ink2,#555);line-height:1.9;margin-bottom:18px}
.svc-box .btn{width:100%}
.svc-x{position:absolute;top:12px;inset-inline-start:14px;border:0;background:transparent;font-size:1.5rem;line-height:1;cursor:pointer;color:var(--mute,#888)}
.svc-act{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.btn-sm{padding:9px 14px;font-size:.82rem;border-radius:calc(var(--r,14px) * .5)}</style>`;
  return html.replace('</body>', kit + '\n</body>');
}
