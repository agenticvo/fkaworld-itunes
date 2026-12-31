/* ---------- STATE ---------- */
let src='music',albums=true,flow=false,pane=false,sel=null,sort='id',dir=1,play=null,big=false,shuf=false,rep=false,pos=[0,0];
const au=new Audio,dur=()=>isFinite(au.duration)?au.duration:play.t.sec;
const isNar=()=>document.body.classList.contains('nar');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
/* columns: one order and one set of widths for all views. The album view leaves out Album, its covers already show it.
   W.name=0 means "take the free space"; the first resize freezes it and spare space moves to the right edge */
let ORDER=['name','sec','artist','album','year','genre'];
const W={cover:100,n:30,name:0,sec:38,artist:60,album:102,year:30,genre:66},LABEL={name:'Titel',sec:'Länge',artist:'Interpret',album:'Album',year:'Jahr',genre:'Genre'};
const cols=()=>ORDER.filter(k=>k!='album'||!albums);
const COLS=()=>[...albums?[['id','Album'],['n','']]:[['id','']],...cols().map(k=>[k,LABEL[k]])];
function setCols(){const c=['n',...cols()],s=$('list').style;s.setProperty('--cols',c.map(k=>k=='name'&&!W.name?'minmax(90px,1fr)':W[k]+'px').join(' ')+(W.name?' minmax(0,1fr)':' 0px'));
 s.setProperty('--cw',W.cover+'px');s.setProperty('--tw',c.reduce((a,k)=>a+(W[k]||90),0)+'px')}
const cmp=(a,b,k)=>typeof a[k]=='string'?a[k].localeCompare(b[k],'de'):a[k]-b[k];
const view=()=>{const q=$('q').value.trim().toLowerCase(),byRel=['id','artist','year','genre'].includes(sort);
 return tracks.filter(SHOW[src]||(()=>false)).filter(t=>!q||[t.name,t.artist,t.album,t.year].join(' ').toLowerCase().includes(q))
 .sort((a,b)=>albums?(byRel?cmp(a,b,sort=='id'?'rel':sort)*dir||a.id-b.id:a.rel-b.rel||cmp(a,b,sort)*dir||a.id-b.id):cmp(a,b,sort)*dir||a.id-b.id)};
const mark=t=>play?.t==t&&t.file?'sp':'';
const cur=()=>play?.t||sel||tracks[0];

