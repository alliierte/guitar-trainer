STG.push('5. Жанры и лады','6. Гриф и CAGED: глубже','7. Техники игры','8. Композиция');
const GEN=[
['blues','Блюз: блюзовая гамма над шафлом',9,'blues','shuf','maj','Блюз строится на минорной пентатонике с добавленной блюзовой нотой (b5). Играйте короткие фразы, оставляйте паузы, на смене аккорда целитесь в его терцию.',['Сыграй блюзовую гамму вверх и вниз под шафл','Сыграй фразу с подтяжкой и заверши её на корне','Сыграй 12 тактов, начиная фразу на смене аккорда с его аккордового тона']],
['rock','Классик-рок: A миксолидийский',9,'mixolydian','crock','maj','Миксолидийский лад: мажор с b7. Аккорды I-bVII-IV дают узнаваемый рок-звук. Подчёркивайте b7 (G) и играйте риффы на мажорной пентатонике.',['Сыграй A миксолидийский вверх и вниз','Найди b7 и сыграй вокруг неё короткий рифф','Сыграй 4 такта соло, заканчивая фразы на корне']],
['funk','Фанк: A дорийский',9,'dorian','funk','maj','Дорийский лад: минор с натуральной 6-й ступенью (F#). Фанк это ритм: короткие синкопированные фразы на шестнадцатых и паузы.',['Сыграй A дорийский и найди 6-ю ступень F#','Сыграй ритмическую фразу из 3-4 нот на одной позиции','Играй 2 минуты с паузами не меньше доли']],
['jazz','Джаз: ii-V-I и лады по аккордам',0,'major','jazz','maj','В джазе лад меняется вместе с аккордом: m7 - дорийский, 7 - миксолидийский, maj7 - ионийский. Начните с аккордовых тонов 1-3-5-7 каждого аккорда.',['Сыграй арпеджио каждого аккорда в такт','Соедини аккорды через ближайшую ноту (воздушная нота)','Сыграй квадрат, целясь в терцию каждого аккорда']],
['pop','Поп: мажорная гамма над I-V-vi-IV',0,'major','pop','maj','Самая частая поп-последовательность. Мелодия строится на мажорной гамме и пентатонике, фразы по 2 такта: вопрос и ответ.',['Сыграй мелодию из 4 нот на каждый аккорд','Сыграй вопрос (2 такта) и ответ (2 такта)','Заверши последнюю фразу на корне']],
['reggae','Регги: G миксолидийский',7,'mixolydian','reggae','maj','Регги держится на паузах и синкопе. Гитара играет на слабых долях, соло строится на простых мелодичных фразах миксолидийского лада.',['Сыграй фразу из 3 нот, начиная на слабой доле','Оставь после каждой фразы паузу в 1 долю','Сыграй мелодию с повторами и сдвигом на аккорд IV']],
['metal','Метал: E фригийский',4,'phrygian','metal','maj','Фригийский лад: минор с b2 (F над E). Тяжёлый звук даёт малая секунда: сыграйте её на низких струнах с глушением ладонью.',['Сыграй E фригийский вверх и вниз','Сыграй рифф E-E-F-E на низкой струне с глушением','Сыграй 4 такта, подчёркивая b2']],
['ballad','Баллада и фламенко: A гармонический минор',9,'hmin','ballad','maj','Андалузская каденция i-bVII-bVI-V. Гармонический минор даёт характерный интервал между 6-й и 7-й ступенями (F и G#).',['Сыграй A гармонический минор и найди G#','Сыграй мелодию над Am-G-F, а на E подчеркни G#','Сыграй медленную фразу с вибрато на длинных нотах']]];
GEN.forEach(g=>{TASKS['x_'+g[0]]=g[7];add({stage:4,kind:'x_'+g[0],t:'jam',title:g[1],key:g[2],scale:g[3],gen:{style:g[4],mode:g[5]},desc:g[6],bpm:BST[g[4]].bpm,min:15})});
const KN=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
[0,1,2,3,4,5].forEach(i=>{const k=OPEN[i]%12;TASKS['x_chr'+i]=['Проиграй хроматику вверх, называя каждую ноту','Найди эти же ноты на соседней струне'];add({stage:5,kind:'x_chr'+i,title:'Хроматика на струне '+SN[i]+': 12 нот подряд',key:k,scale:'chrom',str:i,bpm:60,min:5,desc:'Проиграй все 12 нот от открытой струны до 12-го лада и назови каждую.'})});
[5,10,3,8,1,11].forEach(k=>{TASKS['x_cg'+k]=['Проиграй 5 форм подряд снизу вверх и обратно','Назови аккорд каждой формы (C A G E D) и найди корни','Сыграй арпеджио аккорда в каждой форме'];add({stage:5,kind:'x_cg'+k,title:'CAGED: 5 форм в '+KN[k]+' мажоре',key:k,scale:'major',chord:true,bpm:60,desc:'Пять форм аккорда покрывают весь гриф. Свяжи их между собой через общие ноты.'})});
[9,4,2,11,7].forEach(k=>{TASKS['x_cm'+k]=['Проиграй 5 позиций минорной гаммы снизу вверх и обратно','Найди все корни и аккордовые тоны (1 b3 5)'];add({stage:5,kind:'x_cm'+k,title:'CAGED: 5 позиций '+KN[k]+' минора',key:k,scale:'aeolian',chord:true,bpm:60,desc:'Натуральный минор в пяти позициях. Параллельная мажорная тональность находится на 3 лада выше.'})});
['dorian','phrygian','lydian','mixolydian','aeolian','locrian'].forEach(m=>{TASKS['x_pm'+m]=['Сыграй лад вверх и вниз над дроном','Найди характерную ноту и сыграй вокруг неё фразу'];add({stage:5,kind:'x_pm'+m,title:'Параллельные лады: C '+SC[m].n.toLowerCase(),key:0,scale:m,drone:true,bpm:60,min:8,desc:'Одна тоника C - разные лады. '+(SC[m].ch||'')})});
const TECH=[
['hammer','Hammer-on: лигато вверх',[[2,5],[2,7,'h'],[2,5],[2,7,'h'],[3,5],[3,7,'h'],[3,5],[3,7,'h']],'seq','Ударь по первой ноте медиатором, затем резко «ударь» палец по струне над ладом: вторая нота звучит без нового удара. Палец опускай сверху и точно за металлом.',['Играй медленно, каждая нота звучит ровно по громкости','Следи, чтобы вторая нота была не тише первой']],
['pull','Pull-off: лигато вниз',[[3,7],[3,5,'p'],[3,7],[3,5,'p'],[4,8],[4,5,'p'],[4,8],[4,5,'p']],'seq','Поставь оба пальца, ударь верхнюю ноту, затем «сорви» палец вниз и в сторону: нижняя нота звучит без нового удара.',['Срывай палец, чуть цепляя струну вниз','Оба пальца стоят на ладах заранее']],
['trill','Трель: hammer-on и pull-off подряд',[[3,5],[3,7,'h'],[3,5,'p'],[3,7,'h'],[3,5,'p'],[3,7,'h'],[3,5,'p'],[3,5]],'seq','Одним ударом сыграй несколько нот: чередуй hammer-on и pull-off, не отпуская первый палец.',['Начинай медленно и ускоряйся','Держи кисть расслабленной']],
['legato','Легато-пассаж по пентатонике',[[0,5],[0,8,'h'],[1,5],[1,7,'h'],[2,5],[2,7,'h'],[3,5],[3,7,'h'],[4,5],[4,8,'h'],[5,5],[5,8,'h'],[5,5,'p'],[4,8],[4,5,'p'],[3,7],[3,5,'p'],[2,7],[2,5,'p'],[1,7],[1,5,'p'],[0,8],[0,5,'p']],'seq','Одна позиция Am-пентатоники: на каждой струне бей только первую ноту, вторую играй лигато.',['Играй ровно, без акцентов','Ускоряй темп по 5 BPM']],
['slide','Slide: короткие скольжения',[[3,5],[3,7,'/'],[3,5],[3,7,'/'],[4,5],[4,8,'/'],[4,5],[4,8,'/']],'seq','Ударь первую ноту и, не отпуская давление, проведи палец к следующему ладу. Скользи ровно и останавливайся точно на ладу.',['Давление пальца постоянно','Остановись точно на целевом ладу']],
['slidelong','Slide: длинное скольжение',[[2,5],[2,12,'/'],[2,5],[2,12,'/'],[3,5],[3,12,'/']],'seq','Скольжение на 7 ладов вверх по одной струне. Играй с вибрато на последней ноте.',['Скользи за 1 долю','Не отпускай струну от грифа']],
['bendhalf','Bend на полтона',[[4,8],[4,8,'b',3,1],[4,8]],'bend','Ударь ноту и подтяни струну пальцами вверх так, чтобы звук поднялся на полтона. Подтягивай третьим пальцем с поддержкой первого и второго.',['Цель: +100 центов','Не подтягивай выше цели']],
['bendfull','Bend на тон',[[3,7],[3,7,'b',3,2],[3,7]],'bend','Классическая подтяжка на целый тон: звук поднимается на 2 лада. Ориентируйся на ноту, которую хочешь получить, послушав её заранее.',['Цель: +200 центов','Подтягивай плавно, не рывком']],
['bendrel','Bend и возврат (release)',[[3,7],[3,7,'br',4,2],[3,7]],'bendrel','Подтяни на тон, дай звуку прозвучать и плавно верни струну в исходное положение.',['Сначала подтяжка, потом плавный возврат','Возврат должен быть контролируемым']],
['vib','Вибрато',[[4,8,'~',6]],'vib','Вибрато делается небольшими колебаниями струны вверх-вниз (рука-вибрато). Раскачивай ровно, примерно 5 раз в секунду, лучше всего на длинной ноте.',['Держи ноту 3 секунды','Амплитуда около 20-40 центов']],
['harm','Натуральные флажолеты (12 лад)',[[0,12,'H'],[1,12,'H'],[2,12,'H'],[3,12,'H'],[4,12,'H'],[5,12,'H']],'seq','Слегка коснись струны над 12-м ладом (не прижимая) и ударь. Сразу убери палец.',['Касайся прямо над металлом лада','Звучит на октаву выше открытой струны']],
['pm','Palm mute (глушение ладонью)',null,'self','Положи ребро ладони на струны у подставки и играй низкие ноты. Звук становится коротким и плотным.',['Сыграй 8 восьмых на открытой E (6-я) с глушением','Сыграй те же восьмые без глушения и сравни','Чередуй 2 такта с глушением и 2 без']],
['ghost','Мёртвые ноты (ghost notes) и ритм',null,'self','Слегка касайся струн левой рукой без нажатия и бей правой: получается перкуссионный звук. Основа фанка.',['Сыграй 16 шестнадцатых: чередуй мёртвые ноты и аккорд','Выдели доли 1 и 3 акцентом','Попробуй под бэкингом Фанк']]];
TECH.forEach(t=>{TASKS['x_'+t[0]]=t[5];const o={stage:6,kind:'x_'+t[0],t:t[3]=='bendrel'?'bend':t[3],title:t[1],key:9,scale:'pmin',bpm:60,min:6,desc:t[4],tips:t[5],tab:t[2]};if(t[2])o.ex=t[2];if(t[3]=='bend')o.tc=t[0]=='bendhalf'?100:200;if(t[3]=='bendrel'){o.tc=200;o.rel=1}if(t[0]=='harm')o.scale='chrom';add(o)});
const COMP=[
['motif','Мотив: 3-4 ноты с характерным ритмом',['Придумай мотив из 3-4 нот в A минорной пентатонике','Запомни ритм и сыграй мотив 3 раза подряд','Сыграй мотив с другой ноты (секвенция)'],'Мотив это маленькая музыкальная идея. Хороший мотив легко напеть и запомнить: у него ясный ритм и контур (вверх, вниз, повтор).'],
['callresp','Вопрос и ответ (call and response)',['Сыграй фразу из 2 тактов (вопрос) на любой лад','Ответь 2 тактами: та же ритмика, но другая концовка','Вопрос заканчивай на неустойчивой ноте, ответ на корне'],'Вопрос заканчивается напряжением (2, 4, 6 ступени), ответ разрешается на устойчивой ноте (1, 3, 5).'],
['develop','Развитие мотива',['Повтор: сыграй мотив 2 раза','Секвенция: сдвинь мотив на ступень вверх','Ритмическая вариация: измени длительности','Инверсия: сыграй мотив в обратном направлении'],'Из одного мотива получается целое соло: повторяй, сдвигай, меняй ритм и направление.'],
['ctone','Аккордовые тоны на смене аккорда',['Включи бэкинг и сыграй 20 нот над ним','Следи, чтобы нота на сильной доле была в текущем аккорде','Наберись точности не менее 70%'],'На смене аккорда играйте его тон (1-3-5-7): мелодия сразу «сидит» в гармонии.'],
['form','Форма соло: A-A2-B-A',['Сочини 4 фразы по 2 такта: A, A2 (вариация), B (контраст), A (возврат)','Сыграй форму под бэкингом без остановок','Добавь динамику: тихо в начале, громче в B'],'Классическая форма песни. Повтор даёт узнаваемость, контраст B даёт интерес.'],
['riff','Сочини рифф в фригийском ладу',['Сочини рифф на 2 такта на низких струнах E','Используй b2 хотя бы один раз','Сыграй рифф с глушением и затем с открытыми нотами'],'Рифф это короткая повторяющаяся фраза. Сначала ритм, потом ноты.'],
['chords','Партия для 4 аккордов: аккорды + арпеджио + мелодия',['Выбери 4 аккорда (например C G Am F)','Сыграй аккорды ритмично 4 такта','Сыграй арпеджио тех же аккордов','Добавь мелодию на пентатонике поверх'],'Три слоя: ритм (аккорды), движение (арпеджио), мелодия. Запиши каждый на телефон и послушай.'],
['final','Финальный проект: пьеса из 16 тактов',['Выбери жанр, тональность, лад и бэкинг','Сочини 4 фразы по 4 такта: тема, развитие, кульминация, финал','Запиши исполнение на телефон','Сыграй без остановок и ошибок'],'Собери всё вместе: лад, жанр, мотив, форму и технику.']];
COMP.forEach(c=>{TASKS['x_'+c[0]]=c[2];add({stage:7,kind:'x_'+c[0],t:c[0]=='ctone'?'ctone':'self',title:c[1],key:9,scale:'pmin',bpm:80,min:15,desc:c[3],gen:c[0]=='ctone'?{style:'shuf',mode:'maj'}:undefined})});
{const o=mkTest;mkTest=function(s){
 if(s.t=='self')return {type:'self'};if(s.t=='jam')return {type:'jam',goal:30,ok:0,total:0};if(s.t=='ctone')return {type:'ctone',goal:20,ok:0,total:0};
 if(s.t=='bend')return {type:'bend',tc:s.tc,rel:!!s.rel,q:0,h:[]};if(s.t=='vib')return {type:'vib',h:[],q:0};
 if(s.t=='seq')return {type:'seq',seq:s.ex.map(e=>OPEN[e[0]]+e[1]),idx:0};return o(s)}}
{const o=progUI;progUI=function(){if(T&&['bend','vib','self'].includes(T.type)){$('prog').textContent='';return}o()}}
{const o=tgtUI;tgtUI=function(){if(T&&T.run&&T.type=='bend'){$('tgt').textContent=T.tc==100?'Bend: +1/2 тона':'Bend: +1 тон';return}if(T&&T.run&&T.type=='vib'){$('tgt').textContent='Вибрато';return}if(T&&T.run&&T.type=='ctone'){$('tgt').textContent=B.on?'Аккорд: '+bChords()[B.bar%pg().length]:'Включите бэкинг';return}o()}}
{const o=$('tstBtn').onclick;$('tstBtn').onclick=function(){const s=cur&&cur.id&&S.find(x=>x.id==cur.id);if(!s||!s.t)return o.call(this);
 T=mkTest(s);T.run=true;if(s.t=='self'){passed();return}
 if(!mic){setV('Сначала включите микрофон','bad');T.run=false;return}
 if(s.t=='ctone'&&!B.on){setV('Сначала включите бэкинг','bad');T.run=false;return}
 setV(s.t=='bend'?'Сыграйте ноту и подтяните':s.t=='vib'?'Сыграйте длинную ноту с вибрато':'Играйте…','');progUI();tgtUI();redraw()}}
{const o=judge;judge=function(m){if(T&&T.run&&T.type=='ctone'){const P=pg(),ch=P[B.bar%P.length],pcs=CT[ch[1]].map(x=>(B.key+ch[0]+x)%12),pc=((m%12)+12)%12,ok=pcs.includes(pc);T.total++;if(ok)T.ok++;
 setV(ok?'✓ Аккордовый тон':'✗ Не из аккорда '+bNm(B.key+ch[0])+ch[1],ok?'ok':'bad');$('prog').textContent='Попаданий: '+T.ok+' из '+T.goal+' · точность '+Math.round(T.ok/T.total*100)+'% (нужно 70%)';tgtUI();if(T.ok>=T.goal&&T.ok/T.total>=.7)passed();return}o(m)}}
