'use strict';
const pg=document.body.dataset.page,copyBtn=document.querySelector('.copyPrompt');
let copyTimer;
copyBtn.onclick=async()=>{
  const text=$('example').textContent;
  let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true}catch{
    const range=document.createRange();range.selectNodeContents($('example'));
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
    try{ok=document.execCommand('copy')}catch{}
    if(ok)sel.removeAllRanges()
  }
  clearTimeout(copyTimer);copyBtn.innerHTML=ico(ok?'done':'copy')+'<small>'+(ok?'已复制':'已选中，请复制')+'</small>';
  copyTimer=setTimeout(()=>copyBtn.innerHTML=ico('copy'),2000)
};
if(pg==='project'){
  const button=$('check'),r=$('results'),[first,second]=r.querySelectorAll('b'),n=$('evidenceNote');
  let ready=false;
  button.onclick=()=>{
    if(ready){
      r.className='results';n.textContent='两条示例记录';first.textContent=second.textContent='待核对';
      button.innerHTML=ico('search')+'核对进度';ready=false;return
    }
    button.disabled=true;button.innerHTML=ico('search')+'核对中';
    n.textContent='查看项目群与物流记录';r.className='results working';
    const step=matchMedia('(prefers-reduced-motion: reduce)').matches?0:470;
    setTimeout(()=>{r.classList.add('shipped');first.textContent='已发货';n.textContent='已找到发货记录'},step);
    setTimeout(()=>{
      r.classList.add('settled');r.classList.remove('working');second.textContent='尚未确认';
      button.disabled=false;ready=true;button.innerHTML=ico('restart')+'重新体验';n.textContent='还缺现场签收回执'
    },step*2)
  }
}
if(pg==='canvas'){
  const nodes=all('[data-node]'),box=$('nodeDisplay');
  const descriptions=[
    '<b>主指令</b><p>核对这周的物资进度，同步到《到货清单》。</p>',
    '<b>执行与回复</b><p>清单已更新。主材已发货，现场签收还没确认。</p><div class="success">✓ 读取原始清单　　 ✓ 更新到货清单</div>',
    '<b>到货清单.md</b><div class="diff"><span>− 主材 · 待发货</span><div><span>＋ 主材 · 已发货</span><span>＋ 现场签收 · 尚未确认</span></div></div>',
    '<b>后台作业</b><p>主材与辅材已分开核对。主材发货状态已更新，辅材型号还需确认。</p><div class="success">✓ 核对已完成</div>'
  ];
  function choose(i){
    nodes.forEach((node,k)=>node.setAttribute('aria-pressed',k===i?'true':'false'));
    box.innerHTML=descriptions[i]
  }
  nodes.forEach((n,i)=>n.onclick=()=>choose(i));choose(2)
}
if(pg==='music'){
  const song=$('song'),btn=$('playSong'),statusText=$('songState'),disk=document.querySelector('.track'),bar=$('progress');
  function update(){
    const t=Math.min(4.15,song.currentTime);bar.value=t;
    $('time').textContent='00:0'+Math.floor(t)+' / 00:04'
  }
  function resting(ended){
    disk.classList.remove('spinning');btn.innerHTML=ico(ended?'restart':'play')+(ended?'重新播放':'继续播放');
    statusText.textContent=ended?'选段播放完毕':'已暂停'
  }
  song.onplay=()=>{
    disk.classList.add('spinning');btn.innerHTML=ico('pause2')+'暂停';statusText.textContent='正在播放'
  };
  song.onpause=()=>resting(song.ended);
  song.onended=()=>{resting(true);update()};
  song.ontimeupdate=update;
  btn.onclick=()=>{
    if(song.paused){
      if(song.ended)song.currentTime=0;
      song.play().catch(()=>{statusText.textContent='点「片中演示」收听'})
    }else {song.pause();resting(song.ended)}
  }
}
if(pg==='local'){
  const pair=all('[data-model]');
  for(const btn of pair)btn.onclick=()=>{
    pair.forEach(n=>n.setAttribute('aria-pressed',String(btn===n)));
    const local=btn.dataset.model==='local';
    $('processor').src=local?'media/chip.jpg':'media/chip-cloud.jpg';
    $('processor').alt=local?'Qwen3.5-9B 本地模型芯片':'云端 API';
    $('modelTitle').textContent=local?'本机推理':'云端推理';
    $('modelNote').textContent=local?'在本机运行对话模型。查物流或调用在线语音仍需联网。':'通过网络把对话请求发给所选服务商。启用前请核对地址和数据范围。'
  }
}