/* the logo from the LCD again, on top of the sidebar; only phones show it */
const LOGO=$('logo').outerHTML.replace('id="logo"','class="slogo"');
function side(){$('side').innerHTML='<div id="nav">'+LOGO+SIDE.map((g,gi)=>g.hide?'':`<section class="${g.only||''}"><h2>${g.fold?`<button data-fold="${gi}" aria-expanded="${!!g.open}">${ic(g.open?'td':'tr')}${g.h}</button>`:g.h}</h2>${g.text?`<p>${esc(g.text)}</p>`:g.fold&&!g.open?'':g.items.map(([id,n,i,o={}])=>o.url?`<a class="it" href="${o.url}" target="_blank" rel="noopener">${ic(i)}<span>${esc(n)}</span>${ic('ext')}</a>`:`<button class="it" data-src="${id}" aria-current="${id==src}">${o.tri?ic('tr',1,'tri'):''}${ic(i)}<span>${esc(n)}</span>${o.ej?ic(id==src?'ejw':'ejs'):''}</button>`).join('')||'<p>Noch keine Wiedergabelisten</p>'}</section>`).join('')+'</div>'+(pane?`<div id="pane"><b>${play?'Aktueller Titel':'Ausgewählter Titel'}</b><img src="${cur().cover}" alt="Cover: ${esc(cur().album)}" draggable="false"></div>`:'')}
let colDrag=null;
function head(){$('list').classList.toggle('av',albums);$('list').classList.toggle('cf',flow);$('flow').hidden=!flow;setCols();$('head').innerHTML=COLS().map(([k,l])=>`<button data-k="${k}" aria-label="Sortieren nach ${l||'Nummer'}"${k==sort?' data-on':''}${k==colDrag?' class="mv"':''}>${k==sort?ic(dir>0?'up':'down',1,'ar'):''}${l}<i class="rz"></i></button>`).join('')+'<span></span>';$('head').scrollLeft=$('body').scrollLeft}
const text=k=>t=>`<span title="${esc(t[k])}">${esc(t[k])}</span>`;
const CELL={name:t=>`<span class="c2"><b data-ck>${ic(t.on?'on':'no')}</b><span title="${esc(t.name)}">${esc(t.name)}</span></span>`,sec:t=>`<span class="c3">${t.time}</span>`,artist:text('artist'),album:text('album'),year:t=>`<span>${t.year}</span>`,genre:text('genre')};
const row=t=>`<div class="r ${t.on?'':'off'}" role="option" id="r${t.id}" data-n="${t.id}" aria-selected="${sel==t}"><span class="c1">${t.n}<i>${mark(t)?ic(mark(t)):''}</i></span>${cols().map(k=>CELL[k](t)).join('')}<span></span></div>`;
function list(){const V=view(),b=$('body'),y=b.scrollTop,nar=isNar(),rh=nar?26:14,H=Math.ceil(b.clientHeight/rh);
 const blank=n=>('<div class="r" aria-hidden="true">'+'<span></span>'.repeat(cols().length+2)+'</div>').repeat(Math.max(0,n));
 let h='',used=0;
 if(albums&&V.length){for(let i=0;i<V.length;){let j=i;while(V[j]?.rel==V[i].rel)j++;const g=V.slice(i,j),t=g[0],n=Math.max(g.length,Math.ceil((W.cover+11)/14));used+=n;
   h+=`<div class="g" role="group" aria-label="${esc(t.album)}"><div class="cv"><div><img src="${t.cover}" alt="" loading="lazy" draggable="false"><b title="${esc(t.album)}">${esc(t.album)}</b><span>${esc(t.artist)}</span></div></div><div>${g.map(row).join('')}${blank(n-g.length)}</div></div>`;i=j}
  if(H>used)h+=`<div class="g"><div class="cv"></div><div>${blank(H-used)}</div></div>`}
 else h=V.map(row).join('')+blank(H-V.length);
 b.innerHTML=h+(V.length?'':`<div id="none">${$('q').value?'Keine Titel gefunden':'Hier ist noch nichts'}</div>`);
 $('head').style.paddingRight=b.offsetWidth-b.clientWidth+'px';
 b.scrollTop=y;sel?b.setAttribute('aria-activedescendant','r'+sel.id):b.removeAttribute('aria-activedescendant');
 if(flow)flowBuild(V);
 const s=V.reduce((a,t)=>a+t.sec,0),m=Math.round(s/60),h2=Math.floor(m/60),mb=String(Math.round(s*.04)).replace(/\B(?=(\d{3})+$)/g,'’'); /* .04 MB per second = MP3 at 320 kbit/s */
 $('stat').textContent=!V.length?'':`${V.length} Titel, ${h2?h2+' Std., ':''}${m%60} Min.${nar?'':`, ${mb} MB`}`}
/* ---------- COVER FLOW ---------- */
/* a = first song of each album in view, p = position on screen, t = where it is heading, c = cover size */
const cf={a:[],p:0,t:0,c:0,key:'',run:0,last:0},calm=matchMedia('(prefers-reduced-motion:reduce)');
function flowBuild(V){const seen=new Set,h=$('flow').clientHeight;if(!h)return;
 cf.a=V.filter(t=>!seen.has(t.rel)&&seen.add(t.rel));cf.c=Math.round(h*.56);$('flow').style.setProperty('--c',cf.c+'px');
 const key=cf.a.map(t=>t.rel).join(),fresh=key!=cf.key,n=cf.a.length-1;
 if(fresh){cf.key=key;$('covers').innerHTML=cf.a.map((t,i)=>`<div class="cw" data-c="${i}"><img src="${t.cover}" alt="${esc(t.album)}" draggable="false"><img src="${t.cover}" alt="" draggable="false"></div>`).join('')}
 const i=cf.a.findIndex(t=>t.rel==sel?.rel);cf.t=i>=0?i:fresh?0:Math.min(cf.t,Math.max(0,n));if(fresh)cf.p=cf.t;
 $('fbar').max=Math.max(0,n);$('fbar').hidden=n<1;flowText();flowRun()}
