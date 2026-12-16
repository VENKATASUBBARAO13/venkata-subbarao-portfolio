'use strict';
const cloudPainter=(()=>{
  const pitch=.455, vertical=Math.sqrt(1-pitch*pitch);
  const depth=25;
  const shape='M-96 78 C-166 78 -178 -34 -85 -34 C-61 -125 61 -125 85 -34 C178 -34 166 78 96 78 Z';
  const face=new Path2D(shape);
  // Sample the three arcs once to get the outward normals of the side wall.
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',shape);
  const length=path.getTotalLength()-192;
  const rim=Array.from({length:177},(_,i)=>path.getPointAtLength(length*i/176));
  const wall=rim.slice(1).map((end,i)=>{
    const start=rim[i],dx=end.x-start.x,dy=end.y-start.y,L=Math.hypot(dx,dy);
    return {start,end,nx:dy/L,ny:-dx/L};
  });
  // Share the projected cloud geometry and logo paths between the hero,
  // the learning journey and the small cursor marks.
  return function cloudPainter(ctx,ink='#0b1c38'){
    function fill(d,color){
      ctx.fillStyle=color;
      ctx.fill(typeof d==='string'?new Path2D(d):d);
    }
    function gradient(x,y,x2,y2,...colors){
      const g=ctx.createLinearGradient(x,y,x2,y2);
      colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
      return g;
    }
    // All three marks are paths on the same local plane of the cloud.
    function aws(){
      ctx.translate(-74,-13);
      fill('M2 13 C3 -5 37 -7 37 12 L37 31 Q37 35 40 39 L34 42 Q31 40 30 35 C19 48 1 43 1 30 Q1 12 30 18 L30 14 C30 2 10 4 9 14 Z M30 24 Q8 18 8 30 C8 41 30 39 30 24Z',ink);
      fill('M43 1H51L60 33L69 1H76L85 33L94 1H102L89 42H81L72.5 12L64 42H56Z',ink);
      fill('M142 12H135C134 3 116 3 116 11C116 19 143 15 143 30C143 47 109 48 108 29H115C116 40 136 39 136 31C136 22 109 27 109 12C109 -5 142 -5 142 12Z',ink);
      fill('M-4 47Q64 73 146 48Q151 47 148 51Q78 87 -5 50Q-9 47 -4 47M136 45 Q144 41 154 43Q158 45 151 57 Q149 59 149 56L150 48Q150 46 137 47Q133 47 136 45','#f58a19');
    }
    function gcp(){
      ctx.translate(0,-1);
      ctx.scale(1.1,1.1);
      fill('M-46 -12 A47 47 0 0 1 33.4 -36.3 L16.8 -19.7 A24 24 0 0 0 -24 -3 Z','#ea4335');
      fill('M33 -36.5 A47 47 0 0 1 45 -15.4 A34 34 0 0 1 32 50 H0 V27.5 H32 A11.5 11.5 0 0 0 32 4.5 H24 V-3 A24 24 0 0 0 16.6 -19.9 Z','#4285f4');
      fill('M.3 50H-32 A34 34 0 0 1 -56 40 L-40 24 Q-37 27.5 -32 27.5 H.3Z','#34a853');
      fill('M-56 40 A34 34 0 1 1 -8 -8 L-24 8 A11.5 11.5 0 1 0 -40 24Z','#fbbc04');
    }
    function azure(){
      ctx.translate(0,-1);
      fill('M-22 -55H13L-22 50 Q-23 54 -28 54H-58 Q-64 54 -62 48L-29 -50 Q-27 -55 -22 -55',gradient(-4,-55,-37,47,'#0d82c4','#064481'));
      fill('M-13 4 H27 L55 54 H21 Q18 54 15 51 L-17 11 Q-21 4 -13 4','#0079c7');
      fill('M-22 -55H21 Q27 -55 29 -50L62 48Q64 54 57 54H21Q27 54 25 48L-9 -49Q-11 -55 -22 -55',gradient(0,-55,37,54,'#39c9ff','#0987dd','#0056ad'));
    }
    const logos=[aws,gcp,azure];

    function draw(angle,oldLogo,nextLogo,lift=0){
      const c=Math.cos(angle),side=c<0?-1:1;
      const x=Math.abs(c),s=Math.sin(angle)*side,y=s*pitch;
      const u=-s*depth,v=x*depth*pitch;
      const ax=239,ay=127-lift;
      ctx.setTransform(2,0,0,2,0,0);
      ctx.clearRect(0,0,480,280);
      ctx.translate(ax,ay);
      // Orthographic projection of the vertical extrusion. The light is fixed
      // in camera space while each side rotates past it.
      ctx.save();
      ctx.transform(x,y,0,vertical,-u,-v);
      fill(face,'#c4cfdf');
      ctx.restore();
      ctx.lineWidth=1.05;
      ctx.lineJoin='round';
      for(const {start:a,end:b,nx,ny} of wall){
        if(nx*s*vertical-ny*pitch<0)continue;
        const px=a.x*x,py=a.x*y+a.y*vertical;
        const qx=b.x*x,qy=b.x*y+b.y*vertical;
        const spec=Math.pow(Math.max(0,.68*nx*x-.735*ny),24);
        const value=Math.round(210-24*ny-10*nx*x+spec*30);
        ctx.fillStyle=ctx.strokeStyle='rgb('+value+','+(value+6)+','+(value+15)+')';
        ctx.beginPath();
        ctx.moveTo(px-u,py-v);ctx.lineTo(qx-u,qy-v);
        ctx.lineTo(qx+u,qy+v);ctx.lineTo(px+u,py+v);ctx.closePath();
        ctx.fill();ctx.stroke();
      }
      if(x<.004)return;
      ctx.translate(u,v);
      ctx.transform(x,y,0,vertical,0,0);
      fill(face,gradient(0,-102,20,82,'#fff','#e6edf5','#c2cfdd'));
      ctx.scale(.992,.982);
      const light=Math.round(214+18*x+6*s);
      fill(face,gradient(-70,-92,35,86,'rgb('+light+','+(light+5)+','+(light+11)+')','#e1e7ef',x<.4?'#c4d0e2':'#d5dee8'));
      logos[c<0?nextLogo:oldLogo]();
    }

    return {draw,logos};
  };
})();
// A single cloud renderer is used for both the opening shot and the hero.
// Check readiness on full turns, without waiting for offscreen galleries.
const opening=(()=>{
  const root=document.documentElement;
  const splash=document.getElementById('startup');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const atHome=(!location.hash || location.hash==='#overview' || location.hash==='#main');
  if(!atHome || reduced.matches || !Element.prototype.animate ||
    performance.getEntriesByType('navigation')[0]?.type==='back_forward'){
    splash.remove();
    return;
  }
  const words=splash.querySelector('.boot-name'),canvas=splash.querySelector('canvas');
  const {draw}=cloudPainter(canvas.getContext('2d'));
  let provider=0,hero,ready=false,closed=false,frame,timeout;
  const turn=1190,rest=.328,ease='cubic-bezier(.22,.78,.2,1)';
  let elapsed=0,lastFrame;
  function greet(){
    const parts=[splash.querySelector('.boot-welcome'),...words.children,splash.querySelector('.boot-caption')];
    parts.forEach((part,i)=>{
      const offset=['translateY(-8px)','translateX(-16px)','translateX(16px)','translateY(9px)'][i];
      part.animate([{opacity:0,transform:offset},{opacity:1,transform:'none'}],
        {duration:420,delay:[0,65,65,145][i],easing:ease,fill:'backwards'});
    });
  }
  function finish(){
    if(closed)return;
    closed=true;
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    root.classList.remove('starting','landing');
    splash.remove();
    document.removeEventListener('keydown',skip,true);
    window.removeEventListener('scroll',onScroll);
    window.removeEventListener('resize',finish);
    window.removeEventListener('pagehide',finish);
    reduced.removeEventListener('change',finish);
    document.dispatchEvent(new Event('cloudlanded'));
  }
  function skip(e){if(['Escape','Tab','PageDown','ArrowDown','End',' '].includes(e.key)||e.ctrlKey||e.metaKey)finish()}
  function onScroll(){if(scrollY>2)finish()}
  function land(){
    if(!hero||scrollY>2||reduced.matches){finish();return}
    clearTimeout(timeout);
    timeout=setTimeout(finish,950);
    const target=hero(provider);
    draw(rest,provider,provider);
    const from=canvas.getBoundingClientRect();
    const dest=target.getBoundingClientRect();
    const dx=dest.x+dest.width/2-from.x-from.width/2,dy=dest.y+dest.height/2-from.y-from.height/2;
    const scale=dest.width/from.width;
    const pose=(x,y,scale)=>'translate(-50%,-45%) translate('+x+'px,'+y+'px) scale('+scale+')';
    // The rotation has stopped. Enlarge the same cloud, then match the
    // position and dimensions of the live, interactive canvas pixel for pixel.
    Array.from(words.children).forEach((span,i)=>{
      const axis='X';
      span.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translate'+axis+'('+(i?1:-1)*27+'%)'}],
        {duration:265,easing:ease,fill:'forwards'});
    });
    for(const el of splash.querySelectorAll('.boot-mark,.boot-line,.boot-welcome,.boot-caption'))
      el.animate([{opacity:1},{opacity:0}],{duration:195,fill:'forwards'});
    splash.querySelector('.boot-sky').animate([{opacity:1},{opacity:0}],{delay:154,duration:465,fill:'forwards',easing:'ease-in-out'});
    root.classList.add('landing');
    const move=canvas.animate([
      {transform:pose(0,0,1),easing:'cubic-bezier(.45,0,.25,1)'},
      {transform:pose(0,0,Math.max(1.6,scale*1.1)),offset:.36,easing:'cubic-bezier(.36,0,.16,1)'},
      {transform:pose(dx,dy,scale),filter:'drop-shadow(0 0 0 transparent)'}
    ],{duration:691,fill:'forwards'});
    move.onfinish=move.oncancel=finish;
    window.addEventListener('resize',finish,{once:true});
  }
  function rotate(now){
    if(closed||root.classList.contains('landing'))return;
    // A late first frame or a main-thread stall should not skip the spin.
    const prev=elapsed;
    elapsed+=Math.min(64,Math.max(0,now-(lastFrame??now)));
    lastFrame=now;
    const round=Math.floor(elapsed/turn),t=elapsed/turn-round;
    if(ready && round>Math.floor(prev/turn)){land();return}
    const progress=t*t*(3-2*t);
    // Change the cloud face only while the cloud is edge-on.
    const next=progress*2*Math.PI<Math.PI/2+rest ? round-1 : round;
    provider=Math.max(0,next)%3;
    draw(rest-progress*2*Math.PI,provider,provider);
    frame=requestAnimationFrame(rotate);
  }
  root.classList.add('starting','launched');
  splash.hidden=false;
  greet();
  draw(rest,0,0);
  frame=requestAnimationFrame(rotate);
  timeout=setTimeout(()=>{if(hero&&!root.classList.contains('landing'))land();else finish()},8100);
  document.addEventListener('keydown',skip,true);
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('pagehide',finish);
  splash.addEventListener('pointerdown',finish);
  reduced.addEventListener('change',finish);
  return select=>{
    if(closed)return;
    hero=select;
    document.addEventListener('DOMContentLoaded',async()=>{
      const pieces=[...document.querySelectorAll('.cloud-model img')];
      const stack=new Image();
      stack.src='media/hero.webp';
      await Promise.allSettled([document.fonts.load('700 1em "DM Sans"'),document.fonts.load('400 1em "DM Sans"'),
        ...pieces.concat(stack).map(img=>img.decode())]);
      ready=true;
    },{once:true});
  };
})();
