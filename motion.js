'use strict';
(()=>{
  const onView=(element,start,threshold=.26)=>{
    const watcher=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting && entry.intersectionRatio>=threshold){
        watcher.disconnect();
        start();
      }
    },{threshold:[0,threshold]});
    watcher.observe(element);
  };
  // Assemble the hardware and cloud independently.
  if(!motion.matches && scrollY<180 && !document.documentElement.classList.contains('starting')) {
    all('.cloud-model img, .cloud-model canvas').forEach((part,i)=>tween(part,[
      {transform:'translateY('+(i?-(24+6*i):23)+'%) scale(.84)',opacity:0},
      {opacity:1,offset:.28},
      {transform:'translateY(1.8%) scale(1)',offset:.77},
      {transform:'none',opacity:1}
    ],710,i*140,'cubic-bezier(.18,.73,.33,1)'));
  }
  const diagram=$('.diagram');
  function syncScene(){
    if(document.hidden||motion.matches||$('#overview').classList.contains('quiet'))diagram.pauseAnimations();
    else diagram.unpauseAnimations();
  }
  const visibility=new IntersectionObserver(entries=>{
    for(const e of entries)e.target.classList.toggle('quiet',!e.isIntersecting);
    syncScene();
  });
  visibility.observe($('#overview'));
  visibility.observe($('.workspace'));
  document.addEventListener('visibilitychange',syncScene);
  motion.addEventListener('change',syncScene);
  if(!motion.matches){
    all('.tech-node .lift').forEach((item,i)=>tween(item,[
      {opacity:0,transform:'scale(.2) translateY(18px)'},
      {opacity:1,transform:'scale(1.07) translateY(-4px)',offset:.68},
      {opacity:1,transform:'none'}],650,490+110*i));
  }
  const mouse=matchMedia('(hover:hover) and (pointer:fine)');
  all('.hero-actions .button, .hero-actions .social a, .documents button').forEach(item=>{
    const paper=!!item.closest('.documents');
    item.addEventListener('pointermove',e=>{
      if(motion.matches||!mouse.matches)return;
      const r=item.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      item.style.transform=paper?`perspective(720px) rotateY(${13*x}deg) rotateX(${-14*y}deg) translateY(-4px)`:`translate(${x*9}px,${y*8-2}px)`;
    });
    item.addEventListener('pointerleave',()=>{item.style.transform=''});
  });
  const lines=$('.reading-line'),history=$('.history');
  let ticking=false;
  function readProgress(){
    const box=history.getBoundingClientRect();
    lines.style.transform='scaleX('+clamp01(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
    history.style.setProperty('--read',clamp01((innerHeight*.82-box.top)/(box.height*.85)));
    ticking=false;
  }
  function requestProgress(){
    if(!ticking)requestAnimationFrame(readProgress);
    ticking=true;
  }
  readProgress();
  addEventListener('scroll',requestProgress,{passive:true});
  addEventListener('resize',requestProgress);
  onView($('.milestones'),()=>{
    if(motion.matches)return;
    const counters=all('.milestones [data-count]').map(node=>{
      const final=node.textContent;
      const from=Number(node.dataset.from||0);
      const digits=final.split('.')[1]?.length||0;
      node.textContent=from.toFixed(digits);
      return {node,final,from,digits};
    });
    const start=performance.now();
    function update(now){
      let pending=false;
      counters.forEach(({node,final,from,digits},i)=>{
        const t=motion.matches?1:clamp01((now-start-i*55)/1100);
        const value=t===1?final:(from+(Number(final)-from)*(1-(1-t)**3)).toFixed(digits);
        if(node.textContent!==value)node.textContent=value;
        if(t<1)pending=true;
      });
      if(pending)requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });

  // The HTML terminal follows the four projected corners of the orthographic screen.
  const laptop=$('#laptop'), screen=laptop.querySelector('pre');
  const snippets={
    profile:[['name','Venkata Subbarao'],['based_in','Vijayawada, India'],['degree','B.Tech · CSE'],['class_of','2026'],['focus','Multicloud & DevOps']],
    stack:[['cloud','AWS, GCP, Azure'],['provision','Terraform'],['deploy','Docker, Kubernetes'],['delivery','Actions, Argo CD'],['monitor','Prometheus, Grafana']],
    roles:[['level','Entry level'],['location','Across India'],['cloud','Multicloud Engineer'],['support','Cloud Support'],['devops','Junior DevOps Engineer']]
  };
  function setScreen(key){
    const data=snippets[key];
    all('[data-code]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.code===key)));
    screen.innerHTML=`<span><b>$</b> cat ${key}.yml</span>`+data.map(([k,v])=>`<span><em>${k}</em>: ${v}</span>`).join('')+'<span><b>$</b> <i></i></span>';
    $('#screen-text').textContent=data.map(l=>l.join(' ')).join('. ');
    [...screen.children].forEach((row,i)=>tween(row,[{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],180,i*60));
  }
  let chosen='profile',played=false;
  function displayScreen(){
    played=true;
    laptop.classList.add('on');
    setScreen(chosen);
  }
  const sheet=new Image();
  sheet.fetchPriority="low";
  if(!motion.matches&&!navigator.connection?.saveData)sheet.src='media/hinge.webp';
  onView(laptop,async()=>{
    if(played || motion.matches || !sheet.src){displayScreen();return}
    try{await sheet.decode()}catch{displayScreen();return}
    if(played)return;
    const bed=laptop.querySelector('.frames');
    bed.style.backgroundImage='url("'+sheet.src+'")';
    laptop.classList.add('booting');
    const start=performance.now();
    let last=-1;
    const open=now=>{
      const frame=Math.max(0,Math.floor((now-start)/39));
      if(frame>=20 || motion.matches || played){
        laptop.classList.remove('booting');
        if(!played)displayScreen();
        return;
      }
      if(frame!==last){
        bed.style.backgroundPosition=(frame%5*25)+'% '+(Math.floor(frame/5)*100/3)+'%';
        last=frame;
      }
      requestAnimationFrame(open);
    };
    requestAnimationFrame(open);
  },.34);
  all('[data-code]').forEach(btn=>btn.addEventListener('click',()=>{
    chosen=btn.dataset.code;
    displayScreen();
  }));


  // Links are a curated index of public repositories, independent of API availability.
  const notes=[
    [
      'Deploys a storefront and Flask API to Amazon EKS. Argo CD syncs application changes from Git.',
      'Tests the food ordering app, checks code quality and rolls out versioned images to EC2 through Systems Manager.',
      'Reuses network, compute and database modules to create separate development, test and production environments.',
      'Collects host metrics and tests the alert path from a stopped exporter to a resolved PagerDuty incident.',
      'Serves CloudCart through CloudFront and handles shopping carts and orders with Lambda and DynamoDB.',
      'Builds a Spring Boot JAR in one Docker stage and runs it alongside a separate Streamlit container on EC2.',
      'Routes encrypted storefront requests through a load balancer and Nginx to separate web and API servers.',
      'Connects a Flask service on EC2 to MySQL on RDS and checks the health of each application tier.'
    ],[
      'Explores how Kubernetes exposes services, checks container health, scales workloads and limits access.',
      'Seven days of Terraform exercises covering input variables, outputs, modules and state management.',
      'Validates a Terraform plan in GitHub Actions and waits for a reviewer before applying it to production.',
      'Runs Maven builds on a Jenkins agent while the controller schedules and tracks each job.',
      'Compares three ways to deploy a Flask app to EC2 and checks the health endpoint after each deployment.',
      'Schedules a Lambda function to export CloudWatch logs to a private S3 bucket for archival.'
    ]
  ];
  const repos=[
    portfolioWork.map(p=>[p.repo,p.tags.slice(0,3).join(' · ')]),
    [
      ['Kubernetes-practice','Deployments · Probes · RBAC'],
      ['Terraform-practice','Variables · Modules · State'],
      ['github-actions-tf-testing','Plan review · Environment approvals'],
      ['Jenkins-controller-agent-practice','Jenkins · Maven'],
      ['aws-python-app-github-actions-deployment','Flask · EC2 · Systems Manager'],
      ['AWS-EC2-Log-Automation-and-S3-Archival-Project','CloudWatch · Lambda · S3']
    ].map(([name,note])=>['https://github.com/VENKATASUBBARAO13/'+name,note])
  ];
  repos[1].unshift(...cloudPractice.map(([name,stack])=>[practiceURL(name),stack]));
  notes[1].unshift(...cloudPractice.map(row=>row[2]));
  const repoControls=all('.repo-filters button'), repoFiles=$('#repo-files'),more=$('#more-repos');
  let repoSet=0;
  function listRepos(list,animate=true){
    repoSet=list;
    repoControls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===list)));
    repoFiles.innerHTML=repos[list].map(([url,stack],i)=>`<a href="${url}" target="_blank" rel="noopener noreferrer" ${i>=4?'hidden':''}>
      ${icon('branch')}<div class="repo-title"><strong>${url.split('/').pop()}</strong><p>${notes[list][i]}</p></div><span>${stack}</span>${icon('gh-mark')}</a>`).join('');
    more.setAttribute('aria-expanded','false');
    more.textContent='Show all '+repos[list].length+' repositories';
    if(animate)[...repoFiles.children].slice(0,4).forEach((r,i)=>tween(r,[{transform:'translateX(-10px)',opacity:0},{transform:'none',opacity:1}],320,i*57));
  }
  listRepos(0,false);
  $('.milestones a[href="#repositories"]').addEventListener('click',()=>{
    listRepos(1,false);
    more.click();
  });
  repoControls.forEach((b,index)=>b.addEventListener('click',()=>listRepos(index)));
  more.addEventListener('click',()=>{
    const expand=more.getAttribute('aria-expanded')==='false';
    [...repoFiles.children].slice(4).forEach((r,i)=>{
      r.hidden=!expand;
      if(expand)tween(r,[{transform:'translateY(-8px)',opacity:0},{transform:'none',opacity:1}],330,i*40);
    });
    more.textContent=expand?'Show fewer repositories':'Show all '+repos[repoSet].length+' repositories';
    more.setAttribute('aria-expanded',String(expand));
    if(!expand)more.scrollIntoView({block:'nearest'});
    else repoFiles.children[4].focus({preventScroll:true});
  });
  // Search and keyboard shortcuts share the real navigation and selection paths.
  const finder=$('#finder'),field=$('#query'),results=$('#results');
  const destinations=[
    ...links.map(a=>[a.textContent,'Section',()=>{location.hash=a.hash;$(a.hash).scrollIntoView()}]),
    ...projects.map((item,i)=>[item.title,'Project',()=>{
      if(pool.length!==projects.length)filter('All');
      choose(i);stage.focus({preventScroll:true});
    },[item.repo.split('/').pop(),item.id==='food'?'FoodRush':'',...item.tags].join(' ')]),
    ...all('#tech-list button').map(b=>[b.dataset.skill,'Skill',()=>{
      showSkill(b.dataset.skill);
      const narrow=matchMedia('(max-width:800px)').matches;
      (narrow?details:b).focus({preventScroll:true});
      (narrow?details:$('#skills')).scrollIntoView({block:'start'});
    }]),
    ...exercises.map(({title,terms,category},i)=>[title,'Lab',()=>{
      jumpToLab(i);$('.lab-stage').focus({preventScroll:true});
    },terms+' '+category]),
    ['Resume','Document',()=>$('[data-preview="resume"]').click()]
  ];
  function search(){
    const term=field.value.trim().toLowerCase();
    results.replaceChildren();
    const matches=destinations.filter(([name,type,,tags])=>[name,type,tags].join(' ').toLowerCase().includes(term));
    for(const [name,type,visit] of matches){
      const b=document.createElement('button');
      b.innerHTML=`<span>${name}</span><small>${type}</small>`;
      b.addEventListener('click',()=>{finder.close();document.body.classList.remove('modal');visit()});
      results.append(b);
    }
    if(!matches.length)results.innerHTML='<p>No matches. Try “AWS” or “Docker”.</p>';
    results.scrollTop=0;
  }
  function find(){
    menu(false);
    field.value='';search();
    document.body.classList.add('modal');
    finder.showModal();
    field.focus();
  }
  $('#find').addEventListener('click',find);
  $('#cancel-search').addEventListener('click',()=>finder.close());
  field.addEventListener('input',search);
  finder.addEventListener('click',e=>{if(e.target===finder)finder.close()});
  finder.addEventListener('close',()=>{if(!$('dialog[open]'))document.body.classList.remove('modal')});
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault();
      if(finder.open)finder.close();
      else if(!$('dialog[open]'))find();
    }
    if(!finder.open)return;
    if(e.key==='Enter'&&e.target===field){e.preventDefault();results.querySelector('button')?.click()}
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault();
      const choices=[field,...results.querySelectorAll('button')];
      choices[mod(choices.indexOf(document.activeElement)+(e.key==='ArrowUp'?-1:1),choices.length)].focus();
    }
  });
})();
