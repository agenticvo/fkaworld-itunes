/* ---------- DATA: the discography, newest first (sources: yangboys, donniedarksome and alyxvancebitch on Bandcamp) ---------- */
const BC='https://yangboys.bandcamp.com',DD='https://donniedarksome.bandcamp.com',AV='https://alyxvancebitch.bandcamp.com',VS='VO & SEELE',Y='Yangboy$';
/* [title, artist, year, cover, [[song, length, bandcamp page], ...], genre, bandcamp address] - the last two are optional */
const RELEASES=[
 ['GLOUB NID AUS',VS,2026,'gloub-nid-aus',[['IGO','2:17','igo'],['GÄUD ISCH AUS','2:28','g-ud-isch-aus-2'],['VERRÜCKT','2:33','verr-ckt-2'],['FAMOUS','2:40','famous-2'],['PHONE OFF','2:48','phone-off-2'],["THE SECRET (DON'T BUY IT)",'3:18','the-secret-dont-buy-it'],['DU BISCH KE MA','2:07','du-bisch-ke-ma'],['BOOMERFIX CYPHER','2:03','boomerfix-cypher']]],
 ['PHONE OFF',VS,2026,'phone-off',[['PHONE OFF','2:48','phone-off']]],
 ['FAMOUS',VS,2026,'famous',[['FAMOUS','2:40','famous']]],
 ['VERRÜCKT',VS,2026,'verrueckt',[['VERRÜCKT','2:33','verr-ckt']]],
 ['GÄUD ISCH AUS',VS,2026,'gaeud-isch-aus',[['GÄUD ISCH AUS','2:28','g-ud-isch-aus']]],
 ['DAS ISCH BÄRN',VS,2024,'das-isch-baern',[['DAS ISCH BÄRN','2:15','das-isch-b-rn']]],
 ['GANG NÜM GA CHLAUE',VS,2023,'gang-nuem-ga-chlaue',[['GANG NÜM GA CHLAUE','3:07','gang-n-m-ga-chlaue']]],
 ['Cypher23',VS,2023,'cypher23',[['FHG','1:42','fhg'],['MADLIB','3:21','madlib']]],
 ['nice gsi bro (REMIX)',VS,2023,'nice-gsi-bro-remix',[['nice gsi bro (REMIX)','2:36','nice-gsi-bro-remix']]],
 ['nice gsi bro',VS,2022,'nice-gsi-bro',[['nice gsi bro','2:23','nice-gsi-bro']]],
 ['instaworld',VS,2022,'instaworld',[['instaworld','2:36','instaworld']]],
 ['mis läbe isch so geil',VS,2022,'mis-laebe-isch-so-geil',[['mis läbe isch so geil','2:05','mis-l-be-isch-so-geil']]],
 ['FKA Radio 2','VO',2021,'fka-radio-2',[['Echelon','2:34','echelon'],['Tiptop','3:22','tiptop'],['Unfunny (Feat. Yangboy$)','1:44','unfunny-feat-yangboy'],['Europapark','2:17','europapark'],['Clips','2:11','clips'],['And Your Art Bad (Feat. Yangboy$)','2:18','and-your-art-bad-feat-yangboy'],['Ine','2:44','ine'],['14','2:12','14'],['Plus 3','1:33','plus-3'],['Only Making (Feat. Yangboy$)','1:49','only-making-feat-yangboy'],['Red Eyes','1:55','red-eyes'],['Art Makes You (Feat. Yangboy$)','2:26','art-makes-you-feat-yangboy'],['Einig','2:09','einig'],['Wanted (Bonus Track)','2:35','wanted-bonus-track']]],
 ['Tiptop','VO',2021,'tiptop',[['Tiptop','3:22','tiptop-2']]],
 ['No Fear',Y,2020,'no-fear',[['No Fear','3:06','no-fear']]],
 ['Bitte',Y,2019,'bitte',[['Bitte','3:44','bitte']]],
 ['Meteo',Y,2019,'meteo',[['Meteo','2:33','meteo']]],
 ['Kes Beides',Y,2018,'kes-beides',[['Kes Beides (Feat. Milena Patagônia)','2:27']]],
 ['Älü',Y,2018,'aelue',[['Älü','2:59','l']]],
 ['Mir Si Drunn',Y,2018,'mir-si-drunn',[['Mir Si Drunn','2:27','mir-si-drunn']]],
 ['FKA Radio',Y,2017,'fka-radio',[['Unger (Feat. Jonny Bunko)','3:25','unger-feat-jonny-bunko'],['Grip A Mim Trigger (Feat. Jonny Bunko)','2:48','grip-a-mim-trigger-feat-jonny-bunko'],['Kali Linux (Jonny Bunko Solo)','4:28','kali-linux-jonny-bunko-solo'],['Ifjan Döl','4:02','ifjan-d-l'],['MaNit (Stanna Feature)','2:51','manit-stanna-feature'],['Streetrace in FKA','2:33','streetrace-in-fka'],['2602','3:13','2602'],['Rich (Feat. Jonny Bunko)','3:11','rich-feat-jonny-bunko'],['fkaisnothingforyou','3:18','fkaisnothingforyou'],['Mon Nom (Feat. Frère JJJ)','4:56','mon-nom-feat-fr-re-jjj']]],
 ['Du Bisch',Y,2017,'du-bisch',[['Du Bisch','1:34','du-bisch']]],
 ['ALEI','DONNIE DARKSOME',2017,'alei',[['ALEI','3:18','alei']],'Experimental',DD],
 ['Easy Gedanke',Y,2017,'easy-gedanke',[['Easy Gedanke','2:30','easy-gedanke']]],
 ['O.M.A.M.Y.U.A.Y.A.B. (od)',Y,2017,'omamyuayab-od',[['Intro','2:58','intro-2'],['Reder','2:36','reder-2'],['Wrung Leann 2000','4:22','wrung-leann-2000-2'],['Selectahoe','2:15','selectahoe-2'],['R.F.Y.L.','2:20','r-f-y-l-2'],['Weni Zit Ha','4:04','weni-zit-ha-2'],['dontlookatmesofunny','1:08','dontlookatmesofunny-2'],['Schuss Pt. I','1:57','schuss-pt-i-2'],['onlymakingartmakesudj','1:08','onlymakingartmakesudj-2'],['Schuss Pt. II','3:27','schuss-pt-ii-2'],['Dr Kaku','1:51','dr-kaku-2'],['Demi','3:13','demi-2'],['Ke (Feat. Jonny Bunko)','5:33','ke-feat-jonny-bunko-2'],['Outro','4:03','outro-2'],['Minus 3','2:25','minus-3'],['Reder (Instrumental)','2:33','reder-instrumental'],['Wrung Leann 2000 (Instrumental)','4:22','wrung-leann-2000-instrumental'],['Selectahoe (Instrumental)','2:15','selectahoe-instrumental'],['R.F.Y.L. (Instrumental)','2:21','r-f-y-l-instrumental'],['Weni Zit Ha (Instrumental)','4:03','weni-zit-ha-instrumental'],['Schuss Pt. I (Instrumental)','1:56','schuss-pt-i-instrumental'],['Schuss Pt. II (Instrumental)','3:27','schuss-pt-ii-instrumental'],['Dr Kaku (Instrumental)','1:51','dr-kaku-instrumental'],['Demi (Instrumental)','3:13','demi-instrumental'],['Ke (Instrumental)','5:33','ke-instrumental'],['Minus 3 (Instrumental)','2:25','minus-3-instrumental']]],
 ['Only Making Art Makes You Unfunny And Your Art Bad',Y,2016,'only-making-art',[['Intro','1:07','intro'],['Reder','2:33','reder'],['Wrung Leann 2000','4:25','wrung-leann-2000'],['Selectahoe','1:50','selectahoe'],['R.F.Y.L.','2:24','r-f-y-l'],['Weni Zit Ha','3:37','weni-zit-ha'],['dontlookatmesofunny','1:35','dontlookatmesofunny'],['Schuss Pt. I','2:10','schuss-pt-i'],['onlymakingartmakesudj','1:02','onlymakingartmakesudj'],['Schuss Pt. II','3:05','schuss-pt-ii'],['Dr Kaku','1:51','dr-kaku'],['Demi','3:15','demi'],['Ke (Feat. Jonny Bunko)','5:03','ke-feat-jonny-bunko'],['Outro','3:56','outro']]],
 ['Weni Zit Ha',Y,2016,'weni-zit-ha',[['Weni Zit Ha','4:04','weni-zit-ha-3'],['Weni Zit Ha (Instrumental)','4:03','weni-zit-ha-instrumental-3']]],
 ['Wrung Leann 2000',Y,2016,'wrung-leann-2000',[['Wrung Leann 2000','4:22','wrung-leann-2000-2']]],
 ['Reder',Y,2016,'reder',[['Reder','2:36','reder-2']]],
 ['WAUD','DONNIE DARKSOME',2016,'waud',[['INTRO','1:49','intro'],['SÄG','4:09','s-g'],['RUÄ','3:57','ru'],['AUT','4:51','aut'],['GEBÜSCH','4:30','geb-sch'],['WAUD','4:27','waud'],['VILECH','4:43','vilech'],['OUTRO','2:05','outro']],'Experimental',DD],
 ['CUMPILATION','AL¥X VANCE BITCH',2015,'cumpilation',[
  ['Smarthoes (Daybreak Version)','3:27','smarthoes-daybreak-version'],
  ['Rappers Are Cumming Feat. Donnie Darksome (Demo Version)','4:24','rappers-are-cumming-feat-donnie-darksome-demo-version'],
  ['#AVB (Rage Against Roger Version)','3:47','avb-rage-against-roger-version'],
  ['Blowing Pink Smoke (Softporn Version)','5:01','blowing-pink-smoke-softporn-version'],
  ['Rom Di Prisco - Need For Speed II Main Menu (AL¥X VANCE BITCH Remix)','3:42','rom-di-prisco-need-for-speed-ii-main-menu-al-x-vance-bitch-remix-2'],
  ['Miss Shiva - Dreams 2002 (Cosmic Gate Remix) (AL¥X VANCE BITCH Remix) (Low Fi Version)','3:47','miss-shiva-dreams-2002-cosmic-gate-remix-al-x-vance-bitch-remix-low-fi-version'],
  ['Smarthoes Remixed Feat. REAVY HAIN','6:09','smarthoes-remixed-feat-reavy-hain-2'],
  ['TEASER Live-Show ISC Club November 13','0:29','teaser-live-show-isc-club-november-13'],
  ['Tits And Guns (Nuttertools Version)','4:57','tits-and-guns-nuttertools-version'],
  ['Intro (Cleavage Edit)','3:12','intro-cleavage-edit'],
  ['Smarthoes (After Noon Version)','2:49','smarthoes-after-noon-version'],
  ['Smarthoes (Dini Mer Isch Schwul Skit)','0:53','smarthoes-dini-mer-isch-schwul-skit'],
  ['#AVB (Rage Against Roger Version) - Remastered For Bandcamp','3:57','avb-rage-against-roger-version-remastered-for-bandcamp'],
  ['Miss Shiva - Dreams 2002 (Cosmic Gate Remix) (AL¥X VANCE BITCH Remix) -Twerkable Edit','5:03','miss-shiva-dreams-2002-cosmic-gate-remix-al-x-vance-bitch-remix-twerkable-edit'],
  ['Blowing Pink Smoke (Remustard Softporn Version)','3:25','blowing-pink-smoke-remustard-softporn-version'],
  ['Blowing Pink Smoke (Don Zebra Edit)','2:43','blowing-pink-smoke-don-zebra-edit'],
  ['Rom Di Prisco - Need For Speed II Main Menu (AL¥X VANCE BITCH Remix) - Remastered For Bandcamp','3:47','rom-di-prisco-need-for-speed-ii-main-menu-al-x-vance-bitch-remix-remastered-for-bandcamp'],
  ['Rom Di Prisco - Need For Speed II Main Menu (AL¥X VANCE BITCH Remix) - Eurodance Edit','2:40','rom-di-prisco-need-for-speed-ii-main-menu-al-x-vance-bitch-remix-eurodance-edit'],
  ['Voodoo & Serano - Slide To The Vibe (AL¥X VANCE BITCH Remix) - Main Track','3:02','voodoo-serano-slide-to-the-vibe-al-x-vance-bitch-remix-main-track'],
  ['Voodoo & Serano - Slide To The Vibe (AL¥X VANCE BITCH Remix) - Tropical Cheerleader Audition','5:50','voodoo-serano-slide-to-the-vibe-al-x-vance-bitch-remix-tropical-cheerleader-audition'],
  ['Rappers Are Cumming Feat. Donnie Darksome (Demo Version) (Instrumental)','4:18','rappers-are-cumming-feat-donnie-darksome-demo-version-instrumental']],'Electronic',AV],
 /* easter eggs at the very bottom: just files, so the title is the file name and what is not known stays empty (VO).
    The last one is their first track */
 ['','','','schuss-demo',[['Schuss Demo (152kbit_Opus).ogg','3:22']],''],
 ['','','','005',[['005.mp3','3:39']],''],
 ['','',2015,'unreleased',[['LEAM ISCH AUES.mp3','4:36']],'']];
