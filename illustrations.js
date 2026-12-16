/* Technology controls and the interconnect behind the interactive cloud. */
const art = (() => {
  const seq = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const wheel = (blue='#326ce5') => `<g>
    <path fill="${blue}" d="M-3-38Q0-39.5 3-38L29-25Q32-24 33-20L39 7Q39.7 11 37 14L19 36Q17 38 14 38H-14Q-17 38-19 36L-37 14Q-39.7 11-39 7L-33-20Q-32-24-29-25Z"/>
    <g fill="white" stroke="white"><circle r="23" fill="none" stroke-width="4.4"/>
    ${seq(7,i=>`<g transform="rotate(${i*360/7})"><path stroke="none" d="M-2.6-3-1.55-19.5Q-4-21-2-22L-1.55-30.5Q0-34 1.55-30.5L2-22Q4-21 1.55-19.5L2.6-3Z"/></g>`)}
    <circle r="6"/></g><circle r="2.8" fill="${blue}"/></g>`;
  const tfParts=['M-33-36-13-25V-3L-33-14Z','M-10-23 10-12V10L-10-1Z','M13-12 33-23V-1L13 10Z','M-10 2 10 13V35L-10 24Z'];
  const terraform = (c='#7650e5',s='#512abd') => tfParts.map((d,i)=>`<path fill="${i===2?s:c}" d="${d}"/>`).join('');
  const docker = (color='#0879ee') => `<g fill="${color}">
    ${[[0,1,2,3,4],[1,2,3],[3]].map((row,y)=>row.map(x=>`<rect x="${-34+x*11}" y="${-6-y*10}" rx=".6" width="9.5" height="8.6"/>`).join('')).join('')}
    <path d="M-39 5H17Q24 5 27 2Q21-5 25-14Q32-11 34-4Q39-6 45-3Q42 4 32 6Q26 29-6 29Q-36 29-39 5Z"/>
    </g>`;
  const github = (color='#162033') => `<use href="#gh-mark" x="-35" y="-35" width="70" height="70" style="color:${color}"/>`;
  const logos = {Kubernetes:wheel(),Docker:docker(),Terraform:terraform(),'GitHub Actions':github()};
  const defs = `<defs>
    <linearGradient id="ivory" x2=".5" y2="1"><stop stop-color="#ecf5ff"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#f4f9ff"/></linearGradient>
    <linearGradient id="edge" x1="0" x2="1"><stop stop-color="#dceaff"/><stop offset=".47" stop-color="#c4dbff"/><stop offset=".55" stop-color="#93b8ff"/><stop offset="1" stop-color="#c4dafe"/></linearGradient>
    <linearGradient id="blue" x2=".95" y2=".2"><stop stop-color="#679dff"/><stop offset=".48" stop-color="#4b84ff"/><stop offset=".57" stop-color="#245ceb"/><stop offset="1" stop-color="#588eff"/></linearGradient>
    <linearGradient id="front" x2="0" y2="1"><stop stop-color="white"/><stop offset=".65" stop-color="#fff"/><stop offset="1" stop-color="#e7f0ff"/></linearGradient>
    <filter id="defocus" x="-60%" y="-100%" width="220%" height="350%"><feGaussianBlur stdDeviation="11"/></filter>
    <filter id="tShadow" x="-60%" y="-60%" width="220%" height="250%"><feGaussianBlur stdDeviation="6"/></filter>
    <pattern id="iso" width="78" height="42" patternUnits="userSpaceOnUse"><path fill="none" stroke="currentColor" stroke-width=".8" d="M0 0 78 42M0 42 78 0"/></pattern>
    <radialGradient id="fade"><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="soft"><rect x="-120" y="-60" width="840" height="570" fill="url(#fade)"/></mask>
  </defs>`;
  function node(label,x,y,s=1) {
    return `<a href="#skills" data-skill="${label}" class="tech-node" aria-label="Explore ${label}" transform="translate(${x} ${y})">
      <title>Explore ${label}</title>
      <ellipse rx="58" ry="21" cy="47" fill="#528cfb" filter="url(#tShadow)" opacity=".2"/>
      <g class="lift">
        <path d="M-50-31Q-50-46-36-47L30-51Q44-52 49-41L52-33V31Q52 45 37 47L-28 51Q-44 52-49 39Z" fill="url(#edge)" stroke="#6693e0" stroke-width="1.5"/>
        <rect x="-51" y="-51" width="98" height="96" rx="18" fill="url(#front)" stroke="#7ba4ef" stroke-width="1.5"/>
        <rect x="-48" y="-48" width="92" height="90" rx="15" fill="none" stroke="#fff" stroke-width="2.5"/>
        <g transform="translate(-2 -4) scale(${s})">${logos[label]}</g>
      </g></a>`;
  }
  function network(){
    const links=['M95 142V160Q95 167 103 171L227 236','M505 142V160Q505 167 497 171L373 236','M96 339V324Q96 317 104 313L230 247','M504 339V324Q504 317 496 313L370 247'];
    const buses=links.map((d,i)=>`<path d="${d}" fill="none" stroke="#83aafb" stroke-width="2.4" stroke-dasharray="6 5"/><circle r="4.5" fill="#377bff" stroke="#def" stroke-width="1.6"><animateMotion dur="${3.7+i*.28}s" repeatCount="indefinite" path="${d}" begin="-${.75+i*.6}s"/></circle>`).join('');
    return `<svg viewBox="0 0 600 430" class="diagram" xmlns="http://www.w3.org/2000/svg" aria-label="Interactive cloud infrastructure illustration">
      ${defs}
      <rect x="-120" y="-60" width="840" height="570" mask="url(#soft)" fill="url(#iso)"/>
      <g fill="none" stroke="#699bfa" opacity=".58" stroke-width="1.4" stroke-dasharray="4 5">
        <path d="M-10 219 44 190Q52 186 60 190L300 321 540 190Q548 186 556 190L610 219M10 234 81 272M590 234 519 272M155 93 276 28Q300 15 324 28L445 93M148 355 290 431M452 355 310 431"/>
        <path d="M186 315 186 359 300 419 414 359V315M196 110V69M403 110V69"/>
      </g>
      ${[[36,195],[197,67],[407,68],[73,268],[524,270],[188,361],[412,361],[303,401],[5,234],[593,235],[257,32],[481,404]].map(([x,y],i)=>i%3===0?`<path d="M-5 0H5M0-5V5" transform="translate(${x} ${y})" stroke="#7ba6ff" stroke-width="2"/>`:`<circle cx="${x}" cy="${y}" r="3.5" fill="#6497fe"/>`).join('')}
      ${buses}
      ${node('Kubernetes',73,108,.86)}${node('Docker',527,108,.94)}${node('Terraform',74,333,.96)}${node('GitHub Actions',526,333,.88)}
    </svg>
      <button class="cloud-model" type="button" aria-label="Turn cloud" aria-describedby="cloud-status turn-help" aria-keyshortcuts="ArrowLeft ArrowRight" title="Drag left or right to turn the cloud">
        ${[0,1,2].map(i=>`<img src="media/piece-${i}.webp" fetchpriority="high" alt="" width="640" height="640" draggable="false">`).join('')}
        <canvas width="960" height="560" aria-hidden="true"></canvas>
      </button>
      <span class="sr" id="turn-help">Drag, tap or use either arrow key to cycle through AWS, Google Cloud and Microsoft Azure.</span>
      <div class="providers" role="group" aria-label="Cloud logo">
        <button type="button" class="spin icon-button" aria-label="Turn cloud left">${icon('back')}</button>
        <button type="button" class="provider" aria-pressed="true">AWS</button>
        <button type="button" class="provider" aria-pressed="false" aria-label="GCP, Google Cloud">GCP</button>
        <button type="button" class="provider" aria-pressed="false" aria-label="Microsoft Azure">Azure</button>
        <button type="button" class="spin icon-button" aria-label="Turn cloud right">${icon('ahead')}</button>
        <button type="button" class="icon-button" id="pause-cloud" aria-label="Pause cloud rotation" title="Pause cloud rotation">${icon('pause')}</button>
      </div>
      <span class="sr" id="cloud-status" role="status" aria-live="off">AWS</span>`;
  }
  return {network,logos};
})();
