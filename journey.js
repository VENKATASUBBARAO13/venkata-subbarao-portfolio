'use strict';
(()=>{
  // The visible title cycles, while the accessible list stays still.
  const roles=[
    'Multicloud Engineer',
    'Junior DevOps Engineer',
    'Junior Cloud Engineer',
    'Cloud Infrastructure Engineer',
    'Associate DevOps Engineer',
    'Cloud Support Engineer',
    'Cloud Operations Engineer',
    'Junior Site Reliability Engineer (SRE)'
  ];
  const line=$('.role'), pause=$('#pause-roles');
  $('#all-roles').textContent='Open to roles including '+roles.join(', ')+'.';
  let slot=0, timer, paused=false, inView=true;
  function advance(){
    const old=line.lastElementChild;
    const before=pause.getBoundingClientRect().left;
    slot=(slot+1)%roles.length;
    const next=document.createElement('span');
    next.textContent=roles[slot];
    line.replaceChildren(next);
    if(motion.matches)return;
    line.prepend(old);
    old.classList.add('out');
    const delta=before-pause.getBoundingClientRect().left;
    // Move the pause control with the title and let the outgoing line clear it.
    tween(pause,[{transform:'translateX('+delta+'px)'},{transform:'none'}],480,delta>0?190:0);
    const done=tween(old,[
      {opacity:1,transform:'none'},
      {opacity:0,transform:'translateY(-80%) rotateX(46deg)',filter:'blur(3px)'}
    ],320,0,'cubic-bezier(.5,0,.68,.77)');
    done.onfinish=()=>old.remove();
    tween(next,[
      {opacity:0,transform:'translateY(80%) rotateX(-45deg)',filter:'blur(3px)'},
      {opacity:1,transform:'none',filter:'blur(0px)'}
    ],600,165);
  }
  function runRoles(){
    clearInterval(timer);
    const label=motion.matches?'Show next role':paused?'Resume role animation':'Pause role animation';
    pause.title=label;
    pause.setAttribute('aria-label',label);
    pause.innerHTML=icon(motion.matches||paused?'play':'pause');
    if(inView&&!document.hidden&&!paused&&!motion.matches&&!document.documentElement.classList.contains('starting'))timer=setInterval(advance,3150);
  }
  pause.addEventListener('click',()=>{
    if(motion.matches)advance();
    else paused=!paused;
    runRoles();
  });
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;runRoles()}).observe(line);
  document.addEventListener('visibilitychange',runRoles);
  document.addEventListener('cloudlanded',runRoles,{once:true});
  motion.addEventListener('change',runRoles);
  runRoles();

  const tech=['AWS','GCP','Azure','Terraform','Docker','Kubernetes','GitHub Actions'];
  $('.hero-skills').innerHTML=tech.map(name=>{
    const symbol=['AWS','GCP','Azure'].includes(name)?'':name==='GitHub Actions'?icon('gh-mark'):
      `<svg viewBox="-46 -46 92 92" aria-hidden="true">${art.logos[name]}</svg>`;
    return `<button data-skill="${name}" aria-label="See ${name} examples">${symbol}${name}</button>`;
  }).join('');
  // Reuse the provider marks from the rotating cloud at badge resolution.
  ['AWS','GCP','Azure'].forEach((name,index)=>{
    const button=$(`.hero-skills [data-skill="${name}"]`);
    const mark=document.createElement('canvas');
    mark.width=144;
    mark.height=index===0?80:144;
    mark.setAttribute('aria-hidden','true');
    button.prepend(mark);
    function draw(){
      const ctx=mark.getContext('2d');
      ctx.save();
      ctx.clearRect(0,0,mark.width,mark.height);
      ctx.translate(72,index===0?22:72);
      const scale=[.86,.95,1.09][index];
      ctx.scale(scale,scale);
      const dark=document.documentElement.dataset.theme==='dark';
      cloudPainter(ctx,dark?'#f5faff':'#18283f').logos[index]();
      ctx.restore();
    }
    draw();
    if(index===0)new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  });
  // Reveal the new page from the actual switch, including after a scroll.
  let switching=false;
  theme.addEventListener('click',async()=>{
    if(switching)return;
    if(motion.matches){switchTheme();return}
    switching=true;
    const root=document.documentElement;
    const box=theme.getBoundingClientRect();
    const x=box.left+box.width/2,y=box.top+box.height/2;
    const radius=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)));
    const reveal=[0,radius].map(r=>({clipPath:`circle(${r}px at ${x}px ${y}px)`}));
    const timing={duration:665,easing:'cubic-bezier(.22,.65,.29,1)'};
    const initial=root.dataset.theme;
    const change=()=>{if(root.dataset.theme===initial)switchTheme()};
    let cover;
    try{
      root.classList.add('revealing');
      if(document.startViewTransition){
        const transition=document.startViewTransition(change);
        await transition.ready;
        await root.animate(reveal,{...timing,pseudoElement:'::view-transition-new(root)'}).finished;
        await transition.finished;
      }else{
        cover=document.createElement('div');
        cover.className='theme-cover';
        cover.style.background=initial==='dark'?'#f8fbff':'#0a1220';
        document.body.append(cover);
        await cover.animate(reveal,{...timing,duration:420,fill:'forwards'}).finished;
        change();
        await cover.animate([{opacity:1},{opacity:0}],{duration:180}).finished;
      }
    }catch{change()}
    finally{
      cover?.remove();
      root.classList.remove('revealing');
      switching=false;
    }
  });

  // Milestones point to a project stage or relevant training.
  const steps=[
    ['AWS foundations','EC2, Linux and RDS','full','food',1,
      'EC2 and database connectivity',
      'I ran a containerized application on EC2, connected its API to RDS MySQL and used Systems Manager to initialize the database.'],
    ['Cloud networking','VPC, subnets and security groups','hero','infra',0,
      'Network isolation across two zones',
      'I separated public, application and database subnets across two Availability Zones, then used route tables and security groups to control traffic.'],
    ['Infrastructure as code','Terraform modules and environments','infra','infra',1,
      'Reusable Terraform modules',
      'I defined load balancers, launch templates and Auto Scaling groups in Terraform so development, testing and production could share the same configuration.'],
    ['Automated releases','Docker, GitHub Actions and ECR','build','food',0,
      'CI/CD with GitHub Actions',
      'I added tests and a SonarQube quality gate before publishing Docker images to Amazon ECR. Frontend line coverage reached 96.55%.'],
    ['Observability','CloudWatch, Prometheus and Grafana','watch','food',2,
      'Monitoring and deployment recovery',
      'I automated recovery with Systems Manager and Docker Compose, then used CloudWatch, Prometheus and Grafana to check the application and its EC2 host.'],
    ['Kubernetes & GitOps','Amazon EKS, Argo CD and EFK','eks','eks',1,
      'GitOps with Amazon EKS and Argo CD',
      'I deployed 20 applications on Amazon EKS. Argo CD kept them in sync with Git, Ingress NGINX routed requests and the EFK stack collected logs.'],
    ['Google Cloud (GCP)','IAM, Cloud Run and GKE','gcp',null,1,
      'Networking for private GKE nodes',
      'In a Terraform lab, I traced how pods and services use separate subnet ranges and how private GKE nodes reach the internet through Cloud NAT.'],
    ['Microsoft Azure','AKS, App Service and Functions','azure',null,2,
      'Setting up AKS with Terraform',
      'I worked through a lab that places an AKS cluster and a Linux administration VM on an Azure virtual network. I then traced how a LoadBalancer Service exposes the sample application.']
  ];
  const track=$('#journey'),frame=track.querySelector('.wrap');
  const chapters=$('#chapters'),scene=$('.scene'),lesson=$('#lesson-copy');
  const topButton=$('#back-top'), head=$('header');
  chapters.innerHTML=steps.map(([name,tools],i)=>`<button data-lesson="${i}" aria-controls="lesson-copy"><strong>${name}</strong><span>${tools}</span></button>`).join('');
  let active=-1,spin=()=>{},length=1,first,travel,queued=false,visible=false;
  function display(i,animate){
    if(i===active)return;
    const [,,asset,id,stage,headline,copy]=steps[i];
    const project=projects.find(item=>item.id===id);
    const dir=i>=active?1:-1;
    active=i;
    [...chapters.children].forEach((btn,index)=>btn.setAttribute('aria-pressed',String(index===i)));
    chapters.style.setProperty('--filled',i/(steps.length-1));
    $('#journey-step').textContent=pad2(i+1)+' / '+pad2(steps.length);
    const old=scene.firstElementChild;
    scene.replaceChildren();
    if(project){
      scene.insertAdjacentHTML('afterbegin',feature({id:asset,alt:''}));
      spin=turntable(scene.firstElementChild,asset);
    }else{
      const cloud=document.createElement('div');
      cloud.className='model-frames lesson-cloud';
      cloud.innerHTML=$('.cloud-model').innerHTML;
      scene.append(cloud);
      const {draw}=cloudPainter(cloud.querySelector('canvas').getContext('2d'));
      let angle=.328,frame;
      spin=(x)=>{
        cancelAnimationFrame(frame);
        const target=.328-.48*x;
        function ease(){
          angle+=(target-angle)*.18;
          draw(angle,stage,stage);
          if(cloud.isConnected&&Math.abs(target-angle)>.003)frame=requestAnimationFrame(ease);
        }
        ease();
      };
      spin(0);
    }
    const current=scene.firstElementChild;
    const focused=lesson.contains(document.activeElement);
    const link=project?`<button class="text-link" data-project="${id}" data-stage="${stage}" aria-haspopup="dialog">${icon('folder')}<span>${project.title}</span></button>`:
      `<a class="text-link" href="${practiceURL(cloudPractice[stage===1?0:1][0])}" target="_blank" rel="noopener noreferrer">${icon('gh-mark')}<span>${stage===1?'GKE':'AKS'} Terraform practice</span></a>`;
    lesson.innerHTML=`<h3>${headline}</h3><p>${copy}</p>${link}`;
    if(focused)lesson.querySelector('button,a').focus({preventScroll:true});
    if(!animate||motion.matches)return;
    if(old){
      scene.append(old);
      const fade=tween(old,[{opacity:1,transform:'none'},{opacity:0,transform:`translate3d(0,${-dir*22}%,-190px) rotateX(${dir*40}deg) scale(.78)`}],295);
      fade.onfinish=()=>old.remove();
    }
    tween(current,[{opacity:0,transform:`translate3d(0,${dir*35}%,-170px) rotateX(${-dir*40}deg) scale(.73)`},
      {opacity:1,offset:.54},{opacity:1,transform:'none'}],550,85);
    [...lesson.children].forEach((row,n)=>tween(row,[{opacity:0,transform:`translateY(${dir*14}px)`},
      {opacity:1,transform:'none'}],400,40+n*55));
  }
  // Read the page's native scroll position. The page is never wheel-locked.
  function offset(){return head.offsetHeight-track.getBoundingClientRect().top-track.clientTop}
  function follow(animate=true){
    queued=false;
    const d=offset();
    const next=Math.max(0,Math.min(steps.length-1,Math.floor((d-first+.5)/length)+1));
    display(next,animate&&d>-50&&d<travel+50);
    const show=scrollY>Math.min(innerHeight*.57,460);
    topButton.classList.toggle("gallery-top",gallery.getBoundingClientRect().bottom>=innerHeight-90&&gallery.getBoundingClientRect().top<innerHeight);
    if(show!==visible){
      visible=show;topButton.inert=!show;topButton.classList.toggle('shown',show);
    }
  }
  function measure(){
    // Keep the scroll interval stable as phone browser bars collapse.
    const h=innerWidth<=555?$('.lab-pin').clientHeight:frame.clientHeight;
    length=Math.min(675,Math.max(340,Math.round(h*.65)));
    first=Math.round(length*.78);
    travel=first+Math.round((steps.length-1.2)*length);
    track.style.setProperty('--journey-travel',travel+'px');
    follow(false);
  }
  function select(i){
    const pos=i===0?0:first+(i-1+.25)*length;
    window.scrollTo({top:scrollY-offset()+pos,behavior:'instant'});
    follow();
  }
  scene.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||motion.matches)return;
    const r=scene.getBoundingClientRect();spin((e.clientX-r.left)/r.width*2-1);
  });
  scene.addEventListener('pointerleave',()=>spin(0));
  chapters.addEventListener('click',e=>{
    const btn=e.target.closest('[data-lesson]');
    if(btn)select(+btn.dataset.lesson);
  });
  chapters.addEventListener('keydown',e=>{
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const i=e.key==='Home'?0:e.key==='End'?steps.length-1:mod(active+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1),steps.length);
    select(i);chapters.children[i].focus({preventScroll:true});
  });
  topButton.addEventListener('click',e=>{
    e.preventDefault();
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    $('.brand').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});
  });
  measure();
  new ResizeObserver(measure).observe(frame);
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>follow())}},{passive:true});
  window.addEventListener('pageshow',()=>follow(false));
})();
