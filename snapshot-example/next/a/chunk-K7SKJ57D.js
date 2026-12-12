import{b as ae,c as N,d as le,e as de,f as pe,g as ce,h as he,i as ue}from"/next/a/chunk-2GREUULQ.js";import{a as O}from"/next/a/chunk-JP7T7JMI.js";import{a as re,b as ie,c as oe,e as I,f as M,g as ne,h as se,i as q}from"/next/a/chunk-E6EMDVAN.js";import{c as te}from"/next/a/chunk-6JJCWPTT.js";import{a as P,b as D,c as z,d as H}from"/next/a/chunk-NAMJLQXU.js";import{d as U}from"/next/a/chunk-RJKY4WLK.js";import{b as R,c as L}from"/next/a/chunk-QZW3RMCG.js";import{a as Z,b as ee}from"/next/a/chunk-JADYYG6Z.js";import{a as B,f as Q,m as $,sb as J}from"/next/a/chunk-F3MCT6IU.js";import{b as y,c as o,d as K,e as F,f as d,i as w}from"/next/a/chunk-KU4QNH4I.js";import{c as u,e as g,g as m}from"/next/a/chunk-EM2DSG5S.js";u();g();m();var ge=6,we=500,be=400,C=64,xe=24,ye=new Set(["item","boost","cart","bench"]),He=y`
  .dghost { position: fixed; left: 0; top: 0; z-index: 40; width: ${C}px; height: ${C}px; pointer-events: none; opacity: .92; will-change: transform;
    --lg-art-size: ${C}px; }
  [data-drop="ok"] { outline: 3px dashed var(--gw-acc); outline-offset: 4px; }
  [data-drop="hover"] { outline: 3px solid var(--gw-title); outline-offset: 4px; transform: scale(1.06); }
  [data-dragging] { opacity: .45; }
  .cmenu { position: fixed; left: 0; top: 0; z-index: 30; display: grid; gap: 2px; min-width: 200px; padding: 6px; border: 3px solid var(--gw-wline);
    border-radius: var(--gw-rc); background: var(--gw-menu); color: var(--gw-ink); box-shadow: 0 14px 30px rgba(0, 0, 0, .5); }
  .cmenu button { min-height: 44px; padding: 0 14px; text-align: left; cursor: pointer; border: 0; border-radius: var(--gw-rb); background: transparent;
    color: var(--gw-ink); font: 600 15px/1.2 var(--gw-tx); }
  .cmenu button:hover, .cmenu button:focus-visible { background: var(--gw-sel); color: var(--gw-on-sel); outline: none; }
  .cmenu button[aria-disabled="true"] { cursor: default; opacity: .5; }
`,me=class{#t;#e;#r=null;#n=null;#a=[];#l=[];#i=null;#h=[0,0];#s=null;#g=!1;#m=[];#p=null;#c=null;#w=[];#y=null;#L=null;#v=null;#b=!1;#$=!1;constructor(e,t){this.#t=e,this.#e=t??e,e.addController(this)}get dragging(){return!!this.#r}get menuOpen(){return!!this.#s}get tipId(){return this.#c?.id??null}hostConnected(){let e=this.#t;e.addEventListener("pointerdown",this.#_),e.addEventListener("pointerover",this.#k),e.addEventListener("pointermove",this.#k,{passive:!0}),e.addEventListener("pointerleave",this.#o),e.addEventListener("dblclick",this.#D),e.addEventListener("contextmenu",this.#N),e.addEventListener("click",this.#O,!0),e.addEventListener("click",this.#A),e.addEventListener("dragstart",this.#R),e.addEventListener("lg-bag-sort",this.#U)}hostDisconnected(){let e=this.#t;e.removeEventListener("pointerdown",this.#_),e.removeEventListener("pointerover",this.#k),e.removeEventListener("pointermove",this.#k),e.removeEventListener("pointerleave",this.#o),e.removeEventListener("dblclick",this.#D),e.removeEventListener("contextmenu",this.#N),e.removeEventListener("click",this.#O,!0),e.removeEventListener("click",this.#A),e.removeEventListener("dragstart",this.#R),e.removeEventListener("lg-bag-sort",this.#U),this.reset(),this.#M()}hostUpdated(){this.#r&&this.#B();let e=this.#s;if(e&&(!e.src.isConnected||!this.#e.entry(e.id,e.from))){this.#d(!1);return}this.#c&&!this.#c.src.isConnected&&this.#o();let t=this.#t.renderRoot.querySelector(".cmenu");if(!this.#g||!e||!t)return;this.#g=!1;let r=t.offsetWidth,i=t.offsetHeight;t.style.setProperty("left",`${Math.round(Math.max(8,Math.min(e.x,innerWidth-8-r)))}px`),t.style.setProperty("top",`${Math.round(Math.max(8,Math.min(e.y,innerHeight-8-i)))}px`),t.querySelector("button")?.focus()}reset(){this.#f(),this.#x(),this.#d(!1),this.#o(),this.#y=null,this.#L&&!this.#v&&(this.#v=this.#L,document.addEventListener("pointermove",this.#T,{passive:!0}))}#T=e=>{let t=this.#v;(!t||e.clientX!==t[0]||e.clientY!==t[1])&&this.#M()};#M(){this.#v&&(this.#v=null,document.removeEventListener("pointermove",this.#T))}#u(e,t=!1){for(let r of e.composedPath()){if(!(r instanceof HTMLElement))continue;if(r===this.#t)return null;let i=t?Number(r.dataset.tip):NaN;if(Number.isInteger(i)&&i>0)return{id:i,from:r.dataset.drag??"tip",src:r};let s=Number(r.dataset.id);if(r.dataset.drag&&Number.isInteger(s)&&s>0)return{id:s,from:r.dataset.drag,src:r}}return null}#S(e){let t=this.#e;return!t.busy(e.id)&&t.entry(e.id,e.from)?t.menu(e.id,e.from):[]}#_=e=>{if(this.#y=this.#u(e,!0)?.src??null,this.#o(),this.#b=!1,this.#$=e.pointerType==="touch",this.#$){this.#Q(e);return}if(e.button!==0||this.#n)return;let t=this.#u(e);!t||this.#e.busy(t.id)||!this.#e.plan(t.id,t.from)||(getSelection()?.removeAllRanges(),this.#n={...t,x0:e.clientX,y0:e.clientY,pid:e.pointerId},document.addEventListener("pointermove",this.#z),document.addEventListener("pointerup",this.#I),document.addEventListener("pointercancel",this.#C),window.addEventListener("keydown",this.#P,!0))};#k=e=>{if(e.pointerType!=="mouse")return;let t=this.#v;if(t&&e.clientX===t[0]&&e.clientY===t[1])return;this.#M(),this.#L=[e.clientX,e.clientY];let r=this.#u(e,!0),i=r?.src??null;if(!(i&&i===this.#c?.src&&!this.#r)){if(i!==this.#y)this.#y=null;else if(i){this.#o();return}if(!r||this.#r||this.#s||this.#e.carded?.(r.id)||!this.#e.entry(r.id,r.from)){this.#o();return}if(i!==this.#c?.src){if(this.#c=r,!this.#w.length){this.#w=[document,...this.#e.scrollRoots()];for(let s of this.#w)s.addEventListener("scroll",this.#o,!0)}this.#t.requestUpdate()}}};#o=()=>{for(let e of this.#w)e.removeEventListener("scroll",this.#o,!0);this.#w=[],this.#c&&(this.#c=null,this.#t.requestUpdate())};#R=e=>{this.#n&&e.preventDefault()};#z=e=>{let t=this.#n;if(!(!t||e.pointerId!==t.pid)){if(!this.#r){if(Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<ge)return;if(!this.#Y(t)){this.#f();return}}e.preventDefault(),this.#h=[e.clientX,e.clientY],this.#B(),this.#H(e.clientX,e.clientY)}};#I=e=>{let t=this.#n;if(!t||e.pointerId!==t.pid)return;if(!this.#r){this.#f();return}this.#H(e.clientX,e.clientY);let r=this.#i;this.#f(),this.#q(),r&&r.el!==t.src&&this.#e.drop(t.id,r,t.from)};#C=()=>{this.#f()};#P=e=>{e.key!=="Escape"||!this.#r||(e.stopPropagation(),e.preventDefault(),this.#f())};#Y(e){let t=this.#e.busy(e.id)?null:this.#e.plan(e.id,e.from);if(!t?.targets.length)return!1;this.#d(!1),this.#o(),this.#a=t.targets;for(let r of t.targets)r.el.setAttribute("data-drop","ok");e.src.setAttribute("data-dragging",""),this.#l=t.hosts;for(let r of this.#l)r.toggleAttribute("drag",!0);return this.#r={id:e.id,item:t.item},this.#t.requestUpdate(),!0}#H(e,t){let r=(s,a)=>{let n=s.el.getBoundingClientRect();return e>=n.left-a&&e<=n.right+a&&t>=n.top-a&&t<=n.bottom+a},i=this.#a.find(s=>r(s,0))??this.#a.find(s=>ye.has(s.to)&&r(s,xe))??null;i!==this.#i&&(this.#i?.el.setAttribute("data-drop","ok"),i?.el.setAttribute("data-drop","hover"),this.#i=i)}#B(){this.#t.renderRoot.querySelector(".dghost")?.style.setProperty("transform",`translate3d(${Math.round(this.#h[0]-C/2)}px, ${Math.round(this.#h[1]-C/2)}px, 0)`)}#f(){document.removeEventListener("pointermove",this.#z),document.removeEventListener("pointerup",this.#I),document.removeEventListener("pointercancel",this.#C),window.removeEventListener("keydown",this.#P,!0);for(let e of this.#a)e.el.removeAttribute("data-drop");for(let e of this.#l)e.removeAttribute("drag");this.#n?.src.removeAttribute("data-dragging"),this.#a=[],this.#l=[],this.#i=null,this.#n=null,this.#r&&(this.#r=null,this.#t.requestUpdate())}#q(e=0){this.#b=!0,Z(e).then(()=>{this.#b=!1})}#O=e=>{this.#b&&(this.#b=!1,e.stopPropagation(),e.preventDefault())};#A=e=>{let t=this.#u(e);t&&this.#e.pick(t.id,t.from,t.src)};#D=e=>{if(this.#$)return;let t=this.#u(e);t&&(e.preventDefault(),this.#e.busy(t.id)||this.#e.quick(t.id,t.from))};#U=e=>{let t=e.detail?.by;typeof t=="string"&&t&&this.#e.sort(t)};#N=e=>{let t=this.#u(e);if(!t||(e.preventDefault(),this.#$||this.#r||this.#e.busy(t.id)))return;let r=t.src.getBoundingClientRect(),i=e.clientX===0&&e.clientY===0;if(e.shiftKey&&!i&&this.#e.quick(t.id,t.from)){this.#d(!1),this.#o();return}let s=this.#S(t),a=this.#e.entry(t.id,t.from);if(!(!s.length||!a)){this.#d(!1),this.#o(),this.#s={...t,name:L(a.item)?.name??a.item,x:i?r.left:e.clientX,y:i?r.bottom:e.clientY,items:s},this.#g=!0,document.addEventListener("pointerdown",this.#G,!0),this.#m=[document,...this.#e.scrollRoots()];for(let n of this.#m)n.addEventListener("scroll",this.#E,!0);window.addEventListener("resize",this.#E),this.#t.requestUpdate()}};#E=()=>{this.#d(!1)};#G=e=>{let t=this.#t.renderRoot.querySelector(".cmenu");t&&!e.composedPath().includes(t)&&this.#d(!1)};#j(e){let t=e.relatedTarget;(!(t instanceof Node)||!e.currentTarget.contains(t))&&this.#d(!1)}#d(e){document.removeEventListener("pointerdown",this.#G,!0);for(let r of this.#m)r.removeEventListener("scroll",this.#E,!0);this.#m=[],window.removeEventListener("resize",this.#E);let t=this.#s;t&&(this.#s=null,this.#g=!1,this.#t.requestUpdate(),e&&t.src.isConnected&&t.src.focus())}#K(e){let t=this.#s;t&&(this.#d(!1),this.#e.choose(e,t.id,t.from,t.src))}#F(e){if(e.key==="Escape"){e.stopPropagation(),this.#d(!0);return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();let t=[...e.currentTarget.querySelectorAll("button")],r=this.#t.renderRoot,i=r instanceof ShadowRoot?r.activeElement:null,s=Math.max(0,t.findIndex(a=>a===i));t[(s+(e.key==="ArrowDown"?1:t.length-1))%t.length]?.focus()}#Q(e){if(this.#p)return;let t=this.#u(e);if(!t||!this.#S(t).length)return;let r=ee(we),i={...t,x0:e.clientX,y0:e.clientY,pid:e.pointerId,fired:!1,cancel:()=>{r.cancel()}};this.#p=i,document.addEventListener("pointermove",this.#X),document.addEventListener("pointerup",this.#V),document.addEventListener("pointercancel",this.#W),r.p.then(s=>{if(!(!s||this.#p!==i||i.fired)){if(!this.#S(i).length){this.#x();return}i.fired=!0,this.#o(),this.#e.card(i.id,i.from,i.src,!0)}})}#X=e=>{let t=this.#p;!t||e.pointerId!==t.pid||t.fired||Math.hypot(e.clientX-t.x0,e.clientY-t.y0)>=ge&&this.#x()};#V=e=>{let t=this.#p;!t||e.pointerId!==t.pid||(this.#x(),t.fired&&this.#q(be))};#W=()=>{this.#x()};#x(){document.removeEventListener("pointermove",this.#X),document.removeEventListener("pointerup",this.#V),document.removeEventListener("pointercancel",this.#W);let e=this.#p;this.#p=null,e&&!e.fired&&e.cancel()}render(){let e=this.#r,t=this.#s,r=this.#c,i=r?this.#e.entry(r.id,r.from):null,s=t?this.#e.menu(t.id,t.from):[],a=l=>{let b=s.find(x=>x.act===l.act);return b?!!b.disabled:!!l.disabled},n=r&&i?{id:r.id,item:i.item,enh:i.enh??0,place:i.worn?"worn":"bag",n:i.n??1}:null;return o`${e?o`<lg-item-art class="dghost" item=${e.item} size=${C} aria-hidden="true"></lg-item-art>`:d}
      ${t?o`<div class="cmenu" role="menu" aria-label=${t.name} @keydown=${l=>{this.#F(l)}}
        @focusout=${l=>{this.#j(l)}} @pointerdown=${l=>{l.preventDefault()}}>
        ${t.items.map(l=>o`<button type="button" role="menuitem" aria-disabled=${a(l)?"true":d} @click=${()=>{this.#K(l.act)}}>${l.label}</button>`)}
      </div>`:d}
      <lg-item-tip .entry=${n} .anchor=${n?r?.src??null:null}></lg-item-tip>`}};u();g();m();var $e=new Set([...z.left,...z.right]);function Ne(p){let e=L(p)?.slot??"";return $e.has(e)?e:null}function Ge(p,e,t={}){let r=[...e];return t.equip!==!1&&(p.worn?r.push({act:"unequip",label:"Снять"}):p.wear&&r.push({act:"equip",label:"Надеть"})),r.push({act:"info",label:"Подробнее"}),r}u();g();m();function je(p,e,t=!1){return(p?.cellEls()??[]).filter(r=>!t||r.classList.contains("empty")).map(r=>({el:r,to:e,cell:Number(r.dataset.cell)}))}u();g();m();var ke=new Set(["rare","epic","legendary"]),Ee=30,Le=K`<svg viewBox="0 0 16 26"><path class="rb" d="M2 0h12v24l-6-5-6 5z"/><path class="rl" d="M5 2v12"/></svg>`,G=class extends w{static properties={hero:{attribute:!1},size:{type:Number},lamp:{type:String},pick:{type:Boolean},opened:{type:Number},pending:{attribute:!1},away:{attribute:!1},dur:{attribute:!1},paused:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},mode:{type:String,reflect:!0},_items:{state:!0}};static styles=[w.styles,y`
    :host { display: block; container-type: inline-size; --sw: 124px; --sh: 86px; --art: 34px; --gap: 16px; }
    /* 05.12 (правки стримера): слоты ближе к герою на 15 px, потом четырежды на 5 px дальше - зазор 22 → 27; узко (экран ~1440) - 16:
       шире слоты сжимаются меньше 110 px старого окна */
    @container (min-width: 540px) { .doll { --sw: 156px; --sh: 96px; --art: 46px; --gap: 27px; } }
    .doll { display: grid; grid-template-columns: minmax(0, var(--sw)) var(--figw) minmax(0, var(--sw)); justify-content: center; gap: 0 var(--gap);
      align-items: start; }
    .side { display: grid; gap: 10px; align-content: start; }
    /* 08.12 (окно «Облик», раскладка старой игры): строка над головой (шапка) - по центру над героем; по бокам - на уровне лица */
    /* поверх рисунка, места не занимает: герой при переключении «Снаряжение / Облик» стоит на том же месте (правка стримера 08.12) */
    .top { position: absolute; top: 0; left: 50%; z-index: 5; width: min(200px, 100%); transform: translateX(-50%); }
    :host([mode="look"]:not([compact])) .side { margin-top: 70px; }
    /* 05.12 (правки стримера): слоты ниже на 25 + 25 px - вровень с крупным героем (телефон - как было) */
    :host(:not([compact])) .side { margin-top: 50px; }
    :host(:not([compact])) .side { gap: var(--gw-side-gap, 10px); }   /* 07.12 (Чёртики): щель между слотами - место под крючок */
    .slot { position: relative; }
    .card { position: relative; box-sizing: border-box; display: grid; grid-template-rows: auto auto auto; justify-items: center; align-content: start;
      gap: 2px; width: 100%; min-height: var(--sh); padding: 4px 5px 5px; text-align: center;
      border: var(--gw-cell-bw, 3px) solid color-mix(in srgb, var(--rc) var(--gw-slot-mix, 100%), var(--gw-slot-mix-to, rgb(0, 0, 0)));
      border-radius: var(--gw-slot-r, var(--gw-rc)); background: var(--gw-slot, var(--gw-soft));
      box-shadow: var(--gw-slot-sh, 0 0 #0000), 0 var(--gw-slot-drop, 3px) 0 color-mix(in srgb, var(--rc) var(--gw-slot-drop-mix, 100%), var(--gw-slot-mix-to, rgb(0, 0, 0)));
      color: var(--gw-ink); font: inherit; }
    /* 07.12: ручки слота - фон (--gw-slot), тени внутри (--gw-slot-sh), доля цвета редкости в рамке и в тени под карточкой (--gw-slot-mix,
       --gw-slot-drop-mix: остальное - --gw-slot-mix-to), высота тени (--gw-slot-drop). Цвет редкости (--rc) задаётся на слоте - смешивать его
       можно только здесь, не в gst.css (там --rc ещё нет) */
    .slot { --rc: var(--gw-r-common); }
    /* 07.12 (Чёртики): над слотом - крючок-вешалка (--gw-slot-hook - картинка фона 26×22; пусто - нет), форма карточки - --gw-slot-r */
    .slot::before { content: ""; position: absolute; left: 50%; top: -24px; z-index: 2; width: 26px; height: 22px; margin-left: -13px; background: var(--gw-slot-hook, none);
      pointer-events: none; }
    :host([compact]) .slot::before { display: none; }
    .r-uncommon { --rc: var(--gw-r-uncommon); }
    .r-rare { --rc: var(--gw-r-rare); }
    .r-epic { --rc: var(--gw-r-epic); }
    .r-legendary { --rc: var(--gw-r-legendary); }
    /* 07.12: подпись слота - ручки стиля (Обезьяны: наклейка-скотч на верхнем краю карточки) */
    .sl { margin-top: var(--gw-sl-y, 0); padding: var(--gw-sl-pad, 0); background: var(--gw-sl, none); clip-path: var(--gw-sl-clip, none); rotate: var(--gw-sl-tilt, 0deg);
      font: var(--gw-hdw, 400) var(--gw-sl-size, 11px)/1.2 var(--gw-hd); text-transform: uppercase; letter-spacing: var(--gw-sl-ls, .08em); color: var(--gw-on-sl, var(--gw-mute)); }
    .nm { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.3em; max-width: 100%;
      font: 700 12px/1.15 var(--gw-tx); color: var(--rc); overflow-wrap: anywhere; }
    .card lg-item-art, .card lg-icon { pointer-events: none; }
    /* картинка слота - по ширине куклы (container query, без скрипта): 46 или 34 px; размер lg-item-art стоит на хозяине (CSSOM) - важнее него */
    .card lg-item-art { --lg-art-size: var(--art) !important; }
    .card lg-icon { --lg-icon-size: var(--art); }
    .empty .card { border: var(--gw-slot-empty-bd, 2px dashed var(--gw-sep)); background: var(--gw-slot-empty, color-mix(in srgb, var(--gw-chip) 45%, transparent)); box-shadow: none; }
    .empty lg-icon { opacity: .55; color: var(--gw-mute); }
    .empty .nm { color: var(--gw-mute); font-weight: 400; }
    /* 10.12 (окно «Наковальня»): вещь «переехала» на наковальню - слот пустой (пунктир) с подписью; только вид */
    :host([compact]) .gone lg-icon { display: none; }   /* узкая кукла (62 px): иконка и подпись вместе не влезают - остаётся подпись */
    :host([compact]) .gone .away { font-size: 10px; }
    .empty .away { max-width: 100%; min-height: 2.3em; color: var(--gw-mute); font: 400 11px/1.15 var(--gw-tx); overflow-wrap: anywhere; }
    button.card { cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    button.card:active { transform: var(--gw-press); }
    button.card[aria-expanded="true"] { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    button.card[aria-busy="true"] { opacity: .5; cursor: progress; }
    button.card[data-dragging] { opacity: .35; }
    /* перетаскивание (next/ui/bag/items.ts): слот-цель - пунктир, под указателем - сплошная рамка и чуть крупнее */
    .slot[data-drop="ok"] .card { outline: 3px dashed var(--gw-focus); outline-offset: 2px; }
    /* 05.12 (правка стримера): тянут вещь - слот, куда её можно надеть, подсвечен, остальные тусклее */
    .card { transition: opacity .15s; }
    :host([drag]) .slot:not([data-drop]) .card { opacity: .35; }
    :host([drag]) .slot[data-drop] .card { background: color-mix(in srgb, var(--gw-focus) 22%, var(--gw-soft)); }
    .slot[data-drop="hover"] .card { outline: 3px solid var(--gw-focus); outline-offset: 2px; transform: scale(1.05); }
    /* 05.12 (правка стримера): заточка - внутри ячейки, в левом углу (не выходит за край окна) */
    .en { position: absolute; left: 3px; top: 3px; z-index: 1; min-width: 24px; padding: 1px 5px; text-align: center; pointer-events: none;
      border: var(--gw-en-bd, 2px solid var(--gw-line)); border-radius: var(--gw-rt); background: var(--gw-en, var(--gw-acc)); color: var(--gw-on-en, var(--gw-on-acc));
      font: var(--gw-hdw, 400) 11px/1.2 var(--gw-hd); }
    /* ленточка редкости (05.12, правка стримера: как в старом окне, herogw.js RIB): закладка цветом редкости с контуром и светлой полоской */
    .rib { position: absolute; right: 8px; top: -3px; z-index: 1; width: 13px; height: 21px; pointer-events: none; }
    .rib svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .rib .rb { fill: var(--rc); stroke: var(--gw-line); stroke-width: 2; stroke-linejoin: round; }
    .rib .rl { stroke: rgba(255, 255, 255, .6); stroke-width: 2; stroke-linecap: round; }
    :host([compact]) .rib { width: 10px; height: 16px; right: 4px; }
    /* 10.12 (окно «Кузня», «Починка»): полоска прочности внизу слота - поверх карточки, длина - transform */
    .dur { position: absolute; left: 8px; right: 8px; bottom: 6px; z-index: 1; height: 6px; border: 1px solid var(--gw-line); border-radius: 999px;
      background: var(--gw-card); overflow: hidden; pointer-events: none; }
    .dur i { display: block; height: 100%; background: var(--gw-acc); transform-origin: left; }
    .dur.low i { background: var(--gw-bad); }
    :host([compact]) .dur { left: 5px; right: 5px; bottom: 4px; height: 5px; }
    .fig { --fpt: 7px; position: relative; display: grid; justify-items: center; align-content: start; padding-top: var(--fpt); }
    @container (min-width: 540px) { .fig { --fpt: 24px; } }
    /* 09.12 (правка стримера: правые стрелки строк облика нажимались не целиком): рисунок героя - поверх подиума, но мимо нажатий - его
       прямоугольник шире фигуры и закрывал стрелки строк слева (нажатий у рисунка нет) */
    .fig lg-hero-art { position: relative; z-index: 2; margin: 0 calc((var(--figw) - var(--artw)) / 2); pointer-events: none; }
    /* 07.12 (макеты стилей): свет над героем - ручки стиля: луч (--gw-beam, форма --gw-beam-clip) и пятно света на постаменте (--gw-pool);
       лампа и предмет у постамента - картинки стиля x-lamp и x-peel (у стиля без них - пусто) */
    .fig::before { content: ""; position: absolute; left: 50%; top: 16px; z-index: 0; width: calc(var(--figw) * 1.8); height: calc(var(--fpt) + var(--arth) * .84);
      transform: translateX(-50%); background: var(--gw-beam, none); clip-path: var(--gw-beam-clip, none); pointer-events: none; }
    .fig::after { content: ""; position: absolute; left: -30px; right: -30px; top: calc(var(--fpt) + var(--arth) * .72); z-index: 0; height: 60px;
      background: var(--gw-pool, none); pointer-events: none; }
    /* 07.12: место, размер, слой, наклон и точка наклона лампы (фонарь 42 Братух за героем, факел Уга-Буги слева, апсида с жаровнями Легиона) - ручки
       --gw-lamp-x|y|ml|w|h|z|tilt|o; предмет у постамента - --gw-peel-r|b|w|h|tilt; пусто - как раньше */
    .lamp { position: absolute; left: var(--gw-lamp-x, 50%); top: var(--gw-lamp-y, -14px); z-index: var(--gw-lamp-z, 3); --lg-icon-w: var(--gw-lamp-w, 44px);
      --lg-icon-h: var(--gw-lamp-h, 72px); margin-left: var(--gw-lamp-ml, -22px); rotate: var(--gw-lamp-tilt, 4deg); transform-origin: var(--gw-lamp-o, top center); pointer-events: none; }
    .peel { position: absolute; right: calc(var(--gw-peel-r, -34px) - var(--gw-peel-col, 0) * (var(--gap) + var(--sw))); bottom: var(--gw-peel-b, 2px); z-index: 3; --lg-icon-w: var(--gw-peel-w, 60px); --lg-icon-h: var(--gw-peel-h, 40px);
      rotate: var(--gw-peel-tilt, -6deg); pointer-events: none; }   /* 07.12 (Чёртики): каменка 150×130 в углу - ручки --gw-peel-r|b|w|h|tilt */
    /* 11.12 (Чёртики, правка стримера: на ПК 1600-1920 каменка резалась правым краем панели): --gw-peel-col: 1 - отсчёт right от правого края
       колонки слотов, а не от героя (каменка под слотом «Щит», внутри куклы при любой ширине панели); нет - как раньше (0) */
    /* 10.12 (правка перед показом «Кузни»): кукла боковой панели (атрибут side - «Наковальня», «Кузня»; окно «Герой» - без него, вид прежний) уже
       540 px - предмет у постамента не налезает на слоты: свои ручки --gw-peel-nr|nb|nw|nh (нет - как у широкой); каменка Чёртиков (150 px справа
       за постаментом) там - маленькая у края постамента */
    /* 11.12 (Чёртики, окно «Герой»): кукла окна уже 540 px на ПК 1366-1440 - каменка была шире слотов и резалась краем панели, полок налезал на колонку
       слотов; без side - только когда стиль сам просит (--gw-peel-nr...: у Чёртиков; --gw-ped-slack: 0px - подиум не шире щели между колонками) */
    @container (max-width: 539px) {
      .peel { right: var(--gw-peel-nr, var(--gw-peel-r, -34px)); bottom: var(--gw-peel-nb, var(--gw-peel-b, 2px));
        --lg-icon-w: var(--gw-peel-nw, var(--gw-peel-w, 60px)); --lg-icon-h: var(--gw-peel-nh, var(--gw-peel-h, 40px)); }
    }
    :host([compact]) .lamp, :host([compact]) .peel { display: none; }
    /* телефон (старое окно, режим «p»): слоты - квадраты 62 px с картинкой, без подписей; колонки 62 | герой | 62 */
    :host([compact]) .doll { --art: 46px; grid-template-columns: 62px minmax(0, 1fr) 62px; gap: 0 8px; max-width: 360px; margin: 0 auto; }
    :host([compact]) .card { height: 62px; min-height: 62px; padding: 4px; align-content: center; grid-template-rows: auto; }
    :host([compact]) .card .sl, :host([compact]) .card .nm { display: none; }
    /* 10.12 (правка стримера): у заточенной вещи «+N» в углу не налезает на подпись слота - подпись сдвинута вправо на ширину значка */
    .slot:has(> .en) .card .sl { margin-inline-start: 30px; }
    /* 05.12 (правки стримера): подиум на 5 + 5 px выше; 07.12: ширина - ручки стиля: доля ширины героя --gw-ped-k и предел --gw-ped-max (грядка Овощей шире героя);
       опустить подставку - --gw-ped-lift (алтарь Легиона - герой стоит на верхней плите; имя - как у 42 Братух) */
    .ped { position: relative; z-index: 1; margin-top: calc(var(--figw) * -.2 - 10px + var(--gw-ped-lift, 0px)); --pw: min(calc(var(--figw) * var(--gw-ped-k, 1.12)), var(--gw-ped-max, 230px)); --lg-icon-w: var(--pw); --lg-icon-h: calc(var(--pw) * 84 / 220);
      pointer-events: none; }
    /* 10.12 (правка перед показом «Кузни»: полок Чёртиков с полотенцем налезал на слот «Щит» - «пусто» резалось): узкая кукла боковой панели (side)
       не на телефоне - подиум не шире промежутка между колонками слотов (герой + две щели) */
    @container (max-width: 539px) {
      :host([side]:not([compact])) .ped { --pw: min(calc(var(--figw) * var(--gw-ped-k, 1.12)), var(--gw-ped-max, 230px), calc(var(--figw) + 2 * var(--gap))); }
      :host(:not([side]):not([compact])) .ped { --pw: min(calc(var(--figw) * var(--gw-ped-k, 1.12)), var(--gw-ped-max, 230px), calc(var(--figw) + 2 * var(--gap) + var(--gw-ped-slack, 9999px))); }
    }
  `];constructor(){super(),this.hero=null,this.size=210,this.lamp="x-lamp",this.pick=!1,this.opened=0,this.pending=[],this.away=[],this.dur={},this.paused=!1,this.compact=!1,this.mode="gear",this._items=null}willUpdate(e){super.willUpdate(e),e.has("size")&&(this.style.setProperty("--figw",`${Math.round(this.size*2/3)}px`),this.style.setProperty("--artw",`${this.size}px`),this.style.setProperty("--arth",`${Math.round(this.size*U.h/U.w)}px`)),this._items||R().then(t=>{t&&(this._items=t)})}slotEl(e){return this.renderRoot.querySelector(`.slot[data-slot="${e}"]`)}#t(e,t){let r=e.currentTarget;this.dispatchEvent(new CustomEvent("lg-item-pick",{detail:{id:t,anchor:r},bubbles:!0,composed:!0}))}#e(e){let t=this.hero?.gear[e];if(t&&this.away.includes(t.id))return o`<div class="slot empty gone" data-slot=${e}><div class="card">
        <span class="sl">${H[e]}</span><lg-icon set="hero" name=${`slot-${e}`}></lg-icon><span class="away">на наковальне</span></div></div>`;if(!t)return o`<div class="slot empty" data-slot=${e}><div class="card">
        <span class="sl">${H[e]}</span><lg-icon set="hero" name=${`slot-${e}`}></lg-icon><span class="nm">пусто</span></div></div>`;let r=L(t.item),i=Q(r?.rarity),s=r?.name??t.item,a=o`<span class="sl">${H[e]}</span><lg-item-art item=${t.item} size="46"></lg-item-art><span class="nm">${s}</span>`,n=this.pick?o`<button type="button" class="card" data-id=${t.id} data-drag="worn" aria-busy=${this.pending.includes(t.id)?"true":d}
          aria-label=${`${H[e]}: ${s}${t.enh>0?`, +${t.enh}`:""}`} aria-haspopup="dialog"
          aria-expanded=${this.opened===t.id?"true":"false"} @click=${l=>{this.#t(l,t.id)}}>${a}</button>`:o`<div class="card">${a}</div>`;return o`<div class=${`slot r-${i}`} data-slot=${e}>
      ${n}${t.enh>0?o`<b class="en" aria-hidden="true">+${t.enh}</b>`:d}${this.#r(t.id)}${ke.has(i)?o`<i class="rib" aria-hidden="true">${Le}</i>`:d}</div>`}#r(e){let t=this.dur[e];if(t===void 0)return d;let r=Math.max(0,Math.min($,t))/$;return o`<span class=${t<=Ee?"dur low":"dur"} title=${`Прочность ${t} / ${$}`} aria-hidden="true"><i ${O(i=>{i instanceof HTMLElement&&(i.style.transform=`scaleX(${r})`)})}></i></span>`}render(){return o`<div class="doll">
      <div class="side" data-side="left">${this.mode==="look"?o`<slot name="l"></slot>`:z.left.map(e=>this.#e(e))}</div>
      <div class="fig">
        ${this.mode==="look"?o`<div class="top"><slot name="t"></slot></div>`:d}
        <lg-icon class="lamp" set="hero" name=${this.lamp}></lg-icon>
        <lg-hero-art .hero=${this.hero} .pose=${this.mode==="look"?"wave":"battle"} size=${this.size} ?paused=${this.paused}></lg-hero-art>
        <lg-icon class="ped" set="hero" name="ped"></lg-icon>
        <lg-icon class="peel" set="hero" name="x-peel"></lg-icon>
      </div>
      <div class="side" data-side="right">${this.mode==="look"?o`<slot name="r"></slot>`:z.right.map(e=>this.#e(e))}</div>
    </div>`}};customElements.get("lg-hero-doll")||customElements.define("lg-hero-doll",G);u();g();m();u();g();m();u();g();m();var ve=(p,e,t)=>{let r=new Map;for(let i=e;i<=t;i++)r.set(p[i],i);return r},X=ie(class extends oe{constructor(p){if(super(p),p.type!==re.CHILD)throw Error("repeat() can only be used in text expressions")}dt(p,e,t){let r;t===void 0?t=e:e!==void 0&&(r=e);let i=[],s=[],a=0;for(let n of p)i[a]=r?r(n,a):a,s[a]=t(n,a),a++;return{values:s,keys:i}}render(p,e,t){return this.dt(p,e,t).values}update(p,[e,t,r]){let i=se(p),{values:s,keys:a}=this.dt(e,t,r);if(!Array.isArray(i))return this.ut=a,s;let n=this.ut??=[],l=[],b,x,c=0,v=i.length-1,h=0,f=s.length-1;for(;c<=v&&h<=f;)if(i[c]===null)c++;else if(i[v]===null)v--;else if(n[c]===a[h])l[h]=M(i[c],s[h]),c++,h++;else if(n[v]===a[f])l[f]=M(i[v],s[f]),v--,f--;else if(n[c]===a[f])l[f]=M(i[c],s[f]),I(p,l[f+1],i[c]),c++,f--;else if(n[v]===a[h])l[h]=M(i[v],s[h]),I(p,i[c],i[v]),v--,h++;else if(b===void 0&&(b=ve(a,h,f),x=ve(n,c,v)),b.has(n[c]))if(b.has(n[v])){let E=x.get(a[h]),A=E!==void 0?i[E]:null;if(A===null){let j=I(p,i[c]);M(j,s[h]),l[h]=j}else l[h]=M(A,s[h]),I(p,i[c],A),i[E]=null;h++}else q(i[v]),v--;else q(i[c]),c++;for(;h<=f;){let E=I(p,l[f+1]);M(E,s[h]),l[h++]=E}for(;c<=v;){let E=i[c++];E!==null&&q(E)}return this.ut=a,ne(p,l),F}});var Me="(max-width: 480px)",Se=96,Te=76,_e=new Set(["weapon","shield","armor","helmet","trinket"]),V=class extends w{static properties={bag:{attribute:!1},opened:{type:Number},pending:{attribute:!1},away:{attribute:!1},awayText:{type:String,attribute:"away-text"},prices:{attribute:!1},dur:{attribute:!1},note:{type:String},partMark:{type:Boolean,attribute:"part-mark"},_fold:{state:!0},_tab:{state:!0},_cls:{state:!0},_items:{state:!0},_narrow:{state:!0},partShort:{type:String,attribute:"part-short"}};static styles=[w.styles,y`
    /* 10.12: сумка в чужом окне (наковальня) - без «Рудной сумки», «Выбросить» и подсказки управления окна «Герой» (атрибут simple) */
    :host([simple]) .ore, :host([simple]) .drop, :host([simple]) .hint { display: none; }
    :host { display: grid; gap: 10px; align-content: start; min-width: 0; container-type: inline-size; --bn: 5; }
    @container (min-width: 500px) { .grid { --bn: 6; } }
    .head { display: flex; align-items: center; gap: 8px 12px; margin-bottom: 6px; }
    h3 { margin: 0; font: var(--gw-hdw, 400) var(--gw-bag-fs, 20px)/1.2 var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }   /* 07.12 (Уга-Буги): размер --gw-bag-fs, обводка --gw-hd-stroke */
    /* 07.12: «свернуть» - малая кнопка стиля (как «Весь журнал»), круглая */
    .fold { flex: none; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; margin-right: auto; cursor: pointer;
      border: var(--gw-sbtn-bd, 2px solid var(--gw-line)); border-radius: var(--gw-fold-r, 50%); background: var(--gw-sbtn, var(--gw-card)); box-shadow: var(--gw-sbtn-sh, none);
      color: var(--gw-on-sbtn, var(--gw-ink)); clip-path: var(--gw-key-clip, none); }   /* 07.12 (Легион): форма - --gw-fold-r и срез --gw-key-clip */
    .fold::before { content: ""; width: 7px; height: 7px; margin-top: -3px; border: solid currentColor; border-width: 0 2.5px 2.5px 0; transform: rotate(45deg); }
    .fold[aria-expanded="false"]::before { margin: 0 0 0 -3px; transform: rotate(-45deg); }
    .cnt { color: var(--gw-mute); font-size: 14px; text-align: right; }
    .cnt b { font: var(--gw-hdw, 400) 14px/1.2 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); }   /* 07.12: шрифт чисел - --gw-num */
    .tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .tools .lb { font: 700 13px/1.2 var(--gw-tx); color: var(--gw-mute); }
    .tools .sort { margin-left: auto; }
    /* 10.12 (правка стримера: списки над сумкой велики, на телефоне - в две строки): «Класс», список класса и «Упорядочить» - одной строкой,
       ниже и мельче (32 px, 14 px; узко - 13 px); не влезают - текст списка обрезается, а не переносится строка */
    :host { grid-template-columns: minmax(0, 1fr); }   /* строка списков не раздвигает сумку шире панели (узкий экран) */
    .tools { flex-wrap: nowrap; gap: 6px; }
    .tools .lb { flex: none; white-space: nowrap; }
    .tools select { flex: 0 1 auto; min-width: 0; min-height: 32px; padding: 2px 26px 2px 10px; font-size: 14px; text-overflow: ellipsis; box-shadow: var(--gw-dd-sh, 0 2px 0 var(--gw-line));
      background-position: right 15px top 50%, right 10px top 50%, 0 0; }
    @media (max-width: 480px) { .tools .lb { display: none; } }   /* «Класс» понятен из «Все классы» */
    /* список - кнопкой стиля игры (как .hw-dd старого окна); раскрытый список - системный */
    /* 07.12: рамка, тень, фон и цвет стрелки списка - ручки стиля */
    select { appearance: none; -webkit-appearance: none; min-height: 40px; min-width: 0; padding: 4px 32px 4px 14px; cursor: pointer;
      border: var(--gw-dd-bd, 2px solid var(--gw-line)); border-radius: var(--gw-rt); box-shadow: var(--gw-dd-sh, 0 3px 0 var(--gw-line));
      background: linear-gradient(45deg, transparent 50%, var(--gw-dd-arrow, currentColor) 50%) right 18px top 50% / 6px 6px no-repeat,
        linear-gradient(-45deg, transparent 50%, var(--gw-dd-arrow, currentColor) 50%) right 13px top 50% / 6px 6px no-repeat, var(--gw-dd, var(--gw-card));
      color: var(--gw-ink); font: var(--gw-dd-font, var(--gw-btw, 400) 16px/1.2 var(--gw-bt)); }   /* 07.12 (Уга-Буги): шрифт списка - --gw-dd-font; 08.12 (стример): 14 → 16 px */
    select.on { background-color: var(--gw-hi); color: var(--gw-on-hi); }
    select:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    select option { background: var(--gw-card); color: var(--gw-ink); font-size: 16px; }   /* 08.12 (стример): раскрытый список - тоже крупнее */
    /* 07.12: вкладки сумки - ручки стиля (Обезьяны: овальные наклейки с пунктиром, выбранная жёлтая с кольцом и наклоном) */
    .chips { display: flex; flex-wrap: wrap; gap: var(--gw-chips-gap, 4px); padding-left: 3px; }
    .chips button { display: inline-flex; align-items: center; gap: 4px; min-height: var(--gw-chips-h, 32px); padding: 2px var(--gw-chips-px, 10px); cursor: pointer;
      border: var(--gw-chips-bd, 2px solid var(--gw-line)); border-radius: var(--gw-chips-r, var(--gw-rt)); background: var(--gw-chips-pat, none), var(--gw-key, var(--gw-chip));   /* 07.12: узор --gw-chips-pat (Чёртики), клавиша --gw-key (42 Братухи) */ box-shadow: var(--gw-key-sh, none); color: var(--gw-ink);
      font: var(--gw-chips-font, 700 13px/1 var(--gw-tx)); clip-path: var(--gw-key-clip, none); }   /* 07.12 (Легион): плитки, как у переключателей */
    .chips button[aria-selected="true"] { background: var(--gw-sel-pat, none), var(--gw-key-on, var(--gw-sel));   /* 07.12: узор выбранного (Чёртики), клавиша 42 Братух */
      color: var(--gw-on-sel); border-color: var(--gw-chips-sel-line, var(--gw-line));
      box-shadow: var(--gw-chips-sel-sh, var(--gw-key-on-sh, none)); rotate: var(--gw-chips-sel-tilt, 0deg); }
    .chips small { font-size: 11px; opacity: .8; }
    .chips lg-icon { --lg-icon-size: 20px; }
    /* 08.12 (правка стримера): нажал между ячейками и потянул - выделялась вся сетка, и вещи переставали перетаскиваться: щели тоже без выделения */
    /* 11.12 (правка стримера: справа от сетки пусто): колонки - на всю ширину сумки, клетка не больше 96 px (шире - сетка по центру), не меньше
       прежней; содержимое клетки (рисунок, номер, «+N», число, полоска, плашка) - крупнее вместе с ней: zoom --cz (#zoom; цена - своим размером) */
    .grid { display: grid; grid-template-columns: repeat(var(--bn), minmax(0, ${Se}px)); justify-content: center; gap: 8px; padding: 4px 0 2px; user-select: none; -webkit-user-select: none; }
    /* 07.12: ячейки - ручки стиля: пустая (рамка, фон, прозрачность), с вещью (фон, толщина рамки, тень; --cl - цвет рамки: у обычной
       вещи стиль может дать свой --gw-cell-common, у редкости выше - её цвет); 07.12: форма ячейки - --gw-cell-r (Овощи - лунка) */
    .cell { position: relative; display: grid; place-items: center; aspect-ratio: 1; min-width: 44px; padding: 0; border-radius: var(--gw-cell-r, var(--gw-rc));
      border: var(--gw-cell-empty-bd, 2px dashed var(--gw-sep)); background: var(--gw-cell-empty, color-mix(in srgb, var(--gw-chip) 35%, transparent));
      opacity: var(--gw-cell-empty-op, 1); }
    button.cell { --rc: var(--gw-r-common); --cl: var(--gw-cell-common, var(--rc)); cursor: pointer; border: var(--gw-cell-bw, 3px) solid var(--cl); opacity: 1;
      background: var(--gw-cell, var(--gw-soft)); box-shadow: var(--gw-cell-sh, 0 3px 0 var(--rc));
      color: inherit; font: inherit; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    button.cell.r-uncommon { --rc: var(--gw-r-uncommon); --cl: var(--rc); }
    button.cell.r-rare { --rc: var(--gw-r-rare); --cl: var(--rc); }
    button.cell.r-epic { --rc: var(--gw-r-epic); --cl: var(--rc); }
    button.cell.r-legendary { --rc: var(--gw-r-legendary); --cl: var(--rc); }
    button.cell[aria-expanded="true"] { outline: 3px solid var(--gw-focus); outline-offset: 1px; }
    button.cell:active { transform: var(--gw-press); }
    /* 07.12 (Чёртики): ушки ячейки (шайка) - полоса за ячейкой по бокам, --gw-cell-ears - её фон; пусто - нет */
    .cell::before { content: ""; position: absolute; left: -6px; right: -6px; top: 50%; height: 12px; margin-top: -6px; z-index: -1; border-radius: 3px;
      background: var(--gw-cell-ears, none); pointer-events: none; }
    .grid { isolation: isolate; }
    .cell > :not(.pr) { zoom: var(--cz, 1); }
    button.cell[aria-busy="true"] { opacity: .5; cursor: progress; }
    button.cell[data-dragging] { opacity: .35; }
    .cell lg-item-art { pointer-events: none; }
    /* 10.12 (окно лавки): цена скупки - под клеткой (ряды сетки раздвинуты, атрибут priced), прочность - полоской внизу клетки, подсказка под шапкой */
    :host([priced]) .grid { row-gap: 24px; }   /* под клеткой - цена одной строкой (две старшие монеты, lg-coins parts=2) */
    /* 11.12 (правка стримера: монеты мелкие): число 13 px, значок 13 px, промежутки уже; место - клетка и по 3 px щели (между ценами соседей - не меньше 2 px),
       не влезли две старшие монеты - старшая (lg-coins fit) */
    .cell .pr { position: absolute; left: calc(-3px - var(--gw-cell-bw, 3px)); right: calc(-3px - var(--gw-cell-bw, 3px)); max-width: none; top: calc(100% + 4px); justify-content: center; overflow: hidden; --lg-coin-size: 13px; --lg-coin-gap: 3px; --lg-coin-igap: 2px; font: 700 13px/1.05 var(--gw-tx); color: var(--gw-ink); pointer-events: none; }
    .cell .dur { position: absolute; left: 6px; right: 6px; bottom: 4px; height: 5px; border: 1px solid var(--gw-line); border-radius: 999px; background: var(--gw-card); overflow: hidden; pointer-events: none; }
    .cell .dur i { display: block; height: 100%; background: var(--gw-acc); transform-origin: left; }
    .cell .dur.low i { background: var(--gw-bad); }
    /* часть стопки ушла (окно лавки: «в продаже 5») - плашка сверху клетки, в углу - остаток */
    .cell .part { position: absolute; left: 2px; right: 2px; top: 2px; padding: 1px 2px; border-radius: 6px; background: var(--gw-acc); color: var(--gw-on-acc);
      font: 800 9px/1.2 var(--gw-tx); letter-spacing: -.02em; text-align: center; white-space: nowrap; overflow: hidden; pointer-events: none; }
    .note { margin: -4px 0 2px; color: var(--gw-acc); font: 700 13px/1.35 var(--gw-tx); }
    /* 10.12 (окно «Наковальня»): вещь «переехала» на наковальню - пустая клетка (пунктир) с подписью */
    .cell .away { padding: 0 3px; text-align: center; color: var(--gw-mute); font: 400 10px/1.15 var(--gw-tx); overflow-wrap: anywhere; pointer-events: none; }
    .cell .no { position: absolute; right: 3px; top: 2px; font: 800 10px/1 var(--gw-tx); color: var(--gw-mute); pointer-events: none; }
    .cell .en { position: absolute; left: 3px; top: 3px; min-width: 24px; padding: 1px 5px; text-align: center; pointer-events: none;
      border: var(--gw-en-bd, 2px solid var(--gw-line)); border-radius: var(--gw-rt); background: var(--gw-en, var(--gw-acc)); color: var(--gw-on-en, var(--gw-on-acc));
      font: var(--gw-hdw, 400) 11px/1.2 var(--gw-hd); }
    /* число в стопке - ручки стиля (Обезьяны: рваный скотч) */
    .cell .n { position: absolute; right: 2px; bottom: 2px; padding: 2px 4px; border-radius: 6px; pointer-events: none; clip-path: var(--gw-n-clip, none);
      background: var(--gw-n, var(--gw-toast)); color: var(--gw-on-n, var(--gw-on-toast)); font: var(--gw-n-font, 800 11px/1 var(--gw-tx)); }
    /* перетаскивание (next/ui/bag/items.ts): цель - пунктир, под указателем - сплошная рамка */
    .grid[data-drop="ok"], .drop[data-drop="ok"], .head[data-drop="ok"] { outline: 3px dashed var(--gw-focus); outline-offset: 2px; }
    /* 05.12 (правка стримера): тянут вещь - куда можно положить, подсвечено, остальное тусклее: сумка не цель - её ячейки тусклее;
       сумка цель (снять с куклы) - пустые ячейки подсвечены */
    .cell { transition: opacity .15s; }
    :host([drag]) .grid:not([data-drop]) .cell:not([data-dragging]):not([data-drop]) { opacity: .35; }
    /* 05.12 (правка стримера: подсвечивать только слот героя): переложить - обведена лишь ячейка под указателем, без подсветки остальных */
    .cell[data-drop="hover"] { outline: 3px solid var(--gw-focus); outline-offset: 1px; }
    :host([drag]) .grid[data-drop] .cell.empty { background: color-mix(in srgb, var(--gw-focus) 22%, transparent); }
    .grid[data-drop="hover"], .drop[data-drop="hover"], .head[data-drop="hover"] { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .drop[data-drop="hover"] { transform: scale(1.03); }
    .ore { margin-top: 10px; padding: 8px; border: var(--gw-soonbox-bd, 2px dashed var(--gw-sep)); border-radius: var(--gw-rc); background: var(--gw-soonbox, none); }
    .ore .oh { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 12px; color: var(--gw-ore-ink, var(--gw-ink)); font: 700 13px/1.2 var(--gw-tx); }
    .ore .oh > span:first-child { flex: 1; display: flex; align-items: center; gap: 8px; }
    .ore .oh lg-icon { --lg-icon-size: 20px; }
    /* 10.12 (Шахта): рудная сумка - свои ячейки (не перетаскиваются: руда только из шахты), закрыта - строка, где купить */
    .ore .grid { padding: 4px 0 0; }
    .ore .lock { margin: 0; padding: 0 12px 4px; font: 600 12px/1.35 var(--gw-tx); color: var(--gw-mute); }
    /* 07.12: «Выбросить» - ручки стиля (Обезьяны: красный штамп с двойной рамкой и косой полосой; значок слева, две строки) */
    .drop { display: flex; align-items: center; justify-content: var(--gw-drop-align, center); gap: 8px 12px; width: 100%; min-height: var(--gw-drop-h, 48px); padding: 6px 16px;
      text-align: var(--gw-drop-ta, center); border: var(--gw-drop-bd, 2px dashed var(--gw-sep)); border-radius: var(--gw-drop-r, var(--gw-rc));
      background: var(--gw-drop, color-mix(in srgb, var(--gw-chip) 40%, transparent)); }
    .drop .bin { --lg-icon-size: var(--gw-drop-ico, 22px); color: var(--gw-drop-bin, var(--gw-ink)); }
    .drop .dt { display: flex; flex-direction: var(--gw-drop-dir, row); flex-wrap: wrap; align-items: baseline; gap: 2px 8px; }
    .drop b { font: var(--gw-drop-font, 700 13px/1.2 var(--gw-tx)); letter-spacing: var(--gw-drop-ls, normal); text-transform: var(--gw-drop-case, none); color: var(--gw-drop-ink, var(--gw-ink)); }
    .drop small { font-size: var(--gw-drop-sm, 11px); color: var(--gw-drop-mute, var(--gw-mute)); }
    .foot { min-height: 40px; padding-top: 8px; border-top: 2px dashed var(--gw-sep); }
    .hint { margin: 0; font-size: 11px; line-height: 1.35; color: var(--gw-mute); }
    .hint b { color: var(--gw-ink); }
    .hint.touch { display: none; }
    @media (hover: none) { .hint.mouse { display: none; } .hint.touch { display: block; } }
    .m { padding: 2px 7px; border: var(--gw-m-bd, 0); border-radius: var(--gw-m-r, 999px); background: var(--gw-m-bg, var(--gw-chip)); color: var(--gw-m-ink, var(--gw-ink));
      font: var(--gw-m-font, 700 11px/1.3 var(--gw-tx)); text-transform: var(--gw-m-case, none); }
  `];#t=null;#e=()=>{this._narrow=!!this.#t?.matches};constructor(){super(),this.bag=null,this._fold=!1,this.opened=0,this.pending=[],this.away={},this.awayText="на наковальне",this.prices={},this.dur={},this.note="",this.partMark=!1,this.partShort="",this._narrow=!1,this._tab="all",this._cls="",this._items=null}connectedCallback(){super.connectedCallback(),this.#t=matchMedia(Me),this.#t.addEventListener("change",this.#e),this.#e(),this.hasUpdated&&this.#a()}disconnectedCallback(){super.disconnectedCallback(),this.#t?.removeEventListener("change",this.#e),this.#r?.disconnect(),this.#r=null}#r=null;#n(){let e=this.renderRoot.querySelector(".grid > .cell");if(!e?.offsetWidth)return;let t=Math.max(1,e.offsetWidth/Te).toFixed(3);this.style.getPropertyValue("--cz")!==t&&this.style.setProperty("--cz",t)}#a(){this.#r||typeof ResizeObserver!="function"||(this.#r=new ResizeObserver(()=>{this.#n()}),this.#r.observe(this))}firstUpdated(){this.#a()}willUpdate(e){super.willUpdate(e),this._items||R().then(t=>{t&&(this._items=t)}),e.has("prices")&&this.toggleAttribute("priced",Object.keys(this.prices).length>0)}cellOf(e){return this.renderRoot.querySelector(`.cell[data-id="${e}"]`)}get gridEl(){return this.renderRoot.querySelector(this._fold?".head":".grid")}get dropEl(){return this.renderRoot.querySelector(".drop")}cellEls(){return this._fold?[]:[...this.renderRoot.querySelectorAll(".grid > .cell[data-cell]")]}#l(e){let t=e.target,r=t.value;t.value="",r&&this.dispatchEvent(new CustomEvent("lg-bag-sort",{detail:{by:r},bubbles:!0,composed:!0}))}#i(e,t){let r=e.currentTarget;this.dispatchEvent(new CustomEvent("lg-item-pick",{detail:{id:t.id,anchor:r},bubbles:!0,composed:!0}))}#h(e){let t=this.dur[e];if(t===void 0)return d;let r=Math.max(0,Math.min($,t))/$;return o`<span class=${t<=30?"dur low":"dur"} aria-hidden="true"><i ${O(i=>{i instanceof HTMLElement&&(i.style.transform=`scaleX(${r})`)})}></i></span>`}#s(e){let t=this.prices[e];return t===void 0?d:o`<lg-coins class="pr" short parts="2" fit .n=${t}></lg-coins>`}#g(e,t,r){let i=r?String(t):d;if(!e)return o`<i class="cell empty" data-cell=${i} aria-hidden="true"></i>`;let s=this.away[e.id]??0;if(s>=e.n)return o`<i class="cell empty away" aria-hidden="true"><span class="away">${this.awayText}</span></i>`;let a=e.n-s,n=B(e.item),l=`${e.name}${n?`, ${P(a)}`:a>1?`, ${a} шт.`:""}${e.enh>0?`, +${e.enh}`:""}${s>0?`, ${this.awayText}: ${s}`:""}`;return o`<button type="button" class=${`cell r-${e.rarity}`} data-id=${e.id} data-drag="bag" data-cell=${i} aria-label=${l} aria-haspopup="dialog"
      aria-expanded=${this.opened===e.id?"true":"false"} aria-busy=${this.pending.includes(e.id)?"true":d} @click=${b=>{this.#i(b,e)}}>
      <lg-item-art item=${e.item} size="52"></lg-item-art><span class="no" aria-hidden="true">${t+1}</span>
      ${e.enh>0?o`<b class="en" aria-hidden="true">+${e.enh}</b>`:d}${n?o`<b class="n" aria-hidden="true">${D(a)}</b>`:a>1?o`<b class="n" aria-hidden="true">${a}</b>`:d}${s>0&&this.partMark?o`<span class="part" aria-hidden="true">${this._narrow&&this.partShort?this.partShort:this.awayText} ${s}</span>`:d}${this.#h(e.id)}${this.#s(e.id)}</button>`}#m(e){return e?o`<button type="button" class=${`cell r-${e.rarity}`} data-id=${e.id} aria-label=${`${e.name}, ${P(e.n)}`} aria-haspopup="dialog"
      aria-expanded=${this.opened===e.id?"true":"false"} @click=${t=>{this.#i(t,e)}}>
      <lg-item-art item=${e.item} size="52"></lg-item-art><b class="n" aria-hidden="true">${D(e.n)}</b></button>`:o`<i class="cell empty" aria-hidden="true"></i>`}#p(e){let t=e.obag?ue(e.items,e.oreSize):[];return o`<section class="ore" aria-label="Рудная сумка">
      <div class="oh"><span><lg-icon set="hero" name="pick"></lg-icon>Рудная сумка</span>${e.obag?o`<span class="cnt"><b>${t.filter(Boolean).length} / ${e.oreSize}</b></span>`:d}</div>
      ${e.obag?o`<div class="grid" aria-label="Руда">${X(t,(r,i)=>r?`o${r.id}`:`oe${i}`,r=>this.#m(r))}</div>`:o`<p class="lock">Купить у снабженца в шахте. Нужно «Горное дело» 2.</p>`}
    </section>`}render(){let e=this.bag;if(!e)return o`<div class="head"><h3>Сумка</h3></div>`;let t=N(e.items,{tab:this._tab,cls:this._cls||null,size:Math.min(e.size,60)}),r=t.tabs.some(n=>n.id===this._tab)?this._tab:"all",i=r===this._tab?t:N(e.items,{tab:r,cls:this._cls||null,size:Math.min(e.size,60)}),s=i.cells,a=le(e);return o`
      <div class="head"><h3>Сумка</h3>
        <button class="fold" type="button" aria-label=${this._fold?"Развернуть сумку":"Свернуть сумку"} aria-expanded=${this._fold?"false":"true"}
          @click=${()=>{this._fold=!this._fold}}></button>
        <span class="cnt"><b>${a.used} / ${a.size}</b> · ${de(a.things)} · ${a.worn} надето</span></div>
      ${this.note?o`<p class="note">${this.note}</p>`:d}
      ${this._fold?d:o`
      <div class="tools">
        <span class="lb">Класс</span>
        <select class=${this._cls?"on":""} aria-label="Класс" @change=${n=>{this._cls=n.target.value}}>
          <option value="" ?selected=${!this._cls}>Все классы</option>
          ${pe.map(n=>o`<option value=${n.id} ?selected=${this._cls===n.id}>${n.label}</option>`)}</select>
        <select class="sort" aria-label="Упорядочить сумку" title="Упорядочить сумку" @change=${n=>{this.#l(n)}}>
          <option value="" selected>${this._narrow?"Порядок":"Упорядочить…"}</option>
          ${ae.map(n=>o`<option value=${n.id}>${n.label}</option>`)}</select>
      </div>
      <div class="chips" role="tablist" aria-label="Тип вещей">${t.tabs.map(n=>o`<button type="button" role="tab" aria-selected=${n.id===r?"true":"false"}
        aria-label=${`${n.label}: ${n.n}`} @click=${()=>{this._tab=n.id}}>${_e.has(n.id)?o`<lg-icon set="hero" name=${`slot-${n.id}`}></lg-icon>`:n.label}<small>${n.n}</small></button>`)}</div>
      <div class="grid" role="tabpanel" aria-label="Вещи">${X(s,(n,l)=>n?`i${n.id}`:`e${l}`,(n,l)=>this.#g(n,l,i.free))}</div>`}
      ${this.#p(e)}
      <div class="drop"><lg-icon class="bin" set="hero" name="bin"></lg-icon><span class="dt"><b>Выбросить</b><small>перетащи сюда вещь</small></span></div>
      <div class="foot">
        <p class="hint mouse">Перетащи на слот · <b>Shift+ПКМ</b> - надеть / снять · двойной клик · ПКМ - меню</p>
        <p class="hint touch">Нажми на вещь - карточка с кнопками «Надеть», «Снять», «Выбросить»</p>
      </div>`}};customElements.get("lg-hero-bag")||customElements.define("lg-hero-bag",V);u();g();m();u();g();m();var W=class extends w{static properties={name:{type:String},n:{type:Number},busy:{type:Boolean},_v:{state:!0}};static styles=[w.styles,y`
    :host { display: grid; gap: 10px; padding: 10px; border-radius: var(--gw-rc); border: 2px solid var(--gw-badtx); background: var(--gw-bg); color: var(--gw-ink); }
    .q { margin: 0; font-weight: 700; line-height: 1.3; overflow-wrap: anywhere; }
    label { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    input { width: 96px; min-height: 44px; padding: 0 10px; border: 2px solid var(--gw-line); border-radius: var(--gw-rb);
      background: var(--gw-in); color: var(--gw-on-in); font: 700 16px/1 var(--gw-tx); }
    input:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .acts .btn { flex: 1 1 auto; }
    .btn[aria-disabled="true"] { cursor: default; opacity: .6; }
  `];constructor(){super(),this.name="",this.n=1,this.busy=!1,this._v=1}firstUpdated(){(this.renderRoot.querySelector("input")??this.renderRoot.querySelector(".btn.ghost"))?.focus()}#t(e){let t=e.target,r=he(t.value,this.n);this._v=r,r!==null&&t.value!==String(r)&&(t.value=String(r))}#e(){if(this._v===null)return;let e=this.n>1?{n:this._v}:{};this.dispatchEvent(new CustomEvent("lg-drop-ok",{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.n>1;return o`<p class="q" id="q">Выбросить ${this.name}? Вернуть нельзя</p>
      ${e?o`<label>Сколько (из ${this.n})<input type="number" inputmode="numeric" min="1" max=${this.n} step="1" value="1"
        aria-describedby="q" @input=${t=>{this.#t(t)}} @keydown=${t=>{t.key==="Enter"&&this.#e()}}></label>`:d}
      <div class="acts">
        <button class="btn bad" type="button" ?disabled=${this._v===null} aria-disabled=${this.busy?"true":d} @click=${()=>{this.#e()}}>Выбросить</button>
        <button class="btn ghost" type="button" @click=${()=>{this.dispatchEvent(new CustomEvent("lg-drop-cancel",{bubbles:!0,composed:!0}))}}>Отмена</button>
      </div>`}};customElements.get("lg-drop-confirm")||customElements.define("lg-drop-confirm",W);var fe=300,k=8,Y=class extends w{static properties={open:{type:Boolean,reflect:!0},sheet:{type:Boolean,reflect:!0},busy:{type:Boolean},ch:{type:String},entry:{attribute:!1},anchor:{attribute:!1},ask:{type:Boolean},acts:{attribute:!1},_info:{state:!0},_confirm:{state:!0},_items:{state:!0}};static styles=[w.styles,y`
    :host { display: none; }
    :host([open]) { display: block; }
    .card { position: fixed; z-index: 20; width: ${fe}px; max-height: calc(100vh - ${2*k}px); overflow: auto; display: grid; gap: 10px;
      padding: 12px; border: 3px solid var(--gw-wline); border-radius: var(--gw-rc); background: var(--gw-menu); color: var(--gw-ink);
      box-shadow: 0 14px 30px rgba(0, 0, 0, .5); }
    .card:focus { outline: none; }
    .card:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .shade { position: fixed; inset: 0; z-index: 19; background: rgba(0, 0, 0, .45); }
    :host([sheet]) .card { left: 0; right: 0; bottom: 0; width: auto; max-height: 78vh; border-width: 3px 0 0; border-radius: var(--gw-r) var(--gw-r) 0 0;
      padding: 14px 16px 18px; animation: up .18s ease-out; }
    @keyframes up { from { transform: translateY(40%); opacity: 0; } to { transform: none; opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { :host([sheet]) .card { animation: none; } }
    header { display: flex; align-items: flex-start; gap: 10px; }
    h3 { flex: 1; min-width: 0; margin: 0; padding-top: 10px; font: var(--gw-hdw, 400) 18px/1.2 var(--gw-hd); color: var(--gw-title); overflow-wrap: anywhere; }
    .x { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; cursor: pointer; --lg-icon-size: 20px;
      background: var(--gw-x); color: var(--gw-on-x); border: 2px solid var(--gw-wline); border-radius: var(--gw-rb); }
    .top { display: flex; align-items: center; gap: 12px; }
    .sub { display: grid; gap: 2px; min-width: 0; font-size: 14px; line-height: 1.3; }
    .sub .who { color: var(--gw-title); font-weight: 700; }
    /* 05.12 (правка стримера): характеристики - главное: списком (строка на характеристику) своей плашкой, крупнее и ярче; описание - тише */
    dl { display: grid; margin: 0; padding: 6px 10px; border: 2px solid var(--gw-line); border-radius: var(--gw-rc);
      background: color-mix(in srgb, var(--gw-focus) 10%, var(--gw-card)); }
    dl > div { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 5px 0; }
    dl > div + div { border-top: 1px dashed var(--gw-sep); }
    dt { font: 600 15px/1.3 var(--gw-tx); color: var(--gw-ink); }
    dd { margin: 0; font: 800 17px/1.2 var(--gw-tx); color: var(--gw-title); }
    .desc { margin: 0; font-size: 13px; line-height: 1.4; font-style: italic; color: var(--gw-mute); opacity: .85; }
    .info { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 0; padding: 6px 8px; border-radius: var(--gw-rc); background: var(--gw-card); font-size: 14px; }
    .info b { color: var(--gw-title); }
    .where { margin: 0; font-size: 13px; line-height: 1.3; color: var(--gw-mute); }
    .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .acts .btn { flex: 1 1 auto; }
    /* заливка кнопки у части стилей - градиент: под ним - сплошной цвет того же тона (контраст текста считается по нему) */
    .acts .btn:not(.bad) { background-color: var(--gw-acc); }
    .btn[disabled], .btn[aria-disabled="true"] { cursor: default; opacity: .6; }
  `];#t=0;#e=!1;#r=e=>{let t=e.composedPath();this.open&&!this.sheet&&!t.includes(this)&&!(this.anchor&&t.includes(this.anchor))&&this.#l()};constructor(){super(),this.open=!1,this.sheet=!1,this.busy=!1,this.ch="",this.entry=null,this.anchor=null,this.ask=!1,this.acts=null,this._info=void 0,this._confirm=!1,this._items=null}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.#r,!0)}disconnectedCallback(){document.removeEventListener("pointerdown",this.#r,!0),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e),this._items||R().then(r=>{r&&(this._items=r)});let t=this.open?this.entry?.id??0:0;t!==this.#t?(this.#t=t,this._confirm=this.ask,this._info=void 0,t&&this.ch&&J(this.ch,t).then(r=>{this.#t===t&&(this._info=r&&r!=="down"?{enh:typeof r.enh=="number"?r.enh:this.entry?.enh??0,dur:typeof r.dur=="number"?r.dur:null}:null)})):e.has("ask")&&this.ask&&t&&(this._confirm=!0),!t&&this.open&&this.entry&&e.has("entry")&&(this._info={enh:this.entry.enh,dur:this.entry.dur??null})}updated(e){super.updated(e);let t=this.renderRoot.querySelector(".card");t&&(e.has("open")||e.has("entry")||e.has("anchor")||e.has("sheet")?(this.#n(t),this.open&&(e.has("open")||e.has("entry")||e.has("anchor"))&&!this._confirm&&t.focus({preventScroll:!0})):(e.has("_info")||e.has("_confirm")||e.has("_items"))&&this.#n(t),this.#e&&(this.#e=!1,t.focus({preventScroll:!0})))}#n(e){if(this.sheet||!this.anchor){e.style.removeProperty("left"),e.style.removeProperty("top");return}let t=this.anchor.getBoundingClientRect(),r=e.offsetWidth||fe,i=e.offsetHeight,s=this.closest("lg-window")?.panelRect()??null,a=Math.max(k,(s?.left??0)+k),n=Math.min(innerWidth,s?.right??innerWidth)-k,l=Math.max(k,(s?.top??0)+k),b=Math.min(innerHeight,s?.bottom??innerHeight)-k,x=t.right+k;x+r>n&&(x=t.left-k-r>=a?t.left-k-r:n-r),x=Math.max(a,Math.min(x,n-r));let c=Math.max(l,Math.min(t.top,b-i));e.style.setProperty("left",`${Math.round(x)}px`),e.style.setProperty("top",`${Math.round(c)}px`)}#a(){this._confirm=!1,this.#e=!0,this.ask&&this.dispatchEvent(new CustomEvent("lg-card-unask",{bubbles:!0,composed:!0}))}#l(){this.dispatchEvent(new CustomEvent("lg-card-close",{bubbles:!0,composed:!0}))}#i(e,t){this.dispatchEvent(new CustomEvent("lg-item-act",{detail:{cmd:e,args:t},bubbles:!0,composed:!0}))}#h(e){if(e.key==="Escape"){if(e.stopPropagation(),this._confirm){this.#a();return}this.#l()}}#s(e){let t=this._info;if(t===void 0)return o`<p class="info mute">Заточка и прочность - узнаём</p>`;if(t===null)return o`<p class="info mute">Заточку и прочность узнать не вышло</p>`;let r=t.dur??(e?$:null);return o`<p class="info"><span>Заточка <b>${t.enh>0?`+${t.enh}`:"нет"}</b></span>${r===null?d:o`<span>Прочность <b>${r} / ${$}</b></span>`}</p>`}render(){let e=this.entry;if(!this.open||!e)return o``;let t=L(e.item),r=t?ce(t):null,i=t?.name??e.item,s=e.place==="bag",a=e.place==="worn",n=B(e.item);return o`${this.sheet?o`<div class="shade" @click=${()=>{this.#l()}}></div>`:d}
      <section class="card" role="dialog" aria-labelledby="t" tabindex="-1" @keydown=${l=>{this.#h(l)}}>
        <header><h3 id="t">${i}</h3>
          <button class="x" type="button" aria-label="Закрыть" @click=${()=>{this.#l()}}><lg-icon name="close"></lg-icon></button></header>
        <div class="top"><lg-item-art item=${e.item} size="64" .n=${n?1:e.n} .enh=${e.enh}></lg-item-art>
          <div class="sub">${r?o`<span>${r.rarity}${r.slot?` · ${r.slot}`:""}</span>`:o`<span class="mute">Вещи нет в каталоге</span>`}
            ${r?.who?o`<span>Для класса: <span class="who">${r.who}</span></span>`:d}
            ${n?o`<span>${P(e.n)}</span>`:e.n>1?o`<span>В стопке: ${e.n} шт.</span>`:d}${a?o`<span>Надета</span>`:d}</div></div>
        ${r&&r.stats.length?o`<dl>${r.stats.map(l=>o`<div><dt>${l.ru}</dt><dd>${l.v}</dd></div>`)}</dl>`:d}
        ${t?.desc?o`<p class="desc">${t.desc}</p>`:d}
        ${this.#s(!!r?.wear)}
        ${t&&te.includes(t.slot)&&!this.acts?o`<p class="where">Точить - у наковальни в городе</p>`:d}
        ${this.acts?o`<div class="acts">${this.acts.map(l=>o`<button class="btn" type="button" aria-disabled=${this.busy?"true":d}
              @click=${()=>{this.#i(l.id,{id:e.id})}}>${l.label}</button>`)}</div>`:this._confirm?o`<lg-drop-confirm name=${i} .n=${n?1:e.n} ?busy=${this.busy} @lg-drop-ok=${l=>{this.#i("drop",{id:e.id,...l.detail})}}
              @lg-drop-cancel=${()=>{this.#a()}}></lg-drop-confirm>`:o`<div class="acts">
            ${s&&r?.wear?o`<button class="btn" type="button" aria-disabled=${this.busy?"true":d} @click=${()=>{this.#i("equip",{id:e.id})}}>Надеть</button>`:d}
            ${a?o`<button class="btn" type="button" aria-disabled=${this.busy?"true":d} @click=${()=>{this.#i("unequip",{id:e.id})}}>Снять</button>`:d}
            ${s?o`<button class="btn bad" type="button" aria-disabled=${this.busy?"true":d} @click=${()=>{this._confirm=!0}}>Выбросить</button>`:d}
          </div>`}
      </section>`}};customElements.get("lg-item-card")||customElements.define("lg-item-card",Y);export{He as a,me as b,Ne as c,Ge as d,je as e};
