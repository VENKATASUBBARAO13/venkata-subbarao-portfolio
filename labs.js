'use strict';
function horizontalGesture(container,fn){
  let start,skip=false;
  container.addEventListener('pointerdown',e=>{
    if(e.button||!e.isPrimary)return;
    skip=false;start=null;
    if(!container.closest('.magnified'))start={x:e.clientX,y:e.clientY,id:e.pointerId};
  });
  container.addEventListener('pointermove',e=>{
    if(!start||e.pointerId!==start.id)return;
    if(Math.abs(e.clientX-start.x)>12){
      skip=true;container.setPointerCapture(e.pointerId);
    }
  });
  container.addEventListener('pointerup',e=>{
    if(!start||start.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy))fn(dx<0?1:-1);
    start=null;
  });
  container.addEventListener('pointercancel',()=>{start=null});
  container.addEventListener('click',e=>{if(skip&&e.detail){skip=false;e.preventDefault();e.stopPropagation()}},true);
}
const jumpToLab=(()=>{
  const flows=[
    ['VPC A|server','Peering|link','VPC B|server'],
    ['Route 53|globe','HTTPS|lock','Storefront|shop'],
    ['EC2 role|key','CloudWatch|chart','Private S3|vault'],
    ['Load balancer|split','Flask API|code','RDS MySQL|db'],
    ['Variables|code','Terraform|Terraform','AWS|cloud'],
    ['Web tier|shop','Auto Scaling|split','API tier|server'],
    ['Controller|screen','Agent|server','Maven build|box'],
    ['Plan|Terraform','Approval|check','Apply|cloud'],
    ['Actions|GitHub Actions','SSM|key','Flask on EC2|server'],
    ['Manifests|code','Argo CD|sync','Cluster|Kubernetes'],
    ['Exporter|server','Prometheus|chart','PagerDuty|bell'],
    ['EventBridge|time','Lambda|lambda','S3 archive|vault'],
    ['API Gateway|split','Lambda|lambda','DynamoDB|db']
  ];
  const glyph={
    server:'M3 4h18v6H3zM3 14h18v6H3zm4-7h1m-1 10h1',
    link:'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 4a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
    globe:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
    lock:'M4 10h16v11H4zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
    key:'M15 10a6 6 0 1 0-2 3l5 5h3v-4h-3v-2h-2zm-7-3h.2',
    chart:'M4 3v18h17M8 16v-4m5 4V8m5 8V4',
    vault:'M4 6a8 3 0 1 1 16 0Q12 12 4 6L6 19q6 4 12 0l2-13M9 13h6',
    split:'M10 2h4v5h-4zM3 16h5v5H3zm13 0h5v5h-5zm-4-9v5m-7 4v-4h14v4',
    code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
    db:'M4 6a8 3 0 1 1 16 0a8 3 0 1 1-16 0v12a8 3 0 1 0 16 0V6M4 12a8 3 0 1 0 16 0',
    cloud:'M6 18a4 4 0 0 1 0-8 6 6 0 0 1 12-1 4.5 4.5 0 0 1 0 9Z',
    shop:'M3 10V8l2-5h14l2 5v2M3 10q3 5 6 0q3 5 6 0q3 5 6 0M5 13v8h14v-8m-9 8v-5h4v5',
    screen:'M2 4h20v13H2zM8 21h8m-4 0v-4M6 8h12',
    box:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',
    check:'M21 12a9 9 0 1 1-9-9q4 0 6 2M8 12l3 3L21 5',
    sync:'M2 10a10 10 0 0 1 18-4M20 2v5h-5M22 14A10 10 0 0 1 4 18M4 22v-5h5',
    bell:'M5 11a7 7 0 0 1 14 0q0 5 2 6H3q2-2 2-6m5 9q2 3 4 0',
    time:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6v6l4 3',
    lambda:'M6 3h5l7 17h3M4 20l6-12'
  };
  function diagram(i){
    const color=['#286afd','#048d9d','#e06a11','#8553dc'][Math.floor(i/3)%4];
    const locations=[[92,198],[291,83],[490,198]],line='M92 207L291 92L490 207';
    return `<svg class="lab-art" viewBox="0 0 582 313" role="img" aria-label="${flows[i].map(e=>e.split('|')[0]).join(' to ')}">
      <rect y="-60" width="600" height="430" fill="url(#iso)" mask="url(#soft)" opacity=".82"/>
      <path d="${line}" stroke="${color}" stroke-width="5" fill="none" opacity=".52"/>
      <path class="trace" d="${line}" stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="16 99"/>
      ${flows[i].map((pair,k)=>{
        const [name,g]=pair.split('|'),[x,y]=locations[k];
        return `<g transform="translate(${x} ${y})"><path filter="url(#defocus)" fill="#1959dc" opacity=".32" d="M-76 20 0 -23 76 20 0 63Z"/>
          <path fill="url(#edge)" d="M-71 9v12Q-71 25 -64 29L-9 57Q0 62 9 57L64 29Q71 25 71 21V9Z"/>
          <path fill="url(#ivory)" stroke="#adc9ff" d="M-65 2 -9-25Q0-30 9-25L65 2Q78 10 65 17L9 45Q0 50-9 45L-65 17Q-78 10-65 2"/>
          <rect x="-45" y="-69" width="90" height="89" rx="19" fill="url(#edge)"/>
          <rect x="-45" y="-73" width="89" height="87" rx="19" fill="url(#front)" stroke="${color}" stroke-width="1.6"/>
          <g transform="translate(0 -29) scale(.61)">${art.logos[g]||`<path d="${glyph[g]}" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="scale(3.1) translate(-12 -12)"/>`}</g>
          <text y="90" text-anchor="middle" fill="var(--text)" font-size="18" font-weight="700">${name}</text></g>`
      }).join('')}</svg>`;
  }
  const holder=$('#labs'),pin=$('.lab-pin'),viewport=$('.lab-stage'),rail=$('.lab-rail'),
    list=$('#lab-jump'),meter=$('.lab-meter'),prev=$('#prev-lab'),next=$('#next-lab');
  const count=exercises.length;
  let idx=-1,span,first,total,lock=false;
  rail.innerHTML=exercises.map(({title,category,body,repo},i)=>`
    <article class="lab-slide" inert aria-label="Lab ${i+1} of ${count}">
      <div class="lab-text"><div class="discipline">${category}</div>
        <h3>${title}</h3><p>${body}</p>
        ${repo?`<a class="text-link" target="_blank" rel="noopener noreferrer" href="https://github.com/VENKATASUBBARAO13/${repo}">${icon('gh-mark')}View repository</a>`:`<button class="text-link" data-preview="internship" aria-haspopup="dialog">${icon('doc')}View internship certificate</button>`}
      </div>${diagram(i)}
    </article>`).join('');
  list.innerHTML='<option disabled value="">Jump to lab</option>'+exercises.map((l,i)=>`<option value="${i}">${pad2(i+1)} · ${l.title}</option>`).join('');
  list.value='';
  meter.innerHTML=exercises.map((l,i)=>`<button aria-label="Show lab ${i+1}, ${l.title}" title="${l.title}"></button>`).join('');
  const offset=()=>header.offsetHeight-holder.getBoundingClientRect().top-holder.clientTop;
  const auto=$('#lab-auto');
  let paused=false,visible=false,timer,holding=false,stopIndex=-1;
  function schedule(){
    clearTimeout(timer);
    if(paused||!visible||holding||motion.matches||document.hidden||document.body.classList.contains('modal')||
      nav.classList.contains('open')||rail.contains(document.activeElement)||list===document.activeElement)return;
    timer=setTimeout(()=>{
      if(window.getSelection()?.isCollapsed&&!$('#byte.talking'))show((idx+1)%count,true,true);
      schedule();
    },7000);
  }
  function playback(){
    auto.hidden=motion.matches;
    auto.title=paused?'Resume lab slideshow':'Pause lab slideshow';
    auto.setAttribute('aria-label',auto.title);
    auto.innerHTML=icon(paused?'play':'pause');
    schedule();
  }
  auto.onclick=()=>{paused=!paused;playback()};
  pin.addEventListener('pointerdown',()=>{holding=true;schedule()});
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{
    if(holding){holding=false;schedule()}
  });
  pin.addEventListener('focusin',schedule);
  pin.addEventListener('focusout',()=>queueMicrotask(schedule));
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',playback);
  const overlay=new MutationObserver(schedule);
  for(const el of [document.body,nav])overlay.observe(el,{attributes:true,attributeFilter:['class']});
  playback();
  function show(i,animate,automatic=false){
    if(i===idx)return;
    if(rail.contains(document.activeElement))viewport.focus({preventScroll:true});
    const old=idx;
    idx=i;
    const before=rail.children[old],after=rail.children[i],way=automatic||i>old?1:-1;
    for(const page of rail.children){
      page.getAnimations().forEach(a=>a.cancel());
      page.inert=page!==after;page.hidden=page!==after;
    }
    if(before&&animate&&!motion.matches){
      before.hidden=false;
      const out=tween(before,[{transform:'translateX(0)'},{transform:`translateX(${-way*103}%)`}],525,0,'cubic-bezier(.26,.76,.22,1)');
      out.onfinish=()=>{if(before.inert)before.hidden=true};
      tween(after,[{transform:`translateX(${way*103}%)`},{transform:'translateX(0)'}],525,0,'cubic-bezier(.26,.76,.22,1)');
    }
    prev.disabled=i===0;next.disabled=i===count-1;
    [...meter.children].forEach((b,k)=>{
      b.setAttribute('aria-pressed',String(k===i));b.classList.toggle('done',k<i);
    });
    $('#lab-count').innerHTML=`<b>${pad2(i+1)}</b> / ${count}`;
    $('#lab-announce').setAttribute('aria-live',automatic?'off':'polite');
    $('#lab-announce').textContent=`Lab ${i+1} of ${count}. ${exercises[i].title}`;
  }
  function sync(animate=true,requested=null){
    lock=false;
    const d=offset();
    // Autoplay changes slides without moving the document.
    const stop=Math.min(count-1,Math.max(0,1+Math.floor((d-first+.5)/span)));
    const delta=stop-stopIndex;
    const outside=d< -10||d>total+20;
    if(requested!==null||delta||outside){
      const target=requested??(!outside&&animate&&Math.abs(delta)===1&&idx>=0?
        Math.max(0,Math.min(count-1,idx+delta)):stop);
      stopIndex=stop;
      show(target,animate&&!outside);
    }
    if(visible)schedule();
  }
  function size(){
    span=Math.max(300,Math.min(540,Math.round(pin.clientHeight*.6)));
    first=Math.round(span*.81);total=first+(count-1)*span;
    holder.style.setProperty('--labs-distance',total+'px');sync(false);
  }
  function select(i){
    if(i<0||i>=count)return;
    const distance=i?first+Math.round((i-1+.29)*span):0;
    window.scrollTo({top:scrollY-offset()+distance,behavior:'instant'});sync(true,i);
  }
  next.onclick=()=>select(idx+1);prev.onclick=()=>select(idx-1);
  [...meter.children].forEach((b,i)=>b.onclick=()=>select(i));
  list.onchange=()=>{select(+list.value);list.value=''};
  pin.addEventListener('keydown',e=>{
    if(e.target===list||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();select(e.key==='Home'?0:e.key==='End'?count-1:idx+(e.key==='ArrowLeft'?-1:1));
  });
  horizontalGesture(viewport,dir=>select(idx+dir));
  size();new ResizeObserver(size).observe(pin);
  new IntersectionObserver(([e])=>{
    pin.classList.toggle('offscreen',!e.isIntersecting);
    visible=e.intersectionRatio>=.83;
    schedule();
  },{threshold:[0,.83]}).observe(pin);
  window.addEventListener('scroll',()=>{if(!lock){lock=true;requestAnimationFrame(()=>sync())}},{passive:true});
  return select;
})();
