'use strict';
(() => {
 const cats=Object.freeze({all:'全部',vocab:'N4 词汇',contrast:'易混辨析',media:'影音资料'});
 const help={vocab:'按词类缩小范围。展开卡片可查看释义和用法。',contrast:'把容易混淆的词放在一起对照。',media:'按听力、会话等主题整理的原有影音链接。'};
 const get=id=>document.getElementById(id);
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const input=get('q'),list=get('entries'),pos=get('pos'),message=get('message');
 if(typeof studyNotes==='undefined'){get('number').textContent='资料未加载，请刷新重试。';return;}
 const active=studyNotes.filter(x=>x.cat!=='all'&&Object.hasOwn(cats,x.cat));
 const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s\u200b\u200c\u200d]/g,'');
 const params=new URLSearchParams(location.search);
 let cat=Object.hasOwn(cats,params.get('cat'))?params.get('cat'):'all', page=Math.max(1,+(params.get('page')||1)||1);
 input.value=params.get('q')||'';pos.value=params.get('pos')||'';
 const tabs=new Map();
 for(const [k,label] of Object.entries(cats)){
  const b=make('button',label);b.type='button';b.addEventListener('click',()=>{cat=k;page=1;pos.value='';render();});
  get('tabs').append(b);tabs.set(k,b);
 }
 const tracks={"terms":{"vocab-1":"note-vocab-1","vocab-2":"note-vocab-2","vocab-3":"note-vocab-3","vocab-4":"note-vocab-4","vocab-5":"note-vocab-5","vocab-6":"note-vocab-6","vocab-7":"note-vocab-7","vocab-8":"note-vocab-8","vocab-9":"note-vocab-9","vocab-10":"note-vocab-10","vocab-11":"note-vocab-11","vocab-12":"note-vocab-12","vocab-13":"note-vocab-13","vocab-14":"note-vocab-14","vocab-15":"note-vocab-15","vocab-16":"note-vocab-16","vocab-17":"note-vocab-17","vocab-18":"note-vocab-18","vocab-19":"note-vocab-19","vocab-20":"note-vocab-20","vocab-21":"note-vocab-21","vocab-22":"note-vocab-22","vocab-23":"note-vocab-23","vocab-24":"note-vocab-24","vocab-25":"note-vocab-25","vocab-26":"note-vocab-26","vocab-27":"note-vocab-27","vocab-28":"note-vocab-28","vocab-29":"note-vocab-29","vocab-30":"note-vocab-30","vocab-31":"note-vocab-31","vocab-32":"note-vocab-32","vocab-33":"note-vocab-33","vocab-34":"note-vocab-34","vocab-35":"note-vocab-35","vocab-36":"note-vocab-36","vocab-37":"note-vocab-37","vocab-38":"note-vocab-38","vocab-39":"note-vocab-39","vocab-40":"note-vocab-40","vocab-41":"note-vocab-41","vocab-42":"note-vocab-42","vocab-43":"note-vocab-43","vocab-44":"note-vocab-44","vocab-45":"note-vocab-45","vocab-46":"note-vocab-46","vocab-47":"note-vocab-47","vocab-48":"note-vocab-48","vocab-49":"note-vocab-49","vocab-50":"note-vocab-50","vocab-51":"note-vocab-51","vocab-52":"note-vocab-52","vocab-53":"note-vocab-53","vocab-54":"note-vocab-54","vocab-55":"note-vocab-55","vocab-56":"note-vocab-56","vocab-57":"note-vocab-57","vocab-58":"note-vocab-58","vocab-59":"note-vocab-59","vocab-60":"note-vocab-60","vocab-61":"note-vocab-61","vocab-62":"note-vocab-62","vocab-63":"note-vocab-63","vocab-64":"note-vocab-64","vocab-65":"note-vocab-65","vocab-66":"note-vocab-66","vocab-67":"note-vocab-67","vocab-68":"note-vocab-68","vocab-69":"note-vocab-69","vocab-70":"note-vocab-70","vocab-71":"note-vocab-71","vocab-72":"note-vocab-72","vocab-73":"note-vocab-73","vocab-74":"note-vocab-74","vocab-75":"note-vocab-75","vocab-76":"note-vocab-76","vocab-77":"note-vocab-77","vocab-78":"note-vocab-78","vocab-79":"note-vocab-79","vocab-80":"note-vocab-80","vocab-81":"note-vocab-81","vocab-82":"note-vocab-82","vocab-83":"note-vocab-83","vocab-84":"note-vocab-84","vocab-85":"note-vocab-85","vocab-86":"note-vocab-86","vocab-87":"note-vocab-87","vocab-88":"note-vocab-88"},"sentences":{"壊れていたエアコンがやっと直りました。":"note-example-001","彼の遅刻する癖はなかなか直りません。":"note-example-002","薬を飲んで寝たら、風邪がすっかり治りました。":"note-example-003","足のけがが治ったら、またサッカーをしたいです。":"note-example-004","父は壊れた時計を直すのが上手です。":"note-example-005","先生に作文の間違いを直してもらいました。":"note-example-006","お医者さんが難しい病気を治してくれました。":"note-example-007","大事な試験の前に、早く風邪を治さなければなりません。":"note-example-008","パソコンが壊れて、動かなくなりました。":"note-example-009","急に椅子の足が壊れて、転んでしまいました。":"note-example-010","書いている途中で、鉛筆の芯が折れました。":"note-example-011","スキーで転んで、足の骨が折れてしまいました。":"note-example-012","コップが床に落ちて、粉々に割れました。":"note-example-013","ボールが当たって、窓ガラスが割れてしまいました。":"note-example-014","靴ひもが切れてしまいました。":"note-example-015","祖父は去年、田舎に新しい家を建てました。":"note-example-016","電池を換えたら、時計がまた動き始めました。":"note-example-017","駅まで歩いて10分なので、時間は十分にあります。":"note-example-018","この靴は私の足にぴったり合います。":"note-example-019","紙を半分に折ってから、切ってください。":"note-example-020","冷蔵庫でビールを冷やしておきました。":"note-example-021","日本では、普通、家に入るときに靴を脱ぎます。":"note-example-022","明日テストがあるのをすっかり忘れていました。":"note-example-023","母の日のプレゼントを一緒に選びませんか。":"note-example-024","試験に落ちて、彼はとても落ち込んでいます。":"note-example-025","田中さんは東京の地理にとても詳しいです。":"note-example-026","後ろの席からも黒板の字がはっきり見えます。":"note-example-027","冷蔵庫にケーキが一つ残っています。":"note-example-028","来月の出張の日程がやっと決まりました。":"note-example-029","確か、明日の会議は午後2時からだったと思います。":"note-example-030","家を出たときに、ちょうどバスが来ました。":"note-example-031","テーブルの上にきれいな花を飾りました。":"note-example-032","昨日買ったばかりのカメラがもう壊れてしまいました。":"note-example-033","この箱は本を入れるのに適当な大きさです。":"note-example-034","急に後ろから名前を呼ばれて、びっくりしました。":"note-example-035","わからない言葉は、スマホですぐに調べます。":"note-example-036","お客さんが来る前に、部屋をきれいに片付けました。":"note-example-037","東京の地下鉄は路線が多くて、とても複雑です。":"note-example-038","雨がやむまで、しばらくここで休みましょう。":"note-example-039","明日の試験のために、今からしっかり準備します。":"note-example-040","雨の中を歩いたので、白い靴が汚れてしまいました。":"note-example-041","この時計は父からもらった大切なものです。":"note-example-042","さっきまで晴れていたのに、急に雨が降り出しました。":"note-example-043","昨日注文した本が、もう家に届きました。":"note-example-044","週末、友達を誘って一緒に山へ登りに行きます。":"note-example-045","今日は母の誕生日なので、特別な料理を作りました。":"note-example-046","長い冬が終わって、ようやく暖かくなりました。":"note-example-047","空港まで両親を迎えに行きました。":"note-example-048","いい匂いがしますね。もうすぐパンが焼けますよ。":"note-example-049","娘が無事に家に着いたと聞いて、安心しました。":"note-example-050","飛行機で行けば、新幹線よりずっと速いです。":"note-example-051","来年の夏、日本語能力試験のN4を受けるつもりです。":"note-example-052","試験が始まる前に、深呼吸をして気持ちを落ち着かせました。":"note-example-053","雨が降って、楽しみにしていた遠足が中止になり、とても残念です。":"note-example-054","日本へ来たら、ぜひ私の家にも遊びに来てください。":"note-example-055","テストで100点を取って、母に褒められました。":"note-example-056","彼が急に会社を辞めると聞いて、とても驚きました。":"note-example-057","田中さんは毎日遅くまで熱心に日本語を勉強しています。":"note-example-058","毎日こんなに練習しているのだから、きっと合格できますよ。":"note-example-059","急いでいたので、乗る電車を間違えてしまいました。":"note-example-060","たくさん走ったので、とても喉が渇きました。":"note-example-061","道に迷っていたら、近くの人が親切に教えてくれました。":"note-example-062","家に帰ったら、必ず手を洗ってください。":"note-example-063","来週の旅行はどこへ行くか、もう決めましたか。":"note-example-064","せっかく入れたコーヒーが冷めてしまいました。":"note-example-065","この図書館はとても静かで、勉強しやすいです。":"note-example-066","料理を作る前に、まず材料をきれいに洗います。":"note-example-067","趣味は外国の古い切手を集めることです。":"note-example-068","毎日運動を続けたら、3キロ痩せました。":"note-example-069","駅の近くにスーパーがあって、とても便利です。":"note-example-070","春になって、毎日だんだん暖かくなってきました。":"note-example-071","田中さんに「明日3時に会いたい」と伝えてください。":"note-example-072","最近、甘いものばかり食べているので、少し太りました。":"note-example-073","駅の係員が道を丁寧に教えてくれました。":"note-example-074","12月になりましたね。もうすぐ冬休みです。":"note-example-075","祖父は庭でいろいろな野菜を育てています。":"note-example-076","朝の電車はいつもすごく込んでいます。":"note-example-077","この町は夜一人で歩いても安全です。":"note-example-078","宿題はもうほとんど終わりました。":"note-example-079","私は毎日電車で会社に通っています。":"note-example-080","お昼の時間ですが、この店は意外と空いていますね。":"note-example-081","ここは車が多いので、子供が遊ぶのは危険です。":"note-example-082","駅でずっと待っていますが、バスがなかなか来ません。":"note-example-083","雨が降りそうなので、旅行の予定を変えました。":"note-example-084","東京に来て3か月になり、やっと新しい仕事に慣れました。":"note-example-085","あまり無理をしないで、ゆっくり休んでくださいね。":"note-example-086","毎日練習を続けて、とうとう大会で優勝しました。":"note-example-087","駅の前に新しいホテルが建ちました。":"note-example-088","若いうちに、いろいろな国へ行って多くのことを経験したいです。":"note-example-089","山田さんはいつも真面目に仕事をしているので、みんなに信頼されています。":"note-example-090","大事なことですから、メモを取ってしっかり覚えてください。":"note-example-091","店員さんがプレゼントをきれいな紙で包んでくれました。":"note-example-092","秋になると、山の木の色が赤や黄色に変わります。":"note-example-093","誰もいないのにドアが開いて、とても不思議でした。":"note-example-094","わからないことがあったら、遠慮しないでどんどん質問してください。":"note-example-095","駅に止めておいた自転車を盗まれてしまいました。":"note-example-096","ポケットからスマホが落ちて、画面が割れました。":"note-example-097","夜の暗い道を一人で歩くのはとても怖いです。":"note-example-098","久しぶりですね。ずいぶん日本語が上手になりましたね。":"note-example-099","帰り道で部屋の鍵を落としてしまいました。":"note-example-100","お湯が沸きましたから、お茶を入れましょう。":"note-example-101","あの先生は宿題にとても厳しいですが、教えるのは上手です。":"note-example-102","普段は家で料理を作りますが、たまに外で食べます。":"note-example-103"}};
 const root=location.hostname.endsWith(".github.io")?"https://bob-n5-listening-30.wyseyonas.chatgpt.site/audio-main-v6/":"audio-main-v6/";
 let player=null,current=null;
 function stopAudio(){
  if(!player)return;
  const p=player;player=null;
  clearTimeout(p.timer);p.onended=p.onerror=p.onplaying=null;p.pause();p.removeAttribute('src');p.load();
  if(current){current.textContent='▶ 听日语';current.setAttribute('aria-pressed','false');current=null;}
 }
 function audio(jp,id){
  const b=make('button','▶ 听日语','speak');b.type='button';b.setAttribute('aria-label','朗读 '+jp);b.setAttribute('aria-pressed','false');
  b.addEventListener('click',()=>{
   const same=current===b;stopAudio();if(same)return;
   const stem=id?tracks.terms[id]:tracks.sentences[jp];
   if(!stem){message.textContent='本条音频暂不可用。';return;}
   try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
   const p=new Audio();p.preload='none';p.src=root+stem+'-s.mp3';p.setAttribute('playsinline','');p.playbackRate=.9;player=p;current=b;b.textContent='正在加载';b.setAttribute('aria-pressed','true');message.textContent='';
   const failed=()=>{if(player!==p)return;stopAudio();message.textContent='音频没有加载成功，请检查网络后重试。';};
   p.onplaying=()=>{if(player!==p)return;clearTimeout(p.timer);b.textContent='停止播放';};
   p.onended=()=>{if(player===p)stopAudio();};p.onerror=failed;p.timer=setTimeout(failed,15000);
   try{p.play()?.catch?.(failed)}catch{failed();}
  });
  return b;
 }
 window.addEventListener('pagehide',stopAudio);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio();});
 function rows(node,values,c){
  for(let i=0;i<values.length;i++){
   const orig=values[i],s=orig.trim();
   if(s.startsWith('|')){
    const wrap=make('div',null,'table-wrap');wrap.tabIndex=0;wrap.setAttribute('aria-label','对照表');
    const t=make('table');let r=0;
    for(;i<values.length&&values[i].trim().startsWith('|');i++){
      const line=values[i].trim();if(/^\|\s*:?-+/.test(line))continue;
      const tr=make('tr');for(const cell of line.slice(1,-1).split('|')){const td=make(r?'td':'th',cell.trim());if(!r)td.scope='col';tr.append(td);}t.append(tr);r++;
    }
    i--;wrap.append(t);node.append(wrap);continue;
   }
   if(s.startsWith('### ')){node.append(make('h3',s.slice(4)));continue;}
   const text=s.replace(/^\*\s+/,'');
   const row=make('div',null,'row');
   const link=text.match(/^\[([^\]]+)\]\((https:\/\/(?:youtube\.com|xhslink\.com)\/[^\s)]+)\)$/);
   if(link){const a=make('a',link[1]);a.href=link[2];a.rel='noopener noreferrer';row.append(a);node.append(row);continue;}
   row.append(make('p',text));
   const jp=text.split(/[：:]/,1)[0].replace(/^[0-9]+\. /,'').replace(/（[ぁ-ゖァ-ヺ]+）/g,'').split('（')[0].trim();
   if(orig.startsWith('  *')&&/[。？！]/.test(jp)&&/[ぁ-ゖァ-ヺ]/.test(jp))row.append(audio(jp));
   node.append(row);
  }
 }
 function card(c,autopen){
  const e=make('article',null,'card');e.id=c.id;
  const d=make('details');const heading=make('h2',c.title);if(c.cat==='vocab')heading.lang='ja';
  const badge=make('span',cats[c.cat]+(c.group?' · 第 '+c.group+' 组':'')+(c.pos?' · '+c.pos:''),'badge');
  const summary=make('summary');summary.append(heading,badge);d.append(summary);
  if(c.term)d.append(audio(c.term,c.id));
  rows(d,c.rows,c);
  d.open=autopen;e.append(d);return e;
 }
 function render(initial=false){
  stopAudio();
  const q=input.value.trim();
  const words=q.split(/\s+/).map(norm).filter(Boolean);
  const hash=location.hash.slice(1);
  const size=16;
  get('pos-label').hidden=cat!=='vocab';
  get('description').textContent=help[cat]||'';get('description').hidden=!help[cat];
  for(const [k,b] of tabs){b.classList.toggle('selected',k===cat);b.setAttribute('aria-pressed',String(k===cat));}
  const found=active.filter(x=>(cat==='all'||x.cat===cat)&& (cat!=='vocab'||!pos.value||(x.pos||'').includes(pos.value)) &&
        words.every(w=>norm([x.title,x.term,x.reading,x.pos,cats[x.cat],...x.rows].join(' ')).includes(w)));
  if(words.length){const exact=words.join('');const weight=x=>norm(x.term||'')===exact||norm(x.reading||'')===exact?2:norm(x.title).includes(exact)?1:0;found.sort((a,b)=>weight(b)-weight(a));}
  const pageCount=Math.max(1,Math.ceil(found.length/size));
  if(initial&&hash){const n=found.findIndex(x=>x.id===hash);if(n>=0)page=Math.floor(n/size)+1;}
  page=Math.min(page,pageCount);
  const records=found.slice((page-1)*size,page*size);
  list.replaceChildren(...records.map(c=>card(c,hash===c.id||(words.length>0&&records.length<=4))));
  get('number').textContent=found.length?'找到 '+found.length+' 项':'没找到匹配资料，试试更短的词或切回「全部」。';
  get('pagination').hidden=pageCount===1;
  get('page').textContent=page+' / '+pageCount;
  get('prev').disabled=page===1;get('next').disabled=page===pageCount;
  const p=new URLSearchParams();if(cat!=='all')p.set('cat',cat);if(q)p.set('q',q);if(cat==='vocab'&&pos.value)p.set('pos',pos.value);if(page>1)p.set('page',String(page));
  const activeHash=initial&&hash&&found.some(x=>x.id===hash);
  history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+(activeHash?'#'+hash:''));
  if(initial&&hash)get(hash)?.scrollIntoView({block:'start'});
 }
 function update(){page=1;render();}
 get('filters').addEventListener('submit',e=>{e.preventDefault();update();});
 input.addEventListener('input',update);pos.addEventListener('change',update);
 for(const [id,delta] of [['prev',-1],['next',1]])get(id).addEventListener('click',()=>{page+=delta;render();get('number').scrollIntoView({block:'start'});});
 render(true);
})();
