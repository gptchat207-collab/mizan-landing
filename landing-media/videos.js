const clips=[["مقدمة", "videos/v0-intro.mp4"], ["لوحة المتابعة", "videos/v34-dashboard.mp4"], ["ملفات القضايا", "videos/v31-files.mp4"], ["رول الجلسات", "videos/v32-hearings.mp4"], ["الموكلون والتوكيلات", "videos/v30-clients.mp4"], ["الأتعاب والحسابات", "videos/v33-fees.mp4"], ["العملاء المحتملون", "videos/v29-leads.mp4"], ["المهام الإدارية", "videos/v28-tasks.mp4"], ["الإعدادات والأمان", "videos/v37-settings.mp4"]];
const base='https://gptchat207-collab.github.io/mizan-landing/';
const tray=document.querySelector('#chapters');
const video=document.querySelector('#player');
const playBtn=document.querySelector('#video-play');
if(tray&&video){
  const buttons=[];
  const select=(btn,name,path)=>{
    for(const other of buttons)other.setAttribute('aria-pressed',String(btn===other));
    video.src=new URL(path,base).href;
    video.setAttribute('aria-label',name);
    video.play().catch(()=>{});
  };
  for(const [name,path] of clips){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=name;
    b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>select(b,name,path));
    tray.append(b);
    buttons.push(b);
  }
  if(playBtn)playBtn.addEventListener('click',()=>{
    const current=buttons.find(b=>b.getAttribute('aria-pressed')==='true');
    (current||buttons[0]).click();
  });
}
