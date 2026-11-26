(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const P=window.PROJECTS||[],SK=window.SKILLS||[],SD=window.SIDE||[],S=window.SITE||{},K=window.Kiai;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>';
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
if(K)K.config.intensity=.7;
/* shortlist (liked projects), kept in this browser only */
let liked=[];try{liked=JSON.parse(localStorage.getItem('ck-liked')||'[]')}catch(e){}
const saveLiked=()=>{try{localStorage.setItem('ck-liked',JSON.stringify(liked))}catch(e){}};
const bySlug=s=>P.find(p=>p.slug===s);
const TOPIC=window.TOPIC||{};
const tile=p=>{
  if(p.cover)return `<div class="th img"><img src="${esc(p.cover)}" alt="" loading="lazy" width="1600" height="1000"></div>`;
  const t=p.tone||['#14122b','#3a2a8a','#FFC21A'];
  const k={Website:'<div class="win"><b></b><div><i></i><i></i><i></i><i></i></div></div>',
    App:'<div class="ph"><b></b><div><i></i><i></i><i></i><i></i></div></div><div class="ph two"><b></b><div><i></i><i></i></div></div>',
    Design:'<div class="tiles"><i></i><i></i><i></i><i></i></div>',
    Growth:'<div class="bars"><i style="--h:18%"></i><i style="--h:26%"></i><i style="--h:34%"></i><i style="--h:52%"></i><i style="--h:78%"></i></div>',
    Build:'<div class="chk"><i></i><i></i><i></i><i></i></div>'}[p.kind]||'';
  return `<div class="th" style="--c1:${t[0]};--c2:${t[1]};--c3:${t[2]}">${k}<span class="ini d">${esc(p.ini||p.title.slice(0,2))}</span></div>`};
const stat=s=>`<span class="st${/^Live/.test(s)?' live':''}">${esc(s)}</span>`;
const likeBtn=p=>`<button class="ki-like" type="button" aria-pressed="${liked.includes(p.slug)}" aria-label="Shortlist ${esc(p.title)}" data-slug="${esc(p.slug)}">${HEART}</button>`;
const card=(p,i,n)=>{const u='project.html?p='+encodeURIComponent(p.slug);
  return `<article class="card" data-kind="${esc(p.kind)}" data-slug="${esc(p.slug)}">
  <div class="top label"><span class="l"><span>${pad(i+1)} / ${pad(n)}</span><span>${esc(p.kind)}</span>${stat(p.status)}</span>${likeBtn(p)}</div>
  <a href="${u}" tabindex="-1" aria-hidden="true" style="display:block">${tile(p)}</a>
  <div class="b"><h3><a href="${u}">${esc(p.title)}</a></h3><p>${esc(p.line)}</p><span class="tg">${esc((p.tags||[]).join(' / '))}</span>
  <div class="ct"><a class="ki-btn ki-btn--sm" href="${u}">View project</a>${p.live?`<a class="ki-btn ki-btn--sm ki-btn--secondary" href="${esc(p.live)}" target="_blank" rel="noopener">Live site</a>`:''}</div></div></article>`};
const sideCard=(s,i,n)=>`<article class="card" data-r>
  <div class="top label"><span class="l"><span>${pad(i+1)} / ${pad(n)}</span><span>Side project</span></span>${stat(s.status)}</div>
  ${tile({kind:'Design',tone:s.tone,ini:s.ini,title:s.title})}
  <div class="b"><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p><p>${esc(s.text)}</p><span class="tg">${esc(s.tags.join(' / '))}</span>
  <div class="ct">${s.project?`<a class="ki-btn ki-btn--sm" href="project.html?p=${esc(s.project)}">View project</a>`:''}${s.cta?`<a class="ki-btn ki-btn--sm" href="contact.html?topic=${encodeURIComponent(s.cta)}">Commission</a>`:''}</div></div></article>`;

/* home: pinned track of featured projects, side teaser, core skill chips */
const trackEl=$('#track');
if(trackEl){const f=P.filter(p=>p.featured);trackEl.innerHTML=f.map((p,i)=>card(p,i,f.length)).join('');const h=$('#hsn');if(h)h.textContent='01 / '+pad(f.length)}
const sideT=$('#sideTeaser');if(sideT)sideT.innerHTML=SD.map((s,i)=>sideCard(s,i,SD.length)).join('');
const coreEl=$('#core');if(coreEl)coreEl.innerHTML=SK.flatMap(g=>g.items.filter(x=>x.tier==='core').map(x=>`<span class="chip">${esc(x.n)}</span>`)).join('');
const cnt1=$('#pcount');if(cnt1)cnt1.textContent=P.length;


/* theme */
const tb=$('#theme');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const paint=()=>{tb.textContent=isDark()?'light':'dark';tb.setAttribute('aria-label','Switch to '+(isDark()?'light':'dark')+' theme')};
try{const s=localStorage.getItem('ck-theme');if(s)root.dataset.theme=s}catch(e){}
paint();
tb.onclick=()=>{const n=isDark()?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('ck-theme',n)}catch(e){}paint()};

