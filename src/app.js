
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const d=JSON.parse($('#contents').textContent);
$('#contents').remove();
const dates=['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado','Domingo'];
const date=i=>dates[i]+', '+(21+i)+' de dezembro', iso=i=>'2026-12-'+(21+i);
const period='21 a 27 de dezembro de 2026',key='keycore-tech-hub:instagram:estilo:v1';
const types={video:'Video',feed:'Feed',cover:'Capa'},urls={};
const icon=code=>'<svg aria-hidden="true"><use href="#'+code+'"/></svg>';
const styles=[
 ['01','Estúdio 3D','Luz suave e uma impressora em destaque dão forma à simplicidade de registrar o pedido uma única vez.','Uma impressora violeta e um pedido em papel sobre fundo claro.'],
 ['02','Retrato','A luz da manhã e a expressão de quem confere o pedido dão rosto ao cuidado de cada venda.','Mulher de camisa roxa confere uma folha ao lado de uma caneca, sob a luz da manhã.'],
 ['03','Manifesto','A pausa entre as palavras dá força ao pedido de quem está cansado de digitar tudo outra vez.','Letras brancas e ciano em fundo roxo. A palavra “só” ganha destaque em magenta.'],
 ['04','Traço Humano','A textura de gravura aproxima os dois colegas que cuidam do mesmo pedido.','Em uma ilustração, dois colegas passam uma folha de uma mesa à outra.'],
 ['05','Pulso','Os recortes diagonais acompanham o ritmo de quem precisa passar a venda adiante.','Colagem de uma mulher conferindo o pedido, com recortes em ciano e magenta.'],
 ['06','Órbita','O pedido em destaque e o selo de conferência mostram que uma só entrada pode atender às duas equipes.','Uma impressora flutua entre arcos de luz em fundo roxo profundo.']
];
function media(id){
 if(d.online)return new URL(d.media[id],document.baseURI).href;
 if(!urls[id]){
  const bin=atob(d.media[id]);const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  urls[id]=URL.createObjectURL(new Blob([bytes],{type:id.endsWith('video')?'video/mp4':'image/jpeg'}));
  delete d.media[id];
 }
 return urls[id]
}
for(const {id,name,desc,art} of d.examples.slice(6))styles.push([id,name,desc,art]);
const styleSrc=i=>media(i===5?'0feed':'s'+(i+1));
const choice=$('#choices'),zoom=$('#zoom'),video=$('#video'),still=$('#still'),manual=$('#manual');
let day=0,mode='feed',toastTimer,restorePlay=false;
function notify(s){
 const box=$('#toast');clearTimeout(toastTimer);box.textContent=s;box.hidden=false;
 toastTimer=setTimeout(()=>{box.hidden=true},2700)
}
async function copyText(v,status){
 try{await navigator.clipboard.writeText(v)}catch(e){
  const t=document.createElement('textarea'),prev=document.activeElement;
  t.style.cssText='position:fixed;left:-200vw;top:0;font-size:16px';t.value=v;t.readOnly=true;
  (document.querySelector('#prompt-modal[open]')||document.querySelector('#example[open]')||document.body).append(t);t.focus();t.select();t.setSelectionRange(0,v.length);
  let success=false;try{success=document.execCommand('copy')}catch(e){}
  t.remove();prev?.focus({preventScroll:true});
  if(!success){let target=$('#manual textarea');target.value=v;manual.showModal();target.focus();target.select();return false}
 }
 if(status)notify(status);return true
}
$('#dismiss').onclick=()=>manual.close();
const week=d.posts.map((p,i)=>date(i)+' de 2026 · KeyCore Tech Hub\n\n'+p.cap).join('\n\n────────────────────────────\n\n');
$('#dl-txt').href=URL.createObjectURL(new Blob(['\ufeff',week.replaceAll('\n','\r\n')],{type:'text/plain;charset=utf-8'}));
function preview(){
 $('#toast').hidden=true;
 video.pause();
 const movie=mode==='video';
 for(const b of all('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 video.hidden=!movie;still.hidden=movie;
 if(movie){
  const src=media(day+'video');
  if(video.src!==src){video.poster=media(day+'cover');video.src=src;video.preload='auto';video.load()}
  video.setAttribute('aria-label','Vídeo sem som, 6 segundos. '+d.posts[day].title.join(' '));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(()=>{});
 }else{still.src=media(day+mode);still.alt=$('#alt').textContent}
}
function change(i){
 $('#toast').hidden=true;
 day=i;const post=d.posts[day];
 for(const b of all('[data-day]'))b.setAttribute('aria-pressed',String(Number(b.dataset.day)===day));
 $('#date').textContent=date(day);$('#caption').textContent=post.cap;
 $('#alt').textContent='Sobre fundo roxo, '+post.art.slice(0,1).toLocaleLowerCase('pt-BR')+post.art.slice(1)+' A arte da KeyCore Tech Hub diz “'+post.title.join(' ')+' '+post.sub.join(' ')+'”';
 for(const [id,name] of Object.entries(types)){
  const a=$('#dl-'+id);a.href=media(day+id);a.download='KeyCore_'+iso(day)+'_'+name+(id==='video'?'.mp4':'.jpg');
 }
 const rows=[['Data',date(i)+' de 2026'],['Marca','KeyCore Tech Hub'],['Público',post.aud],['Intenção',post.intent],['Cena',post.scene],['Sentimento',post.feeling],['Apoio',post.help],['Estilo','06 · Órbita (proposta provisória)'],['Vídeo','6 segundos, 30 quadros por segundo, sem áudio.']];
 $('#planning').replaceChildren();
 rows.forEach(([n,v])=>{const term=document.createElement('dt'),desc=document.createElement('dd');term.textContent=n;desc.textContent=v;$('#planning').append(term,desc)});
 preview()
}
d.posts.forEach((p,i)=>{
 const b=document.createElement('button');b.className='day';b.dataset.day=i;b.setAttribute('aria-label',date(i)+', KeyCore Tech Hub. '+p.title.join(' '));
 b.innerHTML='<span class="mini"><img alt=""><span class="check">'+icon('tick')+'</span></span><span class="day-text"><b>'+dates[i].slice(0,3)+' '+(i+21)+'</b><small>KeyCore</small></span>';
 b.querySelector('img').src=media(i+'feed');b.onclick=()=>{change(i);if($('#days').scrollWidth>$('#days').clientWidth)b.scrollIntoView({inline:'nearest',block:'nearest'})};
 $('#days').append(b)
});
for(const b of all('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;preview()};
$('#copy-caption').onclick=()=>copyText($('#caption').textContent,'Legenda copiada');
$('#copy-alt').onclick=()=>copyText($('#alt').textContent,'Texto alternativo copiado');
let zoomSource;
function enlarge(url,alt,name,dl,isMovie=false,source=video){
 $('#toast').hidden=true;
 const zimg=$('#zoom img'),zvid=$('#zoom video'),link=$('#zoom-save');
 $('#zoom-title').textContent=name;link.href=url;link.download=dl;
 zimg.hidden=isMovie;zvid.hidden=!isMovie;
 zoomSource=source;
 restorePlay=!source.paused;source.pause();
 if(isMovie){
  zvid.setAttribute('aria-label',alt);zvid.poster=source.poster;zvid.src=url;zvid.currentTime=source.currentTime;
  if(restorePlay)zvid.play().catch(()=>{})
 }else{zimg.src=url;zimg.alt=alt}
 zoom.showModal()
}
$('#expand-post').onclick=()=>enlarge(media(day+mode),$('#alt').textContent,dates[day]+' · '+(mode==='video'?'Vídeo':types[mode]),$('#dl-'+mode).download,mode==='video');
$('#zoom-close').onclick=()=>zoom.close();
zoom.onclick=e=>{if(e.target===zoom&&e.clientX!==0){const r=zoom.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)zoom.close()}};
zoom.onclose=()=>{
 const v=$('#zoom video');if(zoomSource&&!v.hidden&&v.readyState)zoomSource.currentTime=v.currentTime;
 comparing=-1;gallery.hidden=true;zoom.removeAttribute('data-compare');
 const dl=$('#zoom-save');dl.title='Baixar';dl.setAttribute('aria-label','Baixar peça ampliada');
 v.pause();v.removeAttribute('src');v.load();
 if(restorePlay&&zoomSource)zoomSource.play().catch(()=>{});
 zoomSource=null;
};
let comparing=-1,watch=false;
const gallery=$('#zoom-nav');
const motionAlt=[
 'A impressora gira suavemente. A folha avança e surge um selo de conferência.',
 'A luz da janela atravessa a cena e uma marca de conferência aparece no papel.',
 'A palavra “pedido” se desdobra em contornos que voltam a se unir. A palavra “só” ganha destaque.',
 'Um avião de papel passa entre os colegas. Na folha, as linhas do pedido e uma marca de conferência aparecem.',
 'Um recorte diagonal destaca o pedido nas mãos da mulher. A frase entra em duas faixas de papel.',
 'Pontos de luz percorrem órbitas em torno da impressora enquanto o pedido recebe o selo de conferência.',
 ...d.examples.slice(6).map(style=>style.motion)
];
function prepareStyles(){
 for(const [i,item] of all('[data-save-video]').entries()){
  if(!item.hasAttribute('href'))item.href=media('s'+(i+1)+'video')
 }
}
function showSample(index,movie){
 comparing=(index+styles.length)%styles.length;watch=movie;
 const card=all('.sample')[comparing],asset=card.querySelector(movie?'[data-save-video]':'[data-save-style]');
 const [id,name]=styles[comparing],img=card.querySelector('img'),v=$('#zoom video'),photo=$('#zoom img');
 const file=$('#zoom-save');
 $('#toast').hidden=true;restorePlay=false;video.pause();
 gallery.hidden=false;zoom.setAttribute('data-compare','');
 $('#zoom-title').textContent=id+' · '+name;
 $('#zoom-meta').textContent=movie?'9∶16 · 6 s':'4∶5 · JPG';
 file.href=asset.href;file.download=asset.download;
 file.dataset.ext=movie?'MP4':'JPG';file.title='Baixar '+file.dataset.ext;file.setAttribute('aria-label','Baixar '+name+' em '+file.dataset.ext);
 photo.hidden=movie;v.hidden=!movie;
 if(movie){
  v.pause();v.removeAttribute('poster');v.muted=true;
  v.setAttribute('aria-label',motionAlt[comparing]+' '+img.alt);
  v.src=asset.href;v.load();
 }else{photo.src=img.src;photo.alt=img.alt}
 if(!zoom.open)zoom.showModal();
 if(movie)v.play().catch(()=>{})
}
function stepStyle(delta){
 const visible=all('.sample:not([hidden])').map(card=>Number(card.dataset.style)-1);
 const n=(visible.indexOf(comparing)+delta+visible.length)%visible.length;
 showSample(visible[n],watch);
}
$('#prev-style').onclick=()=>stepStyle(-1);
$('#next-style').onclick=()=>stepStyle(1);
zoom.addEventListener('keydown',ev=>{
 if(comparing<0||ev.target.tagName==='VIDEO'||ev.ctrlKey||ev.metaKey||ev.altKey)return;
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();stepStyle(ev.key==='ArrowRight'?1:-1)}
});
styles.forEach(([id,name,desc,alt],i)=>{
 choice.add(new Option(id+' · '+name,id));
 const el=document.createElement('article');el.className='sample';el.dataset.style=id;
 el.innerHTML='<button class="sample-image" data-zoom="'+id+'" aria-label="Ampliar '+name+'" aria-haspopup="dialog"><img alt="" loading="lazy" decoding="async"><span class="zoom-icon">'+icon('expand')+'</span></button>'+
 '<div class="headrow"><h2><span>'+id+'</span>'+name+'</h2><button class="prompt-trigger" data-prompt-style="'+id+'" aria-haspopup="dialog" aria-label="Ver prompt de '+name+'">'+icon('prompt-mark')+'Ver prompt</button></div><p>'+desc+'</p>'+
 '<div class="outputs"><button data-play-style="'+id+'" aria-label="Ver vídeo de '+name+'">'+icon('play-solid')+'Ver vídeo</button>'+
 '<a data-save-style="'+id+'" title="Baixar JPG" aria-label="Baixar '+name+' em JPG">'+icon('download')+'JPG</a>'+
 '<a data-save-video="'+id+'" title="Baixar MP4" aria-label="Baixar '+name+' em MP4">'+icon('download')+'MP4</a></div>';
 if(i>=5)el.querySelector('.sample-image').insertAdjacentHTML('afterend','<span class="style-flag">'+(i===5?'No calendário':i===10?'Novo · Recomendado':'Novo')+'</span>');
 const im=el.querySelector('img'),stillLink=el.querySelector('[data-save-style]'),movieLink=el.querySelector('[data-save-video]');
 im.alt=alt+' '+d.posts[0].title.join(' ')+' '+d.posts[0].sub.join(' ');
 const slug=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll(' ','-');
 const base='KeyCore_Estilo-'+id+'_'+slug+'_2026-12-21';
 if(d.online)im.fetchPriority="low";
 im.src=stillLink.href=styleSrc(i);stillLink.download=base+'.jpg';movieLink.download=base+'.mp4';
 el.querySelector('[data-zoom]').onclick=()=>showSample(i,false);
 el.querySelector('[data-play-style]').onclick=()=>showSample(i,true);
 $('#samples').append(el)
});
const hint=$('#hint'),noStore='A escolha vale até fechar a página. Copie a seleção para guardá-la. As artes atuais continuam em Órbita.';
try{const saved=localStorage.getItem(key);if(styles.some(s=>s[0]===saved))choice.value=saved}catch(e){hint.textContent=noStore}
choice.onchange=()=>{try{localStorage.setItem(key,choice.value);notify(choice.value?'Estilo salvo neste navegador':'Escolha removida')}catch(e){hint.textContent=noStore;notify('Seleção mantida só nesta página')}};
$('#copy-styles').onclick=()=>{
 const sel=choice.options[choice.selectedIndex].textContent;
 const request=choice.value?'Aplicar escolhas. Gere a próxima versão de Semana.html para o período de '+period+'.\n\nKeyCore Tech Hub — '+sel+'.\n\nAplique essa direção aos sete posts, incluindo feed, capa e vídeo. Preserve os textos, as datas, os 12 estilos e os três exemplos de cada estilo. Não publique nem agende nada.':'KeyCore Tech Hub — A definir. Período de '+period+'. Mantenha a proposta 06 · Órbita como referência provisória até eu escolher uma direção visual.';
 copyText(request,choice.value?'Pedido copiado':'Referência provisória copiada')
};
const tabs=all('[role=tab]');
function tabTo(el){
 $('#toast').hidden=true;
 for(const t of tabs){
  const active=t===el;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;
  document.getElementById(t.getAttribute('aria-controls')).hidden=!active;
 }
 if(el.id==='tab-styles'){video.pause();prepareStyles()}else preview()
}
for(const t of tabs){
 t.onclick=()=>tabTo(t);
 t.onkeydown=e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?1:1-tabs.indexOf(t);tabTo(tabs[n]);tabs[n].focus()}
}
change(0);
