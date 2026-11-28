const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const EX=`Bench Press|Chest;Incline Dumbbell Press|Chest;Chest Fly|Chest;Push Up|Chest;Cable Crossover|Chest;Overhead Press|Shoulders;Lateral Raise|Shoulders;Rear Delt Fly|Shoulders;Face Pull|Shoulders;Pull Up|Back;Lat Pulldown|Back;Barbell Row|Back;Seated Cable Row|Back;Deadlift|Back;Romanian Deadlift|Hamstrings;Squat|Quads;Front Squat|Quads;Leg Press|Quads;Leg Extension|Quads;Leg Curl|Hamstrings;Lunge|Quads;Hip Thrust|Glutes;Calf Raise|Calves;Bicep Curl|Biceps;Hammer Curl|Biceps;Preacher Curl|Biceps;Triceps Pushdown|Triceps;Skullcrusher|Triceps;Dip|Triceps;Close Grip Bench Press|Triceps;Plank|Core;Cable Crunch|Core;Hanging Leg Raise|Core;Shrug|Traps;Incline Bench Press|Chest;Pec Deck|Chest;Pullover|Chest;Overhead Triceps Extension|Triceps;Farmer Carry|Forearms`.split(';').map(x=>x.split('|'));
const D={bm:[],sx:null,sm:'e',bk:'weight',rt:[],fo:[],sched:{},tab:'st',ed:null,ws:[],cx:[],notes:{},cur:null,cfg:{u:'kg',rest:90,bar:20,rpe:true,round:2.5,wu:[[40,10],[60,5],[80,3]]}};
const D0=JSON.stringify(D);let S;try{S=Object.assign(D,JSON.parse(localStorage.getItem('rawset')||'{}'))}catch(e){S=D}
const save=()=>{try{localStorage.setItem('rawset',JSON.stringify(S))}catch(e){}};