/* nav */
const nav=$('#nav'),burger=$('#burger');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};

/* page transition: blue curtain, then navigate */
const wipe=$('#wipe');
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||a.target||rm||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  const h=a.getAttribute('href');if(!/^(index|work|project|services|about|contact)\.html(\?.*)?(#.*)?$/.test(h))return;
  e.preventDefault();wipe.classList.add('go');try{sessionStorage.setItem('ck-nav','1')}catch(err){}
  setTimeout(()=>{location.href=a.href},470);
  setTimeout(()=>{wipe.classList.remove('go')},2200);
});
addEventListener('pageshow',e=>{if(e.persisted)wipe.classList.remove('go')});

/* fit the footer wordmark to its container */
const big=$('#big');
const fit=()=>{if(!big)return;big.style.fontSize='100px';big.style.display='inline-block';const w=big.getBoundingClientRect().width,cs=getComputedStyle(big.parentElement),c=big.parentElement.clientWidth-parseFloat(cs.paddingLeft)*2;big.style.display='block';if(w>0)big.style.fontSize=Math.floor(100*c/w)+'px'};

/* scroll-linked ticker (home) */
const tk=$('#tick'),set=tk&&$('.set',tk);
const words=['UI/UX design','WordPress','WooCommerce','App design','On-page SEO','Brand identity','Ad content','Website audits','Figma'];
const buildTick=()=>{if(!tk)return;const row=()=>words.map(w=>`<span>${w}</span>`).join('');set.innerHTML=row();
  let g=0;while(set.scrollWidth<innerWidth*1.1&&g++<6)set.innerHTML+=row();
  $$('.set',tk).slice(1).forEach(n=>n.remove());tk.appendChild(set.cloneNode(true))};

/* rotating "now building" line (home) */
const t=$('#type');
if(t){const w=['a WooCommerce store','an app interface','a WordPress theme','a brand identity','an SEO report'];let i=0,c=0,d=0;
  if(rm)t.textContent=w[0];else(function k(){const s=w[i];c+=d?-1:1;t.textContent=s.slice(0,c);let n=d?26:58;if(!d&&c==s.length){d=1;n=1500}else if(d&&!c){d=0;i=(i+1)%w.length;n=300}setTimeout(k,n)})()}

/* mascot pins and legend (home) */
const pins=$$('.pin'),lis=$$('#legend li');
if(pins.length){
  const mark=i=>{pins.forEach(p=>p.classList.toggle('on',p.dataset.i==i));lis.forEach(l=>l.classList.toggle('on',l.dataset.i==i))};
  [...pins,...lis].forEach(e=>{e.addEventListener('mouseenter',()=>mark(e.dataset.i));e.addEventListener('focus',()=>mark(e.dataset.i));e.addEventListener('click',()=>mark(e.dataset.i))});
  $('#legend').addEventListener('mouseleave',()=>mark(0));
}

/* counters */
const counters=()=>{if(rm)return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const el=e.target,to=+el.dataset.to,suf=el.dataset.suf,t0=performance.now();
  (function f(n){const p=clamp((n-t0)/1100),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v+(p<1?'':suf);if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
  $$('.cnt').forEach(c=>io.observe(c))};

/* reveal on scroll: only things below the fold are hidden first */
const reveals=()=>{const els=$$('[data-r]');
  els.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.95)e.classList.add('pre')});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.classList.remove('pre');io.unobserve(e.target)}}),{threshold:.12});
  els.forEach(e=>io.observe(e));
  setTimeout(()=>els.forEach(e=>e.classList.remove('pre')),9000)};

