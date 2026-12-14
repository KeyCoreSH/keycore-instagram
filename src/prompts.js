const promptModal=$('#prompt-modal'), promptField=$('#prompt-text');
const promptModes=all('[data-prompt-mode]'), previewMovie=$('#ref-video'), previewPic=$('#ref-still');
const referenceDownload=$('#ref-get'),copyButton=$('#prompt-copy');
let currentPrompt, suspendedMovie,feedbackTimer;

function clearCopyFeedback(){
 clearTimeout(feedbackTimer);
 copyButton.querySelector('span').textContent='Copiar prompt';
 copyButton.querySelector('use').setAttribute('href','#copy');
}
function displayPrompt(format){
 const {kind,index}=currentPrompt;
 const isStyle=kind==='style',movie=format==='video',caption=format==='text';
 const active=caption?'feed':format;
 const label=isStyle?styles[index][0]+' · '+styles[index][1]:date(index);
 const style=isStyle?styles[index][1]:'Órbita';
 const source=isStyle?all('.sample')[index].querySelector(movie?'[data-save-video]':'[data-save-style]'):$('#dl-'+active);
 clearCopyFeedback();
 for(const btn of promptModes){
  btn.hidden=isStyle&&['cover','text'].includes(btn.dataset.promptMode);
  btn.setAttribute('aria-pressed',String(btn.dataset.promptMode===format));
 }
 $('#prompt-subject').textContent=isStyle?'Estilo '+label:label+' · '+style;
 $('#prompt-size').textContent=({feed:'JPG · 1080 × 1350',cover:'JPG · 1080 × 1920',video:'MP4 · 1080 × 1920 · 6 s',text:'Legenda e texto alternativo'})[format];
 const content=makePrompt(kind,index,format,d.posts,styles,date(index));
 const lines=content.split('\n');
 promptField.replaceChildren();
 lines.forEach((line,n)=>{
  const header=n>0&&lines[n-1]===''&&lines[n+1]&&line.length<38;
  const tag=document.createElement(header?'strong':'span');
  tag.textContent=line;
  promptField.append(tag);
  if(n<lines.length-1)promptField.append('\n');
 });
 promptField.scrollTop=0;
 referenceDownload.href=source.href;
 referenceDownload.download=source.download;
 $('#ref-mobile').href=source.href;$('#ref-mobile').download=source.download;
 previewPic.hidden=movie;previewMovie.hidden=!movie;previewMovie.pause();
 const alt=isStyle?all('.sample')[index].querySelector('img').alt:$('#alt').textContent;
 if(movie){
  if(isStyle)previewMovie.removeAttribute('poster');else previewMovie.poster=media(index+'cover');
  previewMovie.src=source.href;previewMovie.setAttribute('aria-label',alt);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)previewMovie.play().catch(()=>{});
 }else{previewPic.src=source.href;previewPic.alt=alt}
}
function openPrompt(kind,index,format){
 currentPrompt={kind,index};
 const player=zoom.open?$('#zoom video'):video;
 suspendedMovie=player.paused?null:player;
 player.pause();
 $('#toast').hidden=true;
 displayPrompt(format);
 promptModal.showModal();
}
$('#prompt-day').onclick=()=>openPrompt('day',day,mode);
all('[data-prompt-style]').forEach((btn,i)=>btn.onclick=()=>openPrompt('style',i,'feed'));
$('#zoom-prompt').onclick=()=>{
 if(comparing>=0)openPrompt('style',comparing,watch?'video':'feed');
 else openPrompt('day',day,mode)
};
promptModes.forEach(btn=>btn.onclick=()=>displayPrompt(btn.dataset.promptMode));
$('#prompt-close').onclick=()=>promptModal.close();
promptModal.onclick=event=>{
 if(event.target!==promptModal)return;
 const r=promptModal.getBoundingClientRect();
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)promptModal.close();
};
promptModal.onclose=()=>{
 previewMovie.pause();previewMovie.removeAttribute('src');previewMovie.load();
 if(suspendedMovie&&!suspendedMovie.hidden)suspendedMovie.play().catch(()=>{});
 suspendedMovie=null;clearCopyFeedback();
};
copyButton.onclick=async()=>{
 if(await copyText(promptField.textContent)){
  clearCopyFeedback();copyButton.querySelector('span').textContent='Copiado';
  copyButton.querySelector('use').setAttribute('href','#tick');
  feedbackTimer=setTimeout(clearCopyFeedback,2100)
 }
};
