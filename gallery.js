'use strict';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const tween=(node,frames,duration,delay=0,easing='cubic-bezier(.2,.78,.17,1)')=>{
  if(!motion.matches) return node.animate(frames,{duration,delay,easing,fill:'backwards'});
};
function turntable(root,id) {
  const still=root.querySelector('img');
  const turns=root.querySelector('.turns');
  let loaded=false,loading=false,target=7,position=7,frame=0,last;
  function warm(){
    if(loading || motion.matches || navigator.connection?.saveData)return;
    loading=true;
    const sheet=new Image();
    sheet.onload=()=>{
      turns.style.backgroundImage=`url("${sheet.src}")`;
      loaded=true;
      step();
    };
    sheet.src='media/'+id+'-turn.webp';
  }
  function step(){
    if (!loaded||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      position+=(target-position)*.19;
      const current=Math.round(position);
      if(current!==last){
        turns.style.backgroundPosition=`${current%5*25}% ${Math.floor(current/5)*50}%`;
        turns.style.visibility=current===7?'hidden':'visible';
        still.style.visibility=current===7?'visible':'hidden';
        last=current;
      }
      if(Math.abs(target-position)>.03) step();
    });
  }
  return (fraction)=>{
    target=motion.matches?7:Math.max(0,Math.min(14,7+7*fraction));
    if(fraction) warm();
    step();
  };
}

motion.addEventListener('change',()=>{
  const diagram=$('.diagram');
  if(motion.matches){diagram.pauseAnimations();turn(0)}
  else diagram.unpauseAnimations();
});

const gallery=$('#showcase'),stage=$('#stage'),display=$('#model'),orbit=$('#orbit');
const caption=$('#caption'),strip=$('#strip'),indexList=$('#project-index');
const wheelButton=$('#wheel-button'),rotateLabel=$('#turn-title');
const groups=['All','Infrastructure','CI/CD','Containers','Monitoring'];
const mobileFilter=$('#filter-mobile');
let pool=projects,active=0,wheel=true,turn=()=>{};
const pad2=n=>String(n).padStart(2,'0');
const mod=(n,count)=>(n%count+count)%count;
const feature=(item)=>`<div class="model-frames">
    <img src="media/${item.id}.webp" draggable="false" width="680" height="680" alt="${item.alt}">
    <div class="turns"></div></div>`;
const follow=()=>pool[active];

function populate() {
  orbit.classList.toggle('compact',pool.length>4);
  strip.innerHTML=pool.map((p,i)=>`<button type="button" class="mini" data-pick="${i}" title="${p.title}" aria-label="Show ${p.title}"><img src="media/${p.id}.webp" alt="" draggable="false"></button>`).join('');
  orbit.innerHTML=pool.map((p,i)=>`<button type="button" tabindex="-1" class="orbiter" data-pick="${i}" aria-label="Select ${p.title}" style="--start:${i*360/pool.length}deg"><img src="media/${p.id}.webp" draggable="false" alt=""></button>`).join('');
  indexList.innerHTML=pool.map((p,i)=>`<button data-pick="${i}"><span>${pad2(i+1)}</span> <em>${p.title}</em></button>`).join('');
  $('#wheel-count').innerHTML=pool.length+'<span>'+(pool.length===1?' project':' projects')+'</span>';
}

const track=$('#projects'), pin=track.querySelector('.wrap'), header=$('header');
const ring=$('#wheel'), menuPanel=indexList.parentElement;
const controls=gallery.querySelector('.controls');
const clamp01=x=>Math.max(0,Math.min(1,x));
const smoothStep=x=>x*x*(3-2*x);
let step, introDistance, travel, lastPhase, distanceToCenter, rise, extraDiameter;

