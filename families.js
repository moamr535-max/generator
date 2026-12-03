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

export const FAMILIES = { split, iron, editorial, boutique, refgym, refclinic };
