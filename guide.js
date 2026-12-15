"use strict";
const $=s=>document.querySelector(s);
const items={
 S:["Stick","<path fill='#4b2916' d='M1 14L13 2L15 4L3 16Z'/><path stroke='#bf8243' stroke-width='2' d='M2 13L13 2'/><path stroke='#f1bb71' d='M3 11L6 8M8 6L12 2'/>"],
 L:["Any log","<path fill='#53371d' d='M1 3L8 0L15 3V13L8 16L1 13Z'/><path fill='#85532d' d='M1 3L8 6V16L1 13Z'/><path stroke='#b67c42' d='M2 4v6m3-4v8m2-5v5m3-7v7m3-10v5'/><path fill='#edbe76' d='M1 3L8 0L15 3L8 6Z'/><path fill='#b57a3f' d='M4 3L8 1L12 3L8 5Z'/><path fill='#ffdca4' d='M6 3L8 2L10 3L8 4Z'/>"],
 C:["Compass","<path fill='#0b1728' d='M4 2H12V3H14V5H16V11H14V13H12V14H4V13H2V11H0V5H2V3H4Z'/><path fill='#93b1bd' d='M4 3H12V4H14V6H15V10H14V12H12V13H4V12H2V10H1V6H2V4H4Z'/><path fill='#182439' d='M5 4H11V5H13V6H14V10H12V11H4V10H2V6H3V5H5Z'/><path fill='#fe564d' d='M6 3L10 8H7Z'/><path fill='#f5f4d9' d='M10 12L7 8H10Z'/><path fill='#f6fffa' d='M3 4H7V5H3Z'/>"],
 I:["Iron ingot","<path fill='#374756' d='M0 8L10 2L16 5V9L6 15L0 12Z'/><path fill='#b9c7d3' d='M1 8L10 3L15 5V8L6 14L1 11Z'/><path fill='#f2f6fb' d='M1 8L10 3L15 5L6 10Z'/><path fill='#8398a9' d='M6 10L15 5V8L6 14Z'/><path fill='#fff' d='M4 7H9V8H4Z'/>"],
 P:["Phantom membrane","<path fill='#72748f' d='M0 6H3V4H6V2H10V4H12V6H16V11H13V13H8V15H4V11H2V9H0Z'/><path fill='#dad9dc' d='M1 6H4V5H7V3H9V5H11V7H15V10H12V12H7V14H5V10H3V8H1Z'/><path fill='#aca7bd' d='M5 7L8 4L11 8L14 9L9 10L6 13Z'/><path fill='#ffffec' d='M2 6H5V5H7V7H5V9H4V7H2ZM7 10H10V11H7Z'/>"],
 F:["Feather","<path fill='#627a88' d='M1 14L4 10V7H6V5H8V3H11V1H15V6H13V8H12V10H9V12H5L2 15Z'/><path fill='#eef5ef' d='M4 11V8H6V6H8V4H11V2H14V5H12V7H10V9H8V11Z'/><path stroke='#a1bcce' stroke-width='1.5' d='M2 14L12 4'/><path stroke='#fff' d='M5 8L10 3'/>"],
 G:["Glowstone dust","<path fill='#b25520' d='M1 10H3V8H5V6H8V4H11V7H13V9H15V13H11V14H5V13H1Z'/><path fill='#ffaf2d' d='M2 10H4V9H6V6H9V5H10V8H12V10H14V12H9V13H5V12H2Z'/><path fill='#fff488' d='M4 10H7V12H4ZM8 6H10V8H8ZM9 9H12V11H9ZM3 4H5V6H3ZM12 2H14V4H12Z'/>"]
};
const recipes=[
 {id:'helm',name:'Ship Helm',text:'Steer your ship and store fuel.',rows:['S S','SCS','LLL'],keys:'SCL',info:'Use any logs in the bottom row. Keep the top middle slot empty. Place the helm where you can reach it from the deck. Right-click it with fuel to fill the tank or empty-handed to launch. An axe is fastest, but any tool will drop it.'},
 {id:'lift-block',name:'Lift Block',text:'Support 48 ship blocks per lifter.',rows:['IPI','FGF','IPI'],keys:'IPFG',info:'Put iron in all four corners. Center the glowstone dust between two feathers, with membranes above and below. Place the block anywhere connected to the helm. It emits light level 7. Use a pickaxe to recover it.'}
];
function icon(k){return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'+items[k][1]+'</svg>'}
const linkIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 14l6-6M14 15l-4 4a4.95 4.95 0 0 1-7-7l4-4M10 7l4-4a4.95 4.95 0 0 1 7 7l-4 4"/></svg>';
function quantity(r,k){return r.rows.join('').split(k).length-1}
for(const r of recipes){
 const art=r.rows.join('').split('').map(k=>k===' '?'<span class="blank"></span>':'<span title="'+items[k][0]+'">'+icon(k)+'</span>').join('');
 const alt=r.rows.map((row,i)=>'Row '+(i+1)+', '+[...row].map(k=>k===' '?'empty':items[k][0]).join(', ')).join('. ');
 const list=[...r.keys].map(k=>'<li>'+icon(k)+items[k][0]+'<strong>×'+quantity(r,k)+'</strong></li>').join('');
 $('#cards').insertAdjacentHTML('beforeend',`<article class="panel card" id="${r.id}"><div class="cardhead"><div class="cube" aria-hidden="true"><i></i><i></i><i></i></div><div><h3>${r.name}</h3><p>${r.text}</p></div><button type="button" class="copy" title="Copy recipe link" aria-label="Copy ${r.name} recipe link">${linkIcon}</button></div><div class="craft"><div><h4>Crafting grid</h4><div class="grid" role="img" aria-label="${alt}">${art}</div></div><div><h4>Materials for 1</h4><ul class="ingredients">${list}</ul></div></div><details><summary>How to use</summary><p>${r.info}</p><p>airships:${r.id.replace('-','_')}</p></details></article>`);
}
let timer;
const toast=document.createElement('div');toast.id='toast';toast.hidden=true;toast.setAttribute('role','status');document.body.append(toast);
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const url=new URL(location.href);url.hash=b.closest('article').id;
 try{await navigator.clipboard.writeText(url.href);toast.textContent='Recipe link copied';toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2100)}
 catch{window.prompt('Copy recipe link',url.href)}
});
function calculate(){
 const w=+$('#weight').value,c=+$('#coal').value;
 if(!Number.isInteger(w)||w<2||w>2048||!Number.isInteger(c)||c<0||c>64||!$('#coal').value){
  $('#summary').textContent='Enter 2–2,048 total blocks and 0–64 pieces of coal, using whole numbers.';return
 }
 const n=Math.ceil(w/48),time=Math.floor(c*1600/((1+w/256)*20));
 const list=recipes.map((r,i)=>[...r.keys].map(k=>'<li>'+icon(k)+'<b>'+quantity(r,k)*(i?n:1)+'×</b> '+items[k][0].toLowerCase()+'</li>').join('')).join('');
 $('#summary').innerHTML=`<h3>${n} Lift Block${n===1?'':'s'} + 1 helm</h3><p>${n*48} lift for ${w} blocks. ${Math.min(n*48,2048)-w} more blocks fit before you hit a limit.</p><ul>${list}</ul><b>${Math.floor(time/60)} min ${time%60} sec</b> of powered movement<p>${c? 'Estimated for '+c+' coal at 20 ticks per second. Hovering uses no fuel.':'Add coal to power movement and climbing.'}</p>`
}
for(const [range,num] of [['scale','weight'],['fuel','coal']]){
 const r=$('#'+range),x=$('#'+num);
 r.oninput=()=>{x.value=r.value;calculate()};
 x.oninput=()=>{if(x.value&&x.validity.valid)r.value=x.value;calculate()}
}
calculate();
const search=$('#search'),results=$('#results');
const topics=[
 ['helm','Ship Helm','Recipe','steer stick compass wood log controls'],
 ['lift-block','Lift Block','Recipe','iron ingot phantom membrane feathers glowstone dust lifter'],
 ['build','Build a starter ship','Piloting','deck assembly first flight connect sizes'],
 ['launch','Fuel and launch','Piloting','right click fly coal climb'],
 ['turn','Steer and turn','Piloting','rotate left right z c'],
 ['land','Hover and land','Piloting','dismount stop park leave wheel shift descend'],
 ['controls','Flight controls','Keys','w a s d space x z c g shift keybinds movement'],
 ['planner','Ship planner','Calculator','estimate range speed lift capacity weight fuel time materials'],
 ['skills','Piloting skills','Guide','talents xp experience levels'],
 ...Array.from(document.querySelectorAll('#help details'),d=>[d.id,d.querySelector('summary').textContent,'Help',d.textContent])
];
let selected=-1;
function hide(){results.hidden=true;selected=-1;search.setAttribute('aria-expanded','false');search.removeAttribute('aria-activedescendant')}
function show(){
 const q=search.value.toLowerCase().trim().replace(/[_-]/g,' ').replace('airships:','');
 if(!q)return hide();
 const score=([id,t,c,kw])=>t.toLowerCase().includes(q)?3:id.replaceAll('-',' ')===q?2:kw.toLowerCase().includes(q)?1:0;
 const matches=topics.filter(([id,t,c,kw])=>q.split(/\s+/).every(word=>(id+' '+t+' '+c+' '+kw).toLowerCase().includes(word))).sort((a,b)=>score(b)-score(a)).slice(0,7);
 results.innerHTML=matches.map(([id,t,c],i)=>`<a id="result${i}" href="#${id}" role="option" aria-selected="false">${t}<small>${c}</small></a>`).join('')||'<p>No matches. Try “coal”, “turn” or “helm”.</p>';
 results.hidden=false;selected=-1;search.setAttribute('aria-expanded','true');search.removeAttribute('aria-activedescendant')
}
function jump(){
 const el=document.getElementById(location.hash.slice(1));
 if(!el)return;
 if(el.matches('details'))el.open=true;
 if(el.matches('article'))el.querySelector('details').open=true;
 el.scrollIntoView({block:'start'})
}
search.oninput=show;search.onfocus=show;
results.onclick=e=>{const a=e.target.closest('a');if(!a)return;hide();search.value='';search.blur();if(location.hash===a.hash)jump()};
document.addEventListener('click',e=>{if(!e.target.closest('.searchbox'))hide()});
document.addEventListener('focusin',e=>{if(!e.target.closest('.searchbox'))hide()});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input')){e.preventDefault();search.focus();search.select()}
 if(e.key==='Escape'){hide();search.blur()}
 if(e.target!==search||results.hidden)return;
 const entries=Array.from(results.querySelectorAll('a'));
 if(!entries.length)return;
 if(e.key==='Enter'){e.preventDefault();entries[Math.max(0,selected)].click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:selected<0?0:-1)+entries.length)%entries.length;
  entries.forEach((a,i)=>a.setAttribute('aria-selected',String(i===selected)));
  search.setAttribute('aria-activedescendant',entries[selected].id);entries[selected].scrollIntoView({block:'nearest'});
 }
});
const links=Array.from(document.querySelectorAll('nav a'));
function track(){
 const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<145).pop()||links[0];
 const end=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 links.forEach(a=>{const current=a===(end?links.at(-1):active);a.classList.toggle('current',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('hashchange',jump);
window.addEventListener('load',()=>{jump();track()});
