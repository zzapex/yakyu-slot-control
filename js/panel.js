import {control as C} from './control.js?v=1.5.0';
const host=document.createElement('div');document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{position:fixed;right:16px;top:16px;z-index:2147483647;font:15px/1.6 system-ui;color:#eaf0ff}*{box-sizing:border-box}button,input,select,textarea{font:inherit}button{cursor:pointer;border:1px solid #526584;border-radius:8px;background:#23385c;color:white;padding:8px 12px}#open{background:#144e42}section{width:min(460px,calc(100vw - 32px));max-height:88vh;overflow:auto;background:#101d32;border:1px solid #526584;border-radius:14px;padding:20px;box-shadow:0 14px 60px #0009}h2{font-size:21px;margin:0 0 12px}h3{font-size:17px}p{color:#becce5}label{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 0}input,select{width:165px;background:#081221;color:white;border:1px solid #526584;border-radius:6px;padding:6px}textarea{width:100%;height:220px;background:#081221;color:#dce9ff;border:1px solid #526584;font:14px/1.5 monospace;padding:10px}summary{cursor:pointer;padding:12px 0;color:#7fe3c3}.row{display:flex;gap:8px;flex-wrap:wrap}small{color:#becce5}#status{color:#8ff1bc;white-space:pre-wrap} [hidden]{display:none!important}
:host{--mint:#80f7cd;--line:#ffffff14;font:14px/1.6 'Segoe UI','Yu Gothic UI',sans-serif;right:24px;top:24px}section{width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 48px);padding:26px;background:linear-gradient(155deg,#182b38ed,#0b1424fa 46%,#101b2bf5);border:1px solid #92f9d52b;border-radius:22px;box-shadow:0 24px 90px #0009,inset 0 1px #ffffff0d;backdrop-filter:blur(24px);scrollbar-width:thin;scrollbar-color:#496577 transparent}h2{font-size:24px;letter-spacing:-.04em;line-height:1.3;margin:6px 0 0;font-weight:700}h3{font-size:12px;text-transform:uppercase;letter-spacing:.15em;color:var(--mint);margin:26px 0 12px;padding-top:18px;border-top:1px solid var(--line)}p{font-size:13px;line-height:1.8;color:#91a8bb}label{font-size:14px;color:#dce5ed;padding:10px 0;margin:0;border-bottom:1px solid #ffffff06}input,select{width:155px;min-height:40px;border-radius:9px;border:1px solid #ffffff14;background:#070e19a8;color:#c4ffe9;padding:8px 12px;font-variant-numeric:tabular-nums;transition:border-color .2s,box-shadow .2s}input:focus,select:focus,textarea:focus{outline:none;border-color:#80f7cd99;box-shadow:0 0 0 3px #80f7cd12}input::placeholder{color:#52697d;font-size:12px}button{font-size:13px;font-weight:600;min-height:38px;border-radius:10px;background:#ffffff07;border:1px solid #ffffff18;transition:background .2s,transform .2s;color:#d8e6ef}button:hover{background:#ffffff14;transform:translateY(-1px)}button:focus-visible{outline:2px solid var(--mint);outline-offset:3px}#save,#apply{background:var(--mint);color:#09251d;border-color:var(--mint);box-shadow:0 4px 20px #80f7cd12}#save:hover,#apply:hover{background:#b2ffe3}#save{flex:1}#normal{color:#a4b5c7}#max{width:100%;background:linear-gradient(100deg,#80f7cd0b,#6db5ff12);color:#94ebd2;border-color:#80f7cd26}.actions{margin-top:22px;gap:9px}#close{margin-left:auto;width:38px;padding:0;color:#8ba5b9;font-size:20px;background:transparent;border-color:transparent}details{margin-top:12px;border:1px solid var(--line);border-radius:12px;padding:0 14px;background:#060d161f}summary{font-size:13px;font-weight:600;color:#c5d6e4;padding:14px 0}details[open]{padding-bottom:14px}textarea{border-radius:10px;border-color:#ffffff18;resize:vertical;font-size:12px;line-height:1.7;color:#a1e8cb}small{font-size:12px;color:#6e889d}code{font-family:Consolas,monospace;color:#a4d7d2}#status{font-size:13px;color:var(--mint);border-radius:9px;margin-bottom:0}.eyebrow{font:600 10px/1.4 'Segoe UI',sans-serif;letter-spacing:.2em;color:#80f7cd;display:flex;align-items:center;gap:7px}.eyebrow:before{content:'';width:6px;height:6px;background:var(--mint);border-radius:50%;box-shadow:0 0 12px #80f7cd80}.heading{display:flex;align-items:center}.intro{margin:16px 0 8px}#open{padding:12px 18px;background:linear-gradient(130deg,#13372f,#122333);color:var(--mint);border:1px solid #80f7cd55;border-radius:50px;box-shadow:0 6px 30px #0005;font-size:14px;letter-spacing:.04em}#open:before{content:'\u25c7';margin-right:9px;color:#a7ffe0}@media(max-width:520px){:host{right:12px;top:12px}section{padding:20px;width:calc(100vw - 24px);max-height:calc(100dvh - 24px)}input,select{width:145px}h2{font-size:22px}}
</style><div id="quick"><button id="auto" type="button" data-auto-toggle="1" role="switch" aria-checked="false">オート OFF</button><button id="open">抽選設定</button></div><section hidden><div class="heading"><div><div class="eyebrow">YAKYU / CONTROL ROOM · 1.5.0</div><h2>人生を、思いどおりに。</h2></div><button id="close" aria-label="閉じる">×</button></div>
<p class="intro">野球人生スロットの抽選コントローラー。<br>空欄は通常抽選。変更した結果は改造プレイになります。</p>
<h3>AUDIO / サウンド</h3>
<label id="volumeRow">音量 <output id="volumeValue">0%</output><input id="volume" data-key="volume" data-pct type="range" min="0" max="100" step="1" value="0" aria-label="ゲーム音量"></label>
<div class="row"><button id="mute">ミュート</button><button id="restoreVolume">音量を戻す</button></div>
<h3>PLAYER / 素質と成長</h3>
<label>素質<select data-key="talent"><option value="">通常</option>${[1,2,3,4,5,6].map(n=>`<option>${n}</option>`).join('')}</select></label>
<label>成長型<select data-key="gtype"><option value="">通常</option><option value="0">早熟</option><option value="1">普通</option><option value="2">晩成</option></select></label>
<label>能力値の上限<select data-key="uncapped"><option value="">通常（100）</option><option value="1">上限を撤廃</option></select></label>
<h3>CAREER / 進路</h3>
<label>スロット継続ルート<select data-key="maxRoute"><option value="">通常の進路</option><option value="1">最長ルート（計19回）</option></select></label>
<label>プロ入り<select data-key="forcePro"><option value="">通常の判定</option><option value="shihai">支配下で確定</option><option value="ikusei">育成で確定</option></select></label>
<h3>GROWTH RUSH / 成長期</h3>
<label>RUSH突入率 %<input data-key="rushIn" data-pct type="number" min="0" max="100" placeholder="通常"></label>
<label>RUSH継続率 %<input data-key="rushKeep" data-pct type="number" min="0" max="100" placeholder="60"></label>
<label>最大継続年数<input data-key="rushMax" type="number" min="1" max="100" placeholder="4（100で実質無制限）"></label>
<h3>EVENTS / 当たりと大会</h3>
<label>フリーズ率 %<input data-key="freezeP" data-pct type="number" min="0" max="100" placeholder="0.008"></label>
<label>虹の復活演出率 %<input data-key="reviveP" data-pct type="number" min="0" max="100" placeholder="33"></label>
<label>大会の各試合の勝率 %<input data-key="winP" data-pct type="number" min="0" max="100" placeholder="通常"></label>
<label>毎年の当たり<select data-key="force"><option value="">通常</option>${['灰','白','青','緑','赤','金','虹'].map((s,i)=>`<option value="${i}">${s}（最低1能力）</option>`).join('')}<option value="bloom">全開花</option><option value="freeze">フリーズ</option><option value="revive">復活</option><option value="rush">RUSH突入指定</option></select></label>
<label>全能力の年間成長量<input data-key="gain" type="number" min="0" max="100" placeholder="通常"></label>
<label>再現用シード<input data-key="seed" type="number" min="0" max="4294967295" placeholder="通常"></label>
<div class="row actions"><button id="save">設定を適用・保存</button><button id="normal">通常に戻す</button><button id="max">成長最大プリセット</button></div>
<p><small>素質・成長型・初期能力・シードは次の人生から適用。それ以外は次の抽選から適用されます。進行中のプロ経歴は一括計算済みの場合があります。</small></p>
<details><summary>全抽選・能力別・進路・プロ設定（JSON）</summary>
<p>上の項目を含む全設定です。「JSONを適用」で保存します。</p><textarea id="json" spellcheck="false" aria-label="全抽選設定JSON"></textarea>
<div class="row"><button id="apply">JSONを適用</button><button id="export">設定を書き出す</button><button id="import">設定を読み込む</button></div><input id="file" type="file" accept=".json" hidden>
<p><code>initial</code>: 初期能力配列（通常0〜100、上限撤廃中は100超も可）<br><code>good / bad</code>: 得意・苦手能力の番号（0始まり）<br><code>coach</code>: 監督評価補正（通常 −0.06〜0.06）<br><code>years</code>: 年ごとの能力別指定。小1が0、高3が11、以降は12から連番。<br><code>fixedRandom</code>: 全抽選に使う固定乱数（0以上1未満）<br><code>draws</code>: 抽選番号ごとの乱数指定。記録から個別に編集可能。<br><code>coef</code>: 進路・スカウト・プロ成績・引退などの計算係数。</p>
<p>例：小1の各能力を+20<br><code>{"years":{"0":{"gains":[20,20,20,20,20,20]}}}</code></p>
<button id="coef">全係数のひな形をJSONに追加</button><p>coef.role.fielder / pitcher の hs・col・corp にあるドラフト基準を下げるとプロ入りしやすくなります。通常に戻すと係数も初期化されます。</p>
</details>
<details><summary>全抽選の記録・再現</summary><p>開始時の素質から大会・進路・プロ成績まで、エンジンの乱数をすべて記録します。番号と呼び出し箇所を見て、上のdrawsで個別指定できます。設定・役割・進路選択・操作順をそろえると再現できます。</p><div class="row"><button id="log">記録を書き出す</button><button id="replay">現在の記録を再現設定にする</button></div><p id="count"></p></details>
<p id="status" role="status"></p></section>`;
const $=s=>root.querySelector(s), fields=[...root.querySelectorAll('[data-key]')];
function refresh(){for(const e of fields){const v=C.config[e.dataset.key];e.value=v===undefined?(e.type==='range'?'0':''):e.hasAttribute('data-pct')?v*100:v;}$('#json').value=JSON.stringify(C.config,null,2);if($('#volumeValue'))$('#volumeValue').textContent=Math.round(C.option('volume',0)*100)+'%';updateGainLimit();}
function updateGainLimit(){root.querySelector('[data-key="gain"]').max=root.querySelector('[data-key="uncapped"]').value==='1'?String(Number.MAX_SAFE_INTEGER):'100';}
function status(s){$('#status').textContent=s;}
function validate(c){
 if(!c||Array.isArray(c)||typeof c!=='object')throw Error('JSONの最上位はオブジェクトにしてください');
 const num=(v,lo,hi,k)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<lo||v>hi)throw Error(k+': '+lo+'〜'+hi+'の数値が必要です');};
 for(const k of ['rushIn','rushKeep','freezeP','reviveP','winP','volume','lastVolume'])if(k in c)num(c[k],0,1,k);
 if(c.uncapped!==undefined&&![0,1].includes(c.uncapped))throw Error('uncappedは0または1で指定してください');
 if(c.autoplay!==undefined&&![0,1].includes(c.autoplay))throw Error('autoplayは0または1で指定してください');
 if(c.maxRoute!==undefined&&![0,1].includes(c.maxRoute))throw Error('maxRouteは0または1で指定してください');
 const abilityMax=c.uncapped===1?Number.MAX_SAFE_INTEGER:100;
 for(const [k,lo,hi] of [['talent',1,6],['gtype',0,2],['rushMax',1,100],['gain',0,abilityMax],['seed',0,4294967295],['good',0,5],['bad',0,5],['coach',-1,1]])if(k in c){num(c[k],lo,hi,k);if(k!=='coach'&&!Number.isInteger(c[k]))throw Error(k+'は整数で指定してください');}
 for(const a of [c.initial,...Object.values(c.years||{}).map(x=>x.gains)])if(a!==undefined){if(!Array.isArray(a))throw Error('能力は配列で指定');a.forEach(v=>num(v,0,abilityMax,'能力'));}
 if(c.fixedRandom!==undefined)num(c.fixedRandom,0,0.999999999999,'fixedRandom');
 for(const v of Object.values(c.draws||{}))num(v,0,0.999999999999,'draws');
 if(c.force!==undefined&&![0,1,2,3,4,5,6,'rush','bloom','freeze','revive'].includes(c.force))throw Error('forceが不正です');
 if(c.forcePro!==undefined&&!['shihai','ikusei'].includes(c.forcePro))throw Error('forceProはshihaiまたはikuseiで指定してください');
 for(const rule of Object.values(c.years||{}))if(rule.tiers!==undefined){if(!Array.isArray(rule.tiers))throw Error('tiersは配列です');rule.tiers.forEach(v=>num(v,0,6,'tiers'));}
 return c;
}
function commit(c){const before=C.config;try{validate(c);C.save(c);refresh();status('保存しました。次の抽選から反映されます。');}catch(e){C.config=before;C.applyCoef();status('設定エラー: '+e.message);}}
function download(name,obj){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);}
$('#open').onclick=()=>{$('section').hidden=false;$('#quick').hidden=true;C.panelOpen=true;refresh();$('#count').textContent='記録数: '+C.log.length;};
$('#close').onclick=()=>{$('section').hidden=true;$('#quick').hidden=false;C.panelOpen=false;};
$('#save').onclick=()=>{const c=structuredClone(C.config);for(const e of fields){const k=e.dataset.key;if(e.value==='')delete c[k];else c[k]=(k==='force'||k==='forcePro')&&!/^\d+$/.test(e.value)?e.value:Number(e.value)/(e.hasAttribute('data-pct')?100:1);}commit(c);};
$('#normal').onclick=()=>commit({});
$('#max').onclick=()=>commit({talent:6,rushIn:1,rushKeep:1,rushMax:100,force:'freeze',gain:20});
$('#apply').onclick=()=>{try{commit(JSON.parse($('#json').value));}catch(e){status(e.message);}};
$('#coef').onclick=()=>{if(!C.coef)return status('ゲームの読み込みを待ってください');try{const c=JSON.parse($('#json').value);c.coef=structuredClone(C.coef);$('#json').value=JSON.stringify(c,null,2);status('ひな形を追加しました。編集後にJSONを適用してください。');}catch(e){status(e.message);}};
$('#export').onclick=()=>download('yakyu-settings.json',C.config);
$('#import').onclick=()=>$('#file').click();
$('#file').onchange=async()=>{try{const c=JSON.parse(await $('#file').files[0].text());commit(c.config||c);}catch(e){status(e.message);}};
$('#log').onclick=()=>download('yakyu-draws.json',C.exportLog());
$('#replay').onclick=()=>{commit({...C.config,draws:Object.fromEntries(C.log.map(x=>[x.index,x.value]))});status('再現設定を保存しました。同じ役割・進路選択で次の人生を開始してください。');};
const explanations={
 volume:'BGMと効果音をまとめて0〜100%で調整します。ドラッグすると即時反映・保存されます。0%はミュートです。',
 talent:'人生開始時の素質を1〜6で固定します。高いほど強い当たりが出やすくなります。次の人生から反映。',
 gtype:'早熟・普通・晩成を固定します。成長期の入りやすい年代とプロでの成長時期に影響します。次の人生から反映。',
 uncapped:'各能力の上限100を外します。初期能力・年間成長・復活・フリーズ・プロ入り後の成長に適用。球速も165km/hを超えて表示します。100超のレーダーは通常の枠を突き抜け、保存画像にも反映します。',
 maxRoute:'高校まで12回→大学4回→独立リーグ3回の計19回を確定します。高校・大学からのプロ入りより継続を優先。プロ入り確定と併用すると19回を回し切った後に入団します。終了済みの人生には適用されません。',
 forcePro:'次の進路判定で能力に関係なくプロ入りします。最長ルートと併用中は大学・独立リーグで計19回を回し切ってから入団します。入団後の活躍は元の能力で判定。終了済みの人生には反映されません。',
 rushIn:'通常状態から成長期RUSHへ入る確率です。100%でもRUSH終了直後の同じ年には再突入しません。',
 rushKeep:'RUSH中に翌年も継続する確率です。100%でも最大継続年数に達すると終了します。',
 rushMax:'RUSH1回の最長年数です。通常は4年。100ならプレイ期間中は実質的に上限なしになります。',
 freezeP:'全能力が虹になる特別なフリーズ抽選の発生率です。通常は1年あたり0.008%。当たり指定のフリーズはこの率より優先されます。',
 reviveP:'虹の当たりを一度+0に見せてから復活させる演出の確率です。虹自体の出やすさや成長量は変わりません。',
 winP:'大会の各試合の勝率を固定します。100%なら全勝、0%なら初戦敗退。ベンチ入りは別の判定です。',
 force:'毎年の当たり演出を指定します。色指定は最低1能力がその色になり、他の能力は元の抽選に制限がかかります。全能力指定はフリーズを選択。',
 gain:'毎年の全能力の成長量を固定します。通常は能力上限100まで。上限撤廃中は100を超えて成長します。年別JSONのgains指定がある能力はそちらを優先します。',
 seed:'同じ乱数列を作る番号です。同じ役割・設定・進路選択・操作順で人生を再現できます。次の人生から反映。'
};
const tips={open:'抽選設定パネルを開きます。ゲーム進行中も設定できます。',close:'設定パネルを閉じます。適用済み設定は維持されます。',save:'入力した設定を保存し、次の抽選から適用します。素質・成長型・シードは新しい人生から反映します。',normal:'すべての抽選設定と計算係数を通常に戻します。音量も0%になります。',max:'素質6・RUSH突入と継続100%・上限100年・毎年フリーズ・全能力+20に設定します。次の人生で使ってください。',apply:'JSONの設定を保存して適用します。上の入力欄も更新されます。',export:'現在適用中の設定をJSONファイルに保存します。',import:'以前保存した設定JSON、または抽選記録JSONのconfigを読み込みます。',coef:'進路・大会・プロ成績などの計算係数をJSON編集欄に追加します。編集後にJSONを適用してください。',log:'全抽選の番号・乱数値・コード上の呼び出し元をJSONで書き出します。',replay:'現在の人生で記録した乱数を個別指定として保存します。同じ役割・進路選択で次の人生を開始してください。',mute:'音量を即座に0%にします。直前の音量は記憶します。',restoreVolume:'直前の0%以外の音量に戻します。記憶がない場合は35%です。'};
const hintStyle=document.createElement('style');hintStyle.textContent=`
label{position:relative}label[data-help]:hover:after,label[data-help]:focus-within:after{content:attr(data-help);position:absolute;left:0;bottom:calc(100% + 4px);width:100%;padding:12px 14px;box-sizing:border-box;border:1px solid #80f7cd55;border-radius:10px;background:#152e36;color:#e1fff2;font:13px/1.7 system-ui;z-index:5;box-shadow:0 8px 28px #0007;pointer-events:none}label[data-help]:before{content:'?';display:inline-grid;place-items:center;flex-shrink:0;order:3;width:17px;height:17px;border:1px solid #80f7cd45;border-radius:50%;color:#80f7cd;font:11px system-ui}#volumeRow{flex-wrap:wrap}#volume{width:100%;height:22px;min-height:22px;accent-color:#80f7cd;padding:0;background:none;order:4}#volumeValue{margin-left:auto;color:#80f7cd;font-variant-numeric:tabular-nums}
`;root.append(hintStyle);
for(const e of fields){const label=e.closest('label');if(label){label.dataset.help=explanations[e.dataset.key]||'';e.title=explanations[e.dataset.key]||'';}}
const mobileStyle=document.createElement('style');mobileStyle.textContent=`
label[data-help]:before{display:none}.help-toggle{order:3;flex:0 0 28px;width:28px;min-height:28px;padding:0;border-radius:50%;color:#80f7cd;font-size:13px}.help-note{display:none;flex-basis:100%;order:5;font:13px/1.8 system-ui;color:#ceeee4;background:#80f7cd0b;border:1px solid #80f7cd26;border-radius:10px;padding:10px 12px;margin-top:8px}.help-note.is-open{display:block}label:has(.help-note.is-open){flex-wrap:wrap}
@media(max-width:600px){:host{top:auto;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom))}#open{min-height:48px}section{position:fixed;inset:max(12px,env(safe-area-inset-top)) 0 0;width:100vw;max-height:none;height:calc(100dvh - max(12px,env(safe-area-inset-top)));border-radius:22px 22px 0 0;padding:20px 18px calc(24px + env(safe-area-inset-bottom));overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch}.heading{position:sticky;top:-20px;background:#101e2c;z-index:8;margin:-20px -18px 0;padding:20px 18px 16px;border-bottom:1px solid #ffffff10}input,select,textarea{font-size:16px}input,select{width:145px;min-height:44px}button{min-height:44px}#close{width:44px}.help-toggle{flex-basis:32px;width:32px;min-height:32px}label{gap:8px;font-size:14px}label[data-help]:hover:after,label[data-help]:focus-within:after{display:none}.actions{position:sticky;bottom:calc(-24px - env(safe-area-inset-bottom));background:#101d2bf5;padding:12px 0 16px;z-index:7}h2{font-size:21px}}
`;root.append(mobileStyle);
for(const [i,e] of fields.entries()){
 const label=e.closest('label');if(!label||!explanations[e.dataset.key])continue;
 const button=document.createElement('button');button.type='button';button.className='help-toggle';button.textContent='?';button.setAttribute('aria-label',e.dataset.key+'の説明');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','help-'+i);
 const note=document.createElement('span');note.className='help-note';note.id='help-'+i;note.textContent=explanations[e.dataset.key];
 button.onclick=event=>{event.preventDefault();event.stopPropagation();const open=note.classList.toggle('is-open');button.setAttribute('aria-expanded',String(open));};
 label.append(button,note);
}
for(const [id,tip] of Object.entries(tips))if($('#'+id))$('#'+id).title=tip;
$('#json').title='全設定のJSON編集欄です。抽選番号指定・年別成長・全計算係数を編集できます。適用するまで反映されません。';
for(const e of root.querySelectorAll('summary'))e.title=e.textContent.includes('記録')?'抽選ログの書き出しと同じ乱数列の再現に使います。':'能力別の成長や進路・プロ経歴などの詳細設定です。';
C.onVolume=()=>{$('#volume').value=C.option('volume',0)*100;$('#volumeValue').textContent=Math.round(C.option('volume',0)*100)+'%';};
$('#volume').oninput=()=>C.setVolume(Number($('#volume').value)/100);
$('#mute').onclick=()=>C.setVolume(0);
$('#restoreVolume').onclick=()=>C.setVolume(C.option('lastVolume',0.35));
root.querySelector('[data-key="uncapped"]').onchange=updateGainLimit;
refresh();C.onVolume();

const autoStyle=document.createElement('style');autoStyle.textContent=`#quick{display:flex;flex-direction:column;align-items:flex-end;gap:8px}#auto{min-height:44px;padding:10px 16px;border-radius:30px;color:#b4cbd9}#auto[aria-checked="true"]{color:#09251d;background:#80f7cd;border-color:#80f7cd;box-shadow:0 0 20px #80f7cd24}`;root.append(autoStyle);
C.onAutoplay=()=>{const enabled=C.option('autoplay',0)===1;for(const id of ['auto']){const button=$('#'+id);button.setAttribute('aria-checked',String(enabled));button.textContent='オート '+(enabled?'ON':'OFF');}};
for(const id of ['auto']){const button=$('#'+id);button.title='自動進行のオン／オフ。トグル以外をタッチ・クリックするとOFF。大会・進路も自動で進み、未選択の分かれ道は強豪側へ。結果カードで停止します。';button.onclick=()=>C.setAutoplay(C.option('autoplay',0)!==1);}
C.onAutoplay();
