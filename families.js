/* Layout families. Each family renders the whole page with its own structure,
   section order and CSS. engine.js builds the context object `c`. */

const head = c => `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.esc(c.name)} | ${c.esc(c.city)}</title>
<meta name="description" content="${c.T(c.sub)}">
<meta name="theme-color" content="${c.esc(c.accent)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font.css}&display=swap" rel="stylesheet">`;

const vars = c => `:root{--a:${c.esc(c.accent)};--a2:${c.esc(c.th.a2)};--gold:${c.esc(c.th.gold || c.accent)};--bg:${c.esc(c.th.bg)};--card:${c.esc(c.th.card)};--soft:${c.esc(c.th.soft)};--line:${c.esc(c.th.line)};--ink:${c.esc(c.th.ink)};--ink2:${c.esc(c.th.ink2)};--mute:${c.esc(c.th.mute)};--foot:${c.esc(c.th.foot)};--footText:${c.esc(c.th.footText)};--r:${c.r}px}`;

const base = c => `*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:'${c.font.family}',system-ui,sans-serif;line-height:1.8;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
h1,h2,h3{line-height:1.25;font-weight:800}
.wrap{width:min(1120px,100% - 36px);margin-inline:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;border-radius:calc(var(--r) * .6);font-weight:700;font-size:.95rem;border:1.5px solid transparent;cursor:pointer;font-family:inherit;transition:.2s}
.btn-p{background:var(--a);color:${c.th.dark ? '#0A0F0C' : '#fff'}}
.btn-o{background:var(--card);border-color:var(--line);color:var(--a)}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .7);padding:15px 18px;margin-bottom:9px}
.faq summary{font-weight:700;font-size:.93rem;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:"+";color:var(--a);font-weight:700;font-size:1.2rem;line-height:1}
.faq details[open] summary:after{content:"−"}
.faq details p{font-size:.87rem;color:var(--mute);line-height:1.9;padding-top:8px}
.sticky{display:none}
@media(max-width:600px){
  .sticky{display:flex;position:fixed;bottom:0;inset-inline:0;z-index:60;background:color-mix(in srgb,var(--bg) 96%,transparent);border-top:1px solid var(--line);padding:10px 14px;gap:10px;backdrop-filter:blur(8px)}
  .sticky .btn{flex:1}
  body{padding-bottom:72px}
}`;

const stickyBar = c => `<div class="sticky"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a></div>`;

/* ---------- FAMILY 1: split — clean business, cards, editorial rhythm ---------- */
const split = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
.top{background:var(--a);color:${c.th.dark ? '#0A0F0C' : '#fff'};text-align:center;font-size:.78rem;font-weight:700;padding:8px 14px}
header{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 93%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:14px;height:72px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.05rem}
.logo i{width:40px;height:40px;border-radius:calc(var(--r)*.6);background:var(--a);color:${c.th.dark ? '#0A0F0C' : '#fff'};display:grid;place-items:center;font-style:normal;font-weight:800}
.logo small{display:block;font-size:.66rem;color:var(--mute);font-weight:600}
.nav .sp{flex:1}
.hero{padding:56px 0 64px}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.kick{display:inline-flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 15px;font-size:.8rem;font-weight:700;color:var(--a);margin-bottom:16px}
.kick i{width:7px;height:7px;border-radius:50%;background:var(--a)}
h1{font-size:clamp(1.85rem,3.6vw,2.75rem);letter-spacing:-.01em}
.sub{color:var(--ink2);font-size:1.02rem;max-width:470px;margin:15px 0 24px}
.cta{display:flex;gap:10px;flex-wrap:wrap}
.shot img{border-radius:var(--r);width:100%;aspect-ratio:4/3.6;object-fit:cover}
.ph{position:relative;overflow:hidden;aspect-ratio:4/3.4;border-radius:var(--r);background:linear-gradient(155deg,var(--a),var(--a2));color:${c.th.dark ? '#0A0F0C' : '#fff'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 18% 10%,rgba(255,255,255,.22),transparent 55%),repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 9px,transparent 9px 18px)}
.ph span{position:relative;z-index:1;width:62px;height:62px;border-radius:50%;border:2px solid rgba(255,255,255,.4);display:grid;place-items:center;font-size:1.9rem;font-weight:800;background:rgba(255,255,255,.1)}
.ph b,.ph small{position:relative;z-index:1}
.ph .tag{position:absolute;z-index:1;bottom:10px;inset-inline-start:12px;font-style:normal;font-size:.64rem;background:rgba(0,0,0,.34);color:#fff;padding:3px 10px;border-radius:999px}
section{padding:60px 0}
.head{text-align:center;max-width:600px;margin:0 auto 34px}
.head .eb{color:var(--gold);font-weight:800;font-size:.78rem;letter-spacing:.06em;margin-bottom:6px}
h2{font-size:clamp(1.4rem,2.6vw,1.95rem)}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:26px}
.card .ic{width:44px;height:44px;border-radius:calc(var(--r)*.55);background:var(--soft);color:var(--a);display:grid;place-items:center;margin-bottom:13px}
.card .ic svg{width:21px;height:21px}
.card h3{font-size:1.02rem;margin-bottom:6px}
.card p{font-size:.86rem;color:var(--mute)}
.whys{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.why{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px;display:flex;gap:12px}
.why .tick{width:27px;height:27px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;flex:none;font-size:.8rem}
.why b{font-size:.95rem;display:block;margin-bottom:3px}
.why p{font-size:.83rem;color:var(--mute)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}
.step{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px}
.step .n{width:29px;height:29px;border-radius:calc(var(--r)*.5);background:var(--a);color:${c.th.dark ? '#0A0F0C' : '#fff'};display:grid;place-items:center;font-weight:800;font-size:.85rem;margin-bottom:10px}
.step h3{font-size:.93rem;margin-bottom:4px}.step p{font-size:.82rem;color:var(--mute)}
.revs{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.rev{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:26px}
.rev .q{color:var(--gold);letter-spacing:2px;font-size:.85rem;margin-bottom:8px}
.rev blockquote{font-size:.9rem;color:var(--ink2);line-height:1.9}
.rev figcaption{display:flex;align-items:center;gap:10px;margin-top:13px}
.rev .av{width:35px;height:35px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;font-size:.82rem;flex:none}
.rev b{font-size:.85rem;display:block}.rev small{color:var(--mute);font-size:.74rem}
.band{background:linear-gradient(150deg,var(--a),var(--a2));border-radius:calc(var(--r)*1.3);padding:42px;text-align:center;color:${c.th.dark ? '#0A0F0C' : '#fff'}}
.band h2{color:inherit;margin-bottom:10px}.band p{opacity:.86;max-width:520px;margin:0 auto 20px;font-size:.94rem}
.band .btn{background:${c.th.dark ? '#0A0F0C' : '#fff'};color:${c.th.dark ? '#EAF2F7' : c.accent};padding:14px 30px}
.faq{max-width:760px;margin:0 auto}
footer{background:var(--foot);color:var(--footText);padding:42px 0 20px;margin-top:60px}
footer .wrap{display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap}
footer b{color:#fff;display:block;margin-bottom:5px}
footer p,footer a{font-size:.85rem;line-height:2}
.copy{margin-top:20px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);font-size:.76rem;width:100%}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr;gap:26px}.grid3,.whys{grid-template-columns:1fr}.steps{grid-template-columns:1fr 1fr}.revs{grid-template-columns:1fr}.band{padding:30px 20px}footer .wrap{flex-direction:column}}
@media(max-width:600px){.steps{grid-template-columns:1fr}.hero{padding:30px 0 40px}section{padding:42px 0}h1{font-size:1.6rem}}
</style></head><body>
<div class="top">${c.esc(c.badge)}</div>
<header><div class="wrap nav"><a href="#top" class="logo"><i>${c.esc(c.initial)}</i><span>${c.esc(c.name)}<small>${c.esc(c.city)}</small></span></a><span class="sp"></span><a class="btn btn-p" style="padding:10px 18px;font-size:.85rem" href="${c.waLink('السلام عليكم، عايز أعرف تفاصيل أكتر عن ' + c.name)}">${c.esc(c.cta)}</a></div></header>
<div class="hero" id="top"><div class="wrap"><div>
  <span class="kick"><i></i>${c.T(c.kicker)}</span>
  <h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div>
