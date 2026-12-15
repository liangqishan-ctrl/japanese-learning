'use strict';
(() => {
 const cats={all:'全部',vocab:'N4 词汇',contrast:'易混辨析',sub:'口语替换',shadow:'跟读句型',phrase:'900 句精选',travel:'生活与旅行',quiz:'N4 小测',media:'影音资料'};
 const help={sub:'按原笔记的课号整理，保留词组和例句；仅收录原文已有的课次。',shadow:'这里收录第 0–6 课的跟读骨架，并非每课 60 句的完整讲义。',phrase:'这里收录第 2–11 课的例句精选，并非整套 900 句。',travel:'保留课程路线与原笔记中的 10 个核心句型。就医例句用于学习语言，不是用药建议。'};
 const get=id=>document.getElementById(id);
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const input=get('q'),list=get('entries'),pos=get('pos'),message=get('message');
 if(typeof studyNotes==='undefined'){get('number').textContent='资料未加载，请刷新重试。';return;}
 const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s\u200b\u200c\u200d]/g,'');
 const params=new URLSearchParams(location.search);
 let cat=cats[params.get('cat')]?params.get('cat'):'all', page=Math.max(1,+(params.get('page')||1)||1);
 let lastUtterance;
 input.value=params.get('q')||'';pos.value=params.get('pos')||'';
 const tabs=new Map();
 for(const [k,label] of Object.entries(cats)){
  const b=make('button',label);b.type='button';b.addEventListener('click',()=>{cat=k;page=1;pos.value='';render();});
  get('tabs').append(b);tabs.set(k,b);
 }
 function audio(jp){
  const b=make('button','▶ 听日语','speak');b.type='button';b.setAttribute('aria-label','朗读 '+jp);
  b.addEventListener('click',()=>{
   const s=window.speechSynthesis;
   if(!s||typeof SpeechSynthesisUtterance==='undefined'){message.textContent='当前浏览器未提供朗读，请用设备浏览器打开。';return;}
   s.cancel();const u=new SpeechSynthesisUtterance(jp);lastUtterance=u;u.lang='ja-JP';u.rate=.87;
   const v=s.getVoices().find(x=>/^ja(?:[-_]|$)/i.test(x.lang));if(v)u.voice=v;
   message.textContent='';
   u.onerror=e=>{if(lastUtterance===u&&!['canceled','interrupted'].includes(e.error))message.textContent='发音未能播放，请检查媒体音量及日语语音。';};
   s.speak(u);
  });
  return b;
 }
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
   let text=s.replace(/^\*\s+/,'');
   const row=make('div',null,c.cat==='shadow'?'row pattern':'row');
   const link=text.match(/^\[([^\]]+)\]\((https:\/\/(?:youtube\.com|xhslink\.com)\/[^\s)]+)\)$/);
   if(link){const a=make('a',link[1]);a.href=link[2];a.rel='noopener noreferrer';row.append(a);node.append(row);continue;}
   if(c.cat==='quiz'&&/^[A-D]\. /.test(text)){
    for(const option of text.split(/\u3000{2,}/))row.append(make('p',option));
   }else{
    const p=make('p',text);if(c.cat==='phrase'||c.cat==='shadow')p.lang='ja';row.append(p);
    let jp=text.split(/[：:]/,1)[0].replace(/^[0-9]+\. /,'').replace(/（[ぁ-ゖァ-ヺ]+）/g,'').split('（')[0].trim();
    if(c.cat==='phrase'||c.cat==='shadow'||(orig.startsWith('  *')&&/[。？！]/.test(jp))) {
      if(/[ぁ-ゖァ-ヺ]/.test(jp))row.append(audio(jp));
    }
   }
   node.append(row);
  }
 }
 function card(c,autopen){
  const e=make('article',null,'card');e.id=c.id;
  const d=make('details');const heading=make('h2',c.title);if(c.cat==='vocab')heading.lang='ja';
  const badge=make('span',cats[c.cat]+(c.group?' · 第 '+c.group+' 组':'')+(c.pos?' · '+c.pos:''),'badge');
  const summary=make('summary');summary.append(heading,badge);d.append(summary);
  if(c.term)d.append(audio(c.term));
  rows(d,c.rows,c);
  if(c.answer){
   const check=make('details',null,'answer');check.append(make('summary','查看答案与解析'));rows(check,c.answer,{cat:'answer'});d.append(check);
  }
  d.open=autopen;e.append(d);return e;
 }
 function render(initial=false){
  const q=input.value.trim();
  const words=q.split(/\s+/).map(norm).filter(Boolean);
  const hash=location.hash.slice(1);
  const size=16;
  get('pos-label').hidden=cat!=='vocab';
  get('description').textContent=help[cat]||'';get('description').hidden=!help[cat];
  for(const [k,b] of tabs){b.classList.toggle('selected',k===cat);b.setAttribute('aria-pressed',String(k===cat));}
  const found=studyNotes.filter(x=>(cat==='all'||x.cat===cat)&& (cat!=='vocab'||!pos.value||x.pos.includes(pos.value)) &&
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
  history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+(initial&&hash?'#'+hash:''));
  if(initial&&hash)get(hash)?.scrollIntoView({block:'start'});
 }
 function update(){page=1;render();}
 get('filters').addEventListener('submit',e=>{e.preventDefault();update();});
 input.addEventListener('input',update);pos.addEventListener('change',update);
 for(const [id,delta] of [['prev',-1],['next',1]])get(id).addEventListener('click',()=>{page+=delta;render();get('number').scrollIntoView({block:'start'});});
 render(true);
})();