/* releases with MP3s in audio/music/<cover>/01.mp3, 02.mp3, ... (CUMPILATION in audio/ipod-classic/, VO). Songs of all others link to Bandcamp */
const AUDIO=['gloub-nid-aus','fka-radio-2','no-fear','das-isch-baern','gang-nuem-ga-chlaue','cypher23','nice-gsi-bro-remix','nice-gsi-bro','instaworld','mis-laebe-isch-so-geil','tiptop','bitte','meteo','kes-beides','aelue','mir-si-drunn','fka-radio','du-bisch','alei','easy-gedanke','omamyuayab-od','only-making-art','weni-zit-ha','waud','cumpilation','unreleased','schuss-demo','005'];
/* of those, the ones that are .ogg instead of .mp3 */
const OGG=['schuss-demo'];
/* singles that play the album's file: cover slug of the single -> file */
const SAME={'phone-off':'gloub-nid-aus/05','famous':'gloub-nid-aus/04','verrueckt':'gloub-nid-aus/03','gaeud-isch-aus':'gloub-nid-aus/02','wrung-leann-2000':'omamyuayab-od/03','reder':'omamyuayab-od/02'};
const tracks=[];
RELEASES.forEach(([album,artist,year,cover,songs,genre='Hip-Hop/Rap',base=BC],rel)=>songs.forEach(([name,time,slug],i)=>tracks.push({id:tracks.length+1,rel,n:i+1,name,time,sec:time.split(':').reduce((a,b)=>a*60+ +b,0),artist,album,year,genre,cover:`covers/${cover}.jpg`,url:slug?`${base}/track/${slug}`:base,single:songs.length==1&&album!=''||album=='Weni Zit Ha',on:true,
 file:AUDIO.includes(cover)?`audio/${cover=='cumpilation'?'ipod-classic':'music'}/${cover}/${String(i+1).padStart(2,'0')}.${OGG.includes(cover)?'ogg':'mp3'}`:SAME[cover]?`audio/music/${SAME[cover]}.mp3`:''})));
