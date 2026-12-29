/* Ferris accessibility check, MIT licence.
   Run this from the DevTools console of any website to get its Ferris
   accessibility score (0-100) with a fix-it report.

   How to use:
     1. Open the website and press F12, then choose the Console tab.
     2. In another tab open https://ferrisa11y.github.io/ferris.js/check.js,
        press Ctrl+A, then Ctrl+C.
     3. Paste it into the console and press Enter. The score prints at once.
   On later visits to the same tab you can just run:  await ferrisCheck()

   The check only reads this page's DOM and computed styles. It sends no
   data anywhere, and it stores nothing in cookies or localStorage. */
(function(){
"use strict";

/* ---------- colour helpers (WCAG relative luminance) ---------- */
function parseColor(str){
  const m=String(str).match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\)/);
  if(!m)return null;
  return {r:+m[1],g:+m[2],b:+m[3],a:m[4]===undefined?1:+m[4]};
}
function mix(top,bot){ // blend semi-transparent top over the colour below it
  const a=top.a,ta=1-a;
  return {r:top.r*a+bot.r*ta,g:top.g*a+bot.g*ta,b:top.b*a+bot.b*ta,a:1};
}
function lum(c){
  const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
  return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);
}
const contrast=(a,b)=>{const l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)};
const WHITE={r:255,g:255,b:255,a:1};

function effBg(el){
  // walk up, blending semi-transparent backgrounds, until we hit something opaque
  let base=WHITE;
  for(let n=el;n;n=n.parentElement){
    const c=getComputedStyle(n);
    if(c.visibility==="hidden"||c.display==="none")return null;
    base=mix(parseColor(c.backgroundColor)||{r:0,g:0,b:0,a:0},base);
    if(base.a>0.99)break;
  }
  return base.a>0.95?base:null;
}
function hasBgImage(el){
  for(let n=el;n;n=n.parentElement)
    if(getComputedStyle(n).backgroundImage!=="none")return true;
  return false;
}
function visible(el){
  const c=getComputedStyle(el);
  if(c.display==="none"||c.visibility==="hidden"||parseFloat(c.opacity)===0)return false;
  const r=el.getBoundingClientRect();
  return r.width>0&&r.height>0;
}
function directText(el){
  let t="";
  el.childNodes.forEach(n=>{if(n.nodeType===3)t+=n.textContent});
  return t.trim();
}

/* ---------- gather the page facts ---------- */
const ownText=[...document.querySelectorAll("body *")]
  .filter(e=>visible(e)&&directText(e).length>0);
const cap=Math.max(30,Math.min(ownText.length,60));
const step=Math.max(1,Math.floor(ownText.length/cap));
const picks=ownText.filter((e,i)=>i%step===0).slice(0,cap);

const sizes=[],lines=[];
const ratios=[];
for(const el of picks){
  const c=getComputedStyle(el);
  const f=parseFloat(c.fontSize);
  if(!f)continue;
  sizes.push(+f.toFixed(1));
  lines.push(parseFloat(c.lineHeight)/f);
  const fg=parseColor(c.color),bg=effBg(el);
  if(!fg||!bg){ratios.push(null);continue}
  ratios.push(hasBgImage(el)?{unknown:true}:contrast(fg,bg));
}
const paras=[...document.querySelectorAll("p,blockquote,li,dd,td,th")]
  .filter(e=>visible(e)&&directText(e).length>0);
const longP=paras.filter(p=>(p.innerText||"").replace(/\s+/g," ").length>250);
const motions=[...document.querySelectorAll("body *")].filter(e=>{
  const c=getComputedStyle(e);
  const anim=c.animationName!=="none"&&parseFloat(c.animationDuration)>0;
  const tr=parseFloat(c.transitionDuration)>0;
  return anim||tr;
});
const sideboxes=[...document.querySelectorAll("aside,[role=complementary]")]
  .filter(visible).filter(e=>directText(e).length>0);
const fixedEl=[...document.querySelectorAll("body *")]
  .filter(e=>getComputedStyle(e).position==="fixed")
  .filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0});
const imgs=[...document.querySelectorAll("img")];
const imgsNoAlt=imgs.filter(i=>!i.hasAttribute("alt")&&!i.hasAttribute("aria-label"));
const headings=[...document.querySelectorAll("h1,h2,h3")].filter(visible);
const hasLang=document.documentElement.hasAttribute("lang")||document.documentElement.hasAttribute("xml:lang");

