// All positions are fractions of the play area. Each round owns its timers and animation loop.
function play(k,round=0){
 stage(games[k])
 const id=session,field=make(m,'div','','playfield')
 const scenes=[3,0,4,1,8,6,3,5,7,7,6,9,0,1,6,8,9,4]
 landscape(field,scenes[k],k,round)
 const colors=['#ff6284','#ff993d','#ffcf38','#35ce92','#52bdf6','#9977f3']
 const friends=['🐰','🐷','🐻','🐱','🐼','🐵','🐥','🐶','🐸','🐯']
 const next=()=>play(k,round+1)
 const badge=make(field,'div','','clue')
 function clue(text){badge.innerHTML=text}
 function toy(s,x,y,size=13,cls=''){
  const el=make(field,'div',s,'toy '+cls)
  el.style.fontSize=size+'vmin';place(el,x,y);return el
 }
 function place(el,x,y){el.style.left=x+'%';el.style.top=y+'%'}
 function point(e){
  const r=field.getBoundingClientRect()
  return [(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]
 }
 function tap(el,fn){
  el.classList.add('hot')
  el.onpointerdown=e=>{e.stopPropagation();fn(e)}
  return el
 }
 function drag(el,move,release){
  tap(el,e=>{
   el.setPointerCapture(e.pointerId)
   const [x,y]=point(e)
   el.onpointermove=ev=>{if(el.hasPointerCapture(ev.pointerId))move(...point(ev),ev)}
   el.onpointerup=el.onpointercancel=ev=>{
    const [a,b]=point(ev);el.onpointermove=null;release(a,b,Math.hypot(x-a,y-b)<5)
   }
  })
 }
 function tick(fn){
  let prev=performance.now()
  function frame(now){if(session!==id)return
   const dt=Math.min(.05,(now-prev)/1000);prev=now;fn(dt,now/1000);requestAnimationFrame(frame)}
  requestAnimationFrame(frame)
 }
 function burst(el,s='✨',n=6){
  let x=parseFloat(el.style.left),y=parseFloat(el.style.top)
  for(let j=0;j<n;j++){
   const a=j*6.28/n,p=toy(s,x,y,5,'dust')
   p.animate([{scale:.4},{scale:1.1,offset:.45},{translate:Math.cos(a)*15+'vmin '+(Math.sin(a)*13-7)+'vmin',opacity:0,rotate:'35deg'}],920)
   later(()=>p.remove(),920)
  }
 }
 let finished=false
 function win(el,s='💖'){
  if(finished)return
  finished=true;burst(el,s,9);clue('🌈  Hooray, Adhvika!')
  ;[0,2,4,7].forEach((v,i)=>later(()=>note(v),120*i))
  later(next,1800)
 }
 function dock(symbol,x,fn){return tap(toy(symbol,x,89,7,'pad'),fn)}
 function puppetAt(s,x,y,size){
  const a=toy(pal(s),x,y,size,'buddy')
  a.style.width=size+'vmin';return a
 }
 function svg(inner){return '<svg width="100%" height="100%" viewBox="0 0 100 100">'+inner+'</svg>'}
 function pickRow(list,fn){
  return list.map((s,j)=>tap(toy(s,(j+.5)*100/list.length,85,10,'pad'),e=>fn(j,e)))
 }
 // Bubble nursery. Swipe through the shoal or blow new bubbles on the water.
 if(k===0){
  clue('Pop the bubbles  🫧')
  let balls=[],pops=0
  function blow(x,y){
   if(balls.length>=14)return
   const size=12+Math.random()*6,el=toy(Math.random()<.45?pick(friends):'',x,y,size*.49,'bubbleToy')
   el.style.width=el.style.height=size+'vmin';el.style.backgroundColor=pick(colors)+'75'
   const item={x,y,el,v:4+Math.random()*6,phase:Math.random()*7}
   balls.push(item)
  }
  for(let i=0;i<9;i++)blow(16+i%3*34,25+Math.floor(i/3)*28)
  function sweep(e){
   const [x,y]=point(e)
   const hit=balls.find(q=>Math.hypot(q.x-x,q.y-y)<11)
   if(!hit)return false
   balls.splice(balls.indexOf(hit),1);burst(hit.el,hit.el.textContent||'💧',4)
   note(pops++%10);hit.el.remove()
   if(pops%6===0){
    let whale=toy(pick(['🐳','🐬','🦈']),110,64,23,'dust')
    whale.animate([{left:'110%'},{left:'50%',top:'28%',rotate:'-20deg'},{left:'-15%',top:'70%'}],2900)
    later(()=>whale.remove(),2900)
   }
   later(()=>blow(10+Math.random()*80,96),400)
   return true
  }
  field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);if(!sweep(e))blow(...point(e))}
  field.onpointermove=e=>{if(e.buttons)sweep(e)}
  tick((dt,time)=>balls.forEach(q=>{q.y-=q.v*dt;if(q.y<4)q.y=104;q.x=Math.max(9,Math.min(91,q.x+dt*4*Math.cos(time+q.phase)));place(q.el,q.x,q.y)}))
 }
 if(k===1){
  let step=0,cracks=0
  const baby=puppetAt('🦕',50,46,34)
  baby.style.filter='hue-rotate('+round*67+'deg)'
  const egg=toy('',50,47,12,'egg')
  function shell(){
   egg.innerHTML=svg('<path fill="'+colors[round%6]+'" stroke="#fff7c7" stroke-width="4" d="M50 4C14 4 -13 96 50 96S86 4 50 4"/><g fill="#fff7c2"><circle cx="37" cy="31" r="7"/><circle cx="64" cy="58" r="10"/><circle cx="33" cy="73" r="6"/></g><path d="M50 4L42 25L54 42L39 56L60 72L48 96" fill="none" stroke="#593353" stroke-width="4" pathLength="3" stroke-dasharray="'+cracks+' 4"/>')
  }
  baby.style.visibility='hidden';shell();clue('Knock, knock!  🥚')
  tap(egg,()=>{
   note(2+cracks,true);cracks++;shell();bounce(egg)
   if(cracks===3){egg.remove();baby.style.visibility='';burst(baby,'🐣');care()}
  })
  const needs=['🍉','🧽','🧸']
  function care(){
   const s=needs[step];clue('🦕  💭  '+s)
   const choices=pickRow(mix(needs),()=>{})
   choices.forEach(el=>{
    drag(el,(x,y)=>place(el,x,y),(x,y,tapped)=>{
     if(el.textContent===s&&(tapped||y<72)){
      choices.forEach(c=>c.remove());burst(baby,['🍉','🫧','💤'][step]);bounce(baby);note(4+step)
      if(++step===3){baby.style.rotate='-17deg';win(baby,'🌙')}else care()
     }else{place(el,(choices.indexOf(el)+.5)*100/3,85);bounce(choices.find(c=>c.textContent===s))}
    })
   })
  }
  tap(baby,()=>{bounce(baby);note(4,true)})
 }
 if(k===2){
  const animal=puppetAt(['🐮','🐷','🐑','🐶','🐰'][round%5],50,50,43)
  clue('Scrub the muddy spots  🧽')
  const mud=[[40,34],[60,36],[50,54],[42,62],[58,63]].map(([x,y])=>toy('',x,y,8,'mud'))
  const sponge=toy('🧽',50,86,12,'dust')
  function scrub(e){
   const [x,y]=point(e);place(sponge,x,y)
   if(!mud.length)return
   let j=mud.findIndex(a=>Math.hypot(parseFloat(a.style.left)-x,parseFloat(a.style.top)-y)<10)
   if(j<0)return
   const spot=mud.splice(j,1)[0];burst(spot,'🫧',5);spot.remove();note(9-mud.length)
   if(!mud.length){sponge.remove();bounce(animal);toy('🎀',59,31,10);win(animal,'✨')}
  }
  field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);scrub(e)}
  field.onpointermove=e=>{if(e.buttons)scrub(e)}
 }
 if(k===3){
  let count=round?3:2,items=mix(friends).slice(0,count-1).concat('👶🏽'),ready=false
  const doors=mix(items).map((s,j)=>{
   const x=(j+.5)*100/count
   const a=puppetAt(s,x,52,24);a.dataset.baby=String(s==='👶🏽')
   const door=toy('',x,52,15,'door')
   door.style.backgroundColor=colors[(j+round)%6]
   door.innerHTML='<span>'+['🌟','🌷','🌙'][j]+'</span><b>●</b>'
   function open(){door.style.transform='translate(-50%,-50%) perspective(600px) rotateY(-95deg)'}
   open()
   tap(door,()=>{
    if(!ready||finished)return
    open();bounce(a);note(j+3)
    if(s==='👶🏽')win(a,'💕');else later(()=>door.style.transform='',1100)
   })
   return door
  })
  clue('Watch Baby  👶🏽')
  later(()=>{doors.forEach(d=>d.style.transform='');clue('Where is Baby?  👶🏽');ready=true},2400)
 }
 if(k===4){
  const snacks=mix(['🍓','🥕','🍌','🫐','🍉','🍎','🥦']).slice(0,4)
  const a=puppetAt(pick(friends),24,46,28)
  const bowl=toy('🥣',69,53,20)
  let recipe=mix(snacks).slice(0,Math.min(2+round,4))
  function update(){clue('🥣  '+recipe.join('  '))}
  update()
  const tray=pickRow(snacks,()=>{})
  tray.forEach((food,i)=>drag(food,(x,y)=>place(food,x,y),(x,y,tapOnly)=>{
   const s=snacks[i]
   if(!recipe.includes(s)||(!tapOnly&&y>70)){place(food,(i+.5)*25,85);bounce(bowl);return}
   recipe.splice(recipe.indexOf(s),1);food.remove();note(6-i);update()
   const bit=toy(s,63+i*4,46,7);bit.animate([{translate:'0 -18vmin'},{translate:'0 0'}],480)
   if(!recipe.length){
    clue('Tap to stir!  🥄')
    const spoon=toy('🥄',68,44,14,'dust')
    tap(field,()=>{if(finished)return
     spoon.animate([{rotate:'0deg'},{rotate:'540deg'}],900)
     toy('😋',24,48,11);win(a,'💗')
    })
   }
  }))
 }
 if(k===5){
  const canvas=make(field,'canvas','','artboard')
  const g=canvas.getContext('2d');canvas.width=1200;canvas.height=850
  let hue=0,mode=0,last=null
  clue('Draw with your finger  🌈')
  function draw(e){
   const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1200/r.width,y=(e.clientY-r.top)*850/r.height
   const [a,b]=last||[x,y]
   if(mode===2&&last&&Math.hypot(a-x,b-y)<76)return
   g.strokeStyle='hsl('+hue++*4+',85%,59%)';g.lineWidth=32;g.lineCap='round'
   if(mode===2){g.font='80px sans-serif';g.fillText(pick(['🐾','🌷','🦋','🐥','🦕','🍓']),x-40,y+32)}
   else for(let flip=0;flip<=(mode===1?1:0);flip++){
    g.beginPath();g.moveTo(flip?1200-a:a,b);g.lineTo((flip?1200-x:x)+.1,y);g.stroke()
   }
   last=[x,y]
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=null;draw(e)}
  canvas.onpointermove=e=>{if(e.buttons)draw(e)}
  const buttons=['🌈','🦋','🐾','🧹'].map((s,i)=>dock(s,17+i*22,()=>{
   if(i===3)g.clearRect(0,0,1200,850)
   else{buttons[mode].classList.remove('chosen');mode=i;buttons[i].classList.add('chosen')}
  }))
  buttons[0].classList.add('chosen')
 }
 if(k===6){
  clue('Lead the fish  🐠')
  let target=null,meals=0
  const shoal=['🐟','🐠','🐡','🐬','🐳'].map((s,i)=>({el:toy(s,15+i*16,30+i%2*36,11+i),x:15+i*16,y:30+i%2*36}))
  function food(e){
   const [x,y]=point(e)
   if(!target)target=toy('🍤',x,y,8)
   place(target,x,y)
  }
  field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);food(e)}
  field.onpointermove=e=>{if(e.buttons)food(e)}
  tick((dt,time)=>{
   shoal.forEach((q,i)=>{
    let x=target?parseFloat(target.style.left):50+37*Math.sin(time*.47+i*1.6)
    let y=target?parseFloat(target.style.top):54+26*Math.cos(time*.7+i*2)
    const dx=x-q.x,dy=y-q.y
    q.el.style.scale=dx>0?'-1 1':'1 1'
    q.x+=dx*dt*(target?2.7:1.2);q.y+=dy*dt*(target?2.7:1.2)
    place(q.el,q.x,q.y)
    if(target&&Math.hypot(dx,dy)<6){
     target.remove();target=null;burst(q.el,'🫧',4);note(i+1);bounce(q.el)
     if(++meals%4===0){q.el.textContent=pick(['🐙','🦈','🐢','🪼','🐡','🐠']);burst(q.el,'💗')}
    }
   })
  })
 }
 if(k===7){
  let melody=[],playing=false
  clue(on?'Make a tune  🎵':'Tap 🔇 for music')
  const band=['🐵','🐰','🐼','🐷','🐸'].map((s,i)=>puppetAt(s,14+i*18,34,15))
  function hit(i,remember){
   note(i*2,i===4);bounce(band[i]);burst(band[i],'🎵',3)
   keys[i].animate([{scale:.84},{scale:1}],260)
   if(remember){
    melody.push(i);melody=melody.slice(-10)
    clue(melody.map(x=>['🔴','🟠','🟡','🟢','🔵'][x]).join(''))
   }
  }
  const keys=band.map((el,i)=>{
   const key=toy(['🎹','🎸','🎺','🪇','🥁'][i],14+i*18,62,9,'key')
   key.style.background=colors[i]
   tap(el,()=>hit(i,true));return tap(key,()=>hit(i,true))
  })
  dock('▶️',40,()=>{
   if(playing)return
   playing=true;const song=melody.length?melody.slice():[0,0,2,2,3,3,2]
   song.forEach((v,i)=>later(()=>hit(v,false),i*420))
   later(()=>playing=false,song.length*420)
  })
  dock('🧹',60,()=>{melody=[];clue(on?'Make a tune  🎵':'Tap 🔇 for music')})
 }
 if(k===8){
  const deck=mix([0,1,2,3,4,5]).slice(0,3+Math.min(1,round)),n=deck.length
  clue('Match the colours  🎈')
  let left=n
  deck.forEach((c,i)=>{
   const base=toy(['♥','★','●','♦','▲','✿'][c],(i+.5)*100/n,28,8,'target')
   base.style.background=colors[c];base.dataset.id=c
  })
  mix(deck).forEach((c,i)=>{
   const x=(i+.5)*100/n,ball=toy(['♥','★','●','♦','▲','✿'][c],x,70,8,'ball')
   ball.style.backgroundColor=colors[c]
   const base=field.querySelector('[data-id="'+c+'"]')
   drag(ball,(a,b)=>place(ball,a,b),(a,b,tapped)=>{
    if(tapped||(b<52&&Math.abs(a-parseFloat(base.style.left))<50/n)){
     ball.classList.remove('hot');ball.onpointerdown=null;ball.style.transition='top .45s,left .45s'
     place(ball,parseFloat(base.style.left),28)
     later(()=>{ball.remove();base.textContent=pick(friends);note(c);burst(base);if(!--left)win(base)},470)
    }else{place(ball,x,70);bounce(base)}
   })
  })
 }
 if(k===9){
  clue('Drive to pick up friends  🚌')
  const loop=make(field,'div','<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="50" cy="50" rx="34" ry="27" fill="#90d95a" stroke="#484363" stroke-width="15"/><ellipse cx="50" cy="50" rx="34" ry="27" fill="none" stroke="#fff3b9" stroke-dasharray="3 3" stroke-width="1"/></svg>','circuit')
  const pos=a=>[50+34*Math.cos(a),50+27*Math.sin(a)]
  const stops=[0,1,2].map(j=>toy(pick(friends),...pos(j*2.094),10,'passenger'))
  let a=-1.55,drive=false,left=3
  const car=toy(['🚌','🚜','🚂','🚕'][round%4],...pos(a),14,'car')
  function update(){
   place(car,...pos(a));car.style.scale=Math.sin(a)<0?'-1 1':'1 1'
   stops.forEach((s,j)=>{
    if(s.dataset.aboard||Math.cos(a-j*2.094)<.93)return
    s.dataset.aboard=1;s.style.transition='top .5s,left .5s';place(s,36+14*j,50);burst(car,'💨',3);note(3+j)
    if(!--left)win(car)
   })
  }
  tap(field,e=>{drive=!drive;note(3);bounce(car)})
  drag(car,(x,y)=>{drive=false;a=Math.atan2((y-50)/27,(x-50)/34);update()},(x,y,tapped)=>{if(tapped)drive=!drive})
  dock('▶️',50,()=>drive=!drive)
  tick(dt=>{if(drive&&!finished){a+=dt*1.12;update()}})
 }
 if(k===10){
  clue('Plant, water, grow!  🌱')
  const blooms=mix(['🌺','🌹','🌻','🌷','🌼','🌸'])
  let done=0
  const pots=[0,1,2].map(j=>{
   const x=19+j*31,pot=toy('🪴',x,66,17),bud=toy('🌰',x,48,10)
   let phase=0
   function grow(){
    if(phase===3){burst(bud,'🦋',3);return}
    phase++;note(j+phase);bounce(pot)
    bud.textContent=['','🌱','🌿',blooms[j]][phase]
    bud.style.fontSize=10+phase*3+'vmin';place(bud,x,48-phase*3)
    burst(bud,phase===3?'🐝':'💧',4)
    if(phase===3&&++done===3)win(bud,'🦋')
   }
   tap(pot,grow);tap(bud,grow);return grow
  })
  const can=toy('🚿',50,87,11,'pad')
  drag(can,(x,y)=>place(can,x,y),(x,y,tapped)=>{
   place(can,50,87);if(tapped)pots.forEach(fn=>fn());else pots[Math.max(0,Math.min(2,Math.floor(x*.03)))]()
  })
 }
 if(k===11){
  clue('Join the stars  ✨')
  const patterns=[
   ['💗',[[50,81],[19,48],[30,26],[50,39],[70,26],[81,48]]],
   ['🐠',[[15,53],[43,26],[77,69],[77,32],[43,78]]],
   ['🏠',[[24,78],[24,46],[50,21],[76,46],[76,78]]],
   ['🦋',[[50,48],[22,26],[22,73],[50,61],[78,73],[78,26]]]
  ]
  const [gift,pts]=patterns[round%patterns.length]
  const layer=make(field,'div','<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline fill="none" stroke="#fff6a3" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>','circuit')
  const stars=pts.map(([x,y])=>toy('⭐',x,y,10,'star'))
  function connect(e){
   if(finished)return
   const [x,y]=point(e)
   const j=pts.findIndex(([a,b])=>Math.hypot(x-a,y-b)<12)
   if(j<0||stars[j].dataset.lit)return
   stars[j].dataset.lit=1;stars[j].textContent='🌟';note(j+2);bounce(stars[j])
   const lit=stars.filter(s=>s.dataset.lit).length
   layer.firstChild.firstChild.setAttribute('points',pts.filter((_,i)=>stars[i].dataset.lit).concat(lit===pts.length?[pts[0]]:[]).join(' '))
   if(lit===pts.length)win(toy(gift,50,53,14))
  }
  field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);connect(e)}
  field.onpointermove=e=>{if(e.buttons)connect(e)}
 }
 // Dig through six patches of sand. A single touch clears a whole patch.
 if(k===12){
  clue('Brush away the sand  🦴')
  const dino=puppetAt('🦕',50,51,37)
  dino.style.filter='hue-rotate('+round*79+'deg)'
  const pit=toy('',50,51,12,'sandpit')
  const tiles=Array.from({length:6},(_,j)=>{
   const tile=make(pit,'div',['🪨','🌿','🐾','🦴','🍂','🪨'][j])
   tile.style.background=['#f6bf67','#eaa055','#ffce80'][j%3]
   return tile
  })
  const brush=toy('🖌️',50,89,10,'dust')
  function dig(e){
   const [x,y]=point(e);place(brush,x,y)
   const r=pit.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
   if(u<0||u>=1||v<0||v>=1)return
   const tile=tiles[Math.floor(u*3)+3*Math.floor(v*2)]
   if(tile.dataset.gone)return
   tile.dataset.gone=1
   tile.animate([{scale:1},{scale:.1,rotate:'32deg',opacity:0}],360,{fill:'forwards'})
   burst(brush,'🌟',3);note(tiles.filter(t=>t.dataset.gone).length)
   if(tiles.every(t=>t.dataset.gone)){brush.remove();bounce(dino);win(dino,'🦴')}
  }
  field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);dig(e)}
  field.onpointermove=e=>{if(e.buttons)dig(e)}
 }
 if(k===13){
  clue('Choose a hat, outfit and friend')
  const baby=puppetAt('👶🏽',50,46,38)
  const options=[['👑','👒','🎀','🎩','🧢'],['👗','👕','🦺','👚'],['🧸','🐰','🐣','🦕','🐶']]
  const layers=[toy('',50,25,12),toy('',50,57,14),toy('',73,58,15)]
  layers[0].style.top='calc(46% - 15vmin)';layers[1].style.top='calc(46% + 11vmin)'
  const selected=[-1,-1,-1]
  options.forEach((items,i)=>{
   const change=()=>{
    const n=selected[i]=(selected[i]+1)%items.length
    layers[i].textContent=items[n];bounce(layers[i]);note(2*i+n)
    if(selected.every(num=>num>=0)){clue('Tap Baby to dance  🎵');burst(baby,'💖',3)}
   }
   dock(items[0],22+i*28,change)
  })
  tap(baby,()=>{
   ;[baby,...layers].forEach(el=>el.animate([{translate:'0 0'},{translate:'-4vmin -3vmin'},{translate:'0 0'},{translate:'4vmin -3vmin'},{translate:'0 0'}],1200))
   burst(baby,'🎵');[2,4,7,4].forEach((n,i)=>later(()=>note(n),i*260))
  })
 }
 if(k===14){
  clue('Hop to the flowers  🌸')
  make(field,'div','','pond')
  const spots=[[17,80],[49,72],[80,81],[81,43],[52,31],[19,40]]
  if(round%2)spots.reverse()
  const pads=spots.map(([x,y])=>toy('',x,y,9,'lily'))
  const frog=toy('🐸',...spots[0],13,'hopper')
  let index=0
  function light(){
   pads[index].textContent=pick(['🌸','🌼','🌺'])
   pads[index].classList.add('blooming')
  }
  function hop(){
   if(finished)return
   pads[index].classList.remove('blooming');pads[index].textContent=''
   const target=spots[index]
   place(frog,...target)
   frog.animate([{translate:'0 0'},{translate:'0 -10vmin',scale:1.2},{translate:'0 0'}],480)
   note(index+1);burst(pads[index],'💦',3)
   if(++index===spots.length)win(frog,'🦋');else light()
  }
  pads.forEach((pad,i)=>tap(pad,()=>{if(i===index)hop();else if(!finished)bounce(pads[index])}))
  tap(frog,hop);index=1;light()
 }
 if(k===15){
  clue('Stack three scoops  🍦')
  const cone=toy('',50,66,12,'cone')
  let scoops=0
  const flavors=mix(['🍓','🫐','🥭','🥝','🍫','🍇']).slice(0,4)
  const paint={'🍓':'#ff8fa9','🫐':'#89a7ff','🥭':'#ffb937','🥝':'#87d779','🍫':'#a96346','🍇':'#c08bff'}
  const tray=pickRow(flavors,()=>{})
  tray.forEach((el,j)=>drag(el,(x,y)=>place(el,x,y),(x,y,tapped)=>{
   place(el,(j+.5)*25,85)
   if(finished||(!tapped&&y>76))return
   const flavor=flavors[j],scoop=toy(flavor,50,55-12*scoops,7,'scoop')
   scoop.style.top='calc(66% - '+(12+9*scoops)+'vmin)'
   scoop.style.backgroundColor=paint[flavor]
   scoop.animate([{translate:'0 -16vmin'},{translate:'0 0'},{scale:1.1},{scale:1}],480)
   note(2+scoops*2)
   if(++scoops===3){
    const cherry=toy('🍒',50,21,9);cherry.style.top='calc(66% - 36vmin)';bounce(cherry);win(scoop,'✨')
   }
  }))
 }
 if(k===16){
  clue('Catch the glowing bugs  ✨')
  const jar=toy('',50,74,10,'jar')
  const bugs=Array.from({length:5},(_,i)=>{
   const el=toy('🪲',0,0,7,'firefly')
   const q={el,caught:false}
   function catchOne(){
    if(q.caught)return
    q.caught=true;note(2+i);burst(el,'✨',3)
    el.style.transition='top .55s ease,left .55s ease,font-size .55s';el.style.fontSize='3vmin'
    place(el,45+5*(i%3),69+Math.floor(i/3)*10)
    jar.style.background='rgba(255,241,124,'+bugs.filter(a=>a.caught).length*.13+')'
    if(bugs.every(a=>a.caught))win(jar,'🌟')
   }
   tap(el,catchOne);q.catchOne=catchOne;return q
  })
  tap(jar,()=>bugs.find(q=>!q.caught)?.catchOne())
  tick((dt,t)=>bugs.forEach(({el,caught},i)=>{
   if(!caught)place(el,13+18*i+5*Math.sin(t+i),36+14*Math.sin(t*.9+3*i))
  }))
 }
 if(k===17){
  clue('Find the twins  🐮 🐮')
  const animals=mix(['🐮','🐷','🐔','🐑','🐴','🐰']).slice(0,round?3:2)
  let first=null,busy=true,pairs=0
  const cols=animals.length
  const cards=mix([...animals,...animals]).map((s,j)=>{
   const card=toy(s,50/cols+j%cols*100/cols,34+Math.floor(j/cols)*41,15,'farmcard')
   function flip(symbol){
    card.textContent=symbol
    card.animate([{scale:'0.2 1'},{scale:'1 1'}],220)
   }
   tap(card,()=>{
    if(busy||card.dataset.paired||first===card)return
    flip(s);note(2+animals.indexOf(s)*2)
    if(!first){first=card;return}
    const prev=first;first=null
    if(prev.textContent===s){
     prev.dataset.paired=card.dataset.paired=1;burst(card)
     if(++pairs===cols)win(card)
    }else{
     busy=true;later(()=>{prev.textContent='🌻';flip('🌻');busy=false},1200)
    }
   })
   return card
  })
  later(()=>{cards.forEach(el=>el.textContent='🌻');busy=false},2200)
 }
}
