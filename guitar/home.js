const HOME=[['path','Путь','Пошаговое обучение: ноты, CAGED, круг, импровизация',`<polyline points='6,40 16,40 16,30 26,30 26,20 36,20 36,10 44,10'/>`],
['lesson','Занятие','Текущий шаг и проверка игры через микрофон',`<path d='M18 36V10l20-4v26'/><circle cx='12' cy='36' r='6'/><circle cx='32' cy='32' r='6'/>`],
['metro','Метроном','BPM, TAP, размеры и деления',`<path d='M16 44L22 6h4l6 38z'/><path d='M24 36L36 14'/>`],
['tuner','Тюнер','Точный тюнер, 7 строев, A4 415-466 Гц',`<path d='M6 36A20 20 0 0 1 42 36'/><path d='M24 36L32 16'/>`],
['circle','Круг квинт','Тональности, знаки, аккорды ступеней',`<circle cx='24' cy='24' r='18'/><circle cx='24' cy='24' r='9'/><circle cx='24' cy='6' r='2.5' fill='#ffd400'/><circle cx='42' cy='24' r='2.5' fill='#ffd400'/><circle cx='24' cy='42' r='2.5' fill='#ffd400'/><circle cx='6' cy='24' r='2.5' fill='#ffd400'/>`],
['back','Бэкинг','Блюз-рок треки во всех тональностях',`<path d='M6 24v0M12 16v16M18 8v32M24 14v20M30 4v40M36 18v12M42 22v4'/>`],
['free','Гриф','Любая гамма и позиция на грифе',`<path d='M4 10h40M4 18h40M4 26h40M4 34h40M16 6v32M30 6v32'/><circle cx='23' cy='22' r='3' fill='#ffd400'/>`],
['stats','Итоги','Время, серия дней, прогресс этапов',`<path d='M8 42V26M20 42V14M32 42V22M44 42V6'/>`]];
function heroSvg(){let h=`<svg viewBox='0 0 1000 220'><rect width='1000' height='220' fill='#000'/>`;
 for(let f=0;f<=10;f++)h+=`<line x1='${xf(f)}' x2='${xf(f)}' y1='30' y2='190' stroke='#ffd400' stroke-opacity='${f?.22:.9}' stroke-width='${f?1:4}'/>`;
 for(let i=0;i<6;i++)h+=`<line x1='${xf(0)}' x2='${xf(10)}' y1='${40+i*28}' y2='${40+i*28}' stroke='#ffd400' stroke-opacity='.35' stroke-width='${1+(5-i)*.3}'/>`;
 const dots=[[0,5],[0,8],[1,5],[1,7],[2,5],[2,7],[3,5],[3,7],[4,5],[4,8],[5,5],[5,8]],roots=[[0,5],[2,7],[5,5]];
 dots.forEach(a=>{const x=(xf(a[1]-1)+xf(a[1]))/2,y=40+(5-a[0])*28,r=roots.some(q=>q[0]==a[0]&&q[1]==a[1]);h+=`<circle cx='${x}' cy='${y}' r='9' fill='${r?'#ffd400':'#000'}' stroke='#ffd400' stroke-width='2'/>`});
 h+=`<circle cx='880' cy='110' r='84' fill='none' stroke='#ffd400' stroke-opacity='.25'/><circle cx='880' cy='110' r='50' fill='none' stroke='#ffd400' stroke-opacity='.15'/>`;
 for(let k=0;k<12;k++){const a=(-90+30*k)*Math.PI/180;h+=`<circle cx='${880+84*Math.cos(a)}' cy='${110+84*Math.sin(a)}' r='${k?4:7}' fill='#ffd400' fill-opacity='${k?.55:1}'/>`}
 return h+'</svg>'}
function goTile(t){if(t=='lesson')openStep(Math.min(nextIdx(),S.length-1));else show(t)}
function tileHtml(t,i){return `<div class='tile' data-go='${t[0]}'><svg width='44' height='44' viewBox='0 0 48 48' fill='none' stroke='#ffd400' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${t[3]}</svg><div class='n'>0${i+1}</div><b>${t[1]}</b><span>${t[2]}</span></div>`}
function renderHome(){const done=S.filter(s=>ST.done[s.id]).length;
 $('home').innerHTML=`<div class='hero'>${heroSvg()}<div class='ht'><div class='k'>GUITAR TRAINER</div><h1>Гриф<span>&middot;</span>тренер</h1><p>Ноты &middot; CAGED &middot; Круг квинт &middot; Импровизация</p><div class='hp'><div class='bar'><i style='width:${done/S.length*100}%'></i></div><span>${done} / ${S.length} шагов</span></div></div></div><div class='tiles'>${HOME.map(tileHtml).join('')}</div>`;
 $('home').querySelectorAll('.tile').forEach(e=>e.onclick=()=>goTile(e.dataset.go))}
