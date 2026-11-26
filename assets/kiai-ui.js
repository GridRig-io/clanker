/*! Kiai UI v1.0 — anime-impact controls. One file, no dependencies. */
(function(){if(document.getElementById('kiai-ui-css'))return;var s=document.createElement('style');s.id='kiai-ui-css';s.textContent="/* Kiai UI v1.0 \u2014 anime-impact controls */\n:root,.ki-root{\n  --ki-ink:#16121f;--ki-paper:#fff;--ki-accent:#ff3d2e;--ki-accent-ink:#fff;--ki-pop:#ffd21f;--ki-soft:#f3eee6;\n  --ki-star:var(--ki-pop);--ki-heart:#ff3b6b;--ki-danger:#e8174f;\n  --ki-font:\"Zen Kaku Gothic New\",system-ui,-apple-system,\"Segoe UI\",sans-serif;\n  --ki-font-fx:\"Dela Gothic One\",\"Arial Black\",Impact,sans-serif;\n  --ki-spring:cubic-bezier(.34,1.56,.64,1);\n  --ki-spring-hard:cubic-bezier(.2,1.9,.4,1);\n}\n/* ---------- themes: colours only ---------- */\n[data-ki-theme=shonen]{--ki-ink:#16121f;--ki-paper:#fff;--ki-accent:#ff3d2e;--ki-accent-ink:#fff;--ki-pop:#ffd21f;--ki-soft:#f3eee6;--ki-star:#ffd21f;--ki-heart:#ff3b6b}\n[data-ki-theme=sakura]{--ki-ink:#3b1631;--ki-paper:#fff8fb;--ki-accent:#ff5c9d;--ki-accent-ink:#fff;--ki-pop:#ffc7de;--ki-soft:#fbe4ee;--ki-star:#ff8fbe;--ki-heart:#ff3d8b}\n[data-ki-theme=neon]{--ki-ink:#e8f6ff;--ki-paper:#0f1124;--ki-accent:#19e3ff;--ki-accent-ink:#06121c;--ki-pop:#ff3fd2;--ki-soft:#1f2445;--ki-star:#ffe14d;--ki-heart:#ff3fd2;--ki-danger:#ff3b6b}\n[data-ki-theme=matcha]{--ki-ink:#1d2a17;--ki-paper:#fbfaf2;--ki-accent:#5f9e3a;--ki-accent-ink:#fff;--ki-pop:#f2cf4a;--ki-soft:#e9eddb;--ki-star:#f2cf4a;--ki-heart:#e0566b}\n[data-ki-theme=ember]{--ki-ink:#2a0f07;--ki-paper:#fff7ef;--ki-accent:#ff6b12;--ki-accent-ink:#fff;--ki-pop:#ffcf33;--ki-soft:#f8e4d3;--ki-star:#ffcf33;--ki-heart:#ff3b30}\n[data-ki-theme=indigo]{--ki-ink:#0f1940;--ki-paper:#f6f8ff;--ki-accent:#3b5bff;--ki-accent-ink:#fff;--ki-pop:#7ee8ff;--ki-soft:#e1e7fb;--ki-star:#ffc93c;--ki-heart:#ff4f7b}\n[data-ki-theme=mono]{--ki-ink:#000;--ki-paper:#fff;--ki-accent:#111;--ki-accent-ink:#fff;--ki-pop:#fff;--ki-soft:#e9e9e9;--ki-star:#111;--ki-heart:#111;--ki-danger:#111}\n[data-ki-theme=royal]{--ki-ink:#f5e7c6;--ki-paper:#17120e;--ki-accent:#e9b949;--ki-accent-ink:#1a1209;--ki-pop:#ff5964;--ki-soft:#2c241b;--ki-star:#e9b949;--ki-heart:#ff5964;--ki-danger:#ff5964}\n/* ---------- styles (versions): shape, outline, shadow ---------- */\n:root,.ki-root,[data-ki-theme],[data-ki-style=ink],[data-ki-style=ink] [data-ki-theme]{\n  --ki-bw:2.5px;--ki-r:12px;--ki-rr:8px;--ki-bc:var(--ki-ink);\n  --ki-sh:4px 4px 0 var(--ki-ink);--ki-sh-press:1px 1px 0 var(--ki-ink);\n  --ki-btn-bg:var(--ki-accent);--ki-btn-fg:var(--ki-accent-ink);--ki-field:var(--ki-paper);\n}\n[data-ki-style=cel],[data-ki-style=cel] [data-ki-theme]{\n  --ki-bw:2px;--ki-r:999px;--ki-rr:8px;--ki-bc:var(--ki-ink);\n  --ki-sh:0 5px 0 var(--ki-ink);--ki-sh-press:0 1px 0 var(--ki-ink);\n  --ki-btn-bg:linear-gradient(180deg,color-mix(in srgb,var(--ki-accent) 60%,#fff) 0 46%,var(--ki-accent) 46%);\n  --ki-btn-fg:var(--ki-accent-ink);--ki-field:var(--ki-paper);\n}\n[data-ki-style=neon],[data-ki-style=neon] [data-ki-theme]{\n  --ki-bw:1.5px;--ki-r:8px;--ki-rr:5px;--ki-bc:var(--ki-accent);\n  --ki-sh:0 0 0 1px color-mix(in srgb,var(--ki-accent) 35%,transparent),0 0 18px color-mix(in srgb,var(--ki-accent) 55%,transparent);\n  --ki-sh-press:0 0 6px color-mix(in srgb,var(--ki-accent) 40%,transparent);\n  --ki-btn-bg:color-mix(in srgb,var(--ki-accent) 16%,transparent);--ki-btn-fg:var(--ki-accent);--ki-field:color-mix(in srgb,var(--ki-accent) 6%,var(--ki-paper));\n}\n[data-ki-style=soft],[data-ki-style=soft] [data-ki-theme]{\n  --ki-bw:0px;--ki-r:16px;--ki-rr:9px;--ki-bc:transparent;\n  --ki-sh:0 10px 22px -8px color-mix(in srgb,var(--ki-accent) 70%,transparent),0 2px 4px color-mix(in srgb,var(--ki-ink) 12%,transparent);\n  --ki-sh-press:0 3px 8px -4px color-mix(in srgb,var(--ki-accent) 70%,transparent);\n  --ki-btn-bg:var(--ki-accent);--ki-btn-fg:var(--ki-accent-ink);--ki-field:var(--ki-soft);\n}\n/* ---------- effects layer ---------- */\n[class^=\"ki-\"],[class*=\" ki-\"],[class^=\"ki-\"]::before,[class^=\"ki-\"]::after{box-sizing:border-box}\n.ki-fx-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483600}\n.ki-row{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center}\n.ki-stack{display:flex;flex-direction:column;gap:2px}\n@keyframes ki-squash{0%{scale:1}18%{scale:1.18 .78}40%{scale:.9 1.12}62%{scale:1.05 .96}100%{scale:1}}\n@keyframes ki-pop{0%{scale:1}35%{scale:1.45;rotate:-12deg}100%{scale:1;rotate:0deg}}\n@keyframes ki-smear{0%{scale:1.9 .7}55%{scale:.9 1.12}100%{scale:1}}\n@keyframes ki-smear-x{0%{scale:1.25 .8}60%{scale:.96 1.05}100%{scale:1}}\n.ki-squash{animation:ki-squash .5s var(--ki-spring)}\n.ki-pop{animation:ki-pop .45s var(--ki-spring-hard)}\n/* ---------- button ---------- */\n.ki-btn{position:relative;font:400 15px/1 var(--ki-font-fx);letter-spacing:.02em;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 22px;border:var(--ki-bw) solid var(--ki-bc);border-radius:var(--ki-r);background:var(--ki-btn-bg);color:var(--ki-btn-fg);box-shadow:var(--ki-sh);cursor:pointer;text-decoration:none;transition:transform .2s var(--ki-spring),box-shadow .15s;-webkit-tap-highlight-color:transparent;user-select:none}\n.ki-btn:hover{transform:translate(-1px,-2px) rotate(-1.5deg)}\n.ki-btn:active{transform:translate(2px,3px);box-shadow:var(--ki-sh-press)}\n.ki-btn:focus-visible{outline:3px solid var(--ki-pop);outline-offset:3px}\n.ki-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}\n.ki-btn svg{width:18px;height:18px;fill:currentColor;flex:none}\n.ki-btn--secondary{--ki-btn-bg:var(--ki-field);--ki-btn-fg:var(--ki-ink)}\n.ki-btn--pop{--ki-btn-bg:var(--ki-pop);--ki-btn-fg:var(--ki-ink)}\n.ki-btn--danger{--ki-btn-bg:var(--ki-danger);--ki-btn-fg:#fff}\n[data-ki-style=neon] .ki-btn--pop{--ki-btn-bg:color-mix(in srgb,var(--ki-pop) 16%,transparent);--ki-btn-fg:var(--ki-pop);--ki-bc:var(--ki-pop)}\n[data-ki-style=neon] .ki-btn--danger{--ki-btn-bg:color-mix(in srgb,var(--ki-danger) 16%,transparent);--ki-btn-fg:var(--ki-danger);--ki-bc:var(--ki-danger)}\n[data-ki-style=neon] .ki-btn--secondary{--ki-bc:color-mix(in srgb,var(--ki-ink) 60%,transparent)}\n.ki-btn--ghost{--ki-btn-bg:transparent;--ki-btn-fg:var(--ki-ink);border:2px dashed currentColor;box-shadow:none}\n.ki-btn--sm{min-height:36px;padding:0 14px;font-size:13px}\n.ki-btn--lg{min-height:56px;padding:0 30px;font-size:19px}\n/* ---------- shared for toggle / check / radio ---------- */\n.ki-toggle,.ki-check,.ki-radio{position:relative;display:inline-flex;align-items:center;gap:12px;min-height:44px;cursor:pointer;font:500 16px var(--ki-font);color:var(--ki-ink);-webkit-tap-highlight-color:transparent;user-select:none}\n.ki-toggle input,.ki-check input,.ki-radio input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}\n/* toggle */\n.ki-toggle__track{position:relative;flex:none;width:64px;height:36px;border:var(--ki-bw) solid var(--ki-bc);border-radius:999px;background:var(--ki-soft);box-shadow:var(--ki-sh);transition:background .25s}\n.ki-toggle__thumb{position:absolute;top:50%;left:4px;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:var(--ki-paper);border:var(--ki-bw) solid var(--ki-bc);box-shadow:0 2px 0 color-mix(in srgb,var(--ki-ink) 25%,transparent);transition:transform .45s var(--ki-spring-hard)}\n.ki-toggle input:checked+.ki-toggle__track{background:var(--ki-accent)}\n.ki-toggle input:checked+.ki-toggle__track .ki-toggle__thumb{transform:translateX(calc(30px - 2 * var(--ki-bw)))}\n.ki-toggle input:focus-visible+.ki-toggle__track,.ki-check input:focus-visible+.ki-check__box,.ki-radio input:focus-visible+.ki-radio__dot{outline:3px solid var(--ki-pop);outline-offset:3px}\n.ki-toggle__thumb.ki-smear{animation:ki-smear .42s var(--ki-spring)}\n/* checkbox */\n.ki-check__box{flex:none;width:30px;height:30px;border:var(--ki-bw) solid var(--ki-bc);border-radius:var(--ki-rr);background:var(--ki-field);box-shadow:var(--ki-sh);display:grid;place-items:center;transition:background .2s,transform .4s var(--ki-spring-hard)}\n.ki-check__box svg{width:22px;height:22px;fill:none;stroke:var(--ki-accent-ink);stroke-width:3.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .28s .06s ease-out}\n.ki-check input:checked+.ki-check__box{background:var(--ki-accent);transform:rotate(-7deg) scale(1.06)}\n.ki-check input:checked+.ki-check__box svg{stroke-dashoffset:0}\n/* radio */\n.ki-radio__dot{flex:none;width:30px;height:30px;border-radius:50%;border:var(--ki-bw) solid var(--ki-bc);background:var(--ki-field);box-shadow:var(--ki-sh);display:grid;place-items:center}\n.ki-radio__dot::after{content:\"\";width:14px;height:14px;border-radius:50%;background:var(--ki-accent);transform:scale(0);transition:transform .45s var(--ki-spring-hard)}\n.ki-radio input:checked+.ki-radio__dot::after{transform:scale(1)}\n/* ---------- slider ---------- */\n.ki-slider{--v:50%;width:100%;max-width:300px}\n.ki-slider input{-webkit-appearance:none;appearance:none;display:block;width:100%;height:44px;margin:0;background:transparent;cursor:pointer}\n.ki-slider input::-webkit-slider-runnable-track{box-sizing:border-box;height:16px;border-radius:999px;border:var(--ki-bw) solid var(--ki-bc);background:linear-gradient(90deg,var(--ki-accent) var(--v),var(--ki-soft) var(--v));box-shadow:var(--ki-sh)}\n.ki-slider input::-moz-range-track{box-sizing:border-box;height:16px;border-radius:999px;border:var(--ki-bw) solid var(--ki-bc);background:linear-gradient(90deg,var(--ki-accent) var(--v),var(--ki-soft) var(--v));box-shadow:var(--ki-sh)}\n.ki-slider input::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:28px;height:28px;margin-top:calc(-6px - var(--ki-bw));border-radius:50%;background:var(--ki-paper);border:max(var(--ki-bw),2px) solid var(--ki-ink);box-shadow:0 3px 0 var(--ki-ink);transition:scale .3s var(--ki-spring-hard)}\n.ki-slider input::-moz-range-thumb{box-sizing:border-box;width:28px;height:28px;border-radius:50%;background:var(--ki-paper);border:max(var(--ki-bw),2px) solid var(--ki-ink);box-shadow:0 3px 0 var(--ki-ink)}\n.ki-slider input:active::-webkit-slider-thumb{scale:1.2 .9}\n.ki-slider input:focus-visible{outline:3px solid var(--ki-pop);outline-offset:2px;border-radius:999px}\n/* ---------- text input ---------- */\n.ki-field{position:relative;display:grid;gap:6px;width:100%;max-width:300px;font:700 14px var(--ki-font);color:var(--ki-ink)}\n.ki-input{font:500 16px var(--ki-font);color:var(--ki-ink);background:var(--ki-field);border:var(--ki-bw) solid var(--ki-bc);border-radius:min(var(--ki-r),14px);box-shadow:var(--ki-sh);padding:0 14px;height:48px;width:100%;outline:none;transition:transform .35s var(--ki-spring)}\n.ki-input::placeholder{color:color-mix(in srgb,var(--ki-ink) 45%,transparent)}\n.ki-input:focus{transform:translate(-1px,-2px)}\n.ki-field__ink{position:absolute;left:8px;right:8px;bottom:-11px;height:6px;background:var(--ki-accent);clip-path:polygon(0 55%,4% 15%,100% 0,97% 100%,3% 85%);transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ki-spring)}\n.ki-input:focus~.ki-field__ink{transform:scaleX(1)}\n/* ---------- tabs ---------- */\n.ki-tabs{position:relative;display:inline-flex;gap:4px;padding:5px;max-width:100%;overflow-x:auto;scrollbar-width:none;border:var(--ki-bw) solid var(--ki-bc);border-radius:calc(var(--ki-r) + 5px);background:var(--ki-soft);box-shadow:var(--ki-sh)}\n.ki-tabs [role=tab]{position:relative;z-index:1;flex:none;font:400 14px var(--ki-font-fx);color:var(--ki-ink);background:none;border:0;padding:0 16px;min-height:40px;border-radius:var(--ki-r);cursor:pointer;white-space:nowrap;transition:color .2s}\n.ki-tabs [role=tab][aria-selected=true]{color:var(--ki-accent-ink)}\n.ki-tabs [role=tab]:focus-visible{outline:2px solid var(--ki-pop);outline-offset:-3px}\n.ki-tabs__ink{position:absolute;z-index:0;top:5px;bottom:5px;left:0;width:var(--w,0);transform:translateX(var(--x,0));background:var(--ki-accent);border-radius:var(--ki-r);transition:transform .5s var(--ki-spring-hard),width .5s var(--ki-spring-hard)}\n.ki-tabs__ink.ki-smear{animation:ki-smear-x .45s var(--ki-spring)}\n[data-ki-style=neon] .ki-tabs__ink{background:color-mix(in srgb,var(--ki-accent) 22%,transparent);box-shadow:0 0 14px color-mix(in srgb,var(--ki-accent) 50%,transparent)}\n[data-ki-style=neon] .ki-tabs [role=tab][aria-selected=true]{color:var(--ki-accent)}\n/* ---------- progress ---------- */\n.ki-progress{position:relative;width:100%;max-width:300px;height:28px;border:var(--ki-bw) solid var(--ki-bc);border-radius:999px;background:var(--ki-soft);box-shadow:var(--ki-sh);overflow:hidden}\n.ki-progress[data-ki-auto]{cursor:pointer}\n.ki-progress__bar{height:100%;width:var(--p,0%);background:repeating-linear-gradient(-45deg,var(--ki-accent) 0 12px,color-mix(in srgb,var(--ki-accent) 72%,var(--ki-paper)) 12px 24px);border-radius:999px;transition:width .55s var(--ki-spring-hard);animation:ki-stripes .7s linear infinite}\n.ki-progress.is-done .ki-progress__bar{background:var(--ki-accent)}\n@keyframes ki-stripes{to{background-position:34px 0}}\n.ki-progress__label{position:absolute;right:5px;top:50%;translate:0 -50%;padding:1px 8px;border-radius:99px;background:var(--ki-paper);color:var(--ki-ink);font:400 11px/1.5 var(--ki-font-fx)}\n/* ---------- rating ---------- */\n.ki-rating{display:inline-flex;gap:2px}\n.ki-rating button{display:grid;place-items:center;width:44px;height:44px;padding:0;background:none;border:0;border-radius:10px;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.ki-rating svg{width:34px;height:34px;fill:var(--ki-soft);stroke:var(--ki-ink);stroke-width:1.8;stroke-linejoin:round;transition:fill .15s}\n.ki-rating button.is-on svg{fill:var(--ki-star)}\n.ki-rating button:focus-visible{outline:3px solid var(--ki-pop);outline-offset:-2px}\n/* ---------- toast ---------- */\n.ki-toasts{position:fixed;z-index:2147483000;right:16px;bottom:16px;display:flex;flex-direction:column;gap:10px;align-items:flex-end;pointer-events:none}\n.ki-toast{pointer-events:auto;display:flex;gap:10px;align-items:center;max-width:min(360px,calc(100vw - 32px));padding:14px 18px;font:400 15px/1.3 var(--ki-font-fx);color:var(--ki-ink);background:var(--ki-paper);border:max(var(--ki-bw),2px) solid var(--ki-ink);border-radius:min(var(--ki-r),18px);box-shadow:var(--ki-sh);animation:ki-toast-in .55s var(--ki-spring-hard) both}\n.ki-toast::before{content:\"\";flex:none;width:12px;height:12px;border-radius:50%;background:var(--ki-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--ki-accent) 30%,transparent)}\n.ki-toast--danger::before{background:var(--ki-danger)}\n.ki-toast.is-out{animation:ki-toast-out .35s ease-in both}\n@keyframes ki-toast-in{0%{transform:translateX(120%) skewX(-18deg)}70%{transform:translateX(-6%) skewX(6deg)}100%{transform:none}}\n@keyframes ki-toast-out{to{transform:translateX(130%) skewX(-20deg);opacity:0}}\n/* ---------- tooltip ---------- */\n.ki-tip{position:relative;display:inline-flex}\n.ki-tip__bubble{position:absolute;left:50%;bottom:calc(100% + 16px);z-index:20;translate:-50% 0;transform:scale(.2) rotate(-10deg);transform-origin:50% 130%;opacity:0;pointer-events:none;white-space:nowrap;padding:9px 14px;font:400 13px/1.2 var(--ki-font-fx);color:var(--ki-ink);background:var(--ki-paper);border:max(var(--ki-bw),2px) solid var(--ki-ink);border-radius:16px;box-shadow:var(--ki-sh);transition:transform .45s var(--ki-spring-hard),opacity .12s}\n.ki-tip__bubble::after{content:\"\";position:absolute;left:50%;top:100%;width:14px;height:14px;background:var(--ki-paper);border-right:max(var(--ki-bw),2px) solid var(--ki-ink);border-bottom:max(var(--ki-bw),2px) solid var(--ki-ink);translate:-50% -60%;rotate:45deg}\n.ki-tip.is-open .ki-tip__bubble{transform:scale(1) rotate(-3deg);opacity:1}\n/* ---------- like ---------- */\n.ki-like{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px 0 13px;font:400 15px var(--ki-font-fx);color:var(--ki-ink);background:var(--ki-field);border:var(--ki-bw) solid var(--ki-bc);border-radius:999px;box-shadow:var(--ki-sh);cursor:pointer;-webkit-tap-highlight-color:transparent}\n.ki-like svg{width:24px;height:24px;fill:transparent;stroke:var(--ki-ink);stroke-width:2.2;stroke-linejoin:round;transition:fill .15s}\n.ki-like[aria-pressed=true] svg{fill:var(--ki-heart)}\n.ki-like.ki-pop{animation:none}.ki-like.ki-pop svg{animation:ki-pop .5s var(--ki-spring-hard)}\n.ki-like:focus-visible{outline:3px solid var(--ki-pop);outline-offset:3px}\n/* ---------- badge ---------- */\n.ki-badge{position:absolute;top:-11px;right:-11px;min-width:24px;height:24px;padding:0 6px;border-radius:999px;background:var(--ki-accent);color:var(--ki-accent-ink);border:2px solid var(--ki-ink);font:400 12px/20px var(--ki-font-fx);text-align:center}\n.ki-badge[hidden]{display:none}\n/* ---------- reduced motion ---------- */\n@media (prefers-reduced-motion:reduce){\n  [class*=\"ki-\"],[class*=\"ki-\"]::before,[class*=\"ki-\"]::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}\n}";(document.head||document.documentElement).appendChild(s);})();
/*! Kiai UI v1.0 — effects engine and behaviour */
(function(){
'use strict';
if(window.Kiai&&window.Kiai.__ready)return;
var K=window.Kiai=window.Kiai||{};
var cfg=K.config=Object.assign({intensity:1,lang:'ja'},K.config||{});
var RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
var TAU=Math.PI*2,uid=0;

var WORDS={
 ja:{impact:['ドン!','バン!','ドカッ!','ズドン!'],pop:['ポン','パッ','ピタッ'],sparkle:['キラッ','キラン','ピカッ'],splash:['ザバッ!','ビシャッ!','ザッ!'],slash:['ズバッ!','シュバッ!'],whoosh:['シュッ','ヒュン','サッ'],hearts:['キュン','ドキッ'],finish:['完了!','よし!','ドーン!'],perfect:['最高!','神!'],ping:['ピコン!','ピン!'],toast:['シュタッ!','サッ!']},
 en:{impact:['BAM!','POW!','WHAM!','KA-BOOM!'],pop:['POP','PLIP','TIK'],sparkle:['TING!','SHINE','GLINT'],splash:['SPLSH!','SPLAT!','FWOOSH'],slash:['SHNK!','SLASH!'],whoosh:['WHSH','ZIP!','VWOOP'],hearts:['DOKI!','KYUN!'],finish:['DONE!','YES!'],perfect:['PERFECT!','LEGEND!'],ping:['PING!','DING!'],toast:['SWISH!','TA-DA!']}
};
K.words=WORDS;

/* ---------- canvas ---------- */
var cv,ctx,W=0,H=0,DPR=1,parts=[],running=false,last=0;
function ensure(){
 if(cv)return true; if(!document.body)return false;
 cv=document.createElement('canvas');cv.className='ki-fx-canvas';cv.setAttribute('aria-hidden','true');
 document.body.appendChild(cv);ctx=cv.getContext('2d');resize();window.addEventListener('resize',resize);return true;
}
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);}
function lvl(){return RM.matches?0:Math.max(0,+cfg.intensity||0);}
function rnd(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function eo(k){return 1-Math.pow(1-k,3);}
function eob(k){var c1=1.70158,c3=c1+1;return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2);}
function isEl(x){return x&&x.nodeType===1;}
function palette(el){
 var s=getComputedStyle(isEl(el)?el:document.documentElement);
 function g(n,d){var v=s.getPropertyValue(n).trim();return v||d;}
 return{ink:g('--ki-ink','#16121f'),paper:g('--ki-paper','#fff'),accent:g('--ki-accent','#ff3d2e'),pop:g('--ki-pop','#ffd21f'),star:g('--ki-star','#ffd21f'),heart:g('--ki-heart','#ff3b6b'),font:g('--ki-font-fx','"Arial Black",Impact,sans-serif')};
}
function clipOf(el){
 var c=isEl(el)&&el.closest('[data-ki-contain]'); if(!c)return null;
 var r=c.getBoundingClientRect();
 return{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height,r:parseFloat(getComputedStyle(c).borderTopLeftRadius)||0};
}
function originOf(t){
 if(isEl(t)){var r=t.getBoundingClientRect();return{x:r.left+r.width/2+scrollX,y:r.top+r.height/2+scrollY,w:r.width,h:r.height};}
 return{x:(t.x||0)+scrollX,y:(t.y||0)+scrollY,w:0,h:0};
}
function add(p){p.age=p.age0||0;parts.push(p);}
function mk(b,o){var p={};for(var k in b)p[k]=b[k];for(k in o)p[k]=o[k];return p;}
function rr(c,x,y,w,h,r){if(c.roundRect){c.roundRect(x,y,w,h,r);}else c.rect(x,y,w,h);}

