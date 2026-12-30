SC.blues={n:'Блюзовая гамма',iv:[0,3,5,6,7,10],par:3};
SC.hmin={n:'Гармонический минор',iv:[0,2,3,5,7,8,11],par:3,ch:'Минор с натуральной 7-й ступенью: драматичный восточный оттенок.'};
SC.phrdom={n:'Фригийский доминантный',iv:[0,1,4,5,7,8,10],par:0,ch:'Фригийский с большой терцией: фламенко.'};
SC.chrom={n:'Хроматика',iv:[0,1,2,3,4,5,6,7,8,9,10,11],par:0};
const B={on:false,key:9,mode:'maj',style:'shuf',bpm:100,step:0,bar:0,nt:0,vd:1,vb:1,vg:1,cyc:false,tm:null,out:null,cache:{}};
const CT={'7':[0,4,7,10],'m7':[0,3,7,10],'maj7':[0,4,7,11],'':[0,4,7],'m':[0,3,7],'5':[0,7,12],'9':[0,4,7,10,14],'m9':[0,3,7,10,14]};
const BL={maj:[[0,'7'],[0,'7'],[0,'7'],[0,'7'],[5,'7'],[5,'7'],[0,'7'],[0,'7'],[7,'7'],[5,'7'],[0,'7'],[7,'7']],min:[[0,'m7'],[0,'m7'],[0,'m7'],[0,'m7'],[5,'m7'],[5,'m7'],[0,'m7'],[0,'m7'],[8,'7'],[7,'7'],[0,'m7'],[7,'7']]};
const E8=[0,1,2,3,4,5,6,7],E12=[0,2,3,5,6,8,9,11];
const BST={
shuf:{n:'Блюз-шафл',bpm:100,spb:12,p:BL,k:[0,6],s:[3,9],h:E12,gh:[5,11],g:'leg',shuf:1,gs:E12,ac:[0,6],bs:[0,3,6,9],bm:[0,4,7,9],bn:[0,3,7,10],bd:2.6,fill:1,sc:'blues',info:'12 тактов блюза в тройном шафле. Играйте блюзовую гамму, оставляйте паузы, на смене аккорда целитесь в его терцию.'},
slow:{n:'Медленный блюз 12/8',bpm:62,spb:12,p:BL,k:[0,6],s:[3,9],h:[0,3,6,9],g:'leg',sus:1,gs:[0,6,9],ac:[0,6],bs:[0,6,9],bm:[0,7,9],bn:[0,7,10],bd:5,fill:1,sc:'blues',info:'Тягучий блюз. Длинные ноты, вибрато и подтяжки звучат здесь лучше всего.'},
rock:{n:'Рок-блюз (прямые восьмые)',bpm:112,spb:8,p:BL,k:[0,3,4],s:[2,6],h:E8,gh:[7],o:[3,7],g:'leg',gs:E8,ac:[0,4],bs:E8,bm:[0,0,0,12,0,0,0,10],bn:[0,0,0,12,0,0,0,10],bd:.9,fill:1,sc:'blues',info:'Блюз-рок на прямых восьмых: больше драйва, меньше свинга.'},
boog:{n:'Буги-шафл',bpm:128,spb:12,p:BL,k:[0,6],s:[3,9],h:E12,gh:[5,11],g:'leg',sus:1,gs:[0,6],ac:[0,6],bs:E12,bm:[0,4,7,9,10,9,7,4],bn:[0,3,7,8,10,8,7,3],bd:1.7,fill:1,sc:'blues',info:'Бегущий бас в стиле буги. Играйте быстрые повторяющиеся фразы.'},
crock:{n:'Классик-рок (I-bVII-IV)',bpm:118,spb:8,p:[[0,''],[10,''],[5,''],[0,'']],k:[0,3,4],s:[2,6],h:E8,g:'power',gs:E8,ac:[0,4],bs:E8,bt:['r','r','r','r','r','r','r','5'],bd:.9,fill:1,sc:'mixolydian',info:'Аккорды I-bVII-IV: фирменный рок-ход. Над ним звучит миксолидийский лад (мажор с b7) и мажорная пентатоника.'},
funk:{n:'Фанк (дорийский)',bpm:98,spb:16,p:[[0,'m9'],[0,'m9'],[5,'9'],[0,'m9']],k:[0,3,6,10],s:[4,12],gh:[7,9,14,15],h:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],o:[14],g:'funk',gs:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ac:[0,3,6,10,12],bs:[0,3,6,8,10,12,14],bt:['r','r','8','5','7','r','5'],bd:.6,sc:'dorian',info:'Минорный вамп Am9-D9 на шестнадцатых. Играйте короткие синкопированные фразы в дорийском ладу, паузы так же важны, как ноты.'},
jazz:{n:'Джаз-свинг (ii-V-I)',bpm:120,spb:12,p:[[0,'maj7'],[9,'m7'],[2,'m7'],[7,'7'],[4,'m7'],[9,'7'],[2,'m7'],[7,'7']],k:[0,3,6,9],kv:.3,r:[0,3,5,6,9,11],hf:[3,9],g:'jazz',gs:[0,3,6,9],bs:[0,3,6,9],bt:['r','3','5','a'],bd:2.6,dv:.8,nofill:1,sc:'major',info:'Аккорды I-vi-ii-V и iii-VI7-ii-V. Лад меняется вместе с аккордом: m7 - дорийский, 7 - миксолидийский, maj7 - ионийский или лидийский. Сначала играйте только аккордовые тоны 1-3-5-7.'},
pop:{n:'Поп (I-V-vi-IV)',bpm:104,spb:8,p:[[0,''],[7,''],[9,'m'],[5,'']],k:[0,3,4],s:[2,6],h:E8,g:'strum',gs:[0,2,3,5,6,7],ac:[0,4],bs:E8,bt:['r','r','r','r','r','r','r','r'],bd:.9,fill:1,sc:'pmaj',info:'Самая популярная поп-последовательность. Мелодия на мажорной пентатонике, фразы по 2 такта.'},
reggae:{n:'Регги (one drop)',bpm:76,spb:8,p:[[0,''],[5,''],[0,''],[7,'']],k:[4],s:[4],h:E8,g:'skank',gs:[1,3,5,7],ac:[1,5],bs:[0,3,4,7],bt:['r','5','r','3'],bd:1.6,nofill:1,sc:'mixolydian',info:'Гитара играет на слабых долях (скэнк), бас ведёт мелодию. Играйте простые фразы с паузами.'},
metal:{n:'Метал (фригийский)',bpm:140,spb:8,p:[[0,'5'],[0,'5'],[1,'5'],[0,'5']],k:[0,1,3,4,5,7],s:[2,6],h:E8,o:[],g:'power',gv:1.15,gs:E8,ac:[0,4],bs:E8,bt:['r','r','r','r','r','r','r','r'],bd:.8,fill:1,sc:'phrygian',info:'Тяжёлый ритм на низких струнах. Малая секунда над тоникой (b2) даёт фригийский звук.'},
ballad:{n:'Баллада / фламенко (Am-G-F-E)',bpm:72,spb:8,p:[[0,'m'],[10,''],[8,''],[7,'']],k:[0],s:[4],g:'arp',gs:E8,dv:.6,bs:[0,4],bt:['r','5'],bd:3,nofill:1,sc:'hmin',info:'Андалузская каденция: i-bVII-bVI-V. На последнем мажорном аккорде звучит гармонический минор и фригийский доминантный лад.'}
};
function mkBuf(c,a){const b=c.createBuffer(1,a.length,c.sampleRate);b.getChannelData(0).set(a);return b}
function drumBufs(c){const sr=c.sampleRate,r=Math.random;let n=Math.floor(.45*sr),a=new Float32Array(n),ph=0;
 for(let i=0;i<n;i++){const t=i/sr;ph+=2*Math.PI*(46+95*Math.exp(-t*38))/sr;a[i]=Math.tanh(1.6*(Math.sin(ph)*Math.exp(-t*8)+(r()*2-1)*Math.exp(-t*900)*.35))}B.kb=mkBuf(c,a);
 n=Math.floor(.35*sr);a=new Float32Array(n);let p=0,lp=0;
 for(let i=0;i<n;i++){const t=i/sr,x=r()*2-1,hp=x-p;p=x;lp+=.5*(hp-lp);a[i]=Math.tanh(1.3*(lp*Math.exp(-t*20)*.9+Math.sin(2*Math.PI*185*t*(1+.25*Math.exp(-t*60)))*Math.exp(-t*30)*.5+Math.sin(2*Math.PI*330*t)*Math.exp(-t*40)*.2))}B.sb=mkBuf(c,a);
 const fr=[2,3,4.16,5.43,6.79,8.21].map(x=>x*42);
 [['hc',.12,60],['ho',.5,10]].forEach(q=>{n=Math.floor(q[1]*sr);a=new Float32Array(n);let pv=0;for(let i=0;i<n;i++){const t=i/sr;let s=0;fr.forEach(f=>{s+=Math.sign(Math.sin(2*Math.PI*f*t))});s/=6;const hp=s-pv;pv=s;a[i]=(hp*.5+(r()*2-1)*.15)*Math.exp(-t*q[2])}B[q[0]]=mkBuf(c,a)})}