function bendFrame(f){const tc=T.tc;
 if(f<0){T.q++;if(T.q>8&&!T.up){T.base=null;T.h=[];$('cm').style.left='0%'}return}T.q=0;
 if(!T.base){T.h.push(f);if(T.h.length>4)T.h.shift();if(T.h.length==4&&Math.max(...T.h)/Math.min(...T.h)<1.015){T.base=T.h.reduce((a,b)=>a+b)/4;T.hit=0;T.up=false;T.peak=0;setV('Теперь подтяните: цель +'+tc+' центов','')}return}
 const c=1200*Math.log2(f/T.base);if(Math.abs(c)>1500)return;T.peak=Math.max(T.peak,c);$('cm').style.left=Math.max(0,Math.min(100,c/(tc*1.5)*100))+'%';$('det').textContent=(c>0?'+':'')+Math.round(c)+' ц';
 if(!T.up){if(c>=tc-30&&c<=tc+60){T.hit++;if(T.hit>=3){T.up=true;if(!T.rel){passed();return}setV('✓ Есть! Теперь плавно верните струну','ok')}}else{T.hit=0;setV(c>tc+60?'Слишком высоко: '+Math.round(c)+' ц':'Подтяните ещё: '+Math.round(c)+' из '+tc+' ц',c>tc+60?'bad':'')}}
 else if(T.rel&&c<=40){passed()}}
