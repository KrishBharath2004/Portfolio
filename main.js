/* ===== EDIT YOUR DETAILS HERE (applies to every page) ===== */
const SITE={name:'Bharath V',email:'bharathkd1321@gmail.com',phone:'+91 7010560628',
 links:{LinkedIn:'',GitHub:''}}; /* add full URLs; empty ones are hidden */
const PAGES=[['index.html','Home'],['about.html','About'],['skills.html','Skills'],['projects.html','Projects'],['education.html','Education'],['resume.html','Resume'],['contact.html','Contact']];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const here=location.pathname.split('/').pop()||'index.html';
const links=Object.entries(SITE.links).filter(([,v])=>v);
if(!$('header.site'))document.body.insertAdjacentHTML('afterbegin',`<div class="progress" id="bar"></div><a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap"><a class="logo" href="index.html">Bharath<b>.</b>V</a>
<nav aria-label="Main"><button class="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button><ul id="menu">
${PAGES.map(([h,t])=>`<li><a href="${h}"${h===here?' aria-current="page"':''}>${t}</a></li>`).join('')}
<li><button class="icon-btn" id="theme" aria-label="Toggle dark mode">◐</button></li></ul></nav></div></header>`);
if(!$('footer.site'))document.body.insertAdjacentHTML('beforeend',`<button class="top" id="top" aria-label="Back to top">↑</button>
<footer class="site"><div class="wrap"><span>© ${new Date().getFullYear()} ${SITE.name}</span><span>
<a href="mailto:${SITE.email}">${SITE.email}</a>${links.map(([k,v])=>` &nbsp; <a href="${v}" target="_blank" rel="noopener">${k}</a>`).join('')}</span></div></footer>`);

/* Theme */
const root=document.documentElement;let saved;try{saved=localStorage.getItem('theme')}catch(e){}
root.dataset.theme=saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
/* Menu */
const mb=$('.menu-btn'),menu=$('#menu');mb.onclick=()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open'));
/* Scroll progress + back to top */
const bar=$('#bar'),topBtn=$('#top');
addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);bar.style.width=p*100+'%';topBtn.classList.toggle('show',h.scrollTop>400)},{passive:true});
topBtn.onclick=()=>scrollTo({top:0});
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Typing role rotator */
const ty=$('[data-type]');
if(ty){const w=ty.dataset.type.split('|');let i=0,j=0,del=false;ty.textContent=w[0];
 if(!reduce){ty.textContent='';(function t(){const s=w[i];j+=del?-1:1;ty.textContent=s.slice(0,j);
  let d=del?35:70;if(!del&&j===s.length){del=true;d=1400}else if(del&&j===0){del=false;i=(i+1)%w.length;d=300}setTimeout(t,d)})()}}

/* Animated counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
 const el=e.target,to=+el.dataset.count,dec=+(el.dataset.dec||0),t0=performance.now();
 (function f(n){const k=reduce?1:Math.min((n-t0)/1200,1);el.textContent=(to*k).toFixed(dec);if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
$$('[data-count]').forEach(e=>io.observe(e));

/* Interactive chart (sample data) */
const bars=$('#bars');
if(bars){const D={sales:{l:'Monthly sales (index)',u:'',v:[42,55,48,70,64,82]},orders:{l:'Orders delivered (hundreds)',u:'',v:[31,38,44,41,57,66]},delay:{l:'Delay percentage',u:'%',v:[12,9,11,7,8,5]}};
 const M=['Jan','Feb','Mar','Apr','May','Jun'],ro=$('#readout');
 bars.innerHTML=M.map(m=>`<button aria-label="${m}"></button>`).join('');
 const draw=k=>{const d=D[k],mx=Math.max(...d.v);$$('button',bars).forEach((b,i)=>{b.style.height=(d.v[i]/mx*100)+'%';b.onclick=b.onfocus=b.onmouseenter=()=>ro.textContent=`${d.l}: ${M[i]} = ${d.v[i]}${d.u}`});ro.textContent=d.l+': hover or tap a bar'};
 $$('.chart-tabs button').forEach(b=>b.onclick=()=>{$$('.chart-tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.set)});
 requestAnimationFrame(()=>setTimeout(()=>draw('sales'),100))}

/* Tabs (skills) */
$$('.tabs').forEach(tl=>{const bs=$$('[role=tab]',tl);bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);$('#'+x.getAttribute('aria-controls')).hidden=!on})})});

/* Copy email */
$$('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(SITE.email);b.textContent='Copied!'}catch(e){b.textContent=SITE.email}setTimeout(()=>b.textContent='Copy email',2000)});

/* Contact form: opens the visitor's email app with the message filled in */
const f=$('#contact-form');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
 location.href=`mailto:${SITE.email}?subject=${encodeURIComponent('Portfolio message from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\nFrom: '+d.get('name')+' ('+d.get('email')+')')}`;
 $('#msg').textContent='Opening your email app. Press send to deliver your message.'};
