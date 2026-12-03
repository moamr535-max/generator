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
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} — صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.</div></div></footer>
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
<div class="stats"><div class="wrap">${c.stats}</div></div>
${c.sec.services ? `<section id="services"><div class="wrap"><div class="head"><div class="eb">SERVICES</div><h2>${c.esc(c.servicesTitle)}</h2></div><div class="list">${c.svcList}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap"><div class="head"><div class="eb">WHY US</div><h2>${c.esc(c.whyTitle)}</h2></div><div class="why-grid">${c.why}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap"><div class="head"><div class="eb">PROCESS</div><h2>${c.esc(c.stepsTitle)}</h2></div><div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap"><figure class="quote"><blockquote>«${c.esc(c.rev1[0])}»</blockquote><figcaption><b>${c.esc(c.rev1[1])}</b> — ${c.esc(c.rev1[2])}</figcaption></figure></div></section>` : ''}
${c.sec.band ? `<div class="band"><div class="wrap"><div><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p></div><a class="btn" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">كلمنا على واتساب</a></div></div>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><div class="eb">FAQ</div><h2>أسئلة بتتكرر</h2></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} — صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.</div></div></footer>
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
<section><div class="wrap"><div class="head"><h2>من شغلنا</h2><div class="eb">معرض</div></div><div class="gallery">${c.gallery}</div></div></section>
${c.sec.reviews ? `<section><div class="wrap"><figure class="pull"><blockquote>«${c.esc(c.rev1[0])}»</blockquote><figcaption>${c.esc(c.rev1[1])} — ${c.esc(c.rev1[2])}</figcaption></figure></div></section>` : ''}
<section><div class="wrap"><div class="head"><h2>الأسعار</h2><div class="eb">باقات</div></div><div class="pricing">${c.pricing}</div></div></section>
${c.sec.band ? `<div class="band"><div class="wrap"><h2>${c.esc(c.bookingTitle)}</h2><a class="btn btn-p" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">${c.esc(c.cta)}</a></div></div>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><h2>أسئلة بتتكرر</h2><div class="eb">أسئلة</div></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} — صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.</div></div></footer>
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
  <div class="overlap">${c.overlap}</div>
</div></div>
${c.sec.services ? `<section id="services"><div class="wrap"><div class="head"><div class="eb">الخدمات</div><h2>${c.esc(c.servicesTitle)}</h2></div><div>${c.svcRowsBig}</div></div></section>` : ''}
${c.sec.why ? `<section><div class="wrap"><div class="head"><div class="eb">ليه إحنا</div><h2>${c.esc(c.whyTitle)}</h2></div><div class="checks">${c.whyChecks}</div></div></section>` : ''}
${c.sec.steps ? `<section><div class="wrap"><div class="head"><div class="eb">الخطوات</div><h2>${c.esc(c.stepsTitle)}</h2></div><div class="steps">${c.steps}</div></div></section>` : ''}
${c.sec.reviews ? `<section><div class="wrap"><div class="head"><div class="eb">آراء العملاء</div><h2>كلام من اللي جرّبوا</h2></div><div class="stack">${c.revsStack}</div></div></section>` : ''}
${c.sec.band ? `<section style="padding-top:0"><div class="wrap"><div class="band"><h2>${c.esc(c.bookingTitle)}</h2><p>${c.T(c.bookingText)}</p><a class="btn" href="${c.waLink('السلام عليكم، عايز أحجز في ' + c.name)}">كلمنا على واتساب</a></div></div></section>` : ''}
${c.sec.faq ? `<section><div class="wrap"><div class="head"><div class="eb">أسئلة متكررة</div><h2>أسئلة بتتكرر</h2></div><div class="faq">${c.faq}</div></div></section>` : ''}
<footer><div class="wrap"><div><b>${c.esc(c.name)}</b><p>${c.footerLine}<br>${c.hoursLine}واتساب: ${c.esc(c.phoneText)}</p></div><div><b>تواصل</b><p><a href="${c.waLink('السلام عليكم')}">واتساب</a></p></div><div class="copy">© ${c.year} ${c.esc(c.name)} — صفحة تجريبية للعرض، الأسماء والأسعار توضيحية.</div></div></footer>
${stickyBar(c)}
</body></html>`;

export const FAMILIES = { split, iron, editorial, boutique };