function tick(now){
 var dt=Math.min(.05,(now-last)/1000||.016);last=now;
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
 var sx=scrollX,sy=scrollY;
 for(var i=parts.length-1;i>=0;i--){
  var p=parts[i];p.age+=dt;
  if(p.age<0)continue;
  var k=p.age/p.life; if(k>=1){parts.splice(i,1);continue;}
  var f=Math.pow(p.drag||1,dt*60);p.vx*=f;p.vy*=f;p.vy+=(p.g||0)*dt;
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=(p.vr||0)*dt;
  ctx.save();
  if(p.clip){var c=p.clip;ctx.beginPath();rr(ctx,c.x-sx,c.y-sy,c.w,c.h,c.r);ctx.clip();}
  ctx.translate(p.x-sx,p.y-sy);if(p.rot)ctx.rotate(p.rot);
  ctx.globalAlpha=1;DRAW[p.t](ctx,p,k);
  ctx.restore();
 }
 if(parts.length)requestAnimationFrame(tick);else{running=false;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);}
}
function start(){if(!running){running=true;last=performance.now();requestAnimationFrame(tick);}}

/* ---------- drawing primitives ---------- */
var DRAW={
 puff:function(c,p,k){
  var s=p.s*(.35+.9*eo(Math.min(1,k*1.4))),lw=Math.max(1.6,s*.09),b,i;
  c.globalAlpha=Math.max(0,1-Math.pow(k,2.2));
  c.fillStyle=p.ink;c.beginPath();
  for(i=0;i<p.blobs.length;i++){b=p.blobs[i];c.moveTo(b.x*s+b.r*s+lw,b.y*s);c.arc(b.x*s,b.y*s,b.r*s+lw,0,TAU);}
  c.fill();
  c.fillStyle=p.fill;c.beginPath();
  for(i=0;i<p.blobs.length;i++){b=p.blobs[i];c.moveTo(b.x*s+b.r*s,b.y*s);c.arc(b.x*s,b.y*s,b.r*s,0,TAU);}
  c.fill();
 },
 burst:function(c,p,k){
  var g=k<.3?eob(k/.3):1,L=p.L*g,grow=1+.12*k,ex=p.ex*grow,ey=p.ey*grow,n=p.n;
  c.globalAlpha=k<.5?1:Math.max(0,1-(k-.5)/.5);
  c.beginPath();
  for(var i=0;i<n*2;i++){
   var th=i/(n*2)*TAU+p.off,cs=Math.cos(th),sn=Math.sin(th),d=(i%2===0)?L*p.jag[i>>1]:L*.2;
   var x=ex*cs+cs*d,y=ey*sn+sn*d;if(i)c.lineTo(x,y);else c.moveTo(x,y);
  }
  c.closePath();c.moveTo(ex,0);c.ellipse(0,0,ex,ey,0,0,TAU,true);
  c.fillStyle=p.fill;c.fill('evenodd');
  c.lineWidth=Math.max(2,p.L*.06);c.lineJoin='miter';c.strokeStyle=p.ink;c.stroke();
 },
 lines:function(c,p,k){
  c.globalAlpha=1-k;c.fillStyle=p.ink;
  for(var i=0;i<p.ls.length;i++){
   var l=p.ls[i],cs=Math.cos(l.th),sn=Math.sin(l.th),bx=p.ex*cs,by=p.ey*sn;
   var d0=l.d0+p.grow*eo(k),d1=d0+l.len*(1-k*.4);
   c.beginPath();c.moveTo(bx+cs*d0,by+sn*d0);
   c.lineTo(bx+cs*d1-sn*l.w,by+sn*d1+cs*l.w);c.lineTo(bx+cs*d1+sn*l.w,by+sn*d1-cs*l.w);c.fill();
  }
 },
 streak:function(c,p,k){
  c.globalAlpha=(1-k)*.9;var L=p.L*(1-k*.4),w=p.w;
  c.fillStyle=p.color;c.beginPath();c.moveTo(0,-w/2);c.lineTo(L,0);c.lineTo(0,w/2);c.closePath();c.fill();
 },
 drop:function(c,p,k){
  var s=p.s*(1-k*.55),sp=Math.hypot(p.vx,p.vy),tail=s+Math.min(s*4,sp*.035);
  c.rotate(Math.atan2(p.vy,p.vx));c.globalAlpha=k>.7?(1-k)/.3:1;
  c.beginPath();c.arc(0,0,s,-Math.PI/2,Math.PI/2);c.lineTo(-tail,0);c.closePath();
  c.fillStyle=p.fill;c.fill();
  if(p.stroke){c.lineWidth=Math.max(1.2,s*.28);c.strokeStyle=p.ink;c.lineJoin='round';c.stroke();}
 },
 spark:function(c,p,k){
  var g=k<.3?eob(k/.3):1-(k-.3)/.7,s=p.s*Math.max(0,g);if(s<.3)return;
  c.beginPath();
  for(var i=0;i<8;i++){var r=i%2?s*.3:s,a=i*Math.PI/4;if(i)c.lineTo(Math.cos(a)*r,Math.sin(a)*r);else c.moveTo(r,0);}
  c.closePath();c.fillStyle=p.fill;c.fill();c.lineWidth=1.6;c.strokeStyle=p.ink;c.lineJoin='round';c.stroke();
 },
 slash:function(c,p,k){
  var head=eo(Math.min(1,k*1.9)),tail=Math.max(0,(k-.2)/.8);tail*=tail;
  var a=p.a0+p.sweep*tail,b=p.a0+p.sweep*head;if(Math.abs(b-a)<.01)return;
  function crescent(w){
   var n=22,i,t,ang;c.beginPath();
   for(i=0;i<=n;i++){t=i/n;ang=a+(b-a)*t;var x=Math.cos(ang)*p.R,y=Math.sin(ang)*p.R;if(i)c.lineTo(x,y);else c.moveTo(x,y);}
   for(i=n;i>=0;i--){t=i/n;ang=a+(b-a)*t;var r=p.R-w*Math.sin(Math.PI*t);c.lineTo(Math.cos(ang)*r,Math.sin(ang)*r);}
   c.closePath();
  }
  c.globalAlpha=k>.75?(1-k)/.25:1;
  crescent(p.w);c.fillStyle=p.ink;c.fill();
  crescent(p.w*.45);c.fillStyle=p.fill;c.fill();
 },
 sfx:function(c,p,k){
  var sc=k<.12?2.4-1.6*(k/.12):(k<.26?.8+.2*((k-.12)/.14):1);
  if(k<.3)c.translate(rnd(-1.6,1.6),rnd(-1.6,1.6));
  c.globalAlpha=k>.72?Math.max(0,1-(k-.72)/.28):1;
  c.scale(sc,sc);c.font=p.size+'px '+p.font;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.miterLimit=2;
  var off=p.size*.07;
  c.lineWidth=p.size*.26;c.strokeStyle=p.ink;c.strokeText(p.text,off,off*1.2);c.fillStyle=p.ink;c.fillText(p.text,off,off*1.2);
  c.lineWidth=p.size*.2;c.strokeText(p.text,0,0);c.fillStyle=p.fill;c.fillText(p.text,0,0);
 },
 ring:function(c,p,k){
  c.globalAlpha=1-k;c.lineWidth=Math.max(.5,p.w*(1-k));c.strokeStyle=p.color;
  c.beginPath();c.ellipse(0,0,p.ex+p.s*eo(k),p.ey+p.s*eo(k),0,0,TAU);c.stroke();
 },
 heart:function(c,p,k){
  var s=p.s*(k<.2?eob(k/.2):1);c.globalAlpha=k>.6?(1-k)/.4:1;
  c.beginPath();c.moveTo(0,s*.7);c.bezierCurveTo(-s*1.2,-s*.1,-s*.6,-s,0,-s*.4);c.bezierCurveTo(s*.6,-s,s*1.2,-s*.1,0,s*.7);c.closePath();
  c.fillStyle=p.fill;c.fill();c.lineWidth=1.8;c.strokeStyle=p.ink;c.lineJoin='round';c.stroke();
 }
};