function pointAt(i){
  active=i;
  const item=follow();
  gallery.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pick===i)));
  $('#counter').innerHTML=`<b>${pad2(i+1)}</b> / ${pad2(pool.length)}`;
  $('#project-status').textContent=`Project ${i+1} of ${pool.length}. ${item.title}`;
  rotateLabel.textContent='Selected work';
  stage.dataset.scene=item.id;
}
function showItem(direction,fromTile,animate){
  const item=follow();
  display.querySelectorAll('.leaving').forEach(n=>n.remove());
  const old=display.firstElementChild;
  if(old){
    if(!animate || motion.matches || fromTile)old.remove();
    else{
      old.classList.add('leaving');
      old.setAttribute('aria-hidden','true');
      const departure=tween(old,[{transform:getComputedStyle(old).transform,opacity:getComputedStyle(old).opacity},
        {transform:`translate3d(0,${-direction*57}%,-280px) rotateX(${direction*52}deg) scale(.8)`,opacity:0}],
        340,0,'cubic-bezier(.46,.02,.49,1)');
      departure.onfinish=()=>old.remove();
    }
  }
  display.insertAdjacentHTML('afterbegin',feature(item));
  const current=display.firstElementChild;
  turn=turntable(current,item.id);
  caption.innerHTML=`<div class="case-heading"><div class="discipline">${item.area}</div>
    <h3>${item.title}</h3></div><p>${item.desc}</p>
    ${tags(item)}
    <div class="case-actions">
    <button class="button primary" data-project="${item.id}" aria-haspopup="dialog">Explore project</button>
    <button class="button secondary shots-button" data-shots="${item.id}" aria-haspopup="dialog">${icon('photos')}<span><span class="project-prefix">Project </span>screenshots</span></button>
    <a class="button secondary" target="_blank" rel="noopener noreferrer" href="${item.repo}" aria-label="View ${item.title} on GitHub">${icon('gh-mark')}<span>GitHub</span></a>
    </div>`;
  fitSummary();
  if(!animate||motion.matches)return;
  if(fromTile){
    const to=current.getBoundingClientRect();
    const x=fromTile.left+fromTile.width/2-to.left-to.width/2;
    const y=fromTile.top+fromTile.height/2-to.top-to.height/2;
    tween(current,[{transform:`translate3d(${x}px,${y}px,0) scale(${fromTile.width/to.width})`},
      {transform:'translate3d(0,0,0) scale(1)'}],670,0,'cubic-bezier(.24,.65,.2,1)');
  }else{
    tween(current,[{transform:`translate3d(0,${direction*65}%,-255px) rotateX(${-direction*52}deg) scale(.84)`,opacity:0},
      {opacity:1,offset:.4},{transform:'none',opacity:1}],575,85);
  }
  [...caption.children].forEach((row,i)=>tween(row,[{opacity:0,transform:`translateY(${direction*17}px)`},
    {opacity:1,transform:'none'}],425,55+32*i));
}
function setWheel(value,animate){
  ring.getAnimations().forEach(a=>a.cancel());
  display.getAnimations().forEach(a=>a.cancel());
  wheel=value;
  gallery.classList.toggle('wheeling',wheel);
  wheelButton.setAttribute('aria-expanded',String(wheel));
  wheelButton.querySelector('span').textContent=wheel?'Show project':'Project wheel';
  menuPanel.hidden=!wheel;
  caption.hidden=strip.hidden=wheel;
  if(wheel)measureWheel();
  else if(innerWidth<=745)stage.style.transform="none";
  ring.inert=!wheel;
  display.inert=wheel;
  turn(0);
  if(!animate||motion.matches)return;
  if(innerWidth<=745){
    const open={transform:'scale(1)',opacity:1};
    const closed={transform:'scale(.64)',opacity:0};
    if(wheel)tween(ring,[closed,open],480);
    if(wheel)tween(display,[open,closed],295);
    return;
  }
  const spread={opacity:1,transform:'scale(1) rotateX(0deg)'};
  const folded={opacity:0,transform:'scale(.47) rotateX(-52deg)'};
  tween(ring,wheel?[folded,spread]:[spread,folded],wheel?510:365);
  if(wheel)tween(display,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.28)'}],345);
}

