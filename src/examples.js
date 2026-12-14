// Galeria de posts independentes do calendário.
const exampleModal=$('#example'), exampleStill=$('#example-still'), exampleVideo=$('#example-video');
const exampleModes=all('[data-example-mode]'), filters=all('[data-filter]');
const cards=all('.sample');
const exampleKey=(i,j)=>'e'+(i+1)+'-'+(j+1);
let activeStyle=0,activeExample=0,exampleMode='feed';

function exampleAlt(post,format){
 return [post.art,format==='video'?post.motion:'','A arte da KeyCore Tech Hub diz “'+post.title+' '+post.sub+'”'].filter(Boolean).join(' ');
}
function highlightChoice(){
 cards.forEach((card,i)=>{
  const selected=choice.value===styles[i][0];
  const button=card.querySelector('[data-choose]');
  button.setAttribute('aria-pressed',String(selected));
  button.setAttribute('aria-label',(selected?'Sua escolha, clique para remover o estilo ':'Escolher estilo ')+styles[i][1]);
  button.querySelector('span').textContent=selected?'Sua escolha':'Escolher estilo';
 });
}
choice.addEventListener('change',highlightChoice);
$('#back-to-choice').onclick=()=>{
 choice.scrollIntoView({block:'center'});
 choice.focus({preventScroll:true});
};
cards.forEach((card,i)=>{
 const {id,name,posts}=d.examples[i];
 const section=document.createElement('div');
 section.className='style-examples';
 section.innerHTML='<div class="examples-label"><h3>3 exemplos</h3><button data-choose="'+id+'">'+icon('tick')+'<span></span></button></div>'+
  '<div class="thumbnails" role="group"></div>';
 section.querySelector('[data-choose]').onclick=()=>{
  choice.value=choice.value===id?'':id;
  choice.dispatchEvent(new Event('change'));
 };
 const strip=section.querySelector('.thumbnails');
 strip.setAttribute('aria-label','Exemplos de '+name);
 posts.forEach((post,j)=>{
  const btn=document.createElement('button');
  btn.dataset.example=j+1;
  btn.dataset.style=id;
  btn.setAttribute('aria-label','Abrir exemplo '+(j+1)+' de '+name+'. '+post.title);
  btn.setAttribute('aria-haspopup','dialog');
  btn.title=post.title;
  const image=new Image();
  image.alt='';
  image.loading='lazy';
  image.decoding='async';
  image.src=media(exampleKey(i,j)+'feed');
  btn.append(image);
  btn.onclick=()=>showExample(i,j,'feed');
  strip.append(btn);
 });
 card.append(section);
});
highlightChoice();
for(const button of filters){
 button.onclick=()=>{
  filters.forEach(other=>other.setAttribute('aria-pressed',String(button===other)));
  const group=button.dataset.filter;
  cards.forEach((card,i)=>{card.hidden=group!=='all'&&group!==(i>=6?'new':'original')});
  const count=cards.filter(card=>!card.hidden).length;
  $('#filter-count').textContent=count+' estilos · '+count*3+' exemplos';
 };
}

