'use strict';
(()=>{
  const toggle=$('#effects');
  const assistant=document.createElement('aside');
  assistant.id='byte';
  assistant.setAttribute('aria-label','Portfolio guide');
  assistant.innerHTML=`
    <button type="button" id="byte-face" aria-label="Byte, tell me about this section" aria-describedby="byte-message">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="enamel" x2=".24" y2="1"><stop stop-color="#fff"/><stop offset=".47" stop-color="#f1f8ff"/><stop offset="1" stop-color="#a4c3f4"/></linearGradient>
          <linearGradient id="cobalt" x1="0" x2=".36" y2="1"><stop stop-color="#72dfff"/><stop offset=".34" stop-color="#307aff"/><stop offset="1" stop-color="#1139a0"/></linearGradient>
          <linearGradient id="visor" x2=".4" y2="1"><stop stop-color="#31538a"/><stop offset=".48" stop-color="#0c1d45"/><stop offset="1" stop-color="#030e2a"/></linearGradient>
          <linearGradient id="jet" x2="0" y2="1"><stop stop-color="#58ffff"/><stop offset=".6" stop-color="#248cff"/><stop offset="1" stop-color="#205aff" stop-opacity="0"/></linearGradient>
        </defs>
        <path class="boost" d="M35 81Q50 122 65 81Z" fill="url(#jet)"/>
        <g stroke="#1e4e9d" stroke-width="1.7" stroke-linejoin="round">
          <path d="M50 22V8" stroke="#5a9bfa" stroke-width="4"/>
          <circle cx="50" cy="7" r="5.3" stroke="#d8f9ff" fill="url(#cobalt)"/>
          <rect x="32" y="71" width="36" height="15" rx="8" fill="url(#cobalt)"/>
          <path d="M25 55Q23 83 50 82Q77 83 75 55Z" fill="url(#enamel)"/>
          <path d="M28 60Q21 55 13 65C0 82 15 86 22 77Z" fill="url(#enamel)"/>
          <path class="wave" d="M72 60Q79 55 87 65C100 82 85 86 78 77Z" fill="url(#enamel)"/>
          <path d="M44 76C37 76 38 68 43 68C45 60 55 60 57 68C65 69 63 76 57 76Z" fill="#246fff" stroke="none"/>
          <rect x="4" y="30" width="92" height="24" rx="10" fill="url(#cobalt)" stroke="#c3e0ff"/>
          <rect x="12" y="14" width="76" height="48" rx="22" fill="url(#enamel)"/>
          <rect x="19" y="22" width="62" height="34" rx="16" fill="url(#visor)" stroke="#649cdd" stroke-width="2"/>
        </g>
        <path d="M27 32Q32 24 47 26" stroke="#fff" stroke-opacity=".38" stroke-linecap="round" stroke-width="2.6" fill="none"/>
        <g class="eyes" fill="#64f7ff"><rect x="32" y="32" width="8" height="13" rx="4"/><rect x="60" y="32" width="8" height="13" rx="4"/></g>
        <path d="M45 45Q50 51 55 45" fill="none" stroke="#83f9ff" stroke-width="2.8" stroke-linecap="round"/>
      </svg>
    </button>
    <div id="byte-message" role="status" hidden></div>`;
  const trail=document.createElement('div');
  trail.id='rain';
  trail.setAttribute('aria-hidden','true');
  document.body.append(assistant,trail);
  const face=$('#byte-face'),speech=$('#byte-message');

  // Recycle one sprite per logo so even a fast swipe leaves a short trail.
  const marks=['Kubernetes','Docker','AWS','GCP','Azure'];
  const drops=marks.map((name,i)=>{
    const el=document.createElement('i');
    if(art.logos[name]){
      el.innerHTML='<svg viewBox="-43 -43 86 86">'+art.logos[name]+'</svg>';
    }else{
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=80;
      const ctx=canvas.getContext('2d');
      const scale=name==='AWS' ? .47 : .53;
      ctx.translate(40,name==='AWS'?30:40);
      ctx.scale(scale,scale);
      const paint=cloudPainter(ctx);
      paint.logos[i-2]();
      el.append(canvas);
      if(name==='AWS'){
        el.className='aws-drop';
        const night=canvas.cloneNode();
        const white=night.getContext('2d');
        white.translate(40,30);white.scale(scale,scale);
        cloudPainter(white,'#f5faff').logos[0]();
        el.append(night);
      }
    }
    trail.append(el);
    return {el,animation:null};
  });
  let previous=null,cursor=0,distance=0;
  function sprinkle(x,y,subtle){
    const drop=drops[cursor++%drops.length];
    drop.animation?.cancel();
    const fall=28+Math.random()*12, drift=Math.random()*6-3;
    const size=.78+Math.random()*.14;
    const opacity=subtle ? .39 : .82;
    const position=(z,k)=>'translate3d('+(x-10+drift*z)+'px,'+(y+2+z*fall)+'px,0) scale('+(size*k)+')';
    drop.animation=drop.el.animate([
      {opacity:opacity*.76,transform:position(0,.85)},
      {opacity,transform:position(.09,1),offset:.16},
      {opacity:opacity*.52,transform:position(.44,.89),offset:.57},
      {opacity:0,transform:position(1,.48)}
    ],{duration:390+Math.random()*55});
  }
  function clearTrail(){
    previous=null;distance=0;
    for(const drop of drops)drop.animation?.cancel();
  }
  function rain(e){
    if(e.pointerType!=='mouse'||!enabled||motion.matches||document.hidden||!Element.prototype.animate)return;
    if(e.buttons||document.documentElement.classList.contains('starting')||
       e.target.closest?.('#byte,input,select,textarea,[contenteditable],dialog')||document.body.classList.contains('modal')){
      if(previous)clearTrail();
      return;
    }
    const x=e.clientX,y=e.clientY;
    const prev=previous;
    previous={x,y,time:e.timeStamp};
    const subtle=!!e.target.closest?.('a,button,canvas,nav');
    if(!prev||e.timeStamp-prev.time>440){
      distance=0;
      sprinkle(x,y,subtle);
      return;
    }
    const dx=x-prev.x,dy=y-prev.y,d=Math.hypot(dx,dy);
    if(d<.1)return;
    const spacing=subtle?25:21;
    let step=Math.max(0,spacing-distance);
    if(d>=spacing*drops.length)step=d-spacing*(drops.length-1);
    for(;step<=d;step+=spacing){
      const t=step/d;
      sprinkle(prev.x+dx*t,prev.y+dy*t,subtle);
    }
    distance=d-(step-spacing);
  }
  const projectFacts={
    eks:'Argo CD reported all 20 applications healthy on EKS. The first screenshot shows their sync status.',
    food:'All 11 React tests passed. SonarQube measured 96.55% frontend line coverage before the images shipped.',
    infra:'Development, testing and production share the same Terraform modules. Each tier can scale independently.',
    watch:'Stopping Node Exporter triggered a PagerDuty incident. Restoring it closed the incident. You can see both states in the screenshots.',
    cart:'A trip through this checkout starts at CloudFront, runs through API Gateway and Lambda, and ends with an order in DynamoDB.',
    build:'Maven builds the JAR in the first stage. Only the Java runtime and the packaged app travel to EC2 in the final image.',
    shop:'A single HTTPS request brings together Route 53, an ACM certificate, a load balancer and Nginx before it reaches the API.'
  };
  const milestones=[
    'A running EC2 host is only half the story. FoodRush also waits for its API to reach MySQL before it starts the frontend.',
    'The Terraform project repeats each subnet tier in a second Availability Zone. Look for the paired subnets in its screenshots.',
    'The same Terraform modules build three environments. The inputs change for development, testing and production.',
    'FoodRush passed all 11 React tests and the SonarQube quality gate before the pipeline published the images.',
    'The monitoring project includes a recovery drill. The PagerDuty screenshots show both the incident and its resolution.',
    'Argo CD reported all 20 applications healthy. Open the EKS project to follow the deployment from Git to the cluster.',
    'The GKE lab uses separate IP ranges for pods and services, with Cloud NAT for outbound traffic.',
    'The Azure labs compare deploying a Flask app on App Service with handling individual HTTP requests in Functions.'
  ];
  const labFacts=[
    'The two VPCs use different address ranges. Both sides need a route back for the connection to work.',
    'Route 53 handles the name. The load balancer uses the certificate from ACM to handle HTTPS.',
    'A private S3 bucket can still accept log exports. The bucket policy grants access to the service writing the logs.',
    'A healthy load balancer target only proves the health check passed. The database test checks the rest of the request path.',
    'A Terraform plan shows what will change before the apply step creates or modifies resources.',
    'Separate Auto Scaling groups let the frontend and backend grow at different rates.',
    'The Jenkins controller schedules a job. Its agent does the Maven build.',
    'The reviewer gets to inspect the saved Terraform plan before the production job runs.',
    'Systems Manager is one of three ways Venkata tested deploying the same Flask app to EC2.',
    'A readiness probe controls when a pod starts receiving traffic. A liveness probe helps Kubernetes decide when to restart it.',
    'The stopped exporter was intentional. It let Venkata test the full alert and recovery path through PagerDuty.',
    'EventBridge sets the schedule, Lambda starts the export and S3 keeps the archived logs.',
    'Changing a cart quantity tests the whole path from API Gateway through Lambda to DynamoDB.'
  ];
  const notes={
    overview:()=> 'Try turning the cloud. The same server stack carries AWS, Google Cloud and Azure.',
    about:()=> 'The seven featured projects use AWS. Look under Practice on GitHub for eight hands-on exercises on GCP and Azure.',
    experience:()=> 'During his internship, Venkata connected two VPCs and verified that Linux instances could reach each other using private IPs.',
    skills:()=> details.dataset.practice ? "Venkata completed hands-on labs on GCP and Azure. Where available, the GitHub icon opens the lab files." : `${$('.skill-heading h3').textContent} appears in ${$('.skill-heading span').textContent} here. Open an example to jump straight to the step that uses it.`,
    journey:()=>milestones[+$('#chapters [aria-pressed=true]').dataset.lesson],
    labs:()=>labFacts[all('.lab-meter button').findIndex(button=>button.getAttribute('aria-pressed')==='true')]||$('#lab-announce').textContent,
    projects:()=> wheel?`There are ${projects.length} featured projects. Turn the wheel or pick an icon to explore one.`:projectFacts[follow().id],
    certifications:()=> 'The cloud coursework covers Azure Fundamentals and Google Cloud AI. You can also open the two Tata certificates here.',
    github:()=> `Venkata logged ${$('#activity-total').textContent} across ${$('#days-title').textContent}. Each tower in the skyline represents one day.`,
    repositories:()=> $('.repo-filters [aria-pressed=true]').textContent==='Practice'?'These smaller repositories isolate one skill at a time, from Maven builds to Terraform approvals.':'Each project name opens the source on GitHub. Start with the EKS project to see how Git drives the deployment.',
    contact:()=> 'Venkata is open to junior cloud and DevOps roles. You can copy his email here or prepare a message in your mail app.'
  };
  const boxes={overview:'#network',about:'#laptop',experience:'.history',skills:'#skill-detail',journey:'.scene',
    labs:'.lab-stage',projects:'#stage',certifications:'.documents',github:'.calendar',repositories:'#repo-files',contact:'#message-form'};
  const clamp=(n,low,high)=>Math.min(high,Math.max(low,n));
  let section,dirty=true,px=0,py=0,navBottom=0;
  let enabled=true,hover=false,focused=false,expanded=false,timeout,request,last=0;

  try{enabled=localStorage.getItem('vs-extras')!=='off'}catch{}
  function speak(detail=false){
    speech.textContent=detail?notes[section||'overview']():'Hello, I’m Byte!';
    speech.hidden=false;
    assistant.classList.add('talking');
    const w=speech.offsetWidth,half=assistant.offsetWidth/2;
    const left=clamp(px-w/2,10,document.documentElement.clientWidth-w-10);
    speech.style.setProperty('--shift',left-px+'px');
    speech.style.setProperty('--tip',clamp(px-left,15,w-15)+'px');
    // Only inspect nearby text when a visitor asks Byte to speak.
    const h=speech.offsetHeight,above=py-half-9-h,below=py+half+9;
    let preferBelow=above<navBottom+4;
    if(!preferBelow&&below+h<innerHeight-8){
      const occupied=Array.from(document.querySelectorAll(
        'main :is(h1,h2,h3,p,button,a,label,input,select,textarea,strong,.tags,.role), #back-top.shown'
      ),el=>el.getBoundingClientRect()).filter(r=>r.width>2 && r.right>left && r.left<left+w && r.top<below+h && r.bottom>above);
      const coverage=y=>occupied.reduce((area,r)=>area+
        Math.max(0,Math.min(r.bottom,y+h)-Math.max(y,r.top))*
        Math.max(0,Math.min(r.right,left+w)-Math.max(left,r.left)),0);
      preferBelow=coverage(below)<coverage(above);
    }
    speech.classList.toggle('below',preferBelow);
  }
  function dismiss(){
    expanded=false;clearTimeout(timeout);
    speech.hidden=true;assistant.classList.remove('talking');wake();
  }
  face.addEventListener('pointerenter',e=>{
    if(e.pointerType==='touch')return;
    if(!enabled||!section)return;
    hover=true;clearTrail();
    if(!expanded)speak();
  });
  face.addEventListener('pointerleave',()=>{
    hover=false;
    if(!focused&&!expanded)dismiss();
    wake();
  });
  face.addEventListener('focus',()=>{if(face.matches(':focus-visible')){focused=true;speak()}});
  face.addEventListener('blur',()=>{focused=false;if(!hover)dismiss()});
  face.addEventListener('click',()=>{
    if(expanded){dismiss();if(hover||focused)speak();return}
    expanded=true;speak(true);
    timeout=setTimeout(()=>{dismiss();if(hover||focused)speak()},8200);
  });
  document.addEventListener('pointerdown',e=>{if(!assistant.contains(e.target))dismiss()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()});
  // Reserve the edge for travel and steer toward open space beside the illustration.
  let obstacles=[],mobileWidth=0;
  function measureClearance(width,pad){
    mobileWidth=width;
    const edge=width-2*pad-32;
    obstacles=[];
    for(const part of sections){
      const area=part.getBoundingClientRect();
      if(area.top>innerHeight||area.bottom<0)continue;
      const items=part.querySelectorAll('h1,h2,h3,p,button,a,select,label,input,textarea,summary,li,dt,dd,pre,.tags,.role-line,.status,.discipline,.calendar,.controls,.lab-footer,.contact-line,.documents,.milestones,.skill-group,.lab-header,.journey-head,.section-top,.repo-filters,.lab-slide:not([inert]) .lab-art text,.hub');
      for(const item of items){
        const r=item.getBoundingClientRect();
        if(r.right>edge&&r.height&&r.bottom>0&&r.top<innerHeight)obstacles.push(r);
      }
    }
    if(up.classList.contains('shown'))obstacles.push(up.getBoundingClientRect());
  }
  function boundary(y,radius){
    let edge=mobileWidth;
    for(const r of obstacles){
      const distance=Math.max(0,r.top-y-radius,y-radius-r.bottom);
      edge=Math.min(edge,mobileWidth-r.right+distance);
    }
    return edge;
  }
  const brand=$('header .brand'),actions=$('header .actions'),up=$('#back-top');
  const boxNodes=Object.fromEntries(Object.entries(boxes).map(([key,selector])=>[key,$(selector)]));
  const textArea=$('#about .wrap');
  let dock,route,phase=-1.25,lastY=scrollY,velocity=0;
  function measure(){
    dirty=false;
    const id=visibleSection==='github'&&$('#repositories').getBoundingClientRect().top<innerHeight*.51?'repositories':visibleSection||'overview';
    if(id!==section){section=id;dismiss()}
    const width=document.documentElement.clientWidth;
    const compact=innerWidth<=960;
    navBottom=header.offsetHeight;
    const pad=assistant.offsetWidth/2+5;
    const margin=textArea.getBoundingClientRect().right;
    const limit=width-pad-(width>1150?8:0);
    let left,right,top,bottom;
    if(compact){
      measureClearance(width,pad);
      const bounds=boxNodes[id].getBoundingClientRect();
      const low=navBottom+pad+8,high=Math.max(low,innerHeight-pad-70);
      const target=clamp((bounds.top+bounds.bottom)/2,low,high);
      let best=target,score=-Infinity;
      for(let y=low;y<=high;y+=10){
        const value=Math.min(72,boundary(y,pad+6))*5-Math.abs(y-target);
        if(value>score){best=y;score=value}
      }
      left=width-pad-19;right=width-pad;
      top=Math.max(low,best-30);bottom=Math.min(high,best+30);
    }else{
      const bounds=boxNodes[id].getBoundingClientRect();
      // Even mid-flight every x coordinate stays outside the text columns.
      left=Math.min(limit,Math.max(margin,bounds.right)+pad);
      right=Math.min(limit,left+Math.max(28,(limit-left)*.54));
      const low=navBottom+pad+6,high=Math.max(low,innerHeight-148-pad);
      top=clamp(bounds.top+6,low,Math.max(low,high-100));
      bottom=clamp(bounds.bottom-6,Math.min(high,top+100),high);
    }
    route={left,right,top,bottom,minimum:compact?left:Math.min(limit,margin+pad),maximum:compact?width:limit};
    if(dock!==compact||!px){
      dock=compact;px=(left+right)/2;py=(top+bottom)/2+(compact?0:16);
    }
    const delta=scrollY-lastY;
    lastY=scrollY;
    if(!motion.matches){
      phase+=clamp(delta*.002,-.46,.46);
      velocity=clamp(velocity+delta*.25,-44,44);
    }
  }
  function robot(time,dt){
    if(dirty)measure();
    if((hover||focused||expanded)&&assistant.classList.contains('flying')&&px>=route.minimum&&px<=route.maximum)return;
    const {left,right,top,bottom}=route;
    const calm=motion.matches;
    const span=bottom-top+right-left;
    if(!calm)phase+=dt*Math.min(.00083,.14/Math.max(1,span));
    velocity*=Math.exp(-dt/220);
    const angle=calm?0:phase;
    const x=(left+right)/2+(right-left)/2*Math.cos(angle);
    const y=(top+bottom)/2+(bottom-top)*.46*Math.sin(angle)+(calm?0:Math.sin(time*.0038)*2.1);
    const rate=calm?1:1-Math.exp(-dt/228);
    const step=Math.max(1,dt*.74);
    px+=calm?x-px:clamp((x-px)*rate,-step,step);
    py+=calm?y-py:clamp((y-py)*rate,-step,step);
    px=clamp(px,route.minimum,route.maximum);
    if(dock){
      const radius=assistant.offsetWidth/2;
      const free=boundary(py,radius+4);
      const size=clamp((free-3)/(radius*2),.44,1);
      px=clamp(px,mobileWidth-free+radius*size+2,mobileWidth-radius*size-1);
      assistant.style.setProperty('--byte-scale',size);
      assistant.classList.toggle('tucked',free<radius*2);
    }
    const tilt=calm?0:clamp(velocity*.18+(y-py)*.025,-9,9);
    assistant.style.transform='translate3d('+px+'px,'+py+'px,0) translate(-50%,-50%)';
    face.style.setProperty('--lean',tilt+'deg');
    if(!assistant.classList.contains('flying'))assistant.classList.add('flying');
  }
  function tick(time){
    request=0;
    if(!enabled||document.hidden||document.body.classList.contains('modal')||document.documentElement.classList.contains('starting'))return;
    const dt=Math.min(48,Math.max(1,time-last));last=time;
    robot(time,dt);
    if(!motion.matches&&!hover&&!focused&&!expanded)wake();
  }
  function wake(){if(!request&&enabled&&!document.hidden)request=requestAnimationFrame(tick)}
  function layout(){dirty=true;wake()}
  function change(){
    if(expanded||!speech.hidden)dismiss();
    layout();
  }
  function sync(){
    clearTrail();
    toggle.setAttribute('aria-pressed',String(enabled));
    assistant.inert=!enabled;
    if(!enabled)assistant.classList.remove('flying');
    dismiss();hover=focused=false;change();
  }
  toggle.onclick=()=>{
    enabled=!enabled;
    try{localStorage.setItem('vs-extras',enabled?'on':'off')}catch{}
    sync();
  };
  window.addEventListener('pointermove',rain,{passive:true});
  window.addEventListener('blur',clearTrail);
  document.documentElement.addEventListener('pointerleave',clearTrail);
  window.addEventListener('scroll',change,{passive:true});
  let settled;
  const state=new MutationObserver(()=>{
    change();
    clearTimeout(settled);
    settled=setTimeout(layout,620);
  });
  for(const sel of ['#lab-announce','#project-status','#journey-step'])state.observe($(sel),{childList:true});
  window.addEventListener('resize',change);
  document.addEventListener('visibilitychange',()=>{clearTrail();change()});
  document.addEventListener('cloudlanded',layout,{once:true});
  const resize=new ResizeObserver(layout);
  for(const el of [...Object.values(boxNodes),$('main'),header,actions,brand])resize.observe(el);
  const overlay=new MutationObserver(()=>{clearTrail();change()});
  for(const el of [document.body,nav])overlay.observe(el,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',sync);
  sync();
})();
