'use strict';
// Create a local or protected review candidate; never deploy or expose it publicly.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const files=['index.html','style.css','content.js','app.js','i18n.js','lessons-ar.js','curriculum.js','question-bank/visual-questions.js','question-ideas-ar/anatomy.js','question-ideas-ar/part-01.js','question-ideas-ar/part-02.js','question-ideas-ar/part-03.js','question-ideas-ar/part-04.js','question-ideas-ar/part-05.js','question-ideas-ar/part-06.js','question-ideas-ar/part-07.js','question-ideas-ar/part-08.js','question-ideas-ar/part-09.js','question-ideas-ar/part-10.js','question-ideas-ar/part-11.js','question-ideas-ar/part-12.js','question-ideas-ar/part-13.js','question-ideas-ar/part-14.js','question-ideas-ar/part-15.js','question-ideas-ar/part-16.js','question-ideas-ar/original-lessons-01.js','question-ideas-ar/original-lessons-02.js','question-ideas-ar/original-bank-cases.js','question-ideas-ar/original-revisions.js',...Array.from({length:9},(_,i)=>'question-bank/part-'+(i+1)+'.js')];
const visualDirectory='assets/question-visuals';
const visualAssets=fs.readdirSync(path.join(__dirname,visualDirectory));
files.push(...visualAssets.map(name=>visualDirectory+'/'+name));
const root=__dirname;
const dest=path.join(root,'review-dist');
// Keep successful downloads in an already ignored directory so interrupted builds can resume.
const cache=path.join(root,'node_modules','.nursing-foundation-media-cache');
const content=require('./content.js');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
function readMap(name){const match=app.match(new RegExp('const '+name+'=(\\{[^\\n]*\\});'));if(!match)throw Error(name+' missing');return JSON.parse(match[1]);}
const drafts=readMap('generatedVisuals');
const media=readMap('educationalMedia');
if(content.lessons.filter(l=>l.group==='body'&&media[l.id]).length!==14)throw Error('Curriculum or anatomy image coverage changed; review first.');
if(Object.values(drafts).some(item=>item.review!=='pending'))throw Error('Draft image status changed; review packaging rules.');
if(new Set(Object.values(media).map(item=>item.src)).size!==Object.keys(media).length)throw Error('Duplicate source image');
if(new Set(Object.values(media).map(item=>item.local)).size!==Object.keys(media).length)throw Error('Duplicate local image path');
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
function validImage(bytes,name){return bytes.length>8&&bytes.length<=10*1024*1024&&isImage(bytes,name);}
async function getImage(item){
 const key=crypto.createHash('sha256').update(item.src).digest('hex')+path.extname(item.local);
 const file=path.join(cache,key);
 if(fs.existsSync(file)){
  const bytes=fs.readFileSync(file);
  if(validImage(bytes,item.local))return {bytes,cached:true};
  fs.unlinkSync(file);
 }
 const res=await fetchImage(item.src);
 const bytes=Buffer.from(await res.arrayBuffer());
 if(!validImage(bytes,item.local))throw Error('Unexpected image size or format');
 const temp=file+'.'+process.pid+'.tmp';
 try{fs.writeFileSync(temp,bytes,{flag:'wx'});fs.renameSync(temp,file);}
 finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}
 return {bytes,cached:false};
}
async function run(){
 // Validate every destination and source before starting downloads.
 for(const [id,item] of Object.entries(media)){
  if(!/^assets\/educational\/[a-z0-9-]+\.(png|jpg)$/.test(item.local)||!item.src.startsWith('https://upload.wikimedia.org/wikipedia/commons/'))throw Error('Invalid image mapping: '+id);
 }
 fs.mkdirSync(cache,{recursive:true});
 let count=0;let reused=0;const failures=[];const packed=[];
 for(const [id,item] of Object.entries(media)){
  try{
   const {bytes,cached}=await getImage(item);
   packed.push({item,bytes});count++;if(cached)reused++;
   console.log((cached?'CACHED ':'DOWNLOADED ')+id+' '+bytes.length+' bytes');
  }catch(err){failures.push(id);console.error('IMAGE NOT PACKED '+id+': '+err.message);}
 }
 console.log('EDUCATIONAL IMAGE PACKAGING: '+count+'/'+Object.keys(media).length+' original files available; '+reused+' reused from cache.');
 if(failures.length)throw Error('Missing image binaries: '+failures.join(', ')+'. Successful files cached; rerun to resume. No review-dist created.');
 const hashes=new Map();
 for(const {item,bytes} of packed){
  const hash=crypto.createHash('sha256').update(bytes).digest('hex');
  if(hashes.has(hash))throw Error('Duplicate image bytes: '+hashes.get(hash)+' and '+item.local);
  hashes.set(hash,item.local);
 }
 console.log('EXACT IMAGE DUPLICATE CHECK: '+hashes.size+' unique SHA-256 hashes.');
 // Publish the local candidate only after all image files have been collected.
 const stage=fs.mkdtempSync(path.join(cache,'review-stage-'));
 try{
  for(const file of files){fs.mkdirSync(path.dirname(path.join(stage,file)),{recursive:true});fs.copyFileSync(path.join(root,file),path.join(stage,file));}
  fs.mkdirSync(path.join(stage,'assets/educational'),{recursive:true});
  for(const {item,bytes} of packed)fs.writeFileSync(path.join(stage,item.local),bytes);
  if(fs.existsSync(dest))throw Error('review-dist already exists; refusing to replace it.');
  fs.renameSync(stage,dest);
 }finally{if(fs.existsSync(stage))fs.rmSync(stage,{recursive:true,force:true});}
 console.log('Protected review candidate ready. No unapproved generated pictures included.');
}
run().catch(err=>{console.error(err.message);process.exitCode=1;});
