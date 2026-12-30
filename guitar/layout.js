STG[5]='3. Гриф: хроматика, CAGED, лады';STG[8]='Разминка';
const VIS_PATH=[0,1,5],VIS_WU=[8],HID=[2,3,4,6,7];
const grp=s=>VIS_WU.includes(s.stage)?'warmup':VIS_PATH.includes(s.stage)?'path':null;
const GL=g=>S.map((s,i)=>i).filter(i=>grp(S[i])==g);
const unl2=i=>{const s=S[i],dn=j=>ST.done[S[j].id];if(s.stage==0)return i==0||dn(i-1);if(s.stage==1)return i==FIRST(1)?S.filter(x=>x.stage==0).every(x=>ST.done[x.id]):dn(i-1);return i==FIRST(s.stage)||dn(i-1)};
{const hb=document.querySelector('header'),p=hb.querySelector('button[data-tab=path]'),l=hb.querySelector('button[data-tab=lesson]');p.textContent='Занятия';if(l)l.remove();
 const w=document.createElement('button');w.dataset.tab='warmup';w.textContent='Разминка';w.onclick=()=>show('warmup');p.after(w)}
{const i=HOME.findIndex(t=>t[0]=='lesson');if(i>=0)HOME.splice(i,1);const p=HOME.find(t=>t[0]=='path');p[1]='Занятия';p[2]='Изучение грифа: ноты, CAGED, хроматика';
 const wi=HOME.findIndex(t=>t[0]=='warmup'),w=HOME.splice(wi,1)[0];w[2]='12-14 минут: беглость и точность пальцев';HOME.splice(1,0,w)}
goTile=function(t){show(t)};
{const ws=document.createElement('section');ws.id='warmup';ws.className='hide';$('stats').after(ws);
 const lb=document.createElement('div');lb.style.margin='0 0 8px';lb.innerHTML=`<button id='lBack'></button>`;$('lesson').insertBefore(lb,$('lesson').firstChild)}
function show(t){tabNow=t;const hl=t=='lesson'?(S[Math.min(ST.cur||0,S.length-1)].stage==8?'warmup':'path'):t;
 document.querySelectorAll('header button[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab==hl));
 ['home','path','warmup','lesson','metro','tuner','circle','back','free','stats','settings'].forEach(x=>$(x).classList.toggle('hide',x!=t));if(t!='tuner')stopRef();
 if(t=='home')renderHome();if(t=='path')renderPath();if(t=='warmup')renderWarmup();if(t=='lesson')renderLesson();if(t=='free')renderFree();if(t=='stats')renderStats();if(t=='metro')updM();if(t=='tuner')renderTuner();if(t=='circle')renderCircle();if(t=='back')renderBack();if(t=='settings')renderSettings();window.scrollTo(0,0)}
function openStep(i){if(!unl2(i)){alert('Сначала пройдите предыдущие шаги.');return}ST.cur=i;save();show('lesson')}
function stepRows(g){let h='',last=-1;const L=GL(g);L.forEach(i=>{const s=S[i];if(g=='path'&&s.stage!=last){last=s.stage;const a=L.filter(j=>S[j].stage==s.stage),d=a.filter(j=>ST.done[S[j].id]).length;h+=`<div class='stage'>${unl2(i)?'':'🔒 '}${STG[s.stage]} <span class='mut'>(${d}/${a.length})</span></div>`}
 const dn=ST.done[s.id],lk=!unl2(i),nxt=!dn&&!lk&&(i==0||ST.done[S[i-1].id]||i==FIRST(s.stage));h+=`<div class='step ${dn?'done':''} ${nxt?'next':''} ${lk?'lock':''}' onclick='openStep(${i})'><div class='badge'>${dn?'✓':lk?'🔒':L.indexOf(i)+1}</div><div class='t' style='flex:1'>${s.title}</div><div class='mut'>${s.min} мин</div></div>`});return h}
function renderPath(){const L=GL('path'),done=L.filter(i=>ST.done[S[i].id]).length,nx=L.find(i=>!ST.done[S[i].id]&&unl2(i));
 $('path').innerHTML=`<div class='card'><div class='row'><h2 style='flex:1'>Занятия</h2><b>${done} / ${L.length}</b></div><div class='bar'><i style='width:${L.length?done/L.length*100:0}%'></i></div>
 <p class='mut'>Сейчас здесь изучение грифа: ноты на струнах, формы CAGED, хроматика и ладовые позиции. Остальные темы появятся позже.</p>${nx!==undefined?`<button class='pri' onclick='openStep(${nx})'>Продолжить: ${S[nx].title}</button>`:'<b>Все шаги пройдены!</b>'}</div>`+stepRows('path')}
function renderWarmup(){const L=GL('warmup'),done=L.filter(i=>ST.done[S[i].id]).length,mins=L.reduce((a,i)=>a+S[i].min,0),nx=L.find(i=>!ST.done[S[i].id]&&unl2(i));
 $('warmup').innerHTML=`<div class='card'><div class='row'><h2 style='flex:1'>Разминка</h2><b>${done} / ${L.length}</b></div><div class='bar'><i style='width:${L.length?done/L.length*100:0}%'></i></div>
 <p class='mut'>${mins} минут: подготовка рук, спайдер, перестановки, лигато, пропуск струн, пентатоника, поиск ноты и заминка. Темп начинайте с 60 BPM и поднимайте на 5 BPM после трёх чистых проходов.</p>
 <div class='row'><button class='pri' id='wuGo'>${nx!==undefined?(done?'Продолжить':'Начать разминку'):'Начать заново'}</button><button id='wuReset'>Сбросить прогресс разминки</button></div></div>`+stepRows('warmup');
 $('wuGo').onclick=()=>openStep(nx!==undefined?nx:L[0]);$('wuReset').onclick=()=>{L.forEach(i=>{delete ST.done[S[i].id];delete ST.pass[S[i].id]});save();renderWarmup()}}
{const o=renderLesson;renderLesson=function(){o();const i=Math.min(ST.cur||0,S.length-1),s=S[i],g=grp(s)||'path',L=GL(g),k=L.indexOf(i);
 $('lStage').textContent=STG[s.stage]+' · шаг '+(k+1)+' из '+L.length;
 $('doneBtn').onclick=()=>{ST.done[s.id]=true;save();const nx=L[k+1];if(nx!==undefined&&unl2(nx)){ST.cur=nx;show('lesson')}else show(g)};
 $('lBack').textContent=g=='warmup'?'← К разминке':'← К занятиям';$('lBack').onclick=()=>show(g)}}
{const o=renderHome;renderHome=function(){o();const g=GL('path'),d=g.filter(i=>ST.done[S[i].id]).length,sp=document.querySelector('#home .hp span'),bi=document.querySelector('#home .hp .bar i');if(sp)sp.textContent=d+' / '+g.length+' шагов';if(bi)bi.style.width=(g.length?d/g.length*100:0)+'%'}}
{const o=renderStats;renderStats=function(){o();HID.forEach(h=>{const n=STG[h];$('stats').querySelectorAll('p').forEach(p=>{if(p.textContent.indexOf(n+':')==0){const b=p.nextElementSibling;if(b&&b.classList.contains('bar'))b.remove();p.remove()}})})}}
renderHome();