/* ---------- builders ---------- */
function cnt(x,S){return Math.max(1,Math.round(x*Math.min(S,1.6)));}
function jags(n){var a=[];for(var i=0;i<n;i++)a.push(rnd(.55,1.2));return a;}
function blobs(){var n=4+(Math.random()*3|0),a=[];for(var i=0;i<n;i++){var g=i/n*TAU+rnd(-.3,.3);a.push({x:Math.cos(g)*rnd(.3,.5),y:Math.sin(g)*rnd(.22,.38),r:rnd(.3,.48)});}a.push({x:0,y:0,r:.5});return a;}
function words(kind,el){
 if(isEl(el)){var src=el.closest('[data-ki-sfx]');if(src){var w=src.getAttribute('data-ki-sfx');return(w===''||w==='none')?null:w;}}
 var L=WORDS[cfg.lang]||WORDS.ja;return pick(L[kind]||L.impact);
}
function puffs(b,P,x,y,n,sz,spd,fill){for(var i=0;i<n;i++){var a=rnd(0,TAU),d=rnd(.2,.6)*sz;add(mk(b,{t:'puff',x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.7,vx:Math.cos(a)*rnd(.5,1)*spd,vy:Math.sin(a)*rnd(.5,1)*spd-20,drag:.9,life:rnd(.55,.9),s:rnd(.22,.38)*sz,fill:fill||P.paper,blobs:blobs()}));}}
function sparks(b,P,x,y,n,R,fill){for(var i=0;i<n;i++){var a=rnd(0,TAU),d=R*rnd(.7,1.15);add(mk(b,{t:'spark',x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:Math.cos(a)*rnd(30,90),vy:Math.sin(a)*rnd(30,90),drag:.9,life:rnd(.45,.75),s:rnd(5,10),rot:rnd(0,1),vr:rnd(-3,3),fill:fill||P.pop,age0:-rnd(0,.08)}));}}
function sfx(b,P,el,kind,x,y,size,fill,o){if(o.sfx===false)return;var w=o.word?words(o.word,el):words(kind,el);if(!w)return;add(mk(b,{t:'sfx',text:w,x:x,y:y,vy:-28,life:.95,size:Math.round(size),font:P.font,fill:fill||P.pop,rot:rnd(-.28,.12)}));}
function streaks(b,P,O,n,dir,color,len){for(var i=0;i<n;i++){add(mk(b,{t:'streak',x:O.x-dir*(b.ex+rnd(2,26)),y:O.y+rnd(-1,1)*Math.max(b.ey,8),vx:-dir*rnd(20,70),rot:dir>0?Math.PI:0,L:rnd(.6,1.2)*len,w:rnd(2,4),color:color||P.ink,life:rnd(.25,.45),age0:-rnd(0,.06)}));}}
function burst(b,P,sz,fill){add(mk(b,{t:'burst',life:.45,L:sz*.75,n:12,off:rnd(0,1),jag:jags(12),fill:fill||P.pop}));}
function speed(b,P,S,sz){var ls=[];for(var i=0,n=cnt(16,S);i<n;i++)ls.push({th:rnd(0,TAU),d0:rnd(.6,1)*sz*.5,len:rnd(.5,1.1)*sz,w:rnd(1.5,3.5)});add(mk(b,{t:'lines',life:.36,grow:sz*.4,ls:ls}));}

