const embedded=parent!==window;
const tell=(type,data={})=>{if(embedded)parent.postMessage({type,...data},'*')};
if(embedded){
  document.documentElement.classList.add('embedded');
  tell('iris-project-location',{url:location.href,title:document.title});
  window.addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='iris-go-previous')history.back()});
}
document.querySelectorAll('.back').forEach(b=>b.onclick=e=>{
  if(embedded){e.preventDefault();tell('iris-close-project')}
  else try{sessionStorage.setItem('iris_skip_entry_once','1')}catch{}
});
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')tell('iris-video',{play:true})},true);
document.addEventListener('pause',e=>{if(e.target.tagName==='VIDEO')tell('iris-video',{play:false})},true);
window.addEventListener('pagehide',()=>tell('iris-video',{play:false}));
const feature=document.getElementById('feature');
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-case]').forEach(t=>t.setAttribute('aria-pressed',t===b));
 document.querySelectorAll('.case').forEach(a=>a.hidden=a.id!==b.dataset.case);
 feature.pause()
});
document.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{
 feature.currentTime=+b.dataset.time;feature.scrollIntoView({block:'center'});feature.play().catch(()=>{});feature.focus({preventScroll:true})
});
