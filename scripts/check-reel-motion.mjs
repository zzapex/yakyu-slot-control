import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Exercise the production reel functions through repeated freeze/normal cycles.
const source=readFileSync(new URL('../js/main.js',import.meta.url),'utf8');
const functions=source.slice(source.indexOf('function setReelStrip(win, html)'),source.indexOf('// +0 →'));
for(const count of [5,6]){
 const reels=Array.from({length:count},()=>{
  const classes=new Set();
  const reel={classes,strip:{innerHTML:'',style:{}}};
  reel.strip.replaceWith=function(next){next.replaceWith=this.replaceWith;reel.strip=next;};
  const win={dataset:{},classList:{add(...names){names.forEach(x=>classes.add(x));},remove(...names){names.forEach(x=>classes.delete(x));}},querySelector:()=>reel.strip};
  return Object.assign(reel,{win,querySelector:()=>win});
 });
 const L={vals:Array(count).fill(0)};
 const context={C:{abilityMax:()=>100},document:{createElement:()=>({innerHTML:'',style:{}})},L,reelEl:i=>reels[i],randCell:()=>'<random>',cellHTML:(tier,gain)=>`<result tier="${tier}" gain="${gain}">`,paintPlate:()=>false,retrigger:(el,name)=>{el.classList.remove(name);el.classList.add(name);},at:()=>({x:0,y:0}),fx:{burst(){},ring(){}},RAINBOW:[],cab:{},Sound:{stop(){}}};
 runInNewContext(functions+'\nthis.start=startSpin;this.stop=stopReel;',context);
 for(let cycle=0;cycle<3;cycle++){
  reels.forEach((reel,i)=>{
   // Also recover from a pause left over by the previous release.
   const previous=reel.strip;previous.style.animationPlayState='paused';context.start(i);
   assert.notEqual(reel.strip,previous,'new spin must replace the old animation target');
   assert.notEqual(reel.strip.style.animationPlayState,'paused','new spin must resume');
   assert(reel.classes.has('spinning'));
   reel.strip.style.animationPlayState='paused'; // Freeze blackout.
   context.stop(i,6,15,true);
   assert.notEqual(reel.strip.style.animationPlayState,'paused','landing must resume after freeze');
   assert(!reel.classes.has('spinning'));assert(reel.classes.has('land'));
   context.start(i);assert(!reel.classes.has('land'));assert(reel.classes.has('spinning'));
   assert.equal((reel.strip.innerHTML.match(/<random>/g)||[]).length,12);
   context.stop(i,1,2,true);
   assert.notEqual(reel.strip.style.animationPlayState,'paused');
   assert.equal(reel.strip.innerHTML,'<random><result tier="1" gain="2"><random>');
  });
 }
 assert(L.vals.every(v=>v===51));
 context.C.abilityMax=()=>Number.MAX_SAFE_INTEGER;L.vals[0]=99;context.stop(0,6,30,true);
 assert.equal(L.vals[0],129,'UI landing must preserve gains beyond 100');
}
console.log('PASS: freeze landing and next spin recover across repeated cycles for pitcher/fielder');
