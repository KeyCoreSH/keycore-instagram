import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {join} from 'node:path';
import {strict as assert} from 'node:assert';
const data=JSON.parse(read('src/examples.json','utf8'));
const files=JSON.parse(read('src/media.json','utf8'));
const make=runInNewContext(read('src/directions.js','utf8')+'\n;makeExamplePrompt');
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const url=id=>'https://keycoresh.github.io/keycore-instagram/'+files[id];
const posts=[],styles=[];
for(const i of [10,7,1,9,11,0,3,8,5,6,2,4]){
 const s=data[i];
 if(i>=6) for(const format of ['feed','video']){
  const animated=format==='video';
  styles.push({
   slug:'direcao-'+slug(s.name)+'-'+format,
   title:s.name+(animated?' em movimento':' no feed'),
   summary:animated?s.motion:s.desc,
   tip:animated?'Defina o início e o fim do movimento antes de exportar. Reveja dois ciclos seguidos para conferir a emenda.':'Compare a composição com as demais interpretações de “Um pedido. Uma vez só.” mantendo as duas frases idênticas.',
   body:make(i,-1,format,data),reference:url('s'+(i+1)+(animated?'video':'')),media:animated?'video':'image'
  });
 }
 for(const [j,post] of s.posts.entries()){
  const code='e'+(i+1)+'-'+(j+1);
  posts.push({slug:'post-'+slug(post.title),title:post.title,summary:s.name+' · '+post.sub,
  tip:'Adapte o exemplo à sua rotina. '+post.cap.split('\n\n')[0],body:make(i,j,'kit',data),
  reference:url(code+'feed'),media:'image'});
 }
}
const entries=styles.concat(posts);
assert.equal(entries.length,48);
assert.equal(new Set(entries.map(x=>x.slug)).size,48);
for(const row of entries)assert.doesNotMatch(JSON.stringify(row),/undefined|NaN|\[object Object\]/);
const dir=process.argv[2]||'export';
mkdirSync(dir,{recursive:true});
for(const [name,entries] of [['posts-novos',posts],['estilos-novos',styles]]){
 write(join(dir,name+'.json'),JSON.stringify(entries,null,2)+'\n');
 console.log(name,entries.length)
}
