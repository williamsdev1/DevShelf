"use strict";
const icons = {
  home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  terminal:'<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  html:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18"/>',
  css:'<path d="m12 2 9 5-2 12-7 3-7-3L3 7zM7 9h10l-1 6-4 2-4-2"/>',
  js:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 8v7c0 2-3 2-4 0m13-6c-3-2-6 1-3 3s3 5-1 5l-2-1"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18h2c2 0 3-2 2-4-1-1 0-3 2-3h1c4-4 0-11-7-11z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18m0-16a7 7 0 0 1 0 14"/>',
  braces:'<path d="M9 3H7c-2 0-2 3-2 5s0 3-3 4c3 1 3 2 3 4s0 5 2 5h2m6-18h2c2 0 2 3 2 5s0 3 3 4c-3 1-3 2-3 4s0 5-2 5h-2"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||'')+'</svg>';
const items = [
  {id:'html',kind:'Guide',title:'HTML fundamentals',desc:'Structure accessible pages with semantic elements and clean markup.',tag:'Beginner · 6 min',tone:'#ffad82',tint:'#39281f',sections:[
    ['Start with a document','HTML describes the structure of a page. Use a doctype, a language, a title and a main landmark.','<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>My page</title>\n  </head>\n  <body>\n    <main>\n      <h1>Hello, web</h1>\n      <p>My first page.</p>\n    </main>\n  </body>\n</html>'],
    ['Choose meaningful elements','Use header, nav, main and footer for major regions. Give images useful alt text, and associate form inputs with labels.'],
    ['Try it','Create a page about a hobby. Add a heading, a paragraph, a list and a link. Open the file in your browser and inspect it with developer tools.']]},
  {id:'css',kind:'Guide',title:'CSS layout basics',desc:'Build flexible layouts with Flexbox, Grid, and responsive styles.',tag:'Beginner · 8 min',tone:'#8cbfff',tint:'#202e43',sections:[
    ['Use the box model','Every element has content, padding, border and margin. Set box-sizing to border-box to include padding and borders in the declared width.','*, *::before, *::after {\n  box-sizing: border-box;\n}'],
    ['Arrange a row with Flexbox','Flexbox is useful for navigation and rows of items. Use gap to add consistent spacing.','.nav {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n}'],
    ['Build a responsive grid','Grid can create columns that adapt to available space. The min function keeps cards from overflowing small screens.','.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));\n  gap: 1rem;\n}']]},
  {id:'js',kind:'Guide',title:'JavaScript essentials',desc:'Get started with variables, functions, events, and the browser DOM.',tag:'Beginner · 10 min',tone:'#e4cf72',tint:'#37331f',sections:[
    ['Store and transform values','Use const for bindings that do not change and let when reassignment is needed. Functions group reusable behavior.','const names = ["Ada", "Lin"] ;\nconst greet = name => "Hello, " + name;\nconsole.log(names.map(greet));'],
    ['Respond to events','Select an element after it exists in the document, then attach an event listener.','<button id="hello">Say hello</button>\n<script>\n  document.querySelector("#hello").addEventListener("click", () => {\n    alert("Hello!");\n  });\n</script>'],
    ['Update the page safely','Use textContent when displaying text from users. It avoids interpreting the text as HTML.','const message = document.querySelector("#message");\nmessage.textContent = "Your changes were saved.";']]},
  {id:'palette',kind:'Tool',title:'Color palette',desc:'Generate a five-color palette and copy hex values for your next design.',tag:'Design',tone:'#c4a6ff',tint:'#30263f'},
  {id:'contrast',kind:'Tool',title:'Contrast checker',desc:'Check text and background color contrast against WCAG thresholds.',tag:'Accessibility',tone:'#83dfc4',tint:'#1e3935'},
  {id:'braces',kind:'Tool',title:'JSON formatter',desc:'Format, validate, and minify JSON directly in your browser.',tag:'Utilities',tone:'#ff9fbb',tint:'#3c2532'}
];
const $ = s => document.querySelector(s);
const escapeHTML = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let saved = [];
try { saved = JSON.parse(localStorage.getItem("devshelf-saved") || "[]"); if(!Array.isArray(saved)) saved=[]; } catch {}
let toastTimer;
function toast(message){const el=$("#toast");el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2200);}
async function copy(text){
  try {await navigator.clipboard.writeText(text);toast("Copied to clipboard");}
  catch { const box=document.createElement("textarea");box.value=text;box.style.position="fixed";box.style.opacity="0";( $("#detail").open ? $("#detail") : document.body ).appendChild(box);box.select();const ok=document.execCommand("copy");box.remove();toast(ok?"Copied to clipboard":"Copy unavailable in this browser"); }
}
function mark(id){
  saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];
  try{localStorage.setItem("devshelf-saved",JSON.stringify(saved));}catch{toast("Storage unavailable");}
  render();toast(saved.includes(id)?"Saved to bookmarks":"Removed from bookmarks");
}
function card(item){
  const marked=saved.includes(item.id);
  return '<article class="card" style="--tone:'+item.tone+';--tint:'+item.tint+'"><div class="card-main"><div class="card-top"><span class="tile-icon">'+icon(item.id)+'</span><button class="icon-button '+(marked?'marked':'')+'" data-mark="'+item.id+'" aria-label="'+(marked?'Remove bookmark':'Bookmark')+' '+item.title+'" aria-pressed="'+marked+'">'+icon('bookmark')+'</button></div><h3>'+item.title+'</h3><p>'+item.desc+'</p></div><div class="card-foot"><span class="pill">'+item.tag+'</span><button class="open-card" data-open="'+item.id+'">'+(item.kind==='Guide'?'Read guide':'Open tool')+icon('arrow')+'</button></div></article>';
}
function section(id,label,title,subtitle,list){
  return '<section class="section" id="'+id+'"><div class="section-head"><div><div class="eyebrow">'+label+'</div><h2>'+title+'</h2></div><p>'+subtitle+'</p></div>'+(list.length?'<div class="card-grid">'+list.map(card).join('')+'</div>':'<div class="empty">No bookmarks yet. Save a guide or tool using its bookmark button.</div>')+'</section>';
}
function render(){
  const isSaved=location.hash==="#saved";
  $("#hero").hidden=isSaved;
  $("#content").innerHTML=isSaved?section("saved","YOUR COLLECTION","Saved resources","Your bookmarked guides and tools",items.filter(i=>saved.includes(i.id))):
    section("guides","LEARN THE BASICS","Developer guides","Step-by-step learning",items.filter(i=>i.kind==="Guide"))+
    section("tools","BUILD & EXPERIMENT","Developer tools","Ready to use in your browser",items.filter(i=>i.kind==="Tool"));
}
function navigate(){
  const dest=["guides","tools","saved"].includes(location.hash.slice(1))?location.hash.slice(1):"home";
  render();
  document.querySelectorAll("[data-nav]").forEach(a=>{a.classList.toggle("active",a.dataset.nav===dest);if(a.dataset.nav===dest)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  $("#crumb").textContent=dest[0].toUpperCase()+dest.slice(1).replace("Home","Overview");
  if(dest==="home"){$("#crumb").textContent="Overview";window.scrollTo({top:0,behavior:"smooth"});}
  else requestAnimationFrame(()=>document.getElementById(dest)?.scrollIntoView({behavior:"smooth"}));
}
function openItem(id){
  const item=items.find(i=>i.id===id);if(!item)return;
  $("#dialog-kind").textContent=item.kind.toUpperCase();
  const content=$("#dialog-content");content.innerHTML='<h2>'+item.title+'</h2><p>'+item.desc+'</p><div id="tool-body"></div>';
  const body=$("#tool-body");
  if(item.sections){
    item.sections.forEach(([title,desc,code])=>{
      const h=document.createElement("h3");h.textContent=title;body.appendChild(h);
      const p=document.createElement("p");p.textContent=desc;body.appendChild(p);
      if(code){const pre=document.createElement("pre");pre.textContent=code;body.appendChild(pre);const btn=document.createElement("button");btn.className="button secondary";btn.textContent="Copy code";btn.onclick=()=>copy(code);body.appendChild(btn);}
    });
  }else if(id==="palette") palette(body);
  else if(id==="contrast") contrast(body);
  else if(id==="braces") jsonTool(body);
  if(!$("#detail").open)$("#detail").showModal();
  $("#detail").scrollTop=0;
}
function palette(body){
  body.innerHTML='<div class="swatches" id="swatches"></div><p>Select a color to copy its hex value.</p><button class="button primary" id="generate">Generate palette</button>';
  function generate(){
    const hue=Math.floor(Math.random()*360);
    const colors=[18,32,48,65,82].map((l,i)=>hslHex((hue+i*12)%360,65,l));
    const swatches=$("#swatches");swatches.innerHTML="";
    colors.forEach(color=>{const b=document.createElement("button");b.className="swatch";b.style.background=color;b.style.color=luminance(color)>.179?"#111":"#fff";b.textContent=color;b.onclick=()=>copy(color);swatches.appendChild(b);});
  }
  $("#generate").onclick=generate;generate();
}
function hslHex(h,s,l){
  s/=100;l/=100;const a=s*Math.min(l,1-l);
  const f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,"0");};
  return ("#"+f(0)+f(8)+f(4)).toUpperCase();
}
function luminance(hex){
  const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
function contrast(body){
  body.innerHTML='<div class="field-row"><label class="field">Text color<input id="fg" type="color" value="#edf2f7"></label><label class="field">Background color<input id="bg" type="color" value="#17202b"></label></div><div class="contrast-preview" id="preview">Preview text</div><div class="tool-result" id="ratio"></div><p>WCAG AA requires 4.5:1 for normal text and 3:1 for large text. AAA requires 7:1 and 4.5:1 respectively.</p>';
  function update(){
    const fg=$("#fg").value,bg=$("#bg").value,a=luminance(fg),b=luminance(bg),r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    $("#preview").style.color=fg;$("#preview").style.background=bg;
    $("#ratio").textContent=r.toFixed(2)+":1 · AA normal: "+(r>=4.5?"Pass":"Fail")+" · AA large: "+(r>=3?"Pass":"Fail")+" · AAA normal: "+(r>=7?"Pass":"Fail")+" · AAA large: "+(r>=4.5?"Pass":"Fail");
  }
  $("#fg").oninput=update;$("#bg").oninput=update;update();
}
function jsonTool(body){
  body.innerHTML='<label class="field">JSON input<textarea id="json-input" spellcheck="false">{"project":"DevShelf","ready":true}</textarea></label><div class="tool-actions"><button class="button primary" id="format">Format</button><button class="button secondary" id="minify">Minify</button><button class="button secondary" id="copy-json">Copy</button></div><div class="tool-result" id="json-status" role="status">Enter JSON and choose Format or Minify.</div>';
  function process(space){try{const input=$("#json-input");input.value=JSON.stringify(JSON.parse(input.value),null,space);$("#json-status").textContent="Valid JSON";$("#json-status").classList.remove("error");}catch(e){$("#json-status").textContent="Invalid JSON: "+e.message;$("#json-status").classList.add("error");}}
  $("#format").onclick=()=>process(2);$("#minify").onclick=()=>process(0);$("#copy-json").onclick=()=>copy($("#json-input").value);
}
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
document.addEventListener("click",e=>{
  const markBtn=e.target.closest("[data-mark]"),openBtn=e.target.closest("[data-open]");
  if(markBtn)mark(markBtn.dataset.mark);
  if(openBtn){$("#search-results").hidden=true;openItem(openBtn.dataset.open);}
  if(!e.target.closest(".search-wrap"))$("#search-results").hidden=true;
});
$("#close-dialog").onclick=()=>$("#detail").close();
$("#detail").addEventListener("click",e=>{if(e.target===$("#detail")){const r=$("#detail").getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$("#detail").close();}});
$("#search").addEventListener("input",e=>{
  const q=e.target.value.trim().toLowerCase(),results=$("#search-results");
  results.hidden=!q;if(!q)return;
  const matches=items.filter(i=>(i.title+" "+i.desc+" "+i.kind+" "+i.tag).toLowerCase().includes(q));
  results.innerHTML=matches.length?matches.map(i=>'<button data-open="'+i.id+'">'+escapeHTML(i.title)+'<small>'+i.kind+' · '+escapeHTML(i.tag)+'</small></button>').join(""):'<p>No matching resources.</p>';
});
$("#search").addEventListener("focus",()=>{if($("#search").value)$("#search").dispatchEvent(new Event("input"));});
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!$("#detail").open&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$("#search").focus();}
  if(e.key==="Escape"){$("#search-results").hidden=true;$("#search").blur();}
  if(e.key==="Enter"&&document.activeElement===$("#search")){const first=$("#search-results button");if(first){e.preventDefault();first.click();$("#search").blur();}}
});
window.addEventListener("hashchange",navigate);
navigate();
