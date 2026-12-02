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
