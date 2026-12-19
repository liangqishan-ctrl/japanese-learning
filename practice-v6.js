'use strict';
const $=s=>document.querySelector(s);
const querySeason=new URLSearchParams(location.search).get('season');
const COURSES={1:COURSE1,2:COURSE2,3:COURSE3,4:COURSE4};
const SEASON_NAMES={1:'一',2:'二',3:'三',4:'四'};
const PHASES={1:['基础起步','生活展开','场景进阶'],2:['听清变化','连接信息','综合理解'],3:['细节辨别','场景串联','综合巩固'],4:['生活应用','对话理解','综合挑战']};
const HINTS={1:'从第一声「こんにちは」开始。',2:'多听一句，抓住真正的答案。',3:'听清前后关系，连接生活细节。',4:'在短对话中，找到需要的信息。'};
let rememberedSeason='3';try{rememberedSeason=localStorage.getItem('n5-active-season')||'3'}catch{}
let season=Object.hasOwn(COURSES,querySeason)?Number(querySeason):Object.hasOwn(COURSES,rememberedSeason)?Number(rememberedSeason):3;
let COURSE=COURSES[season],lesson=0,answers={},reviewMode=false,playing=null;
function storageKey(){return season===1?'n5-listen-v1':'n5-listen-season'+season+'-v1'}
function restore(){let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey())||'{}')||{}}catch{}lesson=Number.isInteger(saved.lesson)&&saved.lesson>=0&&saved.lesson<COURSE.length?saved.lesson:0;answers=saved.answers&&typeof saved.answers==='object'&&!Array.isArray(saved.answers)?saved.answers:{};for(const k of Object.keys(answers)){if(!/^\d+-\d+$/.test(k)||!Number.isInteger(answers[k])||answers[k]<0||answers[k]>3)delete answers[k]}}
restore();
function persist(){try{localStorage.setItem(storageKey(),JSON.stringify({lesson,answers}));localStorage.setItem('n5-active-season',String(season))}catch{toast('浏览器无法保存进度，本次仍可练习')}}
function switchSeason(value){stop();persist();season=Object.hasOwn(COURSES,value)?Number(value):3;COURSE=COURSES[season];restore();reviewMode=false;reviewSession=[];reviewAnswers={};persist();const url=new URL(location.href);url.searchParams.set('season',season);history.replaceState(null,'',url);render();}
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
function key(l,q){return l+'-'+q}function isAnswered(l,q){return Number.isInteger(answers[key(l,q)])}function score(l){return COURSE[l].questions.reduce((n,q,j)=>n+(answers[key(l,j)]===q.answer?20:0),0)}function complete(l){return COURSE[l].questions.every((q,j)=>isAnswered(l,j))}
const builtInRoot=location.hostname.endsWith(".github.io")?"https://bob-n5-listening-30.wyseyonas.chatgpt.site/audio-main-v6/":"audio-main-v6/";
let player=null;
function prepareAudioSession(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}}
function audioMessage(message){$('#audioNote').textContent=message;}
function stop(){
 const p=player;player=null;playing=null;
 if(p){
  clearTimeout(p.timer);p.media.onplaying=p.media.onended=p.media.onerror=p.media.onwaiting=null;
  p.media.pause();p.media.removeAttribute('src');p.media.load();
  p.button.classList.remove('playing');
  p.button.querySelector('.play-label').textContent=p.button.id==='testAudio'?'日语试音':'播放听力';
  p.button.setAttribute('aria-pressed','false');
 }
}
function playClip(stem,b){
 const same=playing===b;stop();
 if(same){audioMessage('已停止，可以重新播放。');return;}
 prepareAudioSession();
 const m=new Audio();m.preload='none';m.setAttribute('playsinline','');m.src=builtInRoot+stem+'-s.mp3';m.playbackRate=Number($('#rate').value);
 m.preservesPitch=true;const p={media:m,button:b};player=p;playing=b;
 b.classList.add('playing');b.querySelector('.play-label').textContent='正在加载';b.setAttribute('aria-pressed','true');
 audioMessage('正在加载听力音频。');
 const fail=()=>{if(player!==p)return;stop();audioMessage('音频没有加载成功，请检查网络后再点播放。');toast('音频暂未播放，请重试');};
 const wait=()=>{if(player!==p)return;clearTimeout(p.timer);p.timer=setTimeout(fail,15000);};
 m.onwaiting=wait;m.onerror=fail;wait();
 m.onplaying=()=>{if(player!==p)return;clearTimeout(p.timer);b.querySelector('.play-label').textContent='停止播放';audioMessage('正在播放。再次点击可停止。');};
 m.onended=()=>{if(player!==p)return;stop();audioMessage('播放完毕，可再听一次。');};
 // Start inside a real click to preserve mobile playback activation.
 try{const promise=m.play();if(promise?.catch)promise.catch(fail);}catch{fail();}
}
function clipId(li,qi){return 's'+season+'-'+String(li+1).padStart(2,'0')+'-'+(qi+1);}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('已复制日语原文')}catch{const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.top='0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();toast(ok?'已复制日语原文':'复制失败，请展开原文并长按复制')}}
function items(){return reviewMode?COURSE.flatMap((l,li)=>l.questions.map((q,qi)=>({q,li,qi}))).filter(({q,li,qi})=>isAnswered(li,qi)&&answers[key(li,qi)]!==q.answer):COURSE[lesson].questions.map((q,qi)=>({q,li:lesson,qi}))}
let reviewSession=[];let reviewAnswers={};function renderCard({q,li,qi},index){const id=key(li,qi),a=reviewMode?reviewAnswers[id]:answers[id],answered=Number.isInteger(a);const card=document.createElement('article');card.className='question';card.id='q-'+id;card.innerHTML=`<div class="q-top"><span class="q-no"><b>${String(index+1).padStart(2,'0')}</b> / ${reviewMode?reviewSession.length:'05'}</span><span class="tag">${reviewMode?'第'+SEASON_NAMES[season]+'季 第'+(li+1)+'期 · ':''}听力理解</span></div><div class="audio-actions"><button class="play" aria-pressed="false" aria-label="播放第${index+1}题日语听力"><span>▶</span><span class="play-label">播放听力</span></button><button class="copy" aria-label="复制第${index+1}题日语原文">▣ 复制</button></div><h3 lang="ja">${q.question}</h3><div class="options"></div><div class="feedback" aria-live="polite"></div><details class="transcript"><summary>${answered?'查看原文 · 对照跟读':'显示原文（听完再看）'}</summary><p lang="ja">${q.text}</p></details>`;card.querySelector('.play').onclick=e=>playClip(clipId(li,qi),e.currentTarget);card.querySelector('.copy').onclick=()=>copy(q.text);q.options.forEach((o,i)=>{const b=document.createElement('button');b.className='option';b.innerHTML=`<i>${'ABCD'[i]}</i><span lang="ja">${o}</span>`;b.disabled=answered;if(answered){if(i===q.answer)b.classList.add('correct');else if(i===a)b.classList.add('incorrect')}b.onclick=()=>{if(reviewMode){reviewAnswers[id]=i}else{if(isAnswered(li,qi))return;answers[id]=i;persist()}stop();const replacement=renderCard({q,li,qi},index);card.replaceWith(replacement);updateStats();updateResult();};card.querySelector('.options').append(b)});if(answered){const f=card.querySelector('.feedback');f.classList.toggle('wrong',a!==q.answer);f.textContent=(a===q.answer?'✓ 答对了！':'再听一次 · 正确答案 '+ 'ABCD'[q.answer]+'。')+' '+q.explanation}return card}
function renderMenu(){const box=$('#lessons');box.replaceChildren();COURSE.forEach((l,i)=>{if(i%10===0){const g=document.createElement('div');g.className='group';g.textContent=['01—10','11—20','21—30'][i/10]+'  '+PHASES[season][i/10];box.append(g)}const b=document.createElement('button');b.className='lesson-link'+(!reviewMode&&i===lesson?' active':'');b.setAttribute('aria-current',!reviewMode&&i===lesson?'page':'false');b.innerHTML=`<span class="num">${String(i+1).padStart(2,'0')}</span><span>${l.title}</span><span class="mark">${complete(i)?score(i)+'分':''}</span>`;b.onclick=()=>go(i);box.append(b)})}
function updateStats(){const finished=COURSE.map((_,i)=>i).filter(complete);$('#done').textContent=finished.length;$('#average').textContent=finished.length?Math.round(finished.reduce((s,l)=>s+score(l),0)/finished.length):'—';$('#wrongCount').textContent=COURSE.reduce((n,l,i)=>n+l.questions.filter((q,j)=>isAnswered(i,j)&&answers[key(i,j)]!==q.answer).length,0);if(!reviewMode){$('#progress').innerHTML=COURSE[lesson].questions.map((_,i)=>`<span class="${isAnswered(lesson,i)?'answered':''}"></span>`).join('');$('#progress').setAttribute('aria-label',`已完成${COURSE[lesson].questions.filter((_,i)=>isAnswered(lesson,i)).length}题，共5题`)}else{$('#progress').innerHTML=''}renderMenu()}
function updateResult(){const box=$('#result');box.replaceChildren();if(reviewMode){if(reviewSession.length&&reviewSession.every(({li,qi})=>Number.isInteger(reviewAnswers[key(li,qi)]))){const correct=reviewSession.filter(({q,li,qi})=>reviewAnswers[key(li,qi)]===q.answer).length;box.innerHTML=`<div class="result"><h3>本轮错题复习完成</h3><strong>${correct} / ${reviewSession.length}</strong><p>复习不更改首次练习成绩。想更新本期成绩，请进入原课程重新练习。</p><button class="primary" id="backCourse">返回课程</button></div>`;$('#backCourse').onclick=()=>go(lesson)}return}if(complete(lesson)){const s=score(lesson);box.innerHTML=`<div class="result"><div class="eyebrow">LESSON COMPLETE</div><strong>${s}<small style="font-size:15px"> / 100</small></strong><h3>${s===100?'这一期，全部听懂了！':s>=60?'继续保持，多听一遍。':'再听一遍，把细节找回来。'}</h3><p>答对 ${s/20} / 5 题 · 每题20分 · 当前浏览器已记录</p><button class="primary" id="again">再练一次</button></div>`;$('#again').onclick=resetLesson}}
function render(){stop();audioMessage('统一使用内置日语音频，不需要下载系统语音。');$('#season').value=String(season);$('#seasonName').textContent='第'+SEASON_NAMES[season]+'季 · 30期';$('#seasonHint').textContent=HINTS[season];$('#title').textContent=reviewMode?'把没听清的，再听一遍':COURSE[lesson].title;$('#phase').textContent=reviewMode?'REVIEW / 错题复习':`第${SEASON_NAMES[season]}季 · ${PHASES[season][Math.floor(lesson/10)]} / LESSON ${String(lesson+1).padStart(2,'0')}`;$('#subtitle').textContent=reviewMode?'复习单独计数，不改动原课程成绩。':'先听语音，再选答案。每题20分，首次选择计分。';$('#questions').replaceChildren();const list=reviewMode?reviewSession:items();list.forEach((x,i)=>$('#questions').append(renderCard(x,i)));if(reviewMode&&!list.length)$('#questions').innerHTML='<div class="empty">目前没有错题。<br>选一期课程，开始听力练习吧。</div>';$('#prev').disabled=reviewMode||lesson===0;$('#next').disabled=reviewMode||lesson===29;$('#reset').textContent=reviewMode?'返回课程':'重新练习';updateStats();updateResult()}
function go(i){if(i<0||i>=COURSE.length)return;lesson=i;reviewMode=false;persist();closeLibrary();render();$('#title').focus({preventScroll:true});$('#practice').scrollIntoView({behavior:'auto',block:'start'})}
function resetLesson(){if(reviewMode){go(lesson);return}if(COURSE[lesson].questions.some((_,j)=>isAnswered(lesson,j))&&!confirm('重新练习将清除本期5题的作答记录，其他期保持不变。继续吗？'))return;for(let j=0;j<5;j++)delete answers[key(lesson,j)];persist();render()}
function closeLibrary(focus=false){$('#sidebar').classList.remove('open');$('#library').setAttribute('aria-expanded','false');if(focus)$('#library').focus();}
$('#library').onclick=()=>{if($('#sidebar').classList.contains('open')){closeLibrary(true);return;}$('#sidebar').classList.add('open');$('#library').setAttribute('aria-expanded','true');$('#closeMenu').focus();};
$('#closeMenu').onclick=()=>closeLibrary(true);
$('#prev').onclick=()=>go(lesson-1);
$('#next').onclick=()=>go(lesson+1);
$('#reset').onclick=resetLesson;
$('#review').onclick=()=>{closeLibrary();reviewMode=true;reviewSession=items();reviewAnswers={};render();$('#title').focus({preventScroll:true});$('#practice').scrollIntoView({behavior:'auto'});};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sidebar').classList.contains('open'))closeLibrary(true);});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
window.addEventListener('pagehide',stop);
$('#rate').onchange=()=>{if(player)player.media.playbackRate=Number($('#rate').value);};
$('#testAudio').onclick=e=>playClip('preview',e.currentTarget);
$('#season').onchange=e=>switchSeason(e.target.value);
render();