function vibFrame(f){if(f<0){T.q++;if(T.q>8)T.h=[];return}T.q=0;T.h.push(f);if(T.h.length>22)T.h.shift();if(T.h.length<18)return;
 const mean=T.h.reduce((a,b)=>a+b)/T.h.length,cs=T.h.map(x=>1200*Math.log2(x/mean)),pp=Math.max(...cs)-Math.min(...cs);let zc=0;for(let i=1;i<cs.length;i++)if(cs[i]*cs[i-1]<0)zc++;
 $('det').textContent='размах '+Math.round(pp)+' ц';if(pp>=18&&pp<=150&&zc>=4){passed()}else setV(pp<18?'Раскачивайте струну сильнее':'Колебания пока нерегулярные','')}
{const o=lessonFrame;lessonFrame=function(f){if(T&&T.run&&T.type=='bend'){bendFrame(f);return}if(T&&T.run&&T.type=='vib'){vibFrame(f);return}o(f)}}
function pbx(c,buf,t,v,r0,r1,tg,dest,lfo,back){const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.playbackRate.setValueAtTime(r0,t);if(r1!=r0){s.playbackRate.linearRampToValueAtTime(r1,t+tg);if(back)s.playbackRate.linearRampToValueAtTime(r0,t+tg*2.5)}g.gain.value=v;s.connect(g);g.connect(dest);
 if(lfo){const o=c.createOscillator(),lg=c.createGain();o.frequency.value=5.5;lg.gain.value=35;o.connect(lg);lg.connect(s.detune);o.start(t);o.stop(t+2)}s.start(t)}