function ks(c,midi,dur,t60,bright){const sr=c.sampleRate,f=440*Math.pow(2,(midi-69)/12),N=Math.max(2,Math.round(sr/f+.5)),len=Math.floor(dur*sr),line=new Float32Array(N),out=new Float32Array(len),dec=Math.min(.9999,Math.exp(-6.9/(t60*f)));
 let lp=0;for(let i=0;i<N;i++){lp+=bright*((Math.random()*2-1)-lp);line[i]=lp}
 const pp=Math.max(1,Math.floor(N*.13)),t2=new Float32Array(line);for(let i=0;i<N;i++)line[i]=t2[i]-t2[(i+pp)%N]*.7;
 let idx=0;for(let i=0;i<len;i++){const a=line[idx],b=line[(idx+1)%N];out[i]=a;line[idx]=.5*(a+b)*dec;idx=(idx+1)%N}
 const fd=Math.floor(.03*sr);for(let i=0;i<fd;i++)out[len-1-i]*=i/fd;let mx=0;for(let i=0;i<len;i++)mx=Math.max(mx,Math.abs(out[i]));if(mx)for(let i=0;i<len;i++)out[i]/=mx;
 return {b:mkBuf(c,out),rate:f/(sr/(N-.5))}}
function ens(c,m,ty){const k=m+ty;if(!B.cache[k])B.cache[k]=ty=='g'?ks(c,m,1.5,1.4,.8):ty=='p'?ks(c,m,.45,.16,.5):ty=='b'?ks(c,m,1.1,1,.35):ks(c,m,.55,.35,.35);return B.cache[k]}
function pb(c,buf,t,v,rate,dest,send){const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.playbackRate.value=rate||1;g.gain.value=v;s.connect(g);g.connect(dest);if(send)g.connect(B.rs);s.start(t)}
function bus(){if(!B.out){const c=AC(),o=c.createGain();o.gain.value=+$('bVol').value;const cp=c.createDynamicsCompressor();
cp.threshold.value=-16;cp.ratio.value=3;o.connect(cp);cp.connect(c.destination);B.out=o;B.cache={};drumBufs(c);
 const rs=c.createGain();B.rs=rs;const gi=c.createGain();gi.connect(o);B.gi=gi;const bi=c.createGain();bi.connect(o);B.bi=bi}return B.out}