/* loader (home), once per session */
const L=$('#load');let seen=0;try{seen=sessionStorage.getItem('ck-seen')}catch(e){}
const start=()=>{root.classList.add('ready');counters()};
if(!L||seen||rm){L&&L.remove();start()}
else{
  const log=$('#ldlog'),pct=$('#pct');
  const lines=[[0,'> clanker.boot --2026'],[22,'> mounting grid ............ ok'],[48,'> loading design, build, growth ... ok'],[76,'> mascot unit C-01 ........ online'],[96,'> ready']];
  let p=0;
  const iv=setInterval(()=>{p=Math.min(100,p+1+Math.floor(Math.random()*7));
    pct.textContent=p+'%';L.style.setProperty('--p',p+'%');
    log.textContent=lines.filter(l=>p>=l[0]).map(l=>l[1]).join('\n');
    if(p>=100){clearInterval(iv);try{sessionStorage.setItem('ck-seen','1')}catch(e){}
      setTimeout(()=>{L.classList.add('out');start();setTimeout(()=>L.remove(),900)},380)}},64);
}

/* work: pinned horizontal scroll on desktop (home) */
const hs=$('.hs'),ht=$('#track'),hsn=$('#hsn'),hbar=$('.hs-bar');
const cards=ht?$$('.card',ht):[];let hmax=0,hOn=false;
const hsLayout=()=>{if(!hs)return;const on=!rm&&innerWidth>820&&innerHeight>=620;hs.classList.toggle('on',on);hOn=on;
  if(on){hmax=Math.max(0,ht.scrollWidth-innerWidth);hs.style.height=(hmax+innerHeight)+'px'}else{hs.style.height='';ht.style.transform=''}};

/* scroll */
const stepsEl=$('#steps'),stepEls=$$('.step'),rail=$('#rail'),railPct=$('#railpct'),fig=$('#figure');
let tick=0;
const update=()=>{tick=0;
  const sy=scrollY,m=root.scrollHeight-innerHeight,pr=m>0?clamp(sy/m):0;
  rail.style.setProperty('--p',(pr*(innerHeight-8))+'px');railPct.textContent=String(Math.round(pr*100)).padStart(3,'0');
  if(!rm){
    if(tk)tk.style.transform=`translate3d(${-((sy*.45)%set.scrollWidth)}px,0,0)`;
    if(fig)fig.style.transform=`translate3d(0,${Math.min(sy,900)*-.05}px,0)`;
  }
  if(hOn){const r=hs.getBoundingClientRect(),hp=hmax?clamp(-r.top/hmax):0;
    ht.style.transform=`translate3d(${-hp*hmax}px,0,0)`;hbar.style.setProperty('--hp',(hp*100)+'%');
    const n=Math.round(hp*(cards.length-1))+1;hsn.textContent=String(n).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')}
  if(stepsEl){const sr=stepsEl.getBoundingClientRect(),sp=clamp((innerHeight*.8-sr.top)/(sr.height+innerHeight*.1));
    stepsEl.style.setProperty('--p',sp);stepEls.forEach((s,i)=>s.classList.toggle('act',sp>=i/stepEls.length+.02))}
};
const onScroll=()=>{if(!tick)tick=requestAnimationFrame(update)};
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{hsLayout();buildTick();fit();onScroll()});
addEventListener('pointermove',e=>{root.style.setProperty('--x',e.clientX+'px');root.style.setProperty('--y',e.clientY+'px');
  if(rm||!fig)return;const x=e.clientX/innerWidth-.5;$$('.sq').forEach((s,i)=>s.style.transform=`translate(${x*(i+1)*16}px,${(e.clientY/innerHeight-.5)*(i+1)*16}px)`)});