/* song links (VO): fka.world/#/gloub-nid-aus/phone-off, singles fka.world/#/single/phone-off. Never numbered:
   a title may exist only once per album, and only once among the singles */
const plain=x=>x.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/¥/g,'y').replace(/\$/g,'s').normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
tracks.forEach(t=>t.slug=(t.single?'single/':t.album&&plain(t.album)+'/')+plain(t.name.replace(/\.(mp3|ogg)$/,'')));
/* Podcasts with VO as a guest, newest first. The audio file comes straight from the podcast's own host (address from its RSS feed).
   Only HipHop ir Aareschloufe has no open file there: it is our own copy in audio/podcasts/.
   hide:1 leaves an episode out everywhere; delete it to bring the episode back. No file = only the link to the episode. mb = size of the file, from = where the link leads.
   They are tracks like the songs (pod:true), but only on the page Podcasts: not in Musik, its shuffle or FKA Radio */
const PODCASTS=[
 {hide:1,name:'Folge 174 - Je besser desto besser (mit VO)',album:'Öpis dSuufä und ä Gschicht',date:'2026-04-05',time:'3:51:35',mb:195,from:'Spotify',
  url:'https://open.spotify.com/episode/1jB2cZYd31Ms5yYBNrcBHE',
  file:'https://cdn.stationista.com/56/624a96d2404166335e565856/audio/5a/69d2c88af0ea8ac0ad00845a/57fce101c9a79663b7105e1b24a5c40c.mp3',
  cover:'https://cdn.stationista.com/56/624a96d2404166335e565856/images/3d/69d2c86e543f6c1da90c673d/ep/69d2c6450b4494e9be044021_feed.jpg'},
 {name:'Dialäck Du Mir_Mittwoch, 28. Januar 2026',album:'Dialäck du mir',date:'2026-01-28',time:'2:00:00',mb:288,from:'SoundCloud',
  url:'https://soundcloud.com/user-850740353/dialaeck-du-mir_mittwoch-28',
  file:'https://feeds.soundcloud.com/stream/2273695643-user-850740353-dialaeck-du-mir_mittwoch-28.mp3',
  cover:'https://i1.sndcdn.com/artworks-Nrfn403wCeQfX4f5-Z7b6FQ-t500x500.jpg'},
 {name:'HipHop ir Aareschloufe #20 (Mit VO)',album:'HipHop ir Aareschloufe',date:'2025-11-24',time:'1:00:00',mb:87,from:'Spotify',
  url:'https://open.spotify.com/episode/6iUdipAgpsdmRkByGh4h1k',file:'audio/podcasts/hiphop-ir-aareschloufe.m4a',
  cover:'https://image-cdn-ak.spotifycdn.com/image/ab67656300005f1ffb24e69164230aba092f8a79'},
 {name:'VO - Aight On Air mit Otis (Staffel 1 Folge 3)',album:'Aight On Air',date:'2023-03-22',time:'59:48',mb:51,from:'Podigee',
  url:'https://aightonair.podigee.io/3-new-episode',
  file:'https://audio.podigee-cdn.net/1053754-m-4614555428ba311fe3c282e462ee6400.mp3?source=feed',
  cover:'https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/53/c4/01/53c401d7-2a16-ff97-69b2-ffbc2e307229/mza_16817038689322872121.png/600x600bb.jpg'},
 {name:'Ohrägrübler #07 (Mit VO & Astro Burger)',album:'Näbegrüüsch',date:'2022-12-04',time:'1:42:52',mb:87,from:'Stationista',
  url:'https://naebegrueuesch.stationista.com/ohraegruebler-07-mit-vo-astro-burger_634d21e9ea8b4d1b057404b9',
  file:'https://cdn.stationista.com/8f/6014d732f7de451acb148a8f/audio/f6/638d1be58054fa368b283bf6/01a3a52eb197598288e0a136ed241928.mp3',
  cover:'https://cdn.stationista.com/8f/6014d732f7de451acb148a8f/images/83/638d308d61f67b7bb4247c83/ep/634d21e9ea8b4d1b057404b9_feed.jpg'}].filter(p=>!p.hide);
