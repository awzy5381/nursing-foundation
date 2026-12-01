'use strict';
// Create a local or protected review candidate; never deploy or expose it publicly.
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const files=['index.html','style.css','content.js','app.js'];
const root=__dirname;
const dest=path.join(root,'review-dist');
const content=require('./content.js');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
function readMap(name){const match=app.match(new RegExp('const '+name+'=(\\{[^\\n]*\\});'));if(!match)throw Error(name+' missing');return JSON.parse(match[1]);}
const drafts=readMap('generatedVisuals');
const media=readMap('educationalMedia');
if(content.lessons.length!==201||content.lessons.filter(l=>l.group==='body'&&media[l.id]).length!==14)throw Error('Curriculum or anatomy image coverage changed; review first.');
if(Object.values(drafts).some(item=>item.review!=='pending'))throw Error('Draft image status changed; review packaging rules.');
if(new Set(Object.values(media).map(item=>item.src)).size!==Object.keys(media).length)throw Error('Duplicate source image');
if(fs.existsSync(dest))throw Error('review-dist already exists. Move or remove it explicitly before rebuilding.');
function isImage(bytes,name){return name.endsWith('.png')?bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):name.endsWith('.jpg')&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255;}
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function fetchImage(url){
 const options={headers:{'User-Agent':'NursingFoundationReview/1.0 (educational image packaging; https://github.com/awzy5381/nursing-foundation)'},signal:AbortSignal.timeout(30000)};
 for(let attempt=0;attempt<3;attempt++){
  await sleep(2000);
  const res=await fetch(url,{...options,signal:AbortSignal.timeout(30000)});
  if(res.ok)return res;
  if(res.status!==429&&res.status!==503)throw Error('HTTP '+res.status);
  const retryAfter=res.headers.get('retry-after');
  const retryMs=retryAfter?(Number.isFinite(Number(retryAfter))?Number(retryAfter)*1000:Date.parse(retryAfter)-Date.now()):0;
  const wait=Math.max(15000*(attempt+1),Number.isFinite(retryMs)?retryMs:0);
  await res.body?.cancel();
  if(attempt===2||wait>120000)throw Error('HTTP '+res.status+'; rate limit persists or requests a longer wait');
  console.log('Source requested a pause; honoring rate limit before retry.');
  await sleep(wait);
 }
 throw Error('Image download retry exhausted');
}
async function run(){
 fs.mkdirSync(dest);for(const file of files)fs.copyFileSync(path.join(root,file),path.join(dest,file));
 fs.mkdirSync(path.join(dest,'assets/educational'),{recursive:true});
 let count=0;const failures=[];const hashes=new Map();
 for(const [id,item] of Object.entries(media)){
  if(!/^assets\/educational\/[a-z0-9-]+\.(png|jpg)$/.test(item.local)||!item.src.startsWith('https://upload.wikimedia.org/wikipedia/commons/'))throw Error('Invalid image mapping: '+id);
  try{
   const res=await fetchImage(item.src);
   const bytes=Buffer.from(await res.arrayBuffer());
   if(bytes.length>10*1024*1024||!isImage(bytes,item.local))throw Error('Unexpected image size or format');
   const digest=createHash('sha256').update(bytes).digest('hex');
   if(hashes.has(digest))throw Error('Exact duplicate of '+hashes.get(digest));
   hashes.set(digest,id);
   fs.writeFileSync(path.join(dest,item.local),bytes);count++;console.log('PACKED '+id+' '+bytes.length+' bytes');
  }catch(err){failures.push(id);console.error('IMAGE NOT PACKED '+id+': '+err.message);}
 }
 console.log('EDUCATIONAL IMAGE PACKAGING: '+count+'/'+Object.keys(media).length+' original files.');
 // Do not silently claim a complete locally hosted image build.
 if(failures.length)throw Error('Missing image binaries: '+failures.join(', ')+'. Review build incomplete.');
 console.log('EXACT IMAGE DUPLICATE CHECK: '+hashes.size+' unique SHA-256 hashes.');
 console.log('Protected review candidate ready. No unapproved generated pictures included.');
}
run().catch(err=>{console.error(err.message);process.exitCode=1;});