/* work page: tabs, search, live toggle, sort */
const wg=$('#wgrid');
if(wg){
  const st={k:'All',q:'',live:false,sort:'cur'};
  const kinds=['All',...new Set(P.map(p=>p.kind))];
  $('#ktabs').innerHTML=kinds.map((k,i)=>`<button role="tab" type="button" aria-selected="${i===0}" data-k="${esc(k)}">${esc(k)} ${k==='All'?P.length:P.filter(p=>p.kind===k).length}</button>`).join('');
  const run=()=>{let l=P.filter(p=>(st.k==='All'||p.kind===st.k)&&(!st.live||p.live)&&(!st.q||(p.title+' '+p.line+' '+(p.tags||[]).join(' ')+' '+p.kind+' '+p.status).toLowerCase().includes(st.q)));
    if(st.sort==='az')l=[...l].sort((a,b)=>a.title.localeCompare(b.title));
    wg.innerHTML=l.map((p,i)=>card(p,i,l.length)).join('');$('#none').hidden=l.length>0;
    $('#shown').textContent=`Showing ${l.length} of ${P.length}`;};
  $('#ktabs').addEventListener('ki-change',e=>{st.k=e.detail.tab.dataset.k;run()});
  $('#stabs').addEventListener('ki-change',e=>{st.sort=e.detail.tab.dataset.s;run()});
  $('#q').addEventListener('input',e=>{st.q=e.target.value.trim().toLowerCase();run()});
  $('#livet').addEventListener('change',e=>{st.live=e.target.checked;run()});
  $('#reset').addEventListener('click',()=>{st.k='All';st.q='';st.live=false;st.sort='cur';$('#q').value='';$('#livet').checked=false;
    const kt=$('#ktabs');kt.querySelector('[data-k="All"]').click();$('#stabs').querySelector('[data-s="cur"]').click();run()});
  const pk=new URLSearchParams(location.search).get('kind');if(pk&&kinds.includes(pk)){st.k=pk;$('#ktabs').querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===pk))}
  run();
}