/* ===== extra: settings, circle, audio fixes ===== */
const CFG0={micAlways:false,sens:3,tol:3,a4:440,vol:.8,anim:true,big:false,wake:false};
let CFG=Object.assign({},CFG0);try{Object.assign(CFG,JSON.parse(localStorage.getItem('gt_cfg')||'{}'))}catch(e){}
const saveCfg=()=>{try{localStorage.setItem('gt_cfg',JSON.stringify(CFG))}catch(e){}};
const xs=document.createElement('style');xs.textContent=`.noanim *{animation:none!important;transition:none!important}#hMic{flex:0 0 auto}
.cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;margin:8px 0}
.cc{border:1px solid var(--line);background:#0a0a0a;padding:10px;cursor:pointer;border-left:3px solid var(--acc)}.cc.S{border-left-color:#fff}.cc.D{border-left-color:#ff6b6b}
.cc .r{color:var(--mut);font-size:12px}.cc b{font-size:20px}.cc .nt{color:var(--mut);font-size:12px}.cc .fn{font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-top:4px;color:var(--mut)}
.pg{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.pg button{text-align:left}.pg small{display:block;color:var(--mut)}
.set label.chk{cursor:pointer}.set h3{color:var(--acc)}`;document.head.appendChild(xs);
let _un=false;
function setAS(t){try{if(navigator.audioSession&&navigator.audioSession.type!==t)navigator.audioSession.type=t}catch(e){}}
function unlockAudio(){if(_un)return;_un=true;setAS(mic?'play-and-record':'playback');
 try{const a=document.createElement('audio');a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';a.loop=true;a.play().catch(()=>{})}catch(e){}}
let micOff0=false,micBusy=false,micFail=false;
{const o=micOff;micOff=function(){o();micOff0=true;setAS('playback')}}
{const o=micOn;micOn=async function(){micOff0=false;setAS('play-and-record');try{await o()}finally{if(!mic)setAS('playback')}}}
{const o=micUI;micUI=function(){o();const b=$('hMic');if(b)b.classList.toggle('on',mic)}}
document.addEventListener('pointerdown',()=>{unlockAudio();try{AC().resume()}catch(e){}
 if(CFG.micAlways&&!mic&&!micOff0&&!micBusy&&!micFail){micBusy=true;micOn().then(()=>{if(!mic)micFail=true}).catch(()=>{micFail=true}).then(()=>{micBusy=false})}},true);
const SENS=[.03,.018,.01,.006,.0035];
function yin(b,sr){const W=2048,TM=1100;let r=0;for(let i=0;i<W;i++)r+=b[i]*b[i];if(Math.sqrt(r/W)<SENS[CFG.sens-1])return -1;
 const d=new Float32Array(TM);for(let t=1;t<TM;t++){let s=0;for(let j=0;j<W;j++){const x=b[j]-b[j+t];s+=x*x}d[t]=s}
 let run=0;for(let t=1;t<TM;t++){run+=d[t];d[t]=d[t]*t/run}
 let t=Math.max(2,Math.floor(sr/1400));for(;t<TM-1;t++){if(d[t]<.15){while(t+1<TM-1&&d[t+1]<d[t])t++;const a=d[t-1],c=d[t],e=d[t+1],den=a+e-2*c;return sr/(den?t+(a-e)/(2*den):t)}}return -1}
function tunerFrame(f){const T0=TUNINGS[TU.tun][1],nm=tNames();
 if(f<0){TU.q++;if(TU.q>12){$('tuNote').textContent='—';$('tuNote').className='tnote';$('tuInfo').textContent='';setNeedle(0,false);$('tuStat').textContent='Сыграйте струну';$('tuStat').className='verd';TU.hist=[];TU.ema=null;if(TU.cur!=-1){TU.cur=-1;renderTuStr()}}return}
 TU.q=0;if(TU.hist.length&&Math.abs(f/TU.hist[TU.hist.length-1]-1)>.06){TU.hist=[];TU.ema=null}
 TU.hist.push(f);if(TU.hist.length>5)TU.hist.shift();const fm=medOf(TU.hist);
 let idx=-1,ff=fm,best=1e9;(TU.auto?T0.map((_,i)=>i):[TU.str]).forEach(i=>{[fm,fm*2,fm/2].forEach((x,v)=>{const c=Math.abs(1200*Math.log2(x/tFr(T0[i])))+(v?120:0);if(c<best){best=c;idx=i;ff=x}})});
 const m=T0[idx],ft=tFr(m),c=1200*Math.log2(ff/ft);TU.ema=TU.ema==null?c:TU.ema+.4*(c-TU.ema);const e=TU.ema,ok=Math.abs(e)<=CFG.tol;
 const mm=Math.round(12*Math.log2(ff/TU.a4)+69);
 $('tuNote').textContent=nm[m%12];$('tuNote').className='tnote'+(ok?' ok':'');setNeedle(e,ok);
 $('tuInfo').textContent='Струна '+(6-idx)+' · '+ff.toFixed(1)+' Гц (цель '+ft.toFixed(1)+' Гц) · '+(e>0?'+':'')+e.toFixed(1)+' ц · звучит '+nm[((mm%12)+12)%12]+(Math.floor(mm/12)-1);
 $('tuStat').textContent=ok?'В строю ✓':(e<0?'Низко: подтяните ↑':'Высоко: ослабьте ↓');$('tuStat').className='verd '+(ok?'ok':Math.abs(e)>15?'bad':'');
 const nc=ok?idx:-1;if(nc!=TU.cur){TU.cur=nc;renderTuStr()}}
{const o=renderTuner;renderTuner=function(){o();$('tuA').value=TU.a4;$('tuA').onchange=e=>{TU.a4=Math.max(415,Math.min(466,+e.target.value||440));CFG.a4=TU.a4;saveCfg()}}}
function bus(){if(!B.out){const c=AC(),o=c.createGain();o.gain.value=CFG.vol*+$('bVol').value/.8;const cp=c.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=4;
 const lim=c.createDynamicsCompressor();lim.threshold.value=-4;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.1;const mg=c.createGain();mg.gain.value=.8;
 o.connect(cp);cp.connect(lim);lim.connect(mg);mg.connect(c.destination);B.out=o;B.cache={};drumBufs(c);
 const rv=c.createConvolver(),L=Math.floor(1.3*c.sampleRate),ib=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);let l=0;for(let i=0;i<L;i++){l+=.35*((Math.random()*2-1)-l);d[i]=l*Math.pow(1-i/L,3)}}
 rv.buffer=ib;const rs=c.createGain(),ro=c.createGain();rs.gain.value=.5;ro.gain.value=.3;rs.connect(rv);rv.connect(ro);ro.connect(cp);B.rs=rs;
 const gi=c.createGain();gi.gain.value=.4;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=110;const ws=c.createWaveShaper(),k=new Float32Array(1024);for(let i=0;i<1024;i++)k[i]=Math.tanh(5*(i/512-1));ws.curve=k;ws.oversample='4x';
 const pk=c.createBiquadFilter();pk.type='peaking';pk.frequency.value=900;pk.gain.value=4;pk.Q.value=.8;const l1=c.createBiquadFilter();l1.type='lowpass';l1.frequency.value=4200;const go=c.createGain();go.gain.value=.5;
 gi.connect(hp);hp.connect(ws);ws.connect(pk);pk.connect(l1);l1.connect(go);go.connect(o);go.connect(rs);B.gi=gi;
 const bi=c.createGain(),bl=c.createBiquadFilter();bl.type='lowpass';bl.frequency.value=1200;bi.gain.value=1;bi.connect(bl);bl.connect(o);B.bi=bi}return B.out}
