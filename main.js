'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const tags = item => `<div class="tags">${item.tags.map(t=>`<span>${t}</span>`).join('')}</div>`;
const repo = (item,full=false) => `<a class="${full?'button dark':'repo'}" aria-label="View ${item.title} on GitHub" title="View repository" href="${item.repo}" target="_blank" rel="noopener noreferrer">${icon('gh-mark')}${full?'View on GitHub':''}</a>`;

const nav = $('#navigation');
const toggle = $('#toggle');
const theme = $('#theme');
const menu = open => {
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  toggle.innerHTML=icon(open?'cross':'menu');
};
toggle.addEventListener('click',()=>menu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{
  if(!e.composedPath().includes(toggle) && nav.classList.contains('open')) menu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) { menu(false); toggle.focus(); }
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('header') && nav.classList.contains('open')) menu(false);
});
const links=all('nav a');
const sections=all('main > section');
let visibleSection;
function currentSection(){
  const active = sections.filter(s=>s.getBoundingClientRect().top <= window.innerHeight*.32).at(-1) || sections[0];
  const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  const id=end && location.hash==='#github'?'github':end?'contact':active.id;
  if(id===visibleSection)return;
  visibleSection=id;
  links.forEach(link=>{
    if(link.hash==='#'+id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);
window.addEventListener('hashchange',currentSection);
function appearance(){
  const isDark=document.documentElement.dataset.theme==='dark';
  theme.innerHTML=icon(isDark?'sun':'moon');
  const label='Switch to '+(isDark?'light':'dark')+' mode';
  theme.title=label;
  theme.setAttribute('aria-label',label);
}
function switchTheme(){
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('vs-appearance',root.dataset.theme)}catch{}
  appearance();
}
appearance();
$('#network').innerHTML=art.network();
if(matchMedia('(prefers-reduced-motion: reduce)').matches) $('.diagram').pauseAnimations();

const details=$('#skill-detail');
$('#tech-list').innerHTML=skillGroups.map(([group,skills])=>`
  <div class="skill-group" role="group" aria-label="${group}">
    <h3>${group}</h3>
    <div>${skills.map(s=>`<button data-skill="${s}" aria-controls="skill-detail">${s}</button>`).join('')}</div>
  </div>`).join('');
function showSkill(skill){
  const matches=portfolioWork.flatMap(item=>{
    const index=item.stages.findIndex(stage=>stage[2].includes(skill));
    return index<0?[]:[{item,index}];
  });
  all('#tech-list button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skill===skill)));
  const evidence=practiceBySkill[skill];
  if(evidence){
    const linked=Array.isArray(evidence);
    details.dataset.practice='true';
    details.innerHTML=`<div class="skill-heading"><h3>${skill}</h3><span>Hands-on experience</span></div>
      <button class="choose-skill">Choose another skill</button>
      ${linked?evidence.map(i=>{
        const [name,stack,copy]=cloudPractice[i];
        return `<a class="example" href="${practiceURL(name)}" target="_blank" rel="noopener noreferrer"><span><strong>${name}</strong><span>${copy}</span></span>${icon('gh-mark')}</a>`;
      }).join(''): `<p class="lab-note">${evidence}</p>`}`;
    return;
  }
  delete details.dataset.practice;
  details.innerHTML=`<div class="skill-heading"><h3>${skill}</h3><span>${matches.length} project${matches.length===1?'':'s'}</span></div>
    <button class="choose-skill">Choose another skill</button>
    ${matches.map(({item,index},i)=>`<button ${i>3?'hidden':''} class="example" data-project="${item.id}" data-stage="${index}" aria-haspopup="dialog">
       <span><strong>${item.title}</strong><span>${item.stages[index][1]}</span></span>
       ${icon('plus')}
    </button>`).join('')}
    ${matches.length>4?`<button class="text-link expand-evidence">Show ${matches.length-4} more examples</button>`:''}`;
}
showSkill('Terraform');
details.addEventListener('click',e=>{
  if(e.target.closest('.expand-evidence')){
    const extra=all('.example[hidden]');
    extra.forEach(btn=>btn.hidden=false);
    extra[0].focus({preventScroll:true});
    e.target.remove();return;
  }
  if(!e.target.closest('.choose-skill'))return;
  const selected=$('#tech-list [aria-pressed="true"]');
  selected.focus({preventScroll:true});
  selected.scrollIntoView({block:'center'});
});
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-skill]');
  if(!target) return;
  showSkill(target.dataset.skill);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) details.animate([{opacity:.4,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
  if(target.closest('#overview')){
    e.preventDefault();
    if(location.hash!=='#skills')history.pushState(null,'','#skills');
    if(!matchMedia('(max-width: 800px)').matches){
      $('#tech-list [aria-pressed="true"]').focus({preventScroll:true});
      $('#skills').scrollIntoView();
      return;
    }
  }
  if(matchMedia('(max-width: 800px)').matches){
    details.focus({preventScroll:true});
    details.scrollIntoView({block:'start'});
  }
});

const dialog=$('#project');
let opener, projectStop;
function openProject(item,stage,source){
  if(dialog.open)return;
  finishTransfer?.();
  opener=source;
  const origin=source.closest('#caption')?$('#model .model-frames:not(.leaving) img'):null;
  // A second selection can arrive while the model is still flying in.
  // Use its current position if visible, otherwise start at the stage.
  let startBox=origin?.getBoundingClientRect();
  if(origin){
    const bounds=$('#model').getBoundingClientRect();
    if(startBox.width<76||startBox.bottom<bounds.top||startBox.top>bounds.bottom){
      const width=Math.max(92,Math.min(bounds.width,bounds.height));
      startBox={left:bounds.x+(bounds.width-width)/2,top:bounds.y+(bounds.height-width)/2,width,height:width};
    }
  }
  projectStop=origin?(offset()-introDistance)/step:null;
  $('#project-content').innerHTML=`
    <div class="project-model"><img src="media/${item.id}.webp" alt="${item.alt}"></div>
    <div class="dialog-body">
      <h2 id="project-title">${item.title}</h2>
      <p class="project-intro">${item.desc}</p>
      <p>${item.detail}</p>
      ${tags(item)}
      <h3>How it works</h3>
      <div class="stages" role="group" aria-label="Project stages">
        ${item.stages.map(([title],i)=>`<button data-index="${i}" aria-controls="stage-detail">${title}</button>`).join('')}
      </div>
      <p id="stage-detail" aria-live="polite"></p>
      <div class="repository-link">
        ${repo(item,true)}
        <span>${item.repo.split('/').pop()}</span>
      </div>
    </div>`;
  function updateStage(index){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('#stage-detail').animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
    all('.stages button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    $('#stage-detail').textContent=item.stages[index][1];
  }
  $('.stages').addEventListener('click',e=>{
    if(e.target.matches('button')) updateStage(Number(e.target.dataset.index));
  });
  updateStage(stage);
  document.body.classList.add('modal');
  dialog.showModal();
  dialog.scrollTop=0;
  if(origin&&!motion.matches)matchCut(origin,startBox,dialog.querySelector('.project-model img'));
}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-project]');
  if(!trigger) return;
  openProject(portfolioWork.find(p=>p.id===trigger.dataset.project),Number(trigger.dataset.stage||0),trigger);
});
$('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  finishTransfer?.();
  document.body.classList.remove('modal');
  if(Number.isFinite(projectStop))goTo(introDistance+step*projectStop);
  opener?.focus({preventScroll:true});
});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
});
let resetCopy;
$('#copy-email').addEventListener('click',async()=>{
  const anchor=$('#email');
  const btn=$('#copy-email');
  clearTimeout(resetCopy);
  try{
    await navigator.clipboard.writeText(anchor.textContent);
    btn.innerHTML=icon('tick');
    $('#copied').textContent='Email copied';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(anchor);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent='Email selected. Use Copy.';
  }
  resetCopy=setTimeout(()=>{btn.innerHTML=icon('copy');$('#copied').textContent=''},2600);
});
currentSection();
