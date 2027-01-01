/* ---------- STATE ---------- */
let src='music',albums=true,flow=false,pane=false,sel=null,sort='id',dir=1,play=null,big=false,shuf=false,rep=0;
const au=new Audio,dur=()=>isFinite(au.duration)?au.duration:play.t.sec;
const SLOGAN=$('rsub').textContent;
const isNar=()=>document.body.classList.contains('nar');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* from one hour on h:mm:ss (podcasts) */
const mm=s=>(s<3600?Math.floor(s/60):Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0'))+':'+String(Math.floor(s%60)).padStart(2,'0');
/* columns: one order and one set of widths for all views. The album view leaves out Album, its covers already show it.
   W.name=0 means "take the free space"; the first resize freezes it and spare space moves to the right edge */
let ORDER=['name','sec','artist','album','date','year','genre'];
const W={cover:100,n:30,name:0,sec:38,artist:60,album:102,date:58,year:30,genre:66},LABEL={name:'Titel',sec:'Länge',artist:'Interpret',get album(){return src=='pod'?'Podcast':'Album'},date:'Datum',year:'Jahr',genre:'Genre'};
/* wider columns on the page Podcasts: these widths are swapped with the normal ones when the page is opened or left */
const WPOD={sec:52,album:136};let podW=false;
const swapW=()=>{if(podW==(src=='pod'))return;podW=!podW;for(const k in WPOD)[W[k],WPOD[k]]=[WPOD[k],W[k]]};
/* the page Podcasts shows the date of the episode instead of artist, year and genre */
const cols=()=>ORDER.filter(k=>(k!='album'||!albums)&&(src=='pod'?!['artist','year','genre'].includes(k):k!='date'));
const COLS=()=>[...albums?[['id',LABEL.album],['n','']]:[['id','']],...cols().map(k=>[k,LABEL[k]])];
function setCols(){swapW();const c=['n',...cols()],s=$('list').style;s.setProperty('--cols',c.map(k=>k=='name'&&!W.name?'minmax(90px,1fr)':W[k]+'px').join(' ')+(W.name?' minmax(0,1fr)':' 0px'));
 s.setProperty('--cw',W.cover+'px');s.setProperty('--tw',c.reduce((a,k)=>a+(W[k]||90),0)+'px')}
const cmp=(a,b,k)=>typeof a[k]=='string'?a[k].localeCompare(b[k],'de'):a[k]-b[k];
/* ---------- MEMORY ---------- */
/* Kept in the visitor's browser: playlists, unticked songs, folded sections, the view of each page.
   Not kept on purpose (VO): the last song, columns, sorting and the last page; everybody starts at Musik with an empty LCD */
const put=(k,v)=>{try{localStorage.setItem('fka-'+k,JSON.stringify(v))}catch{}};
const got=k=>{try{return JSON.parse(localStorage.getItem('fka-'+k))}catch{return null}};
const keepOff=()=>put('off',tracks.filter(t=>!t.on).map(key)),keepShut=()=>put('shut',SIDE.filter(g=>g.fold&&!g.hide&&!g.open).map(g=>g.h));

/* ---------- PLAYLISTS ---------- */
/* the visitor's own playlists, kept in their browser: {id, name, t: song keys in order}. A key is cover slug / track number */
const key=t=>t.pod?'pod/'+t.slug:t.home?'ipod/'+t.slug:t.cover.slice(7,-4)+'/'+t.n;
const readLists=()=>{const l=got('playlists');return Array.isArray(l)?l.filter(l=>l?.id&&Array.isArray(l.t)):[]};
let lists=readLists(),edit=null;
const keep=()=>put('playlists',lists);
/* changed in another tab: take it over, otherwise this tab would overwrite it later */
addEventListener('storage',e=>{if(e.key!='fka-playlists'||edit!=null)return;lists=readLists();if(src.startsWith('pl')&&!mine())src='music';all()});
const mine=()=>lists.find(l=>l.id==src);
/* A song may be in a playlist as often as the visitor likes (VO). Its first place in the list is the track itself, every further one
   a copy that inherits everything from it: base = the track, nth = 1, 2, ..., id = track id + 1000 * nth */
const base=t=>t?.base||t,copies=new Map;
const copy=(t,nth)=>{if(!nth)return t;const id=t.id+1000*nth;if(!copies.has(id))copies.set(id,Object.assign(Object.create(t),{base:t,nth,id}));return copies.get(id)};
const byId=n=>n&&copy(tracks[n%1000-1],Math.floor(n/1000));
const places=(l,t)=>l.t.flatMap((k,i)=>k==key(t)?[i]:[]),place=(l,t)=>places(l,t)[t.nth||0];
/* move a song inside a playlist: to = the place in front of which it goes. The selected and the playing song may be a copy whose number changes */
function move(l,t,to){const from=place(l,t),old=[t,play?.t].map(x=>x&&place(l,x));if(from<0)return;if(to>from)to--;
 l.t.splice(to,0,...l.t.splice(from,1));
 const now=i=>i==from?to:i>from&&i<=to?i-1:i<from&&i>=to?i+1:i,at=i=>{const k=l.t[now(i)];return copy(tracks.find(x=>key(x)==k),l.t.slice(0,now(i)).filter(x=>x==k).length)};
 sel=at(old[0]);if(old[1]>=0)play.t=at(old[1]);keep()}
/* a copy only exists in its playlist, everywhere else its track stands for it */
const live=t=>t?.base&&!(mine()&&place(mine(),t)>=0)?t.base:t;
const songsIn=()=>{const l=mine();return l?tracks.flatMap(t=>places(l,t).map((_,nth)=>copy(t,nth))):tracks.filter(SHOW[src]||(()=>false))};
const view=()=>{const l=mine(),V=viewAll();return l&&sort=='id'?V.sort((a,b)=>(place(l,a)-place(l,b))*dir):V};
const viewAll=()=>{const q=$('q').value.trim().toLowerCase(),byRel=['id','artist','date','year','genre'].includes(sort);
 return songsIn().filter(t=>!q||[t.name,t.artist,t.album,t.year].join(' ').toLowerCase().includes(q))
 .sort((a,b)=>albums?(byRel?cmp(a,b,sort=='id'?'rel':sort)*dir||a.id-b.id:a.rel-b.rel||cmp(a,b,sort)*dir||a.id-b.id):cmp(a,b,sort)*dir||a.id-b.id)};
/* the speaker beside the song in the display; without sound waves while paused (VO) */
const mark=t=>live(play?.t)==t&&t.file?au.paused?'sp0':'sp':'';
const cur=()=>play?.t||sel||tracks[0];

/* the logo from the LCD again, on top of the sidebar; only phones show it */
const LOGO=$('logo').outerHTML.replace('id="logo"','class="slogo"');
const item=([id,n,i,o={}])=>o.url?`<a class="it" href="${o.url}" target="_blank" rel="noopener">${ic(i)}<span>${esc(n)}</span>${ic('ext')}</a>`:o.to?`<button class="it" data-to="${o.to}">${ic(i)}<span>${esc(n)}</span></button>`:id==edit?`<div class="it" aria-current="true">${ic(i)}<input id="ren" type="text" value="${esc(n)}" maxlength="60" aria-label="Name der Wiedergabeliste" autocomplete="off" spellcheck="false"></div>`:`<button class="it" data-src="${id}" aria-current="${id==src}" title="${esc(n)}">${ic(i)}<span>${esc(n)}</span>${o.ej?ic(id==src?'ejw':'ejs',.8):''}</button>`;
const own=()=>lists.map(l=>[l.id,l.name,'plist']);
function side(){$('side').innerHTML='<div id="nav">'+SIDE.map((g,gi)=>g.hide||g.own&&!lists.length?'':`<section class="${g.only||''}${g.fold&&!g.open?' shut':''}"><h2>${g.fold?`<button data-fold="${gi}" aria-expanded="${!!g.open}">${ic(g.open?'td':'tr')}${g.h}</button>`:g.h}</h2>${g.text?`<p>${esc(g.text)}</p>`:(g.own?own():g.items).map(item).join('')}</section>`).join('')+'</div>'+(pane?`<div id="pane"><b>${play?'Aktueller Titel':'Ausgewählter Titel'}</b><img src="${cur().cover}" alt="Cover: ${esc(cur().album)}" draggable="false"></div>`:'')}
let colDrag=null;
function head(){$('list').classList.toggle('av',albums);$('list').classList.toggle('cf',flow);$('flow').hidden=!flow;setCols();$('head').innerHTML=COLS().map(([k,l])=>`<button data-k="${k}" aria-label="Sortieren nach ${l||'Nummer'}"${k==sort?' data-on':''}${k==colDrag?' class="mv"':''}>${k==sort?ic(dir>0?'up':'down',1,'ar'):''}${l}<i class="rz"></i></button>`).join('')+'<span></span>';$('head').scrollLeft=$('body').scrollLeft}
const text=k=>t=>`<span title="${esc(t[k])}">${esc(t[k])}</span>`;
const CELL={name:t=>`<span class="c2"><b data-ck>${ic(t.on?'on':'no')}</b><span title="${esc(t.name)}">${esc(t.name)}</span></span>`,sec:t=>`<span class="c3">${t.time}</span>`,artist:text('artist'),album:text('album'),date:t=>`<span>${t.date?t.date.split('-').reverse().join('.'):''}</span>`,year:t=>`<span>${t.year}</span>`,genre:text('genre')};
const row=t=>`<div class="r ${t.on?'':'off'}" role="option" id="r${t.id}" data-n="${t.id}" aria-selected="${sel==t}"><span class="c1">${mine()?place(mine(),t)+1:t.n}<i>${mark(t)?ic(mark(t)):''}</i></span>${cols().map(k=>CELL[k](t)).join('')}<span></span></div>`;
const blank=(n,at='')=>(`<div class="r" aria-hidden="true"${at}>`+'<span></span>'.repeat(cols().length+2)+'</div>').repeat(Math.max(0,n));
/* empty rows from the last song down to the bottom edge; rowsUsed = rows the songs take */
let rowsUsed=0;
const rest=()=>{const n=Math.ceil($('body').clientHeight/(isNar()?26:14))-rowsUsed;return n<1?'':albums&&rowsUsed?`<div class="g" data-rest><div class="cv"></div><div>${blank(n)}</div></div>`:blank(n,' data-rest')};
/* the height changed: only the empty rows and Cover Flow follow, so that the covers do not load again and flicker */
function tall(){if(!rowsUsed)return list();const b=$('body');b.querySelectorAll('[data-rest]').forEach(r=>r.remove());b.insertAdjacentHTML('beforeend',rest());if(flow)flowBuild(view())}
/* phones always show the radio page on top; they have no LCD, so the song stands there instead of the line under the title */
function list(){const R=src=='radio'||isNar();$('rsub').textContent=isNar()&&onAir&&play?play.t.name+(play.t.artist?' – '+play.t.artist:''):SLOGAN;if($('radio').hidden==R){$('radio').hidden=!R;/* later: on phones the first call comes before the two exist */if(R)setTimeout(()=>{pixels();guests()})}$('list').classList.toggle('ra',R);$('air').textContent='Radio '+(onAir?'stoppen':'starten');$('tape').hidden=!onAir;
 const V=view(),b=$('body'),y=b.scrollTop,nar=isNar();
 let h='',used=0;
 if(albums&&V.length){for(let i=0;i<V.length;){let j=i;while(V[j]?.rel==V[i].rel)j++;const g=V.slice(i,j),t=g[0],n=Math.max(g.length,Math.ceil((W.cover+11)/14));used+=n;
   h+=`<div class="g" role="group" aria-label="${esc(t.album)}"><div class="cv"><div><img src="${t.cover}" alt="" loading="lazy" draggable="false"><b title="${esc(t.album)}">${esc(t.album)}</b><span>${esc(t.by||t.artist)}</span></div></div><div>${g.map(row).join('')}${blank(n-g.length)}</div></div>`;i=j}}
 else{h=V.map(row).join('');used=V.length}
 rowsUsed=used;h+=rest();
 b.innerHTML=h+(V.length||!$('q').value?'':'<div id="none">Keine Titel gefunden</div>');
 $('head').style.paddingRight=b.offsetWidth-b.clientWidth+'px';
 b.scrollTop=y;sel?b.setAttribute('aria-activedescendant','r'+sel.id):b.removeAttribute('aria-activedescendant');
 if(flow)flowBuild(V);
 const s=V.reduce((a,t)=>a+t.sec,0),m=Math.round(s/60),h2=Math.floor(m/60),mb=String(Math.round(V.reduce((a,t)=>a+(t.mb??t.sec*.04),0))).replace(/\B(?=(\d{3})+$)/g,'’'); /* .04 MB per second = MP3 at 320 kbit/s */
 $('stat').textContent=!V.length?'':`${V.length} ${src=='pod'?'Episoden':'Titel'}, ${h2?h2+' Std., ':''}${m%60} Min.${nar?'':`, ${mb} MB`}`}
/* ---------- COVER FLOW ---------- */
/* a = first song of each album in view, p = position on screen, t = where it is heading, c = cover size */
const cf={a:[],p:0,t:0,c:0,key:'',run:0,last:0},calm=matchMedia('(prefers-reduced-motion:reduce)');
function flowBuild(V){const seen=new Set,h=$('flow').clientHeight;if(!h)return;
 cf.a=V.filter(t=>!seen.has(t.rel)&&seen.add(t.rel));cf.c=Math.round(Math.min(h*.7,h*.97-42));/* 42 = room for the two lines of text and the slider in a low window */$('flow').style.setProperty('--c',cf.c+'px');
 const key=cf.a.map(t=>t.rel).join(),fresh=key!=cf.key,n=cf.a.length-1;
 if(fresh){cf.key=key;$('covers').innerHTML=cf.a.map((t,i)=>`<div class="cw" data-c="${i}"><img src="${t.cover}" alt="${esc(t.album)}" draggable="false"><img src="${t.cover}" alt="" draggable="false"></div>`).join('')}
 const i=cf.a.findIndex(t=>t.rel==sel?.rel);cf.t=i>=0?i:fresh?0:Math.min(cf.t,Math.max(0,n));if(fresh)cf.p=cf.t;
 $('fbar').max=Math.max(0,n);$('fbar').hidden=n<1;flowText();flowRun()}
function flowText(){const t=cf.a[cf.t];$('ft').firstChild.textContent=t?.album||'';$('ft').lastChild.textContent=t?.by||t?.artist||'';$('fbar').value=cf.t}
function flowDraw(){const c=cf.c;[...$('covers').children].forEach((e,i)=>{const d=i-cf.p,m=Math.abs(d);
 if(m>9){e.style.display='none';return}
 const a=Math.max(-1,Math.min(1,d));e.style.display='';e.style.zIndex=100-Math.round(m*10);
 e.style.setProperty('--d',Math.max(0,1-m)); /* darker reflection behind the text */
 e.style.transform=`translate3d(${a*c*.88+(d-a)*c*.33}px,0,${-Math.abs(a)*c*.72}px) rotateY(${-a*55}deg)`})}
function flowRun(){if(cf.run)return;let was=performance.now();
 const step=now=>{cf.p+=(cf.t-cf.p)*(calm.matches?1:1-Math.exp(-(now-was)/110));was=now;if(Math.abs(cf.t-cf.p)<.002)cf.p=cf.t;
  flowDraw();cf.run=cf.p!=cf.t&&!cf.drag?requestAnimationFrame(step):0};
 cf.run=requestAnimationFrame(step)}
const pick=()=>document.querySelectorAll('#body [data-n]').forEach(r=>r.setAttribute('aria-selected',r.dataset.n==sel?.id));
/* the user moved to another album: select its first song and bring it to the top of the list */
function flowGo(i){i=Math.max(0,Math.min(cf.a.length-1,i));const t=cf.a[i];if(!t)return;
 if(i!=cf.t||sel?.rel!=t.rel){cf.t=i;sel=t;flowText();pick();pane&&side();const r=$('r'+t.id);if(r)$('body').scrollTop=r.offsetTop}
 flowRun()}
/* drag the lower edge of the stage up or down; the edge sticks to the cursor. A share of the height, so it follows the window */
$('frz').onpointerdown=e=>{if(e.button||!e.isPrimary)return;const h=$('frz'),L=$('list'),z=L.getBoundingClientRect().height/L.clientHeight,at=$('flow').clientHeight-e.clientY/z;h.setPointerCapture(e.pointerId);
 h.onpointermove=m=>{const H=L.clientHeight;L.style.setProperty('--cf',Math.max(110,Math.min(H-70,at+m.clientY/z))/H*100+'%');tall()};
 h.onlostpointercapture=()=>h.onpointermove=h.onlostpointercapture=null};
$('fbar').oninput=()=>flowGo(+$('fbar').value);
$('flow').onkeydown=e=>{const k={ArrowLeft:cf.t-1,ArrowRight:cf.t+1,Home:0,End:cf.a.length-1}[e.key];
 if(k!=null)flowGo(k);else if(e.key=='Enter')start(cf.a[cf.t],false,'still');else return;e.preventDefault()};
let wheel=0,wheelAt=0;
$('flow').addEventListener('wheel',e=>{e.preventDefault();if(e.timeStamp-wheelAt>250)wheel=0;wheelAt=e.timeStamp;
 wheel+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?33:1);const n=Math.trunc(wheel/50);if(n){wheel-=n*50;flowGo(cf.t+Math.max(-3,Math.min(3,n)))}},{passive:false});