PODCASTS.forEach((p,i)=>tracks.push({...p,id:tracks.length+1,rel:RELEASES.length+i,n:i+1,sec:p.time.split(':').reduce((a,b)=>a*60+ +b,0),artist:'',year:+p.date.slice(0,4),genre:'Podcast',single:false,pod:true,on:true,slug:plain(p.album)+'/'+plain(p.name)}));
/* Music by others, only on the iPod Classic (VO): never in Musik, its shuffle or FKA Radio. Files: audio/ipod-classic/<album>/<artist> - <song>.mp3, cover Folder.jpg.
   Only on the local test server for now: the files are not uploaded (.vercelignore), fka.world must not list songs it cannot play.
   [album, year, genre, [[track number of the CD, song, artist, length], ...], kbit/s, folder if it is not called like the album]. A colon is left out in file names */
const IPOD=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?[
 ['Need For Speed Porsche',2000,'Electronic',[[1,'Rezidue','Morphadron','2:27'],[2,'Activator','Morphadron','2:28'],[3,'Aquadelic','Captain Ginger','1:00'],[4,'Champion','Cypher','1:05'],[5,'Dr. Know','Morphadron','2:32'],[6,'Let the Music Move You','Morphadron','2:19'],[7,'Choose Your Enemy','Cypher','2:21'],[8,'Injector','Cypher','2:42'],[9,'Loser','Morphadron','1:00'],[10,'Aircon','Cypher','2:30'],[11,'Gimme the Power','Morphadron','0:53'],[12,'Orion','Cypher','2:38'],[13,'Psychonaught','Captain Ginger','2:34'],[14,'Sentient','Cypher','2:46'],[15,'Rock This Place','Morphadron','2:21'],[16,'Sub Zero','Cypher','1:01'],[17,'The UK Sound','Morphadron','2:06'],[18,'MetroGnome','Captain Ginger','2:29'],[19,'Warm Storage','Morphadron','1:08'],[21,'Hack the Planet','Morphadron','0:53'],[22,'Twin','Cypher','2:18'],[24,'Funky Phreakout','Morphadron','2:34'],[25,'R U Ready','Morphadron','2:37'],[26,'The Moebius','Morphadron','3:06']],128],
 ['Need For Speed III: Hot Pursuit',1998,'Soundtrack',[[1,'Need For Speed III: Hot Pursuit Intro','Traz Damji','1:25'],[2,'Little Sweaty Sow','Saki Kaskas','9:17'],[3,'Hydrus 606','Rom Di Prisco','4:59'],[4,'Snorkeling Cactus Weasels','Matt Ragan','6:46'],[5,'Cetus 808','Rom Di Prisco','7:14'],[6,'Rear Flutterblast #19','Matt Ragan','6:35'],[7,'Aquila 303','Rom Di Prisco','7:56'],[8,'Snow Bags','Matt Ragan','8:08'],[9,'Knossos','Saki Kaskas','8:00'],[10,'Flimsy','Saki Kaskas','8:47'],[11,'Warped','Alistair Hirst','6:18'],[12,'Romulus 3','Rom Di Prisco','3:20'],[13,'Whipped','Alistair Hirst','1:08'],[14,'Whacked','Alistair Hirst','1:20'],[15,'Triton','Rom Di Prisco','0:55'],[16,'Pi','Rom Di Prisco','1:00'],[17,'Minotaur','Rom Di Prisco','0:42'],[18,'Monster','Crispin Hands','2:49'],[19,'Sirius 909','Rom Di Prisco','2:47'],[20,'Demo 1','Rom Di Prisco','0:30'],[21,'Demo 2','Need For Speed III','0:31'],[22,'Demo 3','Rom Di Prisco','0:32'],[23,'Demo 4','Need For Speed III','0:30']],320,'Need For Speed III - Hot Pursuit Soundtrack']]:[];
