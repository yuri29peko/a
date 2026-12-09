import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {collectPrecache} from '../scripts/precache.mjs';

test('offline manifest includes the full game dependency graph but excludes unused heavyweight sources',async()=>{
  const root=await mkdtemp(path.join(tmpdir(),'musou-precache-'));
  try {
    const included=['_next/static/chunks/game.js','_next/static/css/app.css','_next/static/media/font.ttf','sprites/gunner-0-v2.webp','sprites/rush.png','assets/musou-eigo-logo-v1.webp','audio/musou-title-call.mp3','manifest.webmanifest','apple-touch-icon.png'];
    const excluded=['sprites/gunner-0.png','assets/pachinko-cabinet-v2.png','assets/musou-eigo-logo-v1.png','404.html','sw.js','precache.json'];
    for(const file of [...included,...excluded]){await mkdir(path.dirname(path.join(root,file)),{recursive:true});await writeFile(path.join(root,file),'test');}
    const assets=await collectPrecache(root);
    assert.deepEqual(assets,['./',...included.sort()]);
  } finally {await rm(root,{recursive:true,force:true});}
});

test('first service worker install saves JS/CSS/sprites and serves them during offline reload',async()=>{
  const handlers=new Map(),stored=new Map();let offline=false;
  const files=['./','_next/static/game.js','_next/static/app.css','sprites/gunner-0-v2.webp','audio/musou-title-call.mp3'];
  const cache={addAll:async urls=>{for(const url of urls)stored.set(url,new Response('cached:'+url));},put:async(req,res)=>stored.set(typeof req==='string'?req:req.url,res)};
  const promises=[];
  const context={URL,Response,console,self:{location:{href:'https://example.test/a/sw.js',origin:'https://example.test'},addEventListener:(name,handler)=>handlers.set(name,handler),skipWaiting:()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cache,keys:async()=>['musou-__BUILD_ID__'],delete:async()=>true,match:async req=>stored.get(typeof req==='string'?req:req.url)?.clone()},fetch:async req=>{if(offline)throw new Error('offline');if(String(req).endsWith('precache.json'))return Response.json(files);return new Response('network');}};
  vm.runInNewContext(await readFile('public/sw.js','utf8'),context);
  handlers.get('install')({waitUntil:p=>promises.push(p)});await Promise.all(promises);
  assert.equal(stored.size,5);offline=true;
  for(const file of files){let response;const request={method:'GET',url:new URL(file,'https://example.test/a/').href,mode:file==='./'?'navigate':'cors'};handlers.get('fetch')({request,waitUntil:()=>{},respondWith:p=>{response=p;}});assert.ok((await (await response).text()).startsWith('cached:'));}
});