function flowText(){const t=cf.a[cf.t];$('ft').firstChild.textContent=t?.album||'';$('ft').lastChild.textContent=t?.artist||'';$('fbar').value=cf.t}
function flowDraw(){const c=cf.c;[...$('covers').children].forEach((e,i)=>{const d=i-cf.p,m=Math.abs(d);
 if(m>9){e.style.display='none';return}
 const a=Math.max(-1,Math.min(1,d));e.style.display='';e.style.zIndex=100-Math.round(m*10);
 e.style.transform=`translate3d(${a*c*.82+(d-a)*c*.3}px,0,${-Math.abs(a)*c*.45}px) rotateY(${-a*66}deg)`})}
function flowRun(){if(cf.run)return;let was=performance.now();
 const step=now=>{cf.p+=(cf.t-cf.p)*(calm.matches?1:1-Math.exp(-(now-was)/110));was=now;if(Math.abs(cf.t-cf.p)<.002)cf.p=cf.t;
  flowDraw();cf.run=cf.p!=cf.t&&!cf.drag?requestAnimationFrame(step):0};
 cf.run=requestAnimationFrame(step)}
const pick=()=>document.querySelectorAll('#body [data-n]').forEach(r=>r.setAttribute('aria-selected',r.dataset.n==sel?.id));
/* the user moved to another album: select its first song and bring it to the top of the list */
function flowGo(i){i=Math.max(0,Math.min(cf.a.length-1,i));const t=cf.a[i];if(!t)return;
 if(i!=cf.t||sel?.rel!=t.rel){cf.t=i;sel=t;flowText();pick();pane&&side();const r=$('r'+t.id);if(r)$('body').scrollTop=r.offsetTop}
 flowRun()}
$('fbar').oninput=()=>flowGo(+$('fbar').value);
$('flow').onkeydown=e=>{const k={ArrowLeft:cf.t-1,ArrowRight:cf.t+1,Home:0,End:cf.a.length-1}[e.key];
 if(k!=null)flowGo(k);else if(e.key=='Enter')start(cf.a[cf.t]);else if(e.key==' ')toggle();else return;e.preventDefault()};
let wheel=0,wheelAt=0;
$('flow').addEventListener('wheel',e=>{e.preventDefault();if(e.timeStamp-wheelAt>250)wheel=0;wheelAt=e.timeStamp;
 wheel+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?33:1);const n=Math.trunc(wheel/50);if(n){wheel-=n*50;flowGo(cf.t+Math.max(-3,Math.min(3,n)))}},{passive:false});
/* drag to browse, click a cover to bring it forward, double-click to play */
$('flow').onpointerdown=e=>{if(e.button||e.target==$('fbar')||!cf.a.length)return;
 const x=e.clientX,p=cf.p,hit=e.target.closest('.cw')?.dataset.c,unit=cf.c*.45*parseFloat(document.documentElement.style.getPropertyValue('--s'));let moved=false;
 $('flow').setPointerCapture(e.pointerId);
 $('flow').onpointermove=m=>{const d=m.clientX-x;if(!moved&&Math.abs(d)<5)return;moved=cf.drag=true;cf.p=Math.max(-.4,Math.min(cf.a.length-.6,p-d/unit));flowDraw();flowGo(Math.round(cf.p))};
 const end=u=>{$('flow').onpointermove=$('flow').onpointerup=$('flow').onpointercancel=null;cf.drag=false;
  if(!moved&&hit!=null&&u.type=='pointerup'){const twice=cf.hit==hit&&u.timeStamp-cf.last<400;cf.hit=hit;cf.last=u.timeStamp;if(twice&&hit==cf.t){cf.last=0;return start(cf.a[cf.t])}flowGo(+hit)}
  flowRun()};
 $('flow').onpointerup=$('flow').onpointercancel=end};

