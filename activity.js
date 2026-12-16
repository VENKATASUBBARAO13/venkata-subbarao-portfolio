'use strict';
(()=>{
  const track=$('.activity-track'),pin=$('.activity-pin'),board=$('#activity'),ctx=board.getContext('2d');
  const tip=$('.day-tip'),flat=$('#flat'),sky=$('#sky'),readout=$('#inspector'),list=$('#days-dialog');
  const fmt=opts=>new Intl.DateTimeFormat('en-GB',{...opts,timeZone:'UTC'});
  const date=fmt({day:'numeric',month:'short',year:'numeric'}),month=fmt({month:'short'});
  const day=86400000, greens=['#16905b','#25b26a','#66d680','#b9f27d'];
  let days=[],weeks=53,peak=0,width=0,height=0,ratio=1,targets=[],chosen=-1;
  let t=0,goal=0,frame=0,manual=false,grab,yaw=.46,tilt=.6,spin=.46,elev=.6;
  const small=()=>width<595,baseAngle=()=>small()?.88:.46;
  $('#active-days').onclick=()=>{document.body.classList.add('modal');list.showModal();list.scrollTop=0};
  list.querySelector('button').onclick=()=>list.close();
  list.onclose=()=>document.body.classList.remove('modal');
  function calendar(data,live){
    const start=Date.parse(data.start),off=new Date(start).getUTCDay();
    days=Array.from({length:365},(_,i)=>{
      const time=start+i*day,iso=new Date(time).toISOString().slice(0,10),count=data.counts[iso]||0;
      return {iso,time,count,week:Math.floor((i+off)/7),row:(i+off)%7,index:i,
        level:!count?0:count<3?1:count<6?2:count<14?3:4};
    });
    peak=Math.max(1,...days.map(x=>x.count));weeks=days.at(-1).week+1;
    const total=days.reduce((n,d)=>n+d.count,0);
    $('#activity-total').textContent=total.toLocaleString('en-IN')+' GitHub contributions';
    $('#date-range').textContent=date.format(start)+' – '+date.format(days.at(-1).time);
    $('#calendar-source').textContent=live?'Source · GitHub profile calendar':'GitHub profile · Saved '+date.format(days.at(-1).time);
    const active=days.filter(d=>d.count).reverse();
    $('#days-title').textContent=active.length+' active days';
    list.querySelector('tbody').innerHTML=active.map(d=>`<tr><td><time datetime="${d.iso}">${date.format(d.time)}</time></td><td>${d.count}</td></tr>`).join('');
    chosen=-1;draw();
  }
  if(profileSnapshot)calendar(profileSnapshot,false);
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
  fetch('https://github-contributions-api.jogruber.de/v4/VENKATASUBBARAO13?y=last',
    {referrerPolicy:'no-referrer',credentials:'omit',signal:controller.signal})
    .then(r=>r.ok?r.json():null).then(data=>{
      if(!Array.isArray(data?.contributions))return;
      const rows=data.contributions.slice(-365);
      if(rows.length!==365||!rows.some(d=>d.count>0)||rows.at(-1).date<(profileSnapshot?.end||'2026-12-13'))return;
      if(!rows.every((d,i)=>/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&Number.isSafeInteger(d.count)&&d.count>=0&&(!i||Date.parse(d.date)-Date.parse(rows[i-1].date)===day)))return;
      calendar({start:rows[0].date,counts:Object.fromEntries(rows.map(d=>[d.date,d.count]))},true);
    }).catch(()=>{}).finally(()=>clearTimeout(timer));
  function polygon(pts,color){
    ctx.beginPath();for(const [x,y] of pts)ctx.lineTo(x,y);
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  function paint(){
    if(!width||!days.length)return;
    const narrow=small(),dark=document.documentElement.dataset.theme==='dark';
    const neutral=dark?'#263348':'#e1e9f2',tone=dark?'#aebed6':'#536683';
    const a=yaw*t,s=Math.sin(a),c=Math.cos(a),v=1-(1-Math.sin(tilt))*t;
    const rise=Math.cos(tilt)*t*6.6,cols=narrow?Math.ceil(weeks/2):weeks;
    const labels=days.filter((d,i)=>!i||d.iso.endsWith('-01')).filter((d,i,arr)=>
      d.week<weeks-1&&(!i||d.week-arr[i-1].week>=2));
    const margin=narrow?12:23;
    const size=Math.min((width-2*margin)/((1-t)*cols+t*(weeks*Math.abs(c)+7*Math.abs(s))),
       (height-2*margin-18)/((1-t)*(narrow?18:7)+t*((weeks*Math.abs(s)+7*Math.abs(c))*v+rise)));
    function project(x,y,z=0){
      const lower=narrow&&x>=cols;
      const fx=x-(lower?cols:0)-cols/2,fy=y-3.5+(narrow?lower?5:-5:0);
      const u=x-weeks/2,w=y-3.5;
      const X=u*c-w*s,Y=(u*s+w*c)*v;
      return [width/2+size*((1-t)*fx+t*X),height/2+8+size*((1-t)*fy+t*Y+rise*(.46-z))];
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);
    ctx.font='500 '+(narrow?12:13)+'px "DM Sans", sans-serif';
    ctx.fillStyle=tone;ctx.textAlign='center';
    let lastPoint;
    for(const d of labels){
      const p=project(d.week+.55,-.53),q=project(d.week+.55,8.1);
      const pos=t>.5?q:p;
      if(lastPoint&&Math.abs(lastPoint[0]-pos[0])<29&&Math.abs(lastPoint[1]-pos[1])<16)continue;
      lastPoint=pos;
      const label=month.format(d.time);
      ctx.globalAlpha=1-clamp01(t*3);ctx.fillText(label,p[0]+5,p[1]-1);
      ctx.globalAlpha=clamp01((t-.55)/.45);ctx.fillText(label,q[0],q[1]+5);
    }
    ctx.globalAlpha=1;
    const sorted=days.slice().sort((p,q)=>s*(p.week-q.week)+c*(p.row-q.row));
    targets=[];
    for(const d of sorted){
      const x=d.week,y=d.row,z=d.count?.07+.93*Math.sqrt(d.count/peak):0;
      const color=d.level?greens[d.level-1]:neutral;
      const top=[[.09,.09],[.91,.09],[.91,.91],[.09,.91]].map(([i,j])=>project(x+i,y+j,z));
      const bottom=top.map(([i,j])=>[i,j+size*z*rise]);
      if(t<.035){
        ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(top[0][0],top[0][1],size*.82,size*.82,size*.17);ctx.fill();
      }else{
        if(z>0){
          const side=(u,w,alpha)=>{
            const face=[bottom[u],bottom[w],top[w],top[u]];
            polygon(face,color);polygon(face,'rgba(0,23,39,'+alpha+')');
          };
          if(s>0)side(1,2,.38);else side(3,0,.38);
          if(c>0)side(2,3,.18);else side(0,1,.18);
        }
        polygon(top,color);
      }
      const cx=(top[0][0]+top[2][0])/2,cy=(top[0][1]+top[2][1])/2;
      targets.push({index:d.index,x:cx,y:cy,bottom:cy+z*rise*size,size});
      if(chosen===d.index){
        ctx.lineWidth=2;ctx.strokeStyle=dark?'#ffffff':'#103db0';ctx.stroke();
        tip.style.left=Math.max(95,Math.min(width-95,cx))+'px';
        tip.style.top=Math.max(38,cy-size*.7)+'px';
      }
    }
    const text=chosen>=0?date.format(days[chosen].time)+' · '+days[chosen].count+' contribution'+(days[chosen].count===1?'':'s'):'';
    tip.hidden=!text;if(tip.textContent!==text)tip.textContent=text;
    const hint=text||(goal>.55?'Drag to rotate · Double-click to reset':motion.matches?'Choose 3D for the skyline':'Scroll to 3D · Select a day for details');
    if(readout.textContent!==hint)readout.textContent=hint;
    flat.setAttribute('aria-pressed',String(goal<=.5));sky.setAttribute('aria-pressed',String(goal>.5));
  }
  function draw(){
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      function ease(x,to,k){return motion.matches||Math.abs(to-x)<.001?to:x+(to-x)*k}
      t=ease(t,goal,.132);yaw=ease(yaw,spin,.22);tilt=ease(tilt,elev,.22);
      paint();if(t!==goal||yaw!==spin||tilt!==elev)draw();
    });
  }
  function resize(){
    const before=small();
    width=board.clientWidth;height=board.clientHeight;ratio=Math.min(2,window.devicePixelRatio||1);
    if(before!==small()||!t)spin=yaw=baseAngle();
    board.width=Math.round(width*ratio);board.height=Math.round(height*ratio);
    sync();draw();
  }
  function sync(){
    const y=header.offsetHeight-track.getBoundingClientRect().top;
    const distance=track.offsetHeight-pin.offsetHeight;
    if(y< -12||y>distance+12)manual=false;
    if(manual||motion.matches)return;
    const p=smoothStep(clamp01((y/Math.max(distance,1)-.12)/.69));
    if(goal!==p){goal=p;chosen=-1;draw()}
  }
  function setView(val){manual=true;goal=val;chosen=-1;spin=baseAngle();elev=.6;draw()}
  flat.onclick=()=>setView(0);sky.onclick=()=>setView(1);
  board.addEventListener('dblclick',()=>setView(1));
  function inspect(e){
    const r=board.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    const found=targets.findLast(point=>Math.abs(point.x-x)<point.size*.56&&y>=point.y-point.size*.5&&y<point.bottom+point.size*.5);
    if((found?.index??-1)!==chosen){chosen=found?.index??-1;draw()}
  }
  board.onpointerdown=e=>{
    if(!e.isPrimary||e.button)return;
    if(t>.65){board.setPointerCapture(e.pointerId);grab={x:e.clientX,y:e.clientY,a:spin,b:elev}}
    inspect(e);
  };
  board.onpointermove=e=>{
    if(grab){
      spin=Math.max(-1.22,Math.min(1.22,grab.a+(e.clientX-grab.x)*.006));
      elev=Math.max(.27,Math.min(1.23,grab.b-(e.clientY-grab.y)*.005));
      if(Math.abs(e.clientX-grab.x)>3||Math.abs(e.clientY-grab.y)>3)chosen=-1;
      draw();
    }else if(e.pointerType==='mouse')inspect(e);
  };
  board.onlostpointercapture=board.onpointerup=board.onpointercancel=()=>{grab=null};
  board.onpointerleave=e=>{if(!grab&&e.pointerType==='mouse'){chosen=-1;draw()}};
  board.onblur=()=>{chosen=-1;draw()};
  board.onkeydown=e=>{
    const directions={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1};
    if(e.key==='Enter'||e.key===' '){e.preventDefault();setView(goal>.5?0:1);return}
    if(!(e.key in directions)&&!['Home','End'].includes(e.key))return;
    e.preventDefault();
    chosen=e.key==='Home'?0:e.key==='End'?days.length-1:Math.max(0,Math.min(days.length-1,(chosen<0?days.length-1:chosen)+directions[e.key]));
    draw();
  };
  new ResizeObserver(resize).observe(board);
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  motion.addEventListener('change',()=>{if(motion.matches)setView(0);else{manual=false;sync()}});
  addEventListener('scroll',sync,{passive:true});resize();
})();