function playEx(ex,bpm){const c=AC();c.resume().then(()=>{const d=c.createGain();d.gain.value=.8;d.connect(c.destination);let t=c.currentTime+.1;const sp=60/bpm/2;
 ex.forEach((e,i)=>{const m=OPEN[e[0]]+e[1],tk=e[2],len=(e[3]||1)*sp,o=ens(c,m,'g'),R=o.rate,sm=Math.pow(2,(e[4]||2)/12);
  if(tk=='h'||tk=='p')pbx(c,o.b,t,.5,R,R,0,d);
  else if(tk=='/'){const pm=OPEN[ex[i-1][0]]+ex[i-1][1];pbx(c,o.b,t,.7,R*Math.pow(2,(pm-m)/12),R,Math.min(.18,len*.8),d)}
  else if(tk=='b')pbx(c,o.b,t,.8,R,R*sm,len*.5,d);else if(tk=='br')pbx(c,o.b,t,.8,R,R*sm,len*.3,d,0,1);
  else if(tk=='~')pbx(c,o.b,t,.8,R,R,0,d,1);else pbx(c,o.b,t,.8,R,R,0,d);t+=len})})}
const NL=String.fromCharCode(10);
function tabOf(ex){const nm=['E','A','D','G','B','e'],L=nm.map(n=>n+'|');
 ex.forEach((e,i)=>{const t=e[2],lg=t=='h'||t=='p'||t=='/',att=i>0&&ex[i-1][0]==e[0]&&lg,tok=lg?t+e[1]:t=='H'?'<'+e[1]+'>':e[1]+(t=='b'?'b':t=='br'?'br':t=='~'?'~':''),sep=att?'':'--';
  for(let s=0;s<6;s++)L[s]+=s==e[0]?sep+tok:'-'.repeat(sep.length+tok.length)});return L.reverse().map(x=>x+'--|').join(NL)}