/* drag to browse, click a cover to bring it forward, double-click to play */
$('flow').onpointerdown=e=>{if(e.button||e.target==$('fbar')||!cf.a.length)return;
 const x=e.clientX,p=cf.p,hit=e.target.closest('.cw')?.dataset.c,unit=cf.c*.4*parseFloat(document.documentElement.style.getPropertyValue('--s'));let moved=false;
 $('flow').setPointerCapture(e.pointerId);
 $('flow').onpointermove=m=>{const d=m.clientX-x;if(!moved&&Math.abs(d)<5)return;moved=cf.drag=true;cf.p=Math.max(-.4,Math.min(cf.a.length-.6,p-d/unit));flowDraw();flowGo(Math.round(cf.p))};
 const end=u=>{$('flow').onpointermove=$('flow').onpointerup=$('flow').onpointercancel=null;cf.drag=false;
  if(!moved&&hit!=null&&u.type=='pointerup'){const twice=cf.hit==hit&&u.timeStamp-cf.last<400;cf.hit=hit;cf.last=u.timeStamp;if(twice&&hit==cf.t){cf.last=0;return start(cf.a[cf.t],false,'still')}flowGo(+hit)}
  flowRun()};
 $('flow').onpointerup=$('flow').onpointercancel=end};

/* LCD lines that are too long: show the start for 4 s, scroll slowly to the end, wait 4 s, start again (VO).
   RUN_V is the speed in layout pixels per second */
