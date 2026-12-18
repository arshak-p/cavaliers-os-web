(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const hasG=!!window.gsap,fine=matchMedia('(pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ARR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const PIN='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5B6B5D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>';
const BM='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5224" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>';
const TICK='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#55834C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* toast + modal */
const toastEl=$('#toast');let tt;function toast(m){toastEl.innerHTML=TICK.replace('#55834C','#EDAC26')+m;toastEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),2800);}
const modal=$('#modal');function openModal(html){$('.mbody',modal).innerHTML=html;modal.classList.add('on');document.body.style.overflow='hidden';$$('select',modal).forEach(s=>window.enhanceSelect&&enhanceSelect(s));wireForms(modal);lenis&&lenis.stop();}
function closeModal(){modal.classList.remove('on');document.body.style.overflow='';lenis&&lenis.start();}
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.x'))closeModal();});addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeMega();document.body.classList.remove('mopen');}});
window.CAV={toast,openModal,closeModal};

/* smooth scroll */
let lenis=null;
if(window.Lenis&&!reduce){try{lenis=new Lenis({lerp:.1,smoothWheel:true});if(hasG&&window.ScrollTrigger){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0);}}catch(e){lenis=null}}
$$('a[href^="#"]').forEach(l=>l.addEventListener('click',e=>{const t=$(l.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-90}):t.scrollIntoView({behavior:'smooth'});}));

/* nav: hide on scroll, mega menus, drawer */
const nav=$('#nav'),prog=$('#progress'),totop=$('#totop');let last=0;
function onScroll(){const y=scrollY;nav.classList.toggle('hide',y>last&&y>200&&!$('.mega.on'));last=y;const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?y/h:0})`;totop.classList.toggle('on',y>900);}
addEventListener('scroll',onScroll,{passive:true});totop.onclick=()=>lenis?lenis.scrollTo(0,{duration:1.6}):scrollTo({top:0,behavior:'smooth'});
let mt;function closeMega(){$$('.mega.on').forEach(m=>m.classList.remove('on'));$$('#nav [data-open]').forEach(b=>b.classList.remove('on'));}
function openMega(k){clearTimeout(mt);closeMega();const m=$(`.mega[data-m="${k}"]`);if(m){m.classList.add('on');$(`#nav [data-open="${k}"]`).classList.add('on');}}
$$('#nav [data-open]').forEach(b=>{b.addEventListener('mouseenter',()=>fine&&openMega(b.dataset.open));b.addEventListener('click',()=>b.classList.contains('on')?closeMega():openMega(b.dataset.open));b.addEventListener('mouseleave',()=>{mt=setTimeout(closeMega,220)});});
$$('.mega').forEach(m=>{m.addEventListener('mouseenter',()=>clearTimeout(mt));m.addEventListener('mouseleave',()=>{mt=setTimeout(closeMega,220)});});
$$('#nav .menu>a').forEach(a=>a.addEventListener('mouseenter',closeMega));
document.addEventListener('click',e=>{if(!e.target.closest('#nav,.mega'))closeMega();});
$('#burger').onclick=()=>{document.body.classList.toggle('mopen');};
/* mark current page */
const here=document.body.dataset.page;$$(`a[href="${here}.html"]`).forEach(a=>{if(a.closest('.mega,#drawer'))a.style.color='#0B5224',a.style.fontWeight='600';});

/* page transitions */
const veil=$('#veil');
document.addEventListener('click',e=>{const l=e.target.closest('a[href]');if(!l||e.defaultPrevented||e.metaKey||e.ctrlKey||l.target==='_blank')return;const h=l.getAttribute('href');if(!h||h.startsWith('#')||h.startsWith('http')||h.startsWith('mailto')||h.startsWith('tel'))return;
 e.preventDefault();veil.classList.remove('in');void veil.offsetWidth;veil.classList.add('out');setTimeout(()=>location.href=h,520);});
addEventListener('pageshow',e=>{if(e.persisted){veil.classList.remove('out');}});

/* cursor */
const cur=$('#cur');if(fine&&!reduce){let mx=-100,my=-100,cx=-100,cy=-100;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});(function l(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(l)})();
 document.addEventListener('mouseover',e=>{cur.classList.toggle('big',!!e.target.closest('a,button,.card,.job,.tcard,select,input,textarea,label'));});}