const kick=(t,v)=>pb(AC(),B.kb,t,.95*v,1,B.out,0),snare=(t,v)=>pb(AC(),B.sb,t,.6*v,1+(Math.random()-.5)*.03,B.out,1),hat=(t,v,o)=>pb(AC(),o?B.ho:B.hc,t,.35*v,1+(Math.random()-.5)*.02,B.out,0);
const gnote=(t,m,pm,v)=>{const c=AC(),o=ens(c,m,pm?'p':'g');pb(c,o.b,t,v,o.rate,B.gi,0)},bnote=(t,m,sh,v)=>{const c=AC(),o=ens(c,m,sh?'bs':'b');pb(c,o.b,t,v,o.rate,B.bi,0)};
const bFlat=()=>[1,3,5,8,10].includes(B.key),bNm=pc=>(bFlat()?FL:SH)[((pc%12)+12)%12];
const pg=()=>{const p=BST[B.style].p;return Array.isArray(p)?p:(p[B.mode]||p.maj)};
const bChords=()=>pg().map(c=>bNm(B.key+c[0])+c[1]);
function bassOff(t,cs){return t=='r'?0:t=='3'?cs[1]:t=='5'?7:t=='7'?(cs[3]||10):t=='8'?12:t=='6'?(cs[1]==3?8:9):0}
function bTick(){const c=AC();while(B.nt<c.currentTime+.15){const s=BST[B.style],P=pg(),n=s.spb,st=B.step,bar=B.bar%P.length,sd=60/B.bpm/(n/4),ch=P[bar],nx=P[(bar+1)%P.length],cs=CT[ch[1]],root=(B.key+ch[0])%12,
 tt=()=>Math.max(c.currentTime+.001,B.nt+(Math.random()-.5)*.008),vr=()=>.85+Math.random()*.3,mj=B.mode=='maj',dv=s.dv||1,has=(a,x)=>a&&a.includes(x),acc=has(s.ac,st);
 if(B.vd){if(has(s.k,st))kick(tt(),vr()*dv*(s.kv||1));
  if(has(s.s,st)||(s.fill&&bar==P.length-1&&st>=n*3/4&&st%2==0))snare(tt(),vr()*dv);else if(has(s.gh,st))snare(tt(),.22*vr()*dv);
  if(has(s.h,st))hat(tt(),(acc?1:.55)*vr()*dv,has(s.o,st));if(has(s.r,st))hat(tt(),.3*vr()*dv,1);if(has(s.hf,st))hat(tt(),.7*vr()*dv,0)}
 if(B.vg&&has(s.gs,st)){const r=48+((root-48)%12+12)%12,th=cs[1],sv=cs[3]||10,v0=(acc?1:.7)*vr(),t0=tt(),G=s.g;let L=[];
  if(G=='leg'){const iv=s.sus?(mj?[0,7,10,16]:[0,7,10,15]):s.shuf&&st%3==2?(mj?[0,9,12]:[0,10,12]):[0,7,12];L=iv.map(x=>[x,!s.sus&&!acc,v0])}
  else if(G=='power')L=[0,7,12].map(x=>[x,!acc,v0*(s.gv||1)]);
  else if(G=='strum')L=[0,7,12,th+12].map(x=>[x,false,v0]);
  else if(G=='skank')L=[12+th,19,12+sv].map(x=>[x,true,v0*.9]);
  else if(G=='jazz')L=[th,7,sv].map(x=>[x,true,.55*vr()]);
  else if(G=='funk')L=acc?[0,7,sv,th+12].map(x=>[x,false,v0]):[19,sv+12].map(x=>[x,true,.35]);
  else if(G=='arp'){const q=[0,7,12,th+12,19,th+12,12,7];L=[[q[s.gs.indexOf(st)%8],false,.8*vr()]]}
  L.forEach((a,j)=>gnote(t0+(G=='arp'?0:j*.011),r+a[0],a[1],a[2]))}
 if(B.vb){const i=(s.bs||[]).indexOf(st);if(i>=0){const r=28+((root-28)%12+12)%12;let m;
  if(s.bm)m=r+(mj?s.bm:s.bn)[i];else{const t=s.bt[i];if(t=='a'){const nr=(B.key+nx[0])%12;m=28+((nr-28)%12+12)%12-1;if(m<30)m+=12}else m=r+bassOff(t,cs)}
  bnote(tt(),m,s.bd*sd<.45,vr())}}
 if(st==0){const bb=bar;setTimeout(()=>hiBar(bb),Math.max(0,(B.nt-c.currentTime)*1000))}
 B.nt+=sd;B.step++;if(B.step>=n){B.step=0;B.bar=(bar+1)%P.length;if(B.bar==0&&B.cyc){B.key=(B.key+7)%12;setTimeout(renderBack,Math.max(0,(B.nt-c.currentTime)*1000))}}}}