IPOD.forEach(([album,year,genre,songs,kbps,folder=album],i)=>songs.forEach(([n,name,artist,time])=>{const sec=time.split(':').reduce((a,b)=>a*60+ +b,0),dir=`audio/ipod-classic/${folder}/`;
 tracks.push({id:tracks.length+1,rel:RELEASES.length+PODCASTS.length+i,n,name,time,sec,mb:sec*kbps/8000,artist,by:'Verschiedene Interpreten',album,year,genre,cover:dir+'Folder.jpg',url:'',file:dir+encodeURIComponent(`${artist} - ${name.replace(':','')}.mp3`),single:false,home:'classic',on:true,slug:plain(album)+'/'+plain(name)})}));
const relOf=t=>RELEASES.findIndex(r=>r[0]==t);
const LINKS=[
 ['Spotify','https://open.spotify.com/artist/0cov2eK8LSsUSYS1qZYFkT','lspot'],
 ['Apple Music','https://music.apple.com/us/artist/vo/1403843546','lapple'],
 ['YouTube','https://www.youtube.com/@asapvoFKA','lyt'],
 ['Bandcamp','https://yangboys.bandcamp.com/','lbc'],
 ['MX3.ch','https://mx3.ch/vo','lmx']];
const SOCIAL=[
 ['VO @asapvo','https://www.instagram.com/asapvo/','lig'],
 ['SEELE @44_ohm','https://www.instagram.com/44_ohm/','lig']];