const RUN_WAIT=4000,RUN_V=18;
function run(l){const t=l.firstChild,w=t.getBoundingClientRect().width,d=w-l.getBoundingClientRect().width,s=parseFloat(document.documentElement.style.getPropertyValue('--s'))||1;
 t.getAnimations().forEach(a=>a.cancel());const on=d>.5&&!matchMedia('(prefers-reduced-motion:reduce)').matches;l.classList.toggle('run',on);if(!on)return;
 const go=d/s/RUN_V*1000,all=go+2*RUN_WAIT,end=`translateX(${-d/w*100}%)`;
 t.animate([{transform:'none'},{transform:'none',offset:RUN_WAIT/all},{transform:end,offset:(RUN_WAIT+go)/all},{transform:end}],{duration:all,iterations:Infinity})}
/* measures again when the text, the window or the font changes the width */
const runSize=new ResizeObserver(es=>new Set(es.map(e=>e.target.closest('#l1,#l3'))).forEach(run));
for(const l of[$('l1'),$('l3')]){l.innerHTML='<span></span>';runSize.observe(l);runSize.observe(l.firstChild)}
const line=(l,x)=>{const t=l.firstChild;if(t.textContent!=x){t.textContent=x;run(l)}};
/* browser tab while a song plays, like Spotify (VO): "Reder • VO, SEELE". Guests move from "(Feat. ...)" to the artists. Otherwise the page's own title */
const TITLE=document.title,FEAT=/ \(Feat\. ([^)]+)\)/;
const tab=t=>[t.name.replace(FEAT,''),[...t.artist.split(' & '),t.name.match(FEAT)?.[1]].filter(Boolean).join(', ')].filter(Boolean).join(' • ');
/* halt = the mouse is on the play button while Shift is held: it turns into a stop button */
let halt=false;
function lcd(){const P=play,F=!!play?.t.file;$('lcd').classList.toggle('idle',!P);$('lcd').classList.toggle('hrs',F&&dur()>=3600);
 line($('l1'),P?play.t.name:'');
 line($('l3'),P?[play.t.artist,play.t.album].filter(Boolean).join(' – '):'');
 $('t0').textContent=F?mm(au.currentTime):'';$('t1').textContent=F?'-'+mm(Math.max(0,dur()-au.currentTime)):'';
 $('bc').hidden=!P||F;$('l2').classList.toggle('nf',!F);if(P&&$('bc').getAttribute('href')!=play.t.url){$('bc').href=play.t.url;$('bc').textContent=`Auf ${play.t.from||'Bandcamp'} hören`}
 $('fill').style.width=(F?au.currentTime/dur():0)*100+'%';
 $('bar').hidden=!F;
 /* draw the icon only when it changes: replacing it while the mouse button is down swallows the click */
 const on=F&&!au.paused,name=on?tab(play.t):TITLE;if(document.title!=name)document.title=name;const k=halt?'stop':on?'pause':'play';if($('play').dataset.k!=k){$('play').dataset.k=k;$('play').innerHTML=$('hold').innerHTML=ic(k);$('hold').setAttribute('aria-label',on?'Pause':'Weiter');$('play').setAttribute('aria-label',{stop:'Stopp',pause:'Pause',play:'Wiedergabe'}[k]);document.querySelectorAll('#body .c1 i:not(:empty)').forEach(i=>i.innerHTML=ic(on?'sp':'sp0'))}}
const all=()=>{srcView();side();head();list();lcd()};
const refresh=()=>{pane&&side();list();lcd()};

/* ---------- ACTIONS ---------- */
/* One <audio> element. play.t is the song in the display; songs without a file only show their Bandcamp link */
/* brings a song into view, only up or down, never sideways (VO). Normally to the middle of the list (VO).
   how: 'still' = not at all if it is already visible (chosen by hand in the list), 'edge' = just as far as needed (arrow keys) */
const see=(t,how)=>{const b=$('body'),r=$('r'+t.id);if(!r||!b.offsetHeight)return;
 const B=b.getBoundingClientRect(),R=r.getBoundingClientRect(),z=B.height/b.offsetHeight,y=(R.top-B.top)/z,h=R.height/z,H=b.clientHeight,out=y<-.5?-1:y+h>H+.5?1:0;
 if(how&&!out)return;b.scrollTop+=how=='edge'?out<0?y:y+h-H:y-(H-h)/2};
const link=t=>t?'/#/'+t.slug:'/';
const address=t=>history.replaceState(history.state,'',link(t));
function load(t){play=t?{t}:null;if(t)sel=t;
 if(t?.file)au.src=t.file;else{au.removeAttribute('src');au.load()}
 address(t);
 if('mediaSession'in navigator)navigator.mediaSession.metadata=t?.file?new MediaMetadata({title:t.name,artist:t.artist||t.album,album:t.album,artwork:[{src:new URL(t.cover,document.baseURI).href,...t.pod||t.home?{}:{sizes:'480x480',type:'image/jpeg'}}]}):null}
const go2=()=>au.play().catch(()=>lcd());
/* a song chosen by hand starts a new shuffle round */
function start(t,inDeck,how){if(!t)return;if(!inDeck){deckKey='';onAir=false}load(t);if(t.file)go2();refresh();see(t,how)}
function pause(){au.pause()}
/* after a pause the same song goes on, even when another one is selected; a double click or Enter starts that one (VO) */
function toggle(){if(play&&!au.paused)return pause();if(play?.t.file)return go2();if(src=='radio')return radio();if(shuf&&!sel&&!play)return void step(1,true);start(sel||view().find(t=>t.on&&t.file),false,'still')}
/* Shuffle: deck is the current view in random order, each song once. It covers all songs, also those without a file.
   auto = the player moves on by itself: it skips songs without a file, otherwise the music would stop there */
let deck=[],deckKey='';
/* FKA Radio (VO): plays all songs of Musik shuffled, without end, whatever page is open and whatever the shuffle button says.
   It ends with stop or as soon as a song is chosen by hand. Its page (#radio) has no list, only the button */
let onAir=false;
function radio(){if(onAir)return stop();onAir=true;deckKey='';air=[];airAt=-1;const t=stepAir(1);if(t)start(t,true);else onAir=false}
$('air').onclick=radio;/* phones: these four instead of the button while the radio is on (VO) */
$('hold').onclick=()=>toggle();$('rprev').onclick=()=>step(-1);$('rnext').onclick=()=>step(1);$('rstop').onclick=()=>stop();
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
/* order of the radio: air = everything played and planned, airAt = the current place in it. One round has every song once and the jingles
   more often (times() in data.js). It is made of SPLIT parts, and a song is at most once in each, so that the jingles are spread evenly.
   Songs that are in Musik more than once (single and album) are all in it, each on its own: the singles are the hits and shall play more often (VO).
   APART = at least so many other songs until the same title comes again, whichever version */
