/* ---------- ICONS: [width, height, svg] ---------- */
const lg=(id,...c)=>`<linearGradient id="${id}" x2="0" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
const K1='fill="none" stroke="#2f2f2f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const eject=(bg,fg)=>`<circle cx="6" cy="6" r="5.7" fill="${bg}"/><path d="M6 2.6 9.2 6.2H2.8zM2.8 7.2h6.4v1.5H2.8z" fill="${fg}"/>`;
const badge=(a,b,s,p)=>[9,9,`<defs>${lg('a',a,b)}</defs><circle cx="4.5" cy="4.5" r="4.3" fill="url(#a)" stroke="${s}" stroke-width=".4"/>${p}`];
const orange=r=>badge('#ffb04d','#f07d00','#c96300',`<path transform="rotate(${r} 4.5 4.5)" d="M1.6 4.7c1-2.6 1.9-2.6 2.9 0s1.9 2.600 2.900-.2" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>`);
const box=on=>[9,9,`<defs>${lg('a','#d5dce8','#a3b1c9')}</defs><rect x=".5" y=".5" width="8" height="8" rx=".8" fill="url(#a)" stroke="#6b7a96"/>${on?'<path d="M2.300 4.400 4 6.300 7.500 1.700" fill="none" stroke="#1b2333" stroke-width="1.500"/>':''}`];
const tri=(w,h,d,f)=>[w,h,`<path d="${d}" fill="${f}"/>`];
const chip=(a,b,p)=>[13,13,`<defs>${lg('a',a,b)}</defs><rect x=".5" y=".5" width="12" height="12" rx="3" fill="url(#a)" stroke="#0006" stroke-width=".5"/><path d="M1.300 3.500a2.200 2.200 0 0 1 2.200-2.200h6a2.200 2.200 0 0 1 2.200 2.200v2.200C8 6.800 5 6.800 1.300 5.700z" fill="#fff" opacity=".28"/>${p}`];
const NOTE='<path d="M5 9.400V4l4-.800v5.400" fill="none" stroke="#fff" stroke-width="1.100"/><ellipse cx="4.200" cy="9.500" rx="1.300" ry="1" fill="#fff"/><ellipse cx="8.200" cy="8.700" rx="1.300" ry="1" fill="#fff"/>';
const A={
lspot:chip('#5fd873','#189a3c','<path d="M3 9V7.500M5.300 9V4.500M7.700 9V3.300M10 9V6" stroke="#fff" stroke-width="1.300" stroke-linecap="round"/>'),
lapple:chip('#ff8fa5','#e0304f',NOTE),
lyt:chip('#ff7a6b','#c81e14','<path d="M4.800 3.700 9.600 6.500 4.800 9.300z" fill="#fff"/>'),
lbc:chip('#7cc3d6','#2b7f97','<circle cx="6.500" cy="6.500" r="3.500" fill="#fff"/><circle cx="6.500" cy="6.500" r="1.100" fill="#2b7f97"/>'),
lmx:chip('#d8473d','#96190f','<path transform="rotate(-24 6.500 6.500)" d="M5.200 2.700h2.600v2.500h2.500v2.600H7.800v2.500H5.200V7.800H2.700V5.200h2.500z" fill="#fff"/>'),
/* after the old Instagram icon, wished by VO */
lig:[13,13,`<defs>${lg('a','#f3ead9','#cdb698')}${lg('b','#9a6a4c','#6b412b')}<clipPath id="c"><rect x=".5" y=".5" width="12" height="12" rx="2.800"/></clipPath><radialGradient id="d" cx=".5" cy=".35"><stop stop-color="#5a86a8"/><stop offset=".55" stop-color="#1d3548"/><stop offset="1" stop-color="#0a1119"/></radialGradient></defs><g clip-path="url(#c)"><path d="M0 0h13v13H0z" fill="url(#a)"/><path d="M0 0h13v4.300H0z" fill="url(#b)"/><path d="M1.400 0h.75v4.300h-.75z" fill="#e8413c"/><path d="M2.150 0h.75v4.300h-.75z" fill="#f7c22e"/><path d="M2.900 0h.75v4.300H2.900z" fill="#4fb163"/><path d="M3.650 0h.75v4.300h-.75z" fill="#3f86e0"/></g><rect x="9.300" y="1.300" width="2.200" height="2.200" rx=".6" fill="#1c1a1c" stroke="#5a3625" stroke-width=".3"/><circle cx="6.500" cy="6.800" r="3.200" fill="#e9e2d6" stroke="#8b7a66" stroke-width=".4"/><circle cx="6.500" cy="6.800" r="2.450" fill="url(#d)"/><circle cx="6.500" cy="6.900" r="1" fill="#4a3566"/><circle cx="7.400" cy="5.800" r=".5" fill="#dcecf5"/><rect x=".5" y=".5" width="12" height="12" rx="2.800" fill="none" stroke="#3a241899" stroke-width=".5"/>`],
doc:[13,13,`<defs>${lg('a','#fff','#dfe6f2')}</defs><path d="M2.500.700h5.700l2.800 2.800v8.800H2.500z" fill="url(#a)" stroke="#5a6a88" stroke-width=".7"/><path d="M8.200.700v2.800H11" fill="#c3cee2" stroke="#5a6a88" stroke-width=".7"/><path d="M4.200 5.300h5M4.200 7.200h5M4.200 9.100h5M4.200 11h3" stroke="#2f62b8" stroke-width=".9"/>`],
ext:[8,8,'<path d="M2 6 6 2M2.800 2H6v3.200" fill="none" stroke="#5d6880" stroke-width="1.100"/>'],
note:[13,13,`<defs>${lg('a','#5db7ff','#1470d6 60%','#0b4fae').replace(/ 60%/,'')}</defs><path d="M4 1.900 12.400.600v8.900a2.300 1.800 0 1 1-1.600-1.700V4.100L5.600 4.900v5.800A2.300 1.800 0 1 1 4 9z" fill="url(#a)" stroke="#0c4796" stroke-width=".5"/><path d="M5 2.500l6.500-1" stroke="#b5e0ff" stroke-width=".7"/>`],
pod:[13,13,`<defs><radialGradient id="a"><stop stop-color="#b23be6"/><stop offset=".6" stop-color="#c778ee"/><stop offset="1" stop-color="#ddb0f3"/></radialGradient></defs><circle cx="6.500" cy="6" r="6" fill="url(#a)"/><circle cx="6.500" cy="6" r="4.100" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".8"/><rect x="4.700" y="3.300" width="3.600" height="5.200" rx="1.800" fill="#6b1a8f" stroke="#35064c" stroke-width=".6"/><path d="M5.200 5h2.600M5.200 6.300h2.600" stroke="#d9a3ee" stroke-width=".5"/><path d="M5.300 8.500h2.400L7.100 12.700H5.900z" fill="#2b0a3a"/>`],
radio:[13,13,`<g fill="none" stroke="#8f9298" stroke-width="1" stroke-linecap="round"><path d="M4.300 2.300a3 3 0 0 0 0 3.900M8.700 2.300a3 3 0 0 1 0 3.900"/><path d="M2.200.900a5 5 0 0 0 0 6.600M10.800.900a5 5 0 0 1 0 6.600" stroke="#aeb1b7"/></g><circle cx="6.500" cy="4.200" r="1.200" fill="#55585e"/><path d="M6.100 5h.8l2.800 7.700H3.300z" fill="#3a3d42"/><path d="M5.200 9.500h2.600" stroke="#9a9da3" stroke-width=".6"/>`],
bag:[13,13,`<defs>${lg('a','#8be86c','#3cb62b','#6fdc55')}</defs><path d="M4.300 3V1.900a2.200 1.500 0 0 1 4.400 0V3" fill="none" stroke="#1f5c1a" stroke-width=".9"/><path d="M1.200 3.300 2.400 2.400v9.900l-1.200-1z" fill="#227a1c"/><path d="M2.400 2.400h9.400v9.900H2.400z" fill="url(#a)" stroke="#2a7f22" stroke-width=".5"/><path d="M3 3h8.200v3.400C8 6 5 7.600 3 7.200z" fill="#fff" opacity=".35"/>`],
cart:[13,13,`<defs>${lg('a','#9cf07e','#46b935')}</defs><path d="M.600 1.500h1.800l2 6.900h6.700" fill="none" stroke="#1d5a1a" stroke-width="1.100" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 3h9.600l-1.500 4.600H4.300z" fill="url(#a)" stroke="#2a7f22" stroke-width=".6"/><path d="M6 3.300l.4 4M8 3.300v4M10.200 3.300l-.6 4" stroke="#2a7f22" stroke-width=".4"/><circle cx="5.500" cy="11" r="1.200" fill="#1c2a1b"/><circle cx="10" cy="11" r="1.200" fill="#1c2a1b"/>`],
plist:[13,13,`<defs>${lg('a','#fff','#cfdcf0')}</defs><rect x="1.300" y=".700" width="10.400" height="11.600" rx="1" fill="url(#a)" stroke="#5a6a88" stroke-width=".7"/><path d="M5.300 8.900V3.900l4-.900v5" fill="none" stroke="#1f63bd" stroke-width="1.100"/><ellipse cx="4.300" cy="9.100" rx="1.400" ry="1.100" fill="#1f63bd"/><ellipse cx="8.300" cy="8.200" rx="1.400" ry="1.100" fill="#1f63bd"/>`],
touch:[13,13,`<defs>${lg('a','#4a4a4c','#111')}${lg('b','#dfe9f2','#8fa9c4')}</defs><rect x="2.700" y=".300" width="7.600" height="12.400" rx="1.400" fill="url(#a)" stroke="#000" stroke-width=".4"/><rect x="3.500" y="1.900" width="6" height="8.200" fill="url(#b)"/><circle cx="6.500" cy="11.400" r=".700" fill="#111" stroke="#888" stroke-width=".3"/>`],
player:[13,13,`<defs>${lg('a','#4a4a4c','#111')}</defs><rect x="2.400" y=".300" width="8.200" height="12.400" rx="1.100" fill="url(#a)" stroke="#000" stroke-width=".4"/><rect x="3.500" y="1.500" width="6" height="4.100" fill="#cfd9e2"/><circle cx="6.500" cy="9" r="2.500" fill="#2d2d2f" stroke="#666" stroke-width=".4"/><circle cx="6.500" cy="9" r=".900" fill="#111" stroke="#666" stroke-width=".3"/>`],
disc:[13,13,`<defs>${lg('a','#fff','#cfd0cd')}</defs><circle cx="6.500" cy="6.500" r="6.200" fill="url(#a)" stroke="#6e6e6e" stroke-width=".5"/><g opacity=".8"><path d="M6.500 6.500 1.700 2.900A6 6 0 0 1 4 1z" fill="#7fd0f0"/><path d="M6.500 6.500 4 1a6 6 0 0 1 2.800-.500z" fill="#f7e07a"/><path d="M6.500 6.500 6.800.500A6 6 0 0 1 9 1z" fill="#f0a08a"/><path d="M6.500 6.500 11.300 10.100A6 6 0 0 1 9 12z" fill="#9adf8c"/><path d="M6.500 6.500 9 12a6 6 0 0 1-2.800.500z" fill="#f7e07a"/><path d="M6.500 6.500 6.200 12.500A6 6 0 0 1 4 12z" fill="#d6a4e6"/></g><circle cx="6.500" cy="6.500" r="2.100" fill="#e9e9e6" stroke="#999" stroke-width=".5"/><circle cx="6.500" cy="6.500" r=".900" fill="#8595ba"/>`],
ejs:[12,12,eject('#8394bf','#fff')],ejw:[12,12,eject('#fff','#7c8cb6')],
sp:[9,9,`<path d="M.500 3.200h1.800L4.800 1v7L2.300 5.800H.500z" fill="#444"/><path d="M6 2.800a2.400 2.400 0 0 1 0 3.400M7.300 1.500a4.300 4.300 0 0 1 0 6" fill="none" stroke="#444" stroke-width=".8"/>`],
on:box(1),no:box(0),
up:tri(7,5,'M3.500 0 7 5H0z','#30343b'),down:tri(7,5,'M0 0h7L3.500 5z','#30343b'),
trm:tri(6,6,'M1.500 0 5 3 1.500 6z','#141414'),tr:tri(8,8,'M1.500.500 7 4 1.500 7.500z','#6f7c90'),td:tri(8,8,'M.500 1.500h7L4 7z','#6f7c90'),
prev:tri(16,8,'M7.200 .500v7L.500 4zM13.700 .500v7L7 4z','#262626'),next:tri(16,8,'M2.300 .500v7L9 4zM8.800 .500v7L15.500 4z','#262626'),
pause:tri(15,15,'M1.900 1h4.100v13H1.900zM9 1h4.100v13H9z','#262626'),play:tri(17,17,'M3.750 1.200 16.150 8.500 3.750 15.800z','#262626'),
cmin:tri(8,8,'M1.500 5h4.500v1.600H1.500z','#444'),cmax:[8,8,'<path d="M1.200 1.800h5.600v4.700H1.200z" fill="none" stroke="#444" stroke-width="1.100"/>'],cx:[8,8,'<path d="M1.500 1.500l5 5M6.500 1.500l-5 5" stroke="#444" stroke-width="1.400"/>'],
spk:tri(7,8,'M.500 2.700h2L5.500.500v7l-3-2.200h-2z','#3a3a3a'),
spk2:[11,8,`<path d="M.500 2.700h2L5.500.500v7l-3-2.200h-2z" fill="#3a3a3a"/><path d="M6.700 2.500a2.200 2.200 0 0 1 0 3M8.300 1.200a4 4 0 0 1 0 5.600" fill="none" stroke="#5a5a5a" stroke-width=".9"/>`],
v1:[12,8,'<path d="M0 1h12M0 3h12M0 5h12M0 7h12" stroke="#2f2f2f" stroke-width=".9"/>'],
v2:[12,8,'<path d="M4.500 1H12M4.500 3H12M4.500 5H12M4.500 7H12" stroke="#2f2f2f" stroke-width=".9"/><path d="M0 .550h3.200v2.900H0zM0 4.550h3.200v2.900H0z" fill="#2f2f2f"/>'],
v3:[14,8,'<path d="M.500 .500v7M2.500 .900v6.200M13.500 .500v7M11.500 .900v6.200" stroke="#2f2f2f" stroke-width=".8"/><path d="M4 .900h6v6.200H4z" fill="#2f2f2f"/>'],
mag:[15,11,'<circle cx="4.600" cy="4.600" r="3.300" fill="none" stroke="#444" stroke-width="1.400"/><path d="M7 7l2.700 2.900" stroke="#444" stroke-width="1.700"/><path d="M10.300 4.700h4L12.300 7z" fill="#444"/>'],
plus:tri(10,10,'M4 0h2v4h4v2H6v4H4V6H0V4h4z','#2f2f2f'),
shuf:[14,10,`<path d="M.800 2h2.200c3.200 0 3.800 6 7 6h1M.800 8h2.200c3.200 0 3.800-6 7-6h1" ${K1}/><path d="M10.500 0 14 2l-3.500 2zM10.500 6 14 8l-3.500 2z" fill="#2f2f2f"/>`],
rep1:[14,10,`<path d="M1 6V4.500C1 3 2 2.300 3.500 2.300H6.200M13 6.800C12.600 7.400 11.700 7.700 10.500 7.700H5" ${K1}/><path d="M5.500 5.400 2 7.700 5.500 10z" fill="#2f2f2f"/><circle cx="10.700" cy="3" r="3" fill="#2f2f2f"/><path d="M9.700 2.200 10.900 1.300v3.500" fill="none" stroke="#fff" stroke-width="1"/>`],
rep:[14,10,`<path d="M1 6V4.500C1 3 2 2.300 3.500 2.300H9M13 4v1.500C13 7 12 7.700 10.500 7.700H5" ${K1}/><path d="M8.500 0 12 2.300 8.500 4.600zM5.500 5.400 2 7.700 5.500 10z" fill="#2f2f2f"/>`],
art:[12,10,'<rect x=".700" y=".700" width="10.600" height="8.600" rx=".600" fill="none" stroke="#2f2f2f" stroke-width="1.400"/><path d="M6 2.900 8.600 6.600H3.400z" fill="#2f2f2f"/>'],
ej:tri(11,9,'M5.500 0 11 5.500H0zM0 7h11v2H0z','#2f2f2f'),
grip:[10,10,'<path d="M10 1 1 10M10 4.500 4.500 10M10 8 8 10" stroke="#5f5f5f" stroke-width=".9"/><path d="M10 2 2 10M10 5.500 5.500 10M10 9l-1 1" stroke="#dcdcdc" stroke-width=".7"/>'],
lp:[9,9,'<circle cx="4.500" cy="4.500" r="3.800" fill="none" stroke="#6b6e5a" stroke-width="1.200"/><path d="M3.400 2.500 6.700 4.500 3.400 6.500z" fill="#6b6e5a"/>']};
const cache={};
const ic=(k,z=1,cl='')=>{const[w,h,s]=A[k];cache[k]??='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*3}" height="${h*3}">${s}</svg>`);
 return`<img class="${cl}" alt="" draggable="false" src="${cache[k]}" width="${w*z}" height="${h*z}">`};