var MAKE={
 impact:function(b,P,S,O,o,el,sz){
  burst(b,P,sz);speed(b,P,S,sz);puffs(b,P,O.x,O.y,cnt(6,S),sz,140*S);sparks(b,P,O.x,O.y,cnt(3,S),Math.max(b.ex,b.ey)+10);
  sfx(b,P,el,'impact',O.x+rnd(-.25,.25)*O.w,O.y-b.ey-sz*.35,sz*.5,P.pop,o);
 },
 pop:function(b,P,S,O,o,el,sz){
  add(mk(b,{t:'ring',life:.45,s:sz*.6,w:4,color:P.ink}));sparks(b,P,O.x,O.y,cnt(5,S),Math.max(b.ex,b.ey)+4);
  sfx(b,P,el,'pop',O.x+b.ex*.6,O.y-b.ey-sz*.2,sz*.36,P.pop,o);
 },
 sparkle:function(b,P,S,O,o,el,sz){
  sparks(b,P,O.x,O.y,cnt(6,S),Math.max(b.ex,b.ey)+6);
  sfx(b,P,el,'sparkle',O.x+b.ex+sz*.25,O.y-b.ey-sz*.15,sz*.34,P.pop,o);
 },
 splash:function(b,P,S,O,o,el,sz){
  var base=o.dir?(o.dir>0?-.45:Math.PI+.45):-Math.PI/2;
  for(var i=0,n=cnt(14,S);i<n;i++){var a=base+rnd(-.9,.9),v=rnd(220,520)*Math.min(S,1.4);add(mk(b,{t:'drop',vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:1100,s:rnd(3,7),fill:P.accent,stroke:true,life:rnd(.6,1)}));}
  puffs(b,P,O.x,O.y,cnt(2,S),sz*.7,60);
  sfx(b,P,el,'splash',O.x+(o.dir||0)*sz*.6,O.y-sz*.7,sz*.42,P.pop,o);
 },
 slash:function(b,P,S,O,o,el,sz){
  add(mk(b,{t:'slash',life:.5,R:Math.min(Math.max(b.ex,b.ey),sz*1.1)+sz*.25,w:sz*.24,a0:rnd(-2.9,-2.5),sweep:2.4,fill:P.pop}));
  sparks(b,P,O.x,O.y,cnt(3,S),Math.max(b.ex,b.ey)+sz*.3);
  sfx(b,P,el,'slash',O.x-b.ex*.4,O.y-b.ey-sz*.3,sz*.42,P.pop,o);
 },
 whoosh:function(b,P,S,O,o,el,sz){
  var d=o.dir||1;streaks(b,P,O,cnt(7,S),d,P.ink,sz*.7);
  puffs(b,P,O.x-d*(b.ex+sz*.25),O.y,1,sz*.6,40);
  sfx(b,P,el,'whoosh',O.x+d*sz*.2,O.y-b.ey-sz*.3,sz*(o.small?.28:.34),P.pop,o);
 },
 trail:function(b,P,S,O,o){streaks(b,P,O,cnt(o.count||3,S),o.dir||1,P.ink,22);},
 hearts:function(b,P,S,O,o,el,sz){
  for(var i=0,n=cnt(7,S);i<n;i++)add(mk(b,{t:'heart',vx:rnd(-90,90),vy:rnd(-280,-140),g:220,drag:.98,s:rnd(7,13),fill:P.heart,life:rnd(.8,1.2),rot:rnd(-.4,.4),age0:-rnd(0,.12)}));
  add(mk(b,{t:'ring',life:.4,s:sz*.5,w:3,color:P.heart}));
  sfx(b,P,el,'hearts',O.x+sz*.5,O.y-sz*.6,sz*.36,P.heart,o);
 },
 finish:function(b,P,S,O,o,el,sz){
  burst(b,P,sz*1.2);speed(b,P,S,sz*1.1);puffs(b,P,O.x,O.y,cnt(8,S),sz,170*S);
  for(var i=0,n=cnt(16,S);i<n;i++){var a=-Math.PI/2+rnd(-1.2,1.2),v=rnd(260,560);add(mk(b,{t:'drop',vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:1000,s:rnd(3,6),fill:i%2?P.accent:P.pop,stroke:true,life:rnd(.7,1.1)}));}
  sfx(b,P,el,'finish',O.x,O.y-b.ey-sz*.45,sz*.6,P.pop,o);
 },
 ping:function(b,P,S,O,o,el,sz){
  add(mk(b,{t:'ring',life:.45,s:sz*.5,w:3,color:P.accent}));sparks(b,P,O.x,O.y,cnt(3,S),Math.max(b.ex,b.ey)+4);
  sfx(b,P,el,'ping',O.x+sz*.5,O.y-sz*.4,sz*.34,P.pop,o);
 },
 puff:function(b,P,S,O){puffs(b,P,O.x,O.y,cnt(3,S),34,70);},
 type:function(b,P,S){for(var i=0,n=cnt(2,S);i<n;i++)add(mk(b,{t:'drop',vx:rnd(-70,70),vy:rnd(-170,-80),g:700,s:rnd(1.3,2.6),fill:P.ink,stroke:false,life:.5}));},
 toast:function(b,P,S,O,o,el,sz){MAKE.slash(b,P,S,O,{word:'toast'},el,sz);}
};