function lcd(){const P=play,F=!!play?.t.file;$('lcd').classList.toggle('idle',!P);
 $('l1').textContent=P?play.t.name:'';
 $('l3').textContent=P?`${play.t.artist} – ${play.t.album}`:'';
 $('t0').textContent=F?mm(au.currentTime):'';$('t1').textContent=F?'-'+mm(Math.max(0,dur()-au.currentTime)):'';
 $('bc').hidden=!P||F;$('l2').classList.toggle('nf',!F);if(P&&$('bc').getAttribute('href')!=play.t.url)$('bc').href=play.t.url;
 $('fill').style.width=(F?au.currentTime/dur():0)*100+'%';
 $('bar').hidden=$('lm').hidden=!F;
 const on=F&&!au.paused;if($('play').dataset.k!=on){$('play').dataset.k=on;$('play').innerHTML=ic(on?'pause':'play');$('play').setAttribute('aria-label',on?'Pause':'Wiedergabe')}}
const all=()=>{side();head();list();lcd()};
const refresh=()=>{pane&&side();list();lcd()};

/* ---------- ACTIONS ---------- */
/* One <audio> element. play.t is the song in the display; songs without a file only show their Bandcamp link */
const see=t=>$('r'+t.id)?.scrollIntoView({block:'nearest'});
const link=t=>t?'/song/'+t.slug:'/';
function load(t){play=t?{t}:null;if(t)sel=t;
 if(t?.file)au.src=t.file;else{au.removeAttribute('src');au.load()}
 history.replaceState(null,'',link(t));document.title=t?`${t.name} – fka.world`:'fka.world';
 if('mediaSession'in navigator)navigator.mediaSession.metadata=t?.file?new MediaMetadata({title:t.name,artist:t.artist,album:t.album,artwork:[{src:new URL(t.cover,document.baseURI).href,sizes:'480x480',type:'image/jpeg'}]}):null}
const go2=()=>au.play().catch(()=>lcd());
function start(t){if(!t)return;load(t);if(t.file)go2();refresh();see(t)}
function pause(){au.pause()}
function toggle(){if(play&&!au.paused)return pause();if(play?.t.file&&(!sel||sel==play.t))return go2();start(sel||view().find(t=>t.on&&t.file))}
function step(d){if(d<0&&play?.t.file&&au.currentTime>3){au.currentTime=0;return}
 const V=view().filter(t=>t.on&&t.file||t==play?.t);if(!V.length)return;const i=V.indexOf(play?.t);
 start(shuf?V[Math.floor(Math.random()*V.length)]:V[i<0?0:(i+d+V.length)%V.length])}
au.ontimeupdate=au.ondurationchange=au.onplay=au.onpause=()=>lcd();
au.onended=()=>{const V=view().filter(t=>t.on&&t.file);if(!rep&&!shuf&&V.at(-1)==play?.t){load(null);refresh()}else step(1)};
au.onerror=()=>{if(play){play.t.file='';refresh()}};
/* squared, because ears hear loudness that way */
const vol=()=>au.volume=($('volume').value/100)**2;$('volume').oninput=vol;vol();
/* keyboard media keys, headset buttons, lock screen */
if('mediaSession'in navigator)for(const[k,f]of[['play',go2],['pause',pause],['previoustrack',()=>step(-1)],['nexttrack',()=>step(1)]])navigator.mediaSession.setActionHandler(k,f);

