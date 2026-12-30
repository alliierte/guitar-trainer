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
leds();updM();renderHome();
