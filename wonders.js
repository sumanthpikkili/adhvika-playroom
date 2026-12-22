// Each page has a visitor and a way they enter the picture.
// B bounce, F fly, P parade, L lantern, D dance, W waves, S sprouts, O orbit, H hide, K kiss.
const visitors=[
'🐣H 🐇B 🐝F 🐥P 🦋F 🐔D 🐤K',
'🐠W 🕊F 🐦P 🦄B 🐸W 🦋S 🧸K',
'🦉L 🐮D 🐷H 🐑B 🦇F ⭐O 💤L',
'🐒D 🐘P 🐜H 🪶F 🐞D',
'🦖B 🐛H 🦋S 🐦F 🦄P',
'🐧P 🐱H 🐑B 🦕D 🐻K',
'🦎H 🐣B 🐘P 🦖D 🐾O',
'🐁H 🐻B 🧸D 🐈P 🧦F',
'🐭D 🥄O 🐵B 🦜D 🍌P',
'🐻H 🧸B 🐬W 🐳W 🦀P',
'👶K 👋D 🐶B 🙈H 🐵K',
'🐮D 🐥H 🧦B 🐌P 🐓F',
'🌙L 🐟W 🦆W 🐸B 🌕O',
'🐑F 🐏P ☁️B 🐑D 💤L',
'🚜P 🐦H 🐭B 🐴D 🦉L',
'🐡W 🐟F 🦑D 🐬W 💌K',
'🐙D 🐡B 🦀H 🦞P 🎈F',
'🐳W 🐠O 🐟P 🦭B 🎶D',
'🦀P 🐬W 🫧F 🐚H 🏰S',
'🍎B 🐳W 🦋F 🐙D 🍇S',
'🐥H 🐜P 🐷B 🐴D 🐝S',
'🐰H 🐭P 🐶B 🥕S 🍲K',
'🦆P 🐸W 🪱H 🌷S 🐤D',
'🐐D 🐛H 🐦F 🍏B 🐣K',
'🐔P 🐭H 🐥B ⚽O 🏆D',
'🐘P 🐠W 🙉H 🐦F 🌈S',
'🐵H 🦜F 🍌B 🐦D 🐒K',
'🦋F 🐝O 🐜H 🌺S 🦁D',
'🪁F 🐿H 🐭B 🦒P 🕊F',
'🍉B 🦓P 🐝F 🐘H 🐯D',
'🐌P 🐛H 🐜D 🍃F 🍓S',
'🐞S 🦋F 🐛H 🐝O 🍯B',
'🐛P 🐌H 🟢B 🌞L 🦋F',
'🐸W 🐞H 🐜P 🐌B 🌼S',
'🐸B 🦗P 🪱H 💧W 🌻S',
'🚂P 🐮B 🐷D 🦇L 🐶K',
'🚒P 🐦F 🐈H 🐱B 🥛K',
'🚌P 🦆W 🐥P 🐟B 🦀D',
'🕊F 🐧B ☁️O 🦅F 👶K',
'🐹B 🐁H 🧵O 🛞D 🚲P',
'🥞B 🌙L 🍌D 🫐O 🐻K',
'🐭H 👀B 🐈P 🧀O 😸D',
'🐼P 🍌B 🥣D 🍒S 🍨K',
'🐰B 🍅O 🌿S 🧀F 🍕D',
'🐒H 🥭B 🦜F 🌀O 🥤K',
'🦕B 🚀F 🛸O 🌎L 🧸H',
'⭐F 🐰L 🦔H 🏡S 💫O',
'🦉F 🐿H ☁️P 🍃O 🌙L',
'🐻H 🔦L 🐝F ✨O 💤K',
'🌠F 💖L 🥚B 🦕P 👶K'
].map(s=>s.split(' '))
const stamps=['🌿 🌼 🦋 🐾','🧸 💗 🫧 🎈','✨ 🌙 💜 ⭐','🫧 🐚 🐟 🪸','🌷 🐾 🌻 🍀','🍃 🌺 🦋 🍌','🌱 🌸 🌼 🐞','🚦 🛞 💨 ✈️','🍓 🫐 🍒 🍊','⭐ 🌙 🪐 💫'].map(s=>s.split(' '))
function wonders({p,h,t,i,sprite,motion,touch,jump,cap}){
 const visitor=visitors[t][i],guest=visitor.slice(0,-1),move=visitor.slice(-1)
 const v=volume,night=v===2||v===9,sea=v===3
 const set=stamps[v],seed=t*7+i,shades=['#ff6384','#ffae48','#f9df48','#75df9f','#5bd2fc','#a093fa']
 const mask=new Set()
 const meter=make(cap,'div','<b>✦</b><b>✦</b><b>✦</b>','treasures')
 const sky=sprite('',10,30,10,'secret sky'),box=sprite('',90,30,10,'secret gift')
 const face='<g fill="#402952"><ellipse cx="40" cy="53" rx="3.5" ry="5"/><ellipse cx="63" cy="53" rx="3.5" ry="5"/><path d="M46 60Q51 67 57 60" stroke="#402952" stroke-width="3" stroke-linecap="round" fill="none"/></g><g fill="#fa7189"><ellipse cx="33" cy="61" rx="5" ry="3"/><ellipse cx="70" cy="61" rx="5" ry="3"/></g>'
 sky.innerHTML='<svg viewBox="0 0 100 100">'+(sea?
 '<circle cx="50" cy="50" r="42" fill="#6fe9f0" stroke="white" stroke-width="3"/><path d="M21 39Q24 23 45 19" stroke="white" stroke-width="8" stroke-linecap="round" fill="none"/>':
 night?'<path d="M50 4L65 32L98 38L75 62L79 93L50 79L20 93L25 61L3 38L36 32Z" fill="#ffe369" stroke="#fff6b3" stroke-width="4"/>':
 '<g stroke="#ffac32" stroke-width="6" stroke-linecap="round">'+many(12,k=>'<path transform="rotate('+30*k+' 50 50)" d="M50 5V11"/>')+'</g><circle cx="50" cy="50" r="32" fill="#ffde53" stroke="#fff5b6" stroke-width="4"/>')+face+'</svg>'
 box.innerHTML='<svg viewBox="0 0 100 100"><rect x="14" y="42" width="72" height="50" rx="10" fill="#e74277"/><path d="M43 44H57V92H43Z" fill="#ffdc60"/><g class="lid"><path d="M50 35C0 24 31 -8 50 35C69 -8 100 24 50 35" fill="none" stroke="#ffce47" stroke-width="8"/><rect x="7" y="31" width="86" height="21" rx="6" fill="#ff7389"/><rect x="42" y="31" width="16" height="21" fill="#fff187"/></g><path fill="white" d="M76 0L80 12L92 16L80 20L76 32L72 20L60 16L72 12Z"/></svg>'
 function temp(s,x,y,size,frames,ms,cls=''){
  let el=sprite(s,x,y,size,'magic '+cls)
  motion(el,frames,ms,{fill:'forwards'})
  later(()=>el.remove(),ms+20);return el
 }
 function found(k){
  if(mask.has(k))return
  mask.add(k)
  const gem=meter.children[k];gem.classList.add('found');jump(gem,2)
  if(mask.size===3)later(()=>{
   const ribbon=make(p,'div','<svg viewBox="0 0 1000 450" preserveAspectRatio="none">'+shades.map((s,l)=>'<path d="M-10 440Q500 '+(-305+l*57)+' 1010 440" stroke="'+s+'" stroke-width="24" fill="none" pathLength="1"/>').join('')+'</svg>','rainbow')
   later(()=>ribbon.remove(),3500)
   for(let n=0;n<8;n++)later(()=>{
    note([0,2,4,5,7,9,11,12][n])
    temp(n%2?'✨':guest,9+n*11,68-37*Math.sin(n*Math.PI/7),7,[{scale:.1},{scale:1.25},{scale:1},{opacity:0,translate:'0 -7vmin'}],1650)
   },130*n)
  },1350)
 }
 let reveals=0,skyCount=0,lastBox=-1000,lastSky=-1000
 function reveal(){
  if(performance.now()-lastBox<660)return
  lastBox=performance.now();found(1);note(6);later(()=>note(9),150)
  motion(box.querySelector('.lid'),[{transform:'none'},{transform:'translateY(-26px) rotate(-16deg)'},{transform:'none'}],800)
  const what=[move,'O','B','F','D'][(reveals++)%5]
  const home={left:'90%',top:'30%',scale:.9},center={left:'48%',top:'46%',scale:1},out={opacity:0,scale:.8,offset:1}
  const paths={
   B:[home,{left:'70%',top:'22%'},{left:'58%',top:'71%',scale:1.15},{left:'47%',top:'32%',scale:1},{left:'40%',top:'72%'},{left:'29%',top:'41%'},out],
   F:[home,{left:'71%',top:'40%',rotate:'-15deg'},center,{left:'30%',top:'31%',rotate:'16deg'},{left:'-7%',top:'47%'}],
   H:[home,{left:'48%',top:'74%',scale:.2},{left:'48%',top:'55%',scale:1},{scale:.05},{scale:1.2},out],
   L:[home,center,{top:'51%',scale:1.1},{top:'24%',scale:.7,opacity:0}],
   D:[home,center,...[-25,25,-30,30].map(a=>({rotate:a+'deg',top:a>0?'44%':'56%'})),out],
   W:[home,...Array.from({length:6},(_,q)=>({left:80-q*15+'%',top:q%2?'64%':'35%',rotate:q%2?'23deg':'-23deg'})),out],
   S:[home,{left:'48%',top:'78%',scale:.1},center,{scale:1.2},out],
   K:[home,center,{left:'31%',top:'46%',scale:.8},{left:'31%',top:'46%',scale:1},out],
   O:[home,...Array.from({length:10},(_,q)=>({left:48+19*Math.cos(q*.7)+'%',top:49+19*Math.sin(q*.7)+'%',rotate:q*40+'deg'})),out],
   P:[home,{left:'85%',top:'74%',scale:.8},{left:'-8%',top:'74%',scale:.8}]
  }
  for(let a=0;a<(what==='P'?3:1);a++)later(()=>temp(guest,90,30,13,paths[what],2600,'visitor'),a*460)
  if(what==='K'||what==='S'||what==='L')for(let a=0;a<5;a++)later(()=>temp(({K:'💕',S:'🌷',L:'✨'})[what],18+a*15,72,7,[{scale:0},{scale:1,translate:'0 -9vmin'},{opacity:0,translate:'0 -17vmin'}],1300),600+a*100)
  later(()=>jump(h,4),1100)
 }
 touch(box,reveal)
 function weather(){
  if(performance.now()-lastSky<850)return
  lastSky=performance.now();found(0);jump(sky,3)
  const kind=(seed+skyCount++)%4
  const flakes=night?['✨','💫','🌟','🌠']:sea?['🫧','🐟','🐬','🪼']:['🌸','💧','🦋','🎈']
  const veil=make(p,'div','','veil')
  veil.style.background='linear-gradient('+['#ffa0d9','#7665fb','#ffe45c','#6df5ce'][kind]+',transparent)'
  motion(veil,[{opacity:0},{opacity:.7},{opacity:0}],2800);later(()=>veil.remove(),2800)
  for(let k=0;k<10;k++)later(()=>{
   if(k%3===0)note((k+kind)%11)
   const x=7+(k*37)%86,rise=sea||kind===3
   const path=kind===2?[{left:'-5%',top:30+k*5+'%'},{left:'50%',top:26+k%4*11+'%',rotate:'25deg'},{left:'110%',top:30+k*5+'%'}]:
   [{top:rise?'84%':'20%',opacity:0},{opacity:1,offset:.17},{left:x+(k%2?6:-6)+'%',rotate:'28deg'},{top:rise?'14%':'83%',opacity:0}]
   temp(flakes[kind],x,50,4+k%4,path,1600+k*50)
  },k*90)
 }
 touch(sky,weather)
 let count=0
 return function draw(x,y){
  const r=p.getBoundingClientRect()
  const xx=(x-r.left)*100/r.width,yy=(y-r.top)*100/r.height
  if(yy<16||yy>88)return
  found(2)
  let n=count++,symbol=set[(seed+n)%set.length]
  note([0,2,4,7,9,7,4,2][n%8])
  const frames=yy>57?
    [{scale:0,translate:'0 3vmin'},{scale:1.3,translate:'0 -3vmin'},{scale:1,rotate:'-14deg'},{scale:1,rotate:'14deg'},{scale:0,opacity:0}]:
    [{scale:0},{scale:1.3},{translate:'4vmin -8vmin',rotate:'20deg'},{translate:'-3vmin -15vmin',opacity:0}]
  temp(symbol,xx,yy,9,frames,2300)
 }
}
// A long press invites a guide; a horizontal flick stays a page turn.
function inviteGuide(p,volume,x,y){
 const hue=[340,23,46,185,270,134,310,205,12,57][volume]
 const sea=volume===3,night=volume===2||volume===9
 const flaps=sea?'<path fill="#ffd359" d="M39 50L2 23Q14 50 2 77Z"><animateTransform attributeName="transform" type="rotate" values="-13 39 50;13 39 50;-13 39 50" dur=".42s" repeatCount="indefinite"/></path>':
  many(2,k=>'<g transform="translate(50 48) scale('+(k?-1:1)+' 1)"><g><animateTransform attributeName="transform" type="scale" values=".35 1;1 1;.35 1" dur=".38s" repeatCount="indefinite"/><path d="M0 7C-72 -59 -53 28 -26 13C-59 52 -1 44 0 7" fill="hsl('+hue+',85%,67%)" stroke="white" stroke-width="3"/><circle cx="-28" cy="-5" r="7" fill="#fff69e"/><circle cx="-23" cy="23" r="5" fill="white"/></g></g>')
 const friend=make(p,'div','<svg viewBox="0 0 100 100">'+flaps+(sea?'<ellipse cx="57" cy="50" rx="33" ry="27" fill="#ffa94a"/><path d="M41 27Q32 52 41 73" stroke="white" stroke-width="8" fill="none"/>':'<path d="M43 31L33 15M57 31L67 15" stroke="#553c72" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="64" rx="12" ry="22" fill="'+(night?'#fff569':'#4f357a')+'"/>')+'<g transform="translate('+(sea?'15 10':'0 0')+')"><circle cx="50" cy="39" r="20" fill="#fff4c2"/><circle cx="42" cy="37" r="3.7" fill="#312544"/><circle cx="58" cy="37" r="3.7" fill="#312544"/><path d="M45 45Q50 53 55 45" stroke="#693951" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>','guide')
 const r=p.getBoundingClientRect()
 friend.style.cssText='pointer-events:none;position:absolute;z-index:5;width:13vmin;transform:translate(-50%,-90%);transition:left .16s ease-out,top .16s ease-out;filter:drop-shadow(0 0 12px #fff991);left:8%;top:38%'
 function follow(x,y){
  friend.style.left=(x-r.left)+'px'
  friend.style.top=Math.max(r.height*.25,y-r.top)+'px'
 }
 requestAnimationFrame(()=>follow(x,y))
 return {follow,bye(){
  friend.animate([{translate:'0 0'},{translate:'10vw -10vh'},{translate:'-8vw -40vh',opacity:0}],1250)
  later(()=>friend.remove(),1250)
 }}
}
