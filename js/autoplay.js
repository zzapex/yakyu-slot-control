// One action per tick. The game owns animation/busy state; never click a busy reel.
export function nextAutoAction(state) {
  if (state.paused) return null;
  if (state.screen === 'scrResult') return 'finish';
  if (state.screen === 'scrFork') return state.forkReady ? (state.selected ? (state.ready ? 'confirmFork' : null) : 'chooseFork') : null;
  if (!state.ready) return null;
  return {scrTitle:'start',scrSlot:'spin',scrCup:'cupNext',scrPath:'pathNext',scrPro:'proNext'}[state.screen] || null;
}

export function shouldStopAutoplay(event, enabled) {
  return enabled && event.isTrusted === true && !event.composedPath().some(node=>node?.dataset?.autoToggle === '1');
}

export function createAutoplay({readState,perform,onError=()=>{},schedule=setTimeout,cancel=clearTimeout,interval=600}) {
  let running=false,timer=null,generation=0;
  function queue(epoch) {
    if (!running || epoch!==generation) return;
    timer=schedule(async()=>{
      timer=null;
      if (!running || epoch!==generation) return;
      try { const action=nextAutoAction(readState()); if(action) await perform(action); }
      catch(error) { stop(); onError(error); return; }
      queue(epoch);
    },interval);
  }
  function start(){if(running)return;running=true;queue(++generation);}
  function stop(){running=false;generation++;if(timer!==null)cancel(timer);timer=null;}
  return {start,stop};
}
