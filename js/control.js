const KEY = 'yakyu-control-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch {}
saved.autoplay = 0; // Reloading the page must not start a new life unattended.
const valid = x => typeof x === 'number' && Number.isFinite(x);
export const control = {
  config: saved, log: [], index: 0, life: null, coef: null, base: null,
  save(c) { this.config = c; this.applyCoef(); localStorage.setItem(KEY, JSON.stringify(c)); this.volumeChanged?.(this.option('volume',0)); this.onVolume?.(); this.onAutoplay?.(); this.autoChanged?.(); },
  setAutoplay(enabled) { this.config.autoplay=enabled?1:0;localStorage.setItem(KEY,JSON.stringify(this.config));this.onAutoplay?.();this.autoChanged?.(); },
  setVolume(v) { v=Math.max(0,Math.min(1,Number(v)||0)); this.config.volume=v; if(v>0)this.config.lastVolume=v; localStorage.setItem(KEY,JSON.stringify(this.config)); this.volumeChanged?.(v); this.onVolume?.(); },
  begin() { this.log = []; this.index = 0; },
  option(k, fallback) { const v = this.config[k]; return v === undefined || v === null || v === '' ? fallback : v; },
  abilityMax() { return this.option('uncapped',0) === 1 ? Number.MAX_SAFE_INTEGER : 100; },
  draw(r) {
    const i = this.index++, original = r();
    const raw = this.config.draws?.[i] ?? this.config.fixedRandom;
    const value = valid(raw) ? Math.max(0, Math.min(0.999999999999, raw)) : original;
    const trace = new Error().stack?.split('\n').slice(2, 6).join('\n') || '';
    this.log.push({index:i, value, original, context:trace});
    return value;
  },
  init(L) {
    const c = this.config;
    if (valid(c.talent)) L.talent = Math.max(0, Math.min(5,c.talent-1));
    if (valid(c.gtype)) L.gtype = c.gtype;
    if (valid(c.good)) L.good = Math.min(L.n-1, Math.max(0,c.good));
    if (valid(c.bad)) L.bad = Math.min(L.n-1, Math.max(0,c.bad));
    if (valid(c.coach)) L.coach = c.coach;
    if (Array.isArray(c.initial)) L.vals = L.vals.map((v,i)=>valid(c.initial[i])?Math.max(0,Math.min(this.abilityMax(),c.initial[i])):v);
  },
  roll(L, tiers, gains) {
    const rule = this.config.years?.[L.year] || {};
    for(let i=0;i<L.n;i++) {
      if(valid(rule.tiers?.[i])) tiers[i]=Math.max(0,Math.min(6,Math.round(rule.tiers[i])));
      const v = rule.gains?.[i] ?? this.config.gain;
      if(valid(v)) gains[i]=Math.max(0,Math.min(this.abilityMax()-L.vals[i],Math.round(v)));
    }
  },
  coefficients(coef) { this.coef=coef; this.base=structuredClone(coef); this.applyCoef(); },
  applyCoef() {
    if(!this.coef) return;
    const merge=(a,b)=>{for(const [k,v] of Object.entries(b)){if(!(k in a)||['__proto__','constructor','prototype'].includes(k)) throw Error('不明な係数: '+k); if(v && typeof v==='object'&&!Array.isArray(v)) merge(a[k],v); else a[k]=structuredClone(v);}};
    const next=structuredClone(this.base); merge(next,this.config.coef||{});
    for(const k of Object.keys(this.coef)) delete this.coef[k];
    Object.assign(this.coef,next);
  },
  exportLog() { return {config:this.config, draws:Object.fromEntries(this.log.map(x=>[x.index,x.value])), log:this.log}; }
};
// ゲームの全乱数入口。シード指定時も演出用の Math.random には干渉しない。
const originalDraw=control.draw;
control.begin=function(){this.log=[];this.index=0;this.seedState=valid(this.config.seed)?this.config.seed>>>0:null;};
control.draw=function(r){
  const seeded=()=>{let a=this.seedState=(this.seedState+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),a|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
  return originalDraw.call(this,this.seedState===null?r:seeded);
};
globalThis.yakyuControl=control;
