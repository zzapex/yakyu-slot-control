import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import './check-reel-motion.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
function checkSyntax(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){const name=path.join(dir,entry.name);if(entry.isDirectory())checkSyntax(name);else if(name.endsWith('.js')){const check=spawnSync(process.execPath,['--check',name],{encoding:'utf8'});assert.equal(check.status,0,check.stderr);}}}
checkSyntax(path.join(root,'js'));
const manifest=JSON.parse(readFileSync(path.join(root,'manifest.json'),'utf8'));
assert.deepEqual(manifest.host_permissions,['https://yakyu-slot.pages.dev/*']);
const rules=JSON.parse(readFileSync(path.join(root,'rules.json'),'utf8'));
const matches=new RegExp(rules[0].condition.regexFilter);
assert(matches.test('https://yakyu-slot.pages.dev/js/main.js'));
assert(matches.test('https://yakyu-slot.pages.dev/js/main.js?v=1'));
assert(!matches.test('https://example.com/js/main.js'));
assert(!matches.test('https://yakyu-slotXpagesXdev/js/mainXjs'));
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
let latestGain=null;const gains=[];let mutedClass=null;
class AC {constructor(){this.currentTime=0;this.state='running';this.destination={};}createGain(){const g={gain:{value:0,setTargetAtTime(v){latestGain=v;}},connect(){}};gains.push(g);return g;}createDynamicsCompressor(){return {threshold:{},ratio:{},attack:{},release:{},connect(){}};}}
globalThis.window={AudioContext:AC};globalThis.document={addEventListener(){},getElementById:()=>({classList:{toggle:(k,v)=>mutedClass=v}})};globalThis.location={hostname:'yakyu-slot.pages.dev',search:''};globalThis.fetch=async()=>({json:async()=>({})});
const {control:C}=await import('../js/control.js');
const {Sound}=await import('../js/audio.js');
assert.equal(Sound.muted,true);assert.equal(gains[0].gain.value,0);
C.setVolume(.25);assert.equal(Sound.muted,false);assert.equal(latestGain,.225);assert.equal(mutedClass,false);
Sound.toggle();assert.equal(Sound.muted,true);assert.equal(latestGain,0);
Sound.toggle();assert.equal(Sound.muted,false);assert.equal(latestGain,.225);
C.save({volume:.5});assert.equal(latestGain,.45);C.setVolume(0);assert.equal(latestGain,0);
C.setVolume(2);assert.equal(C.config.volume,1);C.setVolume(-1);assert.equal(C.config.volume,0);
const E=await import('../js/engine.js');C.save({talent:6,rushIn:1,rushKeep:1,rushMax:100});const L=E.newLife({rng:1});assert.equal(L.talent,5);for(let i=0;i<12;i++){const o=E.rollYear(L);E.applyGains(L,o);E.endYear(L,o);assert.equal(L.rush,i+1);}
console.log('PASS: real audio master gain 0/25/50/100%, mute/restore, saved volume, extension engine RUSH 12 years');
for(const role of ['fielder','pitcher']){
 for(const mode of ['shihai','ikusei']){
  C.save({forcePro:mode});
  for(const stage of ['school','college','corp']){
   const life=E.newLife({role,rng:42});life.vals.fill(0);life.stage=stage;life.kind='stand';
   if(stage==='school')life.year=12;
   if(stage==='college')life.stageYear=4;
   if(stage==='corp'){life.stageYear=3;life.corpYears=3;life.corpKind='独立リーグ';life.corpFrom='大学';}
   const values=life.vals.slice(),step=E.nextStep(life);
   assert.equal(step.type,'draft');assert.equal(life.stage,'pro');assert.equal(life.draft.ikusei,mode==='ikusei');assert.deepEqual(life.vals,values);
   assert.equal(life.draft.age,stage==='school'?19:stage==='college'?23:26);
   assert(E.proCareer(life).years>0);
  }
  C.save({forcePro:mode,initial:Array(6).fill(0),gain:0,freezeP:0,rushIn:0});
  const result=E.simulate(role,100);assert(result.L.pro);assert.equal(result.L.draft.ikusei,mode==='ikusei');assert.equal(result.L.draft.from,'高校');
 }
 C.save({});const normal=E.newLife({role,rng:42});normal.vals.fill(0);normal.year=12;assert.notEqual(E.nextStep(normal).type,'draft');
}
C.save({});
console.log('PASS: zero-stat guaranteed draft, shihai/ikusei, all career stages, full life and normal-mode reset');
