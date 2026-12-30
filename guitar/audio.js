const B={on:false,key:9,mode:'maj',style:'shuf',bpm:100,step:0,bar:0,nt:0,vd:1,vb:1,vg:1,cyc:false,tm:null,out:null,cache:{}};
const BST={shuf:{n:'Шафл (blues rock)',bpm:100,spb:12,kick:[0,6],snare:[3,9],hat:[0,2,3,5,6,8,9,11],gh:[5,11],shuf:1,gtr:[0,2,3,5,6,8,9,11],acc:[0,6],gd:1.6,bs:[0,3,6,9],bm:[0,4,7,9],bn:[0,3,7,10],bd:2.6},
slow:{n:'Медленный блюз 12/8',bpm:62,spb:12,kick:[0,6],snare:[3,9],hat:[0,3,6,9],sus:1,gtr:[0,6,9],acc:[0,6],gd:4.5,bs:[0,6,9],bm:[0,7,9],bn:[0,7,10],bd:5},
rock:{n:'Рок-блюз (прямые восьмые)',bpm:112,spb:8,kick:[0,3,4],snare:[2,6],hat:[0,1,2,3,4,5,6,7],gh:[7],open:[3,7],gtr:[0,1,2,3,4,5,6,7],acc:[0,4],gd:.9,bs:[0,1,2,3,4,5,6,7],bm:[0,0,0,12,0,0,0,10],bn:[0,0,0,12,0,0,0,10],bd:.9},
boog:{n:'Буги-шафл',bpm:128,spb:12,kick:[0,6],snare:[3,9],hat:[0,2,3,5,6,8,9,11],gh:[5,11],sus:1,gtr:[0,6],acc:[0,6],gd:3.5,bs:[0,2,3,5,6,8,9,11],bm:[0,4,7,9,10,9,7,4],bn:[0,3,7,8,10,8,7,3],bd:1.7}};
const FORM={maj:[0,0,0,0,5,5,0,0,7,5,0,7],min:[0,0,0,0,5,5,0,0,8,7,0,7]};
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
 const rv=c.createConvolver(),L=Math.floor(1.3*c.sampleRate),ib=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);let l=0;for(let i=0;i<L;i++){l+=.35*((Math.random()*2-1)-l);d[i]=l*Math.pow(1-i/L,3)}}
 rv.buffer=ib;const rs=c.createGain(),ro=c.createGain();rs.gain.value=.5;ro.gain.value=.3;rs.connect(rv);rv.connect(ro);ro.connect(cp);B.rs=rs;
 const gi=c.createGain();gi.gain.value=.5;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=110;const ws=c.createWaveShaper(),k=new Float32Array(1024);for(let i=0;i<1024;i++)k[i]=Math.tanh(5*(i/512-1));ws.curve=k;ws.oversample='4x';
 const pk=c.createBiquadFilter();pk.type='peaking';pk.frequency.value=900;pk.gain.value=4;pk.Q.value=.8;const l1=c.createBiquadFilter();l1.type='lowpass';l1.frequency.value=4200;const go=c.createGain();go.gain.value=.55;
 gi.connect(hp);hp.connect(ws);ws.connect(pk);pk.connect(l1);l1.connect(go);go.connect(o);go.connect(rs);B.gi=gi;
 const bi=c.createGain(),bl=c.createBiquadFilter();bl.type='lowpass';bl.frequency.value=1200;bi.gain.value=1.1;bi.connect(bl);bl.connect(o);B.bi=bi}return B.out}