// Normal document scroll drives the wheel, then one stop per project.
// Only the visual layer is sticky. No wheel events or vertical gestures are captured.
function positionWheel(progress){
  if(innerWidth<=745){
    const phase=motion.matches||!wheel?1:smoothStep(clamp01(progress/.76));
    if(lastPhase===phase)return;
    lastPhase=phase;
    const remaining=1-phase;
    // The wheel keeps its CSS size. Move and scale only the painted layer.
    stage.style.transform=wheel?'translate3d(0,'+rise*remaining+'px,0) scale('+(1+extraDiameter*remaining)+')':'none';
    orbit.style.setProperty('--rotation',(-68*remaining)+'deg');
    const reveal=clamp01((phase-.54)/.46);
    menuPanel.style.opacity=reveal;
    menuPanel.style.transform='translate3d(0,'+18*(1-reveal)+'px,0)';
    menuPanel.inert=reveal<.5;
    return;
  }
  const phase=motion.matches?1:smoothStep(clamp01(progress/.67));
  if(phase===lastPhase)return;
  lastPhase=phase;
  const reveal=phase>.8;
  ring.style.height=extraDiameter?'calc(100% + '+Math.round(extraDiameter*(1-phase))+'px)':'';
  stage.style.transform=`translate3d(${(1-phase)*distanceToCenter}px,${(1-phase)*rise}px,0)`;
  orbit.style.setProperty('--rotation',(-45*(1-phase))+'deg');
  menuPanel.style.opacity=reveal?1:0;
  menuPanel.style.transform=reveal?'none':'translate3d(18px,0,0)';
  menuPanel.inert=!reveal;

}
function offset(){
  return header.offsetHeight-track.getBoundingClientRect().top-track.clientTop;
}
function updateGallery(force=false,dir=0,animate=true){
  if(document.getElementById("screens").open || document.getElementById("project").open)return;
  const distance=offset();
  const onWheel=distance<introDistance-.5;
  const index=onWheel?0:Math.min(pool.length-1,Math.floor((distance-introDistance+.5)/step));
  if(force || wheel!==onWheel || index!==active){
    const tile=wheel&&!onWheel && animate?orbit.children[index].querySelector('img').getBoundingClientRect():null;
    const direction=dir||Math.sign(index-active)||1;
    const hadFocus=gallery.contains(document.activeElement);
    if(wheel!==onWheel || force)setWheel(onWheel,animate && !force);
    pointAt(index);
    if(!onWheel)showItem(direction,tile,animate);
    if(hadFocus&&(!gallery.contains(document.activeElement)||document.activeElement.closest('[hidden],[inert]'))){
      stage.focus({preventScroll:true});
    }
    lastPhase=null;
  }
  controls.style.setProperty('--progress',clamp01(distance/travel));
  positionWheel(distance/introDistance);
}
function goTo(distance,force=false,dir=0){
  // Explicit controls select the same position the user would reach by scrolling.
  window.scrollTo({top:window.scrollY-offset()+distance,behavior:'instant'});
  updateGallery(force,dir);
}
function choose(i,dir=0){
  goTo(introDistance+(mod(i,pool.length)+.27)*step,false,dir);
}
function measure(reset=false){
  const size=pin.clientHeight;
  const previousTravel=travel, previousStep=step, before=offset();
  step=Math.round(Math.min(760,Math.max(365,size*.73)));
  introDistance=Math.round(step*1.17);
  travel=introDistance+step*pool.length;
  track.style.setProperty('--travel',travel+'px');
  if(wheel)measureWheel();
  else fitSummary();
  if(reset)return;
  if(previousTravel && travel!==previousTravel && before>0){
    const after=before>previousTravel?before+travel-previousTravel:before*step/previousStep;
    window.scrollTo({top:window.scrollY+after-offset(),behavior:'instant'});
  }
  updateGallery(!previousTravel,0,false);
}
function filter(group,focusProject=true){
  if(group===mobileFilter.value&&$('#filters [aria-pressed=true]')?.dataset.category===group)return;
  pool=projects.filter(p=>group==='All'||p.groups.includes(group));
  mobileFilter.value=group;
  all('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===group)));
  populate();
  measure(true);
  if(focusProject)goTo(introDistance+step*.27,true);
  else updateGallery(true,0,false);
}
all('a[href="#projects"]').forEach(link=>link.addEventListener('click',()=>filter('All',false)));
mobileFilter.innerHTML=groups.map(c=>`<option>${c}</option>`).join('');
mobileFilter.addEventListener('change',()=>filter(mobileFilter.value));
$('#filters').innerHTML=groups.map(c=>`<button aria-pressed="${c==='All'}" data-category="${c}">${c}</button>`).join('');
$('#filters').addEventListener('click',e=>{if(e.target.dataset.category)filter(e.target.dataset.category)});
wheelButton.addEventListener('click',()=>wheel?choose(active):goTo(0));
function shiftBy(dir){choose(active+dir,dir)}
$('#previous').addEventListener('click',()=>shiftBy(-1));
$('#next').addEventListener('click',()=>shiftBy(1));
gallery.addEventListener('click',e=>{
  const b=e.target.closest('[data-pick]');
  if(b)choose(+b.dataset.pick);
});
gallery.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    shiftBy(e.key==='ArrowRight'?1:-1);
    if(e.target.closest('#strip'))strip.children[active].focus({preventScroll:true});
  }
  if(e.key==='Escape'&&wheel)choose(active);
  if((e.key==='Enter'||e.key===' ')&&e.target===stage){
    e.preventDefault();
    if(wheel)choose(active);else caption.querySelector('button').click();
  }
});
let drag,skipClick=false;
stage.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  skipClick=false;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};
});
stage.addEventListener('pointermove',e=>{
  if(!drag){
    if(e.pointerType==='mouse'&&!wheel&&!motion.matches){
      const r=stage.getBoundingClientRect();turn((e.clientX-r.left)/r.width*2-1);
    }
    return;
  }
  const x=e.clientX-drag.x;
  if(Math.abs(x)>8&&Math.abs(x)>Math.abs(e.clientY-drag.y)){
    stage.setPointerCapture(e.pointerId);
    skipClick=true;
    if(!wheel)turn(x/107);
    else if(!motion.matches){
      orbit.classList.add('dragging');
      orbit.style.setProperty('--drag',x*.27+'deg');
    }
  }
});
function release(e){
  if(!drag)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  drag=null;
  orbit.classList.remove('dragging');
  orbit.style.removeProperty('--drag');
  turn(0);
  if(e.type==='pointerup'&&Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)){
    const dir=dx>0?-1:1;
    shiftBy(dir);
  }
}
stage.addEventListener('pointerup',release);
stage.addEventListener('pointercancel',release);
stage.addEventListener('click',e=>{if(skipClick){skipClick=false;e.stopPropagation()}},true);
stage.addEventListener('pointerleave',()=>{if(!drag)turn(0)});

