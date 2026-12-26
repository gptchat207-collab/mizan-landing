const clips=[
  ["مقدمة","videos/v0-intro.mp4","1:05"],
  ["لوحة المتابعة العامة","videos/v34-dashboard.mp4","0:47"],
  ["العملاء المحتملون","videos/v29-leads.mp4","0:54"],
  ["الموكلون والتوكيلات","videos/v30-clients.mp4","0:54"],
  ["ملفات الموكلين","videos/v31-files.mp4","0:57"],
  ["رول الجلسات والأجندة","videos/v32-hearings.mp4","0:45"],
  ["الأتعاب والحسابات المالية","videos/v33-fees.mp4","0:54"],
  ["المهام الإدارية","videos/v28-tasks.mp4","0:49"],
  ["الإعدادات والأمان","videos/v37-settings.mp4","1:40"]
];
const base='https://gptchat207-collab.github.io/mizan-landing/';
const tray=document.querySelector('#chapters');
const video=document.querySelector('#player');
const clock=seconds=>{const s=Math.round(seconds);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
if(tray&&video){
  const buttons=[];
  let current=null;
  const select=(btn,name,path)=>{
    for(const other of buttons)other.setAttribute('aria-pressed',String(btn===other));
    current=btn;
    video.src=new URL(path,base).href;
    video.setAttribute('aria-label',name);
    video.play().catch(()=>{});
  };
  for(const [name,path,dur] of clips){
    const b=document.createElement('button');
    b.type='button';
    const mark=document.createElement('span');
    mark.className='ch-play';
    mark.setAttribute('aria-hidden','true');
    const label=document.createElement('span');
    label.className='ch-name';
    label.textContent=name;
    const time=document.createElement('span');
    time.className='ch-dur';
    time.dir='ltr';
    time.textContent=dur;
    b.append(mark,label,time);
    b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>select(b,name,path));
    tray.append(b);
    buttons.push(b);
  }
  const sync=()=>{
    if(!current||!isFinite(video.duration)||video.duration<=0)return;
    const time=current.querySelector('.ch-dur');
    const shown=clock(video.duration);
    if(time&&time.textContent!==shown)time.textContent=shown;
  };
  video.addEventListener('loadedmetadata',sync);
  video.addEventListener('durationchange',sync);
}