const xc=document.createElement('div');xc.className='card hide';xc.id='xCard';$('fbCard').after(xc);
function xBack(g,key){const s=BST[g.style];B.style=g.style;B.mode=g.mode||'maj';B.key=key;B.bpm=s.bpm;if(B.on)bStop();bPlay()}
{const o=renderLesson;renderLesson=function(){o();const s=S[Math.min(ST.cur||0,S.length-1)];
 if(s.stage>=4&&s.desc)$('lDesc').textContent=s.desc+' Темп: '+s.bpm+' BPM, время: '+s.min+' мин.';
 let h='';
 if(s.gen){const bs=BST[s.gen.style];B.style=s.gen.style;B.mode=s.gen.mode||'maj';B.key=s.key;B.bpm=bs.bpm;
  h+=`<h3>Бэкинг: ${bs.n}</h3><p>Тональность ${bNm(s.key)}, аккорды: <b>${bChords().join(' ')}</b>. Гамма: <b>${SC[s.scale].n.toLowerCase()}</b>.</p><p class='mut'>${bs.info}</p><div class='row'><button class='pri' id='xBk'>▶ Включить бэкинг</button><button id='xBs'>■ Стоп</button></div>`}
 if(s.tab)h+=`<h3>Упражнение</h3><pre style='overflow-x:auto;color:var(--acc);margin:6px 0'>${tabOf(s.tab)}</pre><div class='row'><button class='pri' id='xPl'>▶ Послушать</button></div><p class='mut'>h = hammer-on, p = pull-off, / = slide, b = bend, ~ = вибрато, &lt;12&gt; = флажолет. Приложение проверяет высоту нот, а не способ извлечения звука.</p>`;
 if(s.tips)h+=`<ul class='mut'>${s.tips.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 xc.innerHTML=h;xc.classList.toggle('hide',!h);
 if($('xBk')){$('xBk').onclick=()=>xBack(s.gen,s.key);$('xBs').onclick=()=>{if(B.on)bStop()}}
 if($('xPl'))$('xPl').onclick=()=>playEx(s.tab,s.bpm+20);
 if(s.t=='self')$('tstBtn').textContent='Я выполнил(а)'}}
const FIRST=st=>S.findIndex(x=>x.stage==st);
const unl=i=>{const s=S[i];if(s.stage<4){const f=S.findIndex(x=>x.stage<4&&!ST.done[x.id]);return f<0||i<=f}return i==FIRST(s.stage)||ST.done[S[i-1].id]};
function openStep(i){if(!unl(i)){alert('Сначала пройдите предыдущие шаги этого раздела.');return}ST.cur=i;save();show('lesson')}
function renderPath(){const done=S.filter(s=>ST.done[s.id]).length,nx=nextIdx();
 let h=`<div class='card'><div class='row'><h2 style='flex:1'>Пошаговый путь</h2><b>${done} / ${S.length}</b></div><div class='bar'><i style='width:${done/S.length*100}%'></i></div>
 <p class='mut'>Разделы 1-4 проходятся по порядку. Разделы 5-8 (жанры, гриф, техники, композиция) открыты сразу, внутри каждого шаги идут по порядку.</p>${nx<S.length?`<button class='pri' onclick='openStep(${nx})'>Продолжить: ${S[nx].title}</button>`:'<b>Все шаги пройдены!</b>'}</div>`;
 let last=-1;S.forEach((s,i)=>{if(s.stage!=last){last=s.stage;const a=S.filter(x=>x.stage==s.stage),d=a.filter(x=>ST.done[x.id]).length;h+=`<div class='stage'>${unl(i)?'':'🔒 '}${STG[s.stage]} <span class='mut'>(${d}/${a.length})</span></div>`}
  const dn=ST.done[s.id],lk=!unl(i),nxt=!dn&&!lk&&(i==0||S[i-1].stage!=s.stage||ST.done[S[i-1].id]);h+=`<div class='step ${dn?'done':''} ${nxt?'next':''} ${lk?'lock':''}' onclick='openStep(${i})'><div class='badge'>${dn?'✓':lk?'🔒':i+1}</div><div class='t' style='flex:1'>${s.title}</div><div class='mut'>${s.min} мин</div></div>`});
 $('path').innerHTML=h}
renderHome();
