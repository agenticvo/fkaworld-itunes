/* ---------- ICONS: [width, height, svg] ---------- */
const lg=(id,...c)=>`<linearGradient id="${id}" x2="0" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
const K1='fill="none" stroke="#2f2f2f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const eject=(bg,fg)=>`<circle cx="6" cy="6" r="5.7" fill="${bg}"/><path d="M6 2.6 9.2 6.2H2.8zM2.8 7.2h6.4v1.5H2.8z" fill="${fg}"/>`;
const badge=(a,b,s,p)=>[9,9,`<defs>${lg('a',a,b)}</defs><circle cx="4.5" cy="4.5" r="4.3" fill="url(#a)" stroke="${s}" stroke-width=".4"/>${p}`];
const orange=r=>badge('#ffb04d','#f07d00','#c96300',`<path transform="rotate(${r} 4.5 4.5)" d="M1.6 4.7c1-2.6 1.9-2.6 2.9 0s1.9 2.600 2.900-.2" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>`);
const box=on=>[9,9,`<defs>${lg('a','#d5dce8','#a3b1c9')}</defs><rect x=".5" y=".5" width="8" height="8" rx=".8" fill="url(#a)" stroke="#6b7a96"/>${on?'<path d="M2.300 4.400 4 6.300 7.500 1.700" fill="none" stroke="#1b2333" stroke-width="1.500"/>':''}`];
const tri=(w,h,d,f)=>[w,h,`<path d="${d}" fill="${f}"/>`];
const chip=(a,b,p)=>[13,13,`<defs>${lg('a',a,b)}</defs><rect x=".5" y=".5" width="12" height="12" rx="3" fill="url(#a)" stroke="#0006" stroke-width=".5"/><path d="M1.300 3.500a2.200 2.200 0 0 1 2.200-2.200h6a2.200 2.200 0 0 1 2.200 2.200v2.200C8 6.800 5 6.800 1.300 5.700z" fill="#fff" opacity=".28"/>${p}`];
const A={
lspot:[13,13,`<circle cx="6.500" cy="6.500" r="6" fill="#1ed760"/><g fill="none" stroke="#141414" stroke-linecap="round"><path d="M3.100 4.700C5.500 4 8.200 4.250 10.100 5.350" stroke-width="1.150"/><path d="M3.400 6.700C5.400 6.150 7.700 6.400 9.400 7.350" stroke-width=".950"/><path d="M3.700 8.550C5.400 8.150 7.300 8.350 8.700 9.150" stroke-width=".780"/></g>`],
lapple:[13,13,`<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#ececef"/></linearGradient><linearGradient id="n" x2="1" y2="1"><stop stop-color="#3a3a3d"/><stop offset=".5" stop-color="#0b0b0c"/></linearGradient><filter id="s" x="-.2" y="-.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation=".3"/></filter></defs><rect x=".6" y=".9" width="11.800" height="11.700" rx="3.100" fill="#2a3350" opacity=".5" filter="url(#s)"/><rect x=".6" y=".5" width="11.800" height="11.800" rx="3.100" fill="url(#a)" stroke="#9aa0ae" stroke-width=".3"/><path d="M4.500 4.050Q4.500 3.600 4.950 3.480L9 2.450Q9.500 2.330 9.500 2.850V8.300A1.600 1.300-20 1 1 8.500 7.150V4.900L5.500 5.650V9.400A1.600 1.300-20 1 1 4.500 8.250z" fill="url(#n)"/>`],
lyt:[13,13,'<path d="M6.500 2.100Q9.500 2.100 11 2.300 12.300 2.500 12.500 3.800 12.700 5 12.700 6.500T12.500 9.200Q12.300 10.500 11 10.700 9.500 10.900 6.500 10.900T2 10.700Q.7 10.500.5 9.200.3 8 .3 6.500T.5 3.800Q.7 2.500 2 2.300 3.500 2.100 6.500 2.100z" fill="#ff0033"/><path d="M5.250 4.600 8.550 6.500 5.250 8.400z" fill="#fff"/>'],
lbc:[13,13,'<path d="M4.300 2.800H12.700L8.750 10.100H.35z" fill="#1599bf"/>'],
/* the official favicon of mx3.ch, 16 x 16 px, unchanged (VO) */
lmx:[13,13,'<image x="1" y="1" width="11" height="11" href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABdklEQVR4nGNcqq74n4ECwESJZqwGcIqIYijikZNn8N2xj0EpMAi/AeIWlgxeW3cyqIRGoCiybO9m4FVQYLBo72EwqqjBbgC7kDCDZUcPAzu/AINZcxuDUUU1WFw3t4hB1NgErkEjIYlBUEMTzmeBMYxKyxm4JCSRFCYzSNs7MnBLyaDYeDg/m+H9jeuYLjjb18fw4vgRFMW8ikoMTOxscP6VmVMZHu/cjt0Lv16/YNiXGMdwdfpUhl9fPmME1p+vXxgu9fcSjoWLE3sZnuxCtQXsV24eBsf5SwgbIG5hwSBl58SADUhaWjEEnzyH2wBWfmEGm4lTGThEROBi769fYfj35zecD4ql0LOXsBvgMH0GAzu/IJz/9vIlhu2BfgwH01IZfrx/Bxc/VVeD3YAbC+cx/HwHUfj70yeGw/k5YPbzY4cYtvn7MLy/eYPh9urlDA+3boLrYUTPTFzS0gyOM+Yx3Fy8gOHOquVYwwIZYBhAKqA4NwIAQ3Vt/7jsH+MAAAAASUVORK5CYII="/>'],
/* after the old Instagram icon, wished by VO */
lig:[13,13,`<defs>${lg('a','#f3ead9','#cdb698')}${lg('b','#9a6a4c','#6b412b')}<clipPath id="c"><rect x=".5" y=".5" width="12" height="12" rx="2.800"/></clipPath><radialGradient id="d" cx=".5" cy=".35"><stop stop-color="#5a86a8"/><stop offset=".55" stop-color="#1d3548"/><stop offset="1" stop-color="#0a1119"/></radialGradient></defs><g clip-path="url(#c)"><path d="M0 0h13v13H0z" fill="url(#a)"/><path d="M0 0h13v4.300H0z" fill="url(#b)"/><path d="M1.400 0h.75v4.300h-.75z" fill="#e8413c"/><path d="M2.150 0h.75v4.300h-.75z" fill="#f7c22e"/><path d="M2.900 0h.75v4.300H2.900z" fill="#4fb163"/><path d="M3.650 0h.75v4.300h-.75z" fill="#3f86e0"/></g><rect x="9.300" y="1.300" width="2.200" height="2.200" rx=".6" fill="#1c1a1c" stroke="#5a3625" stroke-width=".3"/><circle cx="6.500" cy="6.800" r="3.200" fill="#e9e2d6" stroke="#8b7a66" stroke-width=".4"/><circle cx="6.500" cy="6.800" r="2.450" fill="url(#d)"/><circle cx="6.500" cy="6.900" r="1" fill="#4a3566"/><circle cx="7.400" cy="5.800" r=".5" fill="#dcecf5"/><rect x=".5" y=".5" width="12" height="12" rx="2.800" fill="none" stroke="#3a241899" stroke-width=".5"/>`],
book:[13,13,`<defs>${lg('a','#e8ae5c','#a8651f')}</defs><path d="M2.400 2.200Q2.400.8 3.800.8H11v9.400H3.800Q2.400 10.200 2.400 11.400z" fill="url(#a)" stroke="#6e3f12" stroke-width=".7" stroke-linejoin="round"/><path d="M11 10.200H3.800a1.100 1.100 0 0 0 0 2.100H11z" fill="#fff" stroke="#6e3f12" stroke-width=".7" stroke-linejoin="round"/><path d="M4.300 1.300v8.500" stroke="#6e3f12" stroke-width=".5" opacity=".6"/><path d="M5.900 3.300h3.500v2H5.900z" fill="#fff3da"/>`],
doc:[13,13,`<defs>${lg('a','#fff','#dfe6f2')}</defs><path d="M2.500.700h5.700l2.800 2.800v8.800H2.500z" fill="url(#a)" stroke="#5a6a88" stroke-width=".7"/><path d="M8.200.700v2.800H11" fill="#c3cee2" stroke="#5a6a88" stroke-width=".7"/><path d="M4.200 5.300h5M4.200 7.200h5M4.200 9.100h5M4.200 11h3" stroke="#2f62b8" stroke-width=".9"/>`],
ext:[8,8,'<path d="M2 6 6 2M2.800 2H6v3.200" fill="none" stroke="#5d6880" stroke-width="1.100"/>'],
note:[13,13,'<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#0a49c4"/><stop offset=".3" stop-color="#0b5fe6"/><stop offset="1" stop-color="#0a45c0"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#7db4f7"/><stop offset="1" stop-color="#2a74e4"/></linearGradient><radialGradient id="c" cx=".55" cy=".95" r=".95"><stop stop-color="#22b4ff"/><stop offset=".45" stop-color="#0a78f5"/><stop offset="1" stop-color="#0636ab"/></radialGradient><linearGradient id="d" x2="0" y2="1"><stop stop-color="#e2f1ff"/><stop offset="1" stop-color="#5aa9f8" stop-opacity=".35"/></linearGradient></defs><g transform="scale(.03066) translate(-85 0)"><g transform="translate(0 21) scale(1 .9)"><path d="M225 50Q225 42 234 40L447 6Q458 4 458 15V340H416V116L267 141V370H225z" fill="url(#a)" stroke="#0533a0" stroke-width="3"/><path d="M231 53Q231 47 237 46L445 12Q452 11 452 18V56C400 96 262 74 254 138V312H231z" fill="url(#b)" opacity=".8"/><path d="M422 116H436V284H422z" fill="#5a9cf2" opacity=".7"/><ellipse cx="201" cy="366" rx="66" ry="52" fill="url(#c)" stroke="#0533a0" stroke-width="3"/><ellipse cx="196" cy="347" rx="47" ry="25" transform="rotate(-10 196 347)" fill="url(#d)"/><ellipse cx="392" cy="336" rx="66" ry="52" fill="url(#c)" stroke="#0533a0" stroke-width="3"/><ellipse cx="387" cy="317" rx="47" ry="25" transform="rotate(-10 387 317)" fill="url(#d)"/></g></g>'],
pod:[13,13,`<defs><radialGradient id="a"><stop stop-color="#b23be6"/><stop offset=".6" stop-color="#c778ee"/><stop offset="1" stop-color="#ddb0f3"/></radialGradient></defs><circle cx="6.500" cy="6" r="6" fill="url(#a)"/><circle cx="6.500" cy="6" r="4.100" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".8"/><rect x="4.700" y="3.300" width="3.600" height="5.200" rx="1.800" fill="#6b1a8f" stroke="#35064c" stroke-width=".6"/><path d="M5.200 5h2.600M5.200 6.300h2.600" stroke="#d9a3ee" stroke-width=".5"/><path d="M5.300 8.500h2.400L7.100 12.700H5.900z" fill="#2b0a3a"/>`],
radio:[13,13,'<defs><linearGradient id="a" x2="1" y2="0"><stop stop-color="#8d98ab"/><stop offset=".45" stop-color="#5a6579"/><stop offset="1" stop-color="#262e3d"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#4aa8ff"/><stop offset="1" stop-color="#0a4fd0"/></linearGradient><radialGradient id="c" cx=".4" cy=".3" r=".75"><stop stop-color="#d8efff"/><stop offset=".4" stop-color="#2f97ff"/><stop offset="1" stop-color="#0636ab"/></radialGradient></defs><g fill="none" stroke="url(#b)" stroke-width="1.150" stroke-linecap="round"><path d="M4.350 2.300A2.900 2.900 0 0 0 4.350 5.900M2.250.900A5.500 5.500 0 0 0 2.250 7.300"/><path d="M8.650 2.300A2.900 2.900 0 0 1 8.650 5.900M10.750.900A5.500 5.500 0 0 1 10.750 7.300"/></g><path d="M5.950 4.500h1.100L9.900 12.600H8.350L7.700 10.700H5.300L4.650 12.600H3.100zM6.500 6.900 5.700 9.400H7.300z" fill="url(#a)" fill-rule="evenodd" stroke="#1f2634" stroke-width=".25"/><circle cx="6.500" cy="4.100" r="1.450" fill="url(#c)" stroke="#0533a0" stroke-width=".25"/>'],
bag:[13,13,`<defs>${lg('a','#8be86c','#3cb62b','#6fdc55')}</defs><path d="M4.300 3V1.900a2.200 1.500 0 0 1 4.400 0V3" fill="none" stroke="#1f5c1a" stroke-width=".9"/><path d="M1.200 3.300 2.400 2.400v9.900l-1.200-1z" fill="#227a1c"/><path d="M2.400 2.400h9.400v9.900H2.400z" fill="url(#a)" stroke="#2a7f22" stroke-width=".5"/><path d="M3 3h8.200v3.400C8 6 5 7.600 3 7.200z" fill="#fff" opacity=".35"/>`],
cart:[13,13,`<defs>${lg('a','#9cf07e','#46b935')}</defs><path d="M.600 1.500h1.800l2 6.900h6.700" fill="none" stroke="#1d5a1a" stroke-width="1.100" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 3h9.600l-1.500 4.600H4.300z" fill="url(#a)" stroke="#2a7f22" stroke-width=".6"/><path d="M6 3.300l.4 4M8 3.300v4M10.200 3.300l-.6 4" stroke="#2a7f22" stroke-width=".4"/><circle cx="5.500" cy="11" r="1.200" fill="#1c2a1b"/><circle cx="10" cy="11" r="1.200" fill="#1c2a1b"/>`],
plist:[13,13,`<defs>${lg('a','#fff','#cfdcf0')}</defs><rect x="1.300" y=".700" width="10.400" height="11.600" rx="1" fill="url(#a)" stroke="#5a6a88" stroke-width=".7"/><path d="M5.300 8.900V3.900l4-.900v5" fill="none" stroke="#1f63bd" stroke-width="1.100"/><ellipse cx="4.300" cy="9.100" rx="1.400" ry="1.100" fill="#1f63bd"/><ellipse cx="8.300" cy="8.200" rx="1.400" ry="1.100" fill="#1f63bd"/>`],
touch:[13,13,'<defs><linearGradient id="a" x2="1" y2="0"><stop stop-color="#8b919b"/><stop offset=".16" stop-color="#2b2d33"/><stop offset=".8" stop-color="#0b0b0e"/><stop offset="1" stop-color="#5c626d"/></linearGradient><radialGradient id="b" cx=".5" cy=".85" r=".95"><stop stop-color="#c9f6ff"/><stop offset=".4" stop-color="#49b8ff"/><stop offset="1" stop-color="#0c50d6"/></radialGradient><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></linearGradient><filter id="f" x="-.6" y="-.6" width="2.200" height="2.200"><feGaussianBlur stdDeviation=".55"/></filter></defs><rect x="2.500" y=".300" width="8" height="12.400" rx="1.500" fill="url(#a)" stroke="#08080a" stroke-width=".4"/><rect x="3.300" y="1.700" width="6.400" height="8.700" rx=".4" fill="#4fc3ff" filter="url(#f)" opacity=".9"/><rect x="3.500" y="1.900" width="6" height="8.200" fill="url(#b)"/><path d="M3.500 1.900H9.500V4.200Q6 4.700 3.500 7.300z" fill="url(#g)" opacity=".8"/><circle cx="6.500" cy="11.400" r=".700" fill="#15161a" stroke="#b9c2cf" stroke-width=".3"/>'],
player:[13,13,'<defs><linearGradient id="a" x2="1" y2="0"><stop stop-color="#8b919b"/><stop offset=".16" stop-color="#2b2d33"/><stop offset=".8" stop-color="#0b0b0e"/><stop offset="1" stop-color="#5c626d"/></linearGradient><radialGradient id="b" cx=".5" cy=".85" r=".95"><stop stop-color="#c9f6ff"/><stop offset=".4" stop-color="#49b8ff"/><stop offset="1" stop-color="#0c50d6"/></radialGradient><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></linearGradient><filter id="f" x="-.6" y="-.6" width="2.200" height="2.200"><feGaussianBlur stdDeviation=".5"/></filter><linearGradient id="w" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#aab4c4"/></linearGradient></defs><rect x="2.300" y=".300" width="8.400" height="12.400" rx="1.300" fill="url(#a)" stroke="#08080a" stroke-width=".4"/><rect x="3.200" y="1.300" width="6.600" height="4.600" rx=".4" fill="#4fc3ff" filter="url(#f)" opacity=".9"/><rect x="3.400" y="1.500" width="6.200" height="4.200" rx=".2" fill="url(#b)"/><path d="M3.400 1.500H9.600V2.600Q6 2.900 3.400 4.500z" fill="url(#g)" opacity=".85"/><circle cx="6.500" cy="9.100" r="2.500" fill="url(#w)" stroke="#000" stroke-width=".2"/><circle cx="6.500" cy="9.100" r=".900" fill="#24262c"/>'],
disc:[13,13,'<defs><linearGradient id="r" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c3c8d0"/></linearGradient></defs><g transform="translate(6.500 6.500)"><circle r="6.200" fill="url(#r)" stroke="#767d8a" stroke-width=".4"/><path d="M0 0 -5.55 1.49 -5.73 0.45z" fill="#f4efeb"/><path d="M0 0 -5.72 0.6 -5.73 -0.45z" fill="#f3e2d4"/><path d="M0 0 -5.74 -0.3 -5.59 -1.34z" fill="#f3e2b9"/><path d="M0 0 -5.62 -1.2 -5.31 -2.2z" fill="#f4ed9c"/><path d="M0 0 -5.37 -2.06 -4.9 -3z" fill="#caed9d"/><path d="M0 0 -4.98 -2.88 -4.37 -3.73z" fill="#a2eba7"/><path d="M0 0 -4.47 -3.62 -3.73 -4.37z" fill="#98e3cf"/><path d="M0 0 -3.85 -4.27 -3 -4.9z" fill="#8fd8f0"/><path d="M0 0 -3.13 -4.82 -2.2 -5.31z" fill="#91c0ef"/><path d="M0 0 -2.34 -5.25 -1.34 -5.59z" fill="#93a7ee"/><path d="M0 0 -1.49 -5.55 -0.45 -5.73z" fill="#aeaeef"/><path d="M0 0 -0.6 -5.72 0.45 -5.73z" fill="#cbb8f0"/><path d="M0 0 0.3 -5.74 1.34 -5.59z" fill="#ded3f3"/><path d="M0 0 1.2 -5.62 2.2 -5.31z" fill="#f0f0f6"/><path d="M0 0 2.06 -5.37 3 -4.9z" fill="#f5f6f9"/><path d="M0 0 2.88 -4.98 3.73 -4.37z" fill="#fafafc"/><path d="M0 0 3.62 -4.47 4.37 -3.73z" fill="#fefeff"/><path d="M0 0 4.27 -3.85 4.9 -3z" fill="#fcfcfd"/><path d="M0 0 4.82 -3.13 5.31 -2.2z" fill="#f9fafb"/><path d="M0 0 5.25 -2.34 5.59 -1.34z" fill="#f6f6f8"/><path d="M0 0 5.55 -1.49 5.73 -0.45z" fill="#f4efeb"/><path d="M0 0 5.72 -0.6 5.73 0.45z" fill="#f3e2d4"/><path d="M0 0 5.74 0.3 5.59 1.34z" fill="#f3e2b9"/><path d="M0 0 5.62 1.2 5.31 2.2z" fill="#f4ed9c"/><path d="M0 0 5.37 2.06 4.9 3z" fill="#caed9d"/><path d="M0 0 4.98 2.88 4.37 3.73z" fill="#a2eba7"/><path d="M0 0 4.47 3.62 3.73 4.37z" fill="#98e3cf"/><path d="M0 0 3.85 4.27 3 4.9z" fill="#8fd8f0"/><path d="M0 0 3.13 4.82 2.2 5.31z" fill="#91c0ef"/><path d="M0 0 2.34 5.25 1.34 5.59z" fill="#93a7ee"/><path d="M0 0 1.49 5.55 0.45 5.73z" fill="#aeaeef"/><path d="M0 0 0.6 5.72 -0.45 5.73z" fill="#cbb8f0"/><path d="M0 0 -0.3 5.74 -1.34 5.59z" fill="#ded3f3"/><path d="M0 0 -1.2 5.62 -2.2 5.31z" fill="#f0f0f6"/><path d="M0 0 -2.06 5.37 -3 4.9z" fill="#f5f6f9"/><path d="M0 0 -2.87 4.98 -3.73 4.37z" fill="#fafafc"/><path d="M0 0 -3.62 4.47 -4.37 3.73z" fill="#fefeff"/><path d="M0 0 -4.27 3.85 -4.9 3z" fill="#fcfcfd"/><path d="M0 0 -4.82 3.13 -5.31 2.2z" fill="#f9fafb"/><path d="M0 0 -5.25 2.34 -5.59 1.34z" fill="#f6f6f8"/><circle r="5.750" fill="none" stroke="#a9afba" stroke-width=".2"/><circle r="2.250" fill="#a3aab6"/><circle r="1.800" fill="#eceef1" stroke="#fff" stroke-width=".2"/><circle r=".850" fill="#c9cfe0" stroke="#7f8796" stroke-width=".35"/></g>'],
ejs:[12,12,eject('#8394bf','#fff')],ejw:[12,12,eject('#fff','#7c8cb6')],
/* the speakers go from dark (left) to light (right), chosen by VO: light at the top made them look crooked from afar */
sp0:[9,9,'<defs><linearGradient id="a"><stop stop-color="#0a3fb5"/><stop offset=".38" stop-color="#0b5fe0"/><stop offset="1" stop-color="#58b2ff"/></linearGradient></defs><path d="M.4 2.9H2.2L4.9 .5V8.500L2.2 6.1H.4z" fill="url(#a)" stroke="#fff" stroke-width="1" stroke-linejoin="round" paint-order="stroke"/>'],
sp:[9,9,'<defs><linearGradient id="a"><stop stop-color="#0a3fb5"/><stop offset=".38" stop-color="#0b5fe0"/><stop offset="1" stop-color="#58b2ff"/></linearGradient></defs><g fill="none" stroke-linecap="round"><path d="M6.1 3A2.1 2.1 0 0 1 6.1 6M7.2 1.5A4.2 4.2 0 0 1 7.2 7.5" stroke="#fff" stroke-width="1.6"/><path d="M6.1 3A2.1 2.1 0 0 1 6.1 6M7.2 1.5A4.2 4.2 0 0 1 7.2 7.5" stroke="#0b57d8" stroke-width=".8"/></g><path d="M.4 2.9H2.2L4.9 .5V8.500L2.2 6.1H.4z" fill="url(#a)" stroke="#fff" stroke-width="1" stroke-linejoin="round" paint-order="stroke"/>'],
on:box(1),no:box(0),
up:tri(7,5,'M3.500 0 7 5H0z','#30343b'),down:tri(7,5,'M0 0h7L3.500 5z','#30343b'),
trm:tri(6,6,'M1.500 0 5 3 1.500 6z','#141414'),tr:tri(8,8,'M1.500.500 7 4 1.500 7.500z','#6f7c90'),td:tri(8,8,'M.500 1.500h7L4 7z','#6f7c90'),
prev:tri(16,8,'M7.200 .500v7L.500 4zM13.700 .500v7L7 4z','#262626'),next:tri(16,8,'M2.300 .500v7L9 4zM8.800 .500v7L15.500 4z','#262626'),
pause:tri(15,15,'M1.900 1h4.100v13H1.900zM9 1h4.100v13H9z','#262626'),stop:tri(15,15,'M1.500 1.500h12v12h-12z','#262626'),play:tri(17,17,'M3.750 1.200 16.150 8.500 3.750 15.800z','#262626'),
cmin:tri(8,8,'M1.500 5h4.500v1.600H1.500z','#444'),cmax:[8,8,'<path d="M1.200 1.800h5.600v4.700H1.200z" fill="none" stroke="#444" stroke-width="1.100"/>'],cx:[8,8,'<path d="M1.500 1.500l5 5M6.500 1.500l-5 5" stroke="#444" stroke-width="1.400"/>'],
spk:tri(7,8,'M.500 2.700h2L5.500.500v7l-3-2.200h-2z','#3a3a3a'),
spk2:[11,8,`<path d="M.500 2.700h2L5.500.500v7l-3-2.200h-2z" fill="#3a3a3a"/><path d="M6.700 2.500a2.200 2.200 0 0 1 0 3M8.300 1.200a4 4 0 0 1 0 5.600" fill="none" stroke="#5a5a5a" stroke-width=".9"/>`],
v1:[12,8,'<path d="M0 1h12M0 3h12M0 5h12M0 7h12" stroke="#2f2f2f" stroke-width=".9"/>'],
v2:[12,8,'<path d="M4.500 1H12M4.500 3H12M4.500 5H12M4.500 7H12" stroke="#2f2f2f" stroke-width=".9"/><path d="M0 .550h3.200v2.900H0zM0 4.550h3.200v2.900H0z" fill="#2f2f2f"/>'],
/* switch of the dark mode on phones: abstract on purpose, in the style of the three view icons (VO) */
half:[12,8,'<path d="M5.200 0A4 4 0 0 0 5.200 8z" fill="#2f2f2f"/><path d="M6.700 1h2.600M6.700 3H12M6.700 5H12M6.700 7h2.600" stroke="#2f2f2f" stroke-width=".9"/>'],
v3:[14,8,'<path d="M.500 .500v7M2.500 .900v6.200M13.500 .500v7M11.500 .900v6.200" stroke="#2f2f2f" stroke-width=".8"/><path d="M4 .900h6v6.200H4z" fill="#2f2f2f"/>'],
mag:[15,11,'<circle cx="4.600" cy="4.600" r="3.300" fill="none" stroke="#444" stroke-width="1.400"/><path d="M7 7l2.700 2.900" stroke="#444" stroke-width="1.700"/><path d="M10.300 4.700h4L12.300 7z" fill="#444"/>'],
plus:tri(10,10,'M4 0h2v4h4v2H6v4H4V6H0V4h4z','#2f2f2f'),
shuf:[14,10,`<path d="M.800 2h2.200c3.200 0 3.800 6 7 6h1M.800 8h2.200c3.200 0 3.800-6 7-6h1" ${K1}/><path d="M10.500 0 14 2l-3.500 2zM10.500 6 14 8l-3.500 2z" fill="#2f2f2f"/>`],
rep1:[14,10,`<path d="M1 6V4.500C1 3 2 2.300 3.500 2.300H6.200M13 6.800C12.600 7.400 11.700 7.700 10.500 7.700H5" ${K1}/><path d="M5.500 5.400 2 7.700 5.500 10z" fill="#2f2f2f"/><circle cx="10.700" cy="3" r="3" fill="#2f2f2f"/><path d="M9.700 2.200 10.900 1.300v3.500" fill="none" stroke="#fff" stroke-width="1"/>`],
rep:[14,10,`<path d="M1 6V4.500C1 3 2 2.300 3.500 2.300H9M13 4v1.500C13 7 12 7.700 10.500 7.700H5" ${K1}/><path d="M8.500 0 12 2.300 8.500 4.600zM5.500 5.400 2 7.700 5.500 10z" fill="#2f2f2f"/>`],
art:[12,10,'<rect x=".700" y=".700" width="10.600" height="8.600" rx=".600" fill="none" stroke="#2f2f2f" stroke-width="1.400"/><path d="M6 2.900 8.600 6.600H3.400z" fill="#2f2f2f"/>'],
ej:tri(11,9,'M5.500 0 11 5.500H0zM0 7h11v2H0z','#2f2f2f'),
grip:[10,10,'<path d="M10 1 1 10M10 4.500 4.500 10M10 8 8 10" stroke="#5f5f5f" stroke-width=".9"/><path d="M10 2 2 10M10 5.500 5.500 10M10 9l-1 1" stroke="#dcdcdc" stroke-width=".7"/>'],
dd:[10.3,7.13,'<path transform="scale(.88)" fill="#6b6e5a" fill-rule="evenodd" d="M0 0H11.7V8.1H0ZM1.3 1.3V6.8H2.6C4.050 6.8 5.150 5.570 5.150 4.050S4.050 1.3 2.6 1.3ZM10.4 1.3H9.1C7.650 1.3 6.550 2.530 6.550 4.050S7.650 6.8 9.1 6.8H10.4Z"/>'],
lp:[9,9,'<circle cx="4.500" cy="4.500" r="3.800" fill="none" stroke="#6b6e5a" stroke-width="1.200"/><path d="M3.400 2.500 6.700 4.500 3.400 6.500z" fill="#6b6e5a"/>']};
const cache={};
const ic=(k,z=1,cl='')=>{const[w,h,s]=A[k];cache[k]??='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*3}" height="${h*3}">${s}</svg>`);
 return`<img class="${cl}" alt="" draggable="false" src="${cache[k]}" width="${w*z}" height="${h*z}">`};
const $=i=>document.getElementById(i);
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i,+e.dataset.x||1));

/* pixel cursors: X black, o white. The numbers are the hot spot; the last value adds a white outline. All are drawn at the scale of the arrow; the three resize cursors are white with a thin shaft like in Windows (VO) */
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
ver:[5,13,`     X     
    XoX    
   XoooX   
  XoooooX  
 XoooooooX 
XoooooooooX
 XXXXoXXXX 
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
    XoX    
 XXXXoXXXX 
XoooooooooX
 XoooooooX 
  XoooooX  
   XoooX   
    XoX    
     X     `],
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