let air=[],airAt=-1;const APART=8,SPLIT=3;
const title=t=>t.name.split(' (')[0].toLowerCase();
function airRound(){const parts=Array.from({length:SPLIT},()=>[]),all=mix(tracks.filter(t=>SHOW.music(t)&&t.on&&t.file)),names=all.map(title);let k=0;
 /* versions of the same title side by side, so that they land in different parts */
 all.sort((a,b)=>names.indexOf(title(a))-names.indexOf(title(b)));
 for(const t of all)for(let n=times(t);n--;)parts[k++%SPLIT].push(t);
 /* an order that gets stuck at its end is drawn again; with only a few ticked songs the last one is taken as it is */
 for(const p of parts)for(let tries=60;tries--;){const pool=mix(p),out=air.slice(-APART),had=out.length;let ok=true;
  while(pool.length){const last=out.slice(-APART).map(title),i=pool.findIndex(t=>!last.includes(title(t)));ok&&=i>=0;out.push(...pool.splice(Math.max(0,i),1))}
  if(ok||!tries){air.push(...out.slice(had));break}}}
/* songs unticked in the meantime are left out */
function stepAir(d){if(d<0){airAt=Math.max(0,airAt-1);return air[airAt]}
 for(let tries=0;tries<2;tries++){while(++airAt<air.length)if(air[airAt].on&&air[airAt].file)return air[airAt];airRound();airAt--}
 return null}
function stepShuf(d,auto){const V=view().filter(t=>t.on),k=V.map(t=>t.id).sort((a,b)=>a-b).join(),now=live(play?.t);if(!V.length)return null;
 const others=()=>mix(V.filter(t=>t!=now)),had=V.includes(now);
 if(k!=deckKey){deckKey=k;deck=had?[now,...others()]:others()}
 let i=deck.indexOf(now);
 if(d<0)return deck[(i<0?0:i-1+deck.length)%deck.length];
 const find=()=>deck.findIndex((t,j)=>j>i&&(!auto||t.file));
 let j=find();
 if(j<0){if(auto&&!rep)return null;deck=others();if(had)deck.push(now);i=-1;j=find();if(j<0)return null}
 /* pull the found song forward, so that "back" returns to the one really heard */
 const[t]=deck.splice(j,1);deck.splice(i+1,0,t);return t}
function step(d,auto){if(d<0&&play?.t.file&&au.currentTime>3){au.currentTime=0;return}
 if(shuf||onAir){const t=onAir?stepAir(d):stepShuf(d,auto);if(t)start(t,true);return t}
 const now=live(play?.t),V=view().filter(t=>t.on&&t.file||t==now);if(!V.length)return;const i=V.indexOf(now);
 start(V[i<0?0:(i+d+V.length)%V.length])}
au.preload='metadata';
au.ondurationchange=()=>lcd();au.ontimeupdate=()=>lcd();
au.onplay=()=>{address(play?.t);lcd()};au.onpause=()=>lcd();
/* rep: 0 = off, 1 = the whole list, 2 = just this song */
au.onended=()=>{if(rep==2){au.currentTime=0;return go2()}
 const V=view().filter(t=>t.on&&t.file);if(shuf||onAir?!step(1,true):!rep&&V.at(-1)==live(play?.t)){onAir=false;load(null);refresh()}else if(!shuf&&!onAir)step(1)};
/* podcasts: SoundCloud's stream addresses run out after two minutes, so a later jump or a long pause can fail. Then the file is asked for
   again at the same place; only if that fails too within 10 s, the episode counts as not playable */
let again=0;
au.onerror=()=>{const t=play?.t;if(t?.pod&&t.file&&performance.now()-again>10000){again=performance.now();const at=au.currentTime,on=!au.paused;au.src=t.file;au.currentTime=at;if(on)go2();return}
 if(play){base(play.t).file='';refresh()}};
/* squared, because ears hear loudness that way */
const vol=()=>au.volume=($('volume').value/100)**2;$('volume').oninput=vol;vol();
/* keyboard media keys, headset buttons, lock screen */
if('mediaSession'in navigator)for(const[k,f]of[['play',go2],['pause',pause],['previoustrack',()=>step(-1)],['nexttrack',()=>step(1)]])navigator.mediaSession.setActionHandler(k,f);

$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('play').onclick=e=>e.shiftKey&&!isNar()?stop():toggle();
/* Shift + click on the play button stops and empties the LCD, like a reload (VO) */
function stop(){if(play){onAir=false;load(null);refresh()}}
{const look=on=>{on=on&&!isNar();if(on!=halt){halt=on;lcd()}},over=()=>$('play').matches(':hover');
 for(const n of['pointerenter','pointermove'])$('play').addEventListener(n,e=>look(e.shiftKey));
 $('play').addEventListener('pointerleave',()=>look(false));
 for(const n of['keydown','keyup'])addEventListener(n,e=>{if(e.key=='Shift')look(n=='keydown'&&over())});
 addEventListener('blur',()=>look(false))}
$('q').oninput=()=>{$('body').scrollTop=0;list()};
/* seek: click or drag */
const seek=e=>{if(play?.t.file){const r=$('bar').getBoundingClientRect();au.currentTime=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width))*dur();lcd()}};
$('bar').onpointerdown=e=>{$('bar').setPointerCapture(e.pointerId);seek(e);$('bar').onpointermove=seek};
$('bar').onpointerup=$('bar').onpointercancel=()=>$('bar').onpointermove=null;
for(const[id,f]of[['shuf',()=>{deckKey='';return shuf=!shuf}],['rep',()=>{rep=(rep+1)%3;$('rep').innerHTML=ic(rep==2?'rep1':'rep');$('rep').title=['Wiederholen: aus','Wiederholen: alle','Wiederholen: ein Titel'][rep];$('rep').setAttribute('aria-label',$('rep').title);return rep>0}],['art',()=>{pane=!pane;side();return pane}]])$(id).onclick=()=>$(id).setAttribute('aria-pressed',f());
/* Every page (Musik, Podcasts, the iPods, the CD) keeps its own view (VO): views = {music:'flow', ...}.
   FIRST = what new visitors see (VO), all other pages start with the albums.
   Playlists always open as a list and have no album view (VO). The buttons change that only until the playlist is left; it is not stored */
let views={},viewSrc=src;const FIRST={pod:'flow',cd:'flow'};
const viewOf=()=>mine()?'list':Object.values(VIEWS).includes(views[src])?views[src]:FIRST[src]||'album';
/* v: 'list', 'album' or 'flow' */
const VIEWS={vl:'list',va:'album',vf:'flow'};
const useView=v=>{albums=v=='album';flow=v=='flow';for(const b in VIEWS)$(b).setAttribute('aria-pressed',VIEWS[b]==v);if(!COLS().some(([k])=>k==sort)){sort='id';dir=1}};
const srcView=()=>{if(src==viewSrc)return;viewSrc=src;sel=live(sel);$('va').disabled=!!mine()||src=='radio';$('vl').disabled=$('vf').disabled=src=='radio';useView(viewOf())};
const setView=v=>{if(v=='album'&&mine()||src=='radio')return;useView(v);if(!mine()){views[src]=v;put('view',views)}$('body').scrollTop=0;head();list();sel&&see(sel)};
for(const b in VIEWS)$(b).onclick=()=>setView(VIEWS[b]);
const goCur=()=>{const t=base(play?.t);if(t){src=homeOf(t);sel=t;$('q').value='';all();see(t)}};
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
/* data-to: scrolls to a part of the page (guestbook on phones), or as far down as it goes */
$('side').onclick=e=>{const to=e.target.closest('[data-to]');if(to)return $(to.dataset.to).scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});const f=e.target.closest('[data-fold]'),s=e.target.closest('[data-src]');if(f){const g=SIDE[f.dataset.fold];g.open=!g.open;keepShut();side()}else if(s){src=s.dataset.src;$('body').scrollTop=0;document.body.classList.remove('lib');all();
 if(mine()){if(e.detail==2)rename(src);else $('side').querySelector(`[data-src="${src}"]`).focus()}}};
/* playlists: + makes one, double click renames, Delete removes the playlist or the selected song in it.
   Emptying the name and pressing Enter removes the playlist too. Never a dialog (VO) */
