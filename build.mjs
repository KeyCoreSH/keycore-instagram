import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const source = name => read('src/'+name,'utf8');
const dataURL = (file,type) => 'data:'+type+';base64,'+read('src/'+file).toString('base64');
const posts=JSON.parse(source('posts.json'));
const media=JSON.parse(source('media.json'));
const inline={};
assert.equal(posts.length,7);
assert.equal(Object.keys(media).length,32);
for (const [id,path] of Object.entries(media)){
  assert.match(path,/^media\/[a-z0-9-]+\.(mp4|jpg)$/);
  assert.equal(path.endsWith('.mp4'),id.endsWith('video'));
  const buf=read('docs/'+path);
  assert.ok(buf.byteLength>10000);
  assert.ok(id.endsWith('video')?buf.toString('ascii',4,8)==='ftyp':buf[0]===255&&buf[1]===216);
  inline[id]=buf.toString('base64');
}
const script=source('directions.js')+'\n'+source('prompts.js');
new Script(source('app.js')+'\n'+script);
const styles=(source('site.css')+source('prompts.css')).replace(/\{\{FONT:([a-z0-9-]+)\}\}/g,(_,font)=>dataURL('fonts/'+font+'.woff2','font/woff2'));
const template={
 CSS:styles,APP:source('app.js'),PROMPTS:script,DIALOG:source('dialog.html'),
 LOGO:dataURL('logos/keycore-light.png','image/png'),
 LICENSES:['Inter','Poppins'].map(n=>source('fonts/OFL-'+n+'.txt')).join('\n').replaceAll('--','–')
};
const download='<div class="offline-file"><a class="secondary" href="Semana.html" download="Semana.html"><svg aria-hidden="true"><use href="#download"/></svg>Baixar semana para usar offline</a><span>HTML · cerca de 41 MB</span></div>';
for(const online of [true,false]){
 const values={...template,OFFLINE:online?download:'',CAMPAIGN:JSON.stringify({posts,media:online?media:inline,online}).replaceAll('<','\\u003c')};
 const html=source('index.html').replace(/\{\{([A-Z]+)\}\}/g,(_,key)=>{assert.ok(key in values,key);return values[key]});
 assert.doesNotMatch(html,/\{\{[A-Z]+\}\}|\/Users\/|\/private\/tmp\/|file:\/\/|localhost|_Privado-Local/);
 const file='docs/'+(online?'index.html':'Semana.html');
 if(process.argv.includes('--check'))assert.ok(read(file,'utf8')===html,'Execute node build.mjs para atualizar '+file);
 else write(file,html);
 console.log(file,Buffer.byteLength(html),'bytes');
}