const copyTimers=new Map();
function resetExampleCopy(button,done=false){
 clearTimeout(copyTimers.get(button));
 button.querySelector('span').textContent=done?'Copiado':'Copiar';
 button.querySelector('use').setAttribute('href',done?'#tick':'#copy');
 if(done)copyTimers.set(button,setTimeout(()=>resetExampleCopy(button),2100));
}
for(const part of ['caption','alt']){
 const button=$('#example-copy-'+part);
 button.onclick=async()=>{
  const source=$('#example-'+part),text=source.textContent;
  if(await copyText(text)&&source.textContent===text)resetExampleCopy(button,true);
 };
}
function previewExample(format){
 exampleMode=format;
 const post=d.examples[activeStyle].posts[activeExample];
 const movie=format==='video',active=$('#example-dl-'+format);
 const alt=exampleAlt(post,format);
 resetExampleCopy($('#example-copy-alt'));
 $('#example-alt').textContent=alt;
 for(const btn of exampleModes)btn.setAttribute('aria-pressed',String(btn.dataset.exampleMode===format));
 exampleStill.hidden=movie;exampleVideo.hidden=!movie;
 exampleVideo.pause();
 if(movie){
  if(exampleVideo.src!==active.href){
   exampleVideo.poster=$('#example-dl-cover').href;
   exampleVideo.src=active.href;
   exampleVideo.load();
  }
  exampleVideo.setAttribute('aria-label',alt);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)exampleVideo.play().catch(()=>{});
 }else{
  exampleStill.src=active.href;
  exampleStill.alt=alt;
 }
}
function showExample(i,j,format){
 const {id,name,posts}=d.examples[i];
 activeStyle=i;
 activeExample=(j+posts.length)%posts.length;
 const post=posts[activeExample];
 $('#toast').hidden=true;
 $('#example-style').textContent=id+' · '+name;
 $('#example-count').textContent='Exemplo '+(activeExample+1)+' de '+posts.length;
 $('#example-title').textContent=post.title;
 $('#example-caption').textContent=post.cap;
 resetExampleCopy($('#example-copy-caption'));
 const base='KeyCore_Estilo-'+id+'_Exemplo-'+(activeExample+1)+'_';
 for(const [key,label] of Object.entries(types)){
  const link=$('#example-dl-'+key);
  link.href=media(exampleKey(i,activeExample)+key);
  link.download=base+label+(key==='video'?'.mp4':'.jpg');
 }
 previewExample(format);
 if(!exampleModal.open)exampleModal.showModal();
 exampleModal.scrollTop=0;
}

for(const btn of exampleModes)btn.onclick=()=>previewExample(btn.dataset.exampleMode);
$('#example-expand').onclick=()=>{
 const link=$('#example-dl-'+exampleMode);
 const heading=d.examples[activeStyle].id+' · Exemplo '+(activeExample+1)+' · '+(exampleMode==='video'?'Vídeo':types[exampleMode]);
 enlarge(link.href,$('#example-alt').textContent,heading,link.download,exampleMode==='video',exampleVideo);
};
function openExamplePrompt(){
 openPrompt('example',activeStyle,exampleMode,activeExample);
}
$('#try-bobina').onclick=()=>showExample(10,0,'feed');
$('#example-prompt').onclick=openExamplePrompt;
$('#example-prev').onclick=()=>showExample(activeStyle,activeExample-1,exampleMode);
$('#example-next').onclick=()=>showExample(activeStyle,activeExample+1,exampleMode);
exampleModal.addEventListener('keydown',event=>{
 if(event.target.tagName==='VIDEO'||event.ctrlKey||event.altKey||event.metaKey)return;
 if(['ArrowLeft','ArrowRight'].includes(event.key)){
  event.preventDefault();
  showExample(activeStyle,activeExample+(event.key==='ArrowLeft'?-1:1),exampleMode);
 }
});
$('#example-close').onclick=()=>exampleModal.close();
exampleModal.onclick=event=>{
 if(event.target!==exampleModal)return;
 const r=exampleModal.getBoundingClientRect();
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)exampleModal.close();
};
exampleModal.onclose=()=>{
 if(exampleModal.open)return;
 exampleVideo.pause();
 exampleVideo.removeAttribute('src');
 exampleVideo.load();
};

const allCaptions=d.examples.flatMap(s=>s.posts.map((post,j)=>[
 s.id+' · '+s.name+'  /  '+(j+1)+' de 3',post.title,post.sub,
 '',post.cap,'','Texto alternativo',exampleAlt(post,'feed')
].join('\n'))).join('\n\n____________________________\n\n');
$('#dl-examples').href=URL.createObjectURL(new Blob(['\ufeff',allCaptions.replaceAll('\n','\r\n')],{type:'text/plain;charset=utf-8'}));

// Atalhos estáveis para comparar as novidades ou abrir um exemplo específico.
function readShortcut(){
 const hash=location.hash.slice(1);
 const match=/^estilo-(0[1-9]|1[0-2])-([1-3])$/.exec(hash);
 if(!match&&!['estilos','novos'].includes(hash))return;
 tabTo($('#tab-styles'));
 $(hash==='novos'?'[data-filter="new"]':'[data-filter="all"]').click();
 if(match)showExample(Number(match[1])-1,Number(match[2])-1,'feed');
}
readShortcut();
window.addEventListener('hashchange',readShortcut);