const drop=l=>{lists=lists.filter(x=>x!=l);keep();src='music';all()};
function rename(id){edit=id;side();const i=$('ren');i.focus();i.select();
 const done=(save,enter)=>{if(edit==null)return;edit=null;const l=lists.find(l=>l.id==id),n=i.value.trim();if(enter&&!n)return drop(l);if(save&&n){l.name=n;keep()}
  if(i.isConnected)i.parentNode.outerHTML=item([l.id,l.name,'plist'])};
 i.onblur=()=>done(true);i.onkeydown=e=>{if(e.key=='Tab'){e.preventDefault();return done(true)}if(e.key=='Enter'||e.key=='Escape'){e.stopPropagation();e.preventDefault();done(e.key=='Enter',e.key=='Enter');$('side').querySelector(`[data-src="${id}"]`)?.focus()}}}
$('add').onclick=()=>{const id='pl'+Date.now();lists.push({id,name:'Neue Wiedergabeliste',t:[]});keep();SIDE.find(g=>g.own).open=1;keepShut();src=id;sel=null;$('q').value='';all();rename(id)};
/* only Delete here, not Backspace (VO) */
$('side').onkeydown=e=>{const l=mine();if(l&&e.key=='Delete'&&e.target.dataset.src==src){e.preventDefault();drop(l)}};
const DEL=e=>e.key=='Delete'||e.key=='Backspace';
/* drag a song, or in the album view a cover with all its songs, onto a playlist. Mouse only, touch has to scroll.
   While dragging, a faint copy of the row or cover follows the mouse, starting exactly on top of it; no message or pop-up afterwards (VO).
   Inside a playlist the same drag changes the order, a line shows where the song will go. Only while it is sorted by the first column, its own order */
let dragged=false;
$('body').onpointerdown=e=>{dragged=false;const b=$('body'),cv=e.target.closest('.cv img'),songs=cv?[...cv.closest('.g').querySelectorAll('[data-n]')].map(r=>byId(r.dataset.n)):[rowOf(e)];if(!songs[0]||e.button||e.pointerType!='mouse'||e.target.closest('[data-ck]'))return;
 let to=null,ins=-1,last=null,roll=0;const L=!cv&&sort=='id'&&mine(),line=document.createElement('div');line.id='ins';
 let g=null;const el=cv||$('r'+songs[0].id),at=el.getBoundingClientRect();
 /* on window: a fast mouse can be over the sidebar before the list notices */
 const end=()=>{g?.remove();line.remove();clearInterval(roll);window.onpointermove=window.onpointerup=window.onpointercancel=null;to?.classList.remove('drop')};
 const aim=()=>{ins=-1;line.remove();const r=b.getBoundingClientRect(),x=last.clientX,y=last.clientY;if(!L||to||x<r.left||x>=r.right||y<r.top||y>=r.bottom)return;
  const rows=[...b.querySelectorAll('[data-n]')];if(!rows.length)return;
  const over=rows.find(o=>y<o.getBoundingClientRect().bottom)||rows.at(-1),q=over.getBoundingClientRect(),low=y>q.top+q.height/2;
  ins=place(L,byId(over.dataset.n))+(low==dir>0?1:0);
  line.style.top=Math.max(0,over.offsetTop+(low?over.offsetHeight:0)-1)+'px';b.append(line)};
 /* near the upper or lower edge the list scrolls along */
 const edge=()=>{const r=b.getBoundingClientRect(),h=14*g.z,y=last.clientY,d=y<r.top+h?-1:y>r.bottom-h?1:0;if(ins<0||!d)return;const was=b.scrollTop;b.scrollTop+=d*7;if(b.scrollTop!=was)aim()};
 window.onpointermove=m=>{last=m;if(!dragged){if(Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<5)return;dragged=true;b.setPointerCapture(e.pointerId);
   const c=getComputedStyle(el);g=el.cloneNode(true);g.id='ghost';
   for(const k of['width','height','gridTemplateColumns','backgroundColor','color','border','boxShadow'])g.style[k]=c[k];
   const w=$('win').getBoundingClientRect(),s=w.width/$('win').offsetWidth;g.style.left=(at.left-w.left)/s-$('win').clientLeft+'px';g.style.top=(at.top-w.top)/s-$('win').clientTop+'px';g.z=s;$('win').append(g);if(L)roll=setInterval(edge,50)}
  g.style.transform=`translate(${(m.clientX-e.clientX)/g.z}px,${(m.clientY-e.clientY)/g.z}px)`;
  const o=document.elementFromPoint(m.clientX,m.clientY)?.closest('[data-src]'),n=o&&lists.some(l=>l.id==o.dataset.src)?o:null;
  if(n!=to){to?.classList.remove('drop');n?.classList.add('drop');to=n}
  aim()};
 window.onpointerup=()=>{const l=to&&lists.find(l=>l.id==to.dataset.src),i=ins;end();if(i>=0&&dragged){move(L,songs[0],i);return refresh()}if(!l)return;
  l.t.push(...songs.map(key));keep();if(l==mine())list()};
 window.onpointercancel=end};
const rowOf=e=>byId(e.target.closest('[data-n]')?.dataset.n);
$('body').onclick=e=>{if(dragged){dragged=false;return}if(document.body.classList.contains('lib'))return document.body.classList.remove('lib');
 const t=rowOf(e);if(!t)return;if(isNar())return start(t);if(e.target.closest('[data-ck]')){base(t).on=!t.on;keepOff();return list()}
 if(e.detail==2)return start(t,false,'still');
 sel=t;pane&&side();pick();if(flow)flowBuild(view())};
$('body').onkeydown=e=>{const l=mine();if(l&&sel&&DEL(e)){e.preventDefault();const V=view(),i=V.indexOf(sel);if(i<0)return;const gone=sel;l.t.splice(place(l,gone),1);keep();
  /* the later copies of the same song move up by one */
  const up=t=>t?.base&&t.base==base(gone)&&t.nth>(gone.nth||0)?copy(t.base,t.nth-1):t;
  sel=up(V[i+1]||V[i-1])||null;if(play)play.t=up(play.t);return refresh()}
 const V=view(),i=V.indexOf(sel),d={ArrowDown:1,ArrowUp:-1}[e.key];
 if(d){sel=V[Math.max(0,Math.min(V.length-1,i+d))]||null;refresh();sel&&see(sel,'edge')}
 else if(e.key=='Enter')start(sel,false,'still');else return;e.preventDefault()};

/* menus */
const go=s=>()=>{src=s;all()},check=v=>()=>{tracks.forEach(t=>t.on=v);keepOff();list()};
/* [label, what it does]: a function, an address, null = grayed out, or a list = submenu */
const MENU={Datei:[['Neu',[['Wiedergabeliste',()=>$('add').click()]]],['Fenster schließen',null],['Neu starten',stop],['Mediathek synchronisieren',null],['Stream öffnen …',null],['Podcast abonnieren …',null]],
 Bearbeiten:[['Alle Titel markieren',check(true)],['Alle Markierungen aufheben',check(false)],['Suchen',()=>$('q').focus()],['Link zum Titel kopieren',()=>navigator.clipboard?.writeText(location.origin+link(cur()))]],
 Steuerung:[['Wiedergabe / Pause',toggle],['Nächster Titel',()=>step(1)],['Vorheriger Titel',()=>step(-1)],['Zufällig',()=>$('shuf').click()],['Wiederholen',()=>$('rep').click()]],
 get Darstellung(){return[['Als Liste',src=='radio'?null:()=>setView('list')],['Als Alben',mine()||src=='radio'?null:()=>setView('album')],['Als Cover Flow',src=='radio'?null:()=>setView('flow')],['Cover ein-/ausblenden',()=>$('art').click()],['Gehe zum aktuellen Titel',goCur],['Fenster maximieren',()=>$('wmax').click()]]},
 Links:LINKS,
 Erweitert:[['Nach Erscheinung sortieren',()=>{sort='id';dir=1;head();list()}],['Presse',null],['Social Media',SOCIAL.map(([n,url])=>['Instagram: '+n,url])]],
 Hilfe:[['Anleitung',()=>about('Anleitung')],['Info',()=>about('Info')]]};
$('menus').innerHTML=Object.keys(MENU).map(m=>`<button data-m="${m}" aria-haspopup="true" aria-expanded="false"><u>${m[0]}</u>${m.slice(1)}</button>`).join('');
let pop=null;const shut=()=>{pop?.remove();pop=null;document.querySelectorAll('#menus>button').forEach(b=>b.setAttribute('aria-expanded',false))};
const entry=([l,f])=>{const link=typeof f=='string',x=document.createElement(link?'a':'button');x.textContent=l;if(link){x.href=f;x.target='_blank';x.rel='noopener'}x.disabled=!f;
 /* a submenu shows while the mouse or the focus is on it (site.css) */
 if(Array.isArray(f)){const d=document.createElement('div'),s=document.createElement('div');d.className='sub';x.ariaHasPopup='true';x.innerHTML+=ic('trm');x.onclick=()=>x.focus();s.append(...f.map(entry));d.append(x,s);return d}
 x.onclick=()=>{setTimeout(shut);link||f()};return x};