/** Kiai.fx(kind, elementOrPoint, options) — kind: impact|pop|sparkle|splash|slash|whoosh|hearts|finish|ping|puff */
K.fx=function(kind,target,o){
 o=o||{};var S=lvl();if(!S||!ensure())return;
 var el=isEl(target)?target:(isEl(o.scope)?o.scope:null);
 var P=palette(el),O=originOf(target||{x:innerWidth/2,y:innerHeight/2});
 var sz=(o.size||Math.max(34,Math.min(80,(O.w||60)*.5)))*(o.small?.65:1)*(.85+.15*Math.min(S,1.6));
 var b={clip:clipOf(el),ink:P.ink,x:O.x,y:O.y,vx:0,vy:0,rot:0,ex:Math.max(8,O.w/2+6),ey:Math.max(8,O.h/2+6)};
 (MAKE[kind]||MAKE.impact)(b,P,S,O,o,el,sz);start();
};

/* ---------- helpers ---------- */
function restart(el,cls){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
function q(r,s){return[].slice.call((r||document).querySelectorAll(s));}
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';

/* tabs */
function tabMove(tl,tab){var ink=tl.querySelector('.ki-tabs__ink');if(!ink||!tab)return;ink.style.setProperty('--x',tab.offsetLeft+'px');ink.style.setProperty('--w',tab.offsetWidth+'px');}
function tabSelect(tl,tab,silent){
 var old=tl.querySelector('[role=tab][aria-selected=true]');
 q(tl,'[role=tab]').forEach(function(b){var on=b===tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;var id=b.getAttribute('aria-controls'),pn=id&&document.getElementById(id);if(pn)pn.hidden=!on;});
 tabMove(tl,tab);
 if(!silent&&old!==tab){restart(tl.querySelector('.ki-tabs__ink'),'ki-smear');K.fx('whoosh',tab,{dir:old&&old.offsetLeft>tab.offsetLeft?-1:1,small:1});tl.dispatchEvent(new CustomEvent('ki-change',{bubbles:true,detail:{tab:tab}}));}
}
var RO=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){var s=e.target.querySelector('[role=tab][aria-selected=true]');tabMove(e.target,s);});}):null;
function tabsInit(tl){
 if(tl.__ki)return;tl.__ki=1;
 if(!tl.querySelector('.ki-tabs__ink')){var ink=document.createElement('span');ink.className='ki-tabs__ink';ink.setAttribute('aria-hidden','true');tl.appendChild(ink);}
 tabSelect(tl,tl.querySelector('[role=tab][aria-selected=true]')||tl.querySelector('[role=tab]'),true);
 if(RO)RO.observe(tl);
}
/* rating */
function ratingInit(r){
 if(r.__ki)return;r.__ki=1;var max=+r.getAttribute('data-max')||5;
 if(!r.querySelector('button')){var h='';for(var i=1;i<=max;i++)h+='<button type="button" role="radio" aria-label="'+i+' of '+max+'">'+STAR+'</button>';r.innerHTML=h;}
 r.setAttribute('role','radiogroup');paint(r,+r.getAttribute('data-value')||0);
}
function paint(r,n){var v=+r.getAttribute('data-value')||0;q(r,'button').forEach(function(b,i){b.classList.toggle('is-on',i<n);b.setAttribute('aria-checked',i+1===v);b.tabIndex=(i+1===(v||1))?0:-1;});}
function rate(r,n){
 var bs=q(r,'button');n=Math.max(1,Math.min(bs.length,n));r.setAttribute('data-value',n);paint(r,n);
 var b=bs[n-1];restart(b,'ki-pop');
 if(n===bs.length)K.fx('finish',r,{word:'perfect',size:60});else K.fx('sparkle',b,{sfx:false});
 r.dispatchEvent(new CustomEvent('ki-change',{bubbles:true,detail:{value:n}}));
}
/* progress */
K.progress=function(el,val){
 val=Math.max(0,Math.min(100,+val||0));var prev=+el.getAttribute('aria-valuenow')||0;
 el.setAttribute('role','progressbar');el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');el.setAttribute('aria-valuenow',Math.round(val));
 if(!el.querySelector('.ki-progress__bar')){var bar=document.createElement('div');bar.className='ki-progress__bar';el.insertBefore(bar,el.firstChild);}
 el.style.setProperty('--p',val+'%');var lab=el.querySelector('.ki-progress__label');if(lab)lab.textContent=Math.round(val)+'%';
 el.classList.toggle('is-done',val>=100);
 if(val-prev>=8&&val<100){setTimeout(function(){var r=el.getBoundingClientRect();K.fx('trail',{x:r.left+r.width*val/100,y:r.top+r.height/2},{dir:1,scope:el,count:5});},120);}
 if(val>=100&&prev<100){setTimeout(function(){restart(el,'ki-squash');K.fx('finish',el,{size:64});},380);}
};
function autoRun(el){
 clearTimeout(el.__kt);K.progress(el,0);var v=0;
 (function step(){el.__kt=setTimeout(function(){v=Math.min(100,v+(Math.random()<.35?rnd(18,32):rnd(4,10)));K.progress(el,v);if(v<100)step();},rnd(380,900));})();
}
var IO=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){IO.unobserve(e.target);autoRun(e.target);}});},{threshold:.6}):null;
/* toast */
K.toast=function(text,o){
 o=o||{};var box=document.querySelector('.ki-toasts');
 if(!box){box=document.createElement('div');box.className='ki-toasts';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.appendChild(box);}
 var t=document.createElement('div');t.className='ki-toast'+(o.type?' ki-toast--'+o.type:'');
 var f=isEl(o.from)?o.from:null,th=f&&f.closest('[data-ki-theme]'),st=f&&f.closest('[data-ki-style]');
 if(th)t.setAttribute('data-ki-theme',th.getAttribute('data-ki-theme'));if(st)t.setAttribute('data-ki-style',st.getAttribute('data-ki-style'));
 t.textContent=text;box.appendChild(t);
 setTimeout(function(){K.fx('toast',t,{size:46});},260);
 setTimeout(function(){t.classList.add('is-out');setTimeout(function(){t.remove();},380);},o.duration||2600);
 return t;
};
/* tooltip */
function tipInit(tp){
 if(tp.__ki)return;tp.__ki=1;var b=document.createElement('span');b.className='ki-tip__bubble';b.setAttribute('role','tooltip');b.id='ki-tip-'+(++uid);
 b.textContent=tp.getAttribute('data-ki-tip')||'';tp.appendChild(b);
 var trg=tp.querySelector('button,a,input,[tabindex]');if(trg)trg.setAttribute('aria-describedby',b.id);
}
function tip(tp,on){if(!tp||tp.classList.contains('is-open')===on)return;tipInit(tp);tp.classList.toggle('is-open',on);if(on)setTimeout(function(){K.fx('puff',tp.querySelector('.ki-tip__bubble'));},140);}
/* badge */
K.bump=function(el,n){var v=(parseInt(el.textContent,10)||0)+(n==null?1:n);el.textContent=v>99?'99+':v;el.hidden=v<=0;restart(el,'ki-pop');K.fx('ping',el,{size:40});};
/* slider */
var SL=window.WeakMap?new WeakMap():null;
function sliderSync(inp){var min=+inp.min||0,max=inp.max===''?100:+inp.max,pct=(inp.value-min)/(max-min||1)*100,w=inp.closest('.ki-slider');if(w)w.style.setProperty('--v',pct+'%');return pct;}
function thumbAt(inp,pct){var r=inp.getBoundingClientRect(),tw=28;return{x:r.left+tw/2+(r.width-tw)*pct/100,y:r.top+r.height/2};}
/* text input */
var mctx=document.createElement('canvas').getContext('2d');
function inkType(inp){
 if(!lvl())return;var cs=getComputedStyle(inp),pos=inp.value.length;
 try{if(inp.selectionStart!=null)pos=inp.selectionStart;}catch(e){}
 mctx.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
 var w=mctx.measureText(inp.type==='password'?new Array(pos+1).join('•'):inp.value.slice(0,pos)).width,r=inp.getBoundingClientRect();
 var x=r.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth)+Math.max(0,Math.min(w-inp.scrollLeft,r.width-28));
 K.fx('type',{x:x,y:r.top+r.height/2},{scope:inp});
}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var tab=t.closest('.ki-tabs [role=tab]');if(tab){var tl=tab.closest('.ki-tabs');tabsInit(tl);tabSelect(tl,tab);return;}
 var star=t.closest('.ki-rating button');if(star){var r=star.closest('.ki-rating');rate(r,q(r,'button').indexOf(star)+1);return;}
 var lk=t.closest('.ki-like');
 if(lk){var on=lk.getAttribute('aria-pressed')!=='true';lk.setAttribute('aria-pressed',on);var c=lk.querySelector('.ki-like__count');if(c)c.textContent=(parseInt(c.textContent,10)||0)+(on?1:-1);restart(lk,'ki-pop');if(on)K.fx('hearts',lk.querySelector('svg')||lk);return;}
 var pg=t.closest('.ki-progress[data-ki-auto]');if(pg){if(IO)IO.unobserve(pg);autoRun(pg);return;}
 var tp=t.closest('.ki-tip');if(tp&&window.matchMedia&&matchMedia('(hover: none)').matches)tip(tp,!tp.classList.contains('is-open'));
 var btn=t.closest('.ki-btn');
 if(btn&&!btn.disabled){
  restart(btn,'ki-squash');
  var f=btn.getAttribute('data-ki-fx')||(btn.classList.contains('ki-btn--ghost')?'pop':'impact');if(f!=='none')K.fx(f,btn);
  var tt=btn.getAttribute('data-ki-toast');if(tt)K.toast(tt,{from:btn,type:btn.getAttribute('data-ki-toast-type')});
  var bd=btn.getAttribute('data-ki-bump');if(bd!==null){var be=bd?document.querySelector(bd):btn.querySelector('.ki-badge');if(be)K.bump(be);}
 }
});
document.addEventListener('change',function(e){
 var t=e.target;if(!t||!t.closest)return;var h;
 if((h=t.closest('.ki-toggle'))&&t.type==='checkbox'){var th=h.querySelector('.ki-toggle__thumb');restart(th,'ki-smear');K.fx('whoosh',th,{dir:t.checked?1:-1});}
 else if((h=t.closest('.ki-check'))){if(t.checked)K.fx('sparkle',h.querySelector('.ki-check__box'));}
 else if((h=t.closest('.ki-radio'))){K.fx('pop',h.querySelector('.ki-radio__dot'),{small:1});}
});
document.addEventListener('input',function(e){
 var t=e.target;if(!t||!t.matches)return;
 if(t.matches('.ki-slider input')){
  var pct=sliderSync(t),now=performance.now();if(!SL)return;
  var st=SL.get(t)||{p:pct,t:now,v:0,lt:0};var dt=Math.max(8,now-st.t),v=(pct-st.p)/dt*1000;
  st.v=st.v*.5+v*.5;st.p=pct;st.t=now;SL.set(t,st);
  if(Math.abs(st.v)>120&&now-st.lt>45){st.lt=now;var a=thumbAt(t,pct);K.fx('trail',a,{dir:st.v>0?1:-1,scope:t});}
 }else if(t.matches('.ki-input'))inkType(t);
});
function release(e){
 var t=e.target;if(!SL||!t||!t.matches||!t.matches('.ki-slider input'))return;var st=SL.get(t);if(!st)return;
 if(Math.abs(st.v)>160&&performance.now()-st.t<140){var a=thumbAt(t,st.p);K.fx('splash',a,{dir:st.v>0?1:-1,scope:t});}
 st.v=0;
}
document.addEventListener('pointerup',release,true);
document.addEventListener('keydown',function(e){
 var t=e.target;if(!t||!t.closest)return;var k=e.key,nx;
 var tab=t.closest('.ki-tabs [role=tab]');
 if(tab){var tl=tab.closest('.ki-tabs'),ts=q(tl,'[role=tab]'),i=ts.indexOf(tab);
  if(k==='ArrowRight')nx=ts[(i+1)%ts.length];else if(k==='ArrowLeft')nx=ts[(i-1+ts.length)%ts.length];else if(k==='Home')nx=ts[0];else if(k==='End')nx=ts[ts.length-1];
  if(nx){e.preventDefault();nx.focus();tabSelect(tl,nx);}return;}
 var star=t.closest('.ki-rating button');
 if(star){var r=star.closest('.ki-rating'),v=+r.getAttribute('data-value')||0,bs=q(r,'button');
  if(k==='ArrowRight'||k==='ArrowUp')nx=v+1;else if(k==='ArrowLeft'||k==='ArrowDown')nx=v-1;
  if(nx){e.preventDefault();rate(r,nx);bs[(+r.getAttribute('data-value'))-1].focus();}return;}
 if(k==='Escape')q(document,'.ki-tip.is-open').forEach(function(x){tip(x,false);});
});
document.addEventListener('mouseover',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var tp=t.closest('.ki-tip');if(tp&&!tp.contains(e.relatedTarget))tip(tp,true);
 var star=t.closest('.ki-rating button');if(star){var r=star.closest('.ki-rating');paint(r,q(r,'button').indexOf(star)+1);}
});
document.addEventListener('mouseout',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var tp=t.closest('.ki-tip');if(tp&&!tp.contains(e.relatedTarget))tip(tp,false);
 var r=t.closest('.ki-rating');if(r&&!r.contains(e.relatedTarget))paint(r,+r.getAttribute('data-value')||0);
});
document.addEventListener('focusin',function(e){var tp=e.target.closest&&e.target.closest('.ki-tip');if(tp)tip(tp,true);});
document.addEventListener('focusout',function(e){var tp=e.target.closest&&e.target.closest('.ki-tip');if(tp&&!tp.contains(e.relatedTarget))tip(tp,false);});

/* ---------- init ---------- */
K.init=function(root){
 root=root||document;
 q(root,'.ki-tabs').forEach(tabsInit);q(root,'.ki-rating').forEach(ratingInit);
 q(root,'.ki-slider input').forEach(sliderSync);q(root,'.ki-tip[data-ki-tip]').forEach(tipInit);
 q(root,'.ki-progress').forEach(function(p){if(p.__kio)return;p.__kio=1;if(p.hasAttribute('data-ki-auto')){if(IO)IO.observe(p);else autoRun(p);}else K.progress(p,+p.getAttribute('data-value')||0);});
};
K.refresh=function(){q(document,'.ki-tabs').forEach(function(tl){tabMove(tl,tl.querySelector('[role=tab][aria-selected=true]'));});};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){K.init();});else K.init();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(K.refresh);
window.addEventListener('resize',K.refresh);
K.__ready=true;
})();