/* magnetic buttons + tilt/spotlight cards */
function wireFx(root=document){
 if(fine&&!reduce){$$('.mag',root).forEach(b=>{if(b.dataset.w)return;b.dataset.w=1;b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`;});b.addEventListener('mouseleave',()=>b.style.transform='');});
 $$('.card,.tcard,.job',root).forEach(c=>{if(c.dataset.w)return;c.dataset.w=1;c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
  if(false)c.style.transform=`perspective(900px) rotateX(${(y/r.height-.5)*-5}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-6px)`;});c.addEventListener('mouseleave',()=>c.style.transform='');});}}
wireFx();

/* tabs */
$$('[data-tabs]').forEach(w=>{const bs=$$('.tabs button',w).filter(b=>b.closest('[data-tabs]')===w),ps=$$('.tpanel',w).filter(p=>p.closest('[data-tabs]')===w);let i=0,timer;
 function go(n){i=n;bs.forEach(b=>b.classList.toggle('on',+b.dataset.t===n));ps.forEach(p=>p.classList.toggle('on',+p.dataset.t===n));hasG&&window.ScrollTrigger&&ScrollTrigger.refresh();}
 bs.forEach(b=>b.addEventListener('click',()=>{go(+b.dataset.t);clearInterval(timer);}));
 if(w.hasAttribute('data-auto'))timer=setInterval(()=>go((i+1)%bs.length),6500);});
/* accordion */
$$('.acc-q').forEach(q=>q.addEventListener('click',()=>{const it=q.parentElement,open=it.classList.contains('open');$$('.acc-i',it.parentElement).forEach(x=>x.classList.remove('open'));if(!open)it.classList.add('open');setTimeout(()=>hasG&&window.ScrollTrigger&&ScrollTrigger.refresh(),550);}));
/* pricing */
$$('[data-bill]').forEach(b=>{const sec=b.closest('section');$('.sw',b).onclick=()=>{b.classList.toggle('yr');const yr=b.classList.contains('yr');$$('[data-m]',sec).forEach(p=>{p.textContent=yr?p.dataset.y:p.dataset.m;if(hasG)gsap.fromTo(p,{y:12,opacity:0},{y:0,opacity:1,duration:.45});});$$('.per',sec).forEach(p=>p.textContent=yr?'/month, billed yearly':'/month');};});
/* pipeline */
$$('[data-pipe]').forEach(p=>{const s=$$('.pst',p);let i=0;setInterval(()=>{s.forEach((x,j)=>x.classList.toggle('on',j<=i));i=(i+1)%s.length;},900);});


/* custom dropdowns (replace native selects) */
window.enhanceSelect=enhanceSelect;function enhanceSelect(sel){if(sel.dataset.dd)return;sel.dataset.dd=1;const w=document.createElement('div');w.className='dd'+(sel.closest('.filters')?' dd-f':'');sel.parentNode.insertBefore(w,sel);w.appendChild(sel);sel.tabIndex=-1;
 const b=document.createElement('button');b.type='button';b.className='dd-b';b.setAttribute('aria-haspopup','listbox');b.innerHTML='<span class="dd-v"></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';w.appendChild(b);
 const m=document.createElement('ul');m.className='dd-m';m.setAttribute('role','listbox');w.appendChild(m);let act=-1;
 const opts=()=>[...sel.options];
 function label(){const o=sel.options[sel.selectedIndex];const ph=!sel.value;b.querySelector('.dd-v').textContent=o?o.textContent:'';b.classList.toggle('ph',ph);}
 function build(){m.innerHTML=opts().map((o,i)=>`<li role="option" data-i="${i}" class="${i===sel.selectedIndex?'sel':''}${!o.value?' none':''}"><span>${o.textContent}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></li>`).join('');}
 function open(){document.querySelectorAll('.dd.on').forEach(x=>x!==w&&x.classList.remove('on'));build();w.classList.add('on');act=sel.selectedIndex;hl();const r=w.getBoundingClientRect();w.classList.toggle('up',innerHeight-r.bottom<260&&r.top>260);}
 function close(){w.classList.remove('on');}
 function hl(){[...m.children].forEach((li,i)=>li.classList.toggle('act',i===act));const a=m.children[act];a&&a.scrollIntoView({block:'nearest'});}
 function pick(i){sel.selectedIndex=i;label();close();sel.dispatchEvent(new Event('change',{bubbles:true}));sel.dispatchEvent(new Event('input',{bubbles:true}));b.focus();}
 b.addEventListener('click',()=>w.classList.contains('on')?close():open());
 m.addEventListener('mousedown',e=>e.preventDefault());m.addEventListener('click',e=>{const li=e.target.closest('li');li&&pick(+li.dataset.i);});
 m.addEventListener('mousemove',e=>{const li=e.target.closest('li');if(li&&+li.dataset.i!==act){act=+li.dataset.i;hl();}});
 b.addEventListener('keydown',e=>{const n=sel.options.length;if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();if(!w.classList.contains('on')){open();return;}act=(act+(e.key==='ArrowDown'?1:-1)+n)%n;hl();}else if((e.key==='Enter'||e.key===' ')&&w.classList.contains('on')){e.preventDefault();pick(Math.max(act,0));}else if(e.key==='Escape'){close();}else if(e.key==='Tab')close();});
 document.addEventListener('click',e=>{if(!w.contains(e.target))close();});sel.addEventListener('change',label);new MutationObserver(label).observe(sel,{childList:true,subtree:true});label();}
$$('select').forEach(enhanceSelect);

/* forms */
function wireForms(root=document){
 $$('[data-form]',root).forEach(f=>{if(f.dataset.w)return;f.dataset.w=1;
  $$('.seg',f).forEach(sg=>$$('button',sg).forEach(b=>b.addEventListener('click',e=>{e.preventDefault();$$('button',sg).forEach(x=>x.classList.toggle('on',x===b));const t=$('input[name=_type]',f);if(t)t.value=b.textContent;})));
  f.addEventListener('input',e=>{const fl=e.target.closest('.fld');fl&&fl.classList.remove('err');});
  f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
   $$('.fld',f).forEach(fl=>{const i=$('input,select,textarea',fl);if(!i)return;let bad=i.required&&!i.value.trim();
    if(!bad&&i.type==='email'&&i.value)bad=!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value);
    if(!bad&&i.type==='url'&&i.value)bad=!/^https?:\/\/\S+\.\S+/.test(i.value);
    if(!bad&&i.type==='password'&&i.value)bad=i.value.length<8;
    const em=$('.em',fl);if(em)em.textContent=i.type==='email'&&i.value?'Please enter a valid email address.':i.type==='url'&&i.value?'Please enter a full link starting with https://':i.type==='password'&&i.value?'Use at least 8 characters.':'Please complete this field.';
    fl.classList.toggle('err',bad);if(bad)ok=false;});
   const cb=$('.check input',f);if(cb&&!cb.checked){ok=false;cb.parentElement.style.color='#C0462E';}else if(cb)cb.parentElement.style.color='';
   if(!ok){const first=$('.fld.err',f);first&&first.scrollIntoView({behavior:'smooth',block:'center'});if(hasG)gsap.fromTo(f,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return;}
   const b=$('button[type=submit]',f);b.style.opacity=.7;b.firstChild.textContent='Sending…';
   const data=Object.fromEntries(new FormData(f));const all=store.get('cav_submissions',[]);all.push({page:here,at:new Date().toISOString(),data});store.set('cav_submissions',all);
   setTimeout(()=>{f.classList.add('sent');if(f.dataset.redirect){setTimeout(()=>location.href=f.dataset.redirect,1400);}hasG&&window.ScrollTrigger&&ScrollTrigger.refresh();},700);});});
 $$('[data-news]',root).forEach(f=>{if(f.dataset.w)return;f.dataset.w=1;f.addEventListener('submit',e=>{e.preventDefault();const i=$('input',f);if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)){i.style.color='#ffb4a3';i.focus();return;}i.value='';i.style.color='';toast('Subscribed. Watch your inbox.');});});}
wireForms();

/* directories */
const COL=['#0B5224','#55834C','#C98F14','#2F6B3A','#7A8F3B','#1E3D27'];const col=s=>COL[[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%COL.length];
const ini=s=>s.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const saved=new Set(store.get('cav_saved',[]));
const R={
 jobs:j=>`<article class="job" data-id="${j.id}"><div class="lg" style="background:${col(j.co)}">${ini(j.co)}</div><div><h3>${j.t}</h3><div class="meta"><span><b style="color:#0B5224;font-weight:600">${j.co}</b></span><span style="display:flex;gap:4px;align-items:center">${PIN}${j.loc}</span><span>${j.type}</span><span>${j.posted}</span></div><div class="tags">${j.tags.map(t=>`<span>${t}</span>`).join('')}</div></div><div class="side"><span class="match">${j.match}% match</span><b>${j.pay}</b><div style="display:flex;gap:8px"><button class="save${saved.has(j.id)?' on':''}" data-save="${j.id}" aria-label="Save job">${BM}</button><button class="btn g sm" data-view="${j.id}">View<i>${ARR}</i></button></div></div></article>`,
 talent:p=>`<article class="tcard" data-id="${p.id}"><div class="top"><div class="av" style="background:${col(p.n)}">${ini(p.n)}</div><div><h3>${p.n}</h3><div class="r">${p.r}</div><span class="vbadge">${TICK} Verified · ${p.loc}</span></div></div><div class="tags">${p.skills.map(t=>`<span>${t}</span>`).join('')}</div><p style="font-size:14px;line-height:1.55;color:#5B6B5D">${p.bio}</p><div class="ft" style="margin-top:16px"><span><b>${p.rate}</b> · ${p.avail}</span><span>${p.type||'Remote'}</span></div><div class="ft-acts"><a class="ft-b1" href="freelancer.html?id=${p.id}">View profile</a><button type="button" class="ft-b2" data-tmatch="${p.id}">Match to a job</button></div></article>`,
 projects:p=>`<article class="tcard" data-id="${p.id}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="match">${p.spec}</span><span style="font-size:13px;color:#5B6B5D">${p.level}</span></div><h3 style="margin-top:16px;font-size:20px;line-height:1.25">${p.t}</h3><p style="margin-top:8px;font-size:14.5px;line-height:1.55;color:#5B6B5D">${p.d}</p><div class="tags">${p.stack.map(t=>`<span>${t}</span>`).join('')}</div><div class="ft"><span>${p.hrs} hrs · ${p.ind}</span><button class="link" data-view="${p.id}">Preview ${ARR}</button></div></article>`,
 companies:c=>`<article class="tcard" data-id="${c.id}"><div class="top"><div class="av" style="background:${col(c.n)};border-radius:16px">${ini(c.n)}</div><div><h3>${c.n}</h3><div class="r">${c.ind} · ${c.size}</div><span class="vbadge">${TICK} Vetted employer</span></div></div><p style="margin-top:16px;font-size:14.5px;line-height:1.55;color:#5B6B5D">${c.d}</p><div class="ft" style="margin-top:16px"><span style="display:flex;gap:4px;align-items:center">${PIN}${c.hq}</span><b>${c.open} open roles</b></div></article>`,
 internships:p=>`<article class="tcard" data-id="${p.id}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="match">${p.cat}</span><span style="font-size:13px;color:#5B6B5D">${p.dur}</span></div><h3 style="margin-top:16px;font-size:20px">${p.t}</h3><div class="r" style="font-size:14px;color:#5B6B5D;margin-top:4px">${p.org}</div><p style="margin-top:10px;font-size:14.5px;line-height:1.55;color:#5B6B5D">${p.d}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="ft"><span>${p.fee}</span><button class="link" data-view="${p.id}">Details & apply ${ARR}</button></div></article>`,
};
const DETAIL={
 jobs:j=>`<span class="match">${j.match}% match</span><h2 class="h3" style="margin-top:14px">${j.t}</h2><p class="muted" style="margin-top:6px">${j.co} · ${j.loc} · ${j.type} · ${j.pay}</p><h4 style="margin:24px 0 8px;color:#0B5224">About the role</h4><p class="muted" style="line-height:1.65">${j.desc}</p><h4 style="margin:22px 0 8px;color:#0B5224">Why you match</h4><ul style="list-style:none;padding:0;margin:0">${j.why.map(w=>`<li style="display:flex;gap:10px;padding:6px 0;color:#2E3B30">${TICK}${w}</li>`).join('')}</ul><div class="btns"><button class="btn g" data-apply="${j.id}">Apply with my profile<i>${ARR.replace('currentColor','#0B5224')}</i></button><button class="btn o" data-save="${j.id}">${saved.has(j.id)?'Saved':'Save job'}<i>${ARR.replace('currentColor','#fff')}</i></button></div>`,
 talent:p=>`<div style="display:flex;gap:16px;align-items:center"><div class="av" style="width:72px;height:72px;border-radius:36px;background:${col(p.n)};display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;font-weight:600">${ini(p.n)}</div><div><h2 class="h3">${p.n}</h2><p class="muted">${p.r} · ${p.loc}</p></div></div><p class="muted" style="margin-top:20px;line-height:1.65">${p.bio}</p><div class="tags" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:16px">${p.skills.map(t=>`<span class="chip">${t}</span>`).join('')}</div><p style="margin-top:20px;color:#0B5224"><b>${p.rate}</b> · ${p.avail} · ${p.exp} years’ experience</p><div class="btns"><button class="btn g" data-hire="${p.id}">Request an introduction<i>${ARR.replace('currentColor','#0B5224')}</i></button></div>`,
 projects:p=>`<span class="match">${p.spec}</span><h2 class="h3" style="margin-top:14px">${p.t}</h2><p class="muted" style="margin-top:10px;line-height:1.65">${p.d}</p><h4 style="margin:22px 0 8px;color:#0B5224">What you’ll build</h4><ul style="list-style:none;padding:0;margin:0">${['Business problem statement and requirements','Architecture and modular, production-style codebase','Git workflow, Docker and CI/CD pipeline','Cloud deployment and monitoring','Documentation and portfolio-ready case study'].map(w=>`<li style="display:flex;gap:10px;padding:6px 0;color:#2E3B30">${TICK}${w}</li>`).join('')}</ul><p style="margin-top:16px;color:#5B6B5D">${p.level} · ${p.hrs} hours · Stack: ${p.stack.join(', ')}</p><div class="btns"><a class="btn g" href="#pricing" data-close>Unlock this project<i>${ARR.replace('currentColor','#0B5224')}</i></a></div>`,
 internships:p=>`<span class="match">${p.cat}</span><h2 class="h3" style="margin-top:14px">${p.t}</h2><p class="muted" style="margin-top:6px">${p.org} · ${p.dur} · ${p.fee}</p><p class="muted" style="margin-top:16px;line-height:1.65">${p.d}</p><p class="muted" style="margin-top:12px;line-height:1.65"><b style="color:#0B5224">Eligibility:</b> ${p.elig}</p><div class="note">Completing an internship is not the same as being offered a job. Placement depends on partner capacity and your performance.</div><div class="btns"><a class="btn g" href="#apply" data-close>Apply for this internship<i>${ARR.replace('currentColor','#0B5224')}</i></a></div>`,
 companies:c=>`<h2 class="h3">${c.n}</h2><p class="muted" style="margin-top:6px">${c.ind} · ${c.size} · ${c.hq}</p><p class="muted" style="margin-top:16px;line-height:1.65">${c.d}</p><div class="btns"><a class="btn g" href="jobs.html">See ${c.open} open roles<i>${ARR.replace('currentColor','#0B5224')}</i></a></div>`,
};
$$('[data-dir]').forEach(w=>{const kind=w.dataset.dir,data=JSON.parse($('[data-json]',w).textContent),list=$('[data-list]',w),cnt=$('[data-n]',w),empty=$('[data-empty]',w),q=$('[data-q]',w);const pk=$('.pills',w).dataset.pk;let pill='';
 const qs=new URLSearchParams(location.search);if(qs.get('q'))q.value=qs.get('q');
 function draw(){const s=q.value.toLowerCase().trim();const sels=$$('select[data-f]',w).map(x=>[x.dataset.f,x.value]);
  const r=data.filter(it=>{if(pill&&it[pk]!==pill)return false;for(const [k,v] of sels){if(v&&it[k]!==v)return false;}if(!s)return true;const hay=Object.entries(it).filter(([k])=>k!=='id').map(([,v])=>Array.isArray(v)?v.join(' '):String(v)).join(' ').toLowerCase();return new RegExp('\\b'+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(hay);});
  list.innerHTML=r.map((it,i)=>R[kind](it).replace('<article ',`<article style="animation-delay:${Math.min(i,8)*.04}s" `)).join('');cnt.textContent=r.length;empty.style.display=r.length?'none':'block';wireFx(list);hasG&&window.ScrollTrigger&&ScrollTrigger.refresh();}
 q.addEventListener('input',draw);$$('select[data-f]',w).forEach(x=>x.addEventListener('change',draw));
 $$('.pill',w).forEach(p=>p.addEventListener('click',()=>{pill=p.dataset.p;$$('.pill',w).forEach(x=>x.classList.toggle('on',x===p));draw();}));
 w.addEventListener('click',e=>{const sv=e.target.closest('[data-save]');if(sv){toggleSave(sv.dataset.save,sv);return;}const v=e.target.closest('[data-view]');if(v){const it=data.find(x=>x.id===v.dataset.view);openModal(DETAIL[kind](it));}});
 draw();});
function toggleSave(id,el){saved.has(id)?saved.delete(id):saved.add(id);store.set('cav_saved',[...saved]);$$(`[data-save="${id}"]`).forEach(b=>{b.classList.toggle('on',saved.has(id));if(b.classList.contains('btn'))b.firstChild.textContent=saved.has(id)?'Saved':'Save job';});toast(saved.has(id)?'Saved to your shortlist':'Removed from saved');}
modal.addEventListener('click',e=>{const sv=e.target.closest('[data-save]');if(sv){toggleSave(sv.dataset.save,sv);}
 const ap=e.target.closest('[data-apply]');if(ap){ap.outerHTML='<p style="padding:14px 18px;border-radius:14px;background:#F8F5E9;color:#0B5224;font-weight:600">Application started. Create a free profile to finish applying.</p><a class="btn g" href="get-started.html">Create my profile<i>'+ARR.replace('currentColor','#0B5224')+'</i></a>';}
 const hi=e.target.closest('[data-hire]');if(hi){closeModal();toast('Introduction requested. We’ll confirm availability within 24 hours.');}
 if(e.target.closest('[data-close]'))closeModal();});

/* split headings into words */
function split(el){const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return;}const s=document.createElement('span');s.className='w';s.innerHTML='<i>'+w+'</i>';f.appendChild(s);});c.replaceWith(f);}else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};walk(el);el.querySelectorAll('.w').forEach(w=>{const t=w.textContent;if(!/^[.,!?;:…]+$/.test(t))return;const p=w.previousSibling;if(!p||p.nodeType!==1||p.classList.contains('w'))return;const ws=p.querySelectorAll('.w');const last=ws[ws.length-1];if(!last)return;const s=document.createElement('span');s.textContent=t;s.style.color=getComputedStyle(w).color;last.querySelector('i').appendChild(s);w.remove();});}