/* ---------- score it (weights total 100; n/a areas count half) ---------- */
const frac=(ok,n)=>n?ok/n:1;
const checks=[];
function add(weight,name,passRatio,note,ferrisFix){
  // passRatio: 0..1, or null when the check cannot be measured
  const pts=passRatio===null?weight/2:+(weight*passRatio).toFixed(1);
  checks.push({weight,name,passRatio,pts,note,ferrisFix});
}
const okSize=sizes.filter(s=>s>=16).length;
add(20,"Text size",sizes.length?okSize/sizes.length:1,
  `${okSize}/${sizes.length} sampled text blocks are 16px or larger${sizes.length?` (smallest ${Math.min(...sizes)}px)`:""}`,
  "A− / A+ zoom and the Lexend / Atkinson / OpenDyslexic fonts");
const okLh=lines.filter(l=>l>=1.4).length;
add(15,"Line spacing",lines.length?okLh/lines.length:1,
  `${okLh}/${lines.length} text blocks have at least 1.4 line spacing`,
  "Wider spacing, and the Line spacing control (1.6 / 2 / 2.4)");
const knownRatios=ratios.filter(r=>r!==null&&!r.unknown);
add(25,"Colour contrast",knownRatios.length?frac(knownRatios.filter(r=>r>=4.5).length,knownRatios.length):null,
  knownRatios.length?`${Math.round(frac(knownRatios.filter(r=>r>=4.5).length,knownRatios.length)*100)}% of ${knownRatios.length} measured blocks pass WCAG AA 4.5:1`
     :`could not measure contrast on ${ratios.filter(r=>r===null||r.unknown).length} sampled blocks (background image or no solid colour)`,
  "High contrast mode resets colours to the browser's own");
add(15,"Paragraph length",1-frac(longP.length,paras.length),
  paras.length?`${longP.length} of ${paras.length} text blocks exceed 250 characters`:"no paragraphs found",
  "Short reading with data-ferris-short texts, or the Shorten text button");
add(10,"Motion and distraction",motions.length?Math.max(0,1-motions.length/20):1,
  `${motions.length} elements animate or transition, ${sideboxes.length} side boxes, ${fixedEl.length} fixed-position elements`,
  "Stop motion freezes all of it; Focus view hides side boxes");
const structBits=[
  hasLang?1:0, headings.length>0?1:0,
  (imgs.length===0||imgsNoAlt.length===0)?1:0,
  (headings.length&&headings[0].tagName==="H1")?1:0];
const struct=structBits.reduce((a,b)=>a+b,0)/4;
add(15,"Page structure",struct,
  [!hasLang&&"no lang attribute",
   headings.length===0&&"no headings",
   imgsNoAlt.length>0&&`${imgsNoAlt.length} image${imgsNoAlt.length>1?"s":""} without alt text`,
   headings.length>0&&headings[0].tagName!=="H1"&&"first heading is not h1"]
    .filter(Boolean).join("; ")||"all clear",
  "Ferris does not patch structure — fix it in the markup");
const hasFerris=!!document.documentElement.getAttribute("data-ferris-site");
const total=checks.reduce((t,c)=>t+c.pts,0);
const score=Math.round(hasFerris?Math.min(100,total+5):total);

/* ---------- report ---------- */
const grade=score>=85?"A":score>=70?"B":score>=50?"C":score>=30?"D":"E";
console.log("%cFerris accessibility check","font-weight:bold;font-size:14px",
  document.title+" ("+location.href+")");
console.log(`Ferris accessibility score: ${score}/100  (grade ${grade})`);
console.log("█".repeat(Math.round(score/5))+"░".repeat(20-Math.round(score/5)));
for(const c of checks){
  const mark=c.passRatio===null?"?":c.passRatio>=0.85?"✔":c.passRatio>=0.5?"~":"✘";
  const pts=c.passRatio===null?` n/a (half marks, ${c.pts})`:` ${c.pts} / ${c.weight}`;
  console.log(` ${mark} ${c.name.padEnd(24)}${pts}  ${c.note}`);
  if(c.passRatio!==null&&c.passRatio<0.5&&c.ferrisFix)
    console.log(`     Ferris can help: ${c.ferrisFix}`);
}
if(hasFerris)console.log(" ferris.js is already on this page (button bottom right) — +5 bonus applied.");
else console.log(" ferris.js is NOT on this page. Add it as described at https://ferrisa11y.github.io/ferris.js/ and most weak areas become toggleable for visitors.");
console.log(" Re-run at any time with:  await ferrisCheck()");

/* ---------- machine-readable result ---------- */
window.ferrisCheck=async()=>({
  url:location.href,score,grade,ferrisInstalled:hasFerris,
  checks:checks.map(c=>({area:c.name,weight:c.weight,points:c.pts,pass:c.passRatio,note:c.note,ferrisFix:c.ferrisFix}))});

console.log("%cFerris check loaded. Run  await ferrisCheck()  in the console.","color:#888");
})();