function hiBar(i){document.querySelectorAll('#bBars div').forEach((d,k)=>d.classList.toggle('cur',B.on&&k==i))}
function bPlay(){const c=AC();c.resume();bus();B.on=true;B.step=0;B.bar=0;B.nt=c.currentTime+.1;clearInterval(B.tm);B.tm=setInterval(bTick,25);$('bGo').textContent='■ СТОП';$('bGo').classList.remove('pri')}
function bStop(){B.on=false;clearInterval(B.tm);hiBar(-1);$('bGo').textContent='▶ ИГРАТЬ';$('bGo').classList.add('pri')}
function bKey(k){B.key=k;renderBack()}
function renderBack(){const s=BST[B.style];
 $('bKeys').innerHTML=KEYS.map(k=>`<button class='${k[1]==B.key?'on':''}' onclick='bKey(${k[1]})'>${k[0]}</button>`).join('');
 const ml=$('bMode').closest('label');if(ml)ml.style.display=Array.isArray(s.p)?'none':'';$('bMode').value=B.mode;
 $('bStyle').innerHTML=Object.keys(BST).map(k=>`<option value='${k}' ${k==B.style?'selected':''}>${BST[k].n}</option>`).join('');
 $('bBpm').value=B.bpm;$('bBpmV').textContent=B.bpm+' BPM';$('bBars').innerHTML=bChords().map(c=>`<div>${c}</div>`).join('');
 const sc=SC[s.sc],nm=sc.iv.map(x=>bNm(B.key+x));
 $('bInfo').innerHTML=`<p><b>${s.n}</b>. ${s.info}</p><p>Гамма для соло: <b>${bNm(B.key)} ${sc.n.toLowerCase()}</b> (${nm.join(' ')})</p>`;
 $('bGo').textContent=B.on?'■ СТОП':'▶ ИГРАТЬ'}
$('bMode').onchange=e=>{B.mode=e.target.value;renderBack()};
$('bStyle').onchange=e=>{B.style=e.target.value;B.bpm=BST[B.style].bpm;B.step=0;B.bar=0;renderBack()};
$('bBpm').oninput=e=>{B.bpm=+e.target.value;$('bBpmV').textContent=B.bpm+' BPM'};
$('bVol').oninput=e=>{if(B.out)B.out.gain.value=+e.target.value};
$('bD').onchange=e=>B.vd=e.target.checked?1:0;$('bB').onchange=e=>B.vb=e.target.checked?1:0;$('bG').onchange=e=>B.vg=e.target.checked?1:0;$('bC').onchange=e=>B.cyc=e.target.checked;
$('bGo').onclick=()=>B.on?bStop():bPlay();
function bFret(){cur={free:1,key:B.key,scale:BST[B.style].sc,pos:-1,str:null,chord:false};show('free')}
addEventListener('load',()=>{const L=u=>new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=s.onerror=r;document.body.appendChild(s)});L('more.js').then(()=>L('warmup.js'))});