/* animations */
if(hasG&&window.ScrollTrigger&&!reduce){gsap.registerPlugin(ScrollTrigger);
 $$('.split-h').forEach(h=>{split(h);const inHero=h.closest('.hero');gsap.from($$('.w>i',h),{yPercent:110,rotate:4,duration:1.1,ease:'expo.out',stagger:.035,delay:inHero?.35:0,scrollTrigger:inHero?null:{trigger:h,start:'top 88%'}});});
 $$('.hero .lead,.hero .btns,.hero .chips,.hero .crumb').forEach((el,i)=>gsap.from(el,{y:30,opacity:0,duration:1,ease:'expo.out',delay:.55+i*.08}));
 $$('.hero .hv').forEach(v=>{gsap.from(v,{clipPath:'inset(12% 12% 12% 12% round 40px)',opacity:0,duration:1.4,ease:'expo.out',delay:.4});gsap.from($$('.fl,.ui .row',v),{y:40,opacity:0,stagger:.12,duration:1,ease:'expo.out',delay:.9});$$('.fl',v).forEach((f,i)=>gsap.to(f,{y:i%2?14:-14,duration:3+i,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.8}));});
 $$('.hero-strip .ph').forEach((p,i)=>gsap.from(p,{y:80,opacity:0,clipPath:'inset(30% 0 0 0 round 28px)',duration:1.3,ease:'expo.out',delay:.6+i*.12}));
 $$('.stag').forEach(g=>gsap.from([...g.children],{y:50,opacity:0,duration:1,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:g,start:'top 85%'}}));
 $$('.rv').forEach(el=>{if(el.closest('.stag')||el.closest('.hero'))return;gsap.from(el,{y:44,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}});});
 $$('.par img').forEach(im=>gsap.fromTo(im,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
 $$('.sec .ph:not(.par)').forEach(p=>{if(p.closest('.card,.who,.mega'))return;gsap.from(p,{clipPath:'inset(18% 0 0 0 round 28px)',duration:1.3,ease:'expo.out',scrollTrigger:{trigger:p,start:'top 88%'}});});
 $$('.steps').forEach(s=>{const l=$('.line i',s);l&&gsap.to(l,{scaleX:1,ease:'none',scrollTrigger:{trigger:s,start:'top 75%',end:'bottom 55%',scrub:true}});});
 $$('[data-count]').forEach(el=>{const raw=el.dataset.count,m=raw.match(/^([^\d]*)([\d.,]+)(.*)$/);if(!m)return;const num=parseFloat(m[2].replace(/,/g,'')),dec=(m[2].split('.')[1]||'').length,o={v:0};
  gsap.to(o,{v:num,duration:2,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'},onUpdate:()=>{el.textContent=m[1]+o.v.toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec})+m[3];}});});
 $$('.bars i').forEach((b,i)=>gsap.from(b,{scaleY:0,duration:1,ease:'expo.out',delay:i*.05,scrollTrigger:{trigger:b.parentElement,start:'top 90%'}}));
 $$('.ring').forEach(r=>{const p=+getComputedStyle(r).getPropertyValue('--p')||80,o={v:0};gsap.to(o,{v:p,duration:1.8,ease:'power3.out',delay:.8,onUpdate:()=>{r.style.setProperty('--p',o.v);const b=$('b',r);if(b)b.textContent=Math.round(o.v)+'%';}});});
 const fw=$('.fword');if(fw){fw.innerHTML=[...fw.textContent].map(c=>`<span style="display:inline-block">${c===' '?'&nbsp;':c}</span>`).join('');gsap.from($$('span',fw),{yPercent:100,opacity:0,stagger:.04,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:fw,start:'top 95%'}});}
 $$('.cta').forEach(c=>gsap.from(c,{scale:.92,borderRadius:'80px',ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'top 50%',scrub:true}}));
 addEventListener('load',()=>ScrollTrigger.refresh());}
onScroll();
})();

// footer wordmark: scale to exactly the content width
(function(){function fitW(){document.querySelectorAll('[data-name="Footer — wordmark"],.fword').forEach(el=>{el.style.fontSize='100px';el.style.whiteSpace='nowrap';const r=document.createRange();r.selectNodeContents(el);const tw=r.getBoundingClientRect().width,ew=el.getBoundingClientRect().width;if(tw>0&&ew>0)el.style.fontSize=(100*ew/tw*0.995)+'px';});}
fitW();addEventListener('load',fitW);addEventListener('resize',fitW);document.fonts&&document.fonts.ready.then(fitW);setTimeout(fitW,1200);})();
/* WORK pages */
(function(){
 function tabs(root,btnSel,paneSel){root.querySelectorAll(btnSel).forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;var bs=b.parentNode.querySelectorAll('button');bs.forEach(function(x){x.classList.toggle('on',x===b)});var ps=paneSel(b);ps.forEach(function(p,j){p.classList.toggle('on',j===i)});if(window.ScrollTrigger)ScrollTrigger.refresh();});});}
 document.querySelectorAll('[data-wtabs]').forEach(function(app){app.querySelectorAll('.wk-tabs button').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;app.querySelectorAll('.wk-tabs button').forEach(function(x){x.classList.toggle('on',x===b)});app.querySelectorAll(':scope .wk-panes>.wk-pane').forEach(function(p,j){p.classList.toggle('on',j===i)});});});});
 document.querySelectorAll('[data-xtabs]').forEach(function(t){var next=t.nextElementSibling;t.querySelectorAll(':scope>button').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;t.querySelectorAll(':scope>button').forEach(function(x){x.classList.toggle('on',x===b)});Array.prototype.forEach.call(next.children,function(p,j){p.classList.toggle('on',j===i)});if(window.ScrollTrigger)ScrollTrigger.refresh();});});});
 document.querySelectorAll('.wk-ci input').forEach(function(c){c.addEventListener('change',function(){c.parentNode.classList.toggle('on',c.checked);var box=c.closest('.wk-pane');if(!box)return;var all=box.querySelectorAll('.wk-ci input'),n=0;all.forEach(function(x){if(x.checked)n++});var pct=Math.round(n/all.length*100);var pr=box.querySelector('.wk-prog');if(pr){pr.querySelector('i').style.width=pct+'%';pr.querySelector('b').textContent=pct+'%';}});});
 document.querySelectorAll('[data-ent]').forEach(function(b){b.addEventListener('click',function(){b.nextElementSibling.classList.toggle('on');});});
 var bl=document.querySelector('[data-builder]');if(bl){var upd=function(){var ch=[].slice.call(bl.querySelectorAll('input:checked')).map(function(x){return x.value});document.querySelector('[data-count]').textContent=ch.length;document.querySelector('[data-chosen]').innerHTML=ch.map(function(x){return '<span>'+x+'</span>'}).join('');try{sessionStorage.setItem('wkpkg',ch.join(', '))}catch(e){}};bl.addEventListener('change',upd);upd();
  var cc=document.querySelector('[data-custom-cta]');if(cc)cc.addEventListener('click',function(){var s=document.querySelector('#apply select[name=wsol]');if(s){for(var k=0;k<s.options.length;k++)if(s.options[k].text==='Custom')s.selectedIndex=k;}var m=document.querySelector('#apply textarea');if(m){m.value='Selected solutions: '+[].slice.call(bl.querySelectorAll('input:checked')).map(function(x){return x.value}).join(', ');}});}
 document.querySelectorAll('.wk-tier .btn[href="#apply"]').forEach(function(a){a.addEventListener('click',function(){var t=a.closest('.wk-tier').querySelector('.wk-tn').firstChild.textContent.trim();var s=document.querySelector('#apply select[name=wsol]');if(s)for(var k=0;k<s.options.length;k++)if(s.options[k].text.toUpperCase()===t)s.selectedIndex=k;});});
 // drag cards on boards
 document.querySelectorAll('.wk-board').forEach(function(bd){var drag=null;bd.querySelectorAll('.wk-card').forEach(function(c){c.addEventListener('dragstart',function(){drag=c});});bd.querySelectorAll('.wk-bcol').forEach(function(col){col.addEventListener('dragover',function(e){e.preventDefault();col.classList.add('over')});col.addEventListener('dragleave',function(){col.classList.remove('over')});col.addEventListener('drop',function(e){e.preventDefault();col.classList.remove('over');if(drag){col.appendChild(drag);bd.querySelectorAll('.wk-bcol').forEach(function(k){k.querySelector('.wk-bh span').textContent=k.querySelectorAll('.wk-card').length;});}});});});
})();

/* registration steps */
(function(){var f=document.querySelector('form.rg');if(!f)return;var step=1;var type=function(){return f.querySelector('input[name=acct]:checked').value};
function show(n){step=n;f.querySelectorAll('.rg-step').forEach(function(s){s.classList.toggle('on',+s.dataset.step===n)});f.querySelectorAll('.rg-steps i').forEach(function(d,i){d.classList.toggle('on',i<n)});
 var t=type();f.dataset.redirect=t==='org'?'app-employer.html':'app-freelancer.html';f.querySelector('input[name=_type]').value=t==='org'?'Employer / Organisation':'Talent / Professional';f.querySelectorAll('[data-for]').forEach(function(e){e.hidden=e.dataset.for!==t;var i=e.querySelector('input[name=orgname]');if(i)i.required=t==='org';});
 window.scrollTo({top:0,behavior:'smooth'});}
f.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){show(step+1)})});
f.querySelectorAll('[data-back]').forEach(function(b){b.addEventListener('click',function(){show(step-1)})});
f.addEventListener('submit',function(e){if(step<3){e.preventDefault();e.stopImmediatePropagation();show(step+1);}},true);
})();

/* BEGIN industry-projects */

(function(){var cards=[].slice.call(document.querySelectorAll('.ip-cards:not(.ip-rel) .ip-card'));if(!cards.length)return;
var st={cat:'',spec:{},lv:'',tech:{},q:''};
function on(o){return Object.keys(o).filter(function(k){return o[k]})}
function apply(){var n=0,sp=on(st.spec),tc=on(st.tech);cards.forEach(function(c){var ok=true;
 if(st.cat&&c.dataset.area!==st.cat)ok=false;if(ok&&sp.length&&sp.indexOf(c.dataset.spec)<0)ok=false;if(ok&&st.lv&&c.dataset.lv!==st.lv)ok=false;
 if(ok&&tc.length){var t=c.dataset.tools.split('|');if(!tc.some(function(x){return t.indexOf(x)>=0}))ok=false;}
 if(ok&&st.q&&c.dataset.q.indexOf(st.q)<0)ok=false;c.hidden=!ok;if(ok)n++;});
 document.querySelector('[data-ipcount]').textContent=n+' RESULT'+(n===1?'':'S');document.querySelector('[data-ipnone]').hidden=n>0;
 document.querySelectorAll('[data-sg]').forEach(function(g){g.hidden=st.cat&&g.dataset.sg!==st.cat});window.ScrollTrigger&&ScrollTrigger.refresh();}
document.querySelectorAll('[data-ipcat]').forEach(function(b){b.addEventListener('click',function(){st.cat=b.dataset.ipcat;document.querySelectorAll('[data-ipcat]').forEach(function(x){x.classList.toggle('on',x===b)});apply();})});
document.querySelectorAll('[data-ipspec]').forEach(function(b){b.addEventListener('click',function(){st.spec[b.dataset.ipspec]=!st.spec[b.dataset.ipspec];b.classList.toggle('on');apply();})});
document.querySelectorAll('[data-iptech]').forEach(function(b){b.addEventListener('click',function(){st.tech[b.dataset.iptech]=!st.tech[b.dataset.iptech];b.classList.toggle('on');apply();})});
document.querySelectorAll('[data-iplv]').forEach(function(b){b.addEventListener('click',function(){st.lv=b.dataset.iplv;document.querySelectorAll('[data-iplv]').forEach(function(x){x.classList.toggle('on',x===b)});apply();})});
document.querySelector('[data-ipq]').addEventListener('input',function(){st.q=this.value.trim().toLowerCase();apply();});
document.querySelectorAll('[data-ipreset]').forEach(function(b){b.addEventListener('click',function(){st={cat:'',spec:{},lv:'',tech:{},q:''};document.querySelector('[data-ipq]').value='';
 document.querySelectorAll('[data-ipspec],[data-iptech]').forEach(function(x){x.classList.remove('on')});document.querySelectorAll('[data-ipcat],[data-iplv]').forEach(function(x){x.classList.toggle('on',(x.dataset.ipcat===''||x.dataset.iplv===''))});apply();})});
})();
(function(){var t=document.querySelector('[data-iptoggle]');if(!t)return;t.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var y=b.dataset.ipbill==='y';
 t.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});document.querySelectorAll('.ip-plan [data-pm]').forEach(function(e){e.hidden=y});document.querySelectorAll('.ip-plan [data-py]').forEach(function(e){e.hidden=!y});})})})();

/* END industry-projects */
/* BEGIN talent-match */

(function(){var JB=[
 {id:'j1',t:'AI Engineer for RAG Assistant',cat:'AI & ML',meta:'Fixed price · $4,000 – $6,000 · Posted today',sk:['LLMs','RAG','Python','LangChain']},
 {id:'j2',t:'Senior React Developer',cat:'Engineering',meta:'Fixed price · $3,000 – $4,500 · Posted 2 days ago',sk:['React','TypeScript','Node.js','AWS']},
 {id:'j3',t:'Data Analyst – Power BI Dashboards',cat:'Data',meta:'Hourly · $25 – $35 / hr · Posted 4 days ago',sk:['SQL','Power BI','Python','Excel']},
 {id:'j4',t:'Product Designer for Fintech App',cat:'Product & Design',meta:'Monthly · $1,800 / month · Posted 3 days ago',sk:['Figma','UI/UX','Prototyping','Design Systems']},
 {id:'j5',t:'Growth Marketer (3 months)',cat:'Sales & Growth',meta:'Monthly · $900 / month · Posted 1 week ago',sk:['SEO','Google Ads','Analytics','HubSpot']}];
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var low=function(a){return a.map(function(x){return x.toLowerCase()})};
function fit(p,j){var ps=low(p.skills),hit=j.sk.filter(function(s){return ps.indexOf(s.toLowerCase())>=0}).length;
 var s=(p.cat===j.cat?50:8)+hit/j.sk.length*38+(/now/i.test(p.avail||'')?10:4);return Math.round(Math.min(s,98));}
function data(){var el=document.querySelector('script[data-json]');try{return el?JSON.parse(el.textContent):[]}catch(e){return []}}
function ini(n){return n.split(' ').map(function(x){return x[0]}).join('').slice(0,2)}
function show(p,sel){var ps=low(p.skills),list=JB.map(function(j){return{j:j,f:fit(p,j)}}).sort(function(a,b){return b.f-a.f});
 var cur=sel?list.filter(function(x){return x.j.id===sel})[0]:null;
 var h='<div class="ft-mp"><span class="tm-av">'+ini(p.n)+'</span><div><small>Match to a job</small><h3>'+esc(p.n)+'</h3><p>'+esc(p.r)+' · '+esc(p.rate)+'</p></div></div>'
 +'<p class="ft-ml">Pick one of your open jobs. We score the fit on skills, specialisation and availability.</p><div class="ft-ml2">'
 +list.map(function(x){var hit=x.j.sk.filter(function(s){return ps.indexOf(s.toLowerCase())>=0}),miss=x.j.sk.filter(function(s){return ps.indexOf(s.toLowerCase())<0});
  return '<button type="button" class="ft-mj'+(cur&&cur.j.id===x.j.id?' on':'')+'" data-tpick="'+x.j.id+'"><span class="ft-fit"><b style="--f:'+x.f+'"><span>'+x.f+'%</span></b></span><span class="ft-mjt"><b>'+esc(x.j.t)+'</b><small>'+esc(x.j.meta)+'</small><span class="fl-sk">'
  +hit.map(function(s){return '<i class="hit">✓ '+esc(s)+'</i>'}).join('')+miss.map(function(s){return '<i class="miss">'+esc(s)+'</i>'}).join('')+'</span></span></button>'}).join('')
 +'</div><a class="ft-post" href="post-job.html">+ Post a new job</a><div class="ft-mf"><button type="button" class="ft-b1" data-tclose>Cancel</button><button type="button" class="ft-b2" data-tinvite'+(cur?'':' disabled')+'>'+(cur?'Invite to “'+esc(cur.j.t)+'”':'Select a job')+'</button></div>';
 window.CAV.openModal(h);var m=document.getElementById('modal'),av=m.querySelector('.tm-av');if(av)av.style.background='#0B5224';
 m.querySelectorAll('[data-tpick]').forEach(function(b){b.addEventListener('click',function(){show(p,b.dataset.tpick)})});
 m.querySelector('[data-tclose]').addEventListener('click',function(){var x=m.querySelector('.x');x?x.click():m.classList.remove('on')});
 m.querySelector('[data-tinvite]').addEventListener('click',function(){if(!cur)return;
  m.querySelector('.mbody').innerHTML='<div class="ft-done"><div class="ff-ei">✓</div><h3>Invite sent to '+esc(p.n.split(' ')[0])+'</h3><p>'+esc(p.n)+' has been invited to “'+esc(cur.j.t)+'” with a '+cur.f+'% fit score. You’ll get a notification when they reply.</p><div class="ft-mf"><a class="ft-b2" href="find-talent.html">See more matches</a></div></div>';});}
document.addEventListener('click',function(e){var b=e.target.closest('[data-tmatch]');if(!b)return;var p=null;if(b.dataset.tm){try{p=JSON.parse(b.dataset.tm)}catch(_){}}else p=data().filter(function(x){return x.id===b.dataset.tmatch})[0];if(p){e.preventDefault();show(p);}});
})();