const $=i=>document.getElementById(i);
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i,+e.dataset.x||1));

/* pixel cursors: X black, o white. The numbers are the hot spot; the last value adds a white outline. All are drawn at the scale of the arrow; the two resize cursors are white with a thin shaft like in Windows (VO) */
const CURSORS=Object.fromEntries(Object.entries({
arrow:[0,0,`X
XX
XoX
XooX
XoooX
XooooX
XoooooX
XooooooX
XoooooooX
XooooooooX
XoooooooooX
XooooooXXXXX
XoooXooX
XooXXooX
XoX  XooX
XX   XooX
X     XooX
      XooX
       XX`],
hand:[5,0,`     XX
    XooX
    XooX
    XooX
    XooX
    XooXXX
    XooXooXXX
    XooXooXooXX
    XooXooXooXoX
XXX XooXooXooXooX
XooXXooooooooXooX
XoooXoooooooooooX
 XooXoooooooooooX
  XoXoooooooooooX
  XoooooooooooooX
   XooooooooooooX
   XoooooooooooX
    XooooooooooX
    XooooooooooX
     XooooooooX
     XooooooooX
     XXXXXXXXXX`],
text:[3,7,`XXX XXX
   X   
   X   
   X   
   X   
   X   
   X   
   X   
   X   
   X   
   X   
   X   
   X   
   X   
XXX XXX`,1],
size:[13,5,`     X               X     
    XoX             XoX    
   XooX             XooX   
  XoooX             XoooX  
 XooooXXXXXXXXXXXXXXXooooX 
XoooooooooooooooooooooooooX
 XooooXXXXXXXXXXXXXXXooooX 
  XoooX             XoooX  
   XooX             XooX   
    XoX             XoX    
     X               X     `],
corner:[8,8,` XXXXXX          
XooooooX         
XoooooX          
XooooX           
XooooX           
XooXXoX          
XoX  XoX         
 X    XoX        
       XoX       
        XoX    X 
         XoX  XoX
          XoXXooX
           XooooX
           XooooX
          XoooooX
         XooooooX
          XXXXXX `]
}).map(([k,[x,y,art,line]])=>{let g=art.split('\n');const w0=Math.max(...g.map(r=>r.length));g=g.map(r=>r.padEnd(w0));
 if(line){const p=[' '.repeat(w0+2),...g.map(r=>` ${r} `),' '.repeat(w0+2)],near=(i,j)=>[-1,0,1].some(a=>[-1,0,1].some(b=>p[i+a]?.[j+b]=='X'));g=p.map((r,i)=>[...r].map((c,j)=>c==' '&&near(i,j)?'o':c).join(''));x++;y++}
 const w=g[0].length,h=g.length,px=c=>g.map((r,i)=>[...r].map((v,j)=>v==c?`M${j} ${i}h1v1h-1z`:'').join('')).join('');
 return[k,[x,y,w,h,'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*4}" height="${h*4}" shape-rendering="crispEdges"><path d="${px('o')}" fill="#fff"/><path d="${px('X')}"/></svg>`)]]}));