const BIO='VO & SEELE ist ein Schweizer Musikprojekt, bestehend aus dem Rapper VO und dem Produzenten SEELE. Musikalisch verbindet das Projekt zeitgenössischen Berner Mundart-Rap mit Elementen aus Trap, Cloud-Rap und elektronischer Musik. Charakteristisch für die Texte sind gesellschaftskritische und satirische Beobachtungen des modernen Alltags, während die Produktionen auf reduzierte, druckvolle Beats setzen. Nach ersten Singles «mis läbe isch so geil» (2022) und «nice gsi bro» (2022) sowie einem Auftritt beim SRF Bounce Cypher (2023) wurde 2026 das Album «GLOUB NID AUS» veröffentlicht.';
/* hide:1 keeps a section out of the sidebar; delete it to bring the section back. only:'phone' or only:'desk' shows it just there */
const SIDE=[
 {h:'MEDIATHEK',only:'desk',items:[['music','Musik','note'],['pod','Podcasts','pod'],['radio','Radio','radio']]},
 {h:'INFO',only:'phone',text:BIO,items:[]},
 {h:'DOKUMENTE',only:'phone',items:[['','Mitarbeitendengespräch.docx','doc',{url:'/mag'}],['','Gästebuch','book',{to:'guest'}]]},
 {h:'GERÄTE',only:'desk',fold:1,open:1,items:[['touch',"Donnie's iPod Touch",'touch',{ej:1}],['classic','iPod Classic (64GB)','player',{ej:1}],['cd','GLOUB NID AUS','disc',{ej:1}]]},
 /* filled with the visitor's own playlists, see PLAYLISTS in app.js; not shown while there are none */
 {h:'WIEDERGABELISTEN',own:1,only:'desk',fold:1,open:1,items:[]},
 {h:'LINKS',fold:1,open:1,items:LINKS.map(([name,url,icon])=>['',name,icon,{url}])},
 /* hidden on phones for now (VO) */{h:'PODCASTS',hide:1,only:'phone',items:PODCASTS.map(p=>['',p.album,'pod',{url:p.url}])},
 {h:'IG',only:'phone',items:SOCIAL.map(([name,url,icon])=>['',name,icon,{url}])},
 {h:'WIEDERGABELISTEN',hide:1,fold:1,open:1,items:[['cypher','Cypher23','note'],['fr2','FKA Radio 2','note'],['fr1','FKA Radio','note'],['oma','Only Making Art Makes You Unfunny And Your Art Bad','note'],['waud','WAUD','note'],['cump','CUMPILATION','note'],['singles','Singles','note']]}];