$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('play').onclick=toggle;
$('q').oninput=()=>{$('body').scrollTop=0;list()};
/* seek: click or drag */
const seek=e=>{if(play?.t.file){const r=$('bar').getBoundingClientRect();au.currentTime=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width))*dur();lcd()}};
$('bar').onpointerdown=e=>{$('bar').setPointerCapture(e.pointerId);seek(e);$('bar').onpointermove=seek};
$('bar').onpointerup=$('bar').onpointercancel=()=>$('bar').onpointermove=null;
for(const[id,f]of[['shuf',()=>shuf=!shuf],['rep',()=>rep=!rep],['art',()=>{pane=!pane;side();return pane}]])$(id).onclick=()=>$(id).setAttribute('aria-pressed',f());
const setView=(a,f=false)=>{albums=a;flow=f;$('vl').setAttribute('aria-pressed',!a&&!f);$('vf').setAttribute('aria-pressed',f);$('va').setAttribute('aria-pressed',a);$('body').scrollTop=0;if(!COLS().some(([k])=>k==sort)){sort='id';dir=1}head();list();sel&&see(sel)};
$('vl').onclick=()=>setView(false);$('va').onclick=()=>setView(true);$('vf').onclick=()=>setView(false,true);
const goCur=()=>{const t=play?.t;if(t){src='music';sel=t;$('q').value='';all();see(t)}};
$('body').onscroll=()=>$('head').scrollLeft=$('body').scrollLeft;
/* drag a column edge to resize, drag a column title to move it */
let colMoved=false;
$('head').onpointerdown=e=>{const b=e.target.closest('button'),k=b?.dataset.k;colMoved=false;if(e.button||!k)return;
 const H=$('head'),x=e.clientX,s=parseFloat(document.documentElement.style.getPropertyValue('--s')),size=e.target.classList.contains('rz'),
  wk=k!='id'?k:albums?'cover':'n',wide=q=>H.querySelector(`[data-k="${q}"]`).getBoundingClientRect().width/s,w0=wide(k);
 if(!size&&!LABEL[k])return;
 if(size){colMoved=true;H.classList.add('rs');H.setPointerCapture(e.pointerId);if(!W.name)W.name=Math.round(wide('name'))}
 H.onpointermove=m=>{
  if(size){W[wk]=Math.round(Math.max({name:60,cover:60}[wk]||24,Math.min(wk=='cover'?260:999,w0+(m.clientX-x)/s)));setCols();H.scrollLeft=$('body').scrollLeft;return}
  if(!colDrag){if(Math.abs(m.clientX-x)<5)return;colMoved=true;colDrag=k;H.setPointerCapture(e.pointerId);head()}
  const me=H.querySelector('.mv').getBoundingClientRect(),over=[...H.children].find(c=>{const q=c.getBoundingClientRect();return LABEL[c.dataset.k]&&c.dataset.k!=k&&m.clientX>=q.left&&m.clientX<q.right});
  if(!over)return;const q=over.getBoundingClientRect(),right=q.left>me.left;
  /* swap only once the moved column would end up under the pointer, otherwise it flickers */
  if(right?m.clientX>q.right-me.width:m.clientX<q.left+me.width){ORDER=ORDER.filter(c=>c!=k);ORDER.splice(ORDER.indexOf(over.dataset.k)+(right?1:0),0,k);head();list()}};
 H.onpointerup=H.onpointercancel=()=>{H.onpointermove=H.onpointerup=H.onpointercancel=null;H.classList.remove('rs');colDrag=null;if(colMoved){head();list()}}};
/* drag the sidebar edge */
$('srz').onpointerdown=e=>{if(e.button)return;const h=$('srz'),s=parseFloat(document.documentElement.style.getPropertyValue('--s')),x=e.clientX,w=$('side').getBoundingClientRect().width/s;h.setPointerCapture(e.pointerId);
 h.onpointermove=m=>$('win').style.setProperty('--side',Math.round(Math.max(110,Math.min(280,w+(m.clientX-x)/s)))+'px');
 h.onpointerup=h.onpointercancel=()=>{h.onpointermove=h.onpointerup=h.onpointercancel=null;list()}};