/* END talent-match */
/* BEGIN find-talent */

(function(){var T=window.FT_TAL,JB=window.FT_JOBS;if(!T)return;var box=document.querySelector('[data-ftcards]');
var st={mode:'browse',q:'',skills:{},v:0,a:0,lv:'',rate:50,sort:'rt',job:null};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function fit(t,j){var hit=j.sk.filter(function(s){return t.sk.indexOf(s)>=0}).length;var s=hit/j.sk.length*70;
 var lv={'Entry':0,'Intermediate':1,'Expert':2};var d=Math.abs((lv[t.lv]||0)-(lv[j.lv]||0));s+=d===0?15:d===1?7:0;s+=t.av?10:3;s+=t.vt?5:0;return Math.round(Math.min(s,99));}
function render(){var job=st.job?JB.filter(function(j){return j.id===st.job})[0]:null;
 var rows=T.filter(function(t){if(st.v&&!t.vt)return false;if(st.a&&!t.av)return false;if(st.lv&&t.lv!==st.lv)return false;if(t.rate>st.rate&&st.rate<50)return false;
  var ks=Object.keys(st.skills).filter(function(k){return st.skills[k]});if(ks.length&&!ks.some(function(k){return t.sk.indexOf(k)>=0}))return false;
  if(st.q){var h=(t.n+' '+t.r+' '+t.sk.join(' ')+' '+t.loc).toLowerCase();if(h.indexOf(st.q)<0)return false;}return true;});
 if(job){rows.forEach(function(t){t.f=fit(t,job)});rows=rows.filter(function(t){return t.f>=25});rows.sort(function(a,b){return b.f-a.f});}
 else if(st.sort==='lo')rows.sort(function(a,b){return a.rate-b.rate});else if(st.sort==='hi')rows.sort(function(a,b){return b.rate-a.rate});else rows.sort(function(a,b){return b.rt-a.rt});
 var showCards=!(st.mode==='match'&&!job);
 box.hidden=!showCards;document.querySelector('[data-mempty]').hidden=showCards;document.querySelector('.ft-bar').hidden=!showCards;
 document.querySelector('[data-ftnone]').hidden=!(showCards&&rows.length===0);
 document.querySelector('[data-ftcount]').textContent=job?rows.length+' freelancers ranked for “'+job.t+'”':rows.length+' freelancer'+(rows.length===1?'':'s')+' found';
 box.innerHTML=rows.map(function(t){var i=T.indexOf(t),ini=t.n.split(' ').map(function(x){return x[0]}).join('');
  var media=t.img?'<img src="img/'+t.img+'.jpg" alt="'+esc(t.n)+'" loading="lazy">':'<span class="ft-ini">'+ini+'</span>';
  return '<article class="ft-c'+(job?' ranked':'')+'"><div class="ft-media">'+media
  +'<button type="button" class="ft-vid" data-vid="'+i+'">▶ Intro video ›</button>'+(job?'<div class="ft-fit"><b style="--f:'+t.f+'"><span>'+t.f+'%</span></b><small>FIT</small></div>':'')
  +(t.vt?'<em class="ft-vt">✓ Vetted</em>':'')+'</div>'
  +'<div class="ft-ch"><div><b>'+esc(t.n)+'</b><small>'+esc(t.r)+' · '+esc(t.loc)+'</small></div><span class="ft-rt">★ '+t.rt.toFixed(1)+'</span></div>'
  +'<div class="ft-tags">'+(t.av?'<em class="ava">● Available now</em>':'<em class="busy">Busy · next month</em>')+'<em>'+t.jobs+' jobs done</em><em>'+esc(t.lv)+'</em></div>'
  +'<p class="ft-bio">'+esc(t.bio)+'</p><div class="fl-sk">'+t.sk.map(function(s){return '<i'+(job&&job.sk.indexOf(s)>=0?' class="hit"':'')+'>'+esc(s)+'</i>'}).join('')+'</div>'
  +'<div class="ft-ft"><strong>$'+t.rate+' <small>/hr</small></strong><small>Remote</small></div>'
  +'<div class="ft-acts"><a class="ft-b1" href="freelancer.html?id='+t.n.toLowerCase().replace(/[^a-z]+/g,'-')+'">View profile</a><button type="button" class="ft-b2" data-mt="'+i+'">'+(job?'Invite to job':'Match to a job')+'</button></div></article>'}).join('');
 window.ScrollTrigger&&ScrollTrigger.refresh();}
function setMode(m){st.mode=m;document.querySelectorAll('.ft-mode [data-mode]').forEach(function(b){b.classList.toggle('on',b.dataset.mode===m)});
 document.querySelector('[data-mpanel]').hidden=m!=='match';document.querySelector('[data-banner]').hidden=m==='match';
 document.querySelector('[data-ftsub]').textContent=m==='match'?'Viewing ranked matches for your job':'Explore freelancers and find your perfect match';
 if(m==='browse'){st.job=null;document.querySelectorAll('.ft-job').forEach(function(b){b.classList.remove('on')});}render();}
document.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.mode)})});
document.querySelectorAll('.ft-job').forEach(function(b){b.addEventListener('click',function(){st.job=st.job===b.dataset.job?null:b.dataset.job;document.querySelectorAll('.ft-job').forEach(function(x){x.classList.toggle('on',x.dataset.job===st.job)});render();})});
document.querySelector('[data-jsearch]').addEventListener('input',function(){var v=this.value.toLowerCase();document.querySelectorAll('.ft-job').forEach(function(b){b.hidden=b.textContent.toLowerCase().indexOf(v)<0})});
document.querySelector('[data-ftsearch]').addEventListener('submit',function(){st.q=this.querySelector('input').value.trim().toLowerCase();render();});
document.querySelector('[data-ftsearch] input').addEventListener('input',function(){if(!this.value){st.q='';render();}});
document.querySelectorAll('[data-skill]').forEach(function(b){b.addEventListener('click',function(){st.skills[b.dataset.skill]=!st.skills[b.dataset.skill];b.classList.toggle('on');render();})});
document.querySelector('[data-ftv]').addEventListener('change',function(){st.v=this.checked;render()});document.querySelector('[data-fta]').addEventListener('change',function(){st.a=this.checked;render()});
document.querySelectorAll('input[name=lv]').forEach(function(r){r.addEventListener('change',function(){st.lv=r.value;render()})});
var rg=document.querySelector('[data-ftrate]');rg.addEventListener('input',function(){st.rate=+rg.value;document.querySelector('[data-ftratev]').textContent=st.rate>=50?'$50+':'$'+st.rate;render()});
document.querySelector('[data-ftsort]').addEventListener('change',function(){st.sort=this.value;render()});
document.querySelectorAll('[data-ftclear]').forEach(function(b){b.addEventListener('click',function(){st.q='';st.skills={};st.v=0;st.a=0;st.lv='';st.rate=50;
 document.querySelectorAll('[data-skill]').forEach(function(x){x.classList.remove('on')});document.querySelector('[data-ftv]').checked=false;document.querySelector('[data-fta]').checked=false;
 document.querySelector('input[name=lv][value=""]').checked=true;rg.value=50;document.querySelector('[data-ftratev]').textContent='$50+';document.querySelector('[data-ftsearch] input').value='';render();})});
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 box.addEventListener('pointermove',function(e){var c=e.target.closest('.ft-c');if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.classList.add('tilting');c.style.setProperty('--ry',((x-.5)*10).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*8).toFixed(2)+'deg');c.style.setProperty('--mx',(x*100).toFixed(1)+'%');c.style.setProperty('--my',(y*100).toFixed(1)+'%');});
 box.addEventListener('pointerout',function(e){var c=e.target.closest('.ft-c');if(!c||(e.relatedTarget&&c.contains(e.relatedTarget)))return;c.classList.remove('tilting');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');});}
var md=document.querySelector('[data-ftmd]'),mb=document.querySelector('[data-ftmbody]'),last=null;
function openMd(h){mb.innerHTML=h;md.hidden=false;document.body.style.overflow='hidden';var f=md.querySelector('button,a');f&&f.focus();}
function closeMd(){md.hidden=true;document.body.style.overflow='';last&&last.focus();}
md.addEventListener('click',function(e){if(e.target===md||e.target.closest('[data-ftclose]'))closeMd();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!md.hidden)closeMd();});
function matchMd(t,sel){var list=JB.map(function(j){return{j:j,f:fit(t,j)}}).sort(function(a,b){return b.f-a.f});
 var cur=sel?list.filter(function(x){return x.j.id===sel})[0]:null;
 var h='<div class="ft-mp">'+(t.img?'<img src="img/'+t.img+'.jpg" alt="">':'<span>'+t.n.split(' ').map(function(x){return x[0]}).join('')+'</span>')+'<div><small>Match to a job</small><h3 id="ftmdh">'+esc(t.n)+'</h3><p>'+esc(t.r)+' · $'+t.rate+'/hr</p></div></div>'
 +'<p class="ft-ml">Pick one of your open jobs. We score the fit on skills, experience level and availability.</p><div class="ft-ml2">'
 +list.map(function(x){var hit=x.j.sk.filter(function(s){return t.sk.indexOf(s)>=0}),miss=x.j.sk.filter(function(s){return t.sk.indexOf(s)<0});
  return '<button type="button" class="ft-mj'+(cur&&cur.j.id===x.j.id?' on':'')+'" data-pick="'+x.j.id+'"><span class="ft-fit"><b style="--f:'+x.f+'"><span>'+x.f+'%</span></b></span><span class="ft-mjt"><b>'+esc(x.j.t)+'</b><small>'+esc(x.j.meta)+'</small><span class="fl-sk">'
  +hit.map(function(s){return '<i class="hit">✓ '+esc(s)+'</i>'}).join('')+miss.map(function(s){return '<i class="miss">'+esc(s)+'</i>'}).join('')+'</span></span></button>'}).join('')
 +'</div><a class="ft-post" href="post-job.html">+ Post a new job</a><div class="ft-mf"><button type="button" class="ft-b1" data-ftclose>Cancel</button><button type="button" class="ft-b2" data-invite'+(cur?'':' disabled')+'>'+(cur?'Invite to “'+esc(cur.j.t)+'”':'Select a job')+'</button></div>';
 openMd(h);
 mb.querySelectorAll('[data-pick]').forEach(function(b){b.addEventListener('click',function(){matchMd(t,b.dataset.pick);mb.querySelector('[data-pick="'+b.dataset.pick+'"]').focus();})});
 var iv=mb.querySelector('[data-invite]');iv.addEventListener('click',function(){if(!cur)return;
  mb.innerHTML='<div class="ft-done"><div class="ff-ei">✓</div><h3 id="ftmdh">Invite sent to '+esc(t.n.split(' ')[0])+'</h3><p>'+esc(t.n)+' has been invited to “'+esc(cur.j.t)+'” with a '+cur.f+'% fit score. You’ll get a notification when they reply.</p><div class="ft-mf"><button type="button" class="ft-b1" data-ftclose>Done</button><button type="button" class="ft-b2" data-seeall="'+cur.j.id+'">See all matches for this job</button></div></div>';
  mb.querySelector('[data-seeall]').addEventListener('click',function(){var id=this.dataset.seeall;closeMd();setMode('match');st.job=id;document.querySelectorAll('.ft-job').forEach(function(x){x.classList.toggle('on',x.dataset.job===id)});render();document.querySelector('.ft-main').scrollIntoView({behavior:'smooth'});});
  mb.querySelector('button').focus();});}
box.addEventListener('click',function(e){var m=e.target.closest('[data-mt]'),v=e.target.closest('[data-vid]');
 if(m){last=m;matchMd(T[+m.dataset.mt],st.job);}
 if(v){last=v;var t=T[+v.dataset.vid];openMd('<div class="ft-vp">'+(t.img?'<img src="img/'+t.img+'.jpg" alt="">':'')+'<span>▶</span></div><h3 id="ftmdh" class="ft-vh">'+esc(t.n)+' · '+esc(t.r)+'</h3><p class="ft-ml">Every profile carries a 60-second intro video where the freelancer explains their work and how they like to collaborate. Sample profile shown.</p><div class="ft-mf"><a class="ft-b1" href="freelancer.html?id='+t.n.toLowerCase().replace(/[^a-z]+/g,'-')+'">View profile</a><button type="button" class="ft-b2" data-tomatch="'+v.dataset.vid+'">Match to a job</button></div>');
  mb.querySelector('[data-tomatch]').addEventListener('click',function(){matchMd(t,st.job)});}});
render();})();

/* END find-talent */
/* BEGIN for-freelancers */