populate();
measure();
new IntersectionObserver(([entry])=>{
  gallery.classList.toggle('wheel-in-view',entry.isIntersecting);
},{threshold:0}).observe(ring);
let galleryFrame;
window.addEventListener('scroll',()=>{
  if(!galleryFrame)galleryFrame=requestAnimationFrame(()=>{galleryFrame=0;updateGallery()});
},{passive:true});
new ResizeObserver(()=>measure()).observe(pin);
motion.addEventListener('change',()=>updateGallery());

function measureWheel(){
  lastPhase=null;
  if(innerWidth<=745){
    ring.style.height='';
    const space=gallery.clientHeight-controls.offsetHeight;
    rise=innerWidth<=560||innerHeight>570?Math.max(0,(space-stage.offsetHeight)/2-16):0;
    extraDiameter=rise?clamp01(Math.min(stage.clientWidth*.96,space*.85)/Math.max(1,ring.offsetHeight)-1):0;
    return;
  }
  distanceToCenter=(gallery.clientWidth-stage.offsetWidth)/2;
  rise=distanceToCenter<1?(gallery.clientHeight-controls.offsetHeight-stage.offsetHeight)/2:0;
  extraDiameter=rise?Math.max(0,Math.min(360,stage.clientWidth*.94)-stage.offsetHeight):0;
  lastPhase=null;
}

// The smallest landscape phones have less than 220 pixels of usable height.
// Measure each actual title and badge set before falling back to a summary.
function fitSummary(){
  const copy=caption.querySelector('p');
  if(!copy||wheel)return;
  copy.classList.remove('compact');
  if(!matchMedia('(min-width:561px) and (max-height:680px), (max-height:620px)').matches)return;
  const galleryStyle=getComputedStyle(gallery);
  const gap=parseFloat(galleryStyle.rowGap)||0;
  const available=gallery.clientHeight-controls.offsetHeight-gap;
  const heading=caption.querySelector('.case-heading');
  const compact=getComputedStyle(caption).display==='contents';
  const needed=compact?heading.offsetHeight+copy.offsetHeight+caption.querySelector('.tags').offsetHeight+
    caption.querySelector('.case-actions').offsetHeight+3*gap:caption.offsetHeight;
  const overflow=needed-available;
  if(overflow>0){
    const lines=Math.max(1,Math.floor((copy.offsetHeight-overflow)/parseFloat(getComputedStyle(copy).lineHeight)));
    copy.style.setProperty('--project-lines',lines);
    copy.classList.add('compact');
  }
}
document.fonts.ready.then(fitSummary);