</div><div class="shot">${c.photo}</div></div></div>
${c.sec.services ? `<section id="services"><div class="wrap"><div class="head"><div class="eb">الخدمات</div><h2>${c.esc(c.servicesTitle)}</h2></div><div class="grid3">${c.svcCards}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap"><div class="head"><div class="eb">ليه إحنا</div><h2>${c.esc(c.whyTitle)}</h2></div><div class="whys">${c.why}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap"><div class="head"><div class="eb">الخطوات</div><h2>${c.esc(c.stepsTitle)}</h2></div><div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap"><div class="head"><div class="eb">آراء العملاء</div><h2>كلام من اللي جرّبوا</h2></div><div class="revs">${c.revs}</div></div></section>` : ''}
${c.sec.band ? `<section><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><div class="eb">أسئلة متكررة</div><h2>أسئلة بتتكرر</h2></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div></div></footer>
${stickyBar(c)}
</body></html>`;

/* ---------- FAMILY 2: iron — dark, full-bleed hero, stats strip, numbered list ---------- */
const iron = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
body{background:${c.esc(c.th.bg)}}
.top{background:var(--a);color:#140800;text-align:center;font-size:.76rem;font-weight:800;letter-spacing:.02em;padding:9px 14px}
header{position:absolute;top:44px;inset-inline:0;z-index:40}
.nav{display:flex;align-items:center;gap:12px;height:64px}
.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:1rem;color:#fff}
.logo i{width:38px;height:38px;border-radius:9px;background:var(--a);color:#140800;display:grid;place-items:center;font-style:normal;font-weight:900}
.logo small{display:block;font-size:.62rem;color:#8C8C8C;font-weight:600}
.nav .sp{flex:1}
.btn{border-radius:6px;font-weight:800}
.btn-p{background:var(--a);color:#140800}
.btn-o{background:transparent;border-color:#333;color:#EDEDED}
.hero{position:relative;min-height:640px;display:flex;align-items:center;padding:150px 0 90px;background:
  radial-gradient(80% 60% at 70% 0%,rgba(255,107,44,.20),transparent 60%),#0C0C0C;overflow:hidden}
.hero:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.022) 0 12px,transparent 12px 24px);pointer-events:none}
.hero .wrap{position:relative;z-index:2;display:grid;grid-template-columns:1.15fr .85fr;gap:44px;align-items:center}
.kick{display:inline-block;border:1px solid #3A2A22;background:#1A120E;color:#FFB48F;border-radius:6px;padding:5px 12px;font-size:.72rem;font-weight:800;letter-spacing:.04em;margin-bottom:18px}
h1{font-size:clamp(2.3rem,5vw,3.7rem);font-weight:900;line-height:1.12;letter-spacing:-.02em;color:#F7F7F7;text-transform:none}
.sub{color:#B4B4B4;font-size:1rem;max-width:460px;margin:16px 0 26px}
.cta{display:flex;gap:10px;flex-wrap:wrap}
.shot img{width:100%;aspect-ratio:3/3.6;object-fit:cover;border-radius:8px}
.ph{position:relative;overflow:hidden;aspect-ratio:3/3.4;border-radius:8px;border:1px solid #2A2A2A;background:linear-gradient(160deg,#1D1D1D,#101010);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#EDEDED}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(90% 70% at 25% 15%,rgba(255,107,44,.22),transparent 60%),repeating-linear-gradient(135deg,rgba(255,255,255,.04) 0 10px,transparent 10px 20px)}
.ph span{position:relative;z-index:1;width:64px;height:64px;border-radius:8px;background:var(--a);color:#140800;display:grid;place-items:center;font-size:2rem;font-weight:900}
.ph b,.ph small{position:relative;z-index:1}
.ph .tag{position:absolute;z-index:1;bottom:10px;inset-inline-start:12px;font-style:normal;font-size:.62rem;background:rgba(0,0,0,.5);color:#CFCFCF;padding:3px 9px;border-radius:4px}
.stats{background:#151515;border-block:1px solid #262626}
.stats .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:0}
.stat{padding:26px 18px;text-align:center;border-inline-start:1px solid #262626}
.stat:first-child{border:0}
.stat b{display:block;font-size:1.7rem;font-weight:900;color:var(--a);line-height:1.2}
.stat small{font-size:.76rem;color:#8C8C8C}
section{padding:74px 0;background:${c.esc(c.th.bg)}}
.head{max-width:640px;margin-bottom:34px}
.head .eb{color:var(--a);font-weight:900;font-size:.72rem;letter-spacing:.14em;margin-bottom:8px}
h2{font-size:clamp(1.7rem,3.2vw,2.4rem);font-weight:900;color:#F7F7F7;letter-spacing:-.01em}
.head p{color:#9A9A9A;font-size:.92rem;margin-top:8px}
.list{display:grid;grid-template-columns:1fr 1fr;gap:0 48px;border-top:1px solid #262626}
.item{display:grid;grid-template-columns:46px 1fr;gap:16px;padding:24px 0;border-bottom:1px solid #262626}
.item .no{font-size:.85rem;font-weight:900;color:var(--a);padding-top:3px}
.item h3{font-size:1.06rem;color:#F2F2F2;margin-bottom:5px}
.item p{font-size:.87rem;color:#909090;line-height:1.75}
.why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#262626;border:1px solid #262626}
.why{background:#141414;padding:26px 22px}
.why .tick{display:inline-grid;place-items:center;width:30px;height:30px;border:1px solid #3A3A3A;border-radius:6px;color:var(--a);font-weight:900;margin-bottom:12px;font-size:.85rem}
.why b{display:block;color:#F0F0F0;font-size:.97rem;margin-bottom:5px}
.why p{color:#8E8E8E;font-size:.84rem}
.steps{display:flex;gap:0;border-top:1px solid #262626}
.step{flex:1;padding:26px 20px 26px 0;border-inline-start:1px solid #262626;padding-inline-start:20px}
.step:first-child{border:0;padding-inline-start:0}
.step .n{font-size:1.9rem;font-weight:900;color:#2E2E2E;line-height:1;margin-bottom:10px}
.step h3{color:#F0F0F0;font-size:.95rem;margin-bottom:4px}.step p{color:#8C8C8C;font-size:.82rem}
.quote{border-inline-start:3px solid var(--a);padding-inline-start:28px;max-width:820px}
.quote blockquote{font-size:clamp(1.2rem,2.4vw,1.65rem);font-weight:800;line-height:1.6;color:#F4F4F4}
.quote figcaption{margin-top:16px;color:#8C8C8C;font-size:.84rem}
.quote figcaption b{color:var(--a)}
.band{background:var(--a);color:#140800;padding:52px 0}
.band .wrap{display:flex;align-items:center;justify-content:space-between;gap:26px;flex-wrap:wrap}
.band h2{color:#140800;margin-bottom:6px}
.band p{color:rgba(20,8,0,.78);font-size:.95rem;max-width:520px}
.band .btn{background:#140800;color:#fff;padding:15px 30px}
.faq{display:grid;grid-template-columns:1fr 1fr;gap:0 22px}
.faq details{background:transparent;border:0;border-bottom:1px solid #262626;border-radius:0;padding:16px 0;margin:0}
.faq summary{color:#EDEDED}
.faq details p{color:#8C8C8C}
footer{background:#0A0A0A;color:#8C8C8C;padding:40px 0 20px;border-top:1px solid #222}
footer .wrap{display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap}
footer b{color:#fff;display:block;margin-bottom:5px}
footer p,footer a{font-size:.84rem;line-height:2}
.copy{margin-top:18px;padding-top:14px;border-top:1px solid #1E1E1E;font-size:.74rem;width:100%}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr}.list{grid-template-columns:1fr;gap:0}.why-grid{grid-template-columns:1fr}.stats .wrap{grid-template-columns:1fr 1fr}.steps{flex-direction:column}.step{border-inline-start:0;border-top:1px solid #262626;padding-inline-start:0}.faq{grid-template-columns:1fr}.band .wrap{flex-direction:column;align-items:flex-start}}
@media(max-width:600px){.hero{min-height:auto;padding:120px 0 60px}h1{font-size:2.05rem}section{padding:48px 0}.stat b{font-size:1.4rem}}
</style></head><body>
<div class="top">${c.esc(c.badge)}</div>
<header><div class="wrap nav"><a href="#top" class="logo"><i>${c.esc(c.initial)}</i><span>${c.esc(c.name)}<small>${c.esc(c.city)}</small></span></a><span class="sp"></span><a class="btn btn-p" style="padding:9px 16px;font-size:.82rem" href="${c.waLink('السلام عليكم، عايز أعرف تفاصيل أكتر عن ' + c.name)}">${c.esc(c.cta)}</a></div></header>
<div class="hero" id="top"><div class="wrap">
  <div><span class="kick">${c.T(c.kicker)}</span><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div></div>
  <div class="shot">${c.photo}</div>
</div></div>
${c.stats ? `<div class="stats"><div class="wrap">${c.stats}</div></div>` : ''}
${c.sec.services ? `<section id="services"><div class="wrap"><div class="head"><div class="eb">SERVICES</div><h2>${c.esc(c.servicesTitle)}</h2></div><div class="list">${c.svcList}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap"><div class="head"><div class="eb">WHY US</div><h2>${c.esc(c.whyTitle)}</h2></div><div class="why-grid">${c.why}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap"><div class="head"><div class="eb">PROCESS</div><h2>${c.esc(c.stepsTitle)}</h2></div><div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap"><figure class="quote"><blockquote>«${c.esc(c.rev1[0])}»</blockquote><figcaption><b>${c.esc(c.rev1[1])}</b> — ${c.esc(c.rev1[2])}</figcaption></figure></div></section>` : ''}
${c.sec.band ? `<div class="band"><div class="wrap"><div><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p></div><a class="btn" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">كلمنا على واتساب</a></div></div>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><div class="eb">FAQ</div><h2>أسئلة بتتكرر</h2></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div></div></footer>
${stickyBar(c)}
</body></html>`;

/* ---------- FAMILY 3: editorial — text-only hero, hairline table, gallery, pricing ---------- */
const editorial = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
.top{border-bottom:1px solid var(--line);text-align:center;font-size:.75rem;font-weight:700;color:var(--ink2);padding:8px 14px}
header{border-bottom:1px solid var(--line);background:var(--bg)}
.nav{display:flex;align-items:center;gap:16px;height:70px}
.logo{font-weight:800;font-size:1rem}
.logo small{display:block;font-size:.62rem;color:var(--mute);font-weight:600;letter-spacing:.06em}
.nav .sp{flex:1}
.nav a.lnk{font-size:.82rem;font-weight:700;color:var(--ink2)}
.btn{border-radius:0;font-weight:700}
.btn-p{background:var(--ink);color:var(--bg)}
.btn-o{background:transparent;border-color:var(--ink);color:var(--ink)}
.hero{padding:84px 0 40px}
.hero .wrap{display:grid;grid-template-columns:1.35fr .65fr;gap:56px;align-items:end}
.kick{font-size:.72rem;font-weight:800;letter-spacing:.18em;color:var(--gold);margin-bottom:22px}
h1{font-size:clamp(2rem,4.4vw,3.15rem);font-weight:700;line-height:1.22;letter-spacing:-.015em}
.sub{color:var(--ink2);font-size:1rem;max-width:560px;margin:20px 0 28px;line-height:1.9}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.hero-side{border-top:2px solid var(--ink);padding-top:16px}
.hero-side b{display:block;font-size:.72rem;letter-spacing:.14em;color:var(--mute);margin-bottom:8px;font-weight:800}
.hero-side p{font-size:.86rem;color:var(--ink2);line-height:2}
.hero-side .ph{margin-top:18px;aspect-ratio:4/3;border-radius:0}
.ph{position:relative;overflow:hidden;background:var(--soft);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--ink2)}
.ph:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(0,0,0,.03) 0 8px,transparent 8px 16px)}
.ph span{position:relative;z-index:1;font-size:1.5rem;font-weight:800;width:50px;height:50px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;background:var(--bg)}
.ph b,.ph small{position:relative;z-index:1;font-size:.84rem}
.ph .tag{position:absolute;z-index:1;bottom:8px;inset-inline-start:10px;font-style:normal;font-size:.6rem;color:var(--mute)}
.shot img{aspect-ratio:4/3;object-fit:cover;border:1px solid var(--line)}
section{padding:56px 0;border-top:1px solid var(--line)}
.head{display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin-bottom:30px;flex-wrap:wrap}
.head .eb{font-size:.7rem;font-weight:800;letter-spacing:.18em;color:var(--mute)}
h2{font-size:clamp(1.3rem,2.4vw,1.75rem);font-weight:700}
.table{width:100%;border-collapse:collapse}
.table tr{border-top:1px solid var(--line)}
.table tr:last-child{border-bottom:1px solid var(--line)}
.table td{padding:20px 0;vertical-align:top;font-size:.9rem;color:var(--ink2)}
.table td:first-child{width:34%;font-weight:800;color:var(--ink);font-size:1rem;padding-inline-end:26px}
.table td:last-child{width:56px;text-align:end;color:var(--mute);font-size:.8rem;font-weight:700}
.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.gallery div{aspect-ratio:1/1;background:var(--soft);border:1px solid var(--line);display:grid;place-items:center;color:var(--mute);font-size:.72rem;letter-spacing:.1em}
.why{display:grid;grid-template-columns:repeat(2,1fr);gap:0 48px}
.why .w{padding:18px 0;border-bottom:1px solid var(--line)}
.why b{font-size:.96rem;display:block;margin-bottom:4px}
.why p{font-size:.85rem;color:var(--mute)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:26px}
.step .n{font-size:.7rem;font-weight:800;letter-spacing:.16em;color:var(--gold);margin-bottom:8px}
.step h3{font-size:.92rem;margin-bottom:4px}.step p{font-size:.82rem;color:var(--mute)}
.pull{max-width:760px}
.pull blockquote{font-size:clamp(1.15rem,2.2vw,1.5rem);font-weight:700;line-height:1.7;color:var(--ink)}
.pull figcaption{margin-top:14px;font-size:.82rem;color:var(--mute)}
.pricing{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line)}
.plan{padding:28px 24px;border-inline-start:1px solid var(--line)}
.plan:first-child{border:0}
.plan .pn{font-size:.72rem;font-weight:800;letter-spacing:.14em;color:var(--mute);margin-bottom:10px}
.plan .pr{font-size:1.7rem;font-weight:800;line-height:1.2}
.plan .pr small{font-size:.72rem;font-weight:600;color:var(--mute)}
.plan ul{list-style:none;margin-top:14px}
.plan li{font-size:.83rem;color:var(--ink2);padding:6px 0;border-top:1px dotted var(--line)}
.band{border-top:2px solid var(--ink);border-bottom:2px solid var(--ink);padding:44px 0}
.band .wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.band h2{max-width:560px}
.faq{max-width:820px}
footer{background:var(--foot);color:var(--footText);padding:38px 0 18px;margin-top:56px}
footer .wrap{display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap}
footer b{color:#fff;display:block;margin-bottom:5px}
footer p,footer a{font-size:.84rem;line-height:2}
.copy{margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);font-size:.74rem;width:100%}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr;gap:32px}.hero-side{display:none}.gallery{grid-template-columns:1fr 1fr}.why{grid-template-columns:1fr}.steps{grid-template-columns:1fr 1fr}.pricing{grid-template-columns:1fr}.plan{border-inline-start:0;border-top:1px solid var(--line)}.plan:first-child{border-top:0}footer .wrap{flex-direction:column}}
@media(max-width:600px){.hero{padding:52px 0 30px}h1{font-size:1.85rem}.steps{grid-template-columns:1fr}.table td:first-child{width:42%;padding-inline-end:14px}}
</style></head><body>
<div class="top">${c.esc(c.badge)}</div>
<header><div class="wrap nav"><a href="#top" class="logo">${c.esc(c.name)}<small>${c.esc(c.city)}</small></a><span class="sp"></span>${c.sec.services ? `<a class="lnk" href="#services">${c.esc(c.servicesTitle)}</a>` : ''}<a class="btn btn-p" style="padding:10px 18px;font-size:.82rem" href="${c.waLink('السلام عليكم، عايز أعرف تفاصيل أكتر عن ' + c.name)}">${c.esc(c.cta)}</a></div></header>
<div class="hero" id="top"><div class="wrap">
  <div><div class="kick">${c.T(c.kicker)}</div><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div></div>
  <div class="hero-side"><b>${c.esc(c.city)}</b><p>${c.hoursLine}واتساب ${c.esc(c.phoneText)}</p>${c.photo}</div>
</div></div>
${c.sec.services ? `<section id="services"><div class="wrap"><div class="head"><h2>${c.esc(c.servicesTitle)}</h2><div class="eb">الخدمات</div></div><table class="table">${c.svcRows}</table></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap"><div class="head"><h2>${c.esc(c.whyTitle)}</h2><div class="eb">ليه إحنا</div></div><div class="why">${c.whyRows}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap"><div class="head"><h2>${c.esc(c.stepsTitle)}</h2><div class="eb">الخطوات</div></div><div class="steps">${c.steps}</div></div></section>` : ''}
${c.demo ? `<section><div class="wrap"><div class="head"><h2>من شغلنا</h2><div class="eb">معرض</div></div><div class="gallery">${c.gallery}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap"><figure class="pull"><blockquote>«${c.esc(c.rev1[0])}»</blockquote><figcaption>${c.esc(c.rev1[1])} — ${c.esc(c.rev1[2])}</figcaption></figure></div></section>` : ''}
${c.pricing ? `<section><div class="wrap"><div class="head"><h2>الأسعار</h2><div class="eb">باقات</div></div><div class="pricing">${c.pricing}</div></div></section>` : ''}
${c.sec.band ? `<div class="band"><div class="wrap"><h2>${c.esc(c.bookingTitle)}</h2><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a></div></div>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><h2>أسئلة بتتكرر</h2><div class="eb">أسئلة</div></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div></div></footer>
${stickyBar(c)}
</body></html>`;

/* ---------- FAMILY 4: boutique — image-led hero, overlapping card, alternating rows ---------- */
const boutique = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
.top{background:var(--ink);color:var(--bg);text-align:center;font-size:.76rem;font-weight:700;padding:9px 14px}
header{position:absolute;top:46px;inset-inline:0;z-index:40}
.nav{display:flex;align-items:center;gap:12px;height:60px;padding-inline:18px;background:rgba(255,255,255,.93);backdrop-filter:blur(8px);border-radius:999px;box-shadow:0 18px 40px -30px rgba(0,0,0,.6)}
.logo{font-weight:800;font-size:.95rem}
.logo small{display:block;font-size:.6rem;color:var(--mute);font-weight:600}
.nav .sp{flex:1}
.btn{border-radius:999px;font-weight:700}
.btn-p{background:var(--a);color:#fff}
.btn-o{background:transparent;border-color:var(--line);color:var(--a)}
.hero{position:relative;padding:150px 0 0}
.hero-copy{max-width:720px;margin:0 auto;text-align:center;padding-bottom:34px}
.kick{display:inline-block;background:var(--soft);color:var(--a);border-radius:999px;padding:6px 16px;font-size:.76rem;font-weight:800;margin-bottom:16px}
h1{font-size:clamp(1.95rem,4.2vw,3rem);line-height:1.25;letter-spacing:-.01em}
.sub{color:var(--ink2);font-size:1rem;max-width:540px;margin:16px auto 24px}
.cta{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.hero-media .shot img{width:100%;aspect-ratio:16/7;object-fit:cover;border-radius:calc(var(--r)*1.4)}
.hero-media .ph{aspect-ratio:16/6.4;border-radius:calc(var(--r)*1.4)}
.ph{position:relative;overflow:hidden;background:linear-gradient(155deg,var(--a),var(--a2));color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 20% 10%,rgba(255,255,255,.2),transparent 55%),repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 10px,transparent 10px 20px)}
.ph span{position:relative;z-index:1;width:58px;height:58px;border-radius:50%;border:2px solid rgba(255,255,255,.45);display:grid;place-items:center;font-size:1.7rem;font-weight:800}
.ph b,.ph small{position:relative;z-index:1}
.ph .tag{position:absolute;z-index:1;bottom:10px;inset-inline-start:14px;font-style:normal;font-size:.62rem;background:rgba(0,0,0,.3);padding:3px 10px;border-radius:999px}
.overlap{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r)*1.2);box-shadow:0 30px 60px -40px rgba(0,0,0,.5);margin-top:-56px;position:relative;z-index:3;display:grid;grid-template-columns:repeat(3,1fr);overflow:hidden}
.ov{padding:24px 22px;border-inline-start:1px solid var(--line);text-align:center}
.ov:first-child{border:0}
.ov b{display:block;font-size:1.3rem;font-weight:800;color:var(--a)}
.ov small{font-size:.76rem;color:var(--mute)}
section{padding:64px 0}
.head{text-align:center;max-width:560px;margin:0 auto 36px}
.head .eb{color:var(--a);font-weight:800;font-size:.76rem;letter-spacing:.08em;margin-bottom:6px}
h2{font-size:clamp(1.4rem,2.7vw,2rem)}
.row{display:grid;grid-template-columns:110px 1fr;gap:26px;padding:26px 0;border-top:1px solid var(--line);align-items:start}
.row:last-child{border-bottom:1px solid var(--line)}
.row .big{font-size:2.6rem;font-weight:800;color:var(--a);opacity:.32;line-height:1}
.row h3{font-size:1.1rem;margin-bottom:5px}
.row p{font-size:.88rem;color:var(--mute);max-width:620px}
.checks{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.chk{display:flex;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r)*.9);padding:18px 20px}
.chk .tick{width:26px;height:26px;border-radius:50%;background:var(--soft);color:var(--a);display:grid;place-items:center;font-weight:800;font-size:.78rem;flex:none}
.chk b{display:block;font-size:.93rem;margin-bottom:3px}
.chk p{font-size:.82rem;color:var(--mute)}
.steps{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.step{background:var(--soft);border-radius:calc(var(--r)*.9);padding:24px}
.step .n{font-size:.7rem;font-weight:800;letter-spacing:.16em;color:var(--a);margin-bottom:8px}
.step h3{font-size:.98rem;margin-bottom:4px}.step p{font-size:.84rem;color:var(--ink2)}
.stack{display:grid;gap:14px;max-width:820px;margin:0 auto}
.rev{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r)*1.1);padding:24px 26px;display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center}
.rev blockquote{font-size:.94rem;color:var(--ink2);line-height:1.9}
.rev .who{text-align:end;font-size:.8rem;color:var(--mute);white-space:nowrap}
.rev .who b{display:block;color:var(--ink);font-size:.86rem}
.band{background:var(--ink);color:var(--bg);border-radius:calc(var(--r)*1.6);padding:52px 40px;text-align:center}
.band h2{color:inherit;margin-bottom:10px}
.band p{opacity:.8;max-width:520px;margin:0 auto 22px;font-size:.94rem}
.band .btn{background:var(--a);color:#fff;padding:15px 32px}
.faq{max-width:760px;margin:0 auto}
footer{background:var(--soft);color:var(--ink2);padding:40px 0 20px;margin-top:40px;border-top:1px solid var(--line)}
footer .wrap{display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap}
footer b{color:var(--ink);display:block;margin-bottom:5px}
footer p,footer a{font-size:.85rem;line-height:2}
.copy{margin-top:18px;padding-top:14px;border-top:1px solid var(--line);font-size:.74rem;width:100%;color:var(--mute)}
@media(max-width:900px){.overlap{grid-template-columns:1fr}.ov{border-inline-start:0;border-top:1px solid var(--line)}.ov:first-child{border-top:0}.checks{grid-template-columns:1fr}.steps{grid-template-columns:1fr}.row{grid-template-columns:64px 1fr;gap:16px}.row .big{font-size:2rem}.rev{grid-template-columns:1fr}.rev .who{text-align:start}footer .wrap{flex-direction:column}}
@media(max-width:600px){.hero{padding:120px 0 0}h1{font-size:1.75rem}header{top:44px}.nav{padding-inline:14px}section{padding:46px 0}.band{padding:34px 22px;border-radius:calc(var(--r)*1.1)}.hero-media .ph{aspect-ratio:4/3}}
</style></head><body>
<div class="top">${c.esc(c.badge)}</div>
<header><div class="wrap"><div class="nav"><a href="#top" class="logo">${c.esc(c.name)}<small>${c.esc(c.city)}</small></a><span class="sp"></span><a class="btn btn-p" style="padding:9px 18px;font-size:.8rem" href="${c.waLink('السلام عليكم، عايز أعرف تفاصيل أكتر عن ' + c.name)}">${c.esc(c.cta)}</a></div></div></header>
<div class="hero" id="top"><div class="wrap">
  <div class="hero-copy"><span class="kick">${c.T(c.kicker)}</span><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div></div>
  <div class="hero-media">${c.photoWide}</div>
${c.overlap ? `  <div class="overlap">${c.overlap}</div>` : ''}
</div></div>
${c.sec.services ? `<section id="services"><div class="wrap"><div class="head"><div class="eb">الخدمات</div><h2>${c.esc(c.servicesTitle)}</h2></div><div>${c.svcRowsBig}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap"><div class="head"><div class="eb">ليه إحنا</div><h2>${c.esc(c.whyTitle)}</h2></div><div class="checks">${c.whyChecks}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap"><div class="head"><div class="eb">الخطوات</div><h2>${c.esc(c.stepsTitle)}</h2></div><div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap"><div class="head"><div class="eb">آراء العملاء</div><h2>كلام من اللي جرّبوا</h2></div><div class="stack">${c.revsStack}</div></div></section>` : ''}
${c.sec.band ? `<section style="padding-top:0"><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><div class="eb">أسئلة متكررة</div><h2>أسئلة بتتكرر</h2></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div></div></footer>
${stickyBar(c)}
</body></html>`;


/* ============ REFERENCE FAMILY 1: IRON HOUSE gym, reproduced ============ */
const refgym = c => `${head(c)}
<style>${vars(c)}
${base(c)}
.nav{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 94%,transparent);border-bottom:1px solid var(--line);backdrop-filter:blur(10px)}
.nav .in{display:flex;align-items:center;justify-content:space-between;gap:16px;height:68px}
.brand{display:flex;align-items:center;gap:10px;font-weight:800}
.brand .mk{width:34px;height:34px;display:grid;place-items:center;background:var(--a);color:#0B0B0B;border-radius:5px;font-weight:800}
.brand b{font-size:.95rem;display:block;line-height:1.2}
.brand small{font-size:.6rem;letter-spacing:.24em;color:var(--mute);font-weight:700;display:block}
.nlinks{display:flex;gap:24px;font-size:.83rem;font-weight:700;color:var(--ink2)}
.nlinks a:hover{color:var(--a)}
.nav .btn{padding:10px 18px;font-size:.82rem}
.hero{position:relative;padding:64px 0 0;overflow:hidden}
.hero:before{content:"";position:absolute;inset-inline-start:-10%;top:-30%;width:70%;height:120%;background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--a) 22%,transparent),transparent 62%);pointer-events:none}
.hg{display:grid;grid-template-columns:1.05fr .95fr;gap:44px;align-items:center;position:relative}
.eyebrow{font-size:.66rem;letter-spacing:.32em;font-weight:800;color:var(--a);text-transform:uppercase;margin-bottom:18px;display:flex;align-items:center;gap:10px}
.eyebrow:before{content:"";width:26px;height:2px;background:var(--a)}
.hero h1{font-size:clamp(2.5rem,5.6vw,4.3rem);line-height:1.06;letter-spacing:-.02em;font-weight:800}
.hero h1 em{font-style:normal;color:var(--a)}
.hero p{color:var(--ink2);font-size:1.02rem;margin:22px 0 30px;max-width:46ch;line-height:1.9}
.hbtns{display:flex;gap:12px;flex-wrap:wrap}
.hero-media{position:relative}
.hero-media .shot{border-radius:calc(var(--r) * .4);overflow:hidden;border:1px solid var(--line)}
.hero-media img,.hero-media .ph{height:clamp(300px,44vw,470px)}
.ph{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;height:100%;min-height:280px;background:linear-gradient(160deg,#1E1E1E,#0B0B0B);color:#EDEDED}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(90% 70% at 22% 14%,color-mix(in srgb,var(--a) 26%,transparent),transparent 62%),repeating-linear-gradient(135deg,rgba(255,255,255,.04) 0 10px,transparent 10px 20px)}
.ph span{position:relative;z-index:1;width:58px;height:58px;border-radius:6px;background:var(--a);color:#140800;display:grid;place-items:center;font-size:1.7rem;font-weight:800}
.ph b,.ph small{position:relative;z-index:1}
.ph small{color:#AFAFAF;font-size:.78rem}
.ph .tag{position:absolute;z-index:1;bottom:10px;inset-inline-start:12px;font-style:normal;font-size:.62rem;background:rgba(0,0,0,.45);color:#fff;padding:3px 10px;border-radius:999px}
.hero-media .ph .tag{display:none}
.hbadge{position:absolute;bottom:16px;inset-inline-start:16px;display:inline-flex;align-items:center;gap:8px;background:var(--a);color:#0B0B0B;padding:10px 16px;border-radius:calc(var(--r) * .35);font-weight:800;font-size:.76rem;letter-spacing:.04em;box-shadow:0 14px 30px -18px #000}
.hbadge:before{content:"";width:7px;height:7px;border-radius:50%;background:#0B0B0B;opacity:.75}
.strip{border-block:1px solid var(--line);margin-top:60px;background:var(--soft)}
.strip .in{display:grid;grid-template-columns:repeat(4,1fr)}
.strip .s{padding:24px 20px;border-inline-start:1px solid var(--line);text-align:center}
.strip .s:first-child{border:0}
.strip b{display:block;font-size:1.6rem;color:var(--a);letter-spacing:-.01em}
.strip small{font-size:.72rem;color:var(--mute);font-weight:700;letter-spacing:.06em}
section{padding:78px 0}
.shead{margin-bottom:38px}
.shead .eb{font-size:.66rem;letter-spacing:.32em;font-weight:800;color:var(--a);text-transform:uppercase;margin-bottom:10px}
.shead h2{font-size:clamp(1.7rem,3.2vw,2.5rem);letter-spacing:-.01em}
.shead p{color:var(--ink2);margin-top:10px;font-size:.95rem;max-width:60ch}
.about{display:grid;grid-template-columns:.95fr 1.05fr;gap:44px;align-items:center}
.about .shot{border-radius:calc(var(--r) * .4);overflow:hidden;border:1px solid var(--line)}
.about .shot img,.about .shot .ph{height:380px}
.ticks{display:grid;gap:16px;margin-top:24px}
.tick-row{display:flex;gap:12px;align-items:flex-start}
.tick-row .k{width:26px;height:26px;flex:none;border-radius:4px;background:color-mix(in srgb,var(--a) 18%,transparent);color:var(--a);display:grid;place-items:center;font-weight:800;font-size:.8rem;margin-top:4px}
.tick-row b{display:block;font-size:.95rem}
.tick-row p{font-size:.86rem;color:var(--mute);line-height:1.8}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}
.pcard{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .5);padding:30px 26px;display:flex;flex-direction:column;position:relative}
.pcard.hot{border-color:var(--a);box-shadow:0 30px 70px -50px var(--a);background:color-mix(in srgb,var(--a) 7%,var(--card))}
.ptag{position:absolute;top:-11px;inset-inline-start:26px;background:var(--a);color:#0B0B0B;font-size:.64rem;font-weight:800;letter-spacing:.1em;padding:4px 10px;border-radius:3px}
.pname{font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:var(--mute);font-weight:800}
.pnum{font-size:2.5rem;font-weight:800;letter-spacing:-.02em;margin:10px 0 4px;display:flex;align-items:baseline;gap:8px}
.pnum small{font-size:.74rem;color:var(--mute);font-weight:700;letter-spacing:.04em}
.pcard ul{list-style:none;margin:18px 0 26px;display:grid;gap:9px}
.pcard li{font-size:.86rem;color:var(--ink2);padding-inline-start:20px;position:relative}
.pcard li:before{content:"";position:absolute;inset-inline-start:0;top:.62em;width:9px;height:2px;background:var(--a)}
.pcard .btn{margin-top:auto;width:100%}
.srows{display:grid;gap:0;border-top:1px solid var(--line)}
.srow{display:grid;grid-template-columns:56px 1fr;gap:20px;padding:24px 0;border-bottom:1px solid var(--line)}
.srow .sn{font-size:.8rem;font-weight:800;color:var(--a);letter-spacing:.1em}
.srow b{display:block;font-size:1.02rem;margin-bottom:5px}
.srow p{font-size:.85rem;color:var(--mute);line-height:1.85;max-width:70ch}
.srow .svc-act{margin-top:12px}
.f4grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.f4{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .45);padding:26px 22px}
.f4ic{width:40px;height:40px;border-radius:6px;background:color-mix(in srgb,var(--a) 16%,transparent);color:var(--a);display:grid;place-items:center;margin-bottom:16px}
.f4ic svg{width:20px;height:20px}
.f4 b{display:block;font-size:.95rem;margin-bottom:6px}
.f4 small{font-size:.82rem;color:var(--mute);line-height:1.8;display:block}
.tgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.tcard{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .45);overflow:hidden}
.tph{height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:linear-gradient(160deg,color-mix(in srgb,var(--a) 26%,var(--soft)),var(--soft));color:var(--a);font-size:2.4rem;font-weight:800}
.tph em{font-style:normal;font-size:.66rem;font-weight:700;color:var(--mute);letter-spacing:.06em}
.tb{padding:18px 20px 22px}
.tb b{display:block;font-size:1rem}
.tb small{display:block;color:var(--mute);font-size:.78rem;letter-spacing:.08em;margin-bottom:10px}
.tb a{font-size:.8rem;font-weight:700;color:var(--a);border-bottom:1px solid color-mix(in srgb,var(--a) 40%,transparent);padding-bottom:2px}
.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.gtile{margin:0}
.gph{height:180px;border-radius:calc(var(--r) * .35);background:linear-gradient(150deg,var(--soft),color-mix(in srgb,var(--a) 12%,var(--soft)));display:grid;place-items:center;border:1px solid var(--line)}
.gph span{font-size:1.5rem;font-weight:800;color:color-mix(in srgb,var(--a) 60%,var(--mute))}
.gtile figcaption{font-size:.76rem;color:var(--mute);margin-top:9px;font-weight:700}
.band{background:var(--a);color:#0B0B0B;border-radius:calc(var(--r) * .5);padding:52px 44px;display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap}
.band h2{font-size:clamp(1.6rem,3vw,2.3rem);letter-spacing:-.01em}
.band p{font-size:.92rem;opacity:.82;margin-top:8px;max-width:52ch}
.band .btn{background:#0B0B0B;color:#fff;border-color:#0B0B0B}
.voices{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.vc{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .45);padding:30px}
.vc .stars{color:var(--a);font-size:.8rem;letter-spacing:.16em;margin-bottom:14px}
.vc blockquote{font-size:1rem;line-height:1.95;color:var(--ink)}
.vc .who{display:flex;align-items:center;gap:10px;margin-top:20px}
.vc .who span{width:34px;height:34px;border-radius:50%;background:color-mix(in srgb,var(--a) 18%,transparent);color:var(--a);display:grid;place-items:center;font-weight:800;font-size:.8rem}
.vc .who b{display:block;font-size:.84rem}
.vc .who small{color:var(--mute);font-size:.72rem}
.faq details{background:var(--card)}
.contact{display:grid;grid-template-columns:.85fr 1.15fr;gap:40px;align-items:start}
.cinfo{display:grid;gap:14px;margin-top:22px}
.cinfo div{border:1px solid var(--line);border-radius:calc(var(--r) * .35);padding:14px 16px;background:var(--card)}
.cinfo b{display:block;font-size:.7rem;letter-spacing:.16em;color:var(--mute);text-transform:uppercase}
.cinfo span{font-size:.9rem;font-weight:700}
.form{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .5);padding:30px}
.form h3{font-size:1.1rem;margin-bottom:6px}
.form p.hint{font-size:.78rem;color:var(--mute);margin-bottom:18px}
.field{margin-bottom:13px}
.field label{display:block;font-size:.72rem;font-weight:700;color:var(--mute);margin-bottom:6px;letter-spacing:.06em}
.field input,.field select,.field textarea{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:calc(var(--r) * .3);background:var(--bg);color:var(--ink);font-family:inherit;font-size:.88rem}
.field textarea{min-height:84px;resize:vertical}
.form .btn{width:100%;margin-top:6px}
footer{background:var(--foot);color:var(--footText);padding:52px 0 26px;margin-top:0}
footer .top{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:32px;padding-bottom:30px;border-bottom:1px solid rgba(255,255,255,.08)}
footer b{color:#fff;font-size:1rem}
footer p{font-size:.84rem;line-height:2;margin-top:8px}
footer .copy{text-align:center;font-size:.74rem;padding-top:20px;opacity:.7}
@media(max-width:980px){
 .nlinks{display:none}
 .hg,.about,.contact{grid-template-columns:1fr;gap:30px}
 .strip .in{grid-template-columns:1fr 1fr}
 .strip .s:nth-child(3){border-inline-start:0}
 .plans,.f4grid,.tgrid{grid-template-columns:1fr 1fr}
 .ggrid{grid-template-columns:1fr 1fr}
 .voices{grid-template-columns:1fr}
 footer .top{grid-template-columns:1fr}
}
@media(max-width:640px){
 section{padding:52px 0}
 .plans,.f4grid,.tgrid{grid-template-columns:1fr}
 .band{padding:34px 24px}
 .hero{padding-top:38px}
 .hero h1{font-size:2.3rem}
 .hbadge{inset-inline-start:12px;bottom:12px;font-size:.7rem;padding:8px 12px}
 .ph .tag{display:none}
 .form,.vc,.pcard{padding:22px}
}
</style></head><body>
<header class="nav"><div class="wrap in">
  <a class="brand" href="#top"><span class="mk">${c.esc(c.initial)}</span><span><b>${c.esc(c.name)}</b><small>FITNESS HOUSE</small></span></a>
  <nav class="nlinks"><a href="#about">عن الجيم</a><a href="#plans">الاشتراكات</a><a href="#team">المدربون</a><a href="#contact">تواصل معنا</a></nav>
  <a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أبدأ في ' + c.name)}">ابدأ رحلتك</a>
</div></header>
<section class="hero" id="top"><div class="wrap">
  <div class="hg">
    <div>
      <div class="eyebrow">YOUR FITNESS. YOUR POWER.</div>
      <h1>${c.T(c.h1b)}<br><em>${c.esc(c.city)}</em></h1>
      <p>${c.T(c.sub)}</p>
      <div class="hbtns"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز حصة تجريبية في ' + c.name)}">${c.esc(c.cta)}</a><a class="btn btn-o" href="#plans">${c.esc(c.cta2)}</a></div>
    </div>
    <div class="hero-media">${c.photoWide}<span class="hbadge">أول حصة على حسابنا</span></div>
  </div>
</div>
${c.stats ? `<div class="strip"><div class="wrap in">${c.stats}</div></div>` : ''}
</section>
<section id="about"><div class="wrap">
  <div class="about">
    <div class="shot">${c.photo}</div>
    <div>
      <div class="shead" style="margin-bottom:20px"><div class="eb">THE HOUSE</div><h2>${c.esc(c.name)} في ${c.esc(c.city)}</h2><p>${c.T(c.bookingText)}</p></div>
      <div class="ticks">${c.why.replace(/class="why"/g, 'class="tick-row"').replace(/<span class="tick">✓<\/span>/g, '<span class="k">✓</span>')}</div>
      <div style="margin-top:26px"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أعرف تفاصيل الاشتراك')}">اعرف تفاصيل الاشتراك</a></div>
    </div>
  </div>
</div></section>
${c.sec.services && c.demo ? `<section id="plans" style="background:var(--soft)"><div class="wrap">
  <div class="shead"><div class="eb">MEMBERSHIP</div><h2>${c.esc(c.servicesTitle)}</h2><p>${c.list.map(x => c.esc(x.t)).join(' · ')}</p></div>
  <div class="plans">${c.plans}</div>
</div></section>` : ''}
<section${c.demo ? '' : ' id="plans"'}><div class="wrap">
  <div class="shead"><div class="eb">SERVICES</div><h2>${c.esc(c.servicesTitle)}</h2><p>كل خدمة ليها تفاصيلها — دوس «عرض الخدمة» تشوف الشرح، أو «اطلب» تكلمنا على واتساب.</p></div>
  <div class="srows">${c.list.map((x, i) => `<div class="srow"><div class="sn">${String(i + 1).padStart(2, '0')}</div><div><b>${c.esc(x.t)}</b><p>${c.esc(x.x)}${x.price ? ` <span class="sprice">${c.esc(x.price)}</span>` : ''}</p>${c.act(i, x.t)}</div></div>`).join('')}</div>
</div></section>
<section style="background:var(--soft)"><div class="wrap">
  <div class="shead"><div class="eb">BUILT FOR YOU</div><h2>${c.esc(c.whyTitle)}</h2></div>
  <div class="f4grid">${c.feat4}</div>
</div></section>
<section id="team" style="background:var(--soft)"><div class="wrap">
  <div class="shead"><div class="eb">THE PEOPLE</div><h2>الفريق اللي هيمشي معاك</h2>${c.demo ? '<p>أسماء توضيحية — تُستبدل بفريق النشاط الفعلي.</p>' : ''}</div>
  <div class="tgrid">${c.team}</div>
</div></section>
<section id="gallery"><div class="wrap">
  <div class="shead"><div class="eb">INSIDE THE HOUSE</div><h2>من جوه المكان</h2></div>
  <div class="ggrid">${c.gal4}</div>
</div></section>
${c.sec.band ? `<section style="padding-top:0"><div class="wrap"><div class="band"><div><h2>جاهز تبدأ رحلتك؟</h2><p>${c.T(c.bookingText)}</p></div><a class="btn" href="${c.waLink('السلام عليكم، جاهز أبدأ في ' + c.name)}">${c.esc(c.cta)}</a></div></div></section>` : ''}
${c.sec.reviews ? `<section style="background:var(--soft)"><div class="wrap">
  <div class="shead"><div class="eb">MEMBER VOICES</div><h2>كلام الأعضاء</h2></div>
  <div class="voices">${c.revs}</div>
</div></section>` : ''}
${c.sec.faq ? `<section id="faq"><div class="wrap">
  <div class="shead"><div class="eb">GOOD TO KNOW</div><h2>أسئلة بتتكرر</h2></div>
  <div class="faq">${c.faq}</div>
</div></section>` : ''}
<section id="contact" style="background:var(--soft)"><div class="wrap">
  <div class="contact">
    <div>
      <div class="shead" style="margin-bottom:16px"><div class="eb">FIND YOUR HOUSE</div><h2>تعالى شوف المكان</h2></div>
      <div class="cinfo">
        <div><b>العنوان</b><span>${c.footerLine}</span></div>
        <div><b>واتساب</b><span dir="ltr">${c.esc(c.phoneText)}</span></div>
        <div><b>المواعيد</b><span>${c.esc(c.hoursLine.replace('المواعيد: ', '').replace('<br>', '')) || 'يومياً من ٩ ص لـ ١١ م'}</span></div>
      </div>
    </div>
    <form class="form" id="gf">
      <h3>احجز حصتك التجريبية</h3>
      <p class="hint">النموذج بيجهز رسالة واتساب للجيم — مش بيسجل حجز لوحده.</p>
      <div class="field"><label>الاسم</label><input name="n" placeholder="اسمك" required></div>
      <div class="field"><label>الخدمة المطلوبة</label><select name="s">${c.list.map(x => `<option>${c.esc(x.t)}</option>`).join('')}</select></div>
      <div class="field"><label>رسالة</label><textarea name="m" placeholder="الوقت اللي يناسبك"></textarea></div>
      <button class="btn btn-p" type="submit">ابعت على واتساب</button>
    </form>
  </div>
</div></section>
<footer><div class="wrap">
  <div class="top">
    <div><b>${c.esc(c.name)}</b><p>${c.T(c.sub)}</p></div>
    <div><b>روابط</b><p><a href="#about">عن الجيم</a><br><a href="#plans">الاشتراكات</a><br><a href="#team">المدربون</a></p></div>
    <div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a><br>${c.footerLine}</p></div>
  </div>
  <div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div>
</div></footer>
${stickyBar(c)}
<script>
document.getElementById('gf').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;
  var msg='السلام عليكم، أنا '+f.n.value+' — عايز أحجز: '+f.s.value+(f.m.value?' — '+f.m.value:'');
  window.open('https://wa.me/${c.waNum}?text='+encodeURIComponent(msg),'_blank');
});
</script>
</body></html>`;
/* ============ REFERENCE FAMILY 2: dental clinic, reproduced ============ */
const refclinic = c => `${head(c)}
<style>${vars(c)}
${base(c)}
.topbar{background:var(--a);color:#fff;font-size:.74rem}
.topbar .in{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:8px 0;font-weight:600}
.topbar a{color:#fff;opacity:.9}
.nav{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 95%,transparent);border-bottom:1px solid var(--line);backdrop-filter:blur(8px)}
.nav .in{display:flex;align-items:center;justify-content:space-between;gap:16px;height:72px}
.brand{display:flex;align-items:center;gap:10px}
.brand .mk{width:36px;height:36px;border-radius:10px;background:linear-gradient(150deg,var(--a),color-mix(in srgb,var(--a) 55%,var(--gold)));color:#fff;display:grid;place-items:center;font-weight:800}
.brand b{display:block;font-size:.95rem;line-height:1.2}
.brand small{display:block;font-size:.66rem;color:var(--mute)}
.nlinks{display:flex;gap:22px;font-size:.84rem;font-weight:600;color:var(--ink2)}
.nlinks a:hover{color:var(--a)}
.nav .btn{padding:10px 18px;font-size:.82rem}
.hero{padding:56px 0 64px;position:relative;overflow:hidden}
.hero:after{content:"";position:absolute;inset-inline-end:-12%;top:-18%;width:46%;height:80%;background:radial-gradient(circle,color-mix(in srgb,var(--gold) 26%,transparent),transparent 65%);pointer-events:none}
.hg{display:grid;grid-template-columns:1.02fr .98fr;gap:46px;align-items:center;position:relative;z-index:1}
.pill{display:inline-flex;align-items:center;gap:8px;background:color-mix(in srgb,var(--a) 9%,var(--card));border:1px solid color-mix(in srgb,var(--a) 22%,var(--line));color:var(--a);font-size:.74rem;font-weight:700;padding:6px 14px;border-radius:999px;margin-bottom:18px}
.pill i{width:6px;height:6px;border-radius:50%;background:var(--a);display:block}
.hero h1{font-size:clamp(1.9rem,3.9vw,3rem);line-height:1.28;letter-spacing:-.01em}
.hero h1 em{font-style:normal;color:var(--a)}
.hero p.lead{color:var(--ink2);font-size:.98rem;margin:18px 0 26px;max-width:48ch;line-height:1.95}
.hbtns{display:flex;gap:12px;flex-wrap:wrap}
.hnote{font-size:.76rem;color:var(--mute);margin-top:16px}
.hero-media{position:relative}
.hero-media .shot{border-radius:calc(var(--r) * .8);overflow:hidden;border:1px solid var(--line);box-shadow:0 40px 80px -60px var(--a)}
.hero-media img,.hero-media .ph{height:clamp(300px,40vw,430px)}
.ph{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;height:100%;min-height:280px;background:linear-gradient(155deg,color-mix(in srgb,var(--a) 85%,#fff),var(--a));color:#fff}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(90% 70% at 20% 12%,rgba(255,255,255,.24),transparent 58%),repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 9px,transparent 9px 18px)}
.ph span{position:relative;z-index:1;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.16);border:1.5px solid rgba(255,255,255,.45);display:grid;place-items:center;font-size:1.7rem;font-weight:800}
.ph b,.ph small{position:relative;z-index:1}
.ph small{opacity:.8;font-size:.78rem}
.ph .tag{position:absolute;z-index:1;bottom:10px;inset-inline-start:12px;font-style:normal;font-size:.62rem;background:rgba(0,0,0,.28);color:#fff;padding:3px 10px;border-radius:999px}
.hero-media .ph .tag{display:none}
.float{position:absolute;inset-inline-start:16px;bottom:16px;background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .6);padding:12px 16px;box-shadow:0 18px 40px -28px rgba(0,0,0,.45)}
.float b{display:block;font-size:1.15rem;color:var(--a)}
.float small{font-size:.7rem;color:var(--mute)}
.icons-strip{border-block:1px solid var(--line);background:var(--card)}
.icons-strip .in{display:grid;grid-template-columns:repeat(4,1fr);gap:0}
.icons-strip .f4{background:none;border:0;border-inline-start:1px solid var(--line);border-radius:0;padding:26px 22px;display:flex;gap:12px;align-items:flex-start}
.icons-strip .f4:first-child{border:0}
.icons-strip .f4ic{width:34px;height:34px;border-radius:9px;flex:none;margin:0;background:color-mix(in srgb,var(--a) 10%,transparent);color:var(--a);display:grid;place-items:center}
.icons-strip .f4ic svg{width:17px;height:17px}
.icons-strip .f4 b{font-size:.86rem;margin-bottom:0;line-height:1.5}
.icons-strip .f4 small{display:none}
.icons-strip .f4 small{font-size:.76rem;line-height:1.7}
section{padding:72px 0}
.soft{background:var(--soft)}
.shead{margin-bottom:34px;max-width:66ch}
.shead .eb{font-size:.72rem;font-weight:800;color:var(--a);letter-spacing:.1em;margin-bottom:8px}
.shead h2{font-size:clamp(1.55rem,2.8vw,2.15rem)}
.shead p{color:var(--ink2);font-size:.92rem;margin-top:10px}
.about{display:grid;grid-template-columns:.92fr 1.08fr;gap:44px;align-items:center}
.about .shot{border-radius:calc(var(--r) * .8);overflow:hidden;border:1px solid var(--line)}
.about .shot img,.about .shot .ph{height:390px}
.checks{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:22px 0 26px}
.chk{display:flex;gap:10px}
.chk .tick{width:24px;height:24px;border-radius:50%;background:color-mix(in srgb,var(--a) 12%,transparent);color:var(--a);display:grid;place-items:center;font-size:.72rem;font-weight:800;flex:none;margin-top:3px}
.chk b{display:block;font-size:.88rem}
.chk p{font-size:.78rem;color:var(--mute);line-height:1.75}
.statrow{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:8px}
.statrow .stat{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .5);padding:16px;text-align:center}
.statrow b{display:block;font-size:1.35rem;color:var(--a)}
.statrow small{font-size:.7rem;color:var(--mute)}
.sgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.scard{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .7);padding:26px 24px;display:flex;flex-direction:column;transition:.2s}
.scard:hover{border-color:color-mix(in srgb,var(--a) 40%,var(--line));box-shadow:0 24px 50px -44px var(--a)}
.scard .ic{width:44px;height:44px;border-radius:12px;background:color-mix(in srgb,var(--a) 10%,transparent);color:var(--a);display:grid;place-items:center;margin-bottom:16px}
.scard .ic svg{width:21px;height:21px}
.scard h3{font-size:1rem;margin-bottom:7px}
.scard p{font-size:.83rem;color:var(--mute);line-height:1.85}
.scard .svc-act{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;padding-top:16px}
.scard .svc-act .btn{width:100%}
.whygrid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.wcard{border:1px solid var(--line);border-radius:calc(var(--r) * .6);padding:26px;background:var(--card)}
.wcard .k{width:30px;height:3px;background:var(--gold);border-radius:2px;margin-bottom:16px}
.wcard b{display:block;font-size:.95rem;margin-bottom:6px}
.wcard p{font-size:.83rem;color:var(--mute);line-height:1.85}
.doctor{display:grid;grid-template-columns:.85fr 1.15fr;gap:42px;align-items:center}
.doctor .shot{border-radius:calc(var(--r) * .8);overflow:hidden;border:1px solid var(--line)}
.doctor .shot img,.doctor .shot .ph{height:360px}
.meta{display:grid;gap:8px;margin:16px 0 22px;font-size:.85rem;color:var(--ink2)}
.meta span b{color:var(--ink)}
.ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.gtile{margin:0}
.gph{height:210px;border-radius:calc(var(--r) * .6);border:1px solid var(--line);background:linear-gradient(150deg,var(--soft),color-mix(in srgb,var(--gold) 22%,var(--soft)));display:grid;place-items:center;color:var(--a);font-weight:800;font-size:1.4rem}
.gtile figcaption{font-size:.78rem;color:var(--mute);margin-top:8px}
.rgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.rcard{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .6);padding:26px}
.rcard .stars{color:var(--gold);letter-spacing:.12em;font-size:.8rem;margin-bottom:12px}
.rcard blockquote{font-size:.88rem;line-height:1.95;color:var(--ink2)}
.rcard .who{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:.78rem}
.rcard .who span{width:30px;height:30px;border-radius:50%;background:color-mix(in srgb,var(--a) 10%,transparent);color:var(--a);display:grid;place-items:center;font-weight:800}
.rcard .who b{display:block;font-size:.82rem}
.rcard .who small{color:var(--mute);font-size:.72rem}
.book{display:grid;grid-template-columns:.9fr 1.1fr;gap:40px;align-items:start}
.panel{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .8);padding:30px;box-shadow:0 40px 80px -70px var(--a)}
.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:.72rem;color:var(--mute);margin-bottom:18px}
.legend i{width:7px;height:7px;border-radius:50%;display:inline-block;margin-inline-end:5px}
.legend .l1 i{background:var(--a)}
.legend .l2 i{background:var(--gold)}
.field{margin-bottom:13px}
.field label{display:block;font-size:.74rem;font-weight:700;color:var(--ink2);margin-bottom:6px}
.field input,.field select,.field textarea{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:calc(var(--r) * .35);background:var(--bg);font-family:inherit;font-size:.86rem;color:var(--ink)}
.field textarea{min-height:76px;resize:vertical}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.slots{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.slot{position:relative}
.field .slot input{position:absolute;inset-inline-start:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none}
.slot span{display:block;padding:9px 14px;border:1px solid var(--line);border-radius:calc(var(--r) * .4);font-size:.8rem;cursor:pointer;background:var(--bg)}
.slot input:checked+span{background:var(--a);color:#fff;border-color:var(--a)}
.panel .btn{width:100%;margin-top:4px}
.panel .note{font-size:.72rem;color:var(--mute);margin-top:12px;line-height:1.8}
.cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:22px}
.cbox{background:var(--card);border:1px solid var(--line);border-radius:calc(var(--r) * .6);padding:22px}
.cbox b{display:block;font-size:.72rem;letter-spacing:.08em;color:var(--mute);margin-bottom:6px}
.cbox span{font-size:.88rem;font-weight:700}
.map{border:1px dashed color-mix(in srgb,var(--a) 30%,var(--line));border-radius:calc(var(--r) * .7);padding:36px;text-align:center;color:var(--mute);font-size:.8rem;background:repeating-linear-gradient(45deg,transparent,transparent 12px,color-mix(in srgb,var(--a) 4%,transparent) 12px,color-mix(in srgb,var(--a) 4%,transparent) 24px)}
.ctaband{background:var(--a);color:#fff;padding:56px 0}
.ctaband .in{display:flex;align-items:center;justify-content:space-between;gap:26px;flex-wrap:wrap}
.ctaband h2{font-size:clamp(1.4rem,2.6vw,2rem)}
.ctaband p{font-size:.9rem;opacity:.85;margin-top:8px;max-width:52ch}
.ctaband .btn{background:#fff;color:var(--a)}
footer{background:var(--foot);color:var(--footText);padding:52px 0 24px}
footer .top{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:32px;padding-bottom:28px;border-bottom:1px solid rgba(255,255,255,.1)}
footer b{color:#fff}
footer p{font-size:.83rem;line-height:2;margin-top:8px}
footer .copy{text-align:center;font-size:.73rem;padding-top:18px;opacity:.7}
@media(max-width:980px){
 .nlinks{display:none}
 .hg,.about,.doctor,.book{grid-template-columns:1fr;gap:30px}
 .icons-strip .in{grid-template-columns:1fr 1fr}
 .icons-strip .f4:nth-child(3){border-inline-start:0}
 .sgrid,.whygrid,.rgrid,.cgrid,.ggrid{grid-template-columns:1fr 1fr}
 .checks{grid-template-columns:1fr}
 .statrow{grid-template-columns:1fr 1fr}
 footer .top{grid-template-columns:1fr}
}
@media(max-width:640px){
 section{padding:48px 0}
 .sgrid,.whygrid,.rgrid,.cgrid,.ggrid,.two{grid-template-columns:1fr}
 .hero{padding-top:34px}
 .hero h1{font-size:1.75rem}
 .float{inset-inline-start:12px;bottom:12px;padding:10px 13px}
 .ph .tag{display:none}
 .topbar .in span:nth-child(2){display:none}
 .panel,.scard,.wcard,.rcard{padding:20px}
}
</style></head><body>
<div class="topbar"><div class="wrap in"><span>${c.T(c.p.kicker)}</span><span>واتساب: <span dir="ltr">${c.esc(c.phoneText)}</span></span><a href="${c.waLink('السلام عليكم')}">تواصل معنا</a></div></div>
<header class="nav"><div class="wrap in">
  <a class="brand" href="#top"><span class="mk">${c.esc(c.initial)}</span><span><b>${c.esc(c.name)}</b><small>${c.esc(c.city)}</small></span></a>
  <nav class="nlinks"><a href="#about">عن العيادة</a><a href="#services">خدماتنا</a><a href="#doctor">الفريق</a><a href="#gallery">المعرض</a><a href="#faq">أسئلة</a></nav>
  <a class="btn btn-p" href="#booking">${c.esc(c.cta)}</a>
</div></header>
<section class="hero" id="top"><div class="wrap">
  <div class="hg">
    <div>
      <span class="pill"><i></i>${c.T(c.p.kicker)}</span>
      <h1>${c.T(c.h1b)} <em>${c.esc(c.city)}</em></h1>
      <p class="lead">${c.T(c.sub)}</p>
      <div class="hbtns"><a class="btn btn-p" href="#booking">${c.esc(c.cta)}</a><a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a></div>
      ${c.demo ? '<div class="hnote">صفحة تجريبية للعرض — الأسماء والأسعار توضيحية.</div>' : ''}
    </div>
    <div class="hero-media">${c.photoWide}${c.demo ? '<div class="float"><b>★ ٤.٩</b><small>تقييم توضيحي للعرض</small></div>' : ''}</div>
  </div>
</div></section>
<div class="icons-strip"><div class="wrap in">${c.feat4}</div></div>
<section id="about"><div class="wrap">
  <div class="about">
    <div class="shot">${c.photo}</div>
    <div>
      <div class="shead" style="margin-bottom:16px"><div class="eb">عن العيادة</div><h2>${c.esc(c.whyTitle)}</h2><p>${c.T(c.bookingText)}</p></div>
      <div class="checks">${c.whyChecks}</div>
      ${c.stats ? `<div class="statrow">${c.stats}</div>` : ''}
    </div>
  </div>
</div></section>
${c.sec.services ? `<section id="services" class="soft"><div class="wrap">
  <div class="shead"><div class="eb">الخدمات</div><h2>${c.esc(c.servicesTitle)}</h2>${c.demo ? '<p>خدمات توضيحية للعرض — تُستبدل بخدمات النشاط الفعلية قبل النشر.</p>' : ''}</div>
  <div class="sgrid">${c.list.map((x, i) => `<article class="scard"><div class="ic">${c.svg(c.type, i)}</div><h3>${c.esc(x.t)}</h3><p>${c.esc(x.x)}${x.price ? ` <span class="sprice">${c.esc(x.price)}</span>` : ''}</p>${c.act(i, x.t)}</article>`).join('')}</div>
</div></section>` : ''}
${c.sec.why ? `<section><div class="wrap">
  <div class="shead"><div class="eb">أسلوبنا في الرعاية</div><h2>ليه تختارنا؟</h2></div>
  <div class="whygrid">${c.whyRows.replace(/class="w"/g, 'class="wcard"').replace(/<b>/g, '<div class="k"></div><b>')}</div>
</div></section>` : ''}
<section id="doctor" class="soft"><div class="wrap">
  <div class="doctor">
    <div class="shot">${c.photo}</div>
    <div>
      <div class="shead" style="margin-bottom:14px"><div class="eb">الفريق</div><h2>رعاية تبدأ بالثقة</h2></div>
      <div class="meta"><span><b>الاسم:</b> ${c.esc(c.name)} — المسؤول</span><span><b>التخصص:</b> يُضاف التخصص الفعلي</span><span><b>سنوات الخبرة:</b> تُضاف بعد التحقق</span></div>
      ${c.demo ? '<p style="font-size:.88rem;color:var(--mute);line-height:1.95">السيرة المهنية والنهج في التعامل مع الحالات تُكتب هنا قبل النشر — النص الحالي توضيحي.</p>' : ''}
      <div style="margin-top:22px"><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أستشير في ' + c.name)}">احجز استشارتك</a></div>
    </div>
  </div>
</div></section>
<section id="gallery"><div class="wrap">
  <div class="shead"><div class="eb">المعرض</div><h2>صور من المكان</h2>${c.demo ? '<p>صور توضيحية للعرض.</p>' : ''}</div>
  <div class="ggrid">${c.demo ? ['صورة توضيحية للمكان','صورة توضيحية للتجهيزات','صورة توضيحية للفريق'].map((t, i) => `<figure class="gtile"><div class="gph">${String(i + 1).padStart(2, '0')}</div><figcaption>${t}</figcaption></figure>`).join('') : ''}</div>
</div></section>
${c.sec.reviews ? `<section class="soft"><div class="wrap">
  <div class="shead"><div class="eb">تجارب العملاء</div><h2>كلام من تعامل معانا</h2><p>مراجعات توضيحية — لا تُنشر إلا بموافقة أصحابها.</p></div>
  <div class="rgrid">${c.revs}</div>
</div></section>` : ''}
<section id="booking"><div class="wrap">
  <div class="book">
    <div>
      <div class="shead" style="margin-bottom:12px"><div class="eb">طلب موعد</div><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p></div>
      <p style="font-size:.78rem;color:var(--mute);line-height:1.9">إرسال الطلب لا يعني تأكيد الموعد — الفريق بيكلمك لتأكيد الوقت.</p>
    </div>
    <form class="panel" id="bf">
      <div class="legend"><span class="l1"><i></i>مطلوب</span><span class="l2"><i></i>اختياري</span></div>
      <div class="field"><label>الخدمة المطلوبة</label><select name="s">${c.list.map(x => `<option>${c.esc(x.t)}</option>`).join('')}<option>استفسار عن خدمة أخرى</option></select></div>
      <div class="two">
        <div class="field"><label>الاسم</label><input name="n" placeholder="اسمك" required></div>
        <div class="field"><label>رقم الهاتف</label><input name="p" placeholder="01xxxxxxxxx" inputmode="tel"></div>
      </div>
      <div class="field"><label>الموعد المفضل</label><div class="slots">${c.slots}</div></div>
      <div class="field"><label>رسالة إضافية (اختياري)</label><textarea name="m" placeholder="أي تفاصيل تحب تضيفها"></textarea></div>
      <button class="btn btn-p" type="submit">إرسال طلب الحجز</button>
      <div class="note">الزر بيفتح واتساب برسالة مجهزة فيها اسمك والخدمة — مفيش بيانات بتتخزن على الصفحة.</div>
    </form>
  </div>
</div></section>
<section class="soft" id="contact"><div class="wrap">
  <div class="shead"><div class="eb">تواصل</div><h2>موقعنا.. أقرب إليك</h2></div>
  <div class="cgrid">
    <div class="cbox"><b>العنوان</b><span>${c.footerLine}</span></div>
    <div class="cbox"><b>واتساب</b><span dir="ltr">${c.esc(c.phoneText)}</span></div>
    <div class="cbox"><b>المواعيد</b><span>${c.esc(c.hoursLine.replace('المواعيد: ', '').replace('<br>', '')) || 'يومياً ١٠ ص — ١٠ م'}</span></div>
  </div>
  ${c.demo ? '<div class="map">الخريطة توضيحية للعرض — تُضاف بعد تحديد العنوان الفعلي.</div>' : ''}
</div></section>
${c.sec.faq ? `<section id="faq"><div class="wrap">
  <div class="shead"><div class="eb">الأسئلة الشائعة</div><h2>أسئلة بنسمعها كتير</h2></div>
  <div class="faq">${c.faq}</div>
</div></section>` : ''}
<div class="ctaband"><div class="wrap in"><div><h2>خطوتك الجاية تبدأ من هنا</h2><p>${c.T(c.bookingText)}</p></div><a class="btn" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">تواصل معنا عبر واتساب</a></div></div>
<footer><div class="wrap">
  <div class="top">
    <div><b>${c.esc(c.name)}</b><p>${c.T(c.sub)}</p></div>
    <div><b>روابط سريعة</b><p><a href="#about">عن العيادة</a><br><a href="#services">خدماتنا</a><br><a href="#booking">احجز موعدك</a></p></div>
    <div><b>التواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a><br>${c.footerLine}</p></div>
  </div>
  <div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div>
</div></footer>
${stickyBar(c)}
<script>
document.getElementById('bf').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;var sl=f.querySelector('.slot input:checked');
  var msg='السلام عليكم، أنا '+f.n.value+' — عايز أحجز: '+f.s.value+(sl?' الساعة '+sl.parentNode.textContent.trim():'')+(f.m.value?' — '+f.m.value:'');
  window.open('https://wa.me/${c.waNum}?text='+encodeURIComponent(msg),'_blank');
});
</script>
</body></html>`;


/* ================== FAMILIES 7-11: new full layouts ================== */
const onA = c => c.th.onA || (c.th.dark ? '#0A0F0C' : '#fff');
const bookMsg = c => c.waLink('السلام عليكم، عايز أحجز في ' + c.name);
const sHead = (c, eb, title, cls) => `<div class="head${cls ? ' ' + cls : ''}"><div class="eb">${eb}</div><h2>${title}</h2></div>`;
const phCss = `.ph{position:relative;overflow:hidden;background:linear-gradient(155deg,var(--a),var(--a2));color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;height:100%;min-height:220px}
.ph:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 20% 10%,rgba(255,255,255,.22),transparent 55%),repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 10px,transparent 10px 20px)}
.ph span{position:relative;z-index:1;width:62px;height:62px;border-radius:50%;border:2px solid rgba(255,255,255,.5);display:grid;place-items:center;font-size:1.8rem;font-weight:800}
.ph b,.ph small{position:relative;z-index:1}
.ph .tag{position:absolute;z-index:1;bottom:12px;inset-inline-start:14px;font-style:normal;font-size:.62rem;background:rgba(0,0,0,.3);padding:3px 10px;border-radius:999px}
.shot{height:100%}.shot img{width:100%;height:100%;object-fit:cover}`;
const foot2 = c => `<footer><div class="wrap fw"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} ${c.demo ? '— صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.' : ''}</div></div></footer>`;

/* ---------- AURORA: soft gradient SaaS look, bento cards, glass header ---------- */
const aurora = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
${phCss}
.btn{border-radius:14px}
.btn-p{background:linear-gradient(135deg,var(--a),var(--a2));color:${onA(c)};box-shadow:0 14px 30px -14px var(--a)}
.btn-o{background:transparent;color:var(--ink);border-color:var(--line)}
header{position:sticky;top:12px;z-index:50;margin:12px auto 0;width:min(1120px,100% - 24px)}
.nav{display:flex;align-items:center;gap:12px;height:62px;padding-inline:20px;background:color-mix(in srgb,var(--card) 82%,transparent);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:20px;box-shadow:0 20px 40px -30px rgba(20,30,60,.35)}
.logo{display:flex;align-items:center;gap:10px;font-weight:800}
.logo i{width:34px;height:34px;border-radius:11px;background:linear-gradient(135deg,var(--a),var(--a2));color:${onA(c)};display:grid;place-items:center;font-style:normal;font-size:.95rem}
.logo small{display:block;font-size:.62rem;color:var(--mute);font-weight:600}
.nav .sp{flex:1}
.hero{padding:56px 0 30px;background:radial-gradient(55% 70% at 90% 0%,color-mix(in srgb,var(--a) 16%,transparent),transparent 70%),radial-gradient(45% 60% at 0% 30%,color-mix(in srgb,var(--gold) 16%,transparent),transparent 70%)}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.kick{display:inline-flex;gap:8px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 16px 6px 12px;font-size:.78rem;font-weight:700;color:var(--a);margin-bottom:18px}
.kick:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--a);box-shadow:0 0 0 4px color-mix(in srgb,var(--a) 22%,transparent)}
h1{font-size:clamp(2rem,4.4vw,3.3rem);line-height:1.2;letter-spacing:-.015em}
.sub{color:var(--ink2);font-size:1.02rem;max-width:520px;margin:16px 0 26px}
.cta{display:flex;gap:10px;flex-wrap:wrap}
.stats{display:grid;grid-template-columns:repeat(4,auto);gap:22px;margin-top:34px;justify-content:start}
.stat b{display:block;font-size:1.35rem;font-weight:800;color:var(--a)}.stat small{font-size:.72rem;color:var(--mute)}
.hmedia{position:relative}
.hmedia .frame{aspect-ratio:4/4.4;border-radius:32px;overflow:hidden;box-shadow:0 50px 80px -50px color-mix(in srgb,var(--a) 70%,#000);border:6px solid var(--card)}
.chip{position:absolute;top:22px;inset-inline-start:-18px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px 18px;box-shadow:0 24px 40px -24px rgba(0,0,0,.4);font-size:.78rem;color:var(--mute)}
.chip b{display:block;font-size:1.1rem;color:var(--ink)}
section{padding:70px 0}
.head{max-width:600px;margin:0 auto 40px;text-align:center}
.eb{display:inline-block;color:var(--a);background:color-mix(in srgb,var(--a) 10%,transparent);border-radius:999px;padding:4px 14px;font-size:.72rem;font-weight:800;margin-bottom:10px}
h2{font-size:clamp(1.5rem,3vw,2.2rem);letter-spacing:-.01em}
.bento{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:28px 26px;transition:.25s;position:relative;overflow:hidden}
.card:hover{transform:translateY(-4px);box-shadow:0 30px 50px -34px color-mix(in srgb,var(--a) 60%,#000)}
.card .ic{width:50px;height:50px;border-radius:16px;background:linear-gradient(135deg,var(--a),var(--a2));color:${onA(c)};display:grid;place-items:center;margin-bottom:18px}
.card .ic svg{width:24px;height:24px}
.card h3{font-size:1.08rem;margin-bottom:6px}.card p{font-size:.88rem;color:var(--mute)}
.alt{background:linear-gradient(180deg,var(--soft),transparent)}
.whygrid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.chk{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px}
.chk .tick{width:30px;height:30px;border-radius:10px;background:color-mix(in srgb,var(--a) 14%,transparent);color:var(--a);display:grid;place-items:center;font-weight:800;margin-bottom:12px}
.chk b{display:block;margin-bottom:4px}.chk p{font-size:.85rem;color:var(--mute)}
.chk{display:block}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;position:relative}
.step{position:relative;padding-top:28px;border-top:2px solid var(--line)}
.step:before{content:"";position:absolute;top:-6px;inset-inline-start:0;width:10px;height:10px;border-radius:50%;background:var(--a);box-shadow:0 0 0 5px color-mix(in srgb,var(--a) 20%,transparent)}
.step .n{font-size:.74rem;font-weight:800;color:var(--a);letter-spacing:.12em;margin-bottom:6px}
.step h3{font-size:1rem;margin-bottom:4px}.step p{font-size:.84rem;color:var(--mute)}
.revs{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.rev{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:28px}
.rev .q{color:var(--gold);letter-spacing:3px;margin-bottom:10px;font-size:.9rem}
.rev blockquote{font-size:.95rem;color:var(--ink2);margin-bottom:18px}
.rev figcaption{display:flex;gap:12px;align-items:center}
.rev .av{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--a),var(--a2));color:${onA(c)};display:grid;place-items:center;font-weight:800}
.rev figcaption b{display:block;font-size:.88rem}.rev small{color:var(--mute);font-size:.74rem}
.band{border-radius:34px;padding:60px 40px;text-align:center;color:${onA(c)};background:radial-gradient(70% 120% at 80% 0%,rgba(255,255,255,.22),transparent 60%),linear-gradient(135deg,var(--a),var(--a2))}
.band h2{margin-bottom:10px}.band p{max-width:520px;margin:0 auto 24px;opacity:.88}
.band .btn{background:#fff;color:#111;box-shadow:none;padding:15px 34px}
.faq{max-width:760px;margin:0 auto}
footer{background:var(--foot);color:var(--footText);padding:46px 0 22px;margin-top:30px}
.fw{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}
footer b{display:block;color:#fff;margin-bottom:6px}footer p,footer a{font-size:.85rem;line-height:2}
.copy{width:100%;margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.12);font-size:.74rem}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr;gap:34px}.bento,.whygrid{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr;row-gap:30px}.revs{grid-template-columns:1fr}.chip{inset-inline-start:12px}}
@media(max-width:600px){.bento,.whygrid,.steps{grid-template-columns:1fr}.hero{padding-top:30px}section{padding:48px 0}.stats{grid-template-columns:repeat(2,auto);gap:16px 30px}.band{padding:40px 22px;border-radius:26px}.hmedia .frame{aspect-ratio:4/3.6}h1{font-size:1.85rem}}
</style></head><body>
<header><div class="nav"><a href="#top" class="logo"><i>${c.esc(c.initial)}</i><span>${c.esc(c.name)}<small>${c.esc(c.city)}</small></span></a><span class="sp"></span><a class="btn btn-p" style="padding:9px 18px;font-size:.82rem" href="${bookMsg(c)}">${c.esc(c.cta)}</a></div></header>
<div class="hero" id="top"><div class="wrap">
  <div><span class="kick">${c.T(c.kicker)}</span><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${bookMsg(c)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div>
  ${c.stats ? `<div class="stats">${c.stats}</div>` : ''}</div>
  <div class="hmedia"><div class="frame">${c.photoWide}</div>${c.demo ? `<div class="chip"><b>٤.٩ ★</b>تقييم العملاء</div>` : ''}</div>
</div></div>
${c.sec.services ? `<section id="services"><div class="wrap">${sHead(c, 'الخدمات', c.esc(c.servicesTitle))}<div class="bento">${c.svcCards}</div></div></section>` : ''}
${c.sec.why ? `<section class="alt"><div class="wrap">${sHead(c, 'ليه إحنا', c.esc(c.whyTitle))}<div class="whygrid">${c.whyChecks}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap">${sHead(c, 'الخطوات', c.esc(c.stepsTitle))}<div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section class="alt"><div class="wrap">${sHead(c, 'آراء العملاء', 'كلام من اللي جرّبوا')}<div class="revs">${c.revs}</div></div></section>` : ''}
${c.sec.band ? `<section style="padding-top:20px"><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn" href="${bookMsg(c)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section><div class="wrap">${sHead(c, 'أسئلة متكررة', 'أسئلة بتتكرر')}<div class="faq">${c.faq}</div></div></section>` : ''}
${foot2(c)}
${stickyBar(c)}
</body></html>`;

/* ---------- NOIR: luxury dark with gold hairlines, centred, numbered ---------- */
const noir = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
${phCss}
body{letter-spacing:.005em}
h1,h2,h3{font-weight:700}
.btn{border-radius:2px;letter-spacing:.04em;padding:14px 30px}
.btn-p{background:var(--gold);color:#14100a}
.btn-o{background:transparent;color:var(--gold);border:1px solid var(--gold)}
header{border-bottom:1px solid var(--line)}
.nav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:78px}
.logo{grid-column:2;text-align:center;font-size:1.25rem;font-weight:700;letter-spacing:.06em;color:var(--gold)}
.logo small{display:block;font-size:.62rem;letter-spacing:.3em;color:var(--mute);font-weight:500}
.nav .end{grid-column:3;justify-self:end}
.hero{padding:84px 0 40px;text-align:center;background:radial-gradient(60% 50% at 50% 0%,color-mix(in srgb,var(--gold) 14%,transparent),transparent 70%)}
.orn{display:flex;align-items:center;justify-content:center;gap:14px;color:var(--gold);font-size:.78rem;letter-spacing:.22em;margin-bottom:22px}
.orn:before,.orn:after{content:"";width:64px;height:1px;background:var(--gold);opacity:.6}
h1{font-size:clamp(2.1rem,5vw,3.8rem);line-height:1.2;max-width:900px;margin:0 auto}
.sub{color:var(--ink2);max-width:560px;margin:20px auto 30px;font-size:1.02rem}
.cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.frame{margin:54px auto 0;max-width:980px;padding:12px;border:1px solid var(--gold);aspect-ratio:16/8}
.frame>div{height:100%;outline:1px solid var(--line)}
.frame .ph{min-height:0}
.ovr{display:flex;justify-content:center;gap:0;margin-top:34px;flex-wrap:wrap}
.ovr .ov{padding:6px 34px;border-inline-start:1px solid var(--line);text-align:center}.ovr .ov:first-child{border:0}
.ov b{display:block;font-size:1.5rem;color:var(--gold)}.ov small{font-size:.74rem;color:var(--mute);letter-spacing:.1em}
section{padding:84px 0}
.head{text-align:center;margin:0 auto 46px;max-width:600px}
.eb{color:var(--gold);font-size:.72rem;letter-spacing:.3em;margin-bottom:12px}
h2{font-size:clamp(1.6rem,3vw,2.3rem)}
.head:after{content:"";display:block;width:46px;height:1px;background:var(--gold);margin:18px auto 0}
.row{display:grid;grid-template-columns:120px 1fr;gap:30px;padding:30px 0;border-top:1px solid var(--line);align-items:start}
.row:last-child{border-bottom:1px solid var(--line)}
.big{font-size:3.2rem;color:var(--gold);line-height:1;font-weight:700;opacity:.9}
.row h3{font-size:1.25rem;margin-bottom:6px}.row p{font-size:.92rem;color:var(--ink2);max-width:640px}
.sprice{color:var(--gold)}
.ws{display:grid;grid-template-columns:repeat(3,1fr)}
.w{padding:10px 34px;border-inline-start:1px solid var(--line);text-align:center}.w:first-child{border:0}
.w b{display:block;color:var(--gold);font-size:1.1rem;margin-bottom:8px}.w p{font-size:.88rem;color:var(--ink2)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center}
.step .n{width:54px;height:54px;border:1px solid var(--gold);border-radius:50%;display:grid;place-items:center;margin:0 auto 14px;color:var(--gold);font-weight:700}
.step h3{font-size:1rem;margin-bottom:4px}.step p{font-size:.84rem;color:var(--ink2)}
.stack{max-width:820px;margin:0 auto;display:grid;gap:0}
.rev{padding:34px 10px;border-top:1px solid var(--line);text-align:center}
.rev:last-child{border-bottom:1px solid var(--line)}
.rev blockquote{font-size:1.15rem;line-height:2;color:var(--ink)}
.rev .who{margin-top:14px;font-size:.8rem;color:var(--mute)}.rev .who b{color:var(--gold);margin-inline-end:8px}
.band{border:1px solid var(--gold);padding:62px 30px;text-align:center;outline:1px solid var(--line);outline-offset:8px}
.band h2{margin-bottom:12px}.band p{max-width:520px;margin:0 auto 26px;color:var(--ink2)}
.faq{max-width:780px;margin:0 auto}
.faq details{background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:18px 4px}
footer{border-top:1px solid var(--gold);background:var(--foot);color:var(--footText);padding:50px 0 22px;margin-top:40px;text-align:center}
.fw{display:flex;justify-content:center;gap:60px;flex-wrap:wrap}footer b{display:block;color:var(--gold);margin-bottom:6px;letter-spacing:.1em}footer p,footer a{font-size:.85rem;line-height:2}
.copy{width:100%;margin-top:22px;padding-top:14px;border-top:1px solid var(--line);font-size:.74rem}
@media(max-width:800px){.row{grid-template-columns:70px 1fr;gap:16px}.big{font-size:2.2rem}.ws{grid-template-columns:1fr;gap:22px}.w{border-inline-start:0;border-top:1px solid var(--line);padding:22px 0 0}.w:first-child{border-top:0;padding-top:0}.steps{grid-template-columns:1fr 1fr;gap:28px 14px}.frame{aspect-ratio:4/3}.ovr .ov{padding:6px 18px}}
@media(max-width:600px){.hero{padding:54px 0 20px}section{padding:56px 0}h1{font-size:1.9rem}.nav{height:64px}.logo{font-size:1.05rem}.band{padding:44px 20px}.fw{gap:26px;flex-direction:column}}
</style></head><body>
<header><div class="wrap"><div class="nav"><a href="#top" class="logo">${c.esc(c.name)}<small>${c.esc(c.city)}</small></a><a class="btn btn-o end" style="padding:9px 18px;font-size:.78rem" href="${bookMsg(c)}">${c.esc(c.cta)}</a></div></div></header>
<div class="hero" id="top"><div class="wrap">
  <div class="orn">${c.T(c.kicker)}</div><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${bookMsg(c)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div>
  <div class="frame">${c.photoWide}</div>
  ${c.overlap ? `<div class="ovr">${c.overlap}</div>` : ''}
</div></div>
${c.sec.services ? `<section id="services"><div class="wrap">${sHead(c, 'الخدمات', c.esc(c.servicesTitle))}<div>${c.svcRowsBig}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap">${sHead(c, 'ليه إحنا', c.esc(c.whyTitle))}<div class="ws">${c.whyRows}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap">${sHead(c, 'الخطوات', c.esc(c.stepsTitle))}<div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap">${sHead(c, 'آراء العملاء', 'كلام من اللي جرّبوا')}<div class="stack">${c.revsStack}</div></div></section>` : ''}
${c.sec.band ? `<section style="padding-top:0"><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn btn-p" href="${bookMsg(c)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section><div class="wrap">${sHead(c, 'أسئلة متكررة', 'أسئلة بتتكرر')}<div class="faq">${c.faq}</div></div></section>` : ''}
${foot2(c)}
${stickyBar(c)}
</body></html>`;

/* ---------- FRESH: friendly, rounded, pastel tiles, blob photo ---------- */
const fresh = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
${phCss}
.btn{border-radius:999px;padding:14px 28px}
.btn-p{background:var(--a);color:${onA(c)};box-shadow:0 8px 0 -2px var(--a2)}
.btn-p:hover{transform:translateY(2px);box-shadow:0 6px 0 -2px var(--a2)}
.btn-o{background:var(--card);color:var(--a);border:2px solid var(--a)}
header{background:var(--bg)}
.nav{display:flex;align-items:center;gap:12px;height:76px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.1rem}
.logo i{width:42px;height:42px;border-radius:50% 50% 50% 14px;background:var(--a);color:${onA(c)};display:grid;place-items:center;font-style:normal}
.logo small{display:block;font-size:.64rem;color:var(--mute);font-weight:600}
.nav .sp{flex:1}
.hero{padding:30px 0 70px;position:relative;overflow:hidden}
.hero:before{content:"";position:absolute;width:520px;height:520px;border-radius:50%;background:var(--soft);top:-160px;inset-inline-end:-140px}
.hero .wrap{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
.kick{display:inline-block;background:var(--gold);color:#2b1d0c;border-radius:999px;padding:7px 18px;font-size:.8rem;font-weight:800;transform:rotate(-2deg);margin-bottom:18px}
h1{font-size:clamp(2.1rem,4.6vw,3.4rem);line-height:1.25}
.sub{color:var(--ink2);font-size:1.05rem;margin:16px 0 28px;max-width:500px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.blob{aspect-ratio:1/1;max-width:500px;margin-inline:auto;border-radius:58% 42% 55% 45% / 48% 56% 44% 52%;overflow:hidden;border:8px solid var(--card);box-shadow:0 30px 0 -10px var(--soft)}
.stats{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.stat{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:10px 16px}
.stat b{display:block;font-size:1.15rem;color:var(--a)}.stat small{font-size:.7rem;color:var(--mute)}
section{padding:66px 0}
.head{text-align:center;max-width:560px;margin:0 auto 38px}
.eb{display:inline-block;background:var(--soft);color:var(--a);border-radius:999px;padding:5px 16px;font-size:.76rem;font-weight:800;margin-bottom:10px}
h2{font-size:clamp(1.5rem,3vw,2.2rem)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{border-radius:30px;padding:28px;background:color-mix(in srgb,var(--a) 9%,var(--card));border:2px solid color-mix(in srgb,var(--a) 14%,transparent)}
.card:nth-child(3n+2){background:color-mix(in srgb,var(--gold) 20%,var(--card));border-color:color-mix(in srgb,var(--gold) 30%,transparent)}
.card:nth-child(3n){background:var(--soft);border-color:var(--line)}
.card .ic{width:54px;height:54px;border-radius:18px;background:var(--card);color:var(--a);display:grid;place-items:center;margin-bottom:16px;box-shadow:0 5px 0 -1px var(--line)}
.card .ic svg{width:26px;height:26px}
.card h3{font-size:1.1rem;margin-bottom:6px}.card p{font-size:.88rem;color:var(--ink2)}
.sprice{border-color:var(--a)}
.pills{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.why{display:flex;gap:12px;background:var(--card);border:2px solid var(--line);border-radius:26px;padding:20px}
.why .tick{flex:none;width:34px;height:34px;border-radius:50%;background:var(--a);color:${onA(c)};display:grid;place-items:center;font-weight:800}
.why b{display:block;margin-bottom:3px}.why p{font-size:.84rem;color:var(--mute)}
.tint{background:var(--soft)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.step{background:var(--card);border-radius:26px;padding:24px 20px;text-align:center;border:2px solid var(--line)}
.step .n{width:52px;height:52px;border-radius:50%;background:var(--gold);color:#2b1d0c;display:grid;place-items:center;margin:-46px auto 12px;font-weight:800;font-size:1.05rem;border:4px solid var(--soft)}
.stepwrap{padding-top:26px}
.step h3{font-size:.98rem;margin-bottom:4px}.step p{font-size:.82rem;color:var(--mute)}
.revs{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
.rev{background:var(--card);border:2px solid var(--line);border-radius:28px 28px 28px 6px;padding:26px;position:relative}
.rev .q{color:var(--gold);letter-spacing:3px;margin-bottom:8px}
.rev blockquote{font-size:.95rem;color:var(--ink2);margin-bottom:16px}
.rev figcaption{display:flex;gap:10px;align-items:center}.rev .av{width:38px;height:38px;border-radius:50%;background:var(--a);color:${onA(c)};display:grid;place-items:center;font-weight:800}
.rev b{display:block;font-size:.86rem}.rev small{font-size:.72rem;color:var(--mute)}
.band{background:var(--a);color:${onA(c)};border-radius:44px;padding:58px 34px;text-align:center;box-shadow:0 14px 0 -2px var(--a2)}
.band h2{margin-bottom:10px}.band p{max-width:500px;margin:0 auto 24px;opacity:.92}
.band .btn{background:var(--gold);color:#2b1d0c;box-shadow:0 6px 0 -2px rgba(0,0,0,.25)}
.faq{max-width:760px;margin:0 auto}.faq details{border-width:2px;border-radius:22px}
footer{background:var(--foot);color:var(--footText);padding:44px 0 22px;margin-top:40px;border-radius:44px 44px 0 0}
.fw{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}footer b{display:block;color:#fff;margin-bottom:6px}footer p,footer a{font-size:.85rem;line-height:2}
.copy{width:100%;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.14);font-size:.74rem}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr}.blob{max-width:380px}.cards,.pills{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr;row-gap:50px}.revs{grid-template-columns:1fr}}
@media(max-width:600px){.cards,.pills,.steps{grid-template-columns:1fr}.steps{row-gap:46px}h1{font-size:1.9rem}section{padding:46px 0}.band{padding:40px 22px;border-radius:32px}footer{border-radius:30px 30px 0 0}.blob{max-width:300px}}
</style></head><body>
<header><div class="wrap"><div class="nav"><a href="#top" class="logo"><i>${c.esc(c.initial)}</i><span>${c.esc(c.name)}<small>${c.esc(c.city)}</small></span></a><span class="sp"></span><a class="btn btn-p" style="padding:9px 18px;font-size:.82rem" href="${bookMsg(c)}">${c.esc(c.cta)}</a></div></div></header>
<div class="hero" id="top"><div class="wrap">
  <div><span class="kick">${c.T(c.kicker)}</span><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${bookMsg(c)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div>
  ${c.stats ? `<div class="stats">${c.stats}</div>` : ''}</div>
  <div><div class="blob">${c.photoWide}</div></div>
</div></div>
${c.sec.services ? `<section id="services" class="tint"><div class="wrap">${sHead(c, 'الخدمات', c.esc(c.servicesTitle))}<div class="cards">${c.svcCards}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap">${sHead(c, 'ليه إحنا', c.esc(c.whyTitle))}<div class="pills">${c.why}</div></div></section>` : ''}
${c.sec.steps ? `<section class="tint"><div class="wrap">${sHead(c, 'الخطوات', c.esc(c.stepsTitle))}<div class="steps stepwrap">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap">${sHead(c, 'آراء العملاء', 'كلام من اللي جرّبوا')}<div class="revs">${c.revs}</div></div></section>` : ''}
${c.sec.band ? `<section style="padding-top:0"><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn" href="${bookMsg(c)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section><div class="wrap">${sHead(c, 'أسئلة متكررة', 'أسئلة بتتكرر')}<div class="faq">${c.faq}</div></div></section>` : ''}
${foot2(c)}
${stickyBar(c)}
</body></html>`;

/* ---------- BOLD: poster / neo-brutalist, thick borders, hard shadows, ticker ---------- */
const bold = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
${phCss}
:root{--bd:${c.th.dark ? '#F4F0E6' : '#111'};--sh:${c.th.dark ? '#000' : '#111'}}
body{background:var(--bg)}
.ph{color:${c.th.onA || '#fff'}}.ph span{border-color:currentColor}
.btn{border-radius:0;border:3px solid var(--bd);font-weight:800;box-shadow:5px 5px 0 var(--sh);transition:.12s;padding:13px 26px}
.btn:hover{transform:translate(3px,3px);box-shadow:2px 2px 0 var(--sh)}
.btn-p{background:var(--a);color:${onA(c)}}
.btn-o{background:var(--card);color:var(--ink)}
header{background:var(--bg);border-bottom:3px solid var(--bd)}
.nav{display:flex;align-items:center;gap:12px;height:70px}
.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:1.15rem;text-transform:uppercase}
.logo i{width:40px;height:40px;background:var(--a);color:${onA(c)};border:3px solid var(--bd);display:grid;place-items:center;font-style:normal;font-weight:900}
.logo small{display:block;font-size:.62rem;font-weight:700;color:var(--mute);text-transform:none}
.nav .sp{flex:1}
.hero{padding:54px 0 56px}
.hero .wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:44px;align-items:center}
.kick{display:inline-block;background:var(--ink);color:var(--bg);padding:6px 14px;font-size:.78rem;font-weight:800;margin-bottom:18px}
h1{font-size:clamp(2.2rem,5.4vw,4.2rem);line-height:1.1;font-weight:900;letter-spacing:-.02em}
h1 mark{background:var(--a);color:${onA(c)};padding:0 10px}
.sub{font-size:1.05rem;color:var(--ink2);margin:18px 0 28px;max-width:520px;font-weight:600}
.cta{display:flex;gap:16px;flex-wrap:wrap}
.pbox{border:3px solid var(--bd);box-shadow:12px 12px 0 var(--a);aspect-ratio:4/4.3;background:var(--card);position:relative}
.pbox .tagx{position:absolute;top:-16px;inset-inline-end:-10px;background:var(--gold);color:#111;border:3px solid var(--bd);padding:4px 14px;font-weight:900;font-size:.8rem;transform:rotate(3deg);z-index:2}
.ticker{background:var(--a);color:${onA(c)};border-block:3px solid var(--bd);overflow:hidden;white-space:nowrap}
.ticker div{display:inline-flex;gap:0;animation:tk 28s linear infinite;padding:12px 0}
.ticker span{font-weight:900;font-size:1.05rem;padding-inline:26px;text-transform:uppercase}
.ticker span:after{content:"✦";margin-inline-start:52px}
@keyframes tk{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.ticker div{animation:none}}
section{padding:70px 0}
.head{margin-bottom:38px}
.eb{display:inline-block;background:var(--ink);color:var(--bg);padding:4px 12px;font-size:.74rem;font-weight:800;margin-bottom:12px}
h2{font-size:clamp(1.7rem,3.6vw,2.7rem);font-weight:900;letter-spacing:-.01em}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.card{background:var(--card);border:3px solid var(--bd);box-shadow:8px 8px 0 var(--sh);padding:26px;transition:.15s}
.card:nth-child(3n+2){background:var(--gold);color:#111}.card:nth-child(3n+2) p{color:#222}
.card:hover{transform:translate(4px,4px);box-shadow:3px 3px 0 var(--sh)}
.card .ic{width:48px;height:48px;background:var(--a);color:${onA(c)};border:3px solid var(--bd);display:grid;place-items:center;margin-bottom:16px}
.card .ic svg{width:24px;height:24px}
.card h3{font-size:1.15rem;margin-bottom:6px;font-weight:900}.card p{font-size:.88rem;color:var(--ink2);font-weight:600}
.sprice{border-radius:0!important;border:3px solid var(--bd)!important;color:inherit!important;background:var(--card);color:var(--ink)!important}
.sec2{background:var(--soft);border-block:3px solid var(--bd)}
.whys{display:grid;gap:0;border:3px solid var(--bd);background:var(--card)}
.why{display:grid;grid-template-columns:70px 1fr;gap:16px;align-items:center;padding:20px 22px;border-bottom:3px solid var(--bd)}
.why:last-child{border-bottom:0}
.why .tick{width:46px;height:46px;background:var(--a);color:${onA(c)};border:3px solid var(--bd);display:grid;place-items:center;font-weight:900;font-size:1.1rem}
.why b{font-size:1.05rem;font-weight:900;display:block}.why p{font-size:.86rem;color:var(--ink2);font-weight:600}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:3px solid var(--bd);background:var(--card)}
.step{padding:24px 20px;border-inline-start:3px solid var(--bd)}.step:first-child{border:0}
.step .n{font-size:2.6rem;font-weight:900;color:var(--a);line-height:1;-webkit-text-stroke:2px var(--bd);margin-bottom:10px}
.step h3{font-size:1rem;margin-bottom:4px;font-weight:900}.step p{font-size:.84rem;color:var(--ink2);font-weight:600}
.revs{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.rev{background:var(--card);border:3px solid var(--bd);box-shadow:8px 8px 0 var(--a);padding:26px}
.rev .q{color:var(--a);letter-spacing:3px;margin-bottom:8px;-webkit-text-stroke:1px var(--bd)}
.rev blockquote{font-size:.97rem;font-weight:700;margin-bottom:16px}
.rev figcaption{display:flex;gap:12px;align-items:center}.rev .av{width:40px;height:40px;background:var(--gold);color:#111;border:3px solid var(--bd);display:grid;place-items:center;font-weight:900}
.rev b{display:block;font-size:.88rem}.rev small{font-size:.74rem;color:var(--mute)}
.band{background:var(--a);color:${onA(c)};border:3px solid var(--bd);box-shadow:12px 12px 0 var(--sh);padding:56px 36px}
.band h2{margin-bottom:10px}.band p{max-width:540px;margin-bottom:24px;font-weight:700}
.band .btn{background:var(--card);color:var(--ink)}
.faq{max-width:800px}.faq details{border:3px solid var(--bd);border-radius:0;box-shadow:5px 5px 0 var(--sh);background:var(--card);margin-bottom:16px}
.faq summary{font-weight:900}
footer{background:var(--foot);color:var(--footText);border-top:3px solid var(--bd);padding:46px 0 22px;margin-top:40px}
.fw{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}footer b{display:block;color:var(--gold);margin-bottom:6px;text-transform:uppercase}footer p,footer a{font-size:.85rem;line-height:2}
.copy{width:100%;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.18);font-size:.74rem}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr}.cards{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr}.step:nth-child(3){border-inline-start:0}.step:nth-child(n+3){border-top:3px solid var(--bd)}.revs{grid-template-columns:1fr}}
@media(max-width:600px){.cards,.steps{grid-template-columns:1fr}.step{border-inline-start:0;border-top:3px solid var(--bd)}.step:first-child{border-top:0}h1{font-size:2rem}section{padding:46px 0}.pbox{box-shadow:7px 7px 0 var(--a);aspect-ratio:4/3.3}.band{padding:36px 22px;box-shadow:7px 7px 0 var(--sh)}.why{grid-template-columns:54px 1fr}.btn{box-shadow:4px 4px 0 var(--sh)}}
</style></head><body>
<header><div class="wrap"><div class="nav"><a href="#top" class="logo"><i>${c.esc(c.initial)}</i><span>${c.esc(c.name)}<small>${c.esc(c.city)}</small></span></a><span class="sp"></span><a class="btn btn-p" style="padding:8px 16px;font-size:.8rem;box-shadow:3px 3px 0 var(--sh)" href="${bookMsg(c)}">${c.esc(c.cta)}</a></div></div></header>
<div class="hero" id="top"><div class="wrap">
  <div><span class="kick">${c.T(c.kicker)}</span><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${bookMsg(c)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div></div>
  <div class="pbox">${c.demo ? '' : ''}<span class="tagx">${c.esc(c.city)}</span>${c.photoWide}</div>
</div></div>
<div class="ticker"><div>${[...c.list, ...c.list, ...c.list, ...c.list].map(x => `<span>${c.esc(x.t)}</span>`).join('')}</div></div>
${c.sec.services ? `<section id="services"><div class="wrap">${sHead(c, 'الخدمات', c.esc(c.servicesTitle))}<div class="cards">${c.svcCards}</div></div></section>` : ''}
${c.sec.why ? `<section class="sec2"><div class="wrap">${sHead(c, 'ليه إحنا', c.esc(c.whyTitle))}<div class="whys">${c.why}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap">${sHead(c, 'الخطوات', c.esc(c.stepsTitle))}<div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section class="sec2"><div class="wrap">${sHead(c, 'آراء العملاء', 'كلام من اللي جرّبوا')}<div class="revs">${c.revs}</div></div></section>` : ''}
${c.sec.band ? `<section><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn" href="${bookMsg(c)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section style="padding-top:0"><div class="wrap">${sHead(c, 'أسئلة متكررة', 'أسئلة بتتكرر')}<div class="faq">${c.faq}</div></div></section>` : ''}
${foot2(c)}
${stickyBar(c)}
</body></html>`;

/* ---------- CALM: wellness / beauty, arch photo, airy, hairline icons ---------- */
const calm = c => `${head(c)}
<style>
${vars(c)}
${base(c)}
${phCss}
body{line-height:1.95}
h1,h2,h3{font-weight:700}
.btn{border-radius:999px;padding:14px 32px;font-weight:600}
.btn-p{background:var(--a);color:${onA(c)}}
.btn-o{background:transparent;color:var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent)}
header{background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(10px)}
.nav{display:flex;align-items:center;gap:12px;height:80px}
.logo{font-size:1.2rem;font-weight:700;letter-spacing:.02em;color:var(--a)}
.logo small{display:block;font-size:.64rem;color:var(--mute);font-weight:500;letter-spacing:.14em}
.nav .sp{flex:1}
.hero{padding:30px 0 80px}
.hero .wrap{display:grid;grid-template-columns:1fr 440px;gap:70px;align-items:center}
.kick{display:block;color:var(--a);font-size:.8rem;letter-spacing:.2em;font-weight:600;margin-bottom:18px}
h1{font-size:clamp(2rem,4.2vw,3.2rem);line-height:1.3;font-weight:600}
.sub{color:var(--ink2);margin:20px 0 30px;max-width:480px;font-size:1.02rem}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.arch{aspect-ratio:3/4;border-radius:999px 999px 28px 28px;overflow:hidden;background:var(--soft);position:relative}
.archwrap{position:relative}
.archwrap:before{content:"";position:absolute;inset:-14px;border:1px solid color-mix(in srgb,var(--a) 35%,transparent);border-radius:999px 999px 38px 38px}
.ovl{display:flex;gap:34px;margin-top:34px}
.ov b{display:block;font-size:1.5rem;color:var(--a);font-weight:600}.ov small{font-size:.74rem;color:var(--mute)}
section{padding:84px 0}
.head{text-align:center;max-width:540px;margin:0 auto 52px}
.eb{color:var(--a);font-size:.74rem;letter-spacing:.24em;margin-bottom:10px}
h2{font-size:clamp(1.55rem,3vw,2.2rem);font-weight:600}
.leaf{display:block;margin:16px auto 0;width:36px;height:1px;background:var(--a)}
.svcs{display:grid;grid-template-columns:repeat(3,1fr)}
.card{padding:10px 36px 30px;border-inline-start:1px solid var(--line);text-align:center}
.card:nth-child(3n+1){border-inline-start:0}
.card .ic{width:60px;height:60px;border-radius:50%;border:1px solid color-mix(in srgb,var(--a) 45%,transparent);color:var(--a);display:grid;place-items:center;margin:0 auto 18px}
.card .ic svg{width:26px;height:26px;stroke-width:1.4}
.card h3{font-size:1.1rem;margin-bottom:8px}.card p{font-size:.88rem;color:var(--mute)}
.card .svc-act{justify-content:center}
.sprice{margin-inline:auto!important}
.tint{background:var(--soft)}
.split2{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start}
.split2 .head{text-align:start;margin:0}.split2 .leaf{margin-inline:0}
.w{padding:20px 0;border-bottom:1px solid var(--line)}.w:first-child{padding-top:0}.w:last-child{border:0}
.w b{display:block;color:var(--a);font-size:1.05rem;margin-bottom:4px}.w p{font-size:.88rem;color:var(--ink2)}
.tl{position:relative;padding-inline-start:44px}
.tl:before{content:"";position:absolute;inset-inline-start:13px;top:8px;bottom:8px;width:1px;background:color-mix(in srgb,var(--a) 35%,transparent)}
.step{position:relative;padding-bottom:26px}.step:last-child{padding-bottom:0}
.step .n{position:absolute;inset-inline-start:-44px;top:0;width:28px;height:28px;border-radius:50%;background:var(--bg);border:1px solid var(--a);color:var(--a);display:grid;place-items:center;font-size:.7rem;font-weight:700}
.step h3{font-size:1rem;margin-bottom:2px}.step p{font-size:.86rem;color:var(--mute)}
.stack{max-width:760px;margin:0 auto}
.rev{text-align:center;padding:10px 0 40px}
.rev blockquote{font-size:1.18rem;line-height:2.1;color:var(--ink);font-weight:500}
.rev blockquote:before{content:"“";display:block;font-size:3rem;line-height:1;color:var(--a);opacity:.5}
.rev .who{margin-top:12px;font-size:.82rem;color:var(--mute)}.rev .who b{color:var(--a);margin-inline-end:8px}
.band{background:var(--soft);border-radius:200px 200px 30px 30px;padding:78px 30px 56px;text-align:center}
.band h2{margin-bottom:12px}.band p{max-width:500px;margin:0 auto 26px;color:var(--ink2)}
.faq{max-width:760px;margin:0 auto}.faq details{background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:18px 2px}
footer{background:var(--foot);color:var(--footText);padding:50px 0 22px;margin-top:40px}
.fw{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}footer b{display:block;color:#fff;margin-bottom:6px;font-weight:600}footer p,footer a{font-size:.85rem;line-height:2}
.copy{width:100%;margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.14);font-size:.74rem}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr;gap:50px}.archwrap{max-width:360px;margin-inline:auto}.svcs{grid-template-columns:1fr 1fr}.card:nth-child(3n+1){border-inline-start:1px solid var(--line)}.card:nth-child(2n+1){border-inline-start:0}.split2{grid-template-columns:1fr;gap:44px}}
@media(max-width:600px){.svcs{grid-template-columns:1fr}.card{border-inline-start:0!important;padding-inline:8px}h1{font-size:1.85rem}section{padding:54px 0}.band{border-radius:120px 120px 24px 24px;padding:60px 22px 40px}.nav{height:66px}.ovl{gap:22px}}
</style></head><body>
<header><div class="wrap"><div class="nav"><a href="#top" class="logo">${c.esc(c.name)}<small>${c.esc(c.city)}</small></a><span class="sp"></span><a class="btn btn-p" style="padding:9px 20px;font-size:.8rem" href="${bookMsg(c)}">${c.esc(c.cta)}</a></div></div></header>
<div class="hero" id="top"><div class="wrap">
  <div><span class="kick">${c.T(c.kicker)}</span><h1>${c.T(c.h1)}</h1><p class="sub">${c.T(c.sub)}</p>
  <div class="cta"><a class="btn btn-p" href="${bookMsg(c)}">${c.esc(c.cta)}</a>${c.sec.services ? `<a class="btn btn-o" href="#services">${c.esc(c.cta2)}</a>` : ''}</div>
  ${c.overlap ? `<div class="ovl">${c.overlap}</div>` : ''}</div>
  <div class="archwrap"><div class="arch">${c.photoWide}</div></div>
</div></div>
${c.sec.services ? `<section id="services" class="tint"><div class="wrap">${sHead(c, 'الخدمات', c.esc(c.servicesTitle))}<div class="svcs">${c.svcCards}</div></div></section>` : ''}
${c.sec.why || c.sec.steps ? `<section><div class="wrap"><div class="split2">
  ${c.sec.why ? `<div>${sHead(c, 'ليه إحنا', c.esc(c.whyTitle))}<div style="margin-top:30px">${c.whyRows}</div></div>` : '<div></div>'}
  ${c.sec.steps ? `<div>${sHead(c, 'الخطوات', c.esc(c.stepsTitle))}<div class="tl" style="margin-top:34px">${c.steps}</div></div>` : ''}
</div></div></section>` : ''}
${c.sec.reviews ? `<section class="tint"><div class="wrap">${sHead(c, 'آراء العملاء', 'كلام من اللي جرّبوا')}<div class="stack">${c.revsStack}</div></div></section>` : ''}
${c.sec.band ? `<section><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn btn-p" href="${bookMsg(c)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section style="padding-top:0"><div class="wrap">${sHead(c, 'أسئلة متكررة', 'أسئلة بتتكرر')}<div class="faq">${c.faq}</div></div></section>` : ''}
${foot2(c)}
${stickyBar(c)}
</body></html>`;

export const FAMILIES = { split, iron, editorial, boutique, refgym, refclinic, aurora, noir, fresh, bold, calm };
