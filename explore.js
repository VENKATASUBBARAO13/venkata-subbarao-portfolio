'use strict';
// The transfer lives in the dialog's top layer. Scroll restoration on reopen,
// mobile browser bar changes and delayed close events must not interrupt it.
let finishTransfer;
function matchCut(origin,box,target){
  const cut=document.createElement('div');
  cut.className='matchcut';
  cut.setAttribute('aria-hidden','true');
  const image=target.cloneNode(false);
  image.alt='';
  cut.append(image);
  dialog.append(cut);
  dialog.classList.add('entering');
  const end=target.getBoundingClientRect(),size=box.width;
  const startX=box.left+size/2,startY=box.top+box.height/2;
  const endX=end.left+end.width/2,endY=end.top+end.height/2;
  const cx=innerWidth/2,cy=innerHeight/2;
  const center=Math.min(innerWidth*.7,innerHeight*.52,430)/size;
  const pose=(x,y,scale,angle,roll=0)=>`translate3d(${x-size/2}px,${y-size/2}px,0) perspective(1100px) rotateZ(${roll}deg) rotateY(${angle}deg) scale(${scale})`;
  image.style.width=size+'px';
  const frame=origin.closest('.model-frames');
  frame.classList.add('carried');
  // Explicit intermediate rotations keep engines from shortening a full turn
  // into an interpolation between two identical end matrices.
  const flight=image.animate([
    {transform:pose(startX,startY,1,0),easing:'cubic-bezier(.34,0,.56,.72)'},
    {transform:pose((startX+cx)/2,(startY+cy)/2-25,(1+center)/2,180,-9),offset:.29,easing:'cubic-bezier(.44,.28,.42,1)'},
    {transform:pose(cx,cy,center,360,-2),offset:.58,easing:'cubic-bezier(.53,0,.19,1)'},
    {transform:pose(endX,endY,end.width/size,360)}
  ],{duration:960,fill:'both'});
  const animations=[flight,
    tween($('#project-content'),[{opacity:0},{opacity:1}],360,565),
    tween($('#close'),[{opacity:0},{opacity:1}],280,560),
    tween($('.dialog-body'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],365,595)
  ];
  function finish(){
    if(finishTransfer!==finish)return;
    finishTransfer=null;
    for(const a of animations)a?.cancel();
    cut.remove();
    dialog.classList.remove('entering');
    frame.classList.remove('carried');
  }
  finishTransfer=finish;
  flight.onfinish=flight.oncancel=finish;
}
motion.addEventListener('change',()=>finishTransfer?.());