/* for-freelancers page */
(function(){var J=window.FF_JOBS;if(!J)return;var list=document.querySelector('[data-fflist]');var tab='you',saved={},q='';var F={};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var bm='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5224" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
function budgetOk(j,b){if(!b)return true;if(b==='Under $1,000')return j.bn<1000;if(b==='Over $3,000')return j.bn>3000;return j.bn>=1000&&j.bn<=3000;}
function render(){var rows=J.map(function(j,i){j.i=i;return j}).filter(function(j){
 if(tab==='you'&&!j.fy)return false;if(tab==='saved'&&!saved[j.i])return false;
 if(q){var h=(j.t+' '+j.c+' '+j.cat+' '+j.sk.join(' ')).toLowerCase();if(h.indexOf(q)<0)return false;}
 if(F.cat&&j.cat!==F.cat)return false;if(F.lv&&j.lv!==F.lv)return false;if(F.pt&&j.pt!==F.pt)return false;if(F.sk&&j.sk.indexOf(F.sk)<0)return false;if(!budgetOk(j,F.budget))return false;return true;});
 if(F.sort==='Highest budget')rows.sort(function(a,b){return b.bn-a.bn});if(F.sort==='Lowest budget')rows.sort(function(a,b){return a.bn-b.bn});
 list.innerHTML=rows.map(function(j){return '<article class="ff-job"><div class="ff-jt"><div><b>'+esc(j.t)+'</b><small>'+esc(j.c)+' · '+esc(j.cat)+'</small></div><button type="button" class="ff-sv'+(saved[j.i]?' on':'')+'" data-sv="'+j.i+'" aria-label="Save job">'+bm+'</button></div>'
 +'<div class="ff-jm"><span><strong>'+esc(j.b)+'</strong></span><span>'+esc(j.pt)+'</span><span>'+esc(j.lv)+'</span><span>Posted '+esc(j.d)+'</span></div>'
 +'<p class="ff-jo">'+esc(j.o)+'</p><div class="fl-sk">'+j.sk.map(function(s){return '<i>'+esc(s)+'</i>'}).join('')+'</div>'
 +'<div class="ff-ja"><a class="btn g sm" href="join-as-talent.html">Submit Proposal<i><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B5224" stroke-width="2.2"><path d="M7 17 17 7M8 7h9v9"/></svg></i></a><button type="button" class="lnk" data-sv="'+j.i+'">'+(saved[j.i]?'Saved':'Save Job')+'</button><a class="lnk" href="freelance-jobs.html">View Details →</a></div></article>'}).join('');
 var es=document.querySelector('[data-empty=saved]'),en=document.querySelector('[data-empty=none]');
 es.hidden=!(tab==='saved'&&!Object.keys(saved).some(function(k){return saved[k]}));en.hidden=!(rows.length===0&&es.hidden);
 document.querySelector('[data-ffcount]').textContent=rows.length+' PROJECT'+(rows.length===1?'':'S');}
function setTab(t){tab=t;document.querySelectorAll('[data-fftab]').forEach(function(b){b.classList.toggle('on',b.dataset.fftab===t)});document.querySelectorAll('[data-td]').forEach(function(p){p.hidden=p.dataset.td!==t});render();}
document.querySelectorAll('[data-fftab]').forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.fftab)})});
document.querySelectorAll('[data-fftab-go]').forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.fftabGo)})});
list.addEventListener('click',function(e){var b=e.target.closest('[data-sv]');if(!b)return;var i=b.dataset.sv;saved[i]=!saved[i];render();});
document.querySelector('[data-ffsearch]').addEventListener('submit',function(){q=this.querySelector('input').value.trim().toLowerCase();if(tab==='you')setTab('all');else render();});
document.querySelector('[data-ffapply]').addEventListener('click',function(){F={};document.querySelectorAll('[data-ff]').forEach(function(s){if(s.value)F[s.dataset.ff]=s.value});if(tab==='you'&&(F.cat||F.lv||F.pt||F.sk||F.budget))setTab('all');else render();});
document.querySelectorAll('[data-ffclear]').forEach(function(b){b.addEventListener('click',function(){F={};q='';document.querySelectorAll('[data-ff]').forEach(function(s){s.value=''});document.querySelector('[data-ffsearch] input').value='';render();})});
render();window.addEventListener('load',function(){window.ScrollTrigger&&ScrollTrigger.refresh()});setTimeout(function(){window.ScrollTrigger&&ScrollTrigger.refresh()},300);})();

/* END for-freelancers */
/* BEGIN freelancing */

/* freelancing page */
(function(){document.querySelectorAll('.fl-chip').forEach(function(c){c.addEventListener('click',function(){var i=document.querySelector('.fl-search input');i.value=c.dataset.q;i.focus();})});
var t=document.querySelector('[data-fltrack]');if(t)document.querySelectorAll('[data-fl]').forEach(function(b){b.addEventListener('click',function(){var c=t.querySelector('.fl-t');t.scrollBy({left:(+b.dataset.fl)*(c.offsetWidth+20),behavior:'smooth'})})});})();

document.querySelectorAll('.fl-sw').forEach(function(n){n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(e){if(a.classList.contains('on'))return e.preventDefault();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();n.classList.add('go');a.classList.add('to');n.dataset.on=a.dataset.sw;setTimeout(function(){location.href=a.href},320);});});});
window.addEventListener('pageshow',function(){document.querySelectorAll('.fl-sw.go').forEach(function(n){n.classList.remove('go');n.querySelectorAll('a').forEach(function(a){a.classList.remove('to')});n.dataset.on=[].findIndex.call(n.querySelectorAll('a'),function(a){return a.classList.contains('on')});});});

/* END freelancing */
/* BEGIN jobboard */

(function(){var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var BM='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
var SH='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
var HT='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C0462E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>';
var EYE='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var SEND='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4z"/></svg>';
function toast(t){window.CAV&&CAV.toast?CAV.toast(t):alert(t)}
var store={get:function(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function when(d){return d===0?'Today':d===1?'Yesterday':d<7?d+' days ago':d<14?'1 week ago':Math.floor(d/7)+' weeks ago'}
function lg(n,c,cls){return '<span class="jb-lg '+(cls||'')+'" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')">'+esc(n.split(' ').slice(0,2).map(function(w){return w[0]}).join(''))+'</span>'}
document.querySelectorAll('[data-count]').forEach(function(e){var n=+e.dataset.count,i=0,t=setInterval(function(){i++;e.textContent=Math.round(n*i/20)+(i>=20?'+':'');if(i>=20)clearInterval(t)},40)});

/* ===== Find Jobs ===== */
var J=window.JB_JOBS;if(J){var list=document.querySelector('[data-list]'),pv=document.querySelector('[data-pv]'),saved=store.get('jb_saved'),applied=store.get('jb_applied'),st={q:'',loc:'',sort:'best',f:{},show:8},sel=null;
 var bar=document.querySelector('[data-bar]');var nav=document.getElementById('nav');function stick(){var top=bar.getBoundingClientRect().top<=0.5&&scrollY>200;bar.classList.toggle('stuck',top);document.body.classList.toggle('jb-stuck',top);setPvTop();}addEventListener('scroll',stick,{passive:true});setInterval(stick,400);
 function setPvTop(){document.documentElement.style.setProperty('--pvt',(bar.offsetHeight+12)+'px')}setPvTop();addEventListener('resize',setPvTop);
 function match(j){var F=st.f;if(F.mode&&F.mode.length&&F.mode.indexOf(j.mode)<0)return false;if(F.pay&&F.pay.length&&!j.pay)return false;if(F.f&&F.f.length&&F.f.indexOf(j.f)<0)return false;if(F.lv&&F.lv.length&&F.lv.indexOf(j.lv)<0)return false;
  if(F.d&&F.d.length){var m=Math.max.apply(null,F.d.map(function(x){return x.indexOf('24')>=0?0:x.indexOf('3')>=0?3:7}));if(j.d>m)return false;}
  if(st.q){var h=(j.t+' '+j.co+' '+j.f+' '+j.ind+' '+j.sk.join(' ')).toLowerCase();if(st.q.split(/\s+/).some(function(w){return h.indexOf(w)<0}))return false;}
  if(st.loc){var l=(j.loc+' '+j.mode).toLowerCase();if(l.indexOf(st.loc)<0&&!(st.loc==='remote'&&j.mode==='Remote'))return false;}return true;}
 function card(j){return '<article class="jb-card'+(sel===j.id?' on':'')+'" data-open="'+j.id+'" tabindex="0" aria-label="'+esc(j.t+' at '+j.co)+'"><div class="jb-ch2">'+lg(j.co,j.col)+'<div><b>'+esc(j.co)+'</b><small>'+esc(j.tag)+'</small><small>'+esc(j.size)+' people</small></div><span class="jb-when">'+when(j.d)+'</span><button type="button" class="jb-sv'+(saved[j.id]?' on':'')+'" data-save="'+j.id+'" aria-pressed="'+(!!saved[j.id])+'" aria-label="Save role">'+BM+'</button></div>'
  +'<h3>'+esc(j.t)+'</h3><div class="jb-loc">'+esc(j.loc)+'</div><p class="jb-snip">'+esc(j.snip)+'</p><div class="jb-meta"><span class="jb-pay'+(j.pay?'':' no')+'">'+esc(j.pay||'Salary not listed')+'</span><span class="jb-tag i">'+esc(j.ind)+'</span><span class="jb-tag w">'+esc(j.mode)+'</span></div>'
  +'<div class="jb-sig"><span>'+EYE+j.v+' viewed</span><span>'+SEND+(j.a+(applied[j.id]?1:0))+' applied</span></div></article>';}
 function detail(j){return '<div class="jb-pvh"><div class="jb-pvt">'+lg(j.co,j.col,'lg')+'<div><h2>'+esc(j.t)+'</h2><p>'+esc(j.co)+' · '+esc(j.loc)+' · '+esc(j.mode)+'</p></div><div class="jb-pva"><button type="button" class="jb-ib" data-share="'+j.id+'" aria-label="Share role">'+SH+'</button><button type="button" class="jb-ib'+(saved[j.id]?' on':'')+'" data-save="'+j.id+'" aria-label="Save role">'+BM+'</button><button type="button" class="jb-apply'+(applied[j.id]?' dn':'')+'" data-apply="'+j.id+'">'+(applied[j.id]?'Applied ✓':'Apply')+'</button></div></div></div>'
  +'<div class="jb-pvb"><p>'+esc(j.snip)+'</p><div class="jb-grid"><div><small>Salary</small><b>'+esc(j.pay||'Not listed')+'</b></div><div><small>Seniority</small><b>'+esc(j.lv)+'</b></div><div><small>Experience</small><b>'+esc(j.yrs)+'</b></div><div><small>Work mode</small><b>'+esc(j.mode)+'</b></div><div><small>Location</small><b>'+esc(j.loc)+'</b></div><div><small>Company size</small><b>'+esc(j.size)+'</b></div></div>'
  +'<h4>What you’ll do</h4><ul>'+j.resp.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><h4>What they’re looking for</h4><ul>'+j.req.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'
  +'<h4>Skills</h4><div class="jb-meta" style="margin-top:0">'+j.sk.map(function(s){return '<span class="jb-tag">'+esc(s)+'</span>'}).join('')+'</div>'
  +'<div class="jb-abt">'+lg(j.co,j.col)+'<div><b>About '+esc(j.co)+'</b><small>'+esc(j.tag)+' · '+esc(j.size)+' people · '+esc(j.ind)+'</small></div><a href="companies.html#'+j.c+'">View company →</a></div>'
  +'<p class="mut" style="margin-top:14px;font-size:12.5px;color:#8A968B">Sample listing shown for illustration.</p></div>';}
 function rows(){var r=J.filter(match);if(st.sort==='new')r.sort(function(a,b){return a.d-b.d});else if(st.sort==='pay')r.sort(function(a,b){return b.pmax-a.pmax});else r.sort(function(a,b){return (b.v/(b.d+2))-(a.v/(a.d+2))});return r;}
 function render(){var r=rows(),shown=r.slice(0,st.show),pay=r.filter(function(j){return j.pay}).length;
  document.querySelector('[data-rcount]').textContent=r.length+' role'+(r.length===1?'':'s')+(r.length?' · '+pay+' show the salary':'');
  if(!r.length){list.innerHTML='<div class="jb-empty"><h3>No roles match those filters</h3><p>Try fewer filters or a broader search. New roles are added every week.</p><button type="button" class="btn g" data-resetall>Clear all filters</button></div>';pv.innerHTML='';sel=null;}
  else{if(!sel||!r.some(function(j){return j.id===sel}))sel=shown[0].id;list.innerHTML=shown.map(card).join('');showPv();}
  document.querySelector('[data-more]').parentNode.hidden=r.length<=st.show;
  var any=st.q||st.loc||Object.keys(st.f).some(function(k){return st.f[k].length});document.querySelector('[data-reset]').hidden=!any;
  window.ScrollTrigger&&ScrollTrigger.refresh();}
 function showPv(){var j=J.filter(function(x){return x.id===sel})[0];if(!j)return;pv.innerHTML=detail(j);pv.scrollTop=0;list.querySelectorAll('.jb-card').forEach(function(c){c.classList.toggle('on',c.dataset.open===sel)});}
 function open(id){sel=id;if(matchMedia('(max-width:900px)').matches){var j=J.filter(function(x){return x.id===id})[0],s=document.querySelector('[data-sheet]');s.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+esc(j.t)+'"><div class="jb-x"><button type="button" data-sheetx>Close</button></div>'+detail(j)+'</div>';s.hidden=false;document.body.style.overflow='hidden';s.querySelector('[data-sheetx]').focus();}
  else{if(!list.querySelector('[data-open="'+id+'"]')){st.show=99;render();}showPv();var c=list.querySelector('[data-open="'+id+'"]');c&&c.scrollIntoView({block:'nearest',behavior:'smooth'});}}
 function closeSheet(){var s=document.querySelector('[data-sheet]');s.hidden=true;s.innerHTML='';document.body.style.overflow='';}
 document.addEventListener('click',function(e){var t=e.target,c;
  if(c=t.closest('[data-save]')){e.stopPropagation();var id=c.dataset.save;saved[id]=!saved[id];if(!saved[id])delete saved[id];store.set('jb_saved',saved);toast(saved[id]?'Role saved. Find it in your saved jobs after you sign in.':'Removed from saved roles');document.querySelectorAll('[data-save="'+id+'"]').forEach(function(b){b.classList.toggle('on',!!saved[id]);b.setAttribute('aria-pressed',!!saved[id])});return;}
  if(c=t.closest('[data-apply]')){var id=c.dataset.apply,j=J.filter(function(x){return x.id===id})[0];if(applied[id])return;window.CAV&&CAV.openModal?CAV.openModal('<h3 class="h3" style="color:#0B5224">Apply to '+esc(j.t)+'</h3><p style="color:#5B6B5D;margin:6px 0 18px">'+esc(j.co)+' · '+esc(j.loc)+'</p><p style="margin-bottom:18px">Sign in or create a free account to apply with your Cavaliers OS profile. Your application goes straight to the hiring team.</p><div class="btns" style="margin:0"><a class="btn g" href="login.html">Log in to apply</a><a class="btn o" href="login.html#signup">Create an account</a><button type="button" class="btn ghost" data-quick="'+id+'" style="color:#0B5224">Mark as applied (demo)</button></div>'):0;return;}
  if(c=t.closest('[data-quick]')){applied[c.dataset.quick]=1;store.set('jb_applied',applied);window.CAV&&CAV.closeModal();toast('Application sent. The team replies within 48 hours.');render();return;}
  if(c=t.closest('[data-share]')){var u=location.href.split('#')[0]+'#'+c.dataset.share;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){toast('Link copied')},function(){toast(u)});return;}
  if(t.closest('[data-sheetx]')||t.matches('[data-sheet]')){closeSheet();return;}
  if(c=t.closest('[data-open]')){if(!t.closest('a'))open(c.dataset.open);return;}
  if(c=t.closest('[data-browse]')||t.closest('[data-coll]')){var v=(c.dataset.browse||c.dataset.coll).replace(/ jobs?$/i,'');reset(true);var m=/^Jobs in (.+?)(,|$)/.exec(v);
   if(m)st.loc=m[1].toLowerCase();else if(/remote/i.test(v))st.f.mode=['Remote'];else if(/salary up front/i.test(v))st.f.pay=['Shows salary'];else if(/entry/i.test(v))st.f.lv=['Entry'];else if(/senior/i.test(v))st.f.lv=['Senior','Lead'];
   else if(['Engineering','Product','Design','Data','AI & ML','Sales & growth'].map(function(x){return x.toLowerCase()}).indexOf(v.toLowerCase())>=0)st.f.f=[v.replace('growth','Growth')];else st.q=v.toLowerCase().replace(/ & /,' ');
   sync();render();e.preventDefault();bar.scrollIntoView({behavior:'smooth'});return;}
  if(t.closest('[data-more]')){st.show+=8;render();return;}
  if(t.closest('[data-reset]')||t.closest('[data-resetall]')){reset();render();return;}
  var dd=t.closest('.jb-dd');document.querySelectorAll('.jb-dd').forEach(function(d){if(d!==dd){d.querySelector('.jb-menu').hidden=true;d.querySelector('.jb-pill').setAttribute('aria-expanded','false')}});
  if(dd&&t.closest('.jb-pill')){var m=dd.querySelector('.jb-menu');m.hidden=!m.hidden;t.closest('.jb-pill').setAttribute('aria-expanded',String(!m.hidden));}
  if(c=t.closest('[data-ddclear]')){var d=c.closest('.jb-dd');st.f[d.dataset.dd]=[];sync();render();}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSheet();document.querySelectorAll('.jb-menu').forEach(function(m){m.hidden=true})}var c=e.target.closest&&e.target.closest('.jb-card');if(c&&(e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();open(c.dataset.open);}});
 document.querySelectorAll('.jb-dd input').forEach(function(i){i.addEventListener('change',function(){var d=i.closest('.jb-dd');st.f[d.dataset.dd]=[].map.call(d.querySelectorAll('input:checked'),function(x){return x.value});st.show=8;sync();render();})});
 function sync(){document.querySelectorAll('.jb-dd').forEach(function(d){var v=st.f[d.dataset.dd]||[];d.querySelectorAll('input').forEach(function(i){i.checked=v.indexOf(i.value)>=0});d.classList.toggle('act',v.length>0);d.querySelector('[data-ddv]').textContent=v.length?' · '+v.length:'';});
  var f=document.querySelector('[data-jbsearch]');f.q.value=st.q;f.loc.value=st.loc;}
 function reset(quiet){st.q='';st.loc='';st.f={};st.show=8;if(!quiet)sync();}
 var f=document.querySelector('[data-jbsearch]'),tm;f.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){st.q=f.q.value.trim().toLowerCase();st.loc=f.loc.value.trim().toLowerCase();st.show=8;render();},180)});
 document.querySelector('[data-sort]').addEventListener('change',function(){st.sort=this.value;render()});
 var h=location.hash.slice(1);if(h&&J.some(function(j){return j.id===h}))sel=h;render();}