/* project page, built from the data */
const pj=$('#proj');
if(pj){
  const slug=new URLSearchParams(location.search).get('p'),i=P.findIndex(p=>p.slug===slug),p=P[i];
  if(!p){pj.innerHTML='<section class="pg"><div class="wrap"><p class="label"><a href="work.html">work</a> / not found</p><h1 class="d">Project not found</h1><p class="lead">That project does not exist. <a href="work.html" style="color:var(--blue)">See all work</a>.</p></div></section>'}
  else{
    document.title=p.title+' | Clanker';
    const next=P[(i+1)%P.length],prev=P[(i-1+P.length)%P.length];
    const rel=[...P.filter(x=>x.kind===p.kind&&x!==p),...P.filter(x=>x.kind!==p.kind)].slice(0,3);
    const topic=encodeURIComponent(TOPIC[p.kind]||'Something else');
    const media=(p.media||[]).map((m,j)=>{const r=String(m.ratio||'wide').replace(':','-'),
      el=m.type==='video'?`<video src="${esc(m.src)}" ${m.poster?`poster="${esc(m.poster)}"`:''} muted loop playsinline controls preload="metadata"></video>`:`<img src="${esc(m.src)}" alt="${esc(p.title+', '+(m.caption||'screen'))}" loading="lazy" data-full="${esc(m.src)}">`;
      return `<figure class="r-${r}"><div class="m-in">${el}</div>${m.caption?`<figcaption class="label">${esc(m.caption)}</figcaption>`:''}</figure>`}).join('');
    const metaLast=p.live?`<dt>Live</dt><dd><a href="${esc(p.live)}" target="_blank" rel="noopener">${esc(p.live.replace(/^https?:\/\//,'').replace(/\/$/,''))} &nearr;</a></dd>`:`<dt>Stack</dt><dd>${esc((p.tags||[]).join(', '))}</dd>`;
    pj.innerHTML=`<section class="pg"><div class="wrap">
      <p class="label"><a href="index.html">home</a> / <a href="work.html">work</a> / ${esc(p.kind.toLowerCase())}</p>
      <h1 class="d">${esc(p.title)}</h1><p class="line">${esc(p.line)}</p>
      <dl class="pmeta"><div><dt>Type</dt><dd>${esc(p.kind)} ${stat(p.status)}</dd></div><div><dt>Year</dt><dd>${esc(p.year)}</dd></div><div><dt>Role</dt><dd>${esc(p.role||'')}</dd></div><div>${metaLast}</div></dl>
      <div class="pcover">${tile(p)}</div>
      <div class="pact">${p.live?`<a class="ki-btn" href="${esc(p.live)}" target="_blank" rel="noopener">Open live site &nearr;</a>`:''}${(p.links||[]).map(l=>`<a class="ki-btn ki-btn--secondary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} &nearr;</a>`).join('')}
        ${likeBtn(p)}<button class="ki-btn ki-btn--secondary ki-btn--sm" type="button" id="share" data-ki-fx="pop">Copy link</button></div>
    </div></section>
    <section><div class="wrap"><div class="pabout"><span class="label">About the project</span><div>${(p.about||[]).map(t=>`<p>${esc(t)}</p>`).join('')}<div class="chips">${(p.tags||[]).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div></div></div></div></section>
    ${media?`<section style="padding-top:0"><div class="wrap"><div class="sh"><span class="label">Visuals</span><h2 class="d">${p.media.some(m=>m.type==='video')?'Made for '+esc(p.title):'Screens'}</h2></div><div class="gal">${media}</div></div></section>`:''}
    <section style="padding-top:0"><div class="wrap"><div class="ctab-in"><div><span class="label">Want something like this?</span><h2 class="d">Start your own</h2></div><a class="ki-btn ki-btn--lg" href="contact.html?topic=${topic}&ref=${encodeURIComponent(p.slug)}">Discuss a project <span aria-hidden="true">&rarr;</span></a></div></div></section>
    <section style="padding-top:0"><div class="wrap"><div class="pnav"><a href="project.html?p=${encodeURIComponent(prev.slug)}"><span class="label">&larr; Previous</span><span class="d">${esc(prev.title)}</span></a><a href="project.html?p=${encodeURIComponent(next.slug)}"><span class="label">Next &rarr;</span><span class="d">${esc(next.title)}</span></a></div></div></section>
    <section><div class="wrap"><div class="sh"><span class="label">More work</span><h2 class="d">Related</h2></div><div class="related">${rel.map((x,j)=>card(x,P.indexOf(x),P.length)).join('')}</div></div></section>`;
    const lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.innerHTML='<button class="ki-btn ki-btn--secondary" type="button" data-ki-fx="none">Close</button><img alt="">';document.body.appendChild(lb);
    pj.addEventListener('click',e=>{const im=e.target.closest('.gal img');if(im){lb.querySelector('img').src=im.dataset.full;lb.hidden=false}});
    lb.addEventListener('click',()=>{lb.hidden=true});addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
    $('#share').onclick=async e=>{let ok=false;try{await navigator.clipboard.writeText(location.href);ok=true}catch(err){}
      K&&K.toast(ok?'Link copied':'Copy was blocked. Copy the address bar instead.',{from:e.currentTarget,type:ok?'':'danger'})};
  }
}

/* about page: skills tabs, AI card, side projects */
const skt=$('#sktabs');
if(skt){
  const T={core:3,strong:2,growing:1},L={core:'Core',strong:'Strong',growing:'Growing'};
  skt.innerHTML=SK.map((g,i)=>`<button role="tab" type="button" aria-selected="${i===0}" data-i="${i}">${esc(g.group)}</button>`).join('');
  const show=i=>{const g=SK[i];$('#skname').textContent=g.group;$('#sknote').textContent=g.note;
    $('#sklist').innerHTML=g.items.map(x=>`<li><span>${esc(x.n)}</span><span class="dots" title="${L[x.tier]}">${[1,2,3].map(n=>`<i class="${n<=T[x.tier]?'on':''}"></i>`).join('')}<em>${L[x.tier]}</em></span></li>`).join('')};
  skt.addEventListener('ki-change',e=>show(+e.detail.tab.dataset.i));show(0);
  const A=window.AI;if(A&&$('#ai')){$('#ai').innerHTML=`<div><span class="label">${esc(A.title)}</span><h3 class="d">Prompting is a skill we ship with</h3><p>${esc(A.text)}</p></div><div class="proof"><span class="label">Proof in the work</span>${A.proof.map(s=>{const p=bySlug(s);return p?`<a href="project.html?p=${esc(s)}">${esc(p.title)}<span>${esc(p.kind)} / ${esc(p.status)}</span></a>`:''}).join('')}</div>`}
  const sd=$('#side');if(sd)sd.innerHTML=SD.map((s,i)=>sideCard(s,i,SD.length)).join('');
}

if(K&&K.init)K.init();
/* likes: Kiai toggles the heart, we remember it and offer the shortlist */
document.addEventListener('click',e=>{const b=e.target.closest('.ki-like[data-slug]');if(!b)return;
  const s=b.dataset.slug,on=b.getAttribute('aria-pressed')==='true';
  liked=liked.filter(x=>x!==s);if(on)liked.push(s);saveLiked();
  $$('.ki-like[data-slug="'+s+'"]').forEach(x=>{if(x!==b)x.setAttribute('aria-pressed',on)});
  if(K)K.toast(on?'Added to your shortlist':'Removed from your shortlist',{from:b})});

/* contact page */
const f=$('#cf');
if(f){
  const msg=$('#msg'),EMAIL='mbamaluvictor1@gmail.com';
  try{const tp=new URLSearchParams(location.search).get('topic'),s=$('#f-topic');if(tp&&[...s.options].some(o=>o.text===tp))s.value=tp}catch(e){}
  const sl=$('#shortlist'),ref=new URLSearchParams(location.search).get('ref');
  if(sl&&liked.length){$('#short').hidden=false;sl.innerHTML=liked.map(s=>bySlug(s)).filter(Boolean).map(p=>`<label class="ki-check"><input type="checkbox" value="${esc(p.slug)}" checked><span class="ki-check__box">${TICK}</span>${esc(p.title)}</label>`).join('')}
  const compose=()=>{const d=new FormData(f);const n=(d.get('name')||'').trim(),em=(d.get('email')||'').trim(),b=(d.get('message')||'').trim();
    const picks=sl?[...sl.querySelectorAll('input:checked')].map(i=>(bySlug(i.value)||{}).title).filter(Boolean):[];
    const rp=ref&&bySlug(ref);const extra=(rp?`\n\nI am writing after seeing: ${rp.title}`:'')+(picks.length?`\nProjects I liked: ${picks.join(', ')}`:'');
    return{n,em,b,sub:`${d.get('topic')} enquiry from ${n||'a visitor'}`,body:`${b}${extra}\n\nFrom: ${n} (${em})`}};
  const valid=c=>c.n&&/^\S+@\S+\.\S+$/.test(c.em)&&c.b.length>=10;
  const say=(cls,t)=>{msg.className=cls;msg.textContent=t};
  const copy=async txt=>{try{await navigator.clipboard.writeText(txt);return true}catch(e){return false}};
  f.addEventListener('submit',e=>{e.preventDefault();if($('#f-co').value)return;const c=compose();
    if(!valid(c)){say('err','Add your name, a valid email and a message of at least 10 characters.');return}
    say('ok',`Opening your email app. If nothing opens, email ${EMAIL} or use Copy message.`);
    try{location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(c.sub)}&body=${encodeURIComponent(c.body)}`}catch(err){}});
  $('#copymsg').onclick=async()=>{const c=compose();if(!valid(c)){say('err','Fill in your name, email and message first.');return}
    const ok=await copy(`To: ${EMAIL}\nSubject: ${c.sub}\n\n${c.body}`);say(ok?'ok':'err',ok?'Message copied. Paste it into an email to '+EMAIL+'.':'Copy was blocked. Select the text and copy it by hand.')};
  $('#copymail').onclick=async e=>{const b=e.currentTarget,ok=await copy(EMAIL);b.textContent=ok?'Copied':'Select it';setTimeout(()=>b.textContent='Copy',1600)};
}

$('#yr').textContent=new Date().getFullYear();

hsLayout();buildTick();fit();update();reveals();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{hsLayout();buildTick();fit();update()});
addEventListener('load',()=>{hsLayout();buildTick();fit();update()});
})();