const open=b=>{shut();pop=document.createElement('div');pop.id='pop';pop.style.left=b.offsetLeft+2+'px';pop.style.top='18px';pop.append(...MENU[b.dataset.m].map(entry));$('win').append(pop);b.setAttribute('aria-expanded',true)};
$('menus').onclick=e=>{const b=e.target.closest('button');if(b)b.ariaExpanded=='true'?shut():open(b)};
$('menus').onmouseover=e=>{const b=e.target.closest('button');if(pop&&b&&b.ariaExpanded!='true')open(b)};
addEventListener('pointerdown',e=>{if(pop&&!e.target.closest('#pop,#menus'))shut()});
/* everywhere (VO): space = play/pause, left/right = previous/next song. Not while typing, in an open menu or pop-up.
   In Cover Flow left/right browse the covers instead (its own handler comes first) */
const KEYS={' ':toggle,ArrowLeft:()=>step(-1),ArrowRight:()=>step(1)};
const forKeys=e=>KEYS[e.key]&&!e.defaultPrevented&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey&&!pop&&!$('about')&&!isNar()&&!e.target.closest?.('input[type=text],textarea');
addEventListener('keydown',e=>{if(!forKeys(e))return;e.preventDefault();if(!e.repeat)KEYS[e.key]()});
/* a button that still has the focus must not be pressed by space as well */
addEventListener('keyup',e=>{if(e.key==' '&&forKeys(e))e.preventDefault()});
/* no moving through the page with Tab, and Enter or space never press a button or link (VO). Tab only ends typing. Not on phones */
const press=e=>(e.key=='Enter'||e.key==' ')&&e.target.closest?.('button,a');
addEventListener('keydown',e=>{if(isNar())return;if(e.key=='Tab'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();if(e.target.matches?.('input[type=text],textarea'))e.target.blur()}else if(press(e))e.preventDefault()});
addEventListener('keyup',e=>{if(!isNar()&&press(e))e.preventDefault()});
addEventListener('keydown',e=>{if(e.key=='Escape'){shut();about(false);document.body.classList.remove('lib')}});

/* pop-ups in the menu Hilfe: how to use the player, and bio with social media, which phones show in the sidebar instead */
const HELP={Tasten:[['Leertaste','Wiedergabe / Pause'],['Pfeil links / rechts','vorheriger / nächster Titel'],['… in Cover Flow','Alben durchblättern'],['Enter','ausgewählten Titel abspielen'],['Delete','Titel aus einer Wiedergabeliste oder ganze Wiedergabeliste löschen']],
 Maus:[['Doppelklick auf Titel','abspielen'],['Shift + Klick auf Wiedergabe','stoppen'],['Doppelklick auf Wiedergabeliste','umbenennen'],['Titel oder Cover auf eine Wiedergabeliste ziehen','hinzufügen'],['Titel in einer Wiedergabeliste ziehen','Reihenfolge ändern'],['Titelleiste des Gästebuchs ziehen','Höhe ändern']]};
const PAGES={Anleitung:()=>Object.entries(HELP).map(([h,l])=>`<h3>${h}</h3><dl>${l.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`).join(''),
 Info:()=>`${LOGO}<p>${esc(BIO)}</p><nav aria-label="Social Media">${SOCIAL.map(([n,url,i])=>`<a class="it" href="${url}" target="_blank" rel="noopener">${ic(i)}<span>${esc(n)}</span>${ic('ext')}</a>`).join('')}</nav>`};
const about=name=>{const was=$('about');was?.remove();if(!name){if(was)$('body').focus({preventScroll:true});return}
 const d=document.createElement('div');d.id='about';
 d.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${name}"><header><b>${name}</b><button aria-label="Schließen">${ic('cx')}</button></header><div>${PAGES[name]()}</div></div>`;
 d.onclick=e=>{if(e.target==d||e.target.closest('button'))about(false)};
 d.tabIndex=-1;$('win').append(d);d.focus()};

/* window: starts as the original 650 x 419 layout, scaled to the screen and centered.
   size = in layout pixels, pos = upper left corner in screen pixels, null = centered. A reload resets both */
const size={w:650,h:419},MIN={w:560,h:300},REACH=60;let pos=null;
/* REACH pixels of the window always stay on the page, and the upper edge never leaves it, so it can always be grabbed again */
function spot(){const{clientWidth:W,clientHeight:H}=document.documentElement,win=$('win'),r=win.getBoundingClientRect(),free=pos&&!big&&!isNar();
 document.body.classList.toggle('free',!!free);if(!free){win.style.transform='';return}
 pos={x:Math.max(REACH-r.width,Math.min(W-REACH,pos.x)),y:Math.max(0,Math.min(H-REACH,pos.y))};
 /* directly on the window, not as a variable: that would restyle the whole page with every step */
 const s=parseFloat(document.documentElement.style.getPropertyValue('--s'));win.style.transform=`translate(${pos.x/s}px,${pos.y/s}px)`}
/* clientWidth, not innerWidth: on phones innerWidth grows with overflowing content */
function fit(){const{clientWidth:W,clientHeight:H}=document.documentElement,nar=W<700||H<500&&matchMedia('(pointer:coarse)').matches,st=document.documentElement.style;
 document.body.classList.toggle('nar',nar);document.body.classList.toggle('max',big&&!nar);
 const s=nar?Math.min(1.5,W/240):Math.max(1,Math.min(1.75,Math.floor(Math.min(W*.82/650,H*.84/419)*20)/20));
 st.setProperty('--s',s);
 st.setProperty('--w',nar||big?W/s+'px':Math.min(size.w,W/s)+'px');st.setProperty('--h',nar||big?H/s+'px':Math.min(size.h,H/s)+'px');
 spot();list()}
/* Move the window by its metal, resize it with the lower right corner (VO). Both are worked out from where the drag began,
   so the grabbed point sticks to the cursor: no easing, no snapping. Not while maximized */
const grab=(el,not,go)=>el.onpointerdown=e=>{if(e.button||!e.isPrimary||big||isNar()||not&&e.target.closest(not))return;
 const r=$('win').getBoundingClientRect(),d=devicePixelRatio||1,at={...pos||{x:Math.round(r.left*d)/d,y:Math.round(r.top*d)/d},w:r.width,h:r.height};
 el.setPointerCapture(e.pointerId);
 el.onpointermove=m=>go(at,m.clientX-e.clientX,m.clientY-e.clientY);
 el.onlostpointercapture=()=>el.onpointermove=el.onlostpointercapture=null};
const carry=(at,dx,dy)=>{pos={x:at.x+dx,y:at.y+dy};spot()};
const PARTS='button,input,label,a,#menus,#caps,#vol,#lcd,#views,#grip';
for(const id of['top','foot'])grab($(id),PARTS,carry);
/* double click on the top bar: maximize, and back again (VO) */
$('top').ondblclick=e=>{if(!isNar()&&!e.target.closest(PARTS))$('wmax').click()};
grab($('grip'),'',(at,dx,dy)=>{const st=document.documentElement.style,s=parseFloat(st.getPropertyValue('--s')),h=size.h;
 size.w=Math.max(MIN.w,(at.w+dx)/s);size.h=Math.max(MIN.h,(at.h+dy)/s);
 st.setProperty('--w',size.w+'px');st.setProperty('--h',size.h+'px');pos={x:at.x,y:at.y};spot();if(size.h!=h)tall()});