/* ===== Explore companies ===== */
var C=window.JB_CO;if(C){var hearts=store.get('jb_hearts'),xs={q:'',ind:'',country:'',pay:false,hire:true,sort:'most'};
 function cover(c,h){var b=c.col;return '<div class="jb-cv" style="background:linear-gradient(135deg,'+b[0]+','+b[1]+')'+(h?';height:'+h+'px':'')+'"><b>'+esc(c.n)+'</b><small>'+esc(c.hq)+' • '+esc(c.ind)+'</small></div>'}
 function heart(c){return '<button type="button" class="jb-heart'+(hearts[c.id]?' on':'')+'" data-heart="'+c.id+'" aria-pressed="'+(!!hearts[c.id])+'" aria-label="Follow '+esc(c.n)+'">'+HT+'</button>'}
 function cc(c){return '<article class="jb-cc" data-co="'+c.id+'" tabindex="0" aria-label="'+esc(c.n)+'">'+heart(c)+cover(c)+'<div class="jb-cb"><p>'+esc(c.tag)+'</p><div class="s"><span>'+c.pay+'% show pay</span><span>★ '+c.rt+'</span><span>Replies in ~'+c.reply+'h</span></div><span class="o">'+c.open+' open role'+(c.open===1?'':'s')+' →</span></div></article>'}
 var fe=document.querySelector('[data-feat]'),feats=C.slice().sort(function(a,b){return b.rt-a.rt}).slice(0,6);
 fe.innerHTML=feats.map(function(c){return '<article class="jb-fc" data-co="'+c.id+'" tabindex="0" aria-label="'+esc(c.n)+'"><div class="bg" style="background:linear-gradient(135deg,'+c.col[0]+','+c.col[1]+')"><i style="width:260px;height:260px;right:-60px;top:-80px"></i><i style="width:140px;height:140px;right:120px;bottom:-60px;opacity:.18"></i></div><span class="big">'+esc(c.n[0])+'</span>'+heart(c)+'<h3>'+esc(c.n)+'</h3><p>'+esc(c.hq)+' • '+esc(c.ind)+'</p><em>'+c.open+' open roles</em></article>'}).join('');
 var dots=document.querySelector('[data-dots]');dots.innerHTML=feats.map(function(_,i){return '<button type="button" aria-label="Go to slide '+(i+1)+'" data-dot="'+i+'"></button>'}).join('');
 function cur(){var w=fe.querySelector('.jb-fc').offsetWidth+18;return Math.round(fe.scrollLeft/w)}function upd(){var i=cur();dots.querySelectorAll('button').forEach(function(b,k){b.classList.toggle('on',k===i)})}upd();fe.addEventListener('scroll',function(){requestAnimationFrame(upd)});
 function goSlide(i){var w=fe.querySelector('.jb-fc').offsetWidth+18;fe.scrollTo({left:Math.max(0,i)*w,behavior:'smooth'})}
 var auto=setInterval(function(){if(document.hidden)return;var i=cur()+1;goSlide(i>feats.length-2?0:i)},5000);fe.addEventListener('pointerenter',function(){clearInterval(auto)});
 var rowsD={most:C.slice().sort(function(a,b){return b.open-a.open}),pay:C.filter(function(c){return c.pay>=60}).sort(function(a,b){return b.pay-a.pay}),new:C.filter(function(c){return c.joined<=60}).sort(function(a,b){return a.joined-b.joined})};
 document.querySelectorAll('[data-row]').forEach(function(r){r.innerHTML=rowsD[r.dataset.row].slice(0,3).map(cc).join('')});
 function renderAll(){var r=C.filter(function(c){if(xs.ind&&c.ind!==xs.ind)return false;if(xs.country&&c.country!==xs.country)return false;if(xs.pay&&c.pay<50)return false;if(xs.hire&&!c.open)return false;
  if(xs.q){var h=(c.n+' '+c.ind+' '+c.hq+' '+c.tag).toLowerCase();if(h.indexOf(xs.q)<0)return false;}return true;});
  var S={most:function(a,b){return b.open-a.open},rated:function(a,b){return b.rt-a.rt},reply:function(a,b){return a.reply-b.reply},new:function(a,b){return a.joined-b.joined},az:function(a,b){return a.n.localeCompare(b.n)}};r.sort(S[xs.sort]);
  document.querySelector('[data-all]').innerHTML=r.map(cc).join('');document.querySelector('[data-xnone]').hidden=r.length>0;document.querySelector('[data-xfound]').textContent=r.length+' found';window.ScrollTrigger&&ScrollTrigger.refresh();}
 document.querySelectorAll('[data-ind]').forEach(function(b){b.addEventListener('click',function(){xs.ind=b.dataset.ind;document.querySelectorAll('[data-ind]').forEach(function(x){x.classList.toggle('on',x===b)});renderAll();})});
 document.querySelector('[data-country]').addEventListener('change',function(){xs.country=this.value;renderAll()});document.querySelector('[data-xsort]').addEventListener('change',function(){xs.sort=this.value;renderAll()});
 document.querySelector('[data-paytg]').addEventListener('change',function(){xs.pay=this.checked;renderAll()});document.querySelector('[data-hiretg]').addEventListener('change',function(){xs.hire=this.checked;renderAll()});
 var xi=document.querySelector('[data-xsearch] input');xi.addEventListener('input',function(){xs.q=xi.value.trim().toLowerCase();renderAll();if(xs.q)document.getElementById('all').scrollIntoView({behavior:'smooth',block:'start'})});
 function modal(id){var c=C.filter(function(x){return x.id===id})[0];if(!c||!window.CAV)return;var imgs=['p1','p6','t2','p5'];
  CAV.openModal('<div class="jb-cm">'+cover(c,170)+'<p style="color:#3B4A3D">'+esc(c.tag)+'. Team of '+esc(c.size)+' people, headquartered in '+esc(c.hq)+'.</p><div class="jb-meta"><span class="jb-tag">★ '+c.rt+' rating</span><span class="jb-tag">Replies in ~'+c.reply+'h</span><span class="jb-tag">'+c.pay+'% of roles show pay</span></div>'
  +'<h4>Meet the team</h4><div class="jb-team">'+imgs.map(function(i){return '<img src="img/'+i+'.jpg" alt="">'}).join('')+'</div><h4>Open roles</h4><div class="jb-roles">'+(c.roles.length?c.roles.map(function(r){return '<a href="jobs.html#'+r.id+'"><span><b>'+esc(r.t)+'</b><br><small>'+esc(r.loc)+' · '+esc(r.mode)+'</small></span><small>'+esc(r.pay||'Salary not listed')+'</small></a>'}).join(''):'<p>No open roles right now.</p>')+'</div>'
  +'<div class="btns" style="margin-top:18px"><a class="btn g" href="jobs.html">See all jobs</a>'+'<button type="button" class="btn o" data-heart="'+c.id+'">'+(hearts[c.id]?'Following':'Follow company')+'</button></div><p style="font-size:12.5px;color:#8A968B;margin-top:12px">Sample company shown for illustration.</p></div>');}
 document.addEventListener('click',function(e){var t=e.target,c;
  if(c=t.closest('[data-heart]')){e.stopPropagation();var id=c.dataset.heart;hearts[id]=!hearts[id];if(!hearts[id])delete hearts[id];store.set('jb_hearts',hearts);document.querySelectorAll('.jb-heart[data-heart="'+id+'"]').forEach(function(b){b.classList.toggle('on',!!hearts[id]);b.setAttribute('aria-pressed',!!hearts[id])});if(!c.classList.contains('jb-heart'))c.textContent=hearts[id]?'Following':'Follow company';toast(hearts[id]?'Following. We’ll tell you when they post a role.':'Unfollowed');return;}
  if(c=t.closest('[data-co]')){modal(c.dataset.co);return;}
  if(c=t.closest('[data-fx]')){goSlide(cur()+(+c.dataset.fx));clearInterval(auto);return;}if(c=t.closest('[data-dot]')){goSlide(+c.dataset.dot);clearInterval(auto);return;}
  if(c=t.closest('[data-showme]')){var k=c.dataset.showme;xs.sort=k==='most'?'most':k==='new'?'new':'most';xs.pay=k==='pay';document.querySelector('[data-paytg]').checked=xs.pay;document.querySelector('[data-xsort]').value=xs.sort;renderAll();document.getElementById('all').scrollIntoView({behavior:'smooth'});return;}
  if(t.closest('[data-xclear]')){xs={q:'',ind:'',country:'',pay:false,hire:true,sort:'most'};xi.value='';document.querySelectorAll('[data-ind]').forEach(function(x,i){x.classList.toggle('on',i===0)});document.querySelector('[data-country]').value='';document.querySelector('[data-paytg]').checked=false;document.querySelector('[data-hiretg]').checked=true;renderAll();}});
 document.addEventListener('keydown',function(e){var c=e.target.closest&&e.target.closest('[data-co]');if(c&&e.target===c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();modal(c.dataset.co);}});
 renderAll();var h=location.hash.slice(1);if(h&&C.some(function(c){return c.id===h}))setTimeout(function(){modal(h)},400);}

