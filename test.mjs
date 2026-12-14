import { readFileSync as read } from 'node:fs';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
const source=f=>read('src/'+f,'utf8');
const posts=JSON.parse(source('posts.json'));
const media=JSON.parse(source('media.json'));
const code=source('app.js');
const styleCode=code.slice(code.indexOf('const styles=['),code.indexOf('function media('));
const {styles,makePrompt}=runInNewContext(styleCode+source('directions.js')+'\n;({styles,makePrompt})');
const prompts=new Set();
for(const kind of ['day','style']){
 for(let i=0;i<(kind==='day'?7:6);i++){
  const post=posts[kind==='day'?i:0];
  for(const format of (kind==='day'?['feed','cover','video','text']:['feed','video'])){
   const result=makePrompt(kind,i,format,posts,styles,'Dia '+(21+i)+' de dezembro');
   assert.ok(result.includes(post.title.join(' ')));
   assert.ok(result.includes(post.sub.join(' ')));
   assert.doesNotMatch(result,/undefined|NaN|TODO|\[object Object\]/);
   if(format==='video')assert.match(result,/180 quadros/);
   if(format==='text')assert.match(result,/texto alternativo/);
   if(format==='feed')assert.match(result,/1080 × 1350/);
   if(format==='cover')assert.match(result,/1080 × 1920/);
   const id=kind==='day'?i+(format==='text'?'feed':format):format==='video'?'s'+(i+1)+'video':i===5?'0feed':'s'+(i+1);
   assert.ok(media[id],id);
   prompts.add(result);
  }
 }
}
assert.equal(prompts.size,40);
console.log('40 prompts distintos e suas referências conferidos.');

// A abertura só deve preparar o convite. A pessoa decide quando ver o prompt.
const dialog=source('dialog.html');
assert.match(dialog,/Entrar no grupo do WhatsApp/);
assert.doesNotMatch(dialog,/envie a mensagem|solicitar entrada/i);
const groupInvite='https://chat.whatsapp.com/EgJibgtfIbi2G3pxiiOZVE?mode=gi_t';
assert.match(dialog,/<div id="prompt-content" hidden>/);
for(const id of ['invite-join','invite-library']){
 assert.match(dialog,new RegExp('<a id="'+id+'"[^>]*target="_blank" rel="noopener noreferrer"'));
}
const fields=new Map(),events={};
function element(selector){
 if(!fields.has(selector))fields.set(selector,{
  setAttribute(key,value){this[key]=value},removeAttribute(key){delete this[key]},
  showModal(){this.open=true},focus(){},pause(){}
 });
 return fields.get(selector);
}
const displayed=[];
const environment={
 $:element,all:selector=>selector==='[data-prompt-style]'?styles.map((_,i)=>element('style'+i)):[],
 window:{addEventListener:(name,fn)=>{events[name]=fn}},navigator:{onLine:true},
 video:{paused:true,pause(){}},zoom:{open:false},day:3,mode:'cover',comparing:4,watch:true,
 record:(kind,index,format)=>displayed.push([kind,index,format])
};
runInNewContext(source('prompts.js')+'\ndisplayPrompt=format=>record(currentPrompt.kind,currentPrompt.index,format)',environment);
for(const [button,...expected] of [
 ['#prompt-day','day',3,'cover'],['style1','style',1,'feed'],['#zoom-prompt','style',4,'video']
]){
 environment.zoom.open=button==='#zoom-prompt';
 element(button).onclick();
 assert.equal(element('#prompt-invite').hidden,false);
 assert.equal(element('#prompt-content').hidden,true);
 assert.equal(displayed.length,0);
 assert.equal(element('#invite-join').href,groupInvite);
 assert.equal(element('#invite-library').href,'https://keycore.com.br/community/prompts');
 environment.navigator.onLine=false;events.offline();
 assert.equal(element('#invite-join').href,undefined);
 assert.equal(element('#invite-library').href,undefined);
 assert.equal(element('#invite-offline').hidden,false);
 element('#invite-continue').onclick();
 assert.deepEqual(displayed.pop(),expected);
 assert.equal(element('#prompt-content').hidden,false);
 assert.equal(element('#prompt-invite').hidden,true);
 environment.navigator.onLine=true;events.online();
 assert.equal(element('#invite-join').href,groupInvite);
 assert.equal(element('#invite-join')['aria-disabled'],undefined);
 assert.equal(element('#invite-offline').hidden,true);
}
console.log('Convite, destinos, acesso offline e continuidade do formato conferidos.');

const examples=JSON.parse(source('examples.json'));
const make=runInNewContext(source('directions.js')+'\n;makeExamplePrompt');
assert.equal(examples.length,12);
const captions=new Set(),titles=new Set();
for(const [i,s] of examples.entries()){
 assert.equal(Number(s.id),i+1);
 assert.equal(s.posts.length,3);
 if(i<6)assert.equal(s.name,styles[i][1]);
 else for(const format of ['feed','video']){
  const prompt=make(i,-1,format,examples);
  assert.ok(prompt.includes(posts[0].title.join(' ')));
  assert.ok(prompt.includes(posts[0].sub.join(' ')));
  assert.ok(prompt.includes(s.art));
  assert.ok(prompt.includes(s.motion));
  assert.ok(media['s'+(i+1)+(format==='video'?'video':'')]);
  prompts.add(prompt);
 }
 for(const [j,post] of s.posts.entries()){
  assert.ok([2,3].includes(post.cap.split('\n\n').length),post.title);
  assert.ok(post.cap.length>120,post.title);
  titles.add(post.title);captions.add(post.cap);
  for(const format of ['feed','cover','video','text']){
   const output=make(i,j,format,examples);
   for(const field of [s.name,post.title,post.sub,post.art])assert.ok(output.includes(field),field);
   assert.doesNotMatch(output,/undefined|NaN|TODO|\[object Object\]/);
   assert.ok(media['e'+(i+1)+'-'+(j+1)+(format==='text'?'feed':format)]);
   if(format==='video')assert.match(output,/180 quadros/);
   if(format==='text')assert.ok(output.includes(post.cap));
   if(format==='feed')assert.match(output,/1080 × 1350/);
   if(format==='cover')assert.match(output,/1080 × 1920/);
   prompts.add(output);
  }
  const kit=make(i,j,'kit',examples);
  assert.ok(kit.includes(post.cap)&&kit.includes(post.motion));
 }
}
assert.equal(titles.size,36);
assert.equal(captions.size,36);
assert.equal(prompts.size,196);
assert.equal(Object.keys(media).length,152);
assert.equal(new Set(Object.values(media)).size,152);
console.log('12 comparativos, 36 exemplos autorais, 196 prompts e 152 mídias conferidos.');
