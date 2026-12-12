import{b as q,c as f,d as h,f as g,i as k}from"/next/a/chunk-KU4QNH4I.js";import{c as z,e as P,g as L}from"/next/a/chunk-EM2DSG5S.js";z();P();L();var G=0,y=new Set,H=new WeakSet,B="M0 -17 C3 -11 7 -7 10.5 -1.5 C6.5 -3.5 3 -3 0 0 C-3 -3 -6.5 -3.5 -10.5 -1.5 C-7 -7 -3 -11 0 -17 Z",O="M0 0 C2 -4 6 -5 9 -3 C11 -5 14 -3 13 0 C15 2 12 5 9 4 C6 6 2 4 0 0Z",C=100,X=24,E=class extends k{static properties={heading:{type:String},open:{type:Boolean,reflect:!0},persistent:{type:Boolean},compact:{type:Boolean,reflect:!0},dock:{type:Boolean,reflect:!0},_tail:{state:!0}};static styles=[k.styles,q`
    :host { position: fixed; inset: 0; z-index: 100; display: none; align-items: center; justify-content: center; padding: 16px; }
    :host([open]) { display: flex; }
    .shade { position: absolute; inset: 0; background: rgba(0, 0, 0, .55); }
    /* 10.12 (Кузня, правка стримера): слот peek - правый нижний угол экрана поверх затемнения и окна (хозяин лавки выглядывает из-за нижнего края
       экрана); окно закрыто - его нет вместе с окном. Где кнопки - решает окно, которое кладёт сюда (next/ui/shop/window.ts) */
    ::slotted([slot="peek"]) { position: absolute; right: 0; bottom: 0; z-index: 2; }
    /* 10.12 (Кузня, телефон): слот peek-head - в шапке между заголовком и крестиком (голова хозяина лавки над чертой шапки) */
    ::slotted([slot="peek-head"]) { flex: 1 1 auto; min-width: 0; }
    .win:focus { outline: none; }   /* фокус на самой панели - только у окна без крестика (persistent), чтобы Tab начинался внутри */
    .win {
      position: relative; display: flex; flex-direction: column; width: min(var(--lg-win-w, 880px), 100%); height: var(--lg-win-h, auto); max-height: calc(100vh - 32px);
      background: var(--gw-win-deco, none), var(--gw-pat), var(--gw-bg); color: var(--gw-ink);
      border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
      outline: var(--gw-win-outline); outline-offset: var(--gw-win-outline-offset);
    }
    /* 07.12 (Легион «Храм»): украшения по краям окна под содержимым (колонны и ступени) - --gw-win-deco, слои фона окна поверх узора; место
       под них - --gw-win-dx (шире поля тела и шапки слева и справа); пусто - нет. На телефоне (до 480 px) - нет */
    /* 07.12 (новые стили - next/design/<стиль>/TRANSFER.md): украшение рамки окна - слой поверх рамки (гвозди досок, колонны, рисунки):
       --gw-frame - картинки фона слоя; пусто - слоя нет */
    .win::after { content: ""; position: absolute; inset: calc(var(--gw-bw) * -1); border-radius: var(--gw-r); background: var(--gw-frame, none); pointer-events: none; z-index: 1; }
    /* 07.12 (Овощи): узор самой рамки (волокно досок) - --gw-frame-pat только по полосе рамки, внутрь окна не заходит; пусто - нет */
    .win::before { content: ""; position: absolute; inset: calc(var(--gw-bw) * -1); border: var(--gw-bw) solid transparent; border-radius: var(--gw-r);
      background: var(--gw-frame-pat, none) border-box; pointer-events: none; z-index: 1;
      -webkit-mask: linear-gradient(rgba(0, 0, 0, 1) 0 0) border-box, linear-gradient(rgba(0, 0, 0, 1) 0 0) padding-box; -webkit-mask-composite: xor; mask-composite: exclude; }
    header { position: relative; display: flex; align-items: center; gap: 12px 14px; flex-wrap: wrap; padding: var(--lg-win-head-pad, 14px 14px 10px 20px);
      margin: 0 calc(var(--lg-win-head-inset, 0px) + var(--gw-win-dx, 0px)) var(--lg-win-head-gap, 0); border-bottom: var(--lg-win-head-line, 0); }
    /* 07.12: черта под шапкой - ручка стиля (верёвка, доска, золотой бордюр, мазок охры): --gw-head-line - фон полосы, высота и тень; пусто - нет */
    header::after { content: ""; position: absolute; left: var(--gw-head-line-x, 0); right: var(--gw-head-line-x, 0); bottom: 0; height: var(--gw-head-line-h, 0);
      background: var(--gw-head-line, none); box-shadow: var(--gw-head-line-sh, none); pointer-events: none; }
    /* 05.12: --lg-win-title-align: baseline - заголовок на одной линии с подписью рядом (подпись тоже baseline), крестик - по центру */
    header h2 { flex: 0 1 auto; min-width: 0; overflow-wrap: anywhere; align-self: var(--lg-win-title-align, auto); }
    /* 07.12 (решение стримера, стиль «Котики» - next/design/cats/TRANSFER.md): ярлык заголовка - ручки стиля (docs/ui-window-style.md «Ручки
       каркаса»). Без них (--gw-label: none) заголовок обычный, как раньше; со своими - карточка с наклоном и зажимом сверху (::before). */
    header h2 {
      position: relative; padding: var(--gw-label-pad, 0); border-radius: var(--gw-label-r, 0);
      background: var(--gw-label, none); color: var(--gw-on-label, var(--gw-title)); box-shadow: var(--gw-label-sh, none);
      transform: rotate(var(--gw-label-tilt, 0deg));
      -webkit-text-stroke: var(--gw-h2-stroke, 0); paint-order: stroke fill; text-shadow: var(--gw-h2-shadow, none);   /* 07.12 (42 Братухи): граффити - обводка и тень-сдвиг */
    }
    /* 07.12 (Легион «Храм»): буквы ярлыка - регистр, разрядка, тень (выбитая надпись); пусто - как раньше (имена - как у Чёртиков) */
    header h2 { text-transform: var(--gw-label-case, none); letter-spacing: var(--gw-label-ls, normal); text-shadow: var(--gw-label-tsh, var(--gw-h2-shadow, none)); }
    /* 07.12: зажим ярлыка - размер, место и поворот тоже ручки (у Обезьян - кусок скотча на правом углу) */
    header h2::before {
      content: ""; position: absolute; top: var(--gw-clip-y, -9px); left: var(--gw-clip-x, 50%); width: var(--gw-clip-w, 34px); height: var(--gw-clip-h, 16px);
      margin-left: calc(var(--gw-clip-w, 34px) / -2); pointer-events: none; transform: rotate(var(--gw-clip-tilt, 0deg));
      background: var(--gw-clip, none); border-radius: var(--gw-clip-r, 4px 4px 2px 2px); box-shadow: var(--gw-clip-sh, none);
    }
    /* 07.12 (Овощи): край ярлыка сверху (зубцы пакетика семян) - --gw-label-edge, полоса 6 px; картинка на ярлыке слева - x-label стиля
       (--gw-label-pic: inline-block - видна, размер --gw-label-pic-w|h, отступ справа --gw-label-pic-gap; у стиля без неё - скрыта) */
    header h2::after { content: ""; position: absolute; left: 0; right: 0; top: -5px; height: 6px; background: var(--gw-label-edge, none); pointer-events: none; }
    /* 07.12 (Чёртики): край ярлыка - ещё и место (рога над табличкой): сдвиг вверх --gw-label-edge-y, высота --gw-label-edge-h, отступ от
       краёв --gw-label-edge-x; буквы ярлыка - регистр, разрядка, тень (выжжено по липе) */
    header h2::after { top: var(--gw-label-edge-y, -5px); height: var(--gw-label-edge-h, 6px); left: var(--gw-label-edge-x, 0); right: var(--gw-label-edge-x, 0); }
    header h2 { z-index: 2; text-transform: var(--gw-label-case, none); letter-spacing: var(--gw-label-ls, normal); text-shadow: var(--gw-label-tsh, var(--gw-h2-shadow, none)); }
    /* 07.12 (Чёртики): «хвост» - украшение шапки: выходит из-за ярлыка, обвивает его поверху и по черте шапки пикой показывает на выбранную
       вкладку (вкладки шапки или список с data-tail в окне); нет вкладки - свернулся колечком. Виден, если --gw-tail: block; цвета - ручки
       стиля. Слой .front - над ярлыком, только между краями (у рогов хвост уходит за табличку). Движение - transform, 0,5 с */
    .tail { display: var(--gw-tail, none); position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 1; }   /* над чертой шапки (::after) */
    .tail.front { z-index: 3; }
    .tail .o { fill: none; stroke: var(--gw-tail-o, transparent); stroke-width: 8.5; stroke-linecap: round; stroke-linejoin: round; }
    .tail .b { fill: none; stroke: var(--gw-tail-b, transparent); stroke-width: 4.6; stroke-linecap: round; stroke-linejoin: round; }
    .tail .hl { fill: none; stroke: var(--gw-tail-hl, transparent); stroke-width: 1.3; stroke-linecap: round; opacity: .85; }
    .tail .run .o, .tail .run .b { stroke-linecap: butt; }
    .tail .spade { fill: var(--gw-tail-b, transparent); stroke: var(--gw-tail-o, transparent); stroke-width: 2.4; stroke-linejoin: round; }
    .tail .leaf { fill: var(--gw-tail-leaf, transparent); stroke: var(--gw-tail-o, transparent); stroke-width: 1.2; }
    .tail .run { transform-origin: var(--rx, 0) var(--ry, 0); transform: scaleX(var(--tk, 0)); transition: transform .5s cubic-bezier(.3, .75, .25, 1); }
    .tail .tip { transform: translateX(var(--tx, 0)) scaleX(var(--tb, 1)); transition: transform .5s cubic-bezier(.3, .75, .25, 1); }
    @media (prefers-reduced-motion: reduce) { .tail .run, .tail .tip { transition: none; } }
    /* 07.12 (Чёртики): крестик при наведении поворачивается на --gw-x-spin (крышка шайки); пусто - нет */
    .x { transition: rotate .25s ease-out; }
    .x:hover { rotate: calc(var(--gw-x-tilt, 0deg) + var(--gw-x-spin, 0deg)); }
    @media (prefers-reduced-motion: reduce) { .x { transition: none; } }
    /* 07.12 (Уга-Буги): обводка и тень надписи - то же правило header h2 выше (--gw-h2-stroke|shadow, у Уга-Буги - толщина без цвета: цвет надписи).
       Рисунки в шапке (наскальная охота) - картинка x-head стиля: --gw-head-pic: block - видна, справа от вкладок (отступ от правого края
       --gw-head-pic-r, окно может сдвинуть своим --lg-win-pic-r; размер --gw-head-pic-w|h); под текстом, не ловит мышь; на телефоне - нет */
    .hpic { display: var(--gw-head-pic, none); position: absolute; right: var(--lg-win-pic-r, var(--gw-head-pic-r, 120px)); top: 50%; z-index: 0; margin-top: calc(var(--gw-head-pic-h, 62px) / -2);
      --lg-icon-w: var(--gw-head-pic-w, 380px); --lg-icon-h: var(--gw-head-pic-h, 62px); pointer-events: none; }
    header > :not(.hpic, .tail, h2) { position: relative; z-index: 1; }   /* хвост Чёртиков и ярлык (z-index 2) - свои слои */
    .lpic { display: var(--gw-label-pic, none); margin: -8px var(--gw-label-pic-gap, 10px) -8px 0; --lg-icon-w: var(--gw-label-pic-w, 46px); --lg-icon-h: var(--gw-label-pic-h, 52px);
      position: var(--gw-label-pic-pos, static); left: var(--gw-label-pic-x, auto); top: var(--gw-label-pic-y, auto); pointer-events: none; }
    /* 07.12 (42 Братухи): картинка поверх надписи (корона и потёки граффити) - --gw-label-pic-pos: absolute и место --gw-label-pic-x|y */
    ::slotted([slot="head"]) { flex: 1 1 auto; min-width: 0; }
    /* узко: заголовок и крестик - первой строкой, вкладки - под ними */
    @media (max-width: 700px) { ::slotted([slot="head"]) { order: 3; flex-basis: 100%; } }
    .x {
      flex: none; display: grid; place-items: center; width: 44px; height: 44px; margin-left: auto; padding: 0; cursor: pointer; --lg-icon-size: 22px;
      background: var(--gw-x); color: var(--gw-on-x); border: var(--gw-x-bw, 3px) var(--gw-x-style, solid) var(--gw-x-line, var(--gw-wline)); rotate: var(--gw-x-tilt, 0deg); border-radius: var(--gw-x-r, var(--gw-rb));
    }
    .x:active { transform: var(--gw-press); }
    .body { flex: 1 1 auto; min-height: 0; padding: 0 calc(20px + var(--gw-win-dx, 0px)) 16px; overflow: auto; overflow-x: hidden; }
    footer { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; padding: 0 calc(20px + var(--gw-win-dx, 0px)) 18px; }
    /* пустой подвал прячется (05.12: :has(::slotted()) браузеры не понимают - был лишний отступ 18 px внизу окна): hidden ставит slotchange */
    footer[hidden] { display: none; }
    @media (max-width: 480px) {
      :host { padding: 0; }
      .win { width: 100%; height: 100%; max-height: none; border-radius: 0; border-width: 0; background: var(--gw-pat), var(--gw-bg); --gw-win-dx: 0px; }   /* без колонн Легиона */
      .win::after { inset: 0; border-radius: 0; }
      .win::before, .hpic { display: none; }   /* рамки нет - и узора рамки нет; рисунков в шапке тоже (не влезают) */   /* рамки нет - украшение рамки не выходит за экран (иначе прокрутка вбок) */
      /* 10.12 (окно паузы): compact - и на телефоне небольшое окно посередине (с рамкой, высота по содержимому), не во весь экран */
      :host([compact]) { padding: 16px; }
      :host([compact]) .win { width: min(var(--lg-win-w, 880px), calc(100vw - 32px)); height: auto; max-height: calc(100vh - 32px); border-radius: var(--gw-r); border-width: var(--gw-bw); }
      :host([compact]) .win::after { inset: calc(var(--gw-bw) * -1); border-radius: var(--gw-r); }
    }
    /* 11.12: dock - панель в углу хозяина, без затемнения; хозяин окна ввод не ловит - только сама панель; ниже шапки сайта (30) и чата (40) */
    :host([dock]) { position: absolute; inset: 12px 12px auto auto; z-index: 20; padding: 0; pointer-events: none; flex-direction: column; align-items: stretch; justify-content: flex-start;
      width: min(var(--lg-win-w, 880px), calc(100% - 24px)); max-height: calc(100% - 24px); }
    :host([dock]) .win { pointer-events: auto; width: 100%; height: auto; min-height: 0; max-height: none; flex: 0 1 auto;
      background: var(--gw-pat), var(--gw-bg); --gw-win-dx: 0px; }   /* узкая панель - без колонн Легиона, как на телефоне */
    /* узкая панель: заголовок и крестик - одной строкой; ярлык заголовка - в --gw-dock-zoom от обычного, перенос - по словам */
    :host([dock]) { --lg-win-head-pad: 12px 12px 8px 14px; }
    :host([dock]) header { flex-wrap: nowrap; column-gap: 10px; }
    :host([dock]) header h2 { zoom: var(--gw-dock-zoom, .8); letter-spacing: min(var(--gw-label-ls, 0em), .15em); overflow-wrap: break-word; }   /* ярлык целиком мельче (шрифт, обводка, рисунки) - ручка стиля */
    @media (max-width: 560px) {
      :host([dock]) { inset: auto 0 0 0; width: 100%; max-height: 45%; }
      :host([dock]) .win { border-radius: var(--gw-r) var(--gw-r) 0 0; border-width: var(--gw-bw) 0 0; }
      :host([dock]) .win::after { inset: calc(var(--gw-bw) * -1) 0 0; border-radius: var(--gw-r) var(--gw-r) 0 0; }
    }
  `];#t=null;#e=null;#a=!1;#r=`lgw-t${++G}`;#i=e=>{if(!(e.key!=="Escape"||!this.open||this.persistent)){if(this.dock){if(!this.#d(e))return}else H.add(e);e.stopPropagation(),this.close()}};#d(e){if(e.defaultPrevented||H.has(e)||[...y].some(l=>l.open&&!l.dock))return!1;let a=e.composedPath(),t=a[0];return t instanceof HTMLElement&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))?!1:a.includes(this)||t===document.body||t===document.documentElement||t===document}constructor(){super(),this.heading="",this.open=!1,this.persistent=!1,this.compact=!1,this.dock=!1,this._tail=null}panelRect(){return this.renderRoot.querySelector(".win")?.getBoundingClientRect()??null}close(){this.open=!1,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}))}connectedCallback(){super.connectedCallback(),y.add(this),document.addEventListener("keydown",this.#i)}disconnectedCallback(){y.delete(this),document.removeEventListener("keydown",this.#i),this.#t?.disconnect(),this.#e?.disconnect(),this.#t=null,this.#e=null,super.disconnectedCallback()}#o=()=>{this.#a||(this.#a=!0,this.updateComplete.then(()=>{this.#a=!1,this.isConnected&&this.#p()}))};#l(){let e=a=>this.renderRoot.querySelector(a)?.assignedElements({flatten:!0})??[];return[...e('slot[name="head"]'),...e(".body slot")]}#n(){this.#e?.disconnect(),this.#e||(this.#e=new MutationObserver(this.#o));for(let e of this.#l())this.#e.observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-selected","hidden"]});this.#o()}#p(){let e=this.renderRoot.querySelector("header"),a=e?.querySelector("h2"),t=e?.querySelector(".tail");if(!e||!a||!t||getComputedStyle(t).display==="none"){this._tail&&(this._tail=null);return}let l=e.getBoundingClientRect(),d=a.getBoundingClientRect();if(!d.width)return;let i=Math.round(d.left-l.left),r=Math.round(d.right-l.left),o=Math.round(d.top-l.top),s=Math.round(d.bottom-l.top),u=Math.round((i+r)/2),$=parseFloat(getComputedStyle(e,"::after").height)||0,v=Math.round(e.clientTop+e.clientHeight-$/2),M=v-s>12,n=M?s+3:v,R=`M${i+56} ${s-11} C${i+26} ${s-11} ${i-6} ${s-3} ${i-11} ${s-21} C${i-16} ${s-39} ${i-10} ${o+2} ${i+8} ${o-8} C${i+30} ${o-20} ${u-50} ${o+5} ${u} ${o+5} C${u+50} ${o+5} ${r-52} ${o-20} ${r-28} ${o-12} C${r-4} ${o-4} ${r+5} ${s-39} ${r+3} ${s-21} C${r+1} ${n-8} ${r+6} ${n} ${r+18} ${n}`,w=r+18,b=null;for(let p of this.#l()){if(b=p.matches('[role="tab"][aria-selected="true"]')?p:p.querySelector('[role="tab"][aria-selected="true"]'),b&&(p.closest('[slot="head"]')||b.closest("[data-tail]")))break;b=null}let c=b?.getBoundingClientRect(),x=M||!c||!c.width?"curl":c.top-l.top>=n?"down":"up",S=c&&x==="down"?Math.max(n+6,Math.round(c.top-l.top-14)):0,_=`M${w} ${n} C${r+40} ${n} ${r+58} ${n-2} ${r+60} ${n-16} C${r+62} ${n-28} ${r+48} ${n-32} ${r+44} ${n-22} C${r+41} ${n-15} ${r+50} ${n-12} ${r+52} ${n-20}`,m=this._tail;if((!m||m.wrap!==R||m.end!==x||m.drop!==S)&&(this._tail={wrap:R,clip:[i+40,o-30,Math.max(0,r-i-80),46],end:x,y:n,runX:w,curl:_,drop:S}),c&&x!=="curl"){let p=Math.round(c.left-l.left+c.width/2),T=p<w,A=T?(p+X-w)/C:Math.max(0,(p-X-w)/C);e.style.setProperty("--tx",`${p}px`),e.style.setProperty("--tb",T?"-1":"1"),e.style.setProperty("--tk",A.toFixed(3)),e.style.setProperty("--rx",`${w}px`),e.style.setProperty("--ry",`${n}px`)}}#s(e){let a=this._tail;if(!a)return e?g:h`<svg class="tail" aria-hidden="true"></svg>`;if(e){let o=`${this.#r}-tc`,[s,u,$,v]=a.clip;return h`<svg class="tail front" aria-hidden="true"><defs><clipPath id=${o}><rect x=${s} y=${u} width=${$} height=${v}/></clipPath></defs>
        <g clip-path=${`url(#${o})`}><path class="o" d=${a.wrap}/><path class="b" d=${a.wrap}/><path class="hl" d=${a.wrap} transform="translate(-.5 -1.3)"/></g></svg>`}let t=a.y,l=`M${a.runX} ${t} H${a.runX+C}`,d=a.end==="up"?{o:`M-24 ${t} C-10 ${t} -13 ${t+23} -3 ${t+23} C1 ${t+23} 1 ${t+18} 0 ${t+13}`,spade:`translate(0 ${t+14})`,hl:`M-1.5 ${t+1.5} C-3 ${t+5} -5 ${t+8} -7.5 ${t+11}`,leaf:`translate(-14 ${t+15}) rotate(-30)`}:{o:`M-24 ${t} C-10 ${t} -1 ${t+1} 0 ${Math.min(a.drop,t+14)}${a.drop>t+14?` V${a.drop}`:""}`,spade:`translate(0 ${a.drop+1}) rotate(180)`,hl:`M-14 ${t-.8} C-7 ${t-.4} -2.4 ${t+1.5} -1.4 ${t+5}`,leaf:`translate(4 ${t+3}) rotate(25)`},i=a.runX-18,r=o=>a.end==="curl"?h`<path class=${o} d=${a.curl}/>${o==="b"?h`<path class="spade" transform=${`translate(${i+52} ${t-24}) rotate(18)`} d=${B}/><path class="leaf" transform=${`translate(${i+66} ${t-6}) rotate(-20)`} d=${O}/>`:g}`:h`<g class="run"><path class=${o} d=${l}/></g><g class="tip"><path class=${o} d=${d.o}/>${o==="b"?h`<path class="spade" transform=${d.spade} d=${B}/><path class="hl" d=${d.hl}/><path class="leaf" transform=${d.leaf} d=${O}/>`:g}</g>`;return h`<svg class="tail" aria-hidden="true"><path class="o" d=${a.wrap}/>${r("o")}<path class="b" d=${a.wrap}/><path class="hl" d=${a.wrap} transform="translate(-.5 -1.3)"/>${r("b")}</svg>`}firstUpdated(){let e=this.renderRoot.querySelector("header");if(!e)return;this.#t=new ResizeObserver(this.#o),this.#t.observe(e);let a=e.querySelector("h2");a&&this.#t.observe(a),this.#n()}updated(e){e.has("open")&&this.open&&!this.dock&&(this.renderRoot.querySelector(".x")??this.renderRoot.querySelector(".win"))?.focus()}render(){return f`
      ${this.dock?g:f`<div class="shade" @click=${()=>{this.persistent||this.close()}}></div>`}
      <section class="win" role=${this.dock?"region":"dialog"} aria-modal=${this.dock?g:"true"} aria-labelledby=${this.#r} tabindex="-1">
        <header>
          ${this.#s(!1)}
          <lg-icon class="hpic" name="x-head"></lg-icon>
          <h2 id=${this.#r}><lg-icon class="lpic" name="x-label"></lg-icon><slot name="title">${this.heading}</slot></h2>
          ${this.#s(!0)}
          <slot name="peek-head"></slot>
          <slot name="head" @slotchange=${()=>{this.#n()}}></slot>
          ${this.persistent?g:f`<button class="x" type="button" aria-label="Закрыть" @click=${()=>{this.close()}}><lg-icon name="close"></lg-icon></button>`}
        </header>
        <div class="body"><slot @slotchange=${()=>{this.#n()}}></slot></div>
        <footer hidden><slot name="actions" @slotchange=${e=>{let a=e.target;a.parentElement?.toggleAttribute("hidden",!a.assignedElements().length)}}></slot></footer>
      </section>
      <slot name="peek"></slot>`}};customElements.get("lg-window")||customElements.define("lg-window",E);