/* ===== For companies ===== */
document.querySelectorAll('[data-jbill]').forEach(function(b){b.addEventListener('click',function(){var y=b.dataset.jbill==='y';document.querySelectorAll('[data-jbill]').forEach(function(x){x.classList.toggle('on',x===b)});
 document.querySelectorAll('.jb-plan [data-pm]').forEach(function(p){p.textContent='$'+(y?p.dataset.py:p.dataset.pm)});})});
var dm=document.querySelector('[data-demo]');if(dm)dm.addEventListener('submit',function(e){e.preventDefault();var bad=null;dm.querySelectorAll('input[required]').forEach(function(i){var ok=i.value.trim()&&(i.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value));i.classList.toggle('bad',!ok);i.setAttribute('aria-invalid',String(!ok));if(!ok&&!bad)bad=i;});
 if(bad){bad.focus();return;}dm.querySelector('[data-demodone]').hidden=false;dm.querySelector('button[type=submit]').disabled=true;});
})();

/* END jobboard */
/* BEGIN footer8 */

/* END footer8 */
/* BEGIN accent-yellow */

/* END accent-yellow */
/* BEGIN opt-spacing */

/* END opt-spacing */
/* BEGIN find-work */

/* END find-work */
/* BEGIN opt-buttons */

/* END opt-buttons */
/* BEGIN balance-grids */
(function(){var SEL='.grid.g3,.grid.g4,.grid.g2,.bento,.fl-steps,.wk-nodes,.ff-tools,.wk-feat';
function cols(g){return getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length}
function reset(g){if(!g.dataset.bal)return;g.style.gridTemplateColumns='';[].forEach.call(g.children,function(c){c.style.removeProperty('grid-column');if(c.dataset.gc)c.style.gridColumn=c.dataset.gc;});delete g.dataset.bal;}
function balance(){document.querySelectorAll(SEL).forEach(function(g){reset(g);if(getComputedStyle(g).display!=='grid')return;
 var kids=[].filter.call(g.children,function(c){return c.offsetParent!==null&&getComputedStyle(c).position!=='absolute'});if(kids.length<3)return;
 var rows={};kids.forEach(function(k){var t=Math.round(k.offsetTop);(rows[t]=rows[t]||[]).push(k)});var keys=Object.keys(rows).map(Number).sort(function(a,b){return a-b});if(keys.length<2)return;
 var first=rows[keys[0]].length,last=rows[keys[keys.length-1]];if(last.length>=first)return;
 kids.forEach(function(c){if(c.dataset.gc===undefined)c.dataset.gc=c.style.gridColumn||''});g.dataset.bal='1';
 var c=cols(g);
 if(g.classList.contains('bento')){ if(last.length===1){last[0].style.setProperty('grid-column','1 / -1','important');} else {var span=Math.floor(c/last.length);last.forEach(function(k){k.style.setProperty('grid-column','span '+span,'important')})} return;}
 var uniform=kids.every(function(k){var s=getComputedStyle(k);return s.gridColumnEnd==='auto'||s.gridColumnEnd==='span 1'});if(!uniform||c<2)return;
 g.style.gridTemplateColumns='repeat('+(c*2)+',minmax(0,1fr))';kids.forEach(function(k){k.style.gridColumn='span 2'});
 var start=(c-last.length)+1;last.forEach(function(k,i){k.style.gridColumn=(start+i*2)+' / span 2'});});
 window.ScrollTrigger&&ScrollTrigger.refresh();}
var t;function later(){clearTimeout(t);t=setTimeout(balance,120)}
if(document.readyState!=='loading')balance();else document.addEventListener('DOMContentLoaded',balance);
addEventListener('load',balance);addEventListener('resize',later);
window.CAVbalance=balance;})();
/* END balance-grids */
/* BEGIN green-hover */

/* END green-hover */
/* BEGIN profile */

