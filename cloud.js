'use strict';
(()=>{
  const model=$('.cloud-model');
  const canvas=model.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  const choices=all('.provider');
  const names=['AWS','Google Cloud (GCP)','Microsoft Azure'];
  const status=$('#cloud-status');
  const rad=Math.PI,rest=.328;
  const {draw}=cloudPainter(ctx);
  let current=0,drag=null,tilt=0,hoverFrame,spinning=false,ignoreClick=false;
  const pause=$('#pause-cloud');
  let pending=null,paused=false,inView=false,timer;
  // Leave each logo legible between turns. Only a completed turn or a
  // return to the visible hero can start a fresh countdown.
  function schedule(){
    clearTimeout(timer);
    if(!inView||paused||drag||spinning||motion.matches||document.hidden||
       document.documentElement.classList.contains('starting')||
       document.body.classList.contains('modal')||nav.classList.contains('open'))return;
    timer=setTimeout(()=>spin(1,null,0,false,true),3200);
  }
  pause.addEventListener('click',()=>{
    paused=!paused;
    pause.title=paused?'Resume cloud rotation':'Pause cloud rotation';
    pause.setAttribute('aria-label',pause.title);
    pause.innerHTML=icon(paused?'play':'pause');
    schedule();
  });
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting&&entry.intersectionRatio>=.3;
    schedule();
  },{threshold:[0,.3]}).observe(canvas);
  const overlay=new MutationObserver(schedule);
  for(const el of [document.body,nav])overlay.observe(el,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('cloudlanded',schedule,{once:true});
  function paint(progress,next,dir,offset=0){
    const wave=Math.sin(rad*Math.abs(progress));
    draw(rest+offset-dir*progress*rad,current,next,10*wave);
  }
  function highlight(index){
    choices.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)));
  }
  function show(index,announce=false){
    current=index;
    status.setAttribute('aria-live',announce?'polite':'off');
    status.textContent=names[current];
    highlight(index);
  }
  function spin(dir=1,index=null,from=0,cancelled=false,automatic=false){
    clearTimeout(timer);
    if(drag||spinning){
      if(!automatic)pending=[dir,index];
      return;
    }
    const next=index??(current+1)%names.length;
    if(next===current){schedule();return}
    cancelAnimationFrame(hoverFrame);
    spinning=true;
    const initialTilt=tilt;
    tilt=0;
    const to=cancelled?0:1;
    const ms=motion.matches?0:cancelled?250:automatic?880:680-310*from;
    const start=performance.now();
    let flipped=false;
    function tick(time){
      const t=ms&&!motion.matches?Math.max(0,Math.min(1,(time-start)/ms)):1;
      const eased=cancelled||from>.05?1-(1-t)**3:t*t*(3-2*t);
      const progress=from+(to-from)*eased;
      const offset=initialTilt*(1-t)**3;
      paint(progress,next,dir,offset);
      // Move the underline when the new face comes into view.
      if(!cancelled&&!flipped&&Math.cos(rest+offset-dir*progress*rad)<0){
        flipped=true;
        highlight(next);
      }
      if(t<1){requestAnimationFrame(tick);return}
      if(!cancelled)show(next,!automatic);
      spinning=false;
      if(pending){
        const request=pending;
        pending=null;
        spin(...request);
      }else schedule();
    }
    tick(start);
  }
  function incline(target){
    cancelAnimationFrame(hoverFrame);
    function step(){
      tilt+=(target-tilt)*.19;
      if(Math.abs(tilt-target)>.002)hoverFrame=requestAnimationFrame(step);
      else tilt=target;
      draw(rest+tilt,current,current);
    }
    hoverFrame=requestAnimationFrame(step);
  }
  model.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    clearTimeout(timer);
    ignoreClick=false;
    if(spinning)return;
    cancelAnimationFrame(hoverFrame);
    drag={x:e.clientX,id:e.pointerId,amount:0,dir:1,width:model.clientWidth,tilt};
    model.setPointerCapture(e.pointerId);
  });
  model.addEventListener('pointermove',e=>{
    if(spinning)return;
    if(!drag){
      if(e.pointerType==='mouse'&&!motion.matches&&!e.buttons){
        const box=model.getBoundingClientRect();
        incline((.5-(e.clientX-box.left)/box.width)*.5);
      }
      return;
    }
    if(e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)<6&&!ignoreClick)return;
    ignoreClick=true;
    drag.dir=dx<0?-1:1;
    drag.amount=Math.min(.91,Math.abs(dx)/(drag.width*.74));
    tilt=drag.tilt*Math.max(0,1-3*drag.amount);
    if(!motion.matches)paint(drag.amount,(current+1)%3,drag.dir,tilt);
  });
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    const {dir,amount}=drag;
    drag=null;
    if(ignoreClick)spin(dir,null,amount,e.type!=='pointerup'||amount<.115);
    else {
      if(!motion.matches)incline(0);
      schedule();
    }
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])model.addEventListener(type,release);
  model.addEventListener('pointerleave',()=>{if(!spinning&&!drag&&tilt)incline(0)});
  model.addEventListener('click',e=>{
    if(!ignoreClick||!e.detail)spin();
    ignoreClick=false;
  });
  all('.spin').forEach((button,i)=>button.addEventListener('click',()=>spin(i?1:-1)));
  choices.forEach((button,i)=>button.addEventListener('click',()=>spin(i<current?-1:1,i)));
  $('#network').addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key)||!e.target.closest('.providers,.cloud-model'))return;
    e.preventDefault();
    if(!e.repeat&&!drag)spin(e.key==='ArrowLeft'?-1:1);
  });
  motion.addEventListener('change',()=>{
    if(!spinning&&!drag){cancelAnimationFrame(hoverFrame);tilt=0;draw(rest,current,current)}
    schedule();
  });
  draw(rest,0,0);
  opening?.(index=>{
    show(index);
    draw(rest,index,index);
    return canvas;
  });
})();