/* these artists are only on an iPod, not in Musik and so not in its shuffle either (VO). homeOf: where a song is found */
const PODS={'DONNIE DARKSOME':'touch','AL¥X VANCE BITCH':'classic'};
const homeOf=t=>t.pod?'pod':t.home||PODS[t.artist]||'music';
/* what each sidebar item shows; anything not listed is empty */
/* FKA Radio: how many times a song plays per round (VO). The jingles and ads 3 times: everything from FKA Radio and the Yangboy$ features on FKA Radio 2.
   Exceptions by title in TIMES, all other songs once. HITS = singles that play more often; the same song on the album comes on top (PHONE OFF: 2 + 1 = 3) */
const TIMES={'Rich (Feat. Jonny Bunko)':1,'Mon Nom (Feat. Frère JJJ)':2,'2602':2};
const HITS={'PHONE OFF':2,'Älü':3,'Kes Beides (Feat. Milena Patagônia)':2,'nice gsi bro (REMIX)':2,'nice gsi bro':2,'instaworld':2,'mis läbe isch so geil':2};
const times=t=>t.single&&HITS[t.name]||(t.rel==relOf('FKA Radio')?TIMES[t.name]??3:t.rel==relOf('FKA Radio 2')&&t.name.includes('Yangboy$')?3:1);
const SHOW={pod:t=>t.pod,music:t=>homeOf(t)=='music',touch:t=>homeOf(t)=='touch',classic:t=>homeOf(t)=='classic',cd:t=>t.rel==relOf('GLOUB NID AUS'),fr1:t=>t.rel==relOf('FKA Radio'),oma:t=>t.rel==relOf('Only Making Art Makes You Unfunny And Your Art Bad'),fr2:t=>t.rel==relOf('FKA Radio 2'),cypher:t=>t.rel==relOf('Cypher23'),waud:t=>t.rel==relOf('WAUD'),cump:t=>t.rel==relOf('CUMPILATION'),singles:t=>t.single};
