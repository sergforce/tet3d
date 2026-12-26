const assert=require('node:assert/strict')
const noop=()=>{},grad=()=>({addColorStop:noop}),g=new Proxy({canvas:{},createLinearGradient:grad,createRadialGradient:grad},{get:(o,k)=>o[k]||noop})
const elements={}
global.document={getElementById:id=>elements[id]??={style:{},getContext:()=>g,classList:{add:noop,remove:noop},scrollIntoView:noop,click(){this.onclick()}},createElement:()=>({getContext:()=>g})}
const classes=new Set()
const mock={classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:noop},querySelector:()=>({}),querySelectorAll:()=>[]}
document.querySelector=()=>mock
document.getElementById('human').cloneNode=()=>mock
document.getElementById('boards').append=noop
global.innerWidth=global.innerHeight=100
let press
global.addEventListener=(name,fn)=>{if(name==='keydown')press=key=>fn({key,preventDefault:noop})}
global.requestAnimationFrame=noop
const source=[...require('fs').readFileSync('index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n')
const checks=`
assert.equal(state,'menu')
assert.equal($('message').innerHTML,'TET<b>3D</b>')
$('viewHistory').onclick()
assert.equal(state,'history')
assert.match($('history').innerHTML,/No completed games/)
$('viewHistory').onclick()
assert.equal(state,'menu')
$('resume').onclick()
assert.equal(state,'play')
frame(last+1250)
assert.equal($('timer').textContent,'00:01')
toggle();frame(last+3000);assert.equal(playMs,1250);toggle()
assert.equal(clockText(3661000),'1:01:01')
for(total of [0,9,10,19]){
 for(let i=0;i<6;i++){
  Math.random=()=>(i+.5)/6
  next=choose();assert.equal(next,[2,0,5,6,3,4][i]);spawn()
  const before=cells()
  assert(before.every(v=>v[2]===0))
  for(const key of ['a','s','d']){
   const expected=cells(...rotation('asd'.indexOf(key)))
   press(key)
   assert.deepEqual(cells(),expected)
   if(key==='s'||(key==='a'&&i!==0))assert(cells().some(v=>v[2]>0))
   for(let turn=0;turn<3;turn++)press(key)
   assert.deepEqual(cells(),before)
  }
  press('d');assert(cells().every(v=>v[2]===0))
 }
}
for(total of [0,10,19]){
 next=7;preview();assert(openingShapes.includes(next))
 next=7;spawn();assert(cells().every(v=>v[2]===0))
}
total=20;Math.random=()=>7.5/9
next=choose();assert.equal(next,7);spawn();assert.equal(new Set(cells().map(v=>v[2])).size,2)
Math.random=()=>.99999
for(let [t,index] of [[0,4],[10,4],[20,8],[29,8],[30,11],[49,11],[50,15]]){total=t;assert.equal(choose(),index)}
for(let i=0;i<16;i++){
 next=i;spawn();draw();assert(valid(pos))
 if(i<7)assert(shape(i).every(v=>!v[2]))
 if(i<12)assert(shape(i).length<=5)
}
reset();total=19
for(let x=0;x<6;x++)for(let y=0;y<6;y++)if(x>=2||y>=2)pile.set([x,y,17].join(),1)
pile.set('3,3,16',2);piece={blocks:shape(1),color:1};pos=[0,0,17];lock();draw()
assert.equal(total,20);assert.equal(N,10);assert.equal(H,24);assert.equal(pile.size,1);assert(pile.has('5,5,23'))
reset();assert.equal(N,6);assert.equal(H,18)
pile.set('2,2,16',1);draw();assert($('fit').textContent.includes('empty'))
const fills=[]
g.fillRect=()=>fills.push(g.fillStyle)
landingMap([[[0,0,16]],[[1,0,16]],[[2,0,17]]],[[0,0,15],[2,0,16],[3,0,16]])
assert.deepEqual(fills.slice(0,4),['#d22038','#821d32',tint(16),'#d22038'])
assert.equal($('fit').textContent,'2 empty below')
const effects=[]
playEffect=i=>effects.push(i)
reset();press('arrowleft');press('d')
assert.deepEqual(effects,[0])
press(' ')
for(let n=0;n<4;n++)frame(last+100)
assert.deepEqual(effects,[0,1])
reset();press('arrowleft');pos[2]=target();frame(last+1);elapsed=interval();frame(last+1)
assert.deepEqual(effects,[0,1,1])
const record=best
reset()
const beforeHover=cells()
$('turn1').onmouseenter()
assert.equal(hoverAxis,1)
assert.deepEqual(cells(),beforeHover)
$('turn1').onmouseleave()
assert.equal(hoverAxis,-1)
for(const count of [0,9]){
 reset()
 total=count
 effects.length=0
 pos=[0,0,17]
 for(let x=0;x<6;x++)for(let y=0;y<6;y++)if(x>=4||y)pile.set([x,y,17].join(),1)
 lock()
 assert.deepEqual(effects,count?[1,2,3]:[1,2])
}
const afterClear=best
assert($('turbo').hidden)
$('demo').onclick()
assert(!$('turbo').hidden)
$('turbo').onclick()
assert.equal(delayMs(),50)
plan=['arrowleft','arrowright']
frame(last+49);assert.equal(pos[0],1)
frame(last+1);assert.equal(pos[0],0)
frame(last+50);assert.equal(pos[0],1)
act(' ')
frame(last+49);assert(drop)
frame(last+1);assert(!drop);assert.equal(pile.size,4)
$('turbo').onclick()
assert.equal(delayMs(),250)
$('demo').onclick()
assert(computer)
const initial=cells()
press('s');press(' ')
assert.deepEqual(cells(),initial);assert(!drop)
let seed=65
Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
let time=0,previous=0
const perform=act
draw=noop
act=k=>{assert(time-previous>=250);previous=time;perform(k)}
for(;time<120000&&state==='play';){
 time+=100;frame(last+100)
}
assert(total>0)
reset(true)
for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(x||y)pile.set([x,y,1].join(),1)
for(let n=0;n<100&&state==='play';n++){time+=100;frame(last+100)}
assert.equal(state,'end')
assert(points>0);assert.equal(best,afterClear)
assert.equal(results.length,0)
global.localStorage={}
for(let n=1;n<=12;n++){
 reset()
 points=n*100;total=n;playMs=n*1000
 mode('end')
}
assert.equal(results.length,10)
assert.deepEqual(results[0],[12000,1200,1,12,-1])
assert.equal(results[9][1],300)
assert.deepEqual(JSON.parse(localStorage.vectorResults),results)
assert(!$('history').hidden)
$('menu').onclick();assert.equal(state,'menu')
$('viewHistory').onclick()
assert.equal($('history').innerHTML.match(/<tr><td>/g).length,10)
assert.deepEqual(results,JSON.parse(localStorage.vectorResults))
press('escape')
assert.equal(state,'menu')
act=perform
$('versus').onclick()
assert.equal(state,'difficulty')
$('backDifficulty').onclick()
assert.equal(state,'menu')
for(let i=0;i<5;i++){
 $('versus').onclick()
 $('skill'+i).onclick()
 assert.equal(match.index,i)
 const startBot=bot.timing()
 assert.equal(startBot.move,1000-i*225)
 assert(startBot.thinkMs>=3000-687.5*i&&startBot.thinkMs<=5000-1187.5*i)
 bot.frame(startBot.last+startBot.thinkMs-1)
 assert(!bot.timing().decided)
 bot.frame(startBot.last+startBot.thinkMs+1)
 assert(bot.timing().decided)
 press('escape')
}
$('versus').onclick()
$('skill4').onclick()
assert.deepEqual(player.inspect(),bot.inspect())
for(let i=0;i<65;i++)frame(last+100)
const ahead=bot.inspect()
assert(ahead.cursor>cursor)
assert.equal(points,0)
toggle();assert.equal(bot.inspect().state,'paused')
toggle()
while(cursor<ahead.cursor){
 assert.equal(next,match.sequence[cursor])
 spawn()
}
assert.equal(next,ahead.next)
bot.mode('end')
assert.equal(state,'end')
assert.equal($('message').textContent,'YOU WIN')
assert.deepEqual(results[0].slice(4),[4,1,ahead.points])
$('resume').onclick()
assert.deepEqual(player.inspect(),bot.inspect())
mode('end')
assert.equal(bot.inspect().state,'end')
assert.equal($('message').textContent,'COMPUTER WINS')
press('escape');assert.equal(match,null)
assert.deepEqual(results[0].slice(4),[4,0,0])
$('viewHistory').onclick()
for(const label of ['Solo','Impossible','Won','Lost','Computer score'])assert($('history').innerHTML.includes(label))
assert.deepEqual(JSON.parse(localStorage.vectorResults),results)
results.push([1000,20,0,0]);renderHistory()
assert($('history').innerHTML.includes('Unknown'))
press('escape')
const controller={index:0,mapping:'standard',connected:true,axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false}))}
Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>[null,controller]},configurable:true})
let tick=0
function input(buttons=[],axes=[0,0],delta=16){
 controller.buttons.forEach((b,i)=>b.pressed=buttons.includes(i))
 controller.axes=axes
 pollPad(tick+=delta)
}
function push(...buttons){input(buttons);input()}
input();assert(classes.has('padConnected'))
push(13);assert.equal(selected,$('versus'))
push(0);assert.equal(state,'difficulty')
push(13);push(0);assert.equal(match.index,1)
push(8);assert.equal(state,'menu')
push(12);push(0);assert.equal(state,'history')
push(1);assert.equal(state,'menu')
push(0);assert.equal(state,'play')
input([0]);assert(drop)
frame(last+100);frame(last+100);frame(last+100);frame(last+100)
input([0]);assert(!drop);input()
assert.equal(piece.color,0)
const initialX=pos[0]
input([],[-.22,0]);assert.equal(pos[0],initialX)
input([],[.9,0]);assert.equal(pos[0],initialX+1)
input([],[.9,0],120);assert.equal(pos[0],initialX+1)
input([],[.9,0],220);assert.equal(pos[0],initialX+2)
input();push(14);push(14)
assert.equal(pos[0],initialX)
for(const [axis,button] of [2,3,1].entries()){
 const shapeBefore=cells(),expectedTurn=cells(...rotation(axis))
 input([button]);input([button]);assert.deepEqual(cells(),expectedTurn);input()
 push(button,axis%2?5:4);assert.deepEqual(cells(),shapeBefore)
}
press('arrowleft');assert(!padMode);assert(classes.has('padConnected'));assert.equal(pos[0],initialX-1)
push(9);assert.equal(state,'paused')
push(0);assert.equal(state,'play')
controller.connected=false;input();assert(!classes.has('padConnected'));assert.equal(state,'paused');assert(!padMode)
press('p');assert.equal(state,'play')
press('escape');controller.connected=true
push(13);push(13);push(0);assert(computer)
push(2);assert.equal(delayMs(),50)
push(8);assert.equal(state,'menu')
console.log('Passed')
`


eval(source.replace('return {reset,mode,result,frame,layers:()=>total,score:()=>points}', 'return {reset,mode,result,frame,layers:()=>total,score:()=>points,timing:()=>({last,thinkMs,move:delayMs(),decided:!!plan}),inspect:()=>({state,next,cursor,points,blocks:piece.blocks}),runChecks(){'+checks+'}}')+'\nplayer.runChecks()')
