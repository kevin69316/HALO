'use strict';
const $=id=>document.getElementById(id),all=q=>Array.from(document.querySelectorAll(q));
const root=document.documentElement,d=$('viewer'),film=$('film'),nav=$('nav'),menu=$('openNav');
const ico=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
function menuState(open){
  nav.classList.toggle('expanded',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'收起导航':'展开导航');
  menu.innerHTML=ico(open?'close':'menu')
}
menu.onclick=e=>{e.stopPropagation();menuState(!nav.classList.contains('expanded'))};
document.addEventListener('click',e=>{if(nav.classList.contains('expanded')&&(!e.target.closest('header')||e.target.closest('nav')))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){menuState(false);menu.focus()}});
function themeIcon(){
  const light=root.classList.contains('light');
  $('theme').innerHTML=ico(light?'moon':'sun');
  $('theme').title=light?'切换到深色':'切换到浅色';
  $('theme').setAttribute('aria-label',$('theme').title)
}
$('theme').onclick=()=>{
  const light=root.classList.toggle('light');
  try{sessionStorage.setItem('halo-light',light?'1':'0')}catch{}
  themeIcon();if(typeof paint==='function')paint()
};
themeIcon();
function gotoChapter(t){
  for(const sample of all('audio'))sample.pause();
  if(!d.open)d.showModal();
  film.currentTime=t;
  film.play().catch(e=>{if(e.name==='NotSupportedError')$('videoError').hidden=false})
}
film.addEventListener('error',()=>$('videoError').hidden=false);
const jumps=all('[data-seek]');
film.ontimeupdate=()=>{
  const active=jumps.filter(el=>+el.dataset.seek<=film.currentTime).pop();
  jumps.forEach(el=>el.classList.toggle('here',el===active))
};
for(const x of all('[data-film]'))x.addEventListener('click',()=>gotoChapter(+x.dataset.film));
for(const x of jumps)x.onclick=()=>gotoChapter(+x.dataset.seek);
$('exit').onclick=()=>d.close();
d.addEventListener('close',()=>{film.pause();if(document.fullscreenElement===film)document.exitFullscreen().catch(()=>{})});
d.onclick=e=>{if(e.target===d)d.close()};
window.addEventListener('pagehide',()=>all('audio,video').forEach(s=>s.pause()));
const visual=document.querySelector('.visual');
if(visual){
  visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect();tilt=(e.clientX-r.left)/r.width-.5})
  visual.addEventListener('pointerleave',()=>{tilt=0})
}

// File URLs can't reliably load a sidecar VTT. Use only the five spoken responses.
if(window.VTTCue){
  const words=film.addTextTrack('captions','HALO · 简体中文','zh-CN');
  words.mode='hidden';
  for(const [begin,end,line] of JSON.parse($('cues').textContent))words.addCue(new VTTCue(begin,end,line));
  words.mode='disabled';
  $('cc').onclick=()=>{
    const enable=$('cc').getAttribute('aria-pressed')!=='true';
    Array.from(film.textTracks).forEach(track=>{track.mode='disabled'});
    words.mode=enable?'showing':'disabled';
    $('cc').setAttribute('aria-pressed',String(enable))
  };
  film.textTracks.onchange=()=>{$('cc').setAttribute('aria-pressed',String(Array.from(film.textTracks).some(t=>t.mode==='showing')))}
}else $('cc').hidden=true;



// A direct link opens the same player as the chapter buttons. If the browser
// blocks autoplay, the native play button is still available with sound.
function openFilmLink(){
  if(location.hash!=='#film'||d.open)return;
  gotoChapter(0);
  film.focus({preventScroll:true})
}
window.addEventListener('hashchange',openFilmLink);
d.addEventListener('close',()=>{
  if(location.hash==='#film'){
    try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
  }
});
openFilmLink();