const NAV=[],SY=[];const tp_=()=>NAV[NAV.length-1],C=()=>tp_()&&tp_().k=='ed'?S.ed:S.cur;
function push(k){SY.push(scrollY);NAV.push({k});view();scrollTo(0,0)}
function pop(){NAV.pop();const y=SY.pop()||0;view();scrollTo(0,y)}
function unwk(){const i=NAV.findIndex(x=>x.k=='wk');if(i>=0){NAV.splice(i,1);SY.splice(i,1)}}
function resume(){if(S.cur&&!NAV.some(x=>x.k=='wk'))push('wk')}
const edSig=()=>JSON.stringify([S.ed.name,S.ed.items]),dirtyEd=()=>S.ed&&edSig()!==S.ed.base;
let lastBack=0,HD=(history.state&&history.state.d)||0,ignorePop=0,POPS=0,noRepush=0,st_=0;const VER='0.2.3';
const AP=(()=>{try{const c=window.Capacitor;if(!c)return null;if(c.Plugins&&c.Plugins.App)return c.Plugins.App;return c.registerPlugin?c.registerPlugin('App'):null}catch(e){return null}})();let HM=!AP;
const capInfo=()=>{try{return window.Capacitor?Object.keys(Capacitor.Plugins||{}).join('/')||'NONE':'NO-CAP'}catch(e){return'ERR'}};
const want=()=>1+(S.tab!='st'?1:0)+NAV.length+(MODAL?1:0);
function sync(){st_=0;if(!HM)return;if(noRepush){if(want()>1)noRepush=0;else return}const w=want();
if(HD<w){while(HD<w)history.pushState({d:++HD},'')}else if(HD>w){const n=HD-w;ignorePop++;HD=w;history.go(-n)}}
function schedSync(){if(!st_)st_=setTimeout(sync,0)}
addEventListener('popstate',e=>{if(!HM)return;if(ignorePop>0){ignorePop--;return}POPS++;HD=e.state&&e.state.d!=null?e.state.d:0;logicBack();schedSync()});
function logicBack(){if(MODAL){const u=MODAL.up;u?u():cm();return}
const t=tp_();if(t){if(t.k=='ed'){if(dirtyEd())return edAsk();S.ed=null;save()}pop();return}
if(S.tab!='st'){S.tab='st';save();view();scrollTo(0,0);return}
const n=Date.now();if(n-lastBack<2000)doExit();else{lastBack=n;toast('PRESS BACK AGAIN TO EXIT',1800,1)}}
function doExit(){if(HM)noRepush=1;try{AP&&AP.exitApp&&AP.exitApp()}catch(e){}if(HM)setTimeout(()=>toast('PRESS BACK ONCE MORE TO EXIT',2500,1),500)}
function goBack(){if(!HM){logicBack();return}const s=POPS;history.back();setTimeout(()=>{if(POPS===s){logicBack();schedSync()}},150)}
if(AP){try{Promise.resolve(AP.addListener('backButton',()=>logicBack())).catch(()=>{HM=true;schedSync()})}catch(e){HM=true}}
function edAsk(){M(`<div class="ex">UNSAVED ROUTINE</div><p style="margin:10px 0">SAVE CHANGES BEFORE LEAVING?</p><button class="y" onclick="cm();saveR()">SAVE</button><button class="r" onclick="cm();S.ed=null;save();pop()">DISCARD</button><button onclick="cm()">KEEP EDITING</button>`)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function dock(){const a=$('#ai'),c=S.cur;if(!c||(tp_()&&tp_().k=='wk')){a.style.display='none';return}
const d=c.items.reduce((x,i)=>x+i.sets.filter(s=>s.done).length,0),n=c.items.reduce((x,i)=>x+i.sets.length,0);
a.style.display='flex';a.innerHTML=`<span>● ${esc(c.name)}</span><span>${fmt((Date.now()-c.start)/1e3)} · ${d}/${n}</span><span>▸</span>`}
if(S.cur&&S.cur.edit){S.ed=S.cur;S.cur=null}S.tab='st';
const num=v=>parseFloat(v)||0,fmt=s=>{s=Math.max(0,Math.floor(s));const h=s/3600|0,m=s%3600/60|0;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const COL=['#D5DFDF','#3FCF8E','#8A9096','#A9B8B4','#5E6A68'];let rest=null,tpop=null;
function toast(h,ms=2600,q){const t=$('#t');t.innerHTML=h;t.style.display='block';clearTimeout(tpop);tpop=setTimeout(()=>t.style.display='none',ms);!q&&navigator.vibrate&&navigator.vibrate([80,40,80])}
let MODAL=null;function M(h,up){MODAL={up};schedSync();const b=$('#mb');if(b)b.style.visibility=up?'visible':'hidden';$('#mc').innerHTML=h;$('#m').style.display='flex'}function cm(){MODAL=null;schedSync();$('#m').style.display='none'}
const LN=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications;
async function live(body){try{const L=LN();if(!L)return;await L.schedule({notifications:[{id:1,title:'RAWSET // LIVE',body,ongoing:true,autoCancel:false}]})}catch(e){}}
async function unlive(){try{const L=LN();L&&await L.cancel({notifications:[{id:1}]})}catch(e){}}
function prev(ex){for(let i=S.ws.length-1;i>=0;i--){const it=S.ws[i].items.find(x=>x.ex==ex);if(it)return it.sets.filter(s=>s.t!='W'&&s.done)}return[]}
function view(){while(tp_()&&((tp_().k=='ed'&&!S.ed)||(tp_().k=='wk'&&!S.cur))){NAV.pop();SY.pop()}const t=tp_();$('#app').innerHTML=t?wk(t.k=='ed'?S.ed:S.cur):home();if(!t)gen();dock();schedSync()}
function home(){const w=S.ws,wkl=w.filter(x=>Date.now()-x.end<6048e5),sets=wkl.reduce((a,x)=>a+x.sets,0),T=S.tab,n2=String(w.length%100).padStart(2,'0');
return`<header><canvas id="gen"></canvas><small>Rawset<br>${w.length} workouts<br>${sets} sets this week</small><h1>/${n2[0]}<br>${n2[1]}</h1></header><main>
<div class="row" style="margin-bottom:12px">${[['st','STATS'],['log','HISTORY'],['rt','ROUTINES'],['wk','WEEK']].map(([k,l])=>`<button style="flex:1;padding:10px 2px;font-size:12px" class="${T==k?'k':''}" onclick="S.tab='${k}';save();view()">${l}</button>`).join('')}</div>${T=='rt'?rtTab():T=='wk'?wkTab():T=='log'?logTab():statsTab()}</main>`}
function logTab(){const w=S.ws,t=(new Date().getDay()+6)%7,r=S.rt.find(x=>x.id==S.sched[t]);
return`<div class="lbl">// LOG HISTORY</div>${w.length?'':'<p style="margin:14px 0">NO DATA. FIRST WORKOUT = FIRST FRAGMENT.</p>'}
${w.slice().reverse().map((x,i)=>`<div class="card" style="margin-top:12px"><div class="row"><b class="ex">${esc(x.name)}</b><span class="tag">${new Date(x.end).toLocaleDateString()}</span></div>
<p style="margin:6px 0">${fmt((x.end-x.start)/1e3)} · ${x.sets} SETS · ${Math.round(x.vol)} ${S.cfg.u} VOL${x.prs?' · 🏆'+x.prs:''}</p>
<p style="font-size:11px;opacity:.7">${x.items.map(i=>esc(i.ex)).join(' / ')}</p>
<div class="row" style="margin-top:8px"><button onclick="rep(${w.length-1-i})">REPEAT</button><button onclick="del(${w.length-1-i})">✕</button></div></div>`).join('')}
<button style="margin-top:10px" onclick="cfg()">⚙ SETTINGS</button>`}
const DAYS=['MON','TUE','WED','THU','FRI','SAT','SUN'],uid=()=>Math.random().toString(36).slice(2,8),dof=id=>DAYS.filter((d,i)=>S.sched[i]==id).join(',');
const sm0='style="padding:4px 10px!important"';
function rtTab(){const fo=['',...S.fo];
return`${S.ed?`<button class="y" style="width:100%;margin-bottom:10px" onclick="push('ed')">▸ RESUME EDITING: ${esc(S.ed.name)}</button>`:''}<div class="row"><button class="y" style="flex:1" onclick="ed('new')">+ ROUTINE</button><button style="flex:1" onclick="tpl()">TEMPLATES</button><button onclick="nf()">+ FOLDER</button></div>${!S.rt.length&&!S.fo.length?'<p style="margin:14px 0">NO ROUTINES. BUILD ONE OR INSTALL A TEMPLATE.</p>':''}
${fo.map(f=>{const rs=S.rt.filter(r=>(r.folder||'')==f);if(!f&&!rs.length)return'';
return`<div class="lbl row"><span>// ${f?'▣ '+esc(f):'UNFILED'}</span>${f?`<button class="tb" ${sm0} onclick="fm(${S.fo.indexOf(f)})">⋮</button>`:''}</div>${rs.map(r=>`<div class="card" style="margin-top:8px"><div class="row"><b class="ex">${esc(r.name)}</b>${dof(r.id)?`<span class="tag">${dof(r.id)}</span>`:''}</div><p style="font-size:11px;opacity:.7;margin:6px 0">${r.items.length} EX · ${r.items.map(i=>esc(i.ex)).join(' / ')}</p><div class="row"><button class="y" style="flex:1" onclick="startR('${r.id}')">START</button><button onclick="rm('${r.id}')">⋮</button></div></div>`).join('')||'<p style="margin:8px 0;opacity:.6">EMPTY</p>'}`}).join('')}`}
function wkTab(){const t=(new Date().getDay()+6)%7;
return DAYS.map((d,i)=>{const r=S.rt.find(x=>x.id==S.sched[i]);return`<div class="card" style="margin-bottom:10px;${i==t?'border-width:3px':''}"><div class="row"><b class="ex">${d}${i==t?' ◂ TODAY':''}</b><button class="tb" ${sm0} onclick="asg(${i})">${r?'CHANGE':'ASSIGN'}</button></div><p style="margin-top:6px">${r?esc(r.name)+' · '+r.items.length+' EX':'REST DAY'}</p>${r?`<button class="y" style="margin-top:8px" onclick="startR('${r.id}')">START</button>`:''}</div>`}).join('')}
function asg(i){M(`<div class="lbl">${DAYS[i]} // ASSIGN ROUTINE</div><button onclick="setD(${i},'')">REST DAY</button>${S.rt.map(r=>`<button onclick="setD(${i},'${r.id}')">${esc(r.name)}${S.sched[i]==r.id?' ✓':''}</button>`).join('')||'<p style="margin:10px 0">NO ROUTINES YET.</p>'}`)}
function setD(i,id){S.sched[i]=id||null;save();cm();view()}
function startR(id){const r=S.rt.find(x=>x.id==id);if(!r)return;if(!S.cur){r.used=Date.now();save()}start(r.items.map(x=>({ex:x.ex,ss:x.ss,rest:x.rest,sets:x.sets.map(s=>({...ns(s.t),kg:s.kg,reps:s.reps}))})),r.name)}
function ed(id){const r=id=='new'?{name:'NEW ROUTINE',items:[]}:S.rt.find(x=>x.id==id);S.ed={edit:id,name:r.name,folder:r.folder||'',start:Date.now(),items:JSON.parse(JSON.stringify(r.items))};S.ed.base=edSig();save();cm();push('ed')}
function saveR(){const c=S.ed;if(!c.items.length)return toast('ADD AN EXERCISE FIRST');const id=c.edit=='new'?uid():c.edit;
const r={id,name:c.name||'ROUTINE',folder:c.folder||'',items:c.items.map(i=>({ex:i.ex,ss:i.ss,rest:i.rest,sets:i.sets.map(s=>({t:s.t,kg:s.kg,reps:s.reps,rpe:'',done:false}))}))};
const k=S.rt.findIndex(x=>x.id==id);k<0?S.rt.push(r):S.rt[k]=r;S.ed=null;S.tab='rt';save();pop();toast('ROUTINE SAVED // '+esc(r.name))}
function cancelR(){S.ed=null;save();pop()}
function rm(id){const r=S.rt.find(x=>x.id==id);M(`<div class="ex">${esc(r.name)}</div><button onclick="ed('${id}')">✎ EDIT ROUTINE</button><button onclick="dys('${id}')">▦ SET WEEKDAYS</button><button onclick="mv('${id}')">▣ MOVE TO FOLDER</button><button onclick="dup('${id}')">⧉ DUPLICATE</button><button class="r" onclick="dl('${id}')">✕ DELETE</button>`)}
function dys(id){M(`<div class="lbl">TAP DAYS FOR THIS ROUTINE (ONE ROUTINE PER DAY)</div>${DAYS.map((d,i)=>`<button onclick="tgD('${id}',${i})">${d}${S.sched[i]==id?' ✓':''}</button>`).join('')}<button class="y" onclick="cm();view()">DONE</button>`,()=>rm(id))}
function tgD(id,i){S.sched[i]=S.sched[i]==id?null:id;save();dys(id)}
function mv(id){M(`<div class="lbl">MOVE TO</div><button onclick="mvT('${id}',-1)">UNFILED</button>${S.fo.map((f,k)=>`<button onclick="mvT('${id}',${k})">▣ ${esc(f)}</button>`).join('')}`,()=>rm(id))}
function mvT(id,k){S.rt.find(x=>x.id==id).folder=k<0?'':S.fo[k];save();cm();view()}
function dup(id){const r=JSON.parse(JSON.stringify(S.rt.find(x=>x.id==id)));r.id=uid();r.name+=' COPY';S.rt.push(r);save();cm();view()}
function dl(id){if(!confirm('DELETE ROUTINE?'))return;S.rt=S.rt.filter(x=>x.id!=id);for(const k in S.sched)if(S.sched[k]==id)S.sched[k]=null;save();cm();view()}
function nf(){const n=(prompt('Folder name')||'').trim();if(n&&!S.fo.includes(n)){S.fo.push(n);save();view()}}
function fm(k){M(`<div class="ex">▣ ${esc(S.fo[k])}</div><button onclick="fr(${k})">✎ RENAME</button><button class="r" onclick="fd(${k})">✕ DELETE FOLDER (ROUTINES STAY UNFILED)</button>`)}
function fr(k){const n=(prompt('New name',S.fo[k])||'').trim();if(n&&!S.fo.includes(n)){S.rt.forEach(r=>{if(r.folder==S.fo[k])r.folder=n});S.fo[k]=n;save()}cm();view()}
function fd(k){if(!confirm('DELETE FOLDER?'))return;S.rt.forEach(r=>{if(r.folder==S.fo[k])r.folder=''});S.fo.splice(k,1);save();cm();view()}

const MU={};EX.forEach(([n,m])=>MU[n]=m);const e1=(k,r)=>r==1?k:k*(1+r/30),BM=['weight','body fat %','waist','chest','arm','thigh'];
const monOf=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7)).getTime();
function exH(ex){return S.ws.map(w=>{const it=w.items.find(i=>i.ex==ex);if(!it)return null;const s=it.sets.filter(x=>x.t!='W'&&num(x.kg)>0&&num(x.reps)>0);if(!s.length)return null;
return{w:Math.max(...s.map(x=>num(x.kg))),e:Math.max(...s.map(x=>e1(num(x.kg),num(x.reps)))),v:s.reduce((a,x)=>a+num(x.kg)*num(x.reps),0)}}).filter(Boolean)}
function dchart(v){v=v.slice(-24);if(!v.length)return'<p style="margin:10px 0;opacity:.6">NO DATA YET</p>';const mx=Math.max(...v)||1,R=10,c=10,W=Math.max(v.length,12)*c+2,H=R*c+2;let o='';
v.forEach((y,i)=>{const n=Math.max(1,Math.round(y/mx*R));for(let r=0;r<n;r++)o+=`<rect x="${i*c+1}" y="${H-(r+1)*c}" width="8" height="8" fill="${r==n-1&&y==mx?'#3FCF8E':'#D5DFDF'}"${r<n-1?' opacity=".5"':''}/>`});
return`<svg viewBox="0 0 ${W} ${H}" style="width:${Math.max(W*2.4,120)}px;max-width:100%;margin:10px 0">${o}</svg>`}
const fv=v=>v>=1e4?(v/1e3).toFixed(1)+'K':Math.round(v);
function streakW(){const w=new Set(S.ws.map(x=>monOf(new Date(x.end))));let m=monOf(new Date());if(!w.has(m))m=new Date(m).setDate(new Date(m).getDate()-7);let n=0;while(w.has(m)){n++;m=new Date(m).setDate(new Date(m).getDate()-7)}return n}
function statsTab(){const w=S.ws,t0=new Date(),t=(t0.getDay()+6)%7,r=S.rt.find(x=>x.id==S.sched[t]),rec=S.rt.filter(x=>x.used).sort((a,b)=>b.used-a.used).slice(0,3),tv=w.reduce((a,x)=>a+(x.vol||0),0),pr=w.reduce((a,x)=>a+(x.prs||0),0);
const ds=new Set(w.map(x=>new Date(x.end).toDateString())),b=new Date(monOf(t0)),wk0=b.getTime();let wd='';
for(let i=0;i<7;i++){const d=new Date(b.getFullYear(),b.getMonth(),b.getDate()+i);wd+=`<div style="text-align:center;${i==t?'font-weight:900':''}"><div class="lbl" style="margin:0">${DAYS[i][0]}</div><div style="font-size:20px">${ds.has(d.toDateString())?'■':i==t?'◇':'·'}</div></div>`}
const prl=[];for(let i=w.length-1;i>=0&&prl.length<4;i--)w[i].items.forEach(it=>it.sets.forEach(s=>{if(s.pr&&prl.length<4)prl.push([it.ex,s.kg,s.reps])}));
return`${S.cur?`<button class="big y" onclick="resume()">▸ RESUME ACTIVE WORKOUT</button>`:`<button class="big y" onclick="start()">+ START EMPTY WORKOUT</button>`}
${r?`<div class="card"><span class="tag">TODAY // ${DAYS[t]}</span><div class="row" style="margin-top:8px"><b class="ex">${esc(r.name)}</b><button onclick="startR('${r.id}')">START</button></div></div>`:''}
${rec.length?`<div class="lbl">// RECENT ROUTINES</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px">${rec.map(x=>`<button onclick="startR('${x.id}')">${esc(x.name.replace(/^.*\/\/ /,''))}</button>`).join('')}</div>`:''}
<div class="lbl">// TOTALS</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 14px">${[['WORKOUTS',w.length],['VOLUME',fv(tv)+' '+S.cfg.u],['STREAK',streakW()+' WK'],['PRS',pr]].map(([l,v])=>`<div class="card" style="margin:0"><div class="lbl" style="margin:0">${l}</div><b style="font-size:24px;font-weight:400">${v}</b></div>`).join('')}</div>
<div class="lbl">// THIS WEEK · ${w.filter(x=>x.end>=wk0).length} WORKOUTS</div><div class="card" style="margin-top:6px;display:grid;grid-template-columns:repeat(7,1fr)">${wd}</div>
${prl.length?`<div class="lbl">// RECENT PRS</div><div class="card" style="margin-top:6px">${prl.map(p=>`<div class="row" style="margin:3px 0"><span>🏆 ${esc(p[0])}</span><span>${p[1]}×${p[2]}</span></div>`).join('')}</div>`:''}
${w.length?`<div class="lbl">// RECENT HISTORY</div>${w.slice(-3).reverse().map(x=>`<div class="card" style="margin:6px 0"><div class="row"><b>${esc(x.name)}</b><span class="tag">${new Date(x.end).toLocaleDateString()}</span></div><p style="font-size:11px;margin-top:4px">${fmt((x.end-x.start)/1e3)} · ${x.sets} SETS · ${Math.round(x.vol)} ${S.cfg.u}</p></div>`).join('')}<button style="width:100%;margin-bottom:14px" onclick="S.tab='log';save();view()">ALL HISTORY ▸</button>`:''}
${statsMore()}`}
function statsMore(){const now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),dow=(t0.getDay()+6)%7,days=new Set(S.ws.map(w=>new Date(w.end).toDateString())),wks=new Set(S.ws.map(w=>monOf(new Date(w.end))));
let g='';for(let r=0;r<7;r++){g+=DAYS[r][0]+' ';for(let c=0;c<12;c++){const d=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-dow-77+c*7+r);g+=d>t0?'  ':days.has(d.toDateString())?'■ ':'· '}g+='\n'}
let m=monOf(now);if(!wks.has(m))m=new Date(m).setDate(new Date(m).getDate()-7);let st=0;while(wks.has(m)){st++;m=new Date(m).setDate(new Date(m).getDate()-7)}
const cnt={};S.ws.filter(w=>Date.now()-w.end<6048e5).forEach(w=>w.items.forEach(i=>{const k=(MU[i.ex]||'Other').toUpperCase();cnt[k]=(cnt[k]||0)+i.sets.filter(s=>s.t!='W').length}));
const mus=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
const exs=[...new Set(S.ws.flatMap(w=>w.items.map(i=>i.ex)))],sx=exs.includes(S.sx)?S.sx:exs[exs.length-1],H=sx?exH(sx):[],mk=S.sm,ML={e:'EST 1RM',w:'MAX WEIGHT',v:'VOLUME'};
const b=S.bm.filter(x=>x[S.bk]!=null),bv=b.map(x=>x[S.bk]);
return`<div class="lbl">// CONSISTENCY</div><div class="card" style="margin-top:6px"><div class="row"><b class="ex">${st} WK STREAK</b><span class="tag">${S.ws.length} LOGS</span></div><pre style="font:inherit;line-height:1.35;margin-top:8px;letter-spacing:.15em">${g}</pre></div>
<div class="lbl">// SETS PER MUSCLE · 7D</div><div class="card" style="margin-top:6px">${mus.length?mus.map(([k,n])=>`<div class="row" style="margin:3px 0"><span style="width:92px">${k}</span><span style="flex:1;overflow:hidden;white-space:nowrap">${'■'.repeat(Math.min(n,26))}</span><b>${n}</b></div>`).join(''):'<p style="opacity:.6">NO SETS THIS WEEK</p>'}</div>
<div class="lbl">// EXERCISE PERFORMANCE</div><div class="card" style="margin-top:6px">${sx?`<button style="width:100%;text-align:left" onclick="sxm()">${esc(sx)} ▾</button><div class="row" style="margin-top:8px">${['e','w','v'].map(k=>`<button class="tb ${mk==k?'k':''}" style="flex:1;font-size:11px" onclick="S.sm='${k}';save();view()">${ML[k]}</button>`).join('')}</div>${dchart(H.map(x=>x[mk]))}
<p style="font-size:11px">BEST ${ML[mk]}: <b>${H.length?Math.round(Math.max(...H.map(x=>x[mk]))*10)/10:0} ${mk=='v'?'':S.cfg.u}</b> · ${H.length} SESSIONS · MAX ${H.length?Math.max(...H.map(x=>x.w)):0} ${S.cfg.u} · 1RM ${H.length?Math.round(Math.max(...H.map(x=>x.e))):0}</p>`:'<p style="opacity:.6">LOG A WORKOUT TO SEE CHARTS</p>'}</div>
<div class="lbl">// BODY MEASUREMENTS</div><div class="card" style="margin-top:6px"><button class="y" style="width:100%" onclick="bmm()">+ LOG MEASUREMENTS</button><div class="row" style="margin-top:8px"><button class="tb" style="flex:1" onclick="bnx()">${S.bk.toUpperCase()} ▸</button><span>${bv.length?bv[bv.length-1]+(bv.length>1?' ('+(bv[bv.length-1]-bv[0]>=0?'+':'')+Math.round((bv[bv.length-1]-bv[0])*10)/10+')':''):'—'}</span></div>${dchart(bv)}
${S.bm.slice(-4).reverse().map((x,i)=>`<div class="row" style="font-size:11px;margin:4px 0"><span>${new Date(x.d).toLocaleDateString()} · ${BM.filter(k=>x[k]!=null).map(k=>k.toUpperCase().slice(0,4)+' '+x[k]).join(' ')}</span><button class="tb" style="padding:2px 8px!important" onclick="bdl(${S.bm.length-1-i})">✕</button></div>`).join('')}</div>`}
function sxm(){const exs=[...new Set(S.ws.flatMap(w=>w.items.map(i=>i.ex)))];M(`<div class="lbl">SELECT EXERCISE</div>${exs.map(e=>`<button onclick="S.sx=decodeURIComponent('${encodeURIComponent(e)}');save();cm();view()">${esc(e)}</button>`).join('')}`)}
function bmm(){M(`<div class="lbl">LOG TODAY · LEAVE BLANK TO SKIP · WEIGHT IN ${S.cfg.u}</div>${BM.map((k,i)=>`<div class="lbl">${k}</div><input id="bm${i}" type="number" inputmode="decimal">`).join('')}<button class="y" onclick="bms()">SAVE</button>`)}
function bms(){const e={d:Date.now()};BM.forEach((k,i)=>{const v=$('#bm'+i).value;if(v!=='')e[k]=num(v)});if(Object.keys(e).length>1){S.bm.push(e);const f=BM.find(k=>e[k]!=null);if(!S.bm.some(x=>x!==e&&x[S.bk]!=null)&&e[S.bk]==null)S.bk=f}save();cm();view()}
function bnx(){const i=BM.indexOf(S.bk);S.bk=BM[(i+1)%BM.length];save();view()}
function bdl(i){S.bm.splice(i,1);save();view()}
const T=[
{n:'BRO SPLIT',d:6,m:[0,1,2,3,4,5],r:[['CHEST','Bench Press:4:8,Incline Dumbbell Press:3:10,Pec Deck:3:12,Cable Crossover:3:12,Dip:3:10'],['BACK','Deadlift:3:5,Pull Up:4:8,Barbell Row:4:8,Seated Cable Row:3:10,Lat Pulldown:3:12'],['SHOULDERS','Overhead Press:4:8,Lateral Raise:4:12,Rear Delt Fly:3:12,Shrug:4:12,Face Pull:3:15'],['ARMS','Bicep Curl:4:10,Skullcrusher:4:10,Hammer Curl:3:10,Triceps Pushdown:3:12,Preacher Curl:3:12,Overhead Triceps Extension:3:12'],['LEGS','Squat:4:8,Leg Press:4:10,Romanian Deadlift:3:10,Leg Extension:3:12,Leg Curl:3:12,Calf Raise:5:12'],['CORE + WEAK POINTS','Hanging Leg Raise:4:12,Cable Crunch:4:15,Lateral Raise:3:15,Calf Raise:3:15']]},
{n:'PUSH PULL LEGS',d:6,m:[0,1,2,3,4,5],r:[['PUSH A','Bench Press:4:6,Overhead Press:3:8,Incline Dumbbell Press:3:10,Lateral Raise:3:15,Triceps Pushdown:3:12'],['PULL A','Deadlift:3:5,Pull Up:4:8,Barbell Row:3:8,Face Pull:3:15,Bicep Curl:3:12'],['LEGS A','Squat:4:6,Romanian Deadlift:3:8,Leg Press:3:12,Leg Curl:3:12,Calf Raise:4:12'],['PUSH B','Overhead Press:4:6,Incline Bench Press:3:8,Dip:3:10,Lateral Raise:4:15,Skullcrusher:3:10'],['PULL B','Barbell Row:4:6,Lat Pulldown:3:10,Seated Cable Row:3:10,Rear Delt Fly:3:15,Hammer Curl:3:12'],['LEGS B','Front Squat:4:6,Hip Thrust:3:10,Lunge:3:10,Leg Extension:3:12,Calf Raise:4:15']]},
{n:'ARNOLD SPLIT',d:6,m:[0,1,2,3,4,5],r:[['CHEST + BACK A','Bench Press:4:8,Incline Bench Press:4:8,Pullover:3:10,Pull Up:4:8,Barbell Row:4:8,Deadlift:3:6'],['SHOULDERS + ARMS A','Overhead Press:4:8,Lateral Raise:4:12,Rear Delt Fly:3:12,Bicep Curl:4:10,Skullcrusher:4:10,Hammer Curl:3:10'],['LEGS + CORE A','Squat:4:8,Leg Press:4:10,Leg Curl:4:10,Lunge:3:10,Calf Raise:5:12,Hanging Leg Raise:3:15,Cable Crunch:3:15'],['CHEST + BACK B','Incline Bench Press:4:8,Bench Press:4:8,Pec Deck:3:12,Lat Pulldown:4:10,Seated Cable Row:4:10,Pullover:3:10'],['SHOULDERS + ARMS B','Overhead Press:4:8,Lateral Raise:4:12,Face Pull:3:15,Preacher Curl:4:10,Close Grip Bench Press:4:8,Overhead Triceps Extension:3:12'],['LEGS + CORE B','Front Squat:4:8,Romanian Deadlift:4:8,Leg Extension:4:12,Hip Thrust:3:10,Calf Raise:5:15,Hanging Leg Raise:3:15,Cable Crunch:3:15']]},
{n:'UPPER LOWER',d:4,m:[0,1,3,4],r:[['UPPER A','Bench Press:4:6,Barbell Row:4:6,Overhead Press:3:8,Lat Pulldown:3:10,Bicep Curl:3:12,Triceps Pushdown:3:12'],['LOWER A','Squat:4:6,Romanian Deadlift:3:8,Leg Press:3:10,Leg Curl:3:12,Calf Raise:4:12'],['UPPER B','Overhead Press:4:6,Pull Up:4:8,Incline Dumbbell Press:3:10,Seated Cable Row:3:10,Lateral Raise:3:15,Hammer Curl:3:12,Skullcrusher:3:10'],['LOWER B','Deadlift:3:5,Front Squat:3:8,Hip Thrust:3:10,Lunge:3:10,Leg Extension:3:12,Calf Raise:4:15']]}];
function tpl(){M(`<div class="lbl">ROUTINE TEMPLATES</div>${T.map((t,i)=>`<button onclick="tp(${i})">${t.n} · ${t.d} DAY</button>`).join('')}<p class="lbl">STARTING POINTS, NOT PRESCRIPTIONS. EDIT AFTER INSTALL.</p>`)}
function tp(i){const t=T[i];M(`<div class="ex">${t.n} · ${t.d} DAY</div>${t.r.map((r,k)=>`<p style="margin:10px 0"><span class="tag">${DAYS[t.m[k]]}</span> ${r[0]}<br><span style="font-size:11px;opacity:.7">${r[1].split(',').map(x=>x.split(':')[0]).join(' / ')}</span></p>`).join('')}<button class="y" onclick="inst(${i},1)">INSTALL + SET WEEK</button><button onclick="inst(${i},0)">INSTALL ROUTINES ONLY</button><button onclick="tpl()">← BACK</button>`,tpl)}
function inst(i,sc){const t=T[i];let f=t.n;if(S.fo.includes(f))f=t.n+' '+uid().slice(0,3).toUpperCase();S.fo.push(f);
const ids=t.r.map(([n,l])=>{const id=uid();S.rt.push({id,name:t.n+' // '+n,folder:f,items:l.split(',').map(x=>{const[e,s,r]=x.split(':');return{ex:e,ss:null,sets:Array.from({length:+s},()=>({t:'N',kg:'',reps:+r,rpe:'',done:false}))}})});return id});
if(sc){for(let d=0;d<7;d++)S.sched[d]=null;ids.forEach((id,k)=>S.sched[t.m[k]]=id)}S.tab=sc?'wk':'rt';save();cm();view();toast(t.n+' INSTALLED // '+ids.length+' ROUTINES')}
function wk(c){return`<div id="top"><button class="tb" style="width:40px;padding:8px 0!important" onclick="goBack()">‹</button><input value="${esc(c.name)}" oninput="C().name=this.value;save()">${c.edit?'<span>ROUTINE</span>':`<span id="sw">${fmt((Date.now()-c.start)/1e3)}</span>`}<button class="y" onclick="${c.edit?'saveR()':'fin()'}">${c.edit?'SAVE':'FINISH'}</button></div><main>
${c.items.map(item).join('')}<button class="big y" onclick="pick()">+ ADD EXERCISE</button><button class="r" style="width:100%" onclick="${c.edit?'cancelR()':'disc()'}">${c.edit?'CANCEL':'DISCARD WORKOUT'}</button></main>`}
function item(it,i){const E=C()&&C().edit,p=prev(it.ex);let n=0;const cols=`34px 1fr 1fr 1fr${S.cfg.rpe?' 52px':''}${E?'':' 38px'}`;
const g=it.ss!=null;return`<section class="card" style="border-left:3px solid ${g?COL[it.ss%5]:'var(--line2)'}"><div class="row"><b class="ex">${esc(it.ex)}</b><button class="tb" style="width:40px" onclick="im(${i})">⋮</button></div>
${g?`<span class="tag">SUPERSET ${it.ss+1}</span>`:''}<textarea placeholder="EXERCISE NOTES…" oninput="S.notes[C().items[${i}].ex]=this.value;save()">${esc(S.notes[it.ex]||'')}</textarea>
<div class="hd" style="grid-template-columns:${cols}"><span>SET</span><span>PREV</span><span>${S.cfg.u}</span><span>REPS</span>${S.cfg.rpe?'<span>RPE</span>':''}${E?'':'<span>✓</span>'}</div>
${it.sets.map((s,j)=>{if(s.t=='N')n++;const q=p[Math.min(j,p.length-1)];const pv=q&&p.length?`${q.kg||0}×${q.reps||0}`:'—';
return`<div class="st ${s.done?'dn':''}" style="grid-template-columns:${cols}"><button class="tb ${s.t=='W'?'y':s.t=='D'?'':s.t=='F'?'r':''}" ${s.t=='D'?'style="background:#2A2F38;color:#C9D3E8;border-color:#3A4150"':''} onclick="sm(${i},${j})">${s.t=='N'?n:s.t}</button>
<button class="prv" onclick="fillp(${i},${j})">${pv}</button><input type="number" inputmode="decimal" value="${s.kg}" oninput="U(${i},${j},'kg',this.value)"><input type="number" inputmode="numeric" value="${s.reps}" oninput="U(${i},${j},'reps',this.value)">
${S.cfg.rpe?`<input type="number" step=".5" max="10" value="${s.rpe}" oninput="U(${i},${j},'rpe',this.value)">`:''}${E?'':`<button class="tb ${s.done?'k':''}" onclick="tick(${i},${j})">${s.pr?'🏆':'✓'}</button>`}</div>`}).join('')}
<button class="add" onclick="addSet(${i})">+ ADD SET</button></section>`}
const U=(i,j,k,v)=>{C().items[i].sets[j][k]=v;save()};
const ns=(t='N')=>({t,kg:'',reps:'',rpe:'',done:false});
function start(items=[],name){if(S.cur){toast('WORKOUT ALREADY ACTIVE // RESUMING');resume();return}ld(()=>{S.cur={name:name||'WORKOUT '+new Date().toLocaleDateString(),start:Date.now(),items};save();push('wk');(async()=>{try{const L=LN();L&&await L.requestPermissions()}catch(e){}live('WORKOUT RUNNING')})();tickLoop()})}
function rep(i){const w=S.ws[i];start(w.items.map(x=>({ex:x.ex,ss:x.ss,rest:x.rest,sets:x.sets.map(s=>ns(s.t))})))}
function del(i){if(confirm('DELETE LOG?')){S.ws.splice(i,1);save();view()}}
function addSet(i){C().items[i].sets.push(ns());save();view()}
function fillp(i,j){const it=C().items[i],p=prev(it.ex),q=p[Math.min(j,p.length-1)],s=it.sets[j];if(q){s.kg=q.kg;s.reps=q.reps;save();view()}}
function sm(i,j){M(`<div class="lbl">SET TYPE</div>${[['N','NORMAL SET'],['W','WARM UP SET'],['F','FAILURE SET'],['D','DROP SET']].map(([t,l])=>`<button onclick="setT(${i},${j},'${t}')">${t} — ${l}</button>`).join('')}<button class="r" onclick="rmS(${i},${j})">✕ REMOVE SET</button>`)}
function setT(i,j,t){C().items[i].sets[j].t=t;save();cm();view()}
function rmS(i,j){const it=C().items[i];it.sets.splice(j,1);save();cm();view()}
function chkPR(it,s){const k=num(s.kg),r=num(s.reps);if(s.t=='W'||k<=0||r<=0)return[];let b={w:0,e:0,v:0},has=false;
const f=x=>{if(x!==s&&x.done&&x.t!='W'&&num(x.kg)>0&&num(x.reps)>0){has=true;const a=num(x.kg),c=num(x.reps);b.w=Math.max(b.w,a);b.e=Math.max(b.e,a*(1+c/30));b.v=Math.max(b.v,a*c)}};
S.ws.forEach(w=>w.items.forEach(i=>i.ex==it.ex&&i.sets.forEach(f)));S.cur.items.forEach(i=>i.ex==it.ex&&i.sets.forEach(f));
if(!has)return[];const o=[];if(k>b.w)o.push('WEIGHT');if(k*(1+r/30)>b.e)o.push('1RM');if(k*r>b.v)o.push('VOLUME');return o}
function tick(i,j){const it=C().items[i],s=it.sets[j];if(s.done){s.done=false;s.pr=0;save();return view()}
const p=prev(it.ex),q=p[Math.min(j,p.length-1)];if(s.kg===''&&q)s.kg=q.kg;if(s.reps===''&&q)s.reps=q.reps;s.done=true;
const pr=chkPR(it,s);if(pr.length){s.pr=pr.length;toast('🏆 NEW PR // '+esc(it.ex)+'<br>'+pr.join(' + ')+' · '+s.kg+'×'+s.reps)}
const nx=it.sets[j+1];let go=!(nx&&nx.t=='D');
if(it.ss!=null){const grp=C().items.filter(x=>x.ss==it.ss);if(grp[grp.length-1]!==it)go=false}
if(go){const d=it.rest||S.cfg.rest;rest={end:Date.now()+d*1e3,tot:d}}else rest=null;
save();view();tk();live(esc(it.ex)+' · SET '+(j+1)+' DONE'+(go?' · REST '+fmt(rest.tot):''));tickLoop()}
let iv;function tickLoop(){clearInterval(iv);iv=setInterval(()=>{dock();const sw=$('#sw');if(sw&&S.cur)sw.textContent=fmt((Date.now()-S.cur.start)/1e3);
const rb=$('#rb');if(rest&&S.cur){const l=Math.ceil((rest.end-Date.now())/1e3);if(l<=0){rest=null;rb.style.display='none';toast('REST OVER // GO');live('REST OVER');return}
rb.style.display='flex';rb.innerHTML=`<span>REST</span><b>${fmt(l)}</b><span><button class="tb" style="padding:8px 10px!important" onclick="rt(-15)">−15</button> <button class="tb" style="padding:8px 10px!important" onclick="rt(15)">+15</button> <button class="tb y" style="padding:8px 10px!important" onclick="rest=null">SKIP</button></span>`}else rb.style.display='none'},500)}
const rt=d=>{if(rest)rest.end+=d*1e3};
function im(i){const it=C().items[i];M(`<div class="ex">${esc(it.ex)}</div><button onclick="wu(${i})">+ ADD WARM UP SETS</button><button onclick="pc(${i})">⛓ PLATE CALCULATOR</button>
<button onclick="ssm(${i})">${it.ss!=null?'✕ REMOVE FROM SUPERSET':'⇄ ADD TO SUPERSET'}</button><button onclick="rmRest(${i})">⏱ REST TIMER: ${it.rest||S.cfg.rest}s</button><button class="r" onclick="rmE(${i})">✕ REMOVE EXERCISE</button>`)}
function rmE(i){C().items.splice(i,1);save();cm();view()}
function rmRest(i){const v=prompt('REST SECONDS',C().items[i].rest||S.cfg.rest);if(v!==null){C().items[i].rest=num(v)||0;save()}cm()}
function ssm(i){const it=C().items[i];if(it.ss!=null){it.ss=null;save();cm();return view()}const o=C().items.map((x,k)=>[x,k]).filter(([x,k])=>k!=i);
if(!o.length){cm();return toast('ADD ANOTHER EXERCISE FIRST')}M(`<div class="lbl">PAIR WITH</div>${o.map(([x,k])=>`<button onclick="ss(${i},${k})">${esc(x.ex)}</button>`).join('')}`,()=>im(i))}
function ss(i,k){const a=C().items[i],b=C().items[k];if(b.ss==null)b.ss=Math.max(-1,...C().items.map(x=>x.ss??-1))+1;a.ss=b.ss;save();cm();view()}
function wu(i){const it=C().items[i],f=it.sets.find(s=>s.t!='W'&&num(s.kg));M(`<div class="lbl">TARGET WEIGHT (${S.cfg.u})</div><input id="wt" type="number" inputmode="decimal" value="${f?f.kg:''}"><div class="lbl">${S.cfg.wu.map(([p,r])=>p+'%×'+r).join(' → ')} · ROUND ${S.cfg.round}</div><button class="y" onclick="wuGo(${i})">INSERT WARMUP SETS</button>`,()=>im(i))}
function wuGo(i){const t=num($('#wt').value);if(!t)return;const r=S.cfg.round||2.5;const ws=S.cfg.wu.map(([p,rp])=>({...ns('W'),kg:Math.max(S.cfg.bar>t?0:S.cfg.bar,Math.round(t*p/100/r)*r),reps:rp}));C().items[i].sets.unshift(...ws);save();cm();view()}
function plates(w){const P=S.cfg.u=='kg'?[25,20,15,10,5,2.5,1.25]:[45,35,25,10,5,2.5],o=[];let r=(w-S.cfg.bar)/2;if(r<0)return null;for(const p of P)while(r>=p-1e-9){o.push(p);r-=p}return{o,left:r}}
function pc(i){const f=C().items[i].sets.find(s=>s.t!='W'&&num(s.kg));M(`<div class="lbl">WEIGHT (${S.cfg.u}) · BAR ${S.cfg.bar}</div><input id="pw" type="number" inputmode="decimal" value="${f?f.kg:''}" oninput="pcR()"><div id="pr"></div>`,()=>im(i));pcR()}
function pcR(){const w=num($('#pw').value),r=plates(w);$('#pr').innerHTML=!w?'':!r?'<p style="margin-top:12px">BELOW BAR WEIGHT</p>':`<div class="lbl">PER SIDE</div><div class="pl"><i style="background:var(--mut);height:60px;width:14px"></i>${r.o.map(p=>`<i style="height:${30+p*(S.cfg.u=='kg'?2:1)}px">${p}</i>`).join('')}</div>${r.left>.01?`<p>UNLOADABLE REMAINDER: ${r.left.toFixed(2)}/SIDE</p>`:''}`}
function pick(){const all=[...S.cx.map(x=>[x,'Custom']),...EX.map(x=>x)];M(`<input id="q" placeholder="SEARCH / CREATE" oninput="pk()"><div id="ql"></div>`);pk()}
function pk(){const q=($('#q').value||'').toLowerCase(),all=[...S.cx.map(x=>[x,'Custom']),...EX].filter(([n])=>n.toLowerCase().includes(q));
$('#ql').innerHTML=(q?`<button class="y" onclick="cx(decodeURIComponent('${encodeURIComponent($('#q').value)}'))">+ CREATE “${esc($('#q').value)}”</button>`:'')+all.map(([n,m])=>`<button onclick="addE(decodeURIComponent('${encodeURIComponent(n)}'))">${esc(n)} <span class="tag">${m}</span></button>`).join('')}
function cx(n){if(!S.cx.includes(n))S.cx.push(n);addE(n)}
function addE(n){C().items.push({ex:n,ss:null,sets:[ns()]});save();cm();view()}
function fin(){const c=C(),d=c.items.reduce((a,i)=>a+i.sets.filter(s=>s.done).length,0);M(`<div class="ex">FINISH WORKOUT?</div><p style="margin:10px 0">${d} SETS COMPLETED. UNCHECKED SETS WILL BE DROPPED.</p><button class="y" onclick="saveW()">SAVE WORKOUT</button><button onclick="cm()">KEEP GOING</button>`)}
function saveW(){const c=S.cur;c.items.forEach(i=>i.sets=i.sets.filter(s=>s.done));c.items=c.items.filter(i=>i.sets.length);
if(!c.items.length){cm();return toast('NOTHING LOGGED')}c.end=Date.now();c.sets=0;c.vol=0;c.prs=0;c.items.forEach(i=>i.sets.forEach(s=>{c.sets++;if(s.t!='W')c.vol+=num(s.kg)*num(s.reps);c.prs+=s.pr?1:0}));
S.ws.push(c);S.cur=null;rest=null;save();unlive();cm();unwk();view();tk();scrollTo(0,0);toast('WORKOUT SAVED // '+c.sets+' SETS')}
function disc(){if(confirm('DISCARD THIS WORKOUT?')){S.cur=null;rest=null;unwk();save();unlive();view();scrollTo(0,0)}}
function cfg(){const c=S.cfg;M(`<div class="ex">SETTINGS</div><div class="lbl">BUILD ${VER} · BACK MODE ${HM?'HISTORY':'PLUGIN'} · APP ${AP?'Y':'N'} · DEPTH ${HD}/${want()} · POPS ${POPS} · CAP ${capInfo()}</div><div class="lbl">UNIT</div><button onclick="sc('u',S.cfg.u=='kg'?'lb':'kg')">${c.u} (TAP TO SWITCH)</button><div class="lbl">DEFAULT REST (S)</div><input type="number" value="${c.rest}" onchange="sc('rest',num(this.value),1)">
<div class="lbl">BAR WEIGHT</div><input type="number" value="${c.bar}" onchange="sc('bar',num(this.value),1)"><div class="lbl">WARM-UP ROUNDING</div><input type="number" step=".25" value="${c.round}" onchange="sc('round',num(this.value),1)">
<div class="lbl">WARM-UP FORMULA % × REPS, COMMA-SEPARATED</div><input value="${c.wu.map(x=>x.join('x')).join(',')}" onchange="S.cfg.wu=this.value.split(',').map(x=>x.split('x').map(num)).filter(x=>x[0]&&x[1]);save()">
<button onclick="sc('rpe',!S.cfg.rpe)">RPE COLUMN: ${c.rpe?'ON':'OFF'}</button><button onclick="exp()">⇩ EXPORT BACKUP (SHARE)</button><button onclick="imM=1;$('#imp').click()">⇧ IMPORT · MERGE INTO CURRENT</button><button class="r" onclick="imM=0;$('#imp').click()">⇧ IMPORT · REPLACE EVERYTHING</button><input id="imp" type="file" accept=".json,application/json" hidden onchange="imp(this)">`)}
function sc(k,v,q){S.cfg[k]=v;save();if(!q){cm();cfg()}view()}
let imM=1;
async function exp(){const j=JSON.stringify(S),n='rawset-backup-'+new Date().toISOString().slice(0,10)+'.json',P=window.Capacitor&&window.Capacitor.Plugins;
try{if(P&&P.Filesystem&&P.Share){await P.Filesystem.writeFile({path:n,data:j,directory:'CACHE',encoding:'utf8'});const u=await P.Filesystem.getUri({path:n,directory:'CACHE'});await P.Share.share({title:n,url:u.uri,dialogTitle:'SAVE RAWSET BACKUP'});return}}catch(e){toast('EXPORT FAILED // '+esc(e.message||e))}
const a=document.createElement('a');a.href='data:application/json,'+encodeURIComponent(j);a.download=n;a.click()}
function imp(el){const f=el.files[0];el.value='';if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!Array.isArray(d.ws))throw 0;
if(!imM&&!confirm('REPLACE ALL CURRENT DATA WITH BACKUP?'))return;
if(imM){const k=new Set(S.ws.map(w=>w.start+'_'+w.end));d.ws.forEach(w=>{if(!k.has(w.start+'_'+w.end))S.ws.push(w)});S.ws.sort((a,b)=>a.end-b.end);
const ri=new Set(S.rt.map(x=>x.id));(d.rt||[]).forEach(x=>{if(!ri.has(x.id))S.rt.push(x)});(d.fo||[]).forEach(x=>{if(!S.fo.includes(x))S.fo.push(x)});(d.cx||[]).forEach(x=>{if(!S.cx.includes(x))S.cx.push(x)});
S.notes=Object.assign({},d.notes||{},S.notes);const bi=new Set(S.bm.map(x=>x.d));(d.bm||[]).forEach(x=>{if(!bi.has(x.d))S.bm.push(x)});S.bm.sort((a,b)=>a.d-b.d)}
else{const c=S.cur;Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,JSON.parse(D0),d);S.cur=null}
save();cm();view();tk();toast('IMPORT OK // '+S.ws.length+' LOGS · '+S.rt.length+' ROUTINES')}catch(e){toast('INVALID BACKUP FILE')}};r.readAsText(f)}
const code=n=>{let s='',a='ABCDEFGHJKLMNPQRSTUVWXYZ';for(let i=0;i<4;i++){n=(n*9301+49297)%233280;s+=a[n%24]+a[(n>>3)%24]+a[(n>>5)%24]+'.'}return s+(n%900+100)};
function ld(f){const l=$('#ld');l.style.display='flex';setTimeout(()=>{l.style.display='none';f()},650)}
function tk(){const w=S.ws,n=w.reduce((a,x)=>a+x.sets,0);$('#tks').textContent=`Workouts ${w.length} • Sets ${n} • Unit ${S.cfg.u} • Rest ${S.cfg.rest}s • ${S.cur?'Session live · '+S.cur.items.length+' exercises':'Standby'} • `.repeat(4)}
function gen(){const c=$('#gen');if(!c)return;const x=c.getContext('2d'),W=c.width=c.clientWidth,H=c.height=c.clientHeight,t=Date.now()/1e3,L=S.ws.length,cx=W*.38,cy=H*.46,R=Math.min(W,H)*.4,sp=Math.min(14,6+L);x.fillStyle='#D5DFDF';
for(let k=0;k<sp;k++){const a=k/sp*6.283+t*.15;for(let r=4;r<R;r+=5){const w=Math.sin(r*.05-t*1.2+k)*.22*(r/R),b=a+w;x.globalAlpha=.35+.65*(1-r/R);x.fillRect(cx+Math.cos(b)*r,cy+Math.sin(b)*r,2,2);if(r%15<5){x.fillRect(cx+Math.cos(a+w+.1)*r,cy+Math.sin(a+w+.1)*r,1.5,1.5)}}}
x.globalAlpha=.55;for(let i=0;i<W/9;i++)for(let j=Math.floor(H*.8/9);j<H/9;j++){const v=Math.sin(i*.6+t)*Math.cos(j*.9-t*.7)+Math.sin(i*j*.05+L);if(v>.5)x.fillRect(i*9,j*9,v>1.2?5:2,v>1.2?5:2)}x.globalAlpha=1}
setInterval(gen,100);tk();view();if(S.cur)tickLoop();