$('head').onclick=e=>{if(colMoved){colMoved=false;return}const k=e.target.closest('button')?.dataset.k;if(!k)return;dir=k==sort?-dir:1;sort=k;head();list()};
$('side').onclick=e=>{const f=e.target.closest('[data-fold]'),s=e.target.closest('[data-src]');if(f){const g=SIDE[f.dataset.fold];g.open=!g.open;side()}else if(s){src=s.dataset.src;$('body').scrollTop=0;document.body.classList.remove('lib');all()}};
const rowOf=e=>tracks[e.target.closest('[data-n]')?.dataset.n-1];
$('body').onclick=e=>{if(document.body.classList.contains('lib'))return document.body.classList.remove('lib');
 const t=rowOf(e);if(!t)return;if(isNar())return start(t);if(e.target.closest('[data-ck]')){t.on=!t.on;return list()}
 if(e.detail==2)return start(t);
 sel=t;pane&&side();pick();if(flow)flowBuild(view())};
$('body').onkeydown=e=>{const V=view(),i=V.indexOf(sel),d={ArrowDown:1,ArrowUp:-1}[e.key];
 if(d){sel=V[Math.max(0,Math.min(V.length-1,i+d))]||null;refresh();sel&&see(sel)}
 else if(e.key=='Enter')start(sel);else if(e.key==' ')toggle();else return;e.preventDefault()};

/* menus */
const go=s=>()=>{src=s;all()},check=v=>()=>{tracks.forEach(t=>t.on=v);list()};
const MENU={Datei:[['Fenster schließen',null]],
 Bearbeiten:[['Alle Titel markieren',check(true)],['Alle Markierungen aufheben',check(false)],['Suchen',()=>$('q').focus()],['Link zum Titel kopieren',()=>navigator.clipboard?.writeText(location.origin+link(cur()))]],
 Steuerung:[['Wiedergabe / Pause',toggle],['Nächster Titel',()=>step(1)],['Vorheriger Titel',()=>step(-1)],['Zufällig',()=>$('shuf').click()],['Wiederholen',()=>$('rep').click()]],
 Darstellung:[['Als Liste',()=>setView(false)],['Als Alben',()=>setView(true)],['Als Cover Flow',()=>setView(false,true)],['Cover ein-/ausblenden',()=>$('art').click()],['Gehe zum aktuellen Titel',goCur],['Fenster maximieren',()=>$('wmax').click()]],
 Links:LINKS,
 Erweitert:[['Nach Erscheinung sortieren',()=>{sort='id';dir=1;head();list()}]],
 Hilfe:[['Doppelklick auf einen Titel spielt ihn ab',()=>{}]]};
$('menus').innerHTML=Object.keys(MENU).map(m=>`<button data-m="${m}" aria-haspopup="true" aria-expanded="false"><u>${m[0]}</u>${m.slice(1)}</button>`).join('');
let pop=null;const shut=()=>{pop?.remove();pop=null;document.querySelectorAll('#menus>button').forEach(b=>b.setAttribute('aria-expanded',false))};
const open=b=>{shut();pop=document.createElement('div');pop.id='pop';pop.style.left=b.offsetLeft+2+'px';pop.style.top='18px';MENU[b.dataset.m].forEach(([l,f])=>{const link=typeof f=='string',x=document.createElement(link?'a':'button');x.textContent=l;if(link){x.href=f;x.target='_blank';x.rel='noopener'}x.disabled=!f;x.onclick=()=>{setTimeout(shut);link||f()};pop.append(x)});$('win').append(pop);b.setAttribute('aria-expanded',true)};
$('menus').onclick=e=>{const b=e.target.closest('button');if(b)b.ariaExpanded=='true'?shut():open(b)};
$('menus').onmouseover=e=>{const b=e.target.closest('button');if(pop&&b&&b.ariaExpanded!='true')open(b)};
addEventListener('pointerdown',e=>{if(pop&&!e.target.closest('#pop,#menus'))shut()});
addEventListener('keydown',e=>{if(e.key=='Escape'){shut();document.body.classList.remove('lib')}});