/* minimize and close are there for the looks only (VO), just maximize works */
$('wmax').onclick=()=>{big=!big;fit()};$('lib').onclick=()=>document.body.classList.toggle('lib');
addEventListener('resize',fit);
/* fka.world/#/single/phone-off opens with that song ready; browsers only allow sound after a click */
const linked=()=>{const h=location.hash.match(/^#\/(.+?)\/?$/)?.[1].toLowerCase();return h?tracks.find(t=>t.slug==h)||null:undefined};
/* reloading the page empties the LCD again, although the address still names the last song (VO) */
{const t=performance.getEntriesByType('navigation')[0]?.type=='reload'?null:linked();if(t){load(t);src=homeOf(t)}else if(t===null)load(null)}
/* Back and forward do not leave the window (VO), desktop only. Every history entry carries its number, `here` is where the visitor belongs;
   whoever lands on another entry is sent straight back. The entry to fall back on is added at the first click or key,
   because browsers skip entries that were added before one. Until then, only the mouse buttons and keys are blocked. */
let here=history.state;
if(typeof here!='number')history.replaceState(here=0,'');
const guard=()=>{if(here||isNar()||navigator.userActivation?.hasBeenActive===false)return;history.pushState(here=1,'')};
for(const n of['pointerup','click','keydown'])addEventListener(n,guard,true);
addEventListener('popstate',e=>{if(typeof e.state!='number')history.replaceState(++here,'');else if(e.state!=here)history.go(here-e.state)});
for(const n of['mousedown','mouseup','auxclick'])addEventListener(n,e=>{if((e.button==3||e.button==4)&&!isNar())e.preventDefault()},true);
addEventListener('keydown',e=>{if(e.altKey&&!e.ctrlKey&&!e.metaKey&&(e.key=='ArrowLeft'||e.key=='ArrowRight')&&!isNar()&&!e.target.closest?.('input[type=text],textarea'))e.preventDefault()});
/* a link pasted into the open page only changes the part after #, the browser does not reload */
addEventListener('hashchange',()=>{if(history.state!==here)return;const t=linked();if(!t)return address(play?.t);if(t==base(play?.t))return;onAir=false;load(t);src=homeOf(t);$('q').value='';all();see(t)});
/* what the browser remembers from the last visit */
{const off=got('off'),shut=got('shut'),v=got('view');
 if(Array.isArray(off))tracks.forEach(t=>t.on=!off.includes(key(t)));
 if(Array.isArray(shut))SIDE.forEach(g=>{if(g.fold)g.open=!shut.includes(g.h)});
 side();head();fit();/* until January 2027 one view was stored for all pages: it stays the view of Musik */
 views=typeof v=='string'?{music:v}:v||{};if(viewOf()!='album'){useView(viewOf());head();list()}}
lcd();if(sel)see(sel);

/* keeps the LCD pixel grid aligned to real screen pixels */
{const g=()=>{const d=devicePixelRatio||1;document.documentElement.style.setProperty('--g',Math.max(3,Math.round(3*d))/d+'px')};g();addEventListener('resize',g)}

/* ---------- SCROLL BARS ---------- */
/* The browser draws the bars of #body, but the clicks on them are handled here, on invisible strips on top.
   Over its own scroll bars the browser insists on its own cursor. BTN = arrow button, 20 = shortest thumb (site.css) */
{const b=$('body'),BTN=14;
 const fitBars=()=>{const w=b.offsetWidth-b.clientWidth,h=b.offsetHeight-b.clientHeight;$('sv').hidden=!w;$('sh').hidden=!h;$('sv').style.bottom=h+'px';$('sh').style.right=w+'px'};
 new ResizeObserver(fitBars).observe(b);
 const bar=(el,at,size,full,top,from,len)=>{
  const max=()=>b[full]-b[size];
  /* everything in layout pixels: position of the mouse on the bar, length of the track, start and length of the thumb */
  const read=e=>{const r=el.getBoundingClientRect(),z=r[len]/b[size],p=(e[at]-r[from])/z,T=b[size]-2*BTN,L=Math.min(T,Math.max(20,T*b[size]/b[full]));return{p,z,T,L,s:BTN+(max()?b[top]/max()*(T-L):0)}};
  el.onmousedown=e=>e.preventDefault();
  el.onpointerdown=e=>{if(e.button||max()<=0)return;el.setPointerCapture(e.pointerId);let last=e,timer=0;
   const a=read(e),was=b[top],d=a.p<BTN?-1:a.p>BTN+a.T?1:0;
   el.onpointermove=m=>last=m;
   if(d||a.p<a.s||a.p>a.s+a.L){
    /* arrow: a few rows, track: almost a page, until the thumb is under the mouse. Repeats while held */
    const way=d||(a.p<a.s?-1:1),go=()=>{const n=read(last),r=el.getBoundingClientRect(),on=last.clientX>=r.left&&last.clientX<r.right&&last.clientY>=r.top&&last.clientY<r.bottom;
     if(on&&(d?n.p<BTN==d<0&&(d<0||n.p>BTN+n.T):way<0?n.p<n.s:n.p>n.s+n.L))b[top]+=way*(d?42:b[size]*.875)};
    if(d)el.classList.add(d<0?'lo':'hi');
    go();timer=setTimeout(()=>timer=setInterval(go,50),300)}
   else el.onpointermove=m=>{b[top]=was+(m[at]-e[at])/a.z/(a.T-a.L)*max()};
   el.onlostpointercapture=()=>{clearTimeout(timer);clearInterval(timer);el.classList.remove('lo','hi');el.onpointermove=el.onlostpointercapture=null}};
  el.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const u=e.deltaMode==1?33:e.deltaMode==2?b.clientHeight:1,x=e.shiftKey&&!e.deltaX;b.scrollBy({left:(x?e.deltaY:e.deltaX)*u,top:x?0:e.deltaY*u})},{passive:false})};
 bar($('sv'),'clientY','clientHeight','scrollHeight','scrollTop','top','height');
 bar($('sh'),'clientX','clientWidth','scrollWidth','scrollLeft','left','width')}

/* no right-click menu of the browser (VO); phones keep theirs, a long press on a link needs it */
addEventListener('contextmenu',e=>{if(!isNar())e.preventDefault()});

/* ---------- DARK MODE OF THE LCD ---------- */
/* The double-D sign in the LCD (#dd) is a hidden switch, the only way into the dark mode (VO); the play sign on the left is always there
   for the balance, without a function. The change itself is in site.css (--df) */
$('dd').addEventListener('click',()=>$('lcd').classList.toggle('dark'));

/* ---------- DARK MODE OF THE PHONE PAGE ---------- */
/* its own switch in the upper right corner (VO), independent of the LCD. Starts light, the choice is kept in the browser. The colours are in site.css (.night) */
const night=(()=>{const B=document.body,m=document.querySelector('meta[name=theme-color]'),day=m.content;let on=got('night')===true;
 const show=()=>{B.classList.toggle('night',on);$('night').setAttribute('aria-checked',on);m.content=isNar()?on?'#1a1d25':'#d2d6e1':day};
 $('night').onclick=()=>{on=!on;put('night',on);show();pixels()};addEventListener('resize',show);show();
 /* without a touch listener iPhones do not show the pressed look */
 $('night').addEventListener('touchstart',()=>{},{passive:true});return()=>on&&isNar()})();

/* ---------- PIXEL LOGO ---------- */
/* the Yangboy$ logo on the radio page in 8-bit pixels (VO). It stands still; while the radio plays, drops run down through its columns:
   they take the pixels away and new ones fall into place. When the radio stops, the last drops finish.
   It starts with single drops and then gets stronger and weaker, like a simple visualizer (VO). It does not listen to the music: level() makes it up.
   On phones it never stops, also without the radio, and the logo is two in one (VO): every TURN ms the rain turns fka into Yangboy$ or back,
   within SWEEP ms. Each column has both logos (dots[0] = fka, dots[1] = Yangboy$) and shows face; goal is where all columns are heading.
   Now and then the glitch lets the other logo flash up. Elsewhere there is only Yangboy$.
   On top of it a glitch (VO): now and then two thin horizontal strips slip sideways for a moment and flash, glitch() below.
   DOT = size of a pixel, THIN = how little of the logo (0 to 255) is enough for a pixel: low, so that the fine ends stay (VO).
   In ms: RISE = until full strength, DOWN = a drop from top to bottom, GONE = how long a pixel is missing at most, FALL = it falls */
