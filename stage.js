// One action for each beat. A named scene in each book has its own props and ending.
const scripts=[
'rock roll hop hatch follow nest cuddle',
'grow lift flap bow pop glide cuddle',
'glow sing tuck puff meet shine sleep',
'beat stomp hush feather dance',
'shake blow tickle sneeze bow',
'fall spin knit wrap cuddle',
'track hop stomp fit dance',
'seek lift rock uncover wrap',
'beat ring beat clap eat',
'open hop sail dive dock',
'wave mirror stick hide kiss',
'ring hush cover eat ring',
'glow rock ripple hush shine',
'puff meet merge hop sleep',
'roll shrink shake gate sleep',
'grow blow pass pop kiss',
'lift grow juggle pass march',
'sing grow sing echo dance',
'build wash puff place build',
'grow rock blow blend eat',
'stretch hop lift tower wave',
'pull follow pull uproot stir',
'stomp fill plant bloom dance',
'eat shake lift catch share',
'count roll hatch kick goal',
'shine fill hop spray bow',
'ring sing fall answer dance',
'flap tickle hush fly roar',
'fly shake stretch rescue sail',
'roll march fly hide stripe',
'roll fall pull spread eat',
'flap fly rock find sip',
'eat eat tuck shine wings',
'fall cover hop shelter shine',
'hop follow bury rain sprout',
'roll hop march tunnel sing',
'roll shake hide descend sip',
'roll hop board splash sail',
'flap lift fly soar wave',
'roll spin roll axle ride',
'flip glow place eyes bite',
'grow hide wave peek dance',
'fall shrink stir top eat',
'roll flatten spread sprinkle slice',
'shake seek sniff blend sip',
'stomp launch orbit shrink hop',
'fall glow hide trail fly',
'rock fly cover blow swing',
'open dim glow lights sleep',
'fly glow rock hatch hug'
].map(line=>line.split(' '))
const backdrops=[
['#57cfec','#ffedaa','#82d484','#289573','#196a63'],
['#ffb6b1','#fff1cd','#ffa581','#e57984','#bc5269'],
['#343579','#b785cb','#737bbb','#45628b','#303963'],
['#52e6eb','#179fcc','#27b6bd','#0a87a9','#115f90'],
['#68cff6','#fff7b1','#b3da68','#73ba47','#238965'],
['#4ac6ba','#e2f48f','#62b661','#138269','#0b5351'],
['#a5e4fe','#fff1b1','#b7e277','#65bf83','#158982'],
['#7ac5ff','#ffd7a9','#92ca91','#678597','#495771'],
['#ffbad2','#ffeaa3','#efa875','#ce6960','#984856'],
['#231655','#7641a4','#7249a6','#483289','#251859']]
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function landscape(p,v,id,page){
 const [a,b,c,d,e]=backdrops[v],night=v===9||v===2,room=v===1||v===8,sea=v===3
 let svg=make(p,'div',`<svg viewBox="0 0 1000 680" preserveAspectRatio="none" width="100%" height="100%">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
 <rect width="1000" height="680" fill="url(#sky)"/>
 ${room?many(20,i=>`<rect x="${50*i}" width="20" height="500" fill="#fff" opacity=".16"/>`):''}
 ${sea?'':`<circle cx="814" cy="195" r="100" fill="#fff7be" opacity=".24"/><circle cx="814" cy="195" r="69" fill="${night?'#fff7d2':'#ffdc66'}"/>`}
 ${night||sea?many(34,i=>`<circle cx="${i*283%998}" cy="${i*47%463}" r="${i%5+2}" fill="#fff" opacity=".6"><animate attributeName="opacity" values=".2;.95;.2" dur="${2+i%5}s" repeatCount="indefinite"/></circle>`):many(4,i=>`<g transform="translate(${i*315-100},${170+i%2*88})" fill="#fff" opacity=".66"><g><animateTransform attributeName="transform" type="translate" values="0 0;90 0;0 0" dur="${18+i*3}s" repeatCount="indefinite"/><rect width="175" height="34" rx="17"/><circle cx="52" r="31"/><circle cx="104" r="45"/></g></g>`)}
 ${room?`<rect x="376" y="128" width="248" height="199" rx="24" fill="#91ddf9" stroke="white" stroke-width="18"/><path d="M500 130V330M380 224H623" stroke="white" stroke-width="12"/><rect y="402" width="1000" height="280" fill="${c}"/><ellipse cx="500" cy="533" rx="467" ry="94" fill="${d}"/><ellipse cx="500" cy="533" rx="430" ry="77" fill="none" stroke="#ffffff70" stroke-width="5" stroke-dasharray="13 9"/>`:`
 <path fill="${c}" d="M0 350Q170 215 385 365T810 328T1100 314V680H0Z"/>
 <path fill="${d}" d="M0 410Q260 290 560 428T1020 350V680H0Z"/>
 ${[2,4].includes(v)?'<path d="M30 385V275L131 203L231 275V385Z" fill="#db5152"/><path d="M15 282L131 192L246 282M94 382V305H170V382M94 305L170 382M94 382L170 305" fill="none" stroke="#fff3db" stroke-width="13"/>':''}
 ${v===7?'<path d="M0 500H1000" stroke="#4f5776" stroke-width="130"/><path d="M0 520H1000" stroke="#fff6ae" stroke-width="9" stroke-dasharray="64 36"/>':''}
 ${v===0?'<path fill="#669ca6" d="M260 342L420 157H495L648 377Z"/><path fill="#ff7855" d="M373 211L420 157H495L559 249L479 201L460 255L429 196Z"/>':''}
 <path fill="${e}" d="M0 543Q235 625 518 582T1000 557V680H0Z"/>
 ${many(16,i=>`<g transform="translate(${i*66} ${614+i*73%54}) rotate(${i*73%60-30})"><ellipse cy="-27" rx="11" ry="38" fill="${d}"/><ellipse cx="14" cy="-14" rx="10" ry="25" fill="${c}" transform="rotate(28)"/><circle cy="-60" r="10" fill="${['#fff2b0','#ff9e89','#ffce47'][i%3]}"/></g>`)}`}
 </svg>`,'vista')
 svg.style.filter='hue-rotate('+((id*13+page*4)%36-16)+'deg)'
 let decor=['🌴','🧸','🌲','🪸','🌳','🌴','🌷','🌲','🪴','☁️'][v]
 for(let x of [0,100])make(p,'div',decor,'edge').style.left=x+'%'
}
const skins={
 '🐰':['#fff1e2','long'],'🐭':['#afb1da','round'],'🐻':['#c6804e','round'],'🐼':['#fff7ef','round','#373250'],'🐵':['#be7050','round'],'🐱':['#ffa94d','point'],'🐯':['#ff9c36','point'],'🦁':['#ffc44d','mane'],'🐹':['#e99c73','round'],'🐷':['#ff9baa','point'],'🐮':['#fff7ef','flop','#514052'],'🐶':['#e7b479','flop','#845035'],'🐥':['#ffdb47','bird'],'🐔':['#fff9ed','bird'],'🦆':['#f8d13a','bird'],'🐧':['#374067','bird'],'🐸':['#80dc73','round'],'🐑':['#fff7df','flop','#af856d']
}
function pal(s){
 if(s==='🦕'||s==='👶🏽')return puppet(s==='👶🏽')
 if(!skins[s])return '<span class="hero">'+s+'</span>'
 let [fur,type,ear=fur]=skins[s],bird=type==='bird'
 return `<svg class="hero" viewBox="0 0 240 250">
 <ellipse cx="120" cy="230" rx="90" ry="10" fill="#28214533"/>
 <ellipse cx="120" cy="167" rx="68" ry="61" fill="${fur}"/>
 <ellipse cx="120" cy="181" rx="43" ry="40" fill="#fff5dc"/>
 ${many(2,i=>`<g transform="translate(${i?240:0} 0) scale(${i?-1:1} 1)">
 <ellipse cx="80" cy="219" rx="30" ry="16" fill="${bird?'#ff9b31':ear}"><animate attributeName="cy" values="219;209;219" begin="${i*.5}s" dur="1s" repeatCount="indefinite"/></ellipse>
 <g><animateTransform attributeName="transform" type="rotate" values="0 65 157;36 65 157;0 65 157" dur="1.6s" repeatCount="indefinite"/><ellipse cx="59" cy="170" rx="21" ry="34" fill="${ear}"/></g>
 ${bird?'':type==='point'?'<path d="M35 94Q18 -6 53 21L99 57Z" fill="'+fur+'"/>':`<ellipse cx="59" cy="${type==='flop'?99:54}" rx="32" ry="${type==='flop'?58:34}" fill="${ear}"/>`}
 ${type==='long'?'<rect x="58" width="40" height="109" rx="20" fill="#fff1e2"/><rect x="70" y="9" width="17" height="64" rx="9" fill="#ffb5ae"/>':''}</g>`)}
 ${type==='mane'?'<circle cx="120" cy="101" r="100" fill="#ba5732"/>':''}
 <rect x="34" y="41" width="172" height="118" rx="59" fill="${fur}"/>
 ${s==='🐧'?'<ellipse cx="120" cy="110" rx="72" ry="54" fill="white"/>':''}
 ${s==='🐯'?'<path d="M90 43L97 64L104 42M110 42L120 72L130 42M137 42L144 64L150 43" fill="#764333"/>':''}
 ${many(2,i=>`<g transform="translate(${84+72*i} 100)">${s==='🐼'?'<circle r="24" fill="#49425e"/>':''}<ellipse rx="10" ry="13" fill="#27203c"><animate attributeName="ry" values="13;13;1;13" keyTimes="0;.92;.96;1" dur="4s" repeatCount="indefinite"/></ellipse><circle cx="3" cy="-4" r="4" fill="white"/><ellipse cx="${i?17:-17}" cy="22" rx="13" ry="7" fill="#fa8791"/></g>`)}
 ${bird?'<path d="M94 120Q120 99 146 120Q120 150 94 120" fill="#ff8a25"/>':s==='🐷'?'<ellipse cx="120" cy="125" rx="26" ry="17" fill="#ed6587"/><circle cx="110" cy="125" r="4"/><circle cx="130" cy="125" r="4"/>':'<ellipse cx="120" cy="118" rx="9" ry="6" fill="#493143"/><path d="M107 129Q120 144 133 129" fill="none" stroke="#493143" stroke-width="5" stroke-linecap="round"/>'}</svg>`
}
// Interactive spreads. Each step places a new piece of the scene or reveals the next beat.
const features=[
[3,'Crack the egg with three taps','🥚','💥 🐣 🐥','shell'],
[1,'Lift Mira through the clouds','🫧','☁️ 🐦 🌈','balloon'],
[2,'Pull the quilt over Piglet','🐷','🟪 🟦 💤','quilt'],
[3,'Play a soft beat for Ant','🥁','🪶 🪶 🐜','rhythm'],
[3,'Tickle the hill until it sneezes','🌋','🍃 🌸 🌈','eruption'],
[2,'Unroll the scarf for two','🧶','🟧 🟨 🟧 🦖','scarf'],
[3,'Which footprint fits Rex?','🦶','🐾 👣 🦶','match'],
[3,'Look under the pillows for the sock','🐱','🧸 🧦 🪀','search'],
[3,'Make a kitchen song','👏','🥄 🥣 🍳','band'],
[2,'Steer the boat over the waves','📦','🌊 🐳 🏝️','boat'],
[1,'Move Mira to wave at her twin','🪞','👋 🙌 👋','mirror'],
[2,'Slide a sock onto the bell','🔔','🧦 💤','mute'],
[2,'Make ripples in the moon','🌕','💦 💧 🌕','pond'],
[2,'Push the clouds together','☁️','☁️ ☁️ 🐑','clouds'],
[3,'Pull open the barn doors','🚜','🌾 🌙','doors'],
[2,'Send the bubble from fin to fin','🫧','🐠 🐙 🐬','relay'],
[2,'Put the shells in the basket','🧺','🐚 🐚 🐚','collect'],
[3,'Copy Seal’s glowing beat','🦭','👏 🥁 🎵','echo'],
[3,'Stack a tower on the sand','🏖️','🪣 🏰 🐚','stack'],
[3,'Slide red into blue','🔵','🔴 🟣','mix'],
[3,'Climb up to the corn','🌽','🪨 🐷 🐴','climb'],
[3,'Tug the carrot up together','🥕','🐭 🐶 🥕','tug'],
[3,'Water the boot garden','👢','💧 🌱 🌷','water'],
[3,'Catch the falling apple','🌳','🍎 🍎 🍎','catch'],
[3,'Swipe the ball into the goal','🥅','⚽ ⚽','kick'],
[3,'Sweep the shower over Monkey','🐒','💧 💧 🌈','shower'],
[3,'Find the voice behind the leaves','🍌','🐒 🦜 🐸','voice'],
[3,'Guide the butterfly to a flower','🦋','🌼 🌺 🌻','flutter'],
[3,'Pull the kite free','🌳','🪁 💨 🪁','kite'],
[4,'Paint stripes on Elephant','🐘','🟠 🟡 🟢','paint'],
[3,'Lay out the picnic','🍃','🍓 🍐 🍎','picnic'],
[3,'Find the yellow flower','🐝','🌹 🌻 🌷','yellow'],
[4,'Unfold the new wings','🟢','🍃 🦋 🦋','wings'],
[3,'Bring everyone under the mushroom','🍄','🐞 🐜 🐌','shelter'],
[3,'Bring the rain cloud to the seed','🌱','☁️ 🌧️ 🌼','rain'],
[3,'Drive through the dark tunnel','🚂','🐮 🐷 🌞','train'],
[3,'Help Kitten down the ladder','🪜','🐈 🐈 🐈','ladder'],
[2,'Count five ducklings onto the bus','🚌','🐥 🐥 🐥 🐥 🐥','bus'],
[3,'Fly over the mountain peaks','✈️','🏔️ ☁️ 🌞','plane'],
[3,'Fit both wheels to the bike','🚲','🛞 🛞','wheels'],
[3,'Make a blueberry face','🥞','🫐 🫐 🍌','face'],
[3,'Peek through the cheese holes','🧀','🐭 😺 🐭','holes'],
[3,'Build a sundae, cherry on top','🥣','🍨 🍨 🍒','sundae'],
[3,'Scatter cheese over the pizza','🍕','🧀 🧀 🧀','cheese'],
[3,'Swirl the mango into a drink','🥭','🥭 🌀 🥤','blend'],
[2,'Ride all the way around Saturn','🪐','⭐ ⭐ 🌎','orbit'],
[3,'Light a path for Hedgehog','🏡','⭐ ⭐ ⭐','path'],
[4,'Push the moon swing','🌙','🌟 🌟 💤','swing'],
[3,'Wake the fireflies in the grass','⛺','✨ ✨ ✨','lights'],
[4,'Bring the baby dinosaur in for a hug','🦕','💕 💗 💤','hug']
]
function story(t,i=0){
 volume=library.findIndex(ids=>ids.includes(t))
 const count=tales[t].length, [line,obj,original]=tales[t][i],verb=scripts[t][i]
 stage(covers[t])
 const p=make(m,'div','','paper'),[focus,prompt,central,iconsText,mode]=features[t],special=i===focus
 landscape(p,volume,t,i)
 const cap=make(p,'div',line+'<small></small>','caption')
 const hint=cap.lastChild
 const lead=leads[t]||(!t?'🦕':'👶🏽')
 function sprite(html,x,y,size=14,cls=''){
  let el=make(p,'div',html,'piece '+cls)
  el.style.cssText='left:'+x+'%;top:'+y+'%;font-size:'+size+'vmin'
  return el
 }
 function motion(el,frames,duration=760,extra={}){
  return el.animate(frames,{duration,easing:'ease-in-out',...extra})
 }
 function go(el,x,y,ms=700){
  el.style.transition='left '+ms+'ms ease-in-out,top '+ms+'ms ease-in-out'
  el.style.left=x+'%';el.style.top=y+'%'
 }
 function dots(el,s,n=7,down=false){
  for(let j=0;j<n;j++){
   const a=j*6.28/n,f=sprite(s,parseFloat(el.style.left),parseFloat(el.style.top),4+j%3,'spark')
   motion(f,[{translate:'0 0',opacity:1},{translate:(Math.cos(a)*16)+'vmin '+(down?23:Math.sin(a)*16-6)+'vmin',opacity:0,rotate:'70deg'}],950)
   later(()=>f.remove(),930)
  }
 }
 function jump(el,h=10){motion(el,[{translate:'0 0'},{translate:'0 -'+h+'vmin',rotate:'7deg'},{translate:'0 0'}],540)}
 const h=sprite(pal(lead),24,60,22,'mainpal'),b=sprite(special?central:obj,70,55,20,'prop')
 motion(h,[{translate:'-40vw 0'},{translate:'0 0'}],720)
 const pieces=iconsText.split(' '),N=pieces.length
 let j=0,done=false,start
 const opened=performance.now()
 const prev=nav('‹',10,()=>turn(-1)),book=nav('📚 '+(i+1)+' / '+count,50,showShelf),next=nav(i===count-1?'📚':'›',90,()=>turn(1))
 function showShelf(){show()}
 function turn(d){note(4);if(i+d<0||i+d>=count)showShelf();else story(t,i+d)}
 function finish(){
  if(done)return
  done=true;hint.textContent=i===count-1?'The end  ♥  Choose another story':'Hold the scenery to call a little friend!'
  next.style.background='#ffdc54';jump(next,2)
  ;[4,7,9].forEach((v,k)=>later(()=>note(v),k*140))
 }
 function touch(el,fn,drag=false){
  el.classList.add('live')
  el.onpointerdown=e=>{
   e.stopPropagation();el.setPointerCapture(e.pointerId)
   let x=e.clientX,y=e.clientY
   el.onpointermove=ev=>{if(drag&&el.hasPointerCapture(ev.pointerId))el.style.translate=(ev.clientX-x)+'px '+(ev.clientY-y)+'px'}
   el.onpointercancel=()=>el.style.translate=''
   el.onpointerup=ev=>{
    ev.stopPropagation();el.style.translate=''
    if(!el.hasPointerCapture(ev.pointerId))return
    fn(ev.clientX-x,ev.clientY-y)
   }
  }
 }
 const draw=wonders({p,h,t,i,sprite,motion,touch,jump,cap})
 p.onpointerdown=e=>{
  if(e.target.closest('.live'))return
  p.setPointerCapture(e.pointerId)
  const x=e.clientX,y=e.clientY
  let last=0,painting=false,guide
  const summon=setTimeout(()=>{
   if(!p.isConnected||!p.hasPointerCapture(e.pointerId))return
   painting=true;guide=inviteGuide(p,volume,x,y);draw(x,y)
  },420)
  p.onpointercancel=()=>{clearTimeout(summon);guide?.bye()}
  p.onpointermove=ev=>{
   if(!p.hasPointerCapture(ev.pointerId))return
   if(Math.abs(ev.clientX-x)>35)clearTimeout(summon)
   guide?.follow(ev.clientX,ev.clientY)
   if(!painting&&Math.abs(ev.clientY-y)>18&&Math.abs(ev.clientX-x)<40)painting=true
   if(painting&&performance.now()-last>100){draw(ev.clientX,ev.clientY);last=performance.now()}
  }
  p.onpointerup=ev=>{
   if(!p.hasPointerCapture(ev.pointerId))return
   clearTimeout(summon);guide?.bye()
   const dx=ev.clientX-x
   if(!painting&&performance.now()-opened>500&&Math.abs(dx)>55)turn(dx<0?1:-1)
   else if(!painting)draw(ev.clientX,ev.clientY)
  }
 }
 touch(h,()=>{jump(h);note(t%10);dots(h,'♥',3)})
 function regular(){
  const groups=[
  ['eat sip sniff bite share kiss cuddle wrap meet nest follow pass','Bring them together','💗'],
  ['fly lift glide soar blow sail launch march roll ride wave flap dive','Send it flying','💨'],
  ['beat sing ring clap dance roar answer','Play a little tune','🎵'],
  ['grow stretch puff fill build bloom sprout shine','Help it grow','✨'],
  ['hide hush sleep tuck dim shrink','Make it sleepy','💤'],
  ['spin shake stir mix flip rock sneeze tickle','Give it a twirl','💫'],
  ['fall rain splash wash shower','Make it rain','💧'],
  ['hop stomp jump kick','Make it jump','⭐']]
  const k=groups.findIndex(g=>g[0].split(' ').includes(verb))
  hint.textContent=(groups[k]?.[1]||original)+'  ·  Tap or drag'
  touch(b,(dx,dy)=>{
   note((i+t+j++)%11,k===2);const sign=dx>0?1:-1
   switch(k){
    case 0:motion(b,[{translate:'0 0'},{translate:'-39vw 1vh',scale:.55},{translate:'0 0'}],1450);later(()=>jump(h,4),580);break
    case 1:motion(b,[{translate:'0 0'},{translate:'-24vw -12vh',rotate:'-20deg'},{translate:'-46vw 0'},{translate:'0 0'}],2100);break
    case 2:for(let q=0;q<3;q++)later(()=>{note(q*2+i);jump(q%2?b:h,5)},q*310);break
    case 3:motion(b,[{scale:.35},{scale:1.4},{scale:1}]);break
    case 4:motion(b,[{rotate:'0deg'},{rotate:'-34deg',translate:'0 6vh',opacity:.5},{rotate:'0deg'}],1800);break
    case 5:motion(b,[{rotate:'0deg'},{rotate:sign*360+'deg'}]);break
    case 6:motion(b,[{translate:'0 -18vh'},{translate:'0 9vh'},{translate:'0 0'}]);break
    case 7:jump(b,17);jump(h);break
    default:motion(b,[{scale:1},{scale:.6,rotate:'20deg'},{scale:1.15},{scale:1}]);jump(h,4)
   }
   dots(b,groups[k]?.[2]||'✨',5,k===6);finish()
  },true)
 }
 if(!special){regular();return}
 hint.textContent=prompt+'  ·  '+j+'/'+N
 function advance(){
  if(done)return
  const s=pieces[j],x=50+j*15
  note([0,2,4,7,9][j]);j++
  hint.textContent=prompt+'  ·  '+j+'/'+N
  if(j===N)finish()
  return s
 }
 const put=(s,x,y,size=10)=>{let el=sprite(s,x,y,size);motion(el,[{scale:.1},{scale:1.15},{scale:1}],480);return el}
 const bits=(s,x,y,X,Y,size=10)=>{let el=sprite(s,x,y,size);later(()=>go(el,X,Y),35);return el}
 if(['match','search','voice','yellow','holes','band','echo','lights','collect','shelter','board'].includes(mode)){
  const choice=['match','search','voice','yellow','holes'].includes(mode)
  b.style.top='38%';b.style.fontSize='14vmin'
  const answer=mode==='match'?2:1
  if(choice)hint.textContent=prompt
  const buttons=pieces.map((s,k)=>{
   let cover=({search:'🛏️',holes:'🕳️',voice:'🍃',lights:'●'})[mode]||s
   let el=sprite(cover,46+k*20,69,12,'pick')
   if(mode==='lights')el.style.color='#5d4584'
   touch(el,()=>{
    if(done){jump(el,4);note(2*k);return}
    if(choice){
     el.textContent=s;note(k*3);jump(el,5)
     if(k===answer){dots(el,'⭐');finish();jump(h)}
     else later(()=>el.textContent=cover,1100)
     return
    }
    if(mode==='echo'&&k!==j){jump(buttons[j]);return}
    if(mode==='band'||mode==='echo'){note(k*3,k!==0);jump(el,5);dots(el,'🎵',3);jump(h,4)}
    if(el.dataset.used)return
    el.dataset.used=1;advance()
    if(mode==='collect'||mode==='shelter'){el.classList.remove('pick');go(el,58+12*k,mode==='collect'?36:49);el.style.fontSize='8vmin'}
    if(mode==='echo'){el.style.background='#85f6ba';if(!done)buttons[j].style.background='#ffd55b'}
    if(mode==='lights'){el.textContent='✨';el.classList.remove('pick');el.style.filter='drop-shadow(0 0 18px gold)';go(el,40+22*k,32+k*7)}
    if(mode==='band')el.style.background='#ffeda2'
   },mode==='collect'||mode==='shelter')
   return el
  })
  if(mode==='echo')buttons[0].style.background='#ffd55b'
  return
 }
 let tool=b,other
 function prop(s,x,y,size){tool=sprite(s,x,y,size);return tool}
 switch(mode){
  case 'balloon':b.textContent='';b.classList.add('bubble');go(b,24,60,0);break
  case 'quilt':prop('🟪',49,72,12);break
  case 'rhythm':prop('🪶',55,39,13);break
  case 'mirror':b.innerHTML=pal(lead);b.style.transform+='';b.classList.add('twin');break
  case 'mute':prop('🧦',48,72,13);break
  case 'clouds':prop('☁️',40,35,16);break
  case 'doors':other=prop('🚪',65,54,21);sprite('🚪',77,54,21).classList.add('secondDoor');break
  case 'stack':b.style.top='73%';break
  case 'mix':prop('🔴',46,50,16);break
  case 'climb':case 'ladder':case 'orbit':case 'plane':case 'swing':tool=h;break
  case 'water':prop('🚿',48,34,13);break
  case 'kick':prop('⚽',43,72,13);break
  case 'kite':prop('🪁',68,42,12);break
  case 'paint':prop('🖌️',48,68,13);break
  case 'train':sprite('🚇',88,54,16);b.style.left='45%';break
  case 'path':other=prop('🦔',36,75,10);break
  case 'rain':prop('☁️',48,33,15);break
  case 'swingUnused':break
 }
 function act(dx,dy){
  if(done){jump(b,5);note(7);return}
  const s=advance(),u=j/N,X=48+j*10
  switch(mode){
   case 'shell':b.textContent=['🥚','🐣','🐥'][j-1];motion(b,[{rotate:'-22deg'},{rotate:'22deg'},{rotate:'0deg'}]);dots(b,j===1?'💥':'🪶',4);break
   case 'balloon':go(h,24+j*13,65-j*10);go(b,24+j*13,65-j*10);put(s,85,35+j*13);break
   case 'quilt':go(tool,70,70-j*3);tool.style.cssText+=';background:repeating-linear-gradient(45deg,#aa83ea 0 18px,#8b66d7 18px 36px);border-radius:2vmin;width:25vmin;height:'+j*4+'vmin';tool.textContent='';if(done)put('💤',80,38);break
   case 'rhythm':motion(tool,[{rotate:'0deg'},{rotate:'80deg',translate:'5vw 9vh'},{rotate:'0deg'}]);note(j,true);if(done)jump(put(s,84,68));break
   case 'eruption':jump(b,3);dots(b,s,8);if(done)put(s,69,36,20);break
   case 'scarf':go(b,40+12*j,66);put(s,30+12*j,65,12);break
   case 'boat':go(b,44+j*12,57+6*(j%2));motion(b,[{rotate:'-20deg'},{rotate:'15deg'},{rotate:'0deg'}]);put(s,X,73);break
   case 'mirror':motion(h,[{rotate:'0deg'},{rotate:'21deg'},{rotate:'0deg'}]);motion(b,[{rotate:'0deg'},{rotate:'-21deg'},{rotate:'0deg'}]);put(s,44+j*4,39,7);break
   case 'mute':go(tool,70,56);tool.style.fontSize='20vmin';if(done)put(s,84,37);break
   case 'pond':for(let n=0;n<3;n++)later(()=>{let ring=sprite('',70,60,5,'ring');motion(ring,[{scale:.1},{scale:2,opacity:0}],1200);later(()=>ring.remove(),1200)},200*n);b.style.opacity=done?1:.45;break
   case 'clouds':go(tool,40+j*10,35+j*6);if(done){tool.textContent='';b.textContent=s;jump(b)}break
   case 'doors':go(j===1?other:p.querySelector('.secondDoor'),j===1?44:91,54);break
   case 'relay':put(s,40+j*14,69);go(b,40+j*14,48);if(done)dots(b,'💙');break
   case 'stack':bits(s,43,36,70,65-j*10,14);break
   case 'climb':put(s,24+j*11,77-j*6);go(h,24+j*11,56-j*6);jump(h,5);break
   case 'tug':go(b,70,69-j*11);if(done){motion(b,[{rotate:'0deg'},{rotate:'340deg'}]);dots(b,'🍂',6,true)}else put(s,37+j*10,68);break
   case 'water':go(tool,65,31);dots(tool,'💧',5,true);if(j>1)put(s,70,48-j*4,12);break
   case 'catch':bits(s,67,35,28,65);jump(h,3);break
   case 'kick':motion(tool,[{translate:'0 0'},{translate:'14vw -21vh',rotate:'180deg'},{translate:'26vw -12vh',rotate:'360deg'}],900,{fill:done?'forwards':'none'});later(()=>dots(b,'⭐'),800);break
   case 'shower':for(let a=0;a<8;a++)later(()=>{let drop=bits('💧',30,51,57+a*3,65,5);motion(drop,[{translate:'0 0'},{translate:'0 -19vh'},{translate:'0 0'}]);later(()=>drop.remove(),840)},a*55);if(done)put(s,68,33,15);break
   case 'flutter':put(s,X,72);go(b,X,59);jump(b,11);break
   case 'kite':go(tool,69+j*6,51-j*8);motion(tool,[{rotate:'-25deg'},{rotate:'15deg'}]);break
   case 'paint':let stripe=put('',62+j*4,55);stripe.style.cssText+=';width:2.3vmin;height:12vmin;background:'+['orange','gold','lime'][j-1]+';border-radius:2vmin;rotate:18deg';break
   case 'picnic':bits(s,30,58,54+8*j,52,8);break
   case 'wings':b.textContent=s;b.style.scale=.36+j*.29;if(done)go(b,55,34);jump(b);break
   case 'rain':go(tool,68,33);dots(tool,'💧',6,true);if(done)b.textContent=s;break
   case 'train':go(b,45+14*j,56);put(s,35+j*14,43,9);p.style.filter=done?'':'brightness(.68)';break
   case 'ladder':go(h,63,26+14*j);break
   case 'bus':bits(s,37,73,52+j*6,51,6);if(done)later(()=>go(b,84,55),780);break
   case 'plane':go(h,21+j*13,67-j*11);go(b,21+j*13,73-j*11);put(s,48+12*j,72);break
   case 'wheels':bits(s,38,67,j===1?63:77,61,9);if(done)later(()=>motion(p,[{translate:'0 0'},{translate:'-3vw 0'},{translate:'0 0'}]),700);break
   case 'face':bits(s,32,50,j===1?66:j===2?74:70,j===3?58:51,6);break
   case 'sundae':bits(s,45,31,70,55-j*6,11);break
   case 'cheese':for(let n=0;n<4;n++)bits(s,45,38,63+Math.random()*13,49+Math.random()*12,4);break
   case 'blend':motion(b,[{rotate:'0deg'},{rotate:'720deg'}]);b.textContent=s;break
   case 'orbit':h.style.fontSize='12vmin';h.querySelector('.hero').style.width='15vmin';go(h,68+20*Math.cos(u*6.28),55+20*Math.sin(u*6.28));put(s,52+j*10,74,6);break
   case 'path':put(s,36+j*10,77-j*5,7);go(other,36+j*11,72-j*5);break
   case 'swing':go(h,65,50);go(b,65,66);for(let item of [h,b])motion(item,[{translate:'-13vw -7vh'},{translate:'0 0'},{translate:'13vw -7vh'},{translate:'0 0'},{translate:'-13vw -7vh'}],1900);break
   case 'hug':go(b,70-j*13,61);dots(b,s,4);break
  }
 }
 touch(tool,act,true)
 if(tool!==b)touch(b,act)
 if(tool!==h)touch(h,act)
}