/* Sentence-case display layer: the UI strings are written in capitals; this only changes how text nodes are shown. */
(function(){const KEEP=/\b(rpe|prs?|1rm|am|pm)\b/g;
const skip=n=>{for(let e=n.parentElement;e;e=e.parentElement){const t=e.tagName;if(t=='INPUT'||t=='TEXTAREA'||t=='PRE'||t=='SCRIPT'||t=='STYLE'||t=='CANVAS'||t=='HEADER'||e.id=='tk')return true}return false};
function fix(n){const s=n.nodeValue;if(!s||s.length<3||!/[A-Z]{2}/.test(s)||skip(n))return;
let t=s.replace(/^\/\/\s*/,'').replace(/[A-Z]{2,}[A-Z0-9]*/g,w=>w.toLowerCase()).replace(KEEP,m=>m=='prs'?'PRs':m.toUpperCase());
t=t.replace(/^([^a-z0-9]*)([a-z])/,(m,x,c)=>x+c.toUpperCase()).replace(/([·•|\[:\/]\s*|[.!?]\s+)([a-z])/g,(m,x,c)=>x+c.toUpperCase());
if(t!==s)n.nodeValue=t}
const walk=r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())fix(n)};
const cfg={childList:true,subtree:true,characterData:true};
const mo=new MutationObserver(ms=>{mo.disconnect();ms.forEach(m=>{if(m.type=='characterData')fix(m.target);else m.addedNodes.forEach(a=>a.nodeType==3?fix(a):a.nodeType==1&&walk(a))});mo.observe(document.body,cfg)});
walk(document.body);mo.observe(document.body,cfg)})();
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const EX=`Bench Press|Chest;Incline Dumbbell Press|Chest;Chest Fly|Chest;Push Up|Chest;Cable Crossover|Chest;Overhead Press|Shoulders;Lateral Raise|Shoulders;Rear Delt Fly|Shoulders;Face Pull|Shoulders;Pull Up|Back;Lat Pulldown|Back;Barbell Row|Back;Seated Cable Row|Back;Deadlift|Back;Romanian Deadlift|Hamstrings;Squat|Quads;Front Squat|Quads;Leg Press|Quads;Leg Extension|Quads;Leg Curl|Hamstrings;Lunge|Quads;Hip Thrust|Glutes;Calf Raise|Calves;Bicep Curl|Biceps;Hammer Curl|Biceps;Preacher Curl|Biceps;Triceps Pushdown|Triceps;Skullcrusher|Triceps;Dip|Triceps;Close Grip Bench Press|Triceps;Plank|Core;Cable Crunch|Core;Hanging Leg Raise|Core;Shrug|Traps;Incline Bench Press|Chest;Pec Deck|Chest;Pullover|Chest;Overhead Triceps Extension|Triceps;Farmer Carry|Forearms`.split(';').map(x=>x.split('|'));
const D={bm:[],sx:null,sm:'e',bk:'weight',rt:[],fo:[],sched:{},tab:'st',ed:null,ws:[],cx:[],notes:{},cur:null,cfg:{u:'kg',rest:90,bar:20,rpe:true,round:2.5,wu:[[40,10],[60,5],[80,3]]}};
const D0=JSON.stringify(D);let S;try{S=Object.assign(D,JSON.parse(localStorage.getItem('rawset')||'{}'))}catch(e){S=D}
const save=()=>{try{localStorage.setItem('rawset',JSON.stringify(S))}catch(e){}};