const pixels=(()=>{const DOT=.7,THIN=36,RISE=12000,DOWN=1500,GONE=340,FALL=260,TURN=8500,SWEEP=1900,c=$('yb'),x=c.getContext('2d'),g=document.createElement('canvas'),gx=g.getContext('2d',{willReadFrequently:true}),logo=new Image,fka=new Image;
 let both=false,goal=1,turn=0,flash=false,seen=true,run=0,last=0,from=0,size='',cols=[],p=1;logo.src='yangboys.png';
 {const s=$('logo').cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width',940);s.setAttribute('height',440);fka.src='data:image/svg+xml,'+encodeURIComponent(s.outerHTML)}
 const wait=now=>now+300+Math.random()*1100;
 /* strength 0 to about .45 = chance of a column to get a drop at each try; three slow waves that never meet the same way */
 const level=ms=>{const s=ms/1000,up=Math.min(1,ms/RISE);return Math.max(.03,.19+.13*Math.sin(s/2.9)+.09*Math.sin(s/1.3+1)+.06*Math.sin(s/.7+2))*(.1+.9*up*up)};
 /* strips = [first row, height, sideways in pixels, strength of the colour]. A glitch lasts 200 to 450 ms and jumps every 70 ms; the next one comes after 2.5 to 7 s */
 let strips=[],next=0,end=0,jump=0;
 const glitch=(now,live)=>{flash=false;if(!live){strips=[];next=0;return}next||=now+3000;
  if(now>=next){end=now+200+Math.random()*250;next=end+2500+Math.random()*4500;jump=0;strips=[.1,.55].map(y=>[Math.floor((y+Math.random()*.3)*g.height),2+Math.floor(Math.random()*4),0,1,both&&Math.random()<.5])}
  if(now>=end)strips=[];else if(now>=jump){flash=both&&Math.random()<.25;jump=now+70;for(const s of strips){s[2]=Math.round((2+Math.random()*4)*(Math.random()<.5?-1:1));s[3]=Math.random()<.5?.45:1}}};
 /* pixels are whole screen pixels, so that all of them are equally large */
 const grid=()=>{const z=c.getBoundingClientRect().width/c.offsetWidth*(devicePixelRatio||1),w=Math.round(c.offsetWidth*z),h=Math.round(c.offsetHeight*z);if(size==w+'x'+h+isNar())return;size=w+'x'+h+isNar();both=isNar();goal=both?0:1;turn=0;
  p=Math.max(1,Math.round(DOT*z));c.width=w;c.height=h;const n=g.width=Math.floor(w/p),m=g.height=Math.floor(h/p);gx.imageSmoothingQuality='high';
  const now=performance.now(),read=(im,y,h)=>{gx.clearRect(0,0,n,m);gx.drawImage(im,0,y,n,h);return gx.getImageData(0,0,n,m).data},fh=Math.round(n*440/940),data=[both?read(fka,Math.round((m-fh)/2),fh):null,read(logo,0,m)];
  /* t = when the next drop starts, dots = [row, when the drop gets there] */
  cols=Array.from({length:n},(_,i)=>{const dots=data.map(d=>{const l=[];if(d)for(let j=0;j<m;j++)if(d[(j*n+i)*4+3]>THIN)l.push([j,j/m*DOWN+Math.random()*180]);return l});return{dots,face:goal,to:goal,on:false,gone:0,t:wait(now)}})};
 const frame=now=>{run=0;if($('radio').hidden)return;if(both&&!seen)return;const air=onAir&&!au.paused&&!calm.matches,live=air||both&&!calm.matches;let busy=live;if(!air)from=0;else from||=now;
  if(now-last>=40||!live){last=now;const L=air?Math.max(both?.08:0,level(now-from)):live?.08:0;x.clearRect(0,0,c.width,c.height);x.fillStyle=night()?'#a3b1cf':'#7c89a3';glitch(now,live);
   if(both&&live){turn||=now+TURN/2;if(now>=turn){turn=now+TURN;goal=1-goal;for(const k of cols)if(!k.on)k.t=now+Math.random()*SWEEP}}
   cols.forEach((k,i)=>{
    if(k.on&&now-k.t>DOWN+180+k.gone+FALL){k.on=false;k.face=k.to;k.t=k.face==goal?wait(now):now+Math.random()*400}
    /* missed tries (other page, other tab) are left out, otherwise all columns would start at once */
    if(!k.on&&now>=k.t){if(live&&(k.face!=goal||now-k.t<300&&Math.random()<L)){k.on=true;k.to=goal;k.gone=GONE*(.3+Math.min(.7,L*2))}else k.t=wait(now)}
    busy||=k.on;
    const old=k.face,neu=k.on?k.to:old;
    for(const f of both?[0,1]:[1])for(const[j,at]of k.dots[f]){const e=k.on?now-k.t-at:-1;let dx=0,a=1,up=0,swap=flash;for(const s of strips)if(j>=s[0]&&j<s[0]+s[1]){dx=s[2];a*=s[3];swap||=s[4]}
     /* above the drop the new logo, below it still the old one */
     if(swap){if(f==old)continue}else{if(e<0?f!=old:e<k.gone||f!=neu)continue;if(e>=0&&e<k.gone+FALL){up=Math.ceil((1-(e-k.gone)/FALL)*7);if(up)a*=.5}}
     x.globalAlpha=a;x.fillRect((i+dx)*p,(j-up)*p,p,p)}})}
  if(busy)run=requestAnimationFrame(frame)};
 const draw=async()=>{try{await logo.decode();await fka.decode()}catch{return}if($('radio').hidden)return;grid();cancelAnimationFrame(run);last=0;frame(performance.now())};
 new ResizeObserver(draw).observe(c);new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&both)draw()}).observe(c);addEventListener('resize',draw);au.addEventListener('play',draw);return draw})();

/* ---------- GUESTBOOK ---------- */
/* its title bar pulls it up or down (VO); a reload resets it */
$('grz').onpointerdown=e=>{if(e.button||!e.isPrimary||isNar())return;const h=$('grz'),R=$('radio'),z=R.getBoundingClientRect().height/R.clientHeight,at=$('guest').offsetHeight+e.clientY/z;h.setPointerCapture(e.pointerId);
 h.onpointermove=m=>{const H=R.clientHeight;R.style.setProperty('--gb',Math.max(66,Math.min(H-33,at-m.clientY/z))/H*100+'%')};
 h.onlostpointercapture=()=>h.onpointermove=h.onlostpointercapture=null};
/* in the lower third of the radio page (VO). The entries are on the server: api/guestbook.mjs, locally serve.py. Newest first */
const guests=(()=>{const f=$('gform'),URL_='/api/guestbook',day=d=>new Date(d).toLocaleDateString('de-CH',{day:'2-digit',month:'2-digit',year:'numeric'}),
  say=s=>$('gsay').textContent=s,row=e=>`<li><b title="${esc(e.n)}">${esc(e.n)}</b><span>${esc(e.t)}</span><time>${day(e.d)}</time></li>`;
 let busy=false;
 /* the message is one line on desktop, where Enter sends it; on phones it has several lines (VO) and Enter starts a new one */
 f.t.onkeydown=ev=>{if(ev.key=='Enter'&&!isNar()&&!ev.isComposing){ev.preventDefault();f.requestSubmit()}};
 f.onreset=()=>say('');
 f.onsubmit=async ev=>{ev.preventDefault();const t=f.t.value.trim();if(busy||!t)return;busy=true;say('');
  try{const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({n:f.n.value,t})});
   if(r.status==429)say('Zu viele Einträge. Versuch es später nochmals.');else if(!r.ok)throw 0;
   else{$('gl').insertAdjacentHTML('afterbegin',row(await r.json()));$('gl').scrollTop=0;f.t.value=''}}
  catch{say('Das hat nicht geklappt. Versuch es später nochmals.')}busy=false};
 return async()=>{if(busy)return;try{const r=await fetch(URL_);if(!r.ok)throw 0;const a=await r.json();if(!busy){$('gl').innerHTML=a.map(row).join('');say('')}}catch{say('Das Gästebuch ist gerade nicht erreichbar.')}}})();

/* ---------- CURSOR ---------- */
/* CUR_PX is the size of one cursor pixel: 1 = like the system cursor, 1.5 = half as big again */
{const CUR_PX=1.5,c=$('cur');let kind='';
 const move=e=>{if(e.pointerType!='mouse'){c.hidden=true;document.documentElement.classList.remove('mc');return}
  const d=devicePixelRatio||1,px=Math.max(1,Math.round(CUR_PX*d))/d,t=e.target.closest?e.target:document.body,
   k=t.closest('#grip')?'corner':t.closest('#frz,#grz')?'ver':t.matches('.rz,#srz')||$('head').classList.contains('rs')?'size':t.closest('a[href],[data-to]')?'hand':t.matches('input[type=text],textarea')?'text':'arrow',[x,y,w,h,img]=CURSORS[k];
  if(k!=kind){kind=k;c.style.backgroundImage=`url("${img}")`}
  c.style.width=w*px+'px';c.style.height=h*px+'px';
  c.style.transform=`translate(${Math.round((e.clientX-x*px)*d)/d}px,${Math.round((e.clientY-y*px)*d)/d}px)`;
  c.hidden=false;document.documentElement.classList.add('mc')};
 for(const n of['pointermove','pointerover','pointerdown','pointerup'])addEventListener(n,move,{capture:true,passive:true});
 document.documentElement.addEventListener('pointerleave',()=>c.hidden=true)}
