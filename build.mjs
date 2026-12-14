import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const source = name => read('src/'+name,'utf8');
const dataURL = (file,type) => 'data:'+type+';base64,'+read('src/'+file).toString('base64');
const posts=JSON.parse(source('posts.json'));
const examples=JSON.parse(source('examples.json'));
const media=JSON.parse(source('media.json'));
const inline={};
assert.equal(posts.length,7);
assert.equal(examples.length,12);
const required=new Set();
const addPost=id=>['feed','cover','video'].forEach(format=>required.add(id+format));
posts.forEach((_,i)=>addPost(i));
examples.forEach((style,i)=>{
  assert.equal(style.id,String(i+1).padStart(2,'0'));
  assert.equal(style.posts.length,3);
  if(i!==5)required.add('s'+(i+1));
  required.add('s'+(i+1)+'video');
  style.posts.forEach((_,j)=>addPost('e'+(i+1)+'-'+(j+1)));
});
assert.deepEqual(new Set(Object.keys(media)),required,'Confira as mídias de cada estilo e exemplo.');
for (const [id,path] of Object.entries(media)){
  assert.match(path,/^media\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(mp4|jpg)$/);
  assert.equal(path.endsWith('.mp4'),id.endsWith('video'));
  const buf=read('docs/'+path);
  assert.ok(buf.byteLength>10000);
  assert.ok(id.endsWith('video')?buf.toString('ascii',4,8)==='ftyp':buf[0]===255&&buf[1]===216);
  inline[id]=buf.toString('base64');
}
const script=[source('directions.js'),source('examples.js'),source('prompts.js')].join('\n');
new Script(source('app.js')+'\n'+script);
const styles=(source('site.css')+source('prompts.css')+source('examples.css')).replace(/\{\{FONT:([a-z0-9-]+)\}\}/g,(_,font)=>dataURL('fonts/'+font+'.woff2','font/woff2'));
const template={
 CSS:styles,APP:source('app.js'),PROMPTS:script,DIALOG:source('dialog.html'),
 LOGO:dataURL('logos/keycore-light.png','image/png'),
 LICENSES:['Inter','Poppins'].map(n=>source('fonts/OFL-'+n+'.txt')).join('\n').replaceAll('--','–')
};
let download='';
for(const online of [false,true]){
 const values={...template,OFFLINE:download,CAMPAIGN:JSON.stringify({posts,examples,media:online?media:inline,online}).replaceAll('<','\\u003c')};
 const html=source('index.html').replace(/\{\{([A-Z]+)\}\}/g,(_,key)=>{assert.ok(key in values,key);return values[key]});
 assert.doesNotMatch(html,/\{\{[A-Z]+\}\}|\/Users\/|\/private\/tmp\/|file:\/\/|localhost|_Privado-Local/);
 const file='docs/'+(online?'index.html':'Semana.html');
 if(process.argv.includes('--check'))assert.ok(read(file,'utf8')===html,'Execute node build.mjs para atualizar '+file);
 else write(file,html);
 if(!online){
  const size=(Buffer.byteLength(html)/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1});
  download='<div class="offline-file"><a class="secondary" href="Semana.html" download="Semana.html"><svg aria-hidden="true"><use href="#download"/></svg>Baixar semana para usar offline</a><span>HTML · '+size+' MB</span></div>';
 }
 console.log(file,Buffer.byteLength(html),'bytes');
}