function bPlay(){const c=AC();B.on=true;$('bGo').textContent='■ СТОП';$('bGo').classList.remove('pri');
 const go=()=>{if(!B.on)return;bus();B.step=0;B.bar=0;B.nt=c.currentTime+.12;clearInterval(B.tm);B.tm=setInterval(bTick,25)};c.resume().then(go,go)}
function applyCfg(){document.body.classList.toggle('noanim',!CFG.anim);document.body.style.fontSize=CFG.big?'18px':'';M.vol=CFG.vol;if($('mVol'))$('mVol').value=CFG.vol;if($('bVol'))$('bVol').value=CFG.vol;if(B.out)B.out.gain.value=CFG.vol;TU.a4=CFG.a4;wakeApply()}
let _wl=null;async function wakeApply(){try{if(CFG.wake&&navigator.wakeLock&&!_wl){_wl=await navigator.wakeLock.request('screen');_wl.addEventListener('release',()=>{_wl=null})}else if(!CFG.wake&&_wl){await _wl.release();_wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')wakeApply()});
{const hb=document.querySelector('header');const sb=document.createElement('button');sb.dataset.tab='settings';sb.textContent='Настройки';sb.onclick=()=>show('settings');hb.appendChild(sb);
 const mb=document.createElement('button');mb.id='hMic';mb.title='Микрофон';mb.innerHTML='&#127908;';mb.onclick=()=>mic?micOff():micOn();hb.appendChild(mb);
 const ss=document.createElement('section');ss.id='settings';ss.className='hide set';$('stats').after(ss)}
function show(t){tabNow=t;document.querySelectorAll('header button[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab==t));
 ['home','path','lesson','metro','tuner','circle','back','free','stats','settings'].forEach(x=>$(x).classList.toggle('hide',x!=t));if(t!='tuner')stopRef();
 if(t=='home')renderHome();if(t=='path')renderPath();if(t=='lesson')renderLesson();if(t=='free')renderFree();if(t=='stats')renderStats();if(t=='metro')updM();if(t=='tuner')renderTuner();if(t=='circle')renderCircle();if(t=='back')renderBack();if(t=='settings')renderSettings();window.scrollTo(0,0)}
function renderSettings(){
 $('settings').innerHTML=`<div class='card'><h3>Микрофон</h3>
 <label class='chk'><input type='checkbox' id='sMic' ${CFG.micAlways?'checked':''}><span>Держать микрофон включённым постоянно<br><span class='mut'>Включится при первом касании после загрузки страницы и останется во всех разделах. Кнопка с микрофоном вверху выключает его вручную.</span></span></label>
 <div class='row'><button id='sMicNow' class='${mic?'on':''}'>${mic?'Выключить сейчас':'Включить сейчас'}</button><span class='mut'>${mic?'микрофон работает':'микрофон выключен'}</span></div>
 <label>Чувствительность: <b id='sSensV'>${CFG.sens}</b> из 5 <input type='range' id='sSens' min='1' max='5' value='${CFG.sens}'></label>
 <div class='bar'><i id='sLvl' style='width:0%'></i></div><div class='mut'>Уровень сигнала с микрофона</div></div>
 <div class='card'><h3>Тюнер</h3><div class='row'><label>A4 <input type='number' id='sA4' min='415' max='466' value='${CFG.a4}' style='width:76px'> Гц</label>
 <label>Допуск «в строю» <select id='sTol'>${[1,2,3,4,5].map(x=>`<option value='${x}' ${CFG.tol==x?'selected':''}>±${x} цент</option>`).join('')}</select></label></div></div>
 <div class='card'><h3>Звук</h3><label>Громкость по умолчанию: <b id='sVolV'>${Math.round(CFG.vol*100)}%</b> <input type='range' id='sVol' min='0.1' max='1' step='0.05' value='${CFG.vol}'></label>
 <div class='row'><button id='sBeep' class='pri'>Проверка звука</button><span class='mut' id='sAud'></span></div>
 <p class='mut'>Если на iPhone звука нет, выключите беззвучный режим (переключатель сбоку) и проверьте громкость.</p></div>
 <div class='card'><h3>Экран</h3>
 <label class='chk'><input type='checkbox' id='sAnim' ${CFG.anim?'checked':''}><span>Анимации переходов</span></label>
 <label class='chk'><input type='checkbox' id='sBig' ${CFG.big?'checked':''}><span>Крупный шрифт</span></label>
 <label class='chk'><input type='checkbox' id='sWake' ${CFG.wake?'checked':''}><span>Не гасить экран во время игры<br><span class='mut'>работает не во всех браузерах</span></span></label></div>
 <div class='card'><h3>Данные</h3><div class='row'><button id='sExp'>Сохранить прогресс в файл</button><button id='sImp'>Загрузить из файла</button><button id='sRes'>Сбросить прогресс</button></div>
 <input type='file' id='sFile' accept='application/json' class='hide'><p class='mut'>Прогресс хранится только в этом браузере. Файл поможет перенести его на другое устройство.</p></div>`;
 const q=id=>$(id);
 q('sMic').onchange=e=>{CFG.micAlways=e.target.checked;saveCfg();if(CFG.micAlways&&!mic){micFail=false;micOff0=false;micOn()}};
 q('sMicNow').onclick=()=>{(mic?micOff():micOn());setTimeout(renderSettings,400)};
 q('sSens').oninput=e=>{CFG.sens=+e.target.value;q('sSensV').textContent=CFG.sens;saveCfg()};
 q('sA4').onchange=e=>{CFG.a4=Math.max(415,Math.min(466,+e.target.value||440));e.target.value=CFG.a4;TU.a4=CFG.a4;saveCfg()};
 q('sTol').onchange=e=>{CFG.tol=+e.target.value;saveCfg()};
 q('sVol').oninput=e=>{CFG.vol=+e.target.value;q('sVolV').textContent=Math.round(CFG.vol*100)+'%';saveCfg();applyCfg()};
 q('sBeep').onclick=()=>{const c=AC();unlockAudio();c.resume().then(()=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.frequency.value=440;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(CFG.vol*.5,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.7);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.8);q('sAud').textContent='контекст: '+c.state+', '+c.sampleRate+' Гц'})};
 q('sAnim').onchange=e=>{CFG.anim=e.target.checked;saveCfg();applyCfg()};
 q('sBig').onchange=e=>{CFG.big=e.target.checked;saveCfg();applyCfg()};
 q('sWake').onchange=e=>{CFG.wake=e.target.checked;saveCfg();applyCfg()};
 q('sExp').onclick=()=>{const bl=new Blob([JSON.stringify({ST:ST,CFG:CFG})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='guitar-trainer-progress.json';a.click()};
 q('sImp').onclick=()=>q('sFile').click();
 q('sFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.ST){Object.assign(ST,d.ST);save()}if(d.CFG){Object.assign(CFG,d.CFG);saveCfg()}alert('Прогресс загружен');renderSettings();applyCfg()}catch(x){alert('Не удалось прочитать файл')}};r.readAsText(f)};
 q('sRes').onclick=()=>{if(confirm('Сбросить весь прогресс?')){localStorage.removeItem('gt2');location.reload()}}}
setInterval(()=>{const l=$('sLvl');if(tabNow!='settings'||!l)return;if(!mic||!an){l.style.width='0%';return}const b=new Float32Array(2048);an.getFloatTimeDomainData(b);let r=0;for(let i=0;i<2048;i++)r+=b[i]*b[i];l.style.width=Math.min(100,Math.sqrt(r/2048)*600)+'%'},100);
const FUNC={T:'Тоника',S:'Субдоминанта',D:'Доминанта'};
function triad(sc,d){return [sc[d],sc[(d+2)%7],sc[(d+4)%7]]}
function circData(){const k=CIRC[CS.i],mn=CS.minor,tn=mn?k[1].slice(0,-1):k[0],iv=mn?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],sc=spell(tn,iv),fn=mn?['T','S','T','S','D','S','D']:['T','S','T','S','D','T','D'];
 const ch=sc.map((n,d)=>{const nt=triad(sc,d),r=pcOf(n),t=(pcOf(nt[1])-r+12)%12,f=(pcOf(nt[2])-r+12)%12,q=t==4&&f==7?'':t==3&&f==7?'m':t==3&&f==6?'°':t==4&&f==8?'+':'?';
  return {n:n+(q=='m'?'m':q=='°'?'dim':q=='+'?'aug':''),r:q==''||q=='+'?ROM[d]+(q=='+'?'+':''):ROM[d].toLowerCase()+(q=='°'?'°':''),nt:nt,f:fn[d],m:chMidi(nt)}});
 return {k,mn,tn,sc,ch}}
function chMidi(nt){let p=pcOf(nt[0]),m=57+((p-9+12)%12);const r=[m];for(let i=1;i<nt.length;i++){const q=pcOf(nt[i]);m+=((q-p)%12+12)%12;p=q;r.push(m)}return r}
function mkCh(root,ty){const p=pcOf(root),m=57+((p-9+12)%12),I={maj:[0,4,7],min:[0,3,7],dom7:[0,4,7,10],min7:[0,3,7,10]}[ty],S={maj:'',min:'m',dom7:'7',min7:'m7'}[ty];return {n:root+S,m:I.map(x=>m+x)}}
function playCh(ms,t,dur){const c=AC();ms.forEach((m,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05)})}
function playProg(list,step){const c=AC();c.resume().then(()=>{list.forEach((x,i)=>playCh(x.m,c.currentTime+.05+i*step,step*.95))})}
let CPG=[],CCH=[];
function progs(d){const c=d.ch,s=d.sc,root=i=>s[i],P=[];
 if(!d.mn){const dom=mkCh(root(4),'dom7');
  P.push(['I-IV-V-I',[c[0],c[3],c[4],c[0]]],['I-V-vi-IV',[c[0],c[4],c[5],c[3]]],['ii-V7-I',[c[1],dom,c[0]]],['vi-IV-I-V',[c[5],c[3],c[0],c[4]]],['I-vi-IV-V',[c[0],c[5],c[3],c[4]]]);
  const a=mkCh(root(0),'dom7'),b=mkCh(root(3),'dom7');P.push(['12-тактовый блюз',[a,a,a,a,b,b,a,a,dom,b,a,dom],.6])}
 else{const dom=mkCh(root(4),'dom7');
  P.push(['i-iv-v',[c[0],c[3],c[4],c[0]]],['i-VI-III-VII',[c[0],c[5],c[2],c[6]]],['i-iv-V7-i',[c[0],c[3],dom,c[0]]],['ii°-V7-i',[c[1],dom,c[0]]]);
  const a=mkCh(root(0),'min7'),b=mkCh(root(3),'min7'),v6=mkCh(root(5),'dom7');P.push(['12-тактовый минорный блюз',[a,a,a,a,b,b,a,a,v6,dom,a,dom],.6])}
 return P}
function renderCircle(){const d=circData(),sg=CIRC[CS.i][2],i=CS.i,mn=d.mn;CCH=d.ch;CPG=progs(d);
 const P=(rad,deg)=>{const a=deg*Math.PI/180;return (180+rad*Math.cos(a)).toFixed(1)+','+(180+rad*Math.sin(a)).toFixed(1)},a0=-90+30*(i-1)-15,a1=-90+30*(i+1)+15;
 const tM=mn?{0:'III',11:'VI',1:'VII',5:'ii°'}:{0:'I',11:'IV',1:'V',5:'vii°'},tm=mn?{0:'i',11:'iv',1:'v'}:{0:'vi',11:'ii',1:'iii'};
 let h=`<svg viewBox='0 0 360 360' style='max-width:440px;width:100%'><circle cx='180' cy='180' r='174' fill='#0a0a0a' stroke='#2a2a2a'/><circle cx='180' cy='180' r='118' fill='#111111' stroke='#2a2a2a'/><circle cx='180' cy='180' r='72' fill='#0a0a0a' stroke='#2a2a2a'/>`;
 h+=`<path d='M${P(74,a0)} L${P(170,a0)} A170 170 0 0 1 ${P(170,a1)} L${P(74,a1)} A74 74 0 0 0 ${P(74,a0)} Z' fill='#ffd400' fill-opacity='.08' stroke='#ffd400' stroke-opacity='.5'/>`;
 CIRC.forEach((k,j)=>{const a=(-90+30*j)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),r=(j-i+12)%12;
  [[0,k[0],145,false,tM[r]],[1,k[1],96,true,tm[r]]].forEach(n=>{const minorRing=n[3],on=j==i&&minorRing==mn,x=180+co*n[2],y=180+si*n[2],tag=n[4];
   const fill=on?'#ffd400':tag?'#2a2400':'#1a1a1a',stroke=tag?'#ffd400':'none',R=minorRing?21:25;
   h+=`<g data-j='${j}' data-m='${minorRing?1:0}' style='cursor:pointer'><circle cx='${x}' cy='${y}' r='${R}' fill='${fill}' stroke='${stroke}' stroke-opacity='.7'/><text x='${x}' y='${y+(tag?-1:5)}' text-anchor='middle' font-size='${minorRing?12:15}' font-weight='700' fill='${on?'#000':'#f2f2f2'}'>${n[1]}</text>${tag?`<text x='${x}' y='${y+11}' text-anchor='middle' font-size='9' fill='${on?'#000':'#ffd400'}'>${tag}</text>`:''}</g>`})});
 h+=`<text x='180' y='170' text-anchor='middle' font-size='22' font-weight='800' fill='#f2f2f2'>${d.tn}${mn?' m':''}</text><text x='180' y='190' text-anchor='middle' font-size='12' fill='#8a8a8a'>${sigTxt(sg)}</text></svg>`;
 $('circBig').innerHTML=h+`<div class='mut'>Жёлтый сектор: тоника и два соседа (IV, I, V). Подписи на кружках: ступени этой тональности.</div>`;
 $('circBig').querySelectorAll('g[data-j]').forEach(e=>e.onclick=()=>selCirc(+e.dataset.j,e.dataset.m=='1'));
 const ord=sg>0?['F','C','G','D','A','E','B'].slice(0,sg):['B','E','A','D','G','C','F'].slice(0,-sg);
 const nb=(j,m)=>`<button data-j='${j}' data-m='${m?1:0}'>${m?CIRC[j][1]:CIRC[j][0]}${m?' (минор)':' (мажор)'}</button>`,V=(i+1)%12,IV=(i+11)%12;
 const par=CIRC.findIndex(x=>pcOf(mn?x[0]:x[1].slice(0,-1))==pcOf(d.tn));
 $('circInfo').innerHTML=`<h2>${d.tn} ${mn?'минор (натуральный)':'мажор'}</h2>
 <p>Знаки при ключе: <b>${sigTxt(sg)}</b>${ord.length?' ('+ord.join(' ')+')':''}. Ноты: <b>${d.sc.join(' ')}</b></p>
 <h3>Ступени и аккорды</h3><div class='cgrid'>${d.ch.map((c,k)=>`<div class='cc ${c.f}' data-k='${k}'><div class='r'>${c.r}</div><b>${c.n}</b><div class='nt'>${c.nt.join(' ')}</div><div class='fn'>${FUNC[c.f]}</div></div>`).join('')}</div>
 <div class='mut'>Нажмите на аккорд, чтобы послушать.</div>
 <h3>Типовые последовательности</h3><div class='pg'>${CPG.map((p,k)=>`<button data-p='${k}'>▶ ${p[0]}<small>${p[1].slice(0,6).map(x=>x.n).join(' - ')}${p[1].length>6?' ...':''}</small></button>`).join('')}</div>
 <h3>Соседние тональности</h3><div class='pg'>${nb(V,mn)}${nb(IV,mn)}${nb(i,!mn)}${par>=0?nb(par,!mn):''}</div><div class='mut'>Доминанта (V), субдоминанта (IV), параллельная и одноимённая тональности.</div>
 <div class='row' style='margin-top:12px'><button class='pri' id='cScale'>▶ Сыграть гамму</button><button id='cFret'>Показать на грифе</button><button id='cBack'>Бэкинг в этой тональности</button></div>`;
 $('circInfo').querySelectorAll('.cc').forEach(e=>e.onclick=()=>{const c=AC();c.resume().then(()=>playCh(CCH[+e.dataset.k].m,c.currentTime+.03,1.2))});
 $('circInfo').querySelectorAll('button[data-p]').forEach(e=>e.onclick=()=>{const p=CPG[+e.dataset.p];playProg(p[1],p[2]||1.1)});
 $('circInfo').querySelectorAll('button[data-j]').forEach(e=>e.onclick=()=>selCirc(+e.dataset.j,e.dataset.m=='1'));
 $('cScale').onclick=playScale;$('cFret').onclick=toFret;$('cBack').onclick=()=>{B.key=pcOf(d.tn);B.mode=mn?'min':'maj';show('back')}}
{const t=['settings','Настройки','Микрофон, звук, тюнер, данные',`<circle cx='24' cy='24' r='6'/><path d='M24 4v8M24 36v8M4 24h8M36 24h8M10 10l6 6M32 32l6 6M38 10l-6 6M16 32l-6 6'/>`];HOME.push(t)}
applyCfg();
leds();updM();renderHome();