const kick=(t,v)=>pb(AC(),B.kb,t,.95*v,1,B.out,0),snare=(t,v)=>pb(AC(),B.sb,t,.6*v,1+(Math.random()-.5)*.03,B.out,1),hat=(t,v,o)=>pb(AC(),o?B.ho:B.hc,t,.35*v,1+(Math.random()-.5)*.02,B.out,0);
const gnote=(t,m,pm,v)=>{const c=AC(),o=ens(c,m,pm?'p':'g');pb(c,o.b,t,v,o.rate,B.gi,0)},bnote=(t,m,sh,v)=>{const c=AC(),o=ens(c,m,sh?'bs':'b');pb(c,o.b,t,v,o.rate,B.bi,0)};
const bFlat=()=>[1,3,5,8,10].includes(B.key),bNm=pc=>(bFlat()?FL:SH)[((pc%12)+12)%12];
const bChords=()=>FORM[B.mode].map(o=>bNm(B.key+o)+(B.mode=='min'&&(o==0||o==5)?'m7':'7'));
function bTick(){const c=AC();while(B.nt<c.currentTime+.15){const s=BST[B.style],n=s.spb,st=B.step,bar=B.bar,sd=60/B.bpm/(n/4),off=FORM[B.mode][bar],root=(B.key+off)%12,tt=()=>Math.max(c.currentTime+.001,B.nt+(Math.random()-.5)*.008),vr=()=>.85+Math.random()*.3,mj=B.mode=='maj';
 if(B.vd){if(s.kick.includes(st))kick(tt(),vr());if(s.snare.includes(st)||(bar==11&&st>=n*3/4&&st%2==0))snare(tt(),vr());else if((s.gh||[]).includes(st))snare(tt(),.22*vr());if(s.hat.includes(st))hat(tt(),(s.acc.includes(st)?1:.55)*vr(),(s.open||[]).includes(st))}
 if(B.vg&&s.gtr.includes(st)){const r=48+((root-48)%12+12)%12,acc=s.acc.includes(st),iv=s.sus?(mj?[0,7,10,16]:[0,7,10,15]):s.shuf&&st%3==2?(mj?[0,9,12]:[0,10,12]):[0,7,12],v=(acc?1:.7)*vr(),t0=tt();iv.forEach((x,j)=>gnote(t0+j*.011,r+x,!s.sus&&!acc,v))}
 if(B.vb){const i=s.bs.indexOf(st);if(i>=0){const r=28+((root-28)%12+12)%12;bnote(tt(),r+(mj?s.bm:s.bn)[i],s.bd*sd<.45,vr())}}
 if(st==0){const bb=bar;setTimeout(()=>hiBar(bb),Math.max(0,(B.nt-c.currentTime)*1000))}
 B.nt+=sd;B.step++;if(B.step>=n){B.step=0;B.bar=(bar+1)%12;if(B.bar==0&&B.cyc){B.key=(B.key+7)%12;setTimeout(renderBack,Math.max(0,(B.nt-c.currentTime)*1000))}}}}
function hiBar(i){document.querySelectorAll('#bBars div').forEach((d,k)=>d.classList.toggle('cur',B.on&&k==i))}
function bPlay(){const c=AC();c.resume();bus();B.on=true;B.step=0;B.bar=0;B.nt=c.currentTime+.1;B.tm=setInterval(bTick,25);$('bGo').textContent='■ СТОП';$('bGo').classList.remove('pri')}
function bStop(){B.on=false;clearInterval(B.tm);hiBar(-1);$('bGo').textContent='▶ ИГРАТЬ';$('bGo').classList.add('pri')}
function bKey(k){B.key=k;renderBack()}
function renderBack(){$('bKeys').innerHTML=KEYS.map(k=>`<button class="${k[1]==B.key?'on':''}" onclick="bKey(${k[1]})">${k[0]}</button>`).join('');
 $('bMode').value=B.mode;$('bStyle').innerHTML=Object.keys(BST).map(k=>`<option value="${k}" ${k==B.style?'selected':''}>${BST[k].n}</option>`).join('');
 $('bBpm').value=B.bpm;$('bBpmV').textContent=B.bpm+' BPM';$('bBars').innerHTML=bChords().map(c=>`<div>${c}</div>`).join('');
 const pn=[0,3,5,7,10].map(x=>bNm(B.key+x)),bl=bNm(B.key+6);
 $('bInfo').innerHTML=`<p>Играйте: <b>${bNm(B.key)} минорная пентатоника</b> (${pn.join(' ')}) + блюзовая нота <b>${bl}</b>.</p><p class="mut">12 тактов по кругу. Для мажорного блюза хорошо сочетать минорную и мажорную пентатонику.</p>`;
 $('bGo').textContent=B.on?'■ СТОП':'▶ ИГРАТЬ'}
$('bMode').onchange=e=>{B.mode=e.target.value;renderBack()};
$('bStyle').onchange=e=>{B.style=e.target.value;B.bpm=BST[B.style].bpm;B.step=0;renderBack()};
$('bBpm').oninput=e=>{B.bpm=+e.target.value;$('bBpmV').textContent=B.bpm+' BPM'};
$('bVol').oninput=e=>{if(B.out)B.out.gain.value=+e.target.value};
$('bD').onchange=e=>B.vd=e.target.checked?1:0;$('bB').onchange=e=>B.vb=e.target.checked?1:0;$('bG').onchange=e=>B.vg=e.target.checked?1:0;$('bC').onchange=e=>B.cyc=e.target.checked;
$('bGo').onclick=()=>B.on?bStop():bPlay();
function bFret(){cur={free:1,key:B.key,scale:'pmin',pos:-1,str:null,chord:false};show('free')}
