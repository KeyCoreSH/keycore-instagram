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
