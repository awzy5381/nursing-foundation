'use strict';
// Draws the schematic teaching pictures used by the picture questions. Pure functions: each returns an SVG string.
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wrap=(w,h,body,title)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${esc(title)}</title><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
const g=(c,s,a)=>({c,s,a});
const gauss=(t,k)=>k.a*Math.exp(-((t-k.c)**2)/(2*k.s*k.s));
// ---- ECG ----
function beat(t0,{pr=0.16,wide=false,p=true,inv=false}={}){
 const k=[],q=t0+pr;
 if(p)k.push(g(t0+0.05,0.022,0.16));
 if(!wide){k.push(g(q+0.01,0.008,-0.12),g(q+0.035,0.012,1.0),g(q+0.06,0.01,-0.22),g(q+0.3,0.045,inv?-0.25:0.3));}
 else{k.push(g(q+0.05,0.035,1.3),g(q+0.12,0.04,-0.55),g(q+0.36,0.06,-0.35));}
 return k;
}
function ecg(kind){
 const D=6,k=[];let extra=()=>0;
 const rr=(r,start=0.3,opt={})=>{for(let t=start;t<D;t+=r)k.push(...beat(t,opt));};
 switch(kind){
  case 'nsr':rr(0.8,0.3);break;
  case 'brady':rr(1.2,0.3);break;
  case 'tachy':rr(0.5,0.2,{pr:0.12});break;
  case 'afib':{let t=0.2;const gaps=[0.62,0.95,0.48,0.81,1.1,0.55,0.7,0.9];let i=0;while(t<D){k.push(...beat(t,{p:false}));t+=gaps[i++%gaps.length];}
   extra=t=>0.05*Math.sin(t*61)+0.04*Math.sin(t*97+1)+0.03*Math.sin(t*133+2);break;}
  case 'flutter':{for(let t=0.3;t<D;t+=0.8)k.push(...beat(t,{p:false}));extra=t=>{const ph=(t*5)%1;return 0.28*(ph<0.8?ph/0.8:(1-ph)/0.2)-0.12;};break;}
  case 'vt':{extra=t=>0.95*Math.sin(2*Math.PI*t*3)*(0.9+0.1*Math.sin(t*2));break;}
  case 'vf':{extra=t=>(0.5*Math.sin(t*37)+0.35*Math.sin(t*53+1)+0.3*Math.sin(t*71+2.2))*(0.7+0.5*Math.sin(t*1.7+0.4));break;}
  case 'asystole':{extra=t=>0.012*Math.sin(t*3);break;}
  case 'av1':rr(0.9,0.2,{pr:0.34});break;
  case 'mobitz1':{let t=0.2;const prs=[0.16,0.25,0.34];let i=0;const out=[];while(t<D){const pr=prs[i%3];const drop=i%3===2&&false;
    // groups of 3 conducted beats then a dropped one (P only)
    if(i%4===3){k.push(g(t+0.05,0.022,0.16));t+=0.9;}else{k.push(...beat(t,{pr:prs[i%4]}));t+=0.78+prs[i%4]*0.4;}i++;}break;}
  case 'mobitz2':{let t=0.2,i=0;while(t<D){if(i%4===3)k.push(g(t+0.05,0.022,0.16));else k.push(...beat(t,{pr:0.18}));t+=0.9;i++;}break;}
  case 'chb':{for(let t=0.15;t<D;t+=0.67)k.push(g(t,0.022,0.16));for(let t=0.5;t<D;t+=1.7)k.push(g(t+0.03,0.03,1.0),g(t+0.1,0.035,-0.3),g(t+0.4,0.06,0.28));break;}
  case 'pvc':{let t=0.2;const seq=[0.8,0.8,0.55,1.05,0.8,0.8,0.8];let i=0;while(t<D){if(i===2){k.push(...beat(t,{wide:true,p:false}));}else k.push(...beat(t));t+=seq[i++%seq.length];}break;}
 }
 const W=640,H=170,base=105,sc=48;let d='';
 for(let t=0;t<=D;t+=0.01){let v=extra(t);for(const c of k)v+=gauss(t,c);d+=(d?'L':'M')+(t*100+0).toFixed(1)+' '+(base-v*sc).toFixed(1);}
 const grid=`<defs><pattern id="s" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="#f4cfcf" stroke-width=".5"/></pattern><pattern id="b" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#s)"/><path d="M20 0H0V20" fill="none" stroke="#e8a3a3" stroke-width=".9"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#b)"/>`;
 return wrap(W,H,grid+`<path d="${d}" fill="none" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/><text x="8" y="${H-6}" font-size="10" fill="#555" font-family="Arial,sans-serif">Schematic 6-second rhythm strip · 25 mm/s</text>`,'Schematic ECG rhythm strip');
}
// ---- Pressure injury cross-sections ----
function pressure(stage){
 const W=420,H=260,top=70;
 let b=`<rect x="90" y="${top}" width="300" height="10" fill="#e9c9a6"/><rect x="90" y="${top+10}" width="300" height="30" fill="#f2a9a0"/><rect x="90" y="${top+40}" width="300" height="50" fill="#f8e08a"/><rect x="90" y="${top+90}" width="300" height="60" fill="#c0504d"/><rect x="90" y="${top+150}" width="300" height="30" fill="#ece6d8"/>`;
 const lab=(y,t)=>`<text x="84" y="${y}" font-size="12" text-anchor="end" font-family="Arial,sans-serif" fill="#222">${t}</text>`;
 b+=lab(top+8,'Epidermis')+lab(top+30,'Dermis')+lab(top+70,'Fat')+lab(top+125,'Muscle')+lab(top+168,'Bone');
 const cx=240;
 if(stage===1)b+=`<rect x="190" y="${top-5}" width="100" height="10" fill="#d1262b" rx="3"/><text x="${cx}" y="${top-14}" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">Skin intact · red area that stays red when pressed</text>`;
 const crater=(depth,fill)=>`<path d="M${cx-60} ${top-2} L${cx-40} ${top+depth} L${cx+40} ${top+depth} L${cx+60} ${top-2} Z" fill="${fill}" stroke="#7a2b24" stroke-width="1.5"/>`;
 if(stage===2)b+=crater(24,'#f6b8b0')+`<text x="${cx}" y="${top-12}" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">Shallow open area</text>`;
 if(stage===3)b+=crater(70,'#f6b8b0')+`<text x="${cx}" y="${top-12}" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">Deeper crater</text>`;
 if(stage===4)b+=crater(158,'#f6b8b0')+`<text x="${cx}" y="${top-12}" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">Deepest crater</text>`;
 return wrap(W,H,b+`<text x="8" y="${H-8}" font-size="10" fill="#555" font-family="Arial,sans-serif">Schematic skin cross-section · not to scale</text>`,'Schematic skin cross-section of a pressure injury');
}
// ---- Syringes ----
function syringe(kind,value){
 const W=560,H=190,x0=110,len=340,y=70,h=52;
 const cfg={ml3:{max:3,minor:0.1,label:0.5,unit:'mL',name:'3 mL syringe'},ml10:{max:10,minor:0.2,label:1,unit:'mL',name:'10 mL syringe'},ins:{max:100,minor:2,label:10,unit:'',name:'Insulin syringe · 100 units/mL'}}[kind];
 const X=v=>x0+len*v/cfg.max;
 let b=`<rect x="${x0-4}" y="${y}" width="${len+8}" height="${h}" fill="#f6fbfd" stroke="#2a3b44" stroke-width="2" rx="3"/>`;
 b+=`<path d="M${x0-4} ${y+10} L${x0-34} ${y+h/2-4} L${x0-34} ${y+h/2+4} L${x0-4} ${y+h-10}Z" fill="#dfeaee" stroke="#2a3b44" stroke-width="1.5"/><rect x="${x0-80}" y="${y+h/2-1.5}" width="48" height="3" fill="#8a949a"/>`;
 b+=`<rect x="${x0+len+4}" y="${y-6}" width="8" height="${h+12}" fill="#cfd8dc" stroke="#2a3b44" stroke-width="1.5"/>`;
 const n=Math.round(cfg.max/cfg.minor);
 for(let i=0;i<=n;i++){const v=i*cfg.minor,major=Math.abs(v/cfg.label-Math.round(v/cfg.label))<1e-6,x=X(v);b+=`<line x1="${x.toFixed(1)}" y1="${y+h}" x2="${x.toFixed(1)}" y2="${y+h-(major?22:11)}" stroke="#111" stroke-width="${major?1.6:1}"/>`;if(major)b+=`<text x="${x.toFixed(1)}" y="${y+h+16}" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" fill="#111">${Number.isInteger(v)?v:v.toFixed(1)}</text>`;}
 const sx=X(value);
 b+=`<rect x="${sx.toFixed(1)}" y="${y+2}" width="26" height="${h-4}" fill="#222" rx="3"/><rect x="${(sx+26).toFixed(1)}" y="${y+h/2-4}" width="${(x0+len+4-sx-26).toFixed(1)}" height="8" fill="#9aa5ab"/>`;
 b+=`<rect x="${sx.toFixed(1)}" y="${y+2}" width="26" height="${h-4}" fill="none"/><text x="${x0+len/2}" y="${y-18}" font-size="12" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">${cfg.name}${cfg.unit?' · scale in '+cfg.unit:' · scale in units'}</text>`;
 return wrap(W,H,b+`<text x="8" y="${H-8}" font-size="10" fill="#555" font-family="Arial,sans-serif">Schematic · needle end on the left</text>`,cfg.name+' with the plunger drawn back');
}
// ---- Rule of nines ----
function nines(){
 const W=420,H=420;let b='';
 const r=(x,y,w,h,t,sub)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fde6c8" stroke="#8a5a1d" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2-2}" font-size="15" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">${t}</text>${sub?`<text x="${x+w/2}" y="${y+h/2+15}" font-size="10" text-anchor="middle" font-family="Arial,sans-serif" fill="#444">${sub}</text>`:''}`;
 b+=`<circle cx="210" cy="48" r="32" fill="#fde6c8" stroke="#8a5a1d" stroke-width="2"/><text x="210" y="46" font-size="15" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">9%</text><text x="210" y="60" font-size="9" text-anchor="middle" font-family="Arial,sans-serif" fill="#444" dy="2">head/neck</text>`;
 b+=r(160,90,100,120,'18%','front of trunk');
 b+=r(100,90,50,130,'9%','whole arm')+r(270,90,50,130,'9%','whole arm');
 b+=r(160,250,48,150,'18%','whole leg')+r(212,250,48,150,'18%','whole leg');
 b+=`<rect x="190" y="214" width="40" height="30" rx="8" fill="#fde6c8" stroke="#8a5a1d" stroke-width="2"/><text x="210" y="233" font-size="12" font-weight="700" text-anchor="middle" font-family="Arial,sans-serif" fill="#222">1%</text>`;
 b+=`<text x="8" y="${H-6}" font-size="10" fill="#555" font-family="Arial,sans-serif">Adult rule of nines · back of trunk is also 18% · limb values include front and back</text>`;
 return wrap(W,H,b,'Adult rule of nines body diagram');
}
// ---- Wong-Baker style faces ----
function faces(highlight){
 const W=640,H=190;let b='';const scores=[0,2,4,6,8,10];
 scores.forEach((s,i)=>{const cx=65+i*102,cy=88,m=(s-5)/5;
  const hi=s===highlight;
  b+=`<circle cx="${cx}" cy="${cy}" r="38" fill="${hi?'#fff3b0':'#fff7d6'}" stroke="${hi?'#c27b18':'#555'}" stroke-width="${hi?5:2}"/>`;
  b+=`<circle cx="${cx-13}" cy="${cy-9}" r="3.5" fill="#222"/><circle cx="${cx+13}" cy="${cy-9}" r="3.5" fill="#222"/>`;
  const my=cy+17,curve=-m*14; // low score => smile
  b+=`<path d="M${cx-16} ${my} Q${cx} ${my+curve} ${cx+16} ${my}" fill="none" stroke="#222" stroke-width="3" stroke-linecap="round"/>`;
  if(s>=8)b+=`<path d="M${cx-17} ${cy-1} q-3 8 0 12" fill="none" stroke="#2a7fd0" stroke-width="3" stroke-linecap="round"/>`;
  if(s===10)b+=`<path d="M${cx+17} ${cy-1} q3 8 0 12" fill="none" stroke="#2a7fd0" stroke-width="3" stroke-linecap="round"/>`;
 });
 b+=`<text x="30" y="160" font-size="13" font-family="Arial,sans-serif" fill="#222">No hurt</text><text x="610" y="160" font-size="13" text-anchor="end" font-family="Arial,sans-serif" fill="#222">Hurts worst</text><text x="320" y="${H-6}" font-size="10" text-anchor="middle" fill="#555" font-family="Arial,sans-serif">Six faces scored 0, 2, 4, 6, 8 and 10 from left to right · the scores are not printed</text>`;
 return wrap(W,H,b,'Row of six faces from smiling to crying, one outlined in orange');
}
// ---- Bed positions ----
function bed(kind){
 const W=520,H=300;let b='',label='';
 const bedGroup=(inner,rot)=>`<g transform="rotate(${rot} 260 170)">${inner}</g>`;
 const hip={x:250,y:150},line=(x1,y1,x2,y2,w=14,c='#4a7fb5')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const rad=d=>d*Math.PI/180;
 const mattress=(ang)=>{const bx=hip.x-Math.cos(rad(ang))*120,by=hip.y-Math.sin(rad(ang))*120;
  return `<line x1="${hip.x}" y1="${hip.y+12}" x2="${hip.x+170}" y2="${hip.y+12}" stroke="#7b8a94" stroke-width="12" stroke-linecap="round"/><line x1="${hip.x}" y1="${hip.y+12}" x2="${(bx).toFixed(1)}" y2="${(by+12).toFixed(1)}" stroke="#7b8a94" stroke-width="12" stroke-linecap="round"/>`;};
 const person=(ang)=>{const bx=hip.x-Math.cos(rad(ang))*105,by=hip.y-Math.sin(rad(ang))*105,hx=hip.x-Math.cos(rad(ang))*140,hy=hip.y-Math.sin(rad(ang))*140-4;
  return line(hip.x,hip.y-2,bx,by-2,18)+`<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="15" fill="#f0c9a4" stroke="#8a6a4a" stroke-width="2"/>`+line(hip.x,hip.y-2,hip.x+150,hip.y-2,12);};
 const base=`<rect x="40" y="226" width="440" height="10" fill="#9aa5ab"/><rect x="60" y="196" width="12" height="40" fill="#9aa5ab"/><rect x="448" y="196" width="12" height="40" fill="#9aa5ab"/>`;
 if(kind.startsWith('fowler')){const ang={semi:30,fowler:45,high:90}[kind.split(':')[1]];
  b=base+mattress(ang)+person(ang);
  const lx=hip.x-Math.cos(rad(ang))*70,ly=hip.y-Math.sin(rad(ang))*70;
  b+=`<path d="M${hip.x-60} ${hip.y+12} A60 60 0 0 1 ${(hip.x-60*Math.cos(rad(ang))).toFixed(1)} ${(hip.y+12-60*Math.sin(rad(ang))).toFixed(1)}" fill="none" stroke="#c27b18" stroke-width="2.5"/><text x="${hip.x-90}" y="${hip.y-5}" font-size="18" font-weight="700" font-family="Arial,sans-serif" fill="#8a4f00" text-anchor="middle">${ang}°</text>`;
 }
 if(kind==='trend'||kind==='revtrend'){const rot=kind==='trend'?-12:12;
  b=base+bedGroup(`<line x1="100" y1="${hip.y+12}" x2="420" y2="${hip.y+12}" stroke="#7b8a94" stroke-width="12" stroke-linecap="round"/>`+line(130,hip.y-2,300,hip.y-2,18)+`<circle cx="104" cy="${hip.y-6}" r="15" fill="#f0c9a4" stroke="#8a6a4a" stroke-width="2"/>`+line(300,hip.y-2,420,hip.y-2,12),rot);
  b+=`<text x="${kind==='trend'?96:96}" y="60" font-size="13" font-family="Arial,sans-serif" fill="#444">Head end ←</text>`;}
 if(kind==='lith'){b=base+`<line x1="150" y1="${hip.y+12}" x2="330" y2="${hip.y+12}" stroke="#7b8a94" stroke-width="12" stroke-linecap="round"/>`+line(165,hip.y-2,300,hip.y-2,18)+`<circle cx="145" cy="${hip.y-6}" r="15" fill="#f0c9a4" stroke="#8a6a4a" stroke-width="2"/>`+line(300,hip.y-2,350,hip.y-60,12)+line(350,hip.y-60,420,hip.y-60,12)+`<line x1="420" y1="${hip.y-60}" x2="420" y2="${hip.y+20}" stroke="#555" stroke-width="3"/><rect x="408" y="${hip.y-70}" width="24" height="8" fill="#555"/>`;}
 return wrap(W,H,`<g transform="translate(0 28)">${b}</g>`+`<text x="8" y="${H-6}" font-size="10" fill="#555" font-family="Arial,sans-serif">Schematic side view · patient's head on the left</text>`,'Side-view diagram of a patient lying on a hospital bed');
}
module.exports={ecg,pressure,syringe,nines,faces,bed};
