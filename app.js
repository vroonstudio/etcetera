const $=s=>document.querySelector(s), app=$('#app'), reader=$('#reader');
const colors={tangerine:['#F38400','#1E1204'],butter:['#F6D54E','#1F1A04'],blush:['#F5BDBA','#2B1110'],forest:['#1D2E20','#F1F7F2'],plum:['#2D202F','#F7EFF8'],slate:['#3A5F72','#F3F8FB'],coral:['#E85D5B','#230808'],sage:['#8FB8A2','#0E2116']};
const base='./';
const brand=`<a class="brand" href="${base}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="3" width="11" height="16" rx="2" transform="rotate(-22 13 11)"/><path d="M4 8 2 17m4-5-2 8"/></svg>etcetera.</a>`;
let notes=[],active=0,view='stack',loadError='',loading=true;
const el=(tag,cls,text)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
function paint(e,c){const [bg,fg]=colors[c]||colors.tangerine;e.style.setProperty('--card',bg);e.style.setProperty('--card-ink',fg)}
function dateLabel(n){return n.date||''}
function card(n,stack=false){let b=el('button','paper');b.type='button';paint(b,n.color);let h=el('div','card-head mono');h.append(el('span','card-title','on... '+n.title),el('span','card-date',dateLabel(n)));b.append(h,el('p','preview',n.body));if(stack)b.append(el('footer','mono','Click to open'));b.addEventListener('click',()=>openNote(n));return b}
// Render a deliberately small Markdown subset as safe DOM nodes, never HTML.
function inline(text, parent){
  const pattern=/(`[^`\n]+`|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>]+|\*\*[^*\n]+\*\*|\*[^*\n]+\*|~~[^~\n]+~~)/gi;
  let last=0;
  for(const m of text.matchAll(pattern)){
    parent.append(document.createTextNode(text.slice(last,m.index)));let v=m[0],node;
    const link=v.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/i);
    if(link||/^https?:\/\//i.test(v)){
      let url=link?link[2]:v.replace(/[.,!?;:)]+$/,'');
      try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw Error();node=el('a','note-link',link?link[1]:url);node.href=u.href;node.target='_blank';node.rel='noopener noreferrer';parent.append(node);if(!link)parent.append(document.createTextNode(v.slice(url.length)));}catch{parent.append(document.createTextNode(v))}
    }else{let tag=v.startsWith('**')?'strong':v.startsWith('~~')?'s':v.startsWith('`')?'code':'em',n=tag==='strong'||tag==='s'?2:1;node=el(tag,'',v.slice(n,-n));parent.append(node)}
    last=m.index+v.length;
  }parent.append(document.createTextNode(text.slice(last)));
}
function formatted(text){const out=el('div','reader-body');let block=null,kind='';for(const line of text.split(/\r?\n/)){
  if(!line.trim()){block=null;kind='';continue}let m=line.match(/^\s*([-*] |\d+\. )(.+)/),q=line.match(/^> ?(.*)/),h=line.match(/^(#{1,3}) (.+)/);
  if(m){let k=/^\d/.test(m[1])?'ol':'ul';if(kind!==k){block=el(k);out.append(block);kind=k}let li=el('li');inline(m[2],li);block.append(li)}
  else if(q){if(kind!=='quote'){block=el('blockquote');out.append(block);kind='quote'}else block.append(document.createElement('br'));inline(q[1],block)}
  else if(h){block=el('h3');inline(h[2],block);out.append(block);block=null;kind=''}
  else{if(kind!=='p'){block=el('p');out.append(block);kind='p'}else block.append(document.createElement('br'));inline(line,block)}
 }return out;}
function noteURL(n){let u=new URL(location.href);u.searchParams.set('note',n.id);u.hash='';return u.href}
function openNote(n,updateURL=true){reader.replaceChildren();let p=el('article','paper');paint(p,n.color);let h=el('header','reader-head'),t=el('div');let title=el('p','mono','on... '+n.title.toUpperCase());title.id='reader-title';t.append(title,el('p','mono',dateLabel(n)));let close=el('button','close','×');close.setAttribute('aria-label','Close note');close.onclick=()=>reader.close();h.append(t,close);p.append(h,formatted(n.body));if(n.id&&notes.filter(x=>x.id===n.id).length===1){let foot=el('footer','reader-tools'),share=el('button','share-note','Copy link');share.onclick=async()=>{try{await navigator.clipboard.writeText(noteURL(n));share.textContent='Link copied';}catch{window.prompt('Copy this link:',noteURL(n))}};foot.append(share);p.append(foot);if(updateURL)history.pushState(null,'',noteURL(n))}reader.append(p);if(!reader.open)reader.showModal();document.body.style.overflow='hidden'}
reader.addEventListener('click',e=>{if(e.target===reader)reader.close()});reader.addEventListener('close',()=>{document.body.style.overflow='';let u=new URL(location.href);if(u.searchParams.has('note')){u.searchParams.delete('note');history.replaceState(null,'',u)}});
function openFromURL(){let id=new URL(location.href).searchParams.get('note');if(id===null){if(reader.open)reader.close();return}let n=notes.find(x=>x.id===id);if(n)openNote(n,false);else if(!loading&&!loadError){let p=el('article','paper missing-note');p.style.setProperty('--card','#FFF8F5');p.style.setProperty('--card-ink','#231A13');p.append(el('p','','This thought is no longer available.'));let b=el('button','tab active','Back to journal');b.onclick=()=>reader.close();p.append(b);reader.replaceChildren(p);reader.setAttribute('aria-label','Thought unavailable');if(!reader.open)reader.showModal()}}
window.addEventListener('popstate',openFromURL);
function status(){return loading?'Loading thoughts…':loadError||'No thoughts yet.'}
function renderPublic(){app.innerHTML=`<div class="shell ${view}"><header class="nav">${brand}<nav aria-label="Primary navigation"><button class="tab ${view==='stack'?'active':''}" id="stack-tab">Stack</button><button class="tab ${view==='browse'?'active':''}" id="browse-tab">Browse All</button></nav></header><main id="main"></main></div>`;$('#stack-tab').onclick=()=>{view='stack';renderPublic()};$('#browse-tab').onclick=()=>{view='browse';renderPublic()};if(view==='stack')renderStack();else renderBrowse()}
function renderStack(){
  const m=$('#main');m.className='stack-workspace';
  m.innerHTML='<div class="intro"><h1>Today’s Stack</h1><p class="muted">Scroll or swipe to cycle cards. Click any card to open and read.</p></div><div class="deck" id="deck" tabindex="0" aria-label="Quick thoughts stack"></div><div class="controls"><button class="arrow" id="prev" aria-label="Move front card up to back">↑</button><span class="mono" id="counter"></span><button class="arrow" id="next" aria-label="Move front card down to back">↓</button></div>';
  const deck=$('#deck'), counter=$('#counter');
  const offsets=[[-16,64,0],[-48,-12,-2.5],[18,-92,1.8],[112,48,1.2],[-118,-64,-3.5]];
  let busy=false,gesture=null,suppressUntil=0,wheelSum=0,wheelSign=0,wheelAt=0;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count=()=>Math.min(5,notes.length), top=()=>deck.querySelector('[data-depth="0"]');
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  function pose(i){let [x,y,r]=offsets[i];if(matchMedia('(max-width:540px)').matches){x*=.23;y*=.75}return {x,y,r};}
  function transform(p,rx=0,ry=0,scale=1){return `translate(${p.x}px,${p.y}px) rotateZ(${p.r}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;}
  function place(b,i){let [x,y,r]=offsets[i];b.dataset.depth=i;b.style.setProperty('--x',x+'px');b.style.setProperty('--y',y+'px');b.style.setProperty('--rot',r+'deg');b.style.setProperty('--z',50-i);}
  function make(index,depth){const b=card(notes[index],true);b.dataset.index=index;place(b,depth);return b;}
  function updateCounter(){counter.textContent=`${active+1} / ${notes.length}`;}
  function draw(){deck.replaceChildren();if(!notes.length){deck.append(statusBlock());counter.textContent='0 / 0';return}active=(active+notes.length)%notes.length;for(let i=count()-1;i>=0;i--)deck.append(make((active+i)%notes.length,i));updateCounter();}
  function clearDrag(b){for(const k of ['--dx','--dy','--tilt','--lift'])b.style.removeProperty(k);b.classList.remove('dragging');}
  function move(b,x,y){if(!b)return;const p=pose(0);const maxX=Math.max(20,(deck.clientWidth-b.offsetWidth)/2+12);const maxY=Math.max(25,(deck.clientHeight-b.offsetHeight)/2);x=clamp(x,-maxX-p.x,maxX-p.x);y=clamp(y,-maxY-p.y,maxY-p.y);b.style.setProperty('--dx',x+'px');b.style.setProperty('--dy',y+'px');b.style.setProperty('--tilt',clamp(x*.035+y*.018,-10,10)+'deg');b.style.setProperty('--lift','1.025');}
  function animate(b,frames,duration,easing){const a=b.animate(frames,{duration,easing,fill:'forwards'});return a;}
  async function cycle(dir,dragX=0,dragY=0){
    if(busy||gesture||notes.length<2)return;busy=true;
    const b=top(), others=[...deck.querySelectorAll('.paper')].filter(c=>c!==b);
    if(reduced()){active=(active+1)%notes.length;draw();busy=false;return;}
    const horizontal=Math.abs(dragX)>Math.abs(dragY)*1.3;
    const start=getComputedStyle(b).transform, p=pose(0), back=pose(count()-1);
    const hw=deck.clientWidth/2,hh=deck.clientHeight/2;
    // At the turn the sheet is foreshortened, so it fits within the deck.
    const edge=horizontal?{x:dir*Math.max(35,hw-b.offsetWidth*.18),y:p.y*.45,r:dir*7}:{x:clamp(p.x+dir*24,-hw*.3,hw*.3),y:dir*Math.max(55,hh-b.offsetHeight*.19),r:dir*5};
    const edgeTransform=transform(edge,horizontal?0:-dir*76,horizontal?dir*76:0,.98);
    deck.classList.add('cycling');clearDrag(b);b.style.zIndex='100';
    // No fade or DOM replacement: the same card moves out, turns, and returns.
    const out=animate(b,[{transform:start},{transform:edgeTransform}],340,'cubic-bezier(.25,.75,.3,1)');
    try{await out.finished}catch{}if(!deck.isConnected)return;
    b.style.zIndex='0'; // change layer only while the paper is nearly edge-on
    const movements=[];
    for(const c of others){const from=getComputedStyle(c).transform;const i=Number(c.dataset.depth)-1;place(c,i);movements.push(animate(c,[{transform:from},{transform:transform(pose(i))}],440,'cubic-bezier(.2,.75,.25,1)'));}
    const returning=animate(b,[{transform:edgeTransform},{transform:transform({x:(edge.x+back.x)/2,y:(edge.y+back.y)/2,r:back.r},horizontal?0:-dir*24,horizontal?dir*24:0,.99),offset:.48},{transform:transform(back)}],480,'cubic-bezier(.2,.7,.25,1)');
    out.cancel();
    // If there are more than five notes, the next hidden card enters underneath.
    let incoming=null;if(notes.length>count()){incoming=make((active+count())%notes.length,count()-1);deck.prepend(incoming);}
    await Promise.allSettled([returning.finished,...movements.map(a=>a.finished)]);if(!deck.isConnected)return;
    active=(active+1)%notes.length;
    if(incoming)b.remove();else{place(b,count()-1);b.style.removeProperty('z-index');}
    returning.cancel();movements.forEach(a=>a.cancel());deck.classList.remove('cycling');updateCounter();busy=false;
  }
  deck.addEventListener('pointerdown',e=>{if(busy||!e.isPrimary||e.button!==0||!e.target.closest('[data-depth="0"]')||notes.length<2)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,drag:false,b:top()};});
  deck.addEventListener('pointermove',e=>{if(!gesture||gesture.id!==e.pointerId)return;let g=gesture;g.dx=e.clientX-g.x;g.dy=e.clientY-g.y;if(!g.drag&&Math.hypot(g.dx,g.dy)>8){g.drag=true;deck.setPointerCapture(e.pointerId);g.b.classList.add('dragging')}if(g.drag&&!reduced())move(g.b,g.dx,g.dy)});
  function end(e,cancel=false){if(!gesture||gesture.id!==e.pointerId)return;let g=gesture;gesture=null;if(!g.drag)return;suppressUntil=Date.now()+350;if(!cancel&&Math.max(Math.abs(g.dx),Math.abs(g.dy))>65){let d=Math.abs(g.dy)>=Math.abs(g.dx)/1.3?g.dy:g.dx;cycle(d<0?-1:1,g.dx,g.dy)}else clearDrag(g.b);}
  deck.addEventListener('pointerup',e=>end(e));deck.addEventListener('pointercancel',e=>end(e,true));deck.addEventListener('lostpointercapture',e=>end(e,true));deck.addEventListener('pointerleave',e=>{if(gesture&&!gesture.drag)gesture=null});
  deck.addEventListener('click',e=>{if(busy||Date.now()<suppressUntil){e.stopImmediatePropagation();e.preventDefault()}},true);
  deck.addEventListener('wheel',e=>{if(!e.deltaY)return;e.preventDefault();const now=performance.now(),sign=Math.sign(e.deltaY),delta=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*deck.clientHeight:e.deltaY;if(now-wheelAt>160||sign!==wheelSign)wheelSum=0;wheelAt=now;wheelSign=sign;if(busy||gesture){wheelSum=0;return;}wheelSum+=delta;if(Math.abs(wheelSum)>=35){wheelSum=0;cycle(sign)}},{passive:false});
  deck.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();cycle(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1)}});
  $('#prev').onclick=()=>cycle(-1);$('#next').onclick=()=>cycle(1);draw();
}
function renderBrowse(){let m=$('#main');m.className='archive';m.innerHTML='<div class="toolbar"><div><h1>All Thoughts</h1><p class="muted" id="count"></p></div><input class="search" id="search" type="search" aria-label="Search thoughts" placeholder="Filter by topic or phrase…"></div><section class="grid" id="grid" aria-label="Saved quick thoughts"></section><p class="empty" id="empty" hidden></p>';$('#count').textContent=loading?'Loading your archive…':`${notes.length} colored index card${notes.length===1?'':'s'} in your archive. Click any card to read.`;function draw(){let q=$('#search').value.trim().toLowerCase(),filtered=notes.filter(n=>(n.title+' '+n.body).toLowerCase().includes(q));$('#grid').replaceChildren(...filtered.map(n=>card(n)));$('#empty').hidden=!!filtered.length;$('#empty').replaceChildren(...(notes.length?[document.createTextNode('No matching thoughts.')]:[statusBlock()]))}$('#search').oninput=draw;draw()}

const sheetURL='https://docs.google.com/spreadsheets/d/e/2PACX-1vS8dOwwzW8-2aKEohA2mkp6DiPQmSLDmUHH4fhx2rWMB7ZmOsNOt1r0XgiZDBGYHQdxNbgPKxo4T4-v/pub?gid=0&single=true&output=csv';
const aliases={orange:'tangerine',yellow:'butter',pink:'blush',forest:'forest',plum:'plum',slate:'slate',coral:'coral',sage:'sage'};
function parseCSV(text){
  text=text.replace(/^\uFEFF/,'');let rows=[],row=[],field='',quoted=false;
  for(let i=0;i<text.length;i++){let c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++}else quoted=false}else field+=c;}else if(c==='"'&&field===''){quoted=true}else if(c===','){row.push(field);field=''}else if(c==='\r'||c==='\n'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field=''}else field+=c;}
  if(quoted)throw Error('Invalid CSV');if(field!==''||row.length){row.push(field);rows.push(row)}return rows;
}
function parseNotes(csv){const [header,...rows]=parseCSV(csv);if(!header)throw Error('Missing headers');const keys=header.map(x=>x.trim().toLowerCase());for(const k of ['id','date','title','body','color'])if(!keys.includes(k))throw Error('Missing column '+k);return rows.map((r,i)=>{const get=k=>(r[keys.indexOf(k)]||'').trim();return {id:get('id'),date:get('date'),title:get('title'),body:get('body'),color:aliases[get('color').toLowerCase()]||'tangerine',row:i}}).filter(n=>n.title&&n.body).sort((a,b)=>{let x=Number(a.id),y=Number(b.id);return a.id&&b.id&&Number.isFinite(x)&&Number.isFinite(y)?y-x||b.row-a.row:b.row-a.row});}
function statusBlock(){let b=el('div','empty',status());b.setAttribute('role','status');if(loadError){let retry=el('button','tab active','Try again');retry.onclick=loadNotes;b.append(el('br'),retry)}return b;}
async function loadNotes(){loading=true;loadError='';renderPublic();try{const response=await fetch(sheetURL,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(15000)});if(!response.ok)throw Error('HTTP '+response.status);notes=parseNotes(await response.text());active=0;}catch(e){notes=[];loadError='Unable to load thoughts right now. Please try again.';console.error(e)}finally{loading=false;renderPublic();if(!loadError)openFromURL()}}
loadNotes();