(function(){var root=document.querySelector('[data-pf]');if(!root||!window.PF)return;
var D=window.PF,q=new URLSearchParams(location.search),id=q.get('id');if(!D[id])id=Object.keys(D)[0];var p=D[id];
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ini(n){return n.split(' ').map(function(w){return w[0]}).join('').slice(0,2)}
function av(x,cls){return x.img?'<img src="img/'+x.img+'.jpg" alt="'+e(x.n)+'"'+(cls?' class="'+cls+'"':'')+'>':'<span class="pf-in">'+ini(x.n)+'</span>'}
var CK='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
var SH='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
var PIN='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
var CAL='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
var MSG='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
var first=p.n.split(' ')[0],now=/now/i.test(p.av),tab='packages';
var tm=JSON.stringify({n:p.n,r:p.r,cat:p.cat,skills:p.sk.slice(0,3),rate:'$'+p.rate+'/hr',avail:p.av}).replace(/"/g,'&quot;');
document.title=p.n+' · '+p.r+' — Cavaliers OS';var cr=document.querySelector('[data-pfcrumb]');if(cr)cr.textContent=p.n;
function sec(){if(tab==='packages')return '<div class="pf-pk">'+p.pk.map(function(k,i){return '<div class="pf-p"><small>'+['Basic','Standard','Premium'][i]+'</small><b>'+e(k.t)+'</b><p>'+e(k.d)+'</p><div class="pf-pr"><strong>$'+k.price.toLocaleString()+'</strong><span>'+k.days+' day'+(k.days>1?'s':'')+'</span></div><button type="button" class="pf-b" data-pfhire="'+i+'">Select</button></div>'}).join('')+'</div>';
 if(tab==='portfolio')return '<div class="pf-pt">'+p.port.map(function(w){return '<div class="pf-w"><div class="th"></div><div class="b"><b>'+e(w.t)+'</b><small>'+e(w.c)+'</small><div class="pf-tg">'+w.tags.map(function(t){return '<i>'+e(t)+'</i>'}).join('')+'</div></div></div>'}).join('')+'</div>';
 if(tab==='reviews')return '<div class="pf-rv">'+p.rev.map(function(r){return '<div class="pf-r"><div class="st">★★★★★ <span style="color:#0B5224;letter-spacing:0;font-weight:600">'+r.s.toFixed(1)+'</span></div><p>“'+e(r.q)+'”</p><footer><b>'+e(r.who)+'</b>, '+e(r.co)+'</footer></div>'}).join('')+'</div>';
 return '<div class="pf-hi">'+p.hist.map(function(x){return '<div><span><b>'+e(x.t)+'</b><small>'+e(x.co)+'</small></span><small>'+x.y+'</small></div>'}).join('')+'</div>';}
var sim=Object.keys(D).filter(function(k){return k!==id&&D[k].cat===p.cat}).concat(Object.keys(D).filter(function(k){return k!==id&&D[k].cat!==p.cat})).filter(function(k,i,a){return a.indexOf(k)===i}).slice(0,3);
function render(){root.innerHTML=
 '<div class="pf-c pf-hd"><div class="pf-who"><div class="pf-av">'+av(p)+'<i class="'+(now?'':'off')+'" title="'+(now?'Online':'Offline')+'"></i></div><div style="min-width:0"><div class="pf-nm"><h1>'+e(p.n)+'</h1>'+(p.vt?'<span class="pf-bd">'+CK+' Verified</span>':'')+'<span class="pf-st'+(now?'':' wait')+'">'+e(p.av)+'</span></div>'
 +'<div class="pf-role">'+e(p.r)+'</div><div class="pf-sub"><span class="pf-lv">'+e(p.lv)+'</span><span>'+PIN+e(p.city+(p.country?', '+p.country:''))+'</span>'+(p.vt?'<span class="pf-id">'+SH+' ID verified</span>':'')+'</div></div></div>'
 +'<div class="pf-act"><div class="pf-rate"><small>Hourly rate</small><b>$'+p.rate+'/hr</b></div><div class="pf-btns"><button type="button" class="pf-b g" data-pfmsg>'+MSG+' Message</button><button type="button" class="pf-b" data-pfhire>Hire</button></div><button type="button" class="pf-b y" data-pfbook>'+CAL+' Book a call</button></div></div>'
 +'<div class="pf-stats">'+[['Rating',p.rt.toFixed(1)+' ★'],['Completed jobs',p.jobs],['Location',p.city==='Remote'?'Remote':p.city],['Availability',p.type],['Languages',p.lang.join(', ')],['Response',p.resp]].map(function(s){return '<div class="pf-s"><small>'+s[0]+'</small><b title="'+e(s[1])+'">'+e(s[1])+'</b></div>'}).join('')+'</div>'
 +'<div class="pf-g"><div class="pf-col"><div class="pf-c"><h2>About</h2><p>'+e(p.about)+'</p></div>'
 +'<div class="pf-c"><div class="pf-tabs" role="tablist">'+[['packages','Service packages'],['portfolio','Portfolio'],['reviews','Reviews ('+p.rev.length+')'],['history','Work history']].map(function(t){return '<button type="button" role="tab" aria-selected="'+(tab===t[0])+'" class="'+(tab===t[0]?'on':'')+'" data-pftab="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div><div data-pfsec>'+sec()+'</div></div></div>'
 +'<div class="pf-col"><div class="pf-c"><h2>Intro video</h2><button type="button" class="pf-vid" data-pfvid aria-label="Play intro video">'+av(p)+'<span>▶</span><em>1:02</em></button></div>'
 +'<div class="pf-c"><h2>Skills</h2><div class="pf-sk">'+p.sk.map(function(s){return '<span>'+e(s)+'</span>'}).join('')+'</div></div>'
 +'<div class="pf-c"><h2>Verification</h2><div class="pf-ver">'+[['Identity',p.vt],['Portfolio review',1],['Live work trial',p.vt],['Reference check',p.vt]].map(function(v){return '<div><i class="'+(v[1]?'':'no')+'">'+(v[1]?CK:'–')+'</i>'+v[0]+(v[1]?'':' <small style="color:#8A8A7A">· pending</small>')+'</div>'}).join('')+'</div></div>'
 +'<div class="pf-c"><h2>Actions</h2><div class="pf-acts"><button type="button" class="pf-b g" data-pfmsg>Send message</button><button type="button" class="pf-b" data-tmatch data-tm="'+tm+'">Invite to job</button></div></div>'
 +'<div class="pf-c"><h2>Similar freelancers</h2><div class="pf-sim">'+sim.map(function(k){var x=D[k];return '<a href="freelancer.html?id='+k+'">'+av(x)+'<span><b>'+e(x.n)+'</b><small>'+e(x.r)+'</small></span><em>$'+x.rate+'</em></a>'}).join('')+'</div></div></div></div>'
 +'<p class="pf-note">Sample profile shown for illustration.</p>';}
render();
function md(h){window.CAV.openModal('<div class="pf-md">'+h+'</div>')}
function close(){window.CAV.closeModal&&window.CAV.closeModal()}
var slot=null,day=null;
document.addEventListener('click',function(ev){var t=ev.target,c;
 if(c=t.closest('[data-pftab]')){tab=c.dataset.pftab;render();var b=root.querySelector('[data-pftab="'+tab+'"]');b&&b.focus();return;}
 if(t.closest('[data-pfmsg]')){md('<h3>Message '+e(first)+'</h3><p class="l">Usually replies in '+p.resp.replace('≈ ','about ')+'.</p><form data-pfform="msg" novalidate><label for="pfm">Your message</label><textarea id="pfm" placeholder="Hi '+e(first)+', I have a project that needs…"></textarea><div class="err"></div><div class="ft"><button type="button" class="pf-b" data-pfclose>Cancel</button><button class="pf-b g" type="submit">Send message</button></div></form>');return;}
 if(c=t.closest('[data-pfhire]')){var k=c.dataset.pfhire,pk=k?p.pk[+k]:null;md('<h3>Hire '+e(first)+'</h3><p class="l">Send an offer. Payment is held safely and only released when you approve each milestone.</p><form data-pfform="hire" novalidate><label for="pft">Contract title</label><input id="pft" value="'+e(pk?pk.t:'')+'" placeholder="e.g. '+e(p.port[0].t)+'"><div class="row"><div><label for="pfy">Contract type</label><select id="pfy"><option'+(pk?' selected':'')+'>Fixed price</option><option'+(pk?'':' selected')+'>Hourly ($'+p.rate+'/hr)</option></select></div><div><label for="pfa">'+(pk?'Budget (USD)':'Weekly hours')+'</label><input id="pfa" inputmode="numeric" value="'+(pk?pk.price:20)+'"></div></div><label for="pfd">Describe the work</label><textarea id="pfd">'+e(pk?pk.d:'')+'</textarea><div class="err"></div><div class="ft"><button type="button" class="pf-b" data-pfclose>Cancel</button><button class="pf-b g" type="submit">Send offer</button></div></form>');return;}
 if(t.closest('[data-pfbook]')){slot=null;day=0;var d=new Date(),days=[];for(var i=1;days.length<5;i++){var x=new Date(d.getTime()+i*864e5);if(x.getDay()%6)days.push(x)}
  md('<h3>Book a call with '+e(first)+'</h3><p class="l">A free 20-minute intro call. Times shown in your time zone.</p><label>Day</label><div class="pf-days">'+days.map(function(x,i){return '<button type="button" data-pfday="'+i+'" class="'+(i?'':'on')+'">'+x.toLocaleDateString('en-GB',{weekday:'short'})+'<b>'+x.getDate()+'</b></button>'}).join('')+'</div><label>Time</label><div class="pf-sl">'+['9:00','10:30','12:00','14:00','15:30','17:00'].map(function(s){return '<button type="button" data-pfslot="'+s+'">'+s+'</button>'}).join('')+'</div><div class="err"></div><div class="ft"><button type="button" class="pf-b" data-pfclose>Cancel</button><button type="button" class="pf-b g" data-pfconf>Confirm booking</button></div>');
  window.PFD=days;return;}
 if(c=t.closest('[data-pfday]')){day=+c.dataset.pfday;document.querySelectorAll('[data-pfday]').forEach(function(b){b.classList.toggle('on',b===c)});return;}
 if(c=t.closest('[data-pfslot]')){slot=c.dataset.pfslot;document.querySelectorAll('[data-pfslot]').forEach(function(b){b.classList.toggle('on',b===c)});return;}
 if(t.closest('[data-pfconf]')){if(!slot){document.querySelector('#modal .err').textContent='Choose a time first.';return;}close();window.CAV.toast('Call booked with '+first+': '+window.PFD[day].toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'})+' at '+slot);return;}
 if(t.closest('[data-pfclose]')){close();return;}
 if(t.closest('[data-pfvid]')){md('<div class="pf-vid" style="cursor:default">'+av(p)+'<span>▶</span></div><h3 style="margin-top:16px">'+e(p.n)+' · intro</h3><p class="l">Every vetted profile has a short intro video where the freelancer explains how they work. Sample video shown.</p>');return;}
});
document.addEventListener('submit',function(ev){var f=ev.target.closest('[data-pfform]');if(!f)return;ev.preventDefault();var er=f.querySelector('.err');
 if(f.dataset.pfform==='msg'){var v=f.querySelector('textarea').value.trim();if(v.length<10){er.textContent='Write a little more so '+first+' knows what you need.';return;}close();window.CAV.toast('Message sent to '+first);}
 else{if(!f.querySelector('#pft').value.trim()){er.textContent='Add a contract title.';return;}if(!(+f.querySelector('#pfa').value>0)){er.textContent='Enter a number above 0.';return;}close();window.CAV.toast('Offer sent to '+first+'. You’ll hear back within '+p.resp.replace('≈ ',''));}});
})();

/* END profile */
/* BEGIN ai-pricing */

(function(){if(!document.querySelector('.aip-scope,.aip-pks,.aip-tabs'))return;
function q(s,r){return (r||document).querySelector(s)}function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function md(h){window.CAV&&CAV.openModal('<div class="aip-md">'+h+'</div>')}function close(){window.CAV&&CAV.closeModal&&CAV.closeModal()}
var bill='m';
function setBill(v){bill=v;qa('[data-aipb]').forEach(function(b){var on=b.dataset.aipb===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});qa('[data-m][data-y]').forEach(function(x){if(x.closest('.aip-scope'))x.textContent=x.dataset[v]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
document.addEventListener('click',function(ev){var t=ev.target,c;
 if(c=t.closest('[data-aipb]')){setBill(c.dataset.aipb);return;}
 if(c=t.closest('[data-aipmore]')){var ul=c.previousElementSibling,o=!ul.classList.contains('open');ul.classList.toggle('open',o);c.setAttribute('aria-expanded',o);c.textContent=o?'Show fewer':'Show all '+ul.children.length+' tools';return;}
 if(c=t.closest('[data-aippick]')){var k=c.dataset.aippick;qa('[data-aippick]').forEach(function(b){var on=b===c;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});qa('[data-aippp]').forEach(function(p){p.hidden=p.dataset.aippp!==k});setBill(bill);
  var pn=q('#plans');if(pn){var y=pn.getBoundingClientRect().top+scrollY-100;window.lenis?lenis.scrollTo(y):scrollTo({top:y,behavior:'smooth'})}history.replaceState(null,'','#'+k);return;}
 if(c=t.closest('[data-aiptab]')){var k2=c.dataset.aiptab,box=c.closest('section');qa('[data-aiptab]',box).forEach(function(b){var on=b===c;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});qa('[data-aippan]',box).forEach(function(p){p.hidden=p.dataset.aippan!==k2});return;}
 if(c=t.closest('[data-aippro]')){ev.preventDefault();var n=c.dataset.aippro,suite=/Suite/.test(n),jo=!!c.dataset.jm,m=c.dataset.jm||(suite?'$29':'$9'),y=c.dataset.jy||(suite?'$278.40':'$86.40');
  md('<h3>'+(jo?'Get '+esc(n):suite?'Get the Complete Suite':'Get '+esc(n)+' Pro')+'</h3><p class="l">'+(jo?'Choose how you’d like to pay. Your monthly allowances reset every month.':'5 uses of every '+(suite?'AI career tool across all six categories':'tool in this category')+', every month.')+'</p><form data-aipform="pro" novalidate><label for="aipb">Billing</label><select id="aipb"><option value="m"'+(bill==='m'?' selected':'')+'>Monthly · '+m+'/month</option><option value="y"'+(bill==='y'?' selected':'')+'>Yearly · '+y+'/year (save 20%)</option></select><label for="aipe">Email</label><input id="aipe" type="email" autocomplete="email" placeholder="you@example.com"><div class="err"></div><div class="ft"><button type="button" class="aip-b o" data-aipclose>Cancel</button><button class="aip-b y" type="submit">Continue</button></div></form>');return;}
 if(c=t.closest('[data-aipcustom]')){var n2=c.dataset.aipcustom;md('<h3>Build my plan</h3><p class="l">Tell us what you need for '+esc(n2)+' and we’ll come back with a tailored plan.</p><form data-aipform="custom" novalidate><label for="aipn">Name</label><input id="aipn" autocomplete="name"><label for="aipe2">Email</label><input id="aipe2" type="email" autocomplete="email"><label for="aipw">I’m buying for</label><select id="aipw"><option>Myself</option><option>A team or organisation</option><option>An academy or career centre</option></select><label for="aipm">What do you need?</label><textarea id="aipm" placeholder="e.g. higher limits, human résumé review, 40 student seats"></textarea><div class="err"></div><div class="ft"><button type="button" class="aip-b o" data-aipclose>Cancel</button><button class="aip-b y" type="submit">Send request</button></div></form>');return;}
 if(t.closest('[data-aipclose]')){close();return;}
});
document.addEventListener('submit',function(ev){var f=ev.target.closest('[data-aipform]');if(!f)return;ev.preventDefault();var er=q('.err',f),em=q('input[type=email]',f).value.trim();
 if(f.dataset.aipform==='custom'&&!q('#aipn',f).value.trim()){er.textContent='Please add your name.';return;}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.textContent='Enter a valid email address.';return;}
 close();if(f.dataset.aipform==='pro'){CAV.toast('Almost there. Create your account to finish checkout.');setTimeout(function(){location.href='get-started.html'},1200)}else CAV.toast('Thanks. We’ll be in touch with a tailored plan.');});
var h=location.hash.slice(1),b=h&&q('[data-aippick="'+h+'"]');if(b)setTimeout(function(){b.click()},300);
})();

/* END ai-pricing */
/* BEGIN job-os-pricing */

(function(){var box=document.getElementById('custom-job-os');if(!box)return;var ty='Academy';
function upd(){var sz=box.querySelector('#jossz').value,ch=[].slice.call(box.querySelectorAll('.jos-so input:checked')).map(function(i){return i.value});
 box.querySelector('[data-jossum]').textContent=ty+' · '+sz+' job seekers';box.querySelector('[data-josn]').textContent=ch.length+' solution'+(ch.length===1?'':'s')+' selected';
 box.querySelector('[data-josli]').innerHTML=ch.map(function(c){return '<li>'+c.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</li>'}).join('');return ch}
box.addEventListener('click',function(e){var b=e.target.closest('[data-josty]');if(b){ty=b.dataset.josty;[].forEach.call(box.querySelectorAll('[data-josty]'),function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});upd();}
 if(e.target.closest('[data-josreq]')){var ch=upd();if(!ch.length){CAV.toast('Choose at least one solution first.');return;}
  CAV.openModal('<div class="aip-md"><h3>Request custom pricing</h3><p class="l">'+box.querySelector('[data-jossum]').textContent+' · '+ch.length+' solutions</p><form data-aipform="custom" novalidate><label for="aipn">Name</label><input id="aipn" autocomplete="name"><label for="aipe2">Work email</label><input id="aipe2" type="email" autocomplete="email"><label for="aipm">Anything else we should know?</label><textarea id="aipm"></textarea><div class="err"></div><div class="ft"><button type="button" class="aip-b o" data-aipclose>Cancel</button><button class="aip-b y" type="submit">Send request</button></div></form></div>');}});
box.addEventListener('change',upd);upd();})();

/* END job-os-pricing */
/* BEGIN nav-pro */

/* END nav-pro */
/* BEGIN tilt3d */

(function(){if(window.__t3)return;window.__t3=1;
var SEL='.card,.tcard,.aip-c,.aip-pk,.aip-hw,.aip-tt,.pf-s,.pf-p,.pf-w,.pf-r,.fl-cat,.fl-way,.fl-st,.stat,.jb-plan,.wk-tier,.ip-plan,.wk-jc,.fc-card,.fw-card,.ws-c,.svc,.hp-c,.sb-c,.stc,.cc-p,.jb-co,.jb-ex,.ip-n,.rg-goal,.sl-card,.box,[data-name^="Network —"],[data-name^="Trust —"],[data-name^="Audience CTA"]',cur=null,st=null,raf=0;
var WM=new WeakMap(),SKIP='.acc-i,.acc,a[data-name^="Button"],.btn,button,.hp-btn,.aip-b,.pf-b,header,nav,footer,.mega,#mega,#modal,[data-notilt],.dk,.ft-c,.drawer,.jb-sheet,.jb-menu,.ap-accm,.tdesk,[role=dialog]';
function card(el){if(!el||el.nodeType!==1)return false;if(WM.has(el))return WM.get(el);var r=false;
 try{var t=el.tagName;if(!/^(BUTTON|INPUT|SELECT|TEXTAREA|IMG|SVG|PATH|LABEL|SECTION|BODY|HTML|MAIN|FORM|TABLE|TR|TD|UL|LI|SPAN|B|I|P|H1|H2|H3|H4|SMALL|EM|STRONG)$/.test(t)&&!el.closest(SKIP)){
  var cs=getComputedStyle(el),w=el.offsetWidth,h=el.offsetHeight,rad=parseFloat(cs.borderTopLeftRadius)||0;
  if(w>=130&&w<=1320&&h>=80&&h<=760&&rad>=12&&cs.display.indexOf('inline')<0&&!(cs.animationName&&cs.animationName!=='none')){
   var bg=cs.backgroundColor,hasBg=bg&&bg!=='transparent'&&!/rgba\([^)]*,\s*0\)$/.test(bg)||cs.backgroundImage!=='none',bd=parseFloat(cs.borderTopWidth)>0,sh=cs.boxShadow&&cs.boxShadow!=='none';
   if((hasBg||bd||sh)&&!el.querySelector('input,textarea,select,section'))r=true}}}catch(_){r=false}
 WM.set(el,r);return r}
function find(t){if(!t||!t.closest)return null;var el=t.closest(SEL);if(el&&!el.closest(SKIP))return el;for(var n=t,k=0;n&&k<8;n=n.parentElement,k++){if(card(n))return n}return null}
function ok(el){return !!el}
function start(el){var cs=getComputedStyle(el);if(cs.position==='static')el.style.position='relative';
 
 var w=el.offsetWidth,m=Math.max(2.5,Math.min(12,15-w/80));
 var tp=cs.transitionProperty.split(','),td=cs.transitionDuration.split(','),tf=cs.transitionTimingFunction.split(','),tdl=cs.transitionDelay.split(','),P=[],D=[],F=[],L=[];
 tp.forEach(function(p,i){p=p.trim();var add=p==='all'?['background-color','border-color','color','box-shadow','opacity']:p==='transform'||p==='translate'||p==='rotate'?[]:[p];add.forEach(function(a){P.push(a);D.push(td[i%td.length]);F.push(tf[i%tf.length]);L.push(tdl[i%tdl.length])})});
 var otr=el.style.transition;el.style.transition=P.length?P.map(function(p,i){return p+' '+D[i]+' '+F[i]+' '+L[i]}).join(','):'none';
 st={el:el,orig:el.style.transform,otr:otr,m:m,rx:0,ry:0,ty:0,trx:0,try_:0,tty:-8,live:true};el.classList.add('t3-on');if(!raf)raf=requestAnimationFrame(tick)}
function tick(){raf=0;if(!st)return;var s=st;s.rx+=(s.trx-s.rx)*.14;s.ry+=(s.try_-s.ry)*.14;s.ty+=(s.tty-s.ty)*.14;
 s.el.style.transform='perspective(1000px) rotateX('+s.rx.toFixed(2)+'deg) rotateY('+s.ry.toFixed(2)+'deg) translateY('+s.ty.toFixed(2)+'px)';
 var done=!s.live&&Math.abs(s.rx)<.05&&Math.abs(s.ry)<.05&&Math.abs(s.ty)<.05;
 if(done){s.el.style.transform=s.orig;s.el.style.transition=s.otr;s.el.classList.remove('t3-on');if(st===s)st=null;return}
 raf=requestAnimationFrame(tick)}
function end(){if(!st)return;st.live=false;st.trx=0;st.try_=0;st.tty=0;if(!raf)raf=requestAnimationFrame(tick)}
document.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var el=find(e.target);
 if(el!==cur){if(cur){end()}cur=el;if(el){if(st&&st.el!==el){st.el.style.transform=st.orig;st.el.style.transition=st.otr;st.el.classList.remove('t3-on');st=null}start(el)}}
 if(!el||!st)return;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 st.try_=(x-.5)*2*st.m;st.trx=-(y-.5)*2*st.m;if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
document.addEventListener('pointerleave',function(){cur=null;end()});
addEventListener('blur',function(){cur=null;end()});
})();

/* END tilt3d */
