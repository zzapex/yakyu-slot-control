import assert from 'node:assert/strict';
import {createAutoplay,nextAutoAction,shouldStopAutoplay} from '../js/autoplay.js';

for(const [screen,action] of Object.entries({scrTitle:'start',scrSlot:'spin',scrCup:'cupNext',scrPath:'pathNext',scrPro:'proNext'})){
 assert.equal(nextAutoAction({screen,ready:true}),action);
 assert.equal(nextAutoAction({screen,ready:false}),null);
 assert.equal(nextAutoAction({screen,ready:true,paused:true}),null);
}
assert.equal(nextAutoAction({screen:'scrFork',forkReady:true,selected:false}),'chooseFork');
assert.equal(nextAutoAction({screen:'scrFork',forkReady:true,selected:true,ready:true}),'confirmFork');
assert.equal(nextAutoAction({screen:'scrFork',forkReady:false}),null);
assert.equal(nextAutoAction({screen:'scrResult'}),'finish');
const input=(trusted,path)=>({isTrusted:trusted,composedPath:()=>path});
assert(shouldStopAutoplay(input(true,[{dataset:{}}]),true));
assert(!shouldStopAutoplay(input(false,[{dataset:{}}]),true),'auto clicks must not cancel auto');
assert(!shouldStopAutoplay(input(true,[{}, {dataset:{autoToggle:'1'}}]),true),'toggle must be exempt');
assert(!shouldStopAutoplay(input(true,[{}]),false));

function clock(){let id=0;const timers=new Map();return {timers,schedule:fn=>{timers.set(++id,fn);return id;},cancel:key=>timers.delete(key),async tick(){assert.equal(timers.size,1);const [key,fn]=timers.entries().next().value;timers.delete(key);await fn();}};}
const time=clock(),actions=[];let state={screen:'scrSlot',ready:true};
const controller=createAutoplay({...time,readState:()=>state,perform:action=>{actions.push(action);state.ready=false;}});
controller.start();controller.start();assert.equal(time.timers.size,1);
await time.tick();assert.deepEqual(actions,['spin']);await time.tick();assert.deepEqual(actions,['spin'],'busy spin must not be clicked again');
state={screen:'scrSlot',ready:true,paused:true};await time.tick();assert.equal(actions.length,1);
const obsolete=time.timers.values().next().value;controller.stop();assert.equal(time.timers.size,0);state.paused=false;await obsolete();assert.equal(actions.length,1);

// Follow one whole 19-spin life through all required clicks, then stop at results.
const lifeClock=clock(),lifeActions=[];let spins=0,screen='scrTitle',selected=false;let life;
life=createAutoplay({...lifeClock,readState:()=>({screen,ready:true,forkReady:screen==='scrFork',selected}),perform(action){
 lifeActions.push(action);
 if(action==='start')screen='scrSlot';
 if(action==='spin'){spins++;screen=[6,9,12].includes(spins)?'scrCup':[16,19].includes(spins)?'scrPath':'scrSlot';}
 if(action==='cupNext'){screen=spins===12?'scrPath':'scrFork';selected=false;}
 if(action==='chooseFork')selected=true;
 if(action==='confirmFork')screen='scrSlot';
 if(action==='pathNext')screen=spins===19?'scrPro':'scrSlot';
 if(action==='proNext')screen='scrResult';
 if(action==='finish')life.stop();
}});
life.start();for(let i=0;i<50&&lifeClock.timers.size;i++)await lifeClock.tick();
assert.equal(spins,19);assert.equal(lifeActions.filter(x=>x==='start').length,1);assert.equal(lifeActions.at(-1),'finish');assert.equal(lifeClock.timers.size,0);
assert.equal(lifeActions.filter(x=>x==='confirmFork').length,2);
const errorClock=clock();let errors=0;const broken=createAutoplay({...errorClock,readState:()=>{throw Error('test');},perform(){},onError:()=>errors++});broken.start();await errorClock.tick();assert.equal(errors,1);assert.equal(errorClock.timers.size,0);
console.log('PASS: autoplay navigation, 19-spin life, no duplicate busy clicks, touch stop, toggle exemption, result stop');
