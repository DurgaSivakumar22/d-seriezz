(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,beh=rm?'auto':'smooth';
const intro=$('#intro'),who=$('#who'),jr=$('#jr'),body=document.body;
const SK={Languages:['Python','C','Java','HTML','CSS'],'AI & ML':['Machine Learning'],Design:['UI/UX Design'],Strengths:['Quick learner','Communication','Problem solving']};
const JN=[['Curiosity','It began with an interest in artificial intelligence and emerging technologies, and in how technology can solve real problems.'],['Engineering','I started my B.Tech in Artificial Intelligence and Data Science at Dhaanish Ahmed Institute of Technology, building skills in Python, Java, C, web basics, machine learning and UI/UX.'],['Next: Internship','I\'m seeking an internship to gain practical experience and enhance my technical expertise. I expect to graduate in 2028.']];
const PJ=[{t:'E-Commerce Complaint Management and Prioritization System',p:'Online stores receive many customer complaints, and the urgent ones need to be handled first.',i:'An academic project that manages customer complaints and prioritizes them so the most important issues are addressed first.',x:'Completed during my B.Tech in AI &amp; Data Science.'}];
let T=[],touring=false,last=null;
const later=(f,ms)=>T.push(setTimeout(f,ms)),clear=()=>{T.forEach(clearTimeout);T=[]};
const go=id=>$(id).scrollIntoView({behavior:beh,block:id==='#hero'?'start':'center'});
// skills
const cats=$('.cats');
function skill(k){$$('.cats button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k));$('#skgrid').innerHTML=SK[k].map((s,i)=>`<div class="card" style="animation-delay:${i*70}ms">${s}</div>`).join('')}
Object.keys(SK).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.dataset.k=k;b.setAttribute('role','tab');b.onclick=()=>skill(k);cats.append(b)});skill('Languages');
// journey
const tabs=$('.tabs');
function chap(i){$$('.tabs button').forEach((b,j)=>b.setAttribute('aria-selected',i===j));const p=$('#jtext');p.style.animation='none';p.offsetWidth;p.style.animation='';p.textContent=JN[i][1]}
JN.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c[0];b.setAttribute('role','tab');b.onclick=()=>chap(i);tabs.append(b)});chap(0);
// projects dialog
const dlg=$('#dlg');
$$('[data-proj]').forEach(b=>b.onclick=()=>{const p=PJ[b.dataset.proj];last=b;$('#dt').textContent=p.t;$('#db').innerHTML=`<h4>THE PROBLEM</h4><p>${p.p}</p><h4>THE IMPLEMENTATION</h4><p>${p.i}</p><h4>CONTEXT</h4><p>${p.x}</p>`;dlg.showModal()});
$('#dx').onclick=()=>dlg.close();dlg.onclose=()=>last&&last.focus();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
// overlays
const show=(el,v)=>el.classList.toggle('hide',!v);
function openWho(){show(who,true);show(intro,false);body.classList.add('lock')}
function pick(p){show(who,false);show(intro,false);body.classList.remove('lock');
 const t={durga:'#hero',recruiter:'#moments',developer:'#projects',designer:'#about'}[p];setTimeout(()=>go(t),150)}
// keep step classes cumulative
function opening(){clear();show(who,false);show(jr,false);show(intro,true);body.classList.add('lock');$('#hero').classList.remove('dim');scrollTo(0,0);intro.className='ov';void intro.offsetWidth;
 ['s1','s2','s3','s4','s5'].forEach((c,i)=>later(()=>intro.classList.add(c),[100,1000,1300,1600,1900][i]))}
$('#playBtn').onclick=openWho;$('#backTitle').onclick=()=>{opening()};
$$('.tiles button').forEach(b=>b.onclick=()=>pick(b.dataset.p));$('#profileBtn').onclick=()=>{stopTour(true);openWho()};
$('#replay').onclick=$('#again').onclick=()=>{stopTour(true);opening();later(()=>{},0)};
// tour
const ex=$('#exitTour');
function stopTour(silent){clear();touring=false;ex.hidden=true;show(jr,false);$('#hero').classList.remove('dim');if(!silent){show(intro,false);show(who,false);body.classList.remove('lock')}}
function tour(){stopTour(true);touring=true;ex.hidden=false;opening();
 const S=(ms,f)=>later(()=>touring&&f(),ms);
 S(2400,()=>{show(intro,false);show(who,true)});
 S(4700,()=>{show(who,false);body.classList.remove('lock');go('#hero')});
 S(6200,()=>{go('#explore');const s=$('#shelf1');s.scrollTo({left:s.scrollWidth,behavior:beh})});
 S(8100,()=>go('#story'));S(9700,()=>go('#moments'));
 S(11500,()=>{go('#skills');skill('Languages')});S(12200,()=>skill('AI & ML'));S(13000,()=>skill('Design'));
 S(13800,()=>{go('#projects');$('#shelf2').scrollTo({left:200,behavior:beh})});
 S(15100,()=>go('#about'));S(16300,()=>{go('#journey');chap(1)});
 S(17600,()=>{go('#picks');const s=$('#shelf3');s.scrollTo({left:s.scrollWidth,behavior:beh})});
 S(18450,()=>go('#end'));S(19800,()=>go('#hero'));
 S(21700,()=>{$('#hero').classList.add('dim');show(jr,true)});
 S(25460,()=>{stopTour();});}
$('#tourBtn').onclick=tour;ex.onclick=()=>stopTour();
addEventListener('keydown',e=>{if(e.key==='Escape'&&touring)stopTour()});
// shelf keyboard
$$('.shelf').forEach(s=>s.addEventListener('keydown',e=>{if(e.key==='ArrowRight')s.scrollBy({left:240,behavior:beh});if(e.key==='ArrowLeft')s.scrollBy({left:-240,behavior:beh})}));
opening();
})();