const NAV=[],SY=[];const tp_=()=>NAV[NAV.length-1],C=()=>tp_()&&tp_().k=='ed'?S.ed:S.cur;
function push(k){SY.push(scrollY);NAV.push({k});view();scrollTo(0,0)}
function pop(){NAV.pop();const y=SY.pop()||0;view();scrollTo(0,y)}
function unwk(){const i=NAV.findIndex(x=>x.k=='wk');if(i>=0){NAV.splice(i,1);SY.splice(i,1)}}
function resume(){if(S.cur&&!NAV.some(x=>x.k=='wk'))push('wk')}
const edSig=()=>JSON.stringify([S.ed.name,S.ed.items]),dirtyEd=()=>S.ed&&edSig()!==S.ed.base;
let lastBack=0,HD=(history.state&&history.state.d)||0,ignorePop=0,POPS=0,noRepush=0,st_=0;const VER='0.2.1';
const AP=(()=>{try{return window.Capacitor&&Capacitor.registerPlugin?Capacitor.registerPlugin('App'):null}catch(e){return null}})();
const want=()=>1+(S.tab!='st'?1:0)+NAV.length+(MODAL?1:0);
function sync(){st_=0;if(noRepush){if(want()>1)noRepush=0;else return}const w=want();
if(HD<w){while(HD<w)history.pushState({d:++HD},'')}else if(HD>w){const n=HD-w;ignorePop++;HD=w;history.go(-n)}}
function schedSync(){if(!st_)st_=setTimeout(sync,0)}
addEventListener('popstate',e=>{if(ignorePop>0){ignorePop--;return}POPS++;HD=e.state&&e.state.d!=null?e.state.d:0;logicBack();schedSync()});
function logicBack(){if(MODAL){const u=MODAL.up;u?u():cm();return}
const t=tp_();if(t){if(t.k=='ed'){if(dirtyEd())return edAsk();S.ed=null;save()}pop();return}
if(S.tab!='st'){S.tab='st';save();view();scrollTo(0,0);return}
const n=Date.now();if(n-lastBack<2000)doExit();else{lastBack=n;toast('PRESS BACK AGAIN TO EXIT',1800,1)}}
function doExit(){noRepush=1;try{AP&&AP.exitApp&&AP.exitApp()}catch(e){}setTimeout(()=>toast('PRESS BACK ONCE MORE TO EXIT',2500,1),500)}
function goBack(){const s=POPS;history.back();setTimeout(()=>{if(POPS===s){logicBack();schedSync()}},150)}
function edAsk(){M(`<div class="ex">UNSAVED ROUTINE</div><p style="margin:10px 0">SAVE CHANGES BEFORE LEAVING?</p><button class="y" onclick="cm();saveR()">SAVE</button><button class="r" onclick="cm();S.ed=null;save();pop()">DISCARD</button><button onclick="cm()">KEEP EDITING</button>`)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function dock(){const a=$('#ai'),c=S.cur;if(!c||(tp_()&&tp_().k=='wk')){a.style.display='none';return}
const d=c.items.reduce((x,i)=>x+i.sets.filter(s=>s.done).length,0),n=c.items.reduce((x,i)=>x+i.sets.length,0);
a.style.display='flex';a.innerHTML=`<span>● ${esc(c.name)}</span><span>${fmt((Date.now()-c.start)/1e3)} · ${d}/${n}</span><span>▸</span>`}
if(S.cur&&S.cur.edit){S.ed=S.cur;S.cur=null}S.tab='st';
const num=v=>parseFloat(v)||0,fmt=s=>{s=Math.max(0,Math.floor(s));const h=s/3600|0,m=s%3600/60|0;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const COL=['#2B4BFF','#FF3B1F','#00C46A','#B44CFF','#FF8A00'];let rest=null,tpop=null;
function toast(h,ms=2600,q){const t=$('#t');t.innerHTML=h;t.style.display='block';clearTimeout(tpop);tpop=setTimeout(()=>t.style.display='none',ms);!q&&navigator.vibrate&&navigator.vibrate([80,40,80])}
let MODAL=null;function M(h,up){MODAL={up};schedSync();const b=$('#mb');if(b)b.style.visibility=up?'visible':'hidden';$('#mc').innerHTML=h;$('#m').style.display='flex'}function cm(){MODAL=null;schedSync();$('#m').style.display='none'}
const LN=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications;
async function live(body){try{const L=LN();if(!L)return;await L.schedule({notifications:[{id:1,title:'RAWSET // LIVE',body,ongoing:true,autoCancel:false}]})}catch(e){}}
async function unlive(){try{const L=LN();L&&await L.cancel({notifications:[{id:1}]})}catch(e){}}
function prev(ex){for(let i=S.ws.length-1;i>=0;i--){const it=S.ws[i].items.find(x=>x.ex==ex);if(it)return it.sets.filter(s=>s.t!='W'&&s.done)}return[]}
function view(){while(tp_()&&((tp_().k=='ed'&&!S.ed)||(tp_().k=='wk'&&!S.cur))){NAV.pop();SY.pop()}const t=tp_();$('#app').innerHTML=t?wk(t.k=='ed'?S.ed:S.cur):home();if(!t)gen();dock();schedSync()}
function home(){const w=S.ws,wkl=w.filter(x=>Date.now()-x.end<6048e5),sets=wkl.reduce((a,x)=>a+x.sets,0),T=S.tab,n2=String(w.length%100).padStart(2,'0');
return`<header><canvas id="gen"></canvas><small>RSET // ORBITAL-07<br>LOG.BUFFER ${w.length}<br>WK.SETS ${sets}<br>${code(w.length*7+sets)}</small><h1>/${n2[0]}<br>${n2[1]}</h1></header><main>
<div class="row" style="margin-bottom:12px">${[['st','STATS'],['log','HISTORY'],['rt','ROUTINES'],['wk','WEEK']].map(([k,l])=>`<button style="flex:1;padding:10px 2px;font-size:12px" class="${T==k?'k':''}" onclick="S.tab='${k}';save();view()">${l}</button>`).join('')}</div>${T=='rt'?rtTab():T=='wk'?wkTab():T=='log'?logTab():statsTab()}</main>`}
function logTab(){const w=S.ws,t=(new Date().getDay()+6)%7,r=S.rt.find(x=>x.id==S.sched[t]);
return`<div class="lbl">// LOG HISTORY</div>${w.length?'':'<p style="margin:14px 0">NO DATA. FIRST WORKOUT = FIRST FRAGMENT.</p>'}
${w.slice().reverse().map((x,i)=>`<div class="card" style="margin-top:12px"><div class="row"><b class="ex">${esc(x.name)}</b><span class="tag">${new Date(x.end).toLocaleDateString()}</span></div>
<p style="margin:6px 0">${fmt((x.end-x.start)/1e3)} · ${x.sets} SETS · ${Math.round(x.vol)} ${S.cfg.u} VOL${x.prs?' · 🏆'+x.prs:''}</p>
<p style="font-size:11px;opacity:.7">${x.items.map(i=>esc(i.ex)).join(' / ')}</p>
<div class="row" style="margin-top:8px"><button onclick="rep(${w.length-1-i})">REPEAT</button><button onclick="del(${w.length-1-i})">✕</button></div></div>`).join('')}
<button style="margin-top:10px" onclick="cfg()">⚙ SETTINGS</button>`}
const DAYS=['MON','TUE','WED','THU','FRI','SAT','SUN'],uid=()=>Math.random().toString(36).slice(2,8),dof=id=>DAYS.filter((d,i)=>S.sched[i]==id).join(',');
const sm0='style="padding:4px 10px!important"';
function rtTab(){const fo=['',...S.fo];
return`${S.ed?`<button class="y" style="width:100%;margin-bottom:10px" onclick="push('ed')">▸ RESUME EDITING: ${esc(S.ed.name)}</button>`:''}<div class="row"><button class="y" style="flex:1" onclick="ed('new')">+ ROUTINE</button><button style="flex:1" onclick="tpl()">TEMPLATES</button><button onclick="nf()">+ FOLDER</button></div>${!S.rt.length&&!S.fo.length?'<p style="margin:14px 0">NO ROUTINES. BUILD ONE OR INSTALL A TEMPLATE.</p>':''}
${fo.map(f=>{const rs=S.rt.filter(r=>(r.folder||'')==f);if(!f&&!rs.length)return'';
return`<div class="lbl row"><span>// ${f?'▣ '+esc(f):'UNFILED'}</span>${f?`<button class="tb" ${sm0} onclick="fm(${S.fo.indexOf(f)})">⋮</button>`:''}</div>${rs.map(r=>`<div class="card" style="margin-top:8px"><div class="row"><b class="ex">${esc(r.name)}</b>${dof(r.id)?`<span class="tag">${dof(r.id)}</span>`:''}</div><p style="font-size:11px;opacity:.7;margin:6px 0">${r.items.length} EX · ${r.items.map(i=>esc(i.ex)).join(' / ')}</p><div class="row"><button class="y" style="flex:1" onclick="startR('${r.id}')">START</button><button onclick="rm('${r.id}')">⋮</button></div></div>`).join('')||'<p style="margin:8px 0;opacity:.6">EMPTY</p>'}`}).join('')}`}
function wkTab(){const t=(new Date().getDay()+6)%7;
return DAYS.map((d,i)=>{const r=S.rt.find(x=>x.id==S.sched[i]);return`<div class="card" style="margin-bottom:10px;${i==t?'border-width:3px':''}"><div class="row"><b class="ex">${d}${i==t?' ◂ TODAY':''}</b><button class="tb" ${sm0} onclick="asg(${i})">${r?'CHANGE':'ASSIGN'}</button></div><p style="margin-top:6px">${r?esc(r.name)+' · '+r.items.length+' EX':'REST DAY'}</p>${r?`<button class="y" style="margin-top:8px" onclick="startR('${r.id}')">START</button>`:''}</div>`}).join('')}
function asg(i){M(`<div class="lbl">${DAYS[i]} // ASSIGN ROUTINE</div><button onclick="setD(${i},'')">REST DAY</button>${S.rt.map(r=>`<button onclick="setD(${i},'${r.id}')">${esc(r.name)}${S.sched[i]==r.id?' ✓':''}</button>`).join('')||'<p style="margin:10px 0">NO ROUTINES YET.</p>'}`)}
function setD(i,id){S.sched[i]=id||null;save();cm();view()}
function startR(id){const r=S.rt.find(x=>x.id==id);if(!r)return;if(!S.cur){r.used=Date.now();save()}start(r.items.map(x=>({ex:x.ex,ss:x.ss,rest:x.rest,sets:x.sets.map(s=>({...ns(s.t),kg:s.kg,reps:s.reps}))})),r.name)}
function ed(id){const r=id=='new'?{name:'NEW ROUTINE',items:[]}:S.rt.find(x=>x.id==id);S.ed={edit:id,name:r.name,folder:r.folder||'',start:Date.now(),items:JSON.parse(JSON.stringify(r.items))};S.ed.base=edSig();save();cm();push('ed')}
function saveR(){const c=S.ed;if(!c.items.length)return toast('ADD AN EXERCISE FIRST');const id=c.edit=='new'?uid():c.edit;
const r={id,name:c.name||'ROUTINE',folder:c.folder||'',items:c.items.map(i=>({ex:i.ex,ss:i.ss,rest:i.rest,sets:i.sets.map(s=>({t:s.t,kg:s.kg,reps:s.reps,rpe:'',done:false}))}))};
const k=S.rt.findIndex(x=>x.id==id);k<0?S.rt.push(r):S.rt[k]=r;S.ed=null;S.tab='rt';save();pop();toast('ROUTINE SAVED // '+esc(r.name))}
function cancelR(){S.ed=null;save();pop()}
function rm(id){const r=S.rt.find(x=>x.id==id);M(`<div class="ex">${esc(r.name)}</div><button onclick="ed('${id}')">✎ EDIT ROUTINE</button><button onclick="dys('${id}')">▦ SET WEEKDAYS</button><button onclick="mv('${id}')">▣ MOVE TO FOLDER</button><button onclick="dup('${id}')">⧉ DUPLICATE</button><button class="r" onclick="dl('${id}')">✕ DELETE</button>`)}
function dys(id){M(`<div class="lbl">TAP DAYS FOR THIS ROUTINE (ONE ROUTINE PER DAY)</div>${DAYS.map((d,i)=>`<button onclick="tgD('${id}',${i})">${d}${S.sched[i]==id?' ✓':''}</button>`).join('')}<button class="y" onclick="cm();view()">DONE</button>`,()=>rm(id))}
function tgD(id,i){S.sched[i]=S.sched[i]==id?null:id;save();dys(id)}
function mv(id){M(`<div class="lbl">MOVE TO</div><button onclick="mvT('${id}',-1)">UNFILED</button>${S.fo.map((f,k)=>`<button onclick="mvT('${id}',${k})">▣ ${esc(f)}</button>`).join('')}`,()=>rm(id))}
function mvT(id,k){S.rt.find(x=>x.id==id).folder=k<0?'':S.fo[k];save();cm();view()}
function dup(id){const r=JSON.parse(JSON.stringify(S.rt.find(x=>x.id==id)));r.id=uid();r.name+=' COPY';S.rt.push(r);save();cm();view()}
function dl(id){if(!confirm('DELETE ROUTINE?'))return;S.rt=S.rt.filter(x=>x.id!=id);for(const k in S.sched)if(S.sched[k]==id)S.sched[k]=null;save();cm();view()}
function nf(){const n=(prompt('FOLDER NAME')||'').trim().toUpperCase();if(n&&!S.fo.includes(n)){S.fo.push(n);save();view()}}
function fm(k){M(`<div class="ex">▣ ${esc(S.fo[k])}</div><button onclick="fr(${k})">✎ RENAME</button><button class="r" onclick="fd(${k})">✕ DELETE FOLDER (ROUTINES STAY UNFILED)</button>`)}
function fr(k){const n=(prompt('NEW NAME',S.fo[k])||'').trim().toUpperCase();if(n&&!S.fo.includes(n)){S.rt.forEach(r=>{if(r.folder==S.fo[k])r.folder=n});S.fo[k]=n;save()}cm();view()}
function fd(k){if(!confirm('DELETE FOLDER?'))return;S.rt.forEach(r=>{if(r.folder==S.fo[k])r.folder=''});S.fo.splice(k,1);save();cm();view()}

const MU={};EX.forEach(([n,m])=>MU[n]=m);const e1=(k,r)=>r==1?k:k*(1+r/30),BM=['weight','body fat %','waist','chest','arm','thigh'];
const monOf=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7)).getTime();
function exH(ex){return S.ws.map(w=>{const it=w.items.find(i=>i.ex==ex);if(!it)return null;const s=it.sets.filter(x=>x.t!='W'&&num(x.kg)>0&&num(x.reps)>0);if(!s.length)return null;
return{w:Math.max(...s.map(x=>num(x.kg))),e:Math.max(...s.map(x=>e1(num(x.kg),num(x.reps)))),v:s.reduce((a,x)=>a+num(x.kg)*num(x.reps),0)}}).filter(Boolean)}
function dchart(v){v=v.slice(-24);if(!v.length)return'<p style="margin:10px 0;opacity:.6">NO DATA YET</p>';const mx=Math.max(...v)||1,R=10,c=10,W=Math.max(v.length,12)*c+2,H=R*c+2;let o='';
v.forEach((y,i)=>{const n=Math.max(1,Math.round(y/mx*R));for(let r=0;r<n;r++)o+=`<rect x="${i*c+1}" y="${H-(r+1)*c}" width="8" height="8" fill="${r==n-1&&y==mx?'#FF2D6B':'#1F0F0E'}"${r<n-1?' opacity=".5"':''}/>`});
return`<svg viewBox="0 0 ${W} ${H}" style="width:${Math.max(W*2.4,120)}px;max-width:100%;margin:10px 0">${o}</svg>`}
const fv=v=>v>=1e4?(v/1e3).toFixed(1)+'K':Math.round(v);
function streakW(){const w=new Set(S.ws.map(x=>monOf(new Date(x.end))));let m=monOf(new Date());if(!w.has(m))m=new Date(m).setDate(new Date(m).getDate()-7);let n=0;while(w.has(m)){n++;m=new Date(m).setDate(new Date(m).getDate()-7)}return n}
function statsTab(){const w=S.ws,t0=new Date(),t=(t0.getDay()+6)%7,r=S.rt.find(x=>x.id==S.sched[t]),rec=S.rt.filter(x=>x.used).sort((a,b)=>b.used-a.used).slice(0,3),tv=w.reduce((a,x)=>a+(x.vol||0),0),pr=w.reduce((a,x)=>a+(x.prs||0),0);
const ds=new Set(w.map(x=>new Date(x.end).toDateString())),b=new Date(monOf(t0)),wk0=b.getTime();let wd='';
for(let i=0;i<7;i++){const d=new Date(b.getFullYear(),b.getMonth(),b.getDate()+i);wd+=`<div style="text-align:center;${i==t?'font-weight:900':''}"><div class="lbl" style="margin:0">${DAYS[i][0]}</div><div style="font-size:20px">${ds.has(d.toDateString())?'■':i==t?'◇':'·'}</div></div>`}
const prl=[];for(let i=w.length-1;i>=0&&prl.length<4;i--)w[i].items.forEach(it=>it.sets.forEach(s=>{if(s.pr&&prl.length<4)prl.push([it.ex,s.kg,s.reps])}));
return`${S.cur?`<button class="big y" onclick="resume()">▸ RESUME ACTIVE WORKOUT</button>`:`<button class="big y" onclick="start()">+ START EMPTY WORKOUT</button>`}
${r?`<div class="card"><span class="tag">TODAY // ${DAYS[t]}</span><div class="row" style="margin-top:8px"><b class="ex">${esc(r.name)}</b><button onclick="startR('${r.id}')">START</button></div></div>`:''}
${rec.length?`<div class="lbl">// RECENT ROUTINES</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px">${rec.map(x=>`<button onclick="startR('${x.id}')">${esc(x.name.replace(/^.*\/\/ /,''))}</button>`).join('')}</div>`:''}
<div class="lbl">// TOTALS</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 14px">${[['WORKOUTS',w.length],['VOLUME',fv(tv)+' '+S.cfg.u],['STREAK',streakW()+' WK'],['PRS',pr]].map(([l,v])=>`<div class="card" style="margin:0"><div class="lbl" style="margin:0">${l}</div><b style="font-size:24px;font-weight:400">${v}</b></div>`).join('')}</div>
<div class="lbl">// THIS WEEK · ${w.filter(x=>x.end>=wk0).length} WORKOUTS</div><div class="card" style="margin-top:6px;display:grid;grid-template-columns:repeat(7,1fr)">${wd}</div>
${prl.length?`<div class="lbl">// RECENT PRS</div><div class="card" style="margin-top:6px">${prl.map(p=>`<div class="row" style="margin:3px 0"><span>🏆 ${esc(p[0])}</span><span>${p[1]}×${p[2]}</span></div>`).join('')}</div>`:''}
${w.length?`<div class="lbl">// RECENT HISTORY</div>${w.slice(-3).reverse().map(x=>`<div class="card" style="margin:6px 0"><div class="row"><b>${esc(x.name)}</b><span class="tag">${new Date(x.end).toLocaleDateString()}</span></div><p style="font-size:11px;margin-top:4px">${fmt((x.end-x.start)/1e3)} · ${x.sets} SETS · ${Math.round(x.vol)} ${S.cfg.u}</p></div>`).join('')}<button style="width:100%;margin-bottom:14px" onclick="S.tab='log';save();view()">ALL HISTORY ▸</button>`:''}
${statsMore()}`}
function statsMore(){const now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),dow=(t0.getDay()+6)%7,days=new Set(S.ws.map(w=>new Date(w.end).toDateString())),wks=new Set(S.ws.map(w=>monOf(new Date(w.end))));
let g='';for(let r=0;r<7;r++){g+=DAYS[r][0]+' ';for(let c=0;c<12;c++){const d=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-dow-77+c*7+r);g+=d>t0?'  ':days.has(d.toDateString())?'■ ':'· '}g+='\n'}
let m=monOf(now);if(!wks.has(m))m=new Date(m).setDate(new Date(m).getDate()-7);let st=0;while(wks.has(m)){st++;m=new Date(m).setDate(new Date(m).getDate()-7)}
const cnt={};S.ws.filter(w=>Date.now()-w.end<6048e5).forEach(w=>w.items.forEach(i=>{const k=(MU[i.ex]||'Other').toUpperCase();cnt[k]=(cnt[k]||0)+i.sets.filter(s=>s.t!='W').length}));
const mus=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
const exs=[...new Set(S.ws.flatMap(w=>w.items.map(i=>i.ex)))],sx=exs.includes(S.sx)?S.sx:exs[exs.length-1],H=sx?exH(sx):[],mk=S.sm,ML={e:'EST 1RM',w:'MAX WEIGHT',v:'VOLUME'};
const b=S.bm.filter(x=>x[S.bk]!=null),bv=b.map(x=>x[S.bk]);
return`<div class="lbl">// CONSISTENCY</div><div class="card" style="margin-top:6px"><div class="row"><b class="ex">${st} WK STREAK</b><span class="tag">${S.ws.length} LOGS</span></div><pre style="font:inherit;line-height:1.35;margin-top:8px;letter-spacing:.15em">${g}</pre></div>
<div class="lbl">// SETS PER MUSCLE · 7D</div><div class="card" style="margin-top:6px">${mus.length?mus.map(([k,n])=>`<div class="row" style="margin:3px 0"><span style="width:92px">${k}</span><span style="flex:1;overflow:hidden;white-space:nowrap">${'■'.repeat(Math.min(n,26))}</span><b>${n}</b></div>`).join(''):'<p style="opacity:.6">NO SETS THIS WEEK</p>'}</div>
<div class="lbl">// EXERCISE PERFORMANCE</div><div class="card" style="margin-top:6px">${sx?`<button style="width:100%;text-align:left" onclick="sxm()">${esc(sx)} ▾</button><div class="row" style="margin-top:8px">${['e','w','v'].map(k=>`<button class="tb ${mk==k?'k':''}" style="flex:1;font-size:11px" onclick="S.sm='${k}';save();view()">${ML[k]}</button>`).join('')}</div>${dchart(H.map(x=>x[mk]))}
<p style="font-size:11px">BEST ${ML[mk]}: <b>${H.length?Math.round(Math.max(...H.map(x=>x[mk]))*10)/10:0} ${mk=='v'?'':S.cfg.u}</b> · ${H.length} SESSIONS · MAX ${H.length?Math.max(...H.map(x=>x.w)):0} ${S.cfg.u} · 1RM ${H.length?Math.round(Math.max(...H.map(x=>x.e))):0}</p>`:'<p style="opacity:.6">LOG A WORKOUT TO SEE CHARTS</p>'}</div>
<div class="lbl">// BODY MEASUREMENTS</div><div class="card" style="margin-top:6px"><button class="y" style="width:100%" onclick="bmm()">+ LOG MEASUREMENTS</button><div class="row" style="margin-top:8px"><button class="tb" style="flex:1" onclick="bnx()">${S.bk.toUpperCase()} ▸</button><span>${bv.length?bv[bv.length-1]+(bv.length>1?' ('+(bv[bv.length-1]-bv[0]>=0?'+':'')+Math.round((bv[bv.length-1]-bv[0])*10)/10+')':''):'—'}</span></div>${dchart(bv)}
${S.bm.slice(-4).reverse().map((x,i)=>`<div class="row" style="font-size:11px;margin:4px 0"><span>${new Date(x.d).toLocaleDateString()} · ${BM.filter(k=>x[k]!=null).map(k=>k.toUpperCase().slice(0,4)+' '+x[k]).join(' ')}</span><button class="tb" style="padding:2px 8px!important" onclick="bdl(${S.bm.length-1-i})">✕</button></div>`).join('')}</div>`}
function sxm(){const exs=[...new Set(S.ws.flatMap(w=>w.items.map(i=>i.ex)))];M(`<div class="lbl">SELECT EXERCISE</div>${exs.map(e=>`<button onclick="S.sx=decodeURIComponent('${encodeURIComponent(e)}');save();cm();view()">${esc(e)}</button>`).join('')}`)}
function bmm(){M(`<div class="lbl">LOG TODAY · LEAVE BLANK TO SKIP · WEIGHT IN ${S.cfg.u}</div>${BM.map((k,i)=>`<div class="lbl">${k}</div><input id="bm${i}" type="number" inputmode="decimal">`).join('')}<button class="y" onclick="bms()">SAVE</button>`)}
function bms(){const e={d:Date.now()};BM.forEach((k,i)=>{const v=$('#bm'+i).value;if(v!=='')e[k]=num(v)});if(Object.keys(e).length>1){S.bm.push(e);const f=BM.find(k=>e[k]!=null);if(!S.bm.some(x=>x!==e&&x[S.bk]!=null)&&e[S.bk]==null)S.bk=f}save();cm();view()}
function bnx(){const i=BM.indexOf(S.bk);S.bk=BM[(i+1)%BM.length];save();view()}
function bdl(i){S.bm.splice(i,1);save();view()}
const T=[
{n:'BRO SPLIT',d:6,m:[0,1,2,3,4,5],r:[['CHEST','Bench Press:4:8,Incline Dumbbell Press:3:10,Pec Deck:3:12,Cable Crossover:3:12,Dip:3:10'],['BACK','Deadlift:3:5,Pull Up:4:8,Barbell Row:4:8,Seated Cable Row:3:10,Lat Pulldown:3:12'],['SHOULDERS','Overhead Press:4:8,Lateral Raise:4:12,Rear Delt Fly:3:12,Shrug:4:12,Face Pull:3:15'],['ARMS','Bicep Curl:4:10,Skullcrusher:4:10,Hammer Curl:3:10,Triceps Pushdown:3:12,Preacher Curl:3:12,Overhead Triceps Extension:3:12'],['LEGS','Squat:4:8,Leg Press:4:10,Romanian Deadlift:3:10,Leg Extension:3:12,Leg Curl:3:12,Calf Raise:5:12'],['CORE + WEAK POINTS','Hanging Leg Raise:4:12,Cable Crunch:4:15,Lateral Raise:3:15,Calf Raise:3:15']]},
{n:'PUSH PULL LEGS',d:6,m:[0,1,2,3,4,5],r:[['PUSH A','Bench Press:4:6,Overhead Press:3:8,Incline Dumbbell Press:3:10,Lateral Raise:3:15,Triceps Pushdown:3:12'],['PULL A','Deadlift:3:5,Pull Up:4:8,Barbell Row:3:8,Face Pull:3:15,Bicep Curl:3:12'],['LEGS A','Squat:4:6,Romanian Deadlift:3:8,Leg Press:3:12,Leg Curl:3:12,Calf Raise:4:12'],['PUSH B','Overhead Press:4:6,Incline Bench Press:3:8,Dip:3:10,Lateral Raise:4:15,Skullcrusher:3:10'],['PULL B','Barbell Row:4:6,Lat Pulldown:3:10,Seated Cable Row:3:10,Rear Delt Fly:3:15,Hammer Curl:3:12'],['LEGS B','Front Squat:4:6,Hip Thrust:3:10,Lunge:3:10,Leg Extension:3:12,Calf Raise:4:15']]},
{n:'ARNOLD SPLIT',d:6,m:[0,1,2,3,4,5],r:[['CHEST + BACK A','Bench Press:4:8,Incline Bench Press:4:8,Pullover:3:10,Pull Up:4:8,Barbell Row:4:8,Deadlift:3:6'],['SHOULDERS + ARMS A','Overhead Press:4:8,Lateral Raise:4:12,Rear Delt Fly:3:12,Bicep Curl:4:10,Skullcrusher:4:10,Hammer Curl:3:10'],['LEGS + CORE A','Squat:4:8,Leg Press:4:10,Leg Curl:4:10,Lunge:3:10,Calf Raise:5:12,Hanging Leg Raise:3:15,Cable Crunch:3:15'],['CHEST + BACK B','Incline Bench Press:4:8,Bench Press:4:8,Pec Deck:3:12,Lat Pulldown:4:10,Seated Cable Row:4:10,Pullover:3:10'],['SHOULDERS + ARMS B','Overhead Press:4:8,Lateral Raise:4:12,Face Pull:3:15,Preacher Curl:4:10,Close Grip Bench Press:4:8,Overhead Triceps Extension:3:12'],['LEGS + CORE B','Front Squat:4:8,Romanian Deadlift:4:8,Leg Extension:4:12,Hip Thrust:3:10,Calf Raise:5:15,Hanging Leg Raise:3:15,Cable Crunch:3:15']]},
{n:'UPPER LOWER',d:4,m:[0,1,3,4],r:[['UPPER A','Bench Press:4:6,Barbell Row:4:6,Overhead Press:3:8,Lat Pulldown:3:10,Bicep Curl:3:12,Triceps Pushdown:3:12'],['LOWER A','Squat:4:6,Romanian Deadlift:3:8,Leg Press:3:10,Leg Curl:3:12,Calf Raise:4:12'],['UPPER B','Overhead Press:4:6,Pull Up:4:8,Incline Dumbbell Press:3:10,Seated Cable Row:3:10,Lateral Raise:3:15,Hammer Curl:3:12,Skullcrusher:3:10'],['LOWER B','Deadlift:3:5,Front Squat:3:8,Hip Thrust:3:10,Lunge:3:10,Leg Extension:3:12,Calf Raise:4:15']]}];
function tpl(){M(`<div class="lbl">ROUTINE TEMPLATES</div>${T.map((t,i)=>`<button onclick="tp(${i})">${t.n} · ${t.d} DAY</button>`).join('')}<p class="lbl">STARTING POINTS, NOT PRESCRIPTIONS. EDIT AFTER INSTALL.</p>`)}
function tp(i){const t=T[i];M(`<div class="ex">${t.n} · ${t.d} DAY</div>${t.r.map((r,k)=>`<p style="margin:10px 0"><span class="tag">${DAYS[t.m[k]]}</span> ${r[0]}<br><span style="font-size:11px;opacity:.7">${r[1].split(',').map(x=>x.split(':')[0]).join(' / ')}</span></p>`).join('')}<button class="y" onclick="inst(${i},1)">INSTALL + SET WEEK</button><button onclick="inst(${i},0)">INSTALL ROUTINES ONLY</button><button onclick="tpl()">← BACK</button>`,tpl)}
function inst(i,sc){const t=T[i];let f=t.n;if(S.fo.includes(f))f=t.n+' '+uid().slice(0,3).toUpperCase();S.fo.push(f);
const ids=t.r.map(([n,l])=>{const id=uid();S.rt.push({id,name:t.n+' // '+n,folder:f,items:l.split(',').map(x=>{const[e,s,r]=x.split(':');return{ex:e,ss:null,sets:Array.from({length:+s},()=>({t:'N',kg:'',reps:+r,rpe:'',done:false}))}})});return id});
if(sc){for(let d=0;d<7;d++)S.sched[d]=null;ids.forEach((id,k)=>S.sched[t.m[k]]=id)}S.tab=sc?'wk':'rt';save();cm();view();toast(t.n+' INSTALLED // '+ids.length+' ROUTINES')}
function wk(c){return`<div id="top"><button class="tb" style="width:40px;padding:8px 0!important" onclick="goBack()">‹</button><input value="${esc(c.name)}" oninput="C().name=this.value;save()">${c.edit?'<span>ROUTINE</span>':`<span id="sw">${fmt((Date.now()-c.start)/1e3)}</span>`}<button class="y" onclick="${c.edit?'saveR()':'fin()'}">${c.edit?'SAVE':'FINISH'}</button></div><main>
${c.items.map(item).join('')}<button class="big y" onclick="pick()">+ ADD EXERCISE</button><button class="r" style="width:100%" onclick="${c.edit?'cancelR()':'disc()'}">${c.edit?'CANCEL':'DISCARD WORKOUT'}</button></main>`}
function item(it,i){const E=C()&&C().edit,p=prev(it.ex);let n=0;const cols=`34px 1fr 1fr 1fr${S.cfg.rpe?' 52px':''}${E?'':' 38px'}`;
const g=it.ss!=null;return`<section class="card" style="border-left:14px solid ${g?COL[it.ss%5]:'var(--ink)'}"><div class="row"><b class="ex">${esc(it.ex)}</b><button class="tb" style="width:40px" onclick="im(${i})">⋮</button></div>
${g?`<span class="tag">SUPERSET ${it.ss+1}</span>`:''}<textarea placeholder="EXERCISE NOTES…" oninput="S.notes[C().items[${i}].ex]=this.value;save()">${esc(S.notes[it.ex]||'')}</textarea>
<div class="hd" style="grid-template-columns:${cols}"><span>SET</span><span>PREV</span><span>${S.cfg.u}</span><span>REPS</span>${S.cfg.rpe?'<span>RPE</span>':''}${E?'':'<span>✓</span>'}</div>
${it.sets.map((s,j)=>{if(s.t=='N')n++;const q=p[Math.min(j,p.length-1)];const pv=q&&p.length?`${q.kg||0}×${q.reps||0}`:'—';
return`<div class="st ${s.done?'dn':''}" style="grid-template-columns:${cols}"><button class="tb ${s.t=='W'?'y':s.t=='D'?'':s.t=='F'?'r':''}" ${s.t=='D'?'style="background:var(--b);color:#fff"':''} onclick="sm(${i},${j})">${s.t=='N'?n:s.t}</button>
<button class="prv" onclick="fillp(${i},${j})">${pv}</button><input type="number" inputmode="decimal" value="${s.kg}" oninput="U(${i},${j},'kg',this.value)"><input type="number" inputmode="numeric" value="${s.reps}" oninput="U(${i},${j},'reps',this.value)">
${S.cfg.rpe?`<input type="number" step=".5" max="10" value="${s.rpe}" oninput="U(${i},${j},'rpe',this.value)">`:''}${E?'':`<button class="tb ${s.done?'k':''}" onclick="tick(${i},${j})">${s.pr?'🏆':'✓'}</button>`}</div>`}).join('')}
<button class="add" onclick="addSet(${i})">+ ADD SET</button></section>`}
const U=(i,j,k,v)=>{C().items[i].sets[j][k]=v;save()};
const ns=(t='N')=>({t,kg:'',reps:'',rpe:'',done:false});
function start(items=[],name){if(S.cur){toast('WORKOUT ALREADY ACTIVE // RESUMING');resume();return}ld(()=>{S.cur={name:name||'WORKOUT '+new Date().toLocaleDateString(),start:Date.now(),items};save();push('wk');(async()=>{try{const L=LN();L&&await L.requestPermissions()}catch(e){}live('WORKOUT RUNNING')})();tickLoop()})}
function rep(i){const w=S.ws[i];start(w.items.map(x=>({ex:x.ex,ss:x.ss,rest:x.rest,sets:x.sets.map(s=>ns(s.t))})))}
function del(i){if(confirm('DELETE LOG?')){S.ws.splice(i,1);save();view()}}
function addSet(i){C().items[i].sets.push(ns());save();view()}
function fillp(i,j){const it=C().items[i],p=prev(it.ex),q=p[Math.min(j,p.length-1)],s=it.sets[j];if(q){s.kg=q.kg;s.reps=q.reps;save();view()}}
function sm(i,j){M(`<div class="lbl">SET TYPE</div>${[['N','NORMAL SET'],['W','WARM UP SET'],['F','FAILURE SET'],['D','DROP SET']].map(([t,l])=>`<button onclick="setT(${i},${j},'${t}')">${t} — ${l}</button>`).join('')}<button class="r" onclick="rmS(${i},${j})">✕ REMOVE SET</button>`)}
function setT(i,j,t){C().items[i].sets[j].t=t;save();cm();view()}
function rmS(i,j){const it=C().items[i];it.sets.splice(j,1);save();cm();view()}
function chkPR(it,s){const k=num(s.kg),r=num(s.reps);if(s.t=='W'||k<=0||r<=0)return[];let b={w:0,e:0,v:0},has=false;
const f=x=>{if(x!==s&&x.done&&x.t!='W'&&num(x.kg)>0&&num(x.reps)>0){has=true;const a=num(x.kg),c=num(x.reps);b.w=Math.max(b.w,a);b.e=Math.max(b.e,a*(1+c/30));b.v=Math.max(b.v,a*c)}};
S.ws.forEach(w=>w.items.forEach(i=>i.ex==it.ex&&i.sets.forEach(f)));S.cur.items.forEach(i=>i.ex==it.ex&&i.sets.forEach(f));
if(!has)return[];const o=[];if(k>b.w)o.push('WEIGHT');if(k*(1+r/30)>b.e)o.push('1RM');if(k*r>b.v)o.push('VOLUME');return o}
function tick(i,j){const it=C().items[i],s=it.sets[j];if(s.done){s.done=false;s.pr=0;save();return view()}
const p=prev(it.ex),q=p[Math.min(j,p.length-1)];if(s.kg===''&&q)s.kg=q.kg;if(s.reps===''&&q)s.reps=q.reps;s.done=true;
const pr=chkPR(it,s);if(pr.length){s.pr=pr.length;toast('🏆 NEW PR // '+esc(it.ex)+'<br>'+pr.join(' + ')+' · '+s.kg+'×'+s.reps)}
const nx=it.sets[j+1];let go=!(nx&&nx.t=='D');
if(it.ss!=null){const grp=C().items.filter(x=>x.ss==it.ss);if(grp[grp.length-1]!==it)go=false}
if(go){const d=it.rest||S.cfg.rest;rest={end:Date.now()+d*1e3,tot:d}}else rest=null;
save();view();tk();live(esc(it.ex)+' · SET '+(j+1)+' DONE'+(go?' · REST '+fmt(rest.tot):''));tickLoop()}
let iv;function tickLoop(){clearInterval(iv);iv=setInterval(()=>{dock();const sw=$('#sw');if(sw&&S.cur)sw.textContent=fmt((Date.now()-S.cur.start)/1e3);
const rb=$('#rb');if(rest&&S.cur){const l=Math.ceil((rest.end-Date.now())/1e3);if(l<=0){rest=null;rb.style.display='none';toast('REST OVER // GO');live('REST OVER');return}
rb.style.display='flex';rb.innerHTML=`<span>REST</span><b>${fmt(l)}</b><span><button class="tb" style="padding:8px 10px!important" onclick="rt(-15)">−15</button> <button class="tb" style="padding:8px 10px!important" onclick="rt(15)">+15</button> <button class="tb y" style="padding:8px 10px!important" onclick="rest=null">SKIP</button></span>`}else rb.style.display='none'},500)}
const rt=d=>{if(rest)rest.end+=d*1e3};
function im(i){const it=C().items[i];M(`<div class="ex">${esc(it.ex)}</div><button onclick="wu(${i})">+ ADD WARM UP SETS</button><button onclick="pc(${i})">⛓ PLATE CALCULATOR</button>
<button onclick="ssm(${i})">${it.ss!=null?'✕ REMOVE FROM SUPERSET':'⇄ ADD TO SUPERSET'}</button><button onclick="rmRest(${i})">⏱ REST TIMER: ${it.rest||S.cfg.rest}S</button><button class="r" onclick="rmE(${i})">✕ REMOVE EXERCISE</button>`)}
function rmE(i){C().items.splice(i,1);save();cm();view()}
function rmRest(i){const v=prompt('REST SECONDS',C().items[i].rest||S.cfg.rest);if(v!==null){C().items[i].rest=num(v)||0;save()}cm()}
function ssm(i){const it=C().items[i];if(it.ss!=null){it.ss=null;save();cm();return view()}const o=C().items.map((x,k)=>[x,k]).filter(([x,k])=>k!=i);
if(!o.length){cm();return toast('ADD ANOTHER EXERCISE FIRST')}M(`<div class="lbl">PAIR WITH</div>${o.map(([x,k])=>`<button onclick="ss(${i},${k})">${esc(x.ex)}</button>`).join('')}`,()=>im(i))}
function ss(i,k){const a=C().items[i],b=C().items[k];if(b.ss==null)b.ss=Math.max(-1,...C().items.map(x=>x.ss??-1))+1;a.ss=b.ss;save();cm();view()}
function wu(i){const it=C().items[i],f=it.sets.find(s=>s.t!='W'&&num(s.kg));M(`<div class="lbl">TARGET WEIGHT (${S.cfg.u})</div><input id="wt" type="number" inputmode="decimal" value="${f?f.kg:''}"><div class="lbl">${S.cfg.wu.map(([p,r])=>p+'%×'+r).join(' → ')} · ROUND ${S.cfg.round}</div><button class="y" onclick="wuGo(${i})">INSERT WARMUP SETS</button>`,()=>im(i))}
function wuGo(i){const t=num($('#wt').value);if(!t)return;const r=S.cfg.round||2.5;const ws=S.cfg.wu.map(([p,rp])=>({...ns('W'),kg:Math.max(S.cfg.bar>t?0:S.cfg.bar,Math.round(t*p/100/r)*r),reps:rp}));C().items[i].sets.unshift(...ws);save();cm();view()}
function plates(w){const P=S.cfg.u=='kg'?[25,20,15,10,5,2.5,1.25]:[45,35,25,10,5,2.5],o=[];let r=(w-S.cfg.bar)/2;if(r<0)return null;for(const p of P)while(r>=p-1e-9){o.push(p);r-=p}return{o,left:r}}
function pc(i){const f=C().items[i].sets.find(s=>s.t!='W'&&num(s.kg));M(`<div class="lbl">WEIGHT (${S.cfg.u}) · BAR ${S.cfg.bar}</div><input id="pw" type="number" inputmode="decimal" value="${f?f.kg:''}" oninput="pcR()"><div id="pr"></div>`,()=>im(i));pcR()}
function pcR(){const w=num($('#pw').value),r=plates(w);$('#pr').innerHTML=!w?'':!r?'<p style="margin-top:12px">BELOW BAR WEIGHT</p>':`<div class="lbl">PER SIDE</div><div class="pl"><i style="background:var(--r);height:60px;width:14px"></i>${r.o.map(p=>`<i style="height:${30+p*(S.cfg.u=='kg'?2:1)}px">${p}</i>`).join('')}</div>${r.left>.01?`<p>UNLOADABLE REMAINDER: ${r.left.toFixed(2)}/SIDE</p>`:''}`}
function pick(){const all=[...S.cx.map(x=>[x,'Custom']),...EX.map(x=>x)];M(`<input id="q" placeholder="SEARCH / CREATE" oninput="pk()"><div id="ql"></div>`);pk()}
function pk(){const q=($('#q').value||'').toLowerCase(),all=[...S.cx.map(x=>[x,'Custom']),...EX].filter(([n])=>n.toLowerCase().includes(q));
$('#ql').innerHTML=(q?`<button class="y" onclick="cx(decodeURIComponent('${encodeURIComponent($('#q').value)}'))">+ CREATE “${esc($('#q').value)}”</button>`:'')+all.map(([n,m])=>`<button onclick="addE(decodeURIComponent('${encodeURIComponent(n)}'))">${esc(n)} <span class="tag">${m}</span></button>`).join('')}
function cx(n){if(!S.cx.includes(n))S.cx.push(n);addE(n)}
function addE(n){C().items.push({ex:n,ss:null,sets:[ns()]});save();cm();view()}
function fin(){const c=C(),d=c.items.reduce((a,i)=>a+i.sets.filter(s=>s.done).length,0);M(`<div class="ex">FINISH WORKOUT?</div><p style="margin:10px 0">${d} SETS COMPLETED. UNCHECKED SETS WILL BE DROPPED.</p><button class="y" onclick="saveW()">SAVE WORKOUT</button><button onclick="cm()">KEEP GOING</button>`)}
function saveW(){const c=S.cur;c.items.forEach(i=>i.sets=i.sets.filter(s=>s.done));c.items=c.items.filter(i=>i.sets.length);
if(!c.items.length){cm();return toast('NOTHING LOGGED')}c.end=Date.now();c.sets=0;c.vol=0;c.prs=0;c.items.forEach(i=>i.sets.forEach(s=>{c.sets++;if(s.t!='W')c.vol+=num(s.kg)*num(s.reps);c.prs+=s.pr?1:0}));
S.ws.push(c);S.cur=null;rest=null;save();unlive();cm();unwk();view();scrollTo(0,0);toast('WORKOUT SAVED // '+c.sets+' SETS')}
function disc(){if(confirm('DISCARD THIS WORKOUT?')){S.cur=null;rest=null;unwk();save();unlive();view();scrollTo(0,0)}}
function cfg(){const c=S.cfg;M(`<div class="ex">SETTINGS</div><div class="lbl">BUILD ${VER} · BACK DEPTH ${HD}/${want()} · HIST ${history.length} · POPS ${POPS} · PLUGIN ${AP?'Y':'N'}</div><div class="lbl">UNIT</div><button onclick="sc('u',S.cfg.u=='kg'?'lb':'kg')">${c.u} (TAP TO SWITCH)</button><div class="lbl">DEFAULT REST (S)</div><input type="number" value="${c.rest}" onchange="sc('rest',num(this.value),1)">
<div class="lbl">BAR WEIGHT</div><input type="number" value="${c.bar}" onchange="sc('bar',num(this.value),1)"><div class="lbl">WARM-UP ROUNDING</div><input type="number" step=".25" value="${c.round}" onchange="sc('round',num(this.value),1)">
<div class="lbl">WARM-UP FORMULA % × REPS, COMMA-SEPARATED</div><input value="${c.wu.map(x=>x.join('x')).join(',')}" onchange="S.cfg.wu=this.value.split(',').map(x=>x.split('x').map(num)).filter(x=>x[0]&&x[1]);save()">
<button onclick="sc('rpe',!S.cfg.rpe)">RPE COLUMN: ${c.rpe?'ON':'OFF'}</button><button onclick="exp()">⇩ EXPORT BACKUP (SHARE)</button><button onclick="imM=1;$('#imp').click()">⇧ IMPORT · MERGE INTO CURRENT</button><button class="r" onclick="imM=0;$('#imp').click()">⇧ IMPORT · REPLACE EVERYTHING</button><input id="imp" type="file" accept=".json,application/json" hidden onchange="imp(this)">`)}
function sc(k,v,q){S.cfg[k]=v;save();if(!q){cm();cfg()}view()}
let imM=1;
async function exp(){const j=JSON.stringify(S),n='rawset-backup-'+new Date().toISOString().slice(0,10)+'.json',P=window.Capacitor&&window.Capacitor.Plugins;
try{if(P&&P.Filesystem&&P.Share){await P.Filesystem.writeFile({path:n,data:j,directory:'CACHE',encoding:'utf8'});const u=await P.Filesystem.getUri({path:n,directory:'CACHE'});await P.Share.share({title:n,url:u.uri,dialogTitle:'SAVE RAWSET BACKUP'});return}}catch(e){toast('EXPORT FAILED // '+esc(e.message||e))}
const a=document.createElement('a');a.href='data:application/json,'+encodeURIComponent(j);a.download=n;a.click()}
function imp(el){const f=el.files[0];el.value='';if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!Array.isArray(d.ws))throw 0;
if(!imM&&!confirm('REPLACE ALL CURRENT DATA WITH BACKUP?'))return;
if(imM){const k=new Set(S.ws.map(w=>w.start+'_'+w.end));d.ws.forEach(w=>{if(!k.has(w.start+'_'+w.end))S.ws.push(w)});S.ws.sort((a,b)=>a.end-b.end);
const ri=new Set(S.rt.map(x=>x.id));(d.rt||[]).forEach(x=>{if(!ri.has(x.id))S.rt.push(x)});(d.fo||[]).forEach(x=>{if(!S.fo.includes(x))S.fo.push(x)});(d.cx||[]).forEach(x=>{if(!S.cx.includes(x))S.cx.push(x)});
S.notes=Object.assign({},d.notes||{},S.notes);const bi=new Set(S.bm.map(x=>x.d));(d.bm||[]).forEach(x=>{if(!bi.has(x.d))S.bm.push(x)});S.bm.sort((a,b)=>a.d-b.d)}
else{const c=S.cur;Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,JSON.parse(D0),d);S.cur=null}
save();cm();view();tk();toast('IMPORT OK // '+S.ws.length+' LOGS · '+S.rt.length+' ROUTINES')}catch(e){toast('INVALID BACKUP FILE')}};r.readAsText(f)}
const code=n=>{let s='',a='ABCDEFGHJKLMNPQRSTUVWXYZ';for(let i=0;i<4;i++){n=(n*9301+49297)%233280;s+=a[n%24]+a[(n>>3)%24]+a[(n>>5)%24]+'.'}return s+(n%900+100)};
function ld(f){const l=$('#ld');l.style.display='flex';setTimeout(()=>{l.style.display='none';f()},650)}
function tk(){const w=S.ws,n=w.reduce((a,x)=>a+x.sets,0);$('#tks').textContent=`SYS NOMINAL • INTERLINKED • LOGS ${w.length} • SETS ${n} • UNIT ${S.cfg.u} • REST ${S.cfg.rest}S • ${S.cur?'SESSION LIVE '+S.cur.items.length+' EX':'STANDBY'} • ${code(n+1)} • `.repeat(3)}
function gen(){const c=$('#gen');if(!c)return;const x=c.getContext('2d'),W=c.width=c.clientWidth,H=c.height=c.clientHeight,t=Date.now()/1e3,L=S.ws.length,cx=W*.38,cy=H*.46,R=Math.min(W,H)*.4,sp=Math.min(14,6+L);x.fillStyle='#C9BCA3';
for(let k=0;k<sp;k++){const a=k/sp*6.283+t*.15;for(let r=4;r<R;r+=5){const w=Math.sin(r*.05-t*1.2+k)*.22*(r/R),b=a+w;x.globalAlpha=.35+.65*(1-r/R);x.fillRect(cx+Math.cos(b)*r,cy+Math.sin(b)*r,2,2);if(r%15<5){x.fillRect(cx+Math.cos(a+w+.1)*r,cy+Math.sin(a+w+.1)*r,1.5,1.5)}}}
x.globalAlpha=.55;for(let i=0;i<W/9;i++)for(let j=Math.floor(H*.8/9);j<H/9;j++){const v=Math.sin(i*.6+t)*Math.cos(j*.9-t*.7)+Math.sin(i*j*.05+L);if(v>.5)x.fillRect(i*9,j*9,v>1.2?5:2,v>1.2?5:2)}x.globalAlpha=1}
setInterval(gen,100);tk();view();if(S.cur)tickLoop();