/* window: always the original 650 x 419 layout, scaled to the screen */
const place=()=>$('win').style.translate=pos.map(v=>Math.round(v)+'px').join(' ');
/* clientWidth, not innerWidth: on phones innerWidth grows with overflowing content */
function fit(){const{clientWidth:W,clientHeight:H}=document.documentElement,nar=W<700||H<500&&matchMedia('(pointer:coarse)').matches,st=document.documentElement.style;
 document.body.classList.toggle('nar',nar);document.body.classList.toggle('max',big&&!nar);
 const s=nar?Math.min(1.5,W/240):Math.max(1,Math.min(1.75,Math.floor(Math.min(W*.82/650,H*.84/419)*20)/20));
 st.setProperty('--s',s);
 st.setProperty('--w',nar?W/s+'px':big?W/s+'px':'650px');st.setProperty('--h',nar?H/s+'px':big?H/s+'px':'419px');
 pos=[0,0];place();list()}
/* minimize and close are there for the looks only (VO), just maximize works */
$('wmax').onclick=()=>{big=!big;fit()};$('lib').onclick=()=>document.body.classList.toggle('lib');
$('top').onpointerdown=e=>{if(big||document.body.classList.contains('nar')||e.target.closest('button,input,label,#lcd'))return;
 const o=[e.clientX-pos[0],e.clientY-pos[1]];$('top').setPointerCapture(e.pointerId);
 $('top').onpointermove=m=>{const lx=innerWidth*.6,ly=innerHeight*.45;pos=[Math.max(-lx,Math.min(lx,m.clientX-o[0])),Math.max(-ly,Math.min(ly,m.clientY-o[1]))];place()};
 $('top').onpointerup=$('top').onpointercancel=()=>$('top').onpointermove=null};
addEventListener('resize',fit);
/* fka.world/song/phone-off opens with that song ready; browsers only allow sound after a click */
{const s=location.pathname.match(/^\/song\/([^/]+)/)?.[1],t=s&&tracks.find(t=>t.slug==s.toLowerCase());if(t)load(t);else if(s)load(null)}
side();head();fit();lcd();if(sel)see(sel);

/* keeps the LCD pixel grid aligned to real screen pixels */
{const g=()=>{const d=devicePixelRatio||1;document.documentElement.style.setProperty('--g',Math.max(3,Math.round(3*d))/d+'px')};g();addEventListener('resize',g)}

/* ---------- CURSOR ---------- */
/* CUR_PX is the size of one cursor pixel: 1 = like the system cursor, 1.5 = half as big again */
{const CUR_PX=1.5,c=$('cur');let kind='';
 /* over the native scrollbars the system cursor takes over: browsers send no movement while one is dragged */
 const onBar=e=>{const b=$('body');if(e.target!=b)return false;const r=b.getBoundingClientRect();return(e.clientX-r.left)/r.width>b.clientWidth/b.offsetWidth||(e.clientY-r.top)/r.height>b.clientHeight/b.offsetHeight};
 const move=e=>{if(e.pointerType!='mouse'||onBar(e)){c.hidden=true;document.documentElement.classList.remove('mc');return}
  const d=devicePixelRatio||1,px=Math.max(1,Math.round(CUR_PX*d))/d,t=e.target.closest?e.target:document.body,
   k=t.matches('.rz,#srz')||$('head').classList.contains('rs')?'size':t.closest('a[href]')?'hand':t.matches('input[type=text]')?'text':'arrow',[x,y,w,h,img]=CURSORS[k];
  if(k!=kind){kind=k;c.style.backgroundImage=`url("${img}")`}
  c.style.width=w*px+'px';c.style.height=h*px+'px';
  c.style.transform=`translate(${Math.round((e.clientX-x*px)*d)/d}px,${Math.round((e.clientY-y*px)*d)/d}px)`;
  c.hidden=false;document.documentElement.classList.add('mc')};
 for(const n of['pointermove','pointerover','pointerdown','pointerup'])addEventListener(n,move,{capture:true,passive:true});
 document.documentElement.addEventListener('pointerleave',()=>c.hidden=true)}