(()=>{
  const viewer=$('#screens'),film=$('.film'),reel=$('.reel');
  const [prev,next]=all('.frame-controls button');
  const thumbs=$('.frame-picker'),caption=$('.frame-caption');
  let source,shots=[],index=0,zoomed=false,delta=0,wheelTime=-Infinity,settleTime=-Infinity,stop;
  function enlarge(value){
    zoomed=value;viewer.classList.toggle('magnified',value);
    [...reel.children].forEach((b,i)=>{
      b.setAttribute('aria-label',i===index?(value?'Fit screenshot':'Enlarge screenshot'):'View '+shots[i]);
      b.setAttribute('aria-pressed',String(value&&i===index));b.scrollTop=b.scrollLeft=0;
    });
  }
  function select(i){
    if(i<0||i>=shots.length)return;
    index=i;enlarge(false);reel.style.setProperty('--frame',-i);
    prev.disabled=i===0;next.disabled=i===shots.length-1;
    caption.innerHTML=`<span>${pad2(i+1)} / ${pad2(shots.length)}</span> ${shots[i]}`;
    [...thumbs.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
    const selected=thumbs.children[i];
    if(viewer.open&&thumbs.scrollWidth>thumbs.clientWidth){
      thumbs.scrollTo({left:selected.offsetLeft+(selected.clientWidth-thumbs.clientWidth)/2,behavior:motion.matches?'instant':'smooth'});
    }
    [...reel.children].forEach((b,k)=>{
      b.inert=k!==i;b.tabIndex=k===i?0:-1;b.classList.toggle('centered',k===i);
    });
  }
  function open(btn){
    source=btn;
    const id=btn.dataset.shots,item=projects.find(x=>x.id===id);
    stop=(offset()-introDistance)/step;
    shots=captures[id];delta=0;wheelTime=settleTime=-Infinity;
    $('#shots-title').textContent=item.title;
    const src=i=>'media/shots/'+id+(i+1)+'.webp';
    reel.innerHTML=shots.map((name,i)=>`<button type="button"><img src="${src(i)}" draggable="false" alt="${name}"></button>`).join('');
    thumbs.innerHTML=shots.map((name,i)=>`<button type="button" aria-label="Screenshot ${i+1}, ${name}" title="${name}"><img src="${src(i)}" alt="" draggable="false"></button>`).join('');
    [...reel.children].forEach((b,i)=>b.onclick=()=>i===index?enlarge(!zoomed):select(i));
    [...thumbs.children].forEach((b,i)=>b.onclick=()=>select(i));
    document.body.classList.add('modal');viewer.showModal();
    viewer.scrollTop=thumbs.scrollLeft=0;
    select(0);
  }
  prev.onclick=()=>select(index-1);next.onclick=()=>select(index+1);
  $('.shots-head button[aria-label="Close screenshots"]').onclick=()=>viewer.close();
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-shots]');if(btn)open(btn);
  });
  viewer.onclose=()=>{
    if(viewer.open)return;
    document.body.classList.remove('modal');
    if(Number.isFinite(stop))goTo(introDistance+step*stop);
    source?.focus({preventScroll:true});
  };
  viewer.addEventListener('click',e=>{
    if(e.target!==viewer)return;
    const b=viewer.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)viewer.close();
  });
  viewer.addEventListener('cancel',e=>{if(zoomed){e.preventDefault();enlarge(false)}});
  viewer.addEventListener('keydown',e=>{
    if(zoomed||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    select(e.key==='Home'?0:e.key==='End'?shots.length-1:index+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1));
    if(thumbs.contains(e.target))thumbs.children[index].focus({preventScroll:true});
    if(reel.contains(e.target))reel.children[index].focus({preventScroll:true});
  });
  viewer.addEventListener('wheel',e=>{
    if(zoomed||e.ctrlKey)return;
    e.preventDefault();e.stopPropagation();
    const now=performance.now(),amount=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?24:1);
    if(now-wheelTime>170||Math.sign(delta)!==Math.sign(amount))delta=0;
    wheelTime=now;
    if(now-settleTime<440)return;
    delta+=amount;
    if(Math.abs(delta)>24){select(index+Math.sign(delta));delta=0;settleTime=now}
  },{passive:false});
  horizontalGesture(film,dir=>{if(!zoomed)select(index+dir)});
  const form=$('#message-form'),status=$('#draft-status');
  function note(){
    for(const input of form.querySelectorAll('input,textarea')){
      input.setCustomValidity(input.value.trim()?'':'Please fill out this field.');
    }
    if(!form.reportValidity())return;
    const fields=new FormData(form);
    return {
      subject:'Portfolio enquiry from '+fields.get('sender').trim(),
      body:fields.get('body').trim()+'\r\n\r\n'+fields.get('sender').trim()+'\r\n'+fields.get('reply').trim()
    };
  }
  form.oninput=e=>{e.target.setCustomValidity('');status.textContent='Review and send the draft in your email app.'};
  form.onsubmit=e=>{
    e.preventDefault();const data=note();if(!data)return;
    status.textContent='Send the draft in your email app. If it didn’t open, use Copy message.';
    location.href=$('#email').href+'?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(data.body);
  };
  $('#copy-note').onclick=async()=>{
    const data=note();if(!data)return;
    try{
      await navigator.clipboard.writeText(data.subject+'\n\n'+data.body);
      status.textContent='Message copied. Paste it into an email to '+$('#email').textContent+'.';
    }catch{
      form.elements.body.select();status.textContent='Message selected. Copy it with your keyboard.';
    }
  };
})();
