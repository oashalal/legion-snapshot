import{a as Pt,b as K,c as qt,d as zt,e as At,f as It}from"/next/a/chunk-GONE5JAW.js";import{a as Mt}from"/next/a/chunk-LIX6LJVD.js";import{a as Rt,b as Et,d as Tt,e as A}from"/next/a/chunk-K7SKJ57D.js";import{a as kt,g as St,h as Y}from"/next/a/chunk-2GREUULQ.js";import{a as G}from"/next/a/chunk-JP7T7JMI.js";import"/next/a/chunk-SZOAWJK5.js";import{c as $t}from"/next/a/chunk-OJDGST5B.js";import{d as _t}from"/next/a/chunk-TKWR3SHF.js";import"/next/a/chunk-HBE4C4ZM.js";import"/next/a/chunk-43IFA7A2.js";import"/next/a/chunk-INS56U2Q.js";import"/next/a/chunk-E6EMDVAN.js";import{f as bt,g as wt,h as ft,j as N,k as vt,n as xt,q as yt}from"/next/a/chunk-6JJCWPTT.js";import"/next/a/chunk-NAMJLQXU.js";import"/next/a/chunk-OO6LY3HL.js";import"/next/a/chunk-WRHF7T25.js";import"/next/a/chunk-RJKY4WLK.js";import"/next/a/chunk-FL3IMBON.js";import"/next/a/chunk-U7YGKJJ4.js";import{b as mt,c as m}from"/next/a/chunk-QZW3RMCG.js";import"/next/a/chunk-JXSRAFQM.js";import{a as E}from"/next/a/chunk-JADYYG6Z.js";import"/next/a/chunk-7HRWHLTG.js";import{a as ut}from"/next/a/chunk-YP3WPYVZ.js";import{a as et,c as at,e as it,f as v,i as rt,j as st,k as j,kb as pt,l as nt,m as u,mb as dt,ob as ht,r as ot,rb as ct,s as lt,vb as gt}from"/next/a/chunk-F3MCT6IU.js";import{b as k,c as n,f as d,i as x}from"/next/a/chunk-KU4QNH4I.js";import{c as b,e as w,g as f}from"/next/a/chunk-EM2DSG5S.js";b();w();f();b();w();f();var Ct=8,Ot="Подойди к кузнецу в городе",F={id:"forge",name:"Кузня",slots:["weapon","shield","armor","helmet"],rarities:["common","uncommon"],stands:[{key:"legionary",name:"Легионер",roles:["legionary"],gear:"heavy"},{key:"archer",name:"Лучник",roles:["archer"],gear:"light"},{key:"rogue",name:"Разбойник",roles:["rogue"]},{key:"paladin",name:"Паладин",roles:["paladin"]}],repair:!0,journal:"Журнал кузни",approach:"Подходим к кузнецу…",keeper:"Кузнец"},U={forge:F};function V(o,t){return o.names?.[t]??o.name}var Dt=o=>o===bt||o===wt||N(o)!==null,Bt="руду лавка не скупает - её купит скупщик в шахте",R=o=>!et(o);function Ht(o,t){return Dt(t.id)||!o.slots.includes(t.slot)||!o.rarities.includes(t.rarity)?null:o.stands.find(e=>t.role?e.roles.includes(t.role):!!e.gear&&t.gear===e.gear)??null}var Lt=["weapon","shield","armor","helmet"];function jt(o,t){let e=o.stands.map(a=>({stand:a,items:[]}));for(let a of t){let i=Ht(o,a);i&&e.find(r=>r.stand===i)?.items.push(a)}for(let a of e)a.items.sort((i,r)=>Lt.indexOf(i.slot)-Lt.indexOf(r.slot)||_(i)-_(r)||i.id.localeCompare(r.id));return e}var _=o=>xt({rarity:v(o.rarity),coins:o.coins,price:o.price});function Nt(o){let t=new Set(o.flatMap(e=>e.items.map(a=>v(a.rarity))));return at.filter(e=>t.has(e))}function Zt(o){return Object.values(U).some(t=>Ht(t,o))?_(o):null}var te=1/3,ee=.6,ae=50,Gt=.1,ie=3;function Yt(o){let t=Math.floor(vt(o)*Gt);return o<=ft?t:Math.min(t,ie*Yt(o-1))}function re(o){if(o===void 0||!Number.isFinite(o))return 1;let t=ae/100,e=Math.max(0,Math.min(u,o))/u;return t+(1-t)*e}function I(o,t){if(!R(o.id))return 0;if(Dt(o.id)){let r=N(o.id),s=Math.floor(_(o)*Gt);return r===null?s:Yt(r)}let e=_(o),a=Zt(o),i=Math.min(e*te,a===null?1/0:a*ee);return Math.max(1,Math.floor(i*re(t)))}var se={common:4,uncommon:10,rare:25,epic:50,legendary:70},ne=5,oe=1;function W(o,t,e){let a=u-Math.max(0,Math.min(u,Math.round(e)));if(!(a>0))return 0;let i=1+Math.max(0,Math.min(15,t))*ne/100;return Math.max(oe,Math.round(se[v(o)]*i*a/u))}b();w();f();var X=class extends x{static properties={item:{type:String},tid:{type:Number},name:{type:String},max:{type:Number},value:{type:Number},price:{type:Number},heading:{type:String},ok:{type:String},removable:{type:Boolean},_v:{state:!0}};static styles=[x.styles,k`
    :host { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 12px; }
    .back { position: absolute; inset: 0; background: rgba(0, 0, 0, .55); }
    .box { position: relative; display: grid; gap: 12px; width: min(380px, 100%); box-sizing: border-box; padding: 16px; border: 3px solid var(--gw-line);
      border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: 0 8px 0 rgba(0, 0, 0, .35); color: var(--gw-ink); }
    h3 { margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .it { display: grid; grid-template-columns: 64px minmax(0, 1fr); align-items: center; gap: 12px; }
    .it .ic { display: grid; place-items: center; width: 64px; height: 64px; box-sizing: border-box; border: 3px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-slot, var(--gw-soft)); }
    .it b { font: 700 16px/1.25 var(--gw-tx); overflow-wrap: anywhere; }
    .it small { display: block; color: var(--gw-mute); font: 600 13px/1.3 var(--gw-tx); }
    .num { display: grid; grid-template-columns: repeat(2, 48px) minmax(0, 1fr) repeat(2, 48px); gap: 6px; }
    .num button, .all { min-height: 48px; padding: 0; cursor: pointer; border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-soft); color: var(--gw-ink);
      font: 800 15px/1 var(--gw-tx); }
    .num button:disabled { opacity: .45; cursor: default; }
    input { min-width: 0; min-height: 48px; padding: 0 8px; text-align: center; border: 2px solid var(--gw-line); border-radius: var(--gw-rb); background: var(--gw-in); color: var(--gw-on-in);
      font: 800 20px/1 var(--gw-tx); font-variant-numeric: tabular-nums; }
    input { -moz-appearance: textfield; appearance: textfield; }
    input::-webkit-inner-spin-button, input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
    input:focus-visible, .num button:focus-visible, .all:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .all { width: 100%; }
    .tot { display: flex; align-items: center; justify-content: space-between; gap: 10px; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-coin-size: 20px; }
    .tot lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); }
    .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .acts .btn { flex: 1 1 auto; min-height: 48px; }
    .btn:disabled { opacity: .5; cursor: default; }
    /* телефон: шторкой снизу, во всю ширину */
    @media (max-width: 480px) { :host { place-items: end stretch; padding: 0; } .box { width: 100%; border-radius: var(--gw-rc) var(--gw-rc) 0 0; padding: 16px 14px 20px; } }
  `];constructor(){super(),this.item="",this.tid=0,this.name="",this.max=1,this.value=1,this.price=0,this.heading="Сколько?",this.ok="Готово",this.removable=!1,this._v=1}get#i(){return this.removable?0:1}willUpdate(t){(t.has("value")||t.has("max"))&&(this._v=Y(String(this.value),this.max,this.#i))}firstUpdated(){let t=this.renderRoot.querySelector("input");t?.focus(),t?.select()}#n(t){this._v=Math.min(this.max,Math.max(this.#i,t));let e=this.renderRoot.querySelector("input");e&&(e.value=String(this._v))}#l(t){let e=t.target,a=Y(e.value,this.max,this.#i);this._v=a,a!==null&&e.value!==String(a)&&(e.value=String(a))}#s(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#w(){this._v!==null&&this.#s("lg-qty-ok",{n:this._v})}#g=t=>{t.key==="Escape"?(t.stopPropagation(),t.preventDefault(),this.#s("lg-qty-cancel")):t.key==="Enter"&&t.target.tagName==="INPUT"&&(t.preventDefault(),this.#w())};render(){let t=this._v,e=(a,i)=>n`<button type="button" aria-label=${`${i} ${Math.abs(a)}`}
      ?disabled=${t===null||(a<0?t<=this.#i:t>=this.max)} @click=${()=>{this.#n((t??0)+a)}}>${a>0?`+${a}`:`-${-a}`}</button>`;return n`<div class="back" @click=${()=>{this.#s("lg-qty-cancel")}}></div>
      <div class="box" role="dialog" aria-modal="true" aria-labelledby="h" @keydown=${this.#g}>
        <h3 id="h">${this.heading}</h3>
        <div class="it"><span class="ic" data-drag=${this.tid?"qty":d} data-id=${this.tid||d}><lg-item-art item=${this.item} size="52"></lg-item-art></span><span><b>${this.name}</b><small>В стопке: ${this.max}</small></span></div>
        <div class="num">${e(-5,"Меньше на")}${e(-1,"Меньше на")}
          <input type="number" inputmode="numeric" min=${this.#i} max=${this.max} step="1" .value=${String(t??"")} aria-label="Сколько" @input=${a=>{this.#l(a)}}>
          ${e(1,"Больше на")}${e(5,"Больше на")}</div>
        <button class="all" type="button" @click=${()=>{this.#n(this.max)}}>Всё (${this.max})</button>
        <div class="tot"><span>${t?`${t} шт. за`:"Итого"}</span><lg-coins short .n=${(t??0)*this.price}></lg-coins></div>
        <div class="acts">
          <button class="btn" type="button" ?disabled=${t===null||t===0&&!this.removable} @click=${()=>{t===0?this.#s("lg-qty-remove"):this.#w()}}>${t===0?"Убрать":this.ok}</button>
          ${this.removable?n`<button class="btn bad" type="button" @click=${()=>{this.#s("lg-qty-remove")}}>Убрать</button>`:d}
          <button class="btn ghost" type="button" @click=${()=>{this.#s("lg-qty-cancel")}}>Отмена</button>
        </div>
      </div>`}};customElements.get("lg-shop-qty")||customElements.define("lg-shop-qty",X);b();w();f();function le(o,t){let e=Math.max(0,Math.floor((t-o)/6e4));if(e<1)return"сейчас";if(e<60)return`${e} мин`;let a=Math.floor(e/60);return a<24?`${a} ч`:a<48?"вчера":`${Math.floor(a/24)} дн`}var J=class extends x{static properties={heading:{type:String},rows:{attribute:!1},now:{type:Number}};static styles=[x.styles,Mt,k`
    :host { display: block; }
    h3 { margin: 0 0 6px; font: var(--gw-hdw, 400) 18px/1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    ol { display: grid; margin: 0; padding: 0; list-style: none; }
    /* 11.12: строка - как журнал «Героя» (next/ui/hero/jrow.ts): дело и время слева, рисунок вещи и сумма справа */
    .ic { display: grid; place-items: center; width: 28px; height: 28px; box-sizing: border-box; border: 1px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-slot, var(--gw-soft)); }
    .empty { margin: 4px 0 0; padding: 12px; border: 2px dashed var(--gw-line); border-radius: var(--gw-rc); color: var(--gw-mute); font: 600 13px/1.4 var(--gw-tx); text-align: center; }
  `];constructor(){super(),this.heading="Журнал",this.rows=[],this.now=0}render(){let t=this.rows.slice(0,Ct);return n`<h3>${this.heading}</h3>
      ${t.length?n`<ol>${t.map((e,a)=>n`<li class="row">
          <span class="tx"><b class="what">${e.text}</b><small class="when">${le(e.at,this.now)}</small></span>
          <span class="side"><span class="ic" data-drag="jrn" data-id=${a+1}><lg-item-art item=${e.item} size="24"></lg-item-art></span>
          <span class=${e.coins<0?"amt out":"amt"}>${e.coins<0?"-":"+"}<lg-coins short parts="2" .n=${Math.abs(e.coins)}></lg-coins></span></span></li>`)}</ol>`:n`<p class="empty">Пока ничего - купи, продай или почини что-нибудь</p>`}`}};customElements.get("lg-shop-journal")||customElements.define("lg-shop-journal",J);b();w();f();var pe=["up","left"],de=(o,t)=>o.left<t.right+4&&t.left<o.right+4&&o.top<t.bottom+4&&t.top<o.bottom+4,Kt=.62,Ft=.8,Q=class extends x{static properties={line:{type:String},seq:{type:Number},paused:{type:Boolean,reflect:!0},label:{type:String},mode:{type:String,reflect:!0},off:{type:Boolean,reflect:!0},avoid:{attribute:!1},_pos:{state:!0},_on:{state:!0}};static styles=[x.styles,k`
    /* --peek-h - видимая высота; рисунок целиком - --peek-h / PEEK_PART, ширина - 0.8 от неё */
    :host { --fh: calc(var(--peek-h, 160px) / 0.62); --fw: calc(var(--fh) * 0.8); position: relative; display: block; width: var(--fw); height: var(--peek-h, 160px); pointer-events: none; }
    .clip { position: absolute; inset: 0; overflow: hidden; }
    .who { position: absolute; left: 0; top: 0; width: var(--fw); height: var(--fh); transform: translateY(5%); transition: transform .5s ease; }
    :host([talking]) .who { transform: translateY(-3%); }
    .sway { width: 100%; height: 100%; transform-origin: 50% 100%; animation: sway 4s ease-in-out infinite alternate; }
    .sway lg-icon { --lg-icon-w: 100%; --lg-icon-h: 100%; transform-origin: 50% 60%; }
    .sway.a lg-icon { animation: nod-a .6s ease-out; } .sway.b lg-icon { animation: nod-b .6s ease-out; }
    @keyframes sway { from { transform: rotate(-1.2deg); } to { transform: rotate(1.2deg); } }
    @keyframes nod-a { 0%, 100% { transform: rotate(0); } 30% { transform: rotate(-5deg) translateY(2px); } 65% { transform: rotate(2deg); } }
    @keyframes nod-b { 0%, 100% { transform: rotate(0); } 30% { transform: rotate(-5deg) translateY(2px); } 65% { transform: rotate(2deg); } }
    /* фон и «меньше движения» - неподвижен, на своём месте */
    :host([paused]) .who { transform: none; transition: none; }
    :host([paused]) .sway, :host([paused]) .sway lg-icon { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .who, :host([talking]) .who { transform: none; transition: none; } .sway, .sway lg-icon { animation: none !important; } }
    /* облачко (правка стримера: не закрывает ничего важного): место выбирает #place - «up» над кузнецом (хвостик вниз) или «left» слева от
       головы (хвостик вправо); пока выбирает - невидимо; нигде нет - не показывается. Нажатия не ловит (pointer-events у хозяина - none) */
    /* правка стримера: реплика не меньше 18 px, на высоких экранах - крупнее (от высоты экрана) */
    .say { position: absolute; width: max-content; max-width: min(460px, calc(100vw - 24px)); margin: 0; padding: 12px 18px; visibility: hidden;
      border: 3px solid var(--gw-line); border-radius: 18px; background: var(--gw-ink); color: var(--gw-bg); font: 700 clamp(18px, 1.6vh, 26px)/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .3); }
    .say.on { visibility: visible; animation: pop .25s ease-out; }
    .say::before, .say::after { content: ""; position: absolute; border: 0 solid transparent; }
    .say[data-pos="up"] { right: 12px; bottom: calc(100% + 10px); }
    .say[data-pos="up"]::before { right: 40px; bottom: -15px; border-width: 12px 9px 0; border-top-color: var(--gw-line); }
    .say[data-pos="up"]::after { right: 43px; bottom: -9px; border-width: 9px 6px 0; border-top-color: var(--gw-ink); }
    .say[data-pos="left"] { right: calc(100% - var(--fw) * .12); top: calc(var(--fh) * .1); }
    .say[data-pos="left"]::before { right: -13px; top: 50%; margin-top: -9px; border-width: 9px 0 9px 12px; border-left-color: var(--gw-line); }
    .say[data-pos="left"]::after { right: -8px; top: 50%; margin-top: -6px; border-width: 6px 0 6px 9px; border-left-color: var(--gw-ink); }
    .say small { display: block; margin-bottom: 4px; font: 800 12px/1 var(--gw-tx); opacity: .65; text-transform: uppercase; letter-spacing: .06em; }
    @keyframes pop { from { opacity: 0; } to { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .say.on { animation: none; } }
    /* телефон (вариант стримера А): снизу кузнеца нет - в шапке окна выглядывает голова (mode="head"), реплика - строкой под шапкой (окно лавки) */
    @media (max-width: 480px) { :host(:not([mode="head"])) { display: none; } }
    :host([mode="head"]) { display: none; }
    @media (max-width: 480px) {
      :host([mode="head"]) { display: block; width: auto; height: auto; align-self: stretch; min-height: 52px; margin-bottom: calc(var(--head-pb, 10px) * -1); }
      :host([mode="head"]) .clip { left: var(--head-cx, 50%); right: auto; width: 64px; margin-left: -32px; }
      :host([off]) .clip { display: none; }
      :host([mode="head"]) .who { top: auto; bottom: 0; width: 64px; height: 80px; transform: translateY(40%); }
      :host([mode="head"][talking]) .who { transform: translateY(26%); }
      :host([mode="head"][paused]) .who { transform: translateY(34%); }
    }
    @media (max-width: 480px) and (prefers-reduced-motion: reduce) { :host([mode="head"]) .who, :host([mode="head"][talking]) .who { transform: translateY(34%); } }
  `];#i=0;constructor(){super(),this.line="",this.seq=0,this.paused=!1,this.label="Кузнец",this.mode="peek",this.off=!1,this.avoid=null,this._pos="up",this._on=!1}#n=()=>{this.mode==="peek"&&this.line&&this.#l()};connectedCallback(){super.connectedCallback(),addEventListener("resize",this.#n)}disconnectedCallback(){super.disconnectedCallback(),removeEventListener("resize",this.#n)}updated(t){this.toggleAttribute("talking",!!this.line),this.mode==="peek"&&(t.has("line")||t.has("seq"))&&this.#l()}async#l(){let t=++this.#i;if(this._on=!1,!this.line||!this.checkVisibility())return;let e=this.avoid?.()??[];for(let a of pe){if(this._pos=a,await this.updateComplete,t!==this.#i)return;let i=this.renderRoot.querySelector(".say")?.getBoundingClientRect();if(i&&i.left>=4&&i.top>=4&&i.right<=innerWidth-4&&i.bottom<=innerHeight-4&&!e.some(r=>de(i,r))){this._on=!0;return}}this._pos="none"}render(){return n`<div class="clip"><div class="who"><div class=${`sway ${this.seq%2?"a":"b"}`}><lg-icon set="ui" name="smith" label=${this.label}></lg-icon></div></div></div>
      ${this.mode==="peek"&&this.line&&this._pos!=="none"?n`<p class=${this._on?"say on":"say"} data-pos=${this._pos} role="status"><small>${this.label}</small>${this.line}</p>`:d}`}};customElements.get("lg-shop-smith")||customElements.define("lg-shop-smith",Q);b();w();f();var L=[2e4,3e4],Ut=4e3,he=1500,ce=new Set(["poor","buy","soldFew","soldMany","askRare","repaired","repairedAll"]),Vt=(o,t,e)=>!t||ce.has(o)||e>=he,ge={hello:["А, покупатель! Или опять просто погреться?","Заходи, только молот не трогай. Он кусается.","Добро пожаловать в лучшую кузню. Другой тут нет.","Железо есть, скидок нет. Смотри.","Ноги вытирай. Хотя тут и так всё в саже."],pick:["Хороший выбор. Ну, нормальный.","Это не ржавчина, это характер.","Сам ковал. В пятницу. После обеда.","Бери, пока я не передумал."],buy:["Носи на здоровье. Чинить - ко мне.","Продано! Деньги не возвращаю, сразу говорю.","Отличная сделка. Для меня.","Береги его. Хотя бы до ворот."],cart:["Продаёшь? Я дам за это… ну, что-нибудь дам.","Хм. Это сюда ещё и принесли.","Положи, посмотрим. Только не урони.","Из этого выйдет отличная подкова. Наверное."],soldFew:["Держи монетку. Не трать всё сразу.","Беру. Из жалости.","Ну хоть место в сумке освободил."],soldMany:["Ого, распродажа! Ты что, переезжаешь?","Столько железа! Неделю буду плавить.","Забираю всё. Казна плачет, но платит."],askRare:["Это же редкая вещь! Точно продаёшь?","Заточенное продаёшь? Ну, твоё дело. Подумай ещё раз.","Такую красоту - и в переплавку? Жми ещё раз, если уверен."],poor:["За такие деньги я и подкову не продам.","Монет маловато. Приходи, когда разбогатеешь.","В долг не даю. Даже героям."],bench:["Ой. Ну и где ты это так?","Подлатаем. Будет как новенькое. Почти.","Видал и похуже. Вчера. У тебя же.","Сейчас простучу, только не смотри под руку."],repaired:["Меч как новый. Ну, почти.","Готово! Постарайся его не грызть.","Держи. В следующий раз бей врага, а не стену."],repairedAll:["Всё починил! Можно снова ломать.","Весь твой хлам как новенький. Гордись.","Работы на неделю, а я за минуту. Мастер!"],whole:["Оно же целое. Чинить нечего, я тоже не волшебник.","Целую вещь чинить? Деньги некуда девать?","Это и так в порядке. Иди воюй."],idle:["Хм-хм. Молот, наковальня, тишина…","Эх, сейчас бы кого-нибудь подковать.","Говорят, где-то есть кузнецы с выходными.","Ты будешь что-нибудь брать или просто греешься?","Мой дед ковал мечи. А я торгуюсь. Прогресс."]},Wt={forge:ge};function Xt(o,t,e=Math.random()){if(!o.length)return"";let a=o.length>1?o.filter(i=>i!==t):o;return a[Math.min(a.length-1,Math.floor(e*a.length))]??""}b();w();f();var ue="smith_hammer",Jt=o=>{let t=Date.parse(o.replace(/(\.\d{3})\d+/,"$1"));return Number.isFinite(t)?t:0};function Qt(o,t){let e=[],a=new Map;for(let i of o){let r=i.items[0],s=r?t(r.item)??r.item:"",p=r?.n??1;if(i.kind==="repair"){let l=a.get(i.task);if(l){l.n++,l.row.coins+=i.coins,l.row.text=`Починил всё (${l.n})`,l.row.item=ue,l.row.group=!0;continue}let c={at:Jt(i.at),item:r?.item??"",text:`Починил: ${s}`,coins:i.coins};a.set(i.task,{row:c,n:1}),e.push(c)}else e.push({at:Jt(i.at),item:r?.item??"",text:i.kind==="buy"?`Купил: ${s}`:`Продал: ${s}${p>1?` ×${p}`:""}`,coins:i.coins})}return e}var be=new Set(["rare","epic","legendary"]),Z=30,we=6e3,fe=.43,C=110,ve=12,xe=70,y=o=>o.dur??u,O=o=>!!o&&rt(o.slot),tt=class extends x{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},shop:{type:String},_tab:{state:!0},_sel:{state:!0},_cart:{state:!0},_qty:{state:!0},_sold:{state:!0},_stand:{state:!0},_rar:{state:!0},_ask:{state:!0},_last:{state:!0},_pane:{state:!0},_narrow:{state:!0},_items:{state:!0},_busy:{state:!0},_wait:{state:!0},_toast:{state:!0},_card:{state:!0},_log:{state:!0},_say:{state:!0},_bench:{state:!0},_whole:{state:!0},_peek:{state:!0},_headAt:{state:!0},paused:{type:Boolean,reflect:!0}};static styles=[x.styles,Rt,qt,k`
    :host { display: contents; }
    [data-r="common"] { --rc: var(--gw-r-common); } [data-r="uncommon"] { --rc: var(--gw-r-uncommon); } [data-r="rare"] { --rc: var(--gw-r-rare); }
    [data-r="epic"] { --rc: var(--gw-r-epic); } [data-r="legendary"] { --rc: var(--gw-r-legendary); }
    lg-window { --lg-win-w: 1680px; --lg-win-h: min(1000px, calc(100dvh - 32px)); --lg-win-head-line: 3px solid var(--gw-line);
      --lg-win-head-inset: 18px; --lg-win-head-pad: 14px 0 8px; --lg-win-head-gap: 0; }
    @media (max-width: 700px) { lg-window { --gw-label-ls: .08em; --lg-win-head-inset: 10px; } }
    /* три колонки (как «Наковальня»): полки | прилавок | сумка; уже 1180 px тела окна - прилавок, под ним переключатель «Полки / Сумка» */
    .wb { container: sw / inline-size; height: 100%; }
    .wb:has(.cols) { overflow: auto; }
    .cols { box-sizing: border-box; display: grid; grid-template-columns: minmax(380px, 470px) minmax(460px, 1fr) minmax(400px, 520px);
      grid-template-rows: minmax(0, 1fr); grid-template-areas: "left mid right"; gap: 12px; height: 100%; padding-top: 20px; }
    .left { grid-area: left; } .mid { grid-area: mid; } .right { grid-area: right; }
    /* «Лавка»: левая колонка - два окна сверху вниз: «Покупка» (полки) и «Продажа» (корзина), каждое прокручивается само */
    .lcol { display: grid; grid-template-rows: minmax(0, 3fr) minmax(0, 2fr); gap: 24px; min-height: 0; min-width: 0; }
    .lcol > .panel { min-height: 0; }
    .sellp .cartzone { display: grid; grid-template-columns: repeat(auto-fill, minmax(68px, 1fr)); gap: 10px 8px; min-height: 104px; margin-top: 10px; padding: 8px;
      box-sizing: border-box; border: 3px dashed var(--gw-acc); border-radius: var(--gw-rc); background: color-mix(in srgb, var(--gw-card) 60%, transparent);
      transition: background-color .15s ease; user-select: none; -webkit-user-select: none; }
    .sellp .cartzone.none { grid-template-columns: 1fr; min-height: 140px; place-items: center; text-align: center; font: 600 14px/1.35 var(--gw-tx); color: var(--gw-mute); }
    .sellp .cartzone[data-drop] { background: color-mix(in srgb, var(--gw-focus) 22%, var(--gw-soft)); }
    .sellp .cartzone .ware { height: 88px; }
    .sellp .sum { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 10px; font: 800 15px/1.2 var(--gw-tx); color: var(--gw-title); --lg-coin-size: 18px; }
    .sellp .go .btn { min-width: 0; width: 100%; }
    .vsw.pane { display: none; }
    @container sw (max-width: 1179px) {
      .cols { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "mid" "pane" "side"; height: auto; padding-top: 16px; }
      .panel > .in { overflow: visible; }
      .vsw.pane { display: grid; grid-area: pane; justify-self: center; width: min(100%, 360px); margin: 6px 0 0; }
      .cols[data-pane="side"] .left, .cols[data-pane="cart"] .left, .cols[data-pane="bag"] .right { grid-area: side; }
      .cols[data-pane="side"] .right, .cols[data-pane="cart"] .right, .cols[data-pane="bag"] .left { display: none; }
      .cols[data-pane="side"] .sellp, .cols[data-pane="cart"] .buyp { display: none; }
      .lcol { grid-template-rows: none; }
      .vsw.pane[data-n="3"] { width: min(100%, 420px); }
      .vsw.pane[data-n="3"] button { min-width: 0; padding: 4px 6px; }
    }
    @container sw (max-width: 599px) {
      .cols .sheet { grid-template-columns: 1fr; }
      .cols .btn { min-width: 0; width: 100%; padding: 8px 12px; font-size: 17px; --lg-coin-size: 17px; }
      .cols .bench { grid-template-columns: 1fr; justify-items: center; }
      .cols .bench .name, .cols .bench .kind { text-align: center; }
      .cols .bench .bt { width: 100%; }
      .cols .counter .big { width: 104px; height: 104px; }
    }
    .panel { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line));
      border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: var(--gw-panel-sh, none);
      outline: var(--gw-card-line); outline-offset: -7px; clip-path: var(--gw-panel-clip, none); }
    .panel::after { content: ""; position: absolute; inset: calc(var(--gw-panel-bw, 3px) * -1); z-index: 1; border-radius: var(--gw-rc); background: var(--gw-panel-frame, none); pointer-events: none; }
    .panel > .in { flex: 1 1 auto; min-height: 0; overflow: auto; overflow-x: hidden; padding: 14px; scrollbar-width: thin; }
    .deco { position: absolute; top: var(--gw-deco-y, -18px); z-index: 2; --lg-icon-w: var(--gw-deco-w, 44px); --lg-icon-h: var(--gw-deco-h, 32px); pointer-events: none; }
    .deco.l { left: var(--gw-deco-x, 20px); rotate: var(--gw-deco-tilt, 0deg); }
    .deco.r { right: var(--gw-deco-x, 20px); transform: scaleX(-1); rotate: calc(var(--gw-deco-tilt, 0deg) * -1); }
    h3 { margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0);
      text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .sub { margin: 2px 0 0; color: var(--gw-mute); font: 600 13px/1.35 var(--gw-tx); }
    .sep { position: relative; z-index: 1; height: 0; margin: 22px 0 14px; border-top: var(--gw-sep); }
    :focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }

    /* ползунок вкладок (как «Заточка / Печати» и «Снаряжение / Облик») */
    .vsw { position: relative; isolation: isolate; display: grid; grid-template-columns: 1fr 1fr; gap: var(--gw-seg-gap, 4px); padding: var(--gw-seg-pad, 4px);
      margin-bottom: 8px; border: var(--gw-seg-bd, 0); border-radius: var(--gw-rt); background: var(--gw-seg-bg, var(--gw-chip)); overflow: hidden; flex-shrink: 0; }
    .vsw button { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; min-width: 140px; min-height: 40px; padding: 4px 14px;
      cursor: pointer; font: var(--gw-btw, 400) 14px/1 var(--gw-bt); border: 2px solid transparent; border-radius: var(--gw-seg-r, var(--gw-rt)); background: transparent;
      color: var(--gw-ink); clip-path: var(--gw-key-clip, none); text-transform: var(--gw-tab-case, none); letter-spacing: var(--gw-tab-ls, normal); transition: color .25s ease; }
    .vsw button[aria-selected="true"] { color: var(--gw-on-sel); }
    .vsw .thumb { position: absolute; z-index: 0; top: var(--gw-seg-pad, 4px); bottom: var(--gw-seg-pad, 4px); left: var(--gw-seg-pad, 4px);
      width: calc((100% - 2 * var(--gw-seg-pad, 4px) - var(--gw-seg-gap, 4px)) / 2); border-radius: var(--gw-seg-r, var(--gw-rt));
      background: var(--gw-sel-pat, none), var(--gw-key-on, var(--gw-sel)); box-shadow: var(--gw-key-on-sh, none); clip-path: var(--gw-key-clip, none); transition: transform .25s ease; }
    .vsw[data-on="2"] .thumb { transform: translateX(calc(100% + var(--gw-seg-gap, 4px))); }
    .vsw[data-n="3"] { grid-template-columns: 1fr 1fr 1fr; }
    .vsw[data-n="3"] .thumb { width: calc((100% - 2 * var(--gw-seg-pad, 4px) - 2 * var(--gw-seg-gap, 4px)) / 3); }
    .vsw[data-n="3"][data-on="3"] .thumb { transform: translateX(calc(200% + 2 * var(--gw-seg-gap, 4px))); }
    @media (prefers-reduced-motion: reduce) { .vsw .thumb, .vsw button { transition: none; } }

    /* слева: полки по стендам */
    .chips { display: flex; flex-wrap: wrap; gap: 4px; margin: 10px 0 2px; }
    .chips button { min-height: 32px; padding: 2px 10px; cursor: pointer; border: var(--gw-chips-bd, 2px solid var(--gw-line)); border-radius: var(--gw-chips-r, var(--gw-rt));
      background: var(--gw-chips-pat, none), var(--gw-key, var(--gw-chip)); color: var(--gw-ink); font: var(--gw-chips-font, 700 13px/1 var(--gw-tx)); clip-path: var(--gw-key-clip, none); }
    .chips button[aria-pressed="true"] { background: var(--gw-sel-pat, none), var(--gw-key-on, var(--gw-sel)); color: var(--gw-on-sel); }
    /* фильтр по редкости: у кнопки - кружок цвета редкости (как рамка вещи), выбранная - ещё и полоса этого цвета снизу */
    .chips.rar { margin-top: 6px; }
    .chips.rar button { display: inline-flex; align-items: center; gap: 6px; }
    .chips.rar button[data-r]::before { content: ""; width: 10px; height: 10px; flex: none; box-sizing: border-box; border: 2px solid var(--gw-line); border-radius: 50%; background: var(--rc); }
    .chips.rar button[data-r][aria-pressed="true"] { box-shadow: inset 0 -4px 0 var(--rc); }
    .stand { margin-top: 14px; }
    .stand h4 { display: flex; align-items: baseline; gap: 8px; margin: 0 0 6px; font: var(--gw-hdw, 400) 16px/1.2 var(--gw-hd); color: var(--gw-title);
      text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .stand h4 small { font: 700 11px/1.2 var(--gw-tx); color: var(--gw-acc); text-transform: none; letter-spacing: 0; }
    /* полка: вещи стоят на доске (толстая линия снизу каждого ряда - фон сетки) */
    /* ряд - 98 px вещи и 12 px щели: доска (6 px) - в щели под каждым рядом, шаг узора 110 px = ряд + щель */
    .shelf { display: grid; grid-template-columns: repeat(auto-fill, minmax(68px, 1fr)); gap: 12px 8px; padding: 4px 0 8px; user-select: none; -webkit-user-select: none;
      background: repeating-linear-gradient(to bottom, transparent 0 100px, var(--gw-line) 100px 106px, transparent 106px 110px); background-position: 0 4px; }
    .ware { position: relative; display: grid; justify-items: center; align-content: start; gap: 3px; min-width: 0; height: 98px; padding: 4px 2px 0; cursor: pointer;
      color: var(--gw-ink); font: inherit; border: 0; background: none; -webkit-touch-callout: none; }
    .ware .ic { display: grid; place-items: center; width: 60px; height: 60px; box-sizing: border-box; border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line));
      border-radius: var(--gw-cell-r, var(--gw-rc)); background: var(--gw-cell, var(--gw-soft)); box-shadow: 0 3px 0 var(--rc, var(--gw-line)); transition: transform .12s ease; }
    .ware:hover .ic { transform: translateY(-2px); }
    .ware[aria-pressed="true"] .ic { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .ware .pr { width: calc(100% + 6px); max-width: none; overflow: hidden; justify-content: center; --lg-coin-size: 14px; --lg-coin-gap: 3px; --lg-coin-igap: 2px; font: 700 13px/1.1 var(--gw-tx); }   /* 11.12: монеты не мельче 13 px */
    .ware.poor .pr { color: var(--gw-badtx, var(--gw-bad)); }

    /* середина: прилавок */
    .mid > .in { display: flex; flex-direction: column; align-items: center; }
    /* 10.12 (правка стримера перед показом): кузнец - не в панели, выглядывает из-за нижнего края экрана справа (слот peek окна, #peek()).
       Окно в одну колонку (телефон, узкий экран) - он над низом содержимого: снизу отступ на его высоту (25% экрана), последнее не под ним.
       Сумка на ПК - отступ снизу, чтобы прокрученные вещи не оставались под ним */
    @container sw (max-width: 1179px) { .cols { padding-bottom: calc(25vh + 12px); } }
    /* телефон (вариант стримера А): кузнеца снизу нет - голова в шапке, реплика - строкой под шапкой на своём постоянном месте (2 строки, ничего не
       прыгает); отступа снизу нет */
    .sayline { display: none; }
    @media (max-width: 480px) {
      .cols { padding-bottom: 0; }
      .sayline { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; gap: 0 8px; box-sizing: border-box; height: calc(3 * 1.3 * 15px + 18px); overflow: hidden;
        margin: 8px 0 0; padding: 7px 12px; border: 2px solid var(--gw-line);
        border-radius: var(--gw-rc); background: var(--gw-soft); color: var(--gw-ink); font: 700 15px/1.3 var(--gw-tx); }
      .sayline small { font: 800 11px/1.3 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
      .sayline .tx { min-width: 0; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
      .sayline.quiet { color: var(--gw-mute); font-weight: 600; }
      lg-shop-smith[mode="head"] { --head-pb: 8px; }
      .sayline.withhead { padding-right: 76px; }
      .sayline lg-shop-smith.inhead { position: absolute; right: 6px; top: 0; bottom: 0; width: 64px; min-height: 0; margin: 0; --head-cx: 32px; }
    }
    @container sw (min-width: 1180px) { .right > .in { padding-bottom: 120px; } }
    .counter { display: grid; justify-items: center; gap: 4px; width: min(100%, 540px); margin-top: 10px; }
    .board { position: relative; display: grid; place-items: center; width: 100%; height: 170px; }
    .board::after { content: ""; position: absolute; left: 6%; right: 6%; bottom: 8px; height: 14px; border: 3px solid var(--gw-line); border-radius: var(--gw-rt);
      background: var(--gw-panel-pat, none), var(--gw-soft); box-shadow: 0 5px 0 var(--gw-line); }
    .big { position: relative; z-index: 1; display: grid; place-items: center; box-sizing: border-box; width: 132px; height: 132px; margin-bottom: 18px; padding: 0; cursor: grab;
      border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line)); border-radius: var(--gw-rc); background: var(--gw-slot, var(--gw-soft)); box-shadow: 0 4px 0 var(--rc, var(--gw-line));
      color: var(--gw-mute); font: inherit; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    .big.none { border-style: dashed; box-shadow: none; cursor: default; background: color-mix(in srgb, var(--gw-slot, var(--gw-soft)) 60%, transparent); }
    .big .hint { padding: 0 10px; font: 700 12px/1.25 var(--gw-tx); text-align: center; }
    .big .enh { position: absolute; left: 6px; top: 6px; padding: 2px 6px; border-radius: var(--gw-rt); background: var(--gw-acc); color: var(--gw-on-acc);
      font: var(--gw-hdw, 400) 13px/1.2 var(--gw-num, var(--gw-hd)); }
    .name { margin: 2px 0 0; font: var(--gw-hdw, 400) 22px/1.2 var(--gw-hd); color: var(--rc, var(--gw-title)); text-align: center; }
    .kind { margin: 0; color: var(--gw-mute); font: 600 13px/1.35 var(--gw-tx); text-align: center; }
    .kind .other { color: var(--gw-badtx, var(--gw-bad)); }
    .sheet { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; margin-top: 8px; }
    .sheet.one { grid-template-columns: 1fr; }
    .box { padding: 10px 12px; border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-soft); min-width: 0; }
    .box h4 { margin: 0 0 6px; font: 700 12px/1.2 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
    .row { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 0; border-bottom: var(--gw-sep); font: 600 15px/1.3 var(--gw-tx); }
    .row:last-child { border-bottom: 0; }
    .row b { font: var(--gw-hdw, 400) 14px/1.3 var(--gw-num, var(--gw-hd)); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .row .up { color: var(--gw-acc); } .row .down { color: var(--gw-badtx, var(--gw-bad)); }
    .row.sum { font-weight: 800; } .row.sum span { color: var(--gw-title); }
    .note { margin: 4px 0 0; font: 600 12px/1.35 var(--gw-tx); color: var(--gw-mute); }
    .go { display: grid; justify-items: center; gap: 6px; width: 100%; margin-top: 12px; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-width: 240px; min-height: 52px; padding: 8px 24px; cursor: pointer;
      font: var(--gw-btw, 400) 20px/1 var(--gw-bt); color: var(--gw-on-acc); border: var(--gw-btn-bw, 3px) solid var(--gw-line); border-radius: var(--gw-rt);
      background: var(--gw-acc); box-shadow: 0 4px 0 var(--gw-line); transition: transform .1s ease; --lg-coin-size: 20px; }
    /* 11.12 (правка стримера: длинные суммы - в одну строку): сумма в кнопке и в итогах не переносится по монетам; узко - сумма целиком под
       подписью кнопки («Продать всё за» / «1 з 99 с 99 б») */
    .btn { flex-wrap: wrap; row-gap: 4px; text-align: center; --lg-coin-wrap: nowrap; --lg-coin-gap: 6px; --lg-coin-igap: 3px; }
    .btn lg-coins, .row lg-coins, .pay lg-coins, .sum lg-coins, .act lg-coins { flex: none; max-width: none; --lg-coin-wrap: nowrap; }
    .row b lg-coins { font-size: 15px; }   /* 11.12: сумма в строке итога - не мельче 15 px (числа характеристик - 14 px) */
    .btn:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--gw-line); }
    .btn:disabled { opacity: .5; cursor: default; transform: none; }
    .btn.warn { background: var(--gw-bad); color: var(--gw-on-bad, #fff); }
    .why { margin: 0; color: var(--gw-mute); font: 600 13px/1.3 var(--gw-tx); text-align: center; }
    .why.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .last { margin: 8px 0 0; font: 700 14px/1.3 var(--gw-tx); color: var(--gw-acc); text-align: center; }
    .pay { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); }   /* 11.12: цена - не мельче 15 px */

    /* справа: сумка и кошелёк */
    .wallet { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 14px; padding: 10px 14px; border: 2px solid var(--gw-line);
      border-radius: var(--gw-rc); background: var(--gw-soft); font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-coin-size: 22px; }
    .wallet lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); }

    /* починка */
    /* кукла «Починки» (правки стримера 10.12): сверху панели, по центру по ширине, подиум целиком; под ней - журнал кузни */
    .left lg-hero-doll { width: 100%; margin-top: 26px; }
    .left lg-hero-doll.st-legion { --gw-lamp-w: 165px; --gw-lamp-h: 315px; --gw-lamp-ml: -82px; --gw-lamp-y: 14px; }
    .left lg-hero-doll:not([compact]) { --sw: 140px; --sh: 100px; --art: 38px; --gap: 12px; }
    .rlist { display: grid; gap: 8px; width: 100%; margin: 12px 0 0; padding: 0; list-style: none; }
    .rrow { display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; align-items: center; gap: 10px; padding: 6px 10px 6px 6px; border: 2px solid var(--gw-line);
      border-radius: var(--gw-rc); background: var(--gw-soft); }
    .rrow.on { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .rrow .ic { display: grid; place-items: center; width: 52px; height: 52px; box-sizing: border-box; border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line));
      border-radius: var(--gw-rt); background: var(--gw-slot, var(--gw-card)); }
    .rrow .tx { display: grid; gap: 4px; min-width: 0; }
    .rrow .tx b { font: var(--gw-btw, 400) 15px/1.2 var(--gw-bt); color: var(--rc, var(--gw-ink)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .rrow .tx small { font: 600 12px/1.2 var(--gw-tx); color: var(--gw-mute); }
    .rrow .tx small.low { color: var(--gw-badtx, var(--gw-bad)); }
    .rrow .act { display: flex; align-items: center; gap: 10px; }
    .dbar { height: 8px; border: 2px solid var(--gw-line); border-radius: 999px; background: var(--gw-card); overflow: hidden; }
    .dbar i { display: block; height: 100%; background: var(--gw-acc); transform-origin: left; }
    .dbar.low i { background: var(--gw-bad); }
    .take { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 4px 12px; cursor: pointer; font: var(--gw-btw, 400) 14px/1 var(--gw-bt); color: var(--gw-ink);
      border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-soft); box-shadow: 0 3px 0 var(--gw-line); --lg-coin-size: 15px; }
    .take:disabled { opacity: .5; cursor: default; }
    /* верстак «Починки»: пусто - зона приёма; с вещью - рисунок, прочность, цена, «Починить» */
    .bench { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 16px; width: min(100%, 540px); margin-top: 8px; padding: 14px;
      box-sizing: border-box; border: 3px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-soft); box-shadow: 0 5px 0 var(--gw-line); }
    .bench:has(.spot) { grid-template-columns: 1fr; padding: 10px; }
    .spot { display: grid; justify-items: center; gap: 6px; min-height: 150px; align-content: center; padding: 12px; text-align: center; border: 3px dashed var(--gw-acc);
      border-radius: var(--gw-rc); background: color-mix(in srgb, var(--gw-card) 60%, transparent); transition: transform .15s ease, background-color .15s ease; }
    .spot b { font: var(--gw-hdw, 400) 22px/1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .spot span { font: 600 14px/1.35 var(--gw-tx); color: var(--gw-mute); }
    .spot em { font: 700 13px/1.3 var(--gw-tx); font-style: normal; color: var(--gw-acc); }
    .spot[data-drop] { background: color-mix(in srgb, var(--gw-focus) 22%, var(--gw-soft)); }
    .spot[data-drop="hover"] { transform: scale(1.03); }
    .bench .big { width: 120px; height: 120px; margin: 0; }
    .bench .bt { display: grid; gap: 6px; min-width: 0; }
    .bench .name { margin: 0; text-align: left; font-size: 20px; }
    .bench .kind { text-align: left; }
    .bench .btn { min-width: 0; width: 100%; min-height: 46px; font-size: 18px; }
    .durrow { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px; }
    .durrow b { font: var(--gw-hdw, 400) 15px/1 var(--gw-num, var(--gw-hd)); } .durrow b.low { color: var(--gw-badtx, var(--gw-bad)); }
    .lh { width: 100%; margin: 18px 0 0; font: 700 12px/1.2 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
    .rlist li { display: block; }
    button.rrow { width: 100%; cursor: pointer; color: var(--gw-ink); font: inherit; text-align: left; }
    button.rrow:hover { transform: translateX(2px); }
    .empty { width: 100%; box-sizing: border-box; margin: 12px 0 0; padding: 18px; border: 2px dashed var(--gw-line); border-radius: var(--gw-rc); color: var(--gw-mute);
      font: 600 14px/1.4 var(--gw-tx); text-align: center; }
    .empty b { display: block; margin-bottom: 4px; font: var(--gw-hdw, 400) 18px/1.2 var(--gw-hd); color: var(--gw-title); }
  `];#i(){let t=this.#e.keeper;if(!t)return d;let e=this._peek,i=!!(this.#d.tipId!==null||this._qty||this._card||this.#d.menuOpen)||this.#B===this.#o?"":this._say;return n`<lg-shop-smith slot="peek-head" mode="head" ?off=${this._headAt!=="header"} label=${t} .line=${this._say} seq=${this.#o} ?paused=${this.#r.bg}></lg-shop-smith>
      <lg-shop-smith slot="peek" label=${t} .line=${i} seq=${this.#o} ?paused=${this.#r.bg} .avoid=${this.#w}
      ${G(r=>{r instanceof HTMLElement&&r.style.setProperty("--peek-h",`${e}px`)})}></lg-shop-smith>`}#n(){if(!this.open||!this.#e.keeper)return;let t=innerWidth,e=innerHeight,a=(this.renderRoot.querySelector(".wb")?.clientWidth??0)<1180,i;if(t<=480||a)i=e*.25;else{let r=e*fe,s=this.renderRoot.querySelector("lg-window")?.shadowRoot?.querySelector(".win")?.getBoundingClientRect(),p=s?Math.min(r,(t-s.right-ve)/Ft*Kt):0,l=this.renderRoot.querySelector(".wallet")?.getBoundingClientRect();i=p>=C?p:Math.max(C,Math.min(r,l&&l.height?e-l.bottom-16:C))}i=Math.round(i),Math.abs(i-this._peek)>1&&(this._peek=i),t<=480&&this.#l()}#l(){let t=this.renderRoot.querySelector('lg-shop-smith[mode="head"][slot="peek-head"]'),e=this.renderRoot.querySelector("lg-window")?.shadowRoot;if(!t||!e)return;let a=t.getBoundingClientRect();if(!a.width)return;let i=[...e.querySelectorAll("header h2, .lpic, .hpic, .x, .tail path, .tail circle, .tail ellipse, .tail rect, .tail polygon, .tail line, .tail polyline")].map(l=>l.getBoundingClientRect()).filter(l=>l.width>0&&l.height>0&&l.bottom>a.top&&l.top<a.bottom),r=[{a:a.left,z:a.right}];for(let l of i)r=r.flatMap(c=>l.right+6<=c.a||l.left-6>=c.z?[c]:[{a:c.a,z:l.left-6},{a:l.right+6,z:c.z}]).filter(c=>c.z>c.a);let s=null;for(let l of r)(!s||l.z-l.a>s.z-s.a)&&(s=l);let p=s&&s.z-s.a>=xe?"header":"line";s&&p==="header"&&t.style.setProperty("--head-cx",`${Math.round((s.a+s.z)/2-a.left)}px`),p!==this._headAt&&(this._headAt=p)}#s(){let t=this.#e.keeper;if(!t)return d;let e=this._headAt==="line"?n`<lg-shop-smith class="inhead" mode="head" label=${t} .line=${this._say} seq=${this.#o} ?paused=${this.#r.bg}></lg-shop-smith>`:d,a=`sayline${this._say?"":" quiet"}${this._headAt==="line"?" withhead":""}`;return n`<p class=${a} role="status"><small>${t}</small><span class="tx">${this._say||n`<span aria-hidden="true">стучит молотом</span>`}</span>${e}</p>`}#w=()=>{let t=this.renderRoot,e=t.querySelector("lg-window")?.shadowRoot;return[...t.querySelectorAll("button, input, select, .wallet, .sum, .pay, .row, .cartzone, .bench, .rlist, .shelf, .chips, .counter, .vsw, .why, .last, lg-hero-bag, lg-hero-doll, lg-shop-journal, lg-shop-qty, lg-item-tip, .toast"),...e?.querySelectorAll(".x, header h2")??[]].map(i=>i.getBoundingClientRect()).filter(i=>i.width>0&&i.height>0)};#g=!1;#L=()=>{this.#C()};#C(){this.#g||(this.#g=!0,E(0).then(()=>{this.#g=!1,this.#n()}))}#et(){let t=this._card,e=t?this.menu(t.id,t.from).filter(a=>a.act!=="info").map(a=>({id:a.act,label:a.label})):[];return n`<lg-item-card ?open=${!!t} ?sheet=${!!t?.sheet} ?busy=${this.busy()} ch=${this.ch} .entry=${t?.entry??null} .anchor=${t?.anchor??null} .acts=${e}
      @lg-card-close=${a=>{a.stopPropagation();let i=this._card?.anchor;this._card=null,i?.isConnected&&i.focus()}}
      @lg-item-act=${a=>{a.stopPropagation();let i=this._card;i&&this.choose(a.detail.cmd,i.id,i.from,i.anchor)}}></lg-item-card>`}#O=0;#$=!1;#k=0;#S=0;#o=0;#D=0;#B=-1;#R=0;#E=!1;#f=null;#T=()=>{this._narrow=!!this.#f?.matches};#p=[];#H=0;#r=new ut(this);#u=new ot(this);#d=new Et(this);#t=new _t(this,{load:()=>this.#it(),pollMs:12e4,bg:this.#r});constructor(){super(),this.open=!1,this.ch="",this.shop="forge",this._tab="shop",this._sel=null,this._cart=[],this._qty=null,this._sold="",this._stand="all",this._rar="all",this._ask=!1,this._last="",this._pane="side",this._narrow=!1,this._items=null,this._busy=!1,this._wait=!1,this._toast="",this._card=null,this._bench=0,this._say="",this._peek=C,this._headAt="",this._log=[],this._whole="",this.paused=!1}get#e(){return U[this.shop]??F}connectedCallback(){super.connectedCallback(),mt().then(t=>{t&&(this._items=t)}),this.#f=matchMedia("(max-width: 700px)"),this.#f.addEventListener("change",this.#T),this.#T(),addEventListener("resize",this.#L)}disconnectedCallback(){super.disconnectedCallback(),this.#f?.removeEventListener("change",this.#T),removeEventListener("resize",this.#L)}updated(t){this.open&&(t.has("open")||t.has("_tab")||t.has("_narrow")||t.has("_items")||t.has("_pane")||!this.#j)&&(this.#j=!!this.#t.data,this.#C())}#j=!1;#at(){return zt(this.#t)}async#it(){if(!this.ch)return null;let[t,e]=await Promise.all([ht(this.ch),ct(this.ch)]);if(t==="none")throw Pt();let a=`Не загрузилось: ${V(this.#e,this.#u.style)}`;if(t==="down"||"slow"in t)throw K(t,a);if(e==="down"||"slow"in e)throw K(e,a);return this.#N(t)?{view:t,bag:e}:this.#t.data??null}#N(t){if(t.door===this.#e.id)this.#$=!0,this._wait=!1;else{if(this.#$||this.#k>=It)return this._wait=!1,this.#G(),!1;this.#k++,this._wait=!0,E(At).then(()=>{this.#t.nudge()})}return!0}#G(){this.#M||(this.#M=!0,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0})))}#M=!1;#Y(t){let e=++this.#O;this._toast=t,E(we).then(()=>{this.#O===e&&(this._toast="")})}async#h(t,e){let a=this.ch;this._busy=!0,this._toast="";try{let i=await $t(a,t,{...t==="move"||t==="sort"||t==="equip"||t==="unequip"?{}:{shop:this.#e.id},...e,win:1}),r=i!=="down"&&i.ok&&i.reply&&typeof i.reply=="object"?i.reply:null,s=r?.win;if(s&&typeof s=="object"&&s.view&&typeof s.view=="object"&&s.bag&&typeof s.bag=="object"&&this.ch===a){let p=pt(s.view);this.#N(p)&&this.#t.set({view:p,bag:dt(s.bag)})}else await this.#t.nudge();return i==="down"?this.#Y("Шлюз не ответил - попробуй ещё раз"):i.ok||(i.error===Ot?this.#G():this.#Y(i.error)),this._tab==="repair"&&this.ch===a&&this.#P(),i==="down"||!i.ok?i:{ok:!0,reply:r&&"r"in r?r.r:i.reply}}finally{this._busy=!1}}sort(t){this.ch&&!this._busy&&!this._wait&&this.#h("sort",{by:t})}async#P(){let t=this.ch,e=++this.#S;if(!t)return;let a=await gt(t,this.#e.id);a==="down"||e!==this.#S||t!==this.ch||(this._log=Qt(a,i=>m(i)?.name))}#q(t,e){let a=e==="ware"?this.#p[t-1]:e==="counter"&&this._sel?.kind==="ware"?this._sel.item:void 0;if(a)return{id:0,item:a,enh:0,place:"shop",n:1};let i=e==="jrn"?this._log[t-1]:void 0;return i?i.group?null:{id:0,item:i.item,enh:0,place:"shop",n:1}:this.#t.data?.bag.items.find(r=>r.id===t&&(r.place==="bag"||r.place==="worn"))??null}entry(t,e){let a=this.#q(t,e);if(!a)return null;let i=a.place==="bag"||a.place==="worn";return{item:a.item,worn:i&&a.place==="worn",wear:i&&O(m(a.item)),enh:a.enh,n:a.n}}plan(t,e){let a=this.renderRoot,i=a.querySelector("lg-hero-bag"),r=a.querySelector("lg-hero-doll"),s=this.#q(t,e);if(!s||!i||this.busy())return null;let p=[],l=()=>{i.gridEl&&p.push({el:i.gridEl,to:"bag"})};if(this._tab==="shop"){let c=a.querySelector(".cartzone");e==="ware"||e==="counter"?(p.push(...A(i,"bag",!0)),l()):e==="cart"?(p.push(...A(i,"bag")),l()):e==="bag"&&(c&&p.push({el:c,to:"cart"}),p.push(...A(i,"cell")))}else{let c=a.querySelector(".bench [data-bench]");e==="bench"?l():(e==="bag"||e==="worn"||e==="rep")&&c&&p.push({el:c,to:"bench"}),e==="bag"&&p.push(...A(i,"cell"))}return p.length?{item:s.item,targets:p,hosts:r?[i,r]:[i]}:null}drop(t,e,a){if(!this.busy()){if(e.to==="cell"){e.cell!==void 0&&this.#U(t,e.cell);return}if(this._tab==="repair"){a==="bench"?this._bench=0:e.to==="bench"&&this.#m(t);return}if(a==="ware"&&e.to==="bag"){let i=this.#p[t-1];i&&this.#I(i,e.cell)}else if(a==="bag"&&e.to==="cart")this.#v(t);else if(a==="cart"&&e.to==="bag")this.#x(t),e.cell!==void 0&&e.cell!==this.#F(t)&&this.#U(t,e.cell);else if(a==="counter"&&e.to==="bag"){let i=this._sel;i&&this.#I(i.item,e.cell)}}}pick(t,e){if(!(this._busy||this._wait))if(e==="ware"){let a=this.#p[t-1];a&&this.#y({kind:"ware",item:a})}else e==="counter"?this.#y(null):e==="bag"?this.#bt(t):e==="cart"?this.#V(t):e==="worn"||e==="rep"?this.#m(t):e==="bench"&&(this._bench=0)}quick(t,e){if(this._busy||this._wait)return!0;if(this._tab==="repair")return e==="bench"?(this._bench=0,!0):e!=="bag"&&e!=="worn"&&e!=="rep"?!1:(this.#m(t),!0);if(e==="ware"){let a=this.#p[t-1];return a&&this.#y({kind:"ware",item:a}),!!a}return e==="bag"?this.#K(t)?(this.#v(t),!0):!1:e==="cart"?(this.#V(t),!0):e==="counter"?(this.#y(null),!0):!1}menu(t,e){let a=this.entry(t,e);if(!a)return[];let i=[],r=e==="bag"||e==="worn"||e==="rep",s=this._tab==="shop",p=this.#c(t)>0,l=!s&&this._bench===t;return s?(e==="bag"&&this.#K(t)&&i.push({act:"cart",label:"В продажу"}),(e==="bag"||e==="cart")&&p&&i.push({act:"off",label:"Вынуть из продажи"})):r&&!l?i.push({act:"bench",label:"На верстак"}):e==="bench"&&i.push({act:"off",label:"Убрать с верстака"}),Tt(a,i,{equip:r&&!p&&!l})}choose(t,e,a,i){if(t==="info"){this.card(e,a,i,this._narrow);return}if(this.busy())return;let r=!!this._card;this._card=null,t==="cart"?this.#v(e):t==="bench"?this.#m(e):t==="off"?a==="bench"?this._bench=0:this.#x(e):(t==="equip"||t==="unequip")&&this.ch&&this.#h(t,{id:e}),r&&this.updateComplete.then(()=>{i.isConnected&&i.focus()})}card(t,e,a,i){let r=this.#q(t,e);r&&(this._card={id:t,from:e,entry:r,anchor:a,sheet:i})}busy(){return this._busy||this._wait}scrollRoots(){let t=this.renderRoot.querySelector("lg-window")?.shadowRoot;return t?[this.renderRoot,t]:[this.renderRoot]}carded(){return!!this._card}#K(t){let e=this.#t.data?.bag.items.find(a=>a.id===t&&a.place==="bag");return!!e&&R(e.item)&&this.#c(t)<e.n}#F(t){let e=this.#t.data?.bag;return e?kt(e.items,Math.min(e.size,60)).get(t):void 0}async#U(t,e){this._busy||this._wait||!this.ch||this.#F(t)===e||await this.#h("move",{id:t,cell:e})}#c(t){return this._cart.find(e=>e.id===t)?.n??0}#v(t){let e=this.#t.data?.bag.items.find(a=>a.id===t&&a.place==="bag");if(!(!e||this._busy||this.#c(t)>=e.n)){if(this._ask=!1,this._sold="",!R(e.item)){this._sold=`${m(e.item)?.name??e.item}: ${Bt}`;return}if(e.n>1){this._qty={id:t,edit:!1};return}this.#z(t,1)}}#z(t,e){if(this._busy)return;let a=this.#t.data?.bag.items.find(s=>s.id===t&&s.place==="bag"&&R(s.item)),i=Math.max(0,Math.min(a?.n??0,e));i>this.#c(t)&&this.#a("cart");let r=this._cart.filter(s=>s.id!==t);this._cart=i>0?this.#c(t)?this._cart.map(s=>s.id===t?{id:t,n:i}:s):[...r,{id:t,n:i}]:r,this._ask=!1}#x(t){this.#z(t,0)}#V(t){if(this._busy)return;let e=this.#t.data?.bag.items.find(a=>a.id===t&&a.place==="bag");e&&e.n>1?this._qty={id:t,edit:!0}:this.#x(t)}#rt(t){let e=this._qty,a=e?t.bag.items.find(l=>l.id===e.id&&l.place==="bag"):void 0,i=a?m(a.item):void 0;if(!e||!a||!i)return d;let r=this.#c(a.id),s=e.edit?a.n:a.n-r,p=()=>{this._qty=null,this.updateComplete.then(()=>{this.renderRoot.querySelector(`.cartzone [data-id="${a.id}"]`)?.focus()})};return n`<lg-shop-qty item=${a.item} tid=${a.id} name=${i.name} max=${s} value=${e.edit?r:s} .price=${I(i,a.dur)}
      heading="Сколько продать?" ok="В продажу" ?removable=${e.edit}
      @lg-qty-ok=${l=>{l.stopPropagation(),this.#z(a.id,e.edit?l.detail.n:r+l.detail.n),p()}}
      @lg-qty-remove=${l=>{l.stopPropagation(),this.#x(a.id),p()}}
      @lg-qty-cancel=${l=>{l.stopPropagation(),p()}}></lg-shop-qty>`}#W(t){return this._cart.flatMap(({id:e,n:a})=>{let i=t.bag.items.find(l=>l.id===e&&l.place==="bag"&&R(l.item)),r=i?m(i.item):void 0,s=Math.min(a,i?.n??0),p=r&&i?I(r,i.dur):0;return i&&r&&s>0?[{it:i,b:r,n:s,one:p,price:p*s}]:[]})}#y(t){if(this._busy)return;this._sel=t,this._ask=!1,this._last="";let e=this.#t.data;if(t){let a=m(t.item);this.#a(a&&e&&_(a)>e.view.coins?"poor":"pick")}t&&this._narrow&&this.updateComplete.then(()=>{this.renderRoot.querySelector(".counter")?.scrollIntoView({block:"start"})})}#m(t){if(this._busy)return;let e=this.#t.data?.bag.items.find(i=>i.id===t&&(i.place==="bag"||i.place==="worn")),a=e?m(e.item):void 0;if(!e||!a||!O(a)){this._whole=a?`${a.name}: не снаряжение - не чинится`:"";return}if(this._last="",y(e)>=u){this._whole=`${a.name}: чинить не нужно`,this.#a("whole");return}this._whole="",this._bench=t,this.#a("bench"),this._narrow&&this.updateComplete.then(()=>{this.renderRoot.querySelector(".bench")?.scrollIntoView({block:"start"})})}#a(t,e=!0){let a=Wt[this.#e.id]?.[t];if(e&&this.#R++,!a||!Vt(t,!!this._say,performance.now()-this.#D))return;let i=++this.#o;this.#D=performance.now(),this._say=Xt(a,this._say),E(Ut).then(()=>{this.#o===i&&(this._say="")})}#A(){if(this.#E||this.#r.bg||!this.open)return;this.#E=!0;let t=this.#R,e=L[0]+Math.random()*(L[1]-L[0]);E(e).then(()=>{this.#E=!1,!(!this.isConnected||!this.open||this.#r.bg)&&(t===this.#R&&!this._qty&&this.#a("idle",!1),this.#A())})}async#I(t,e){let a=this.#t.data,i=m(t),r=this.ch;if(!a||!i||!r||this._busy||this._wait)return;let s=_(i),p=a.bag.size-a.bag.used;if(s>a.view.coins||p<=0){this._last=s>a.view.coins?"Не хватает монет":"Сумка полна",s>a.view.coins&&this.#a("poor");return}this._last="";let l=await this.#h("shopBuy",{item:t,price:s,...e!==void 0?{cell:e}:{}});l!=="down"&&l.ok&&this.ch===r&&(this._last=`Куплено: ${i.name}`,this.#a("buy"))}async#X(){let t=this.#t.data,e=this.ch;if(!t||!e||this._busy||this._wait)return;let a=this.#W(t),i=a.reduce((s,p)=>s+p.price,0);if(!a.length)return;this._ask=!1;let r=await this.#h("shopSell",{lines:a.map(s=>({id:s.it.id,n:s.n,price:s.one})),total:i});r==="down"||!r.ok||this.ch!==e||(this._cart=[],this.#a(i>=500?"soldMany":"soldFew"),this._sold=`Продано: ${a.map(s=>`${s.b.name}${s.n>1?` ×${s.n}`:""}`).join(", ")}`)}async#J(t){let e=this.#t.data,a=this.ch,i=t.reduce((s,p)=>s+p.price,0);if(!e||!a||!t.length||i>e.view.coins||this._busy||this._wait)return;this._whole="",this._last="";let r=await this.#h("repair",{lines:t.map(s=>({id:s.it.id,dur:y(s.it),price:s.price})),total:i});r==="down"||!r.ok||this.ch!==a||(t.some(s=>s.it.id===this._bench)&&(this._bench=0),this._last=t.length>1?`Починено вещей: ${t.length}`:`Починено: ${t[0].b.name}`,this.#a(t.length>1?"repairedAll":"repaired"))}#b(){return n`<lg-icon class="deco l" set="hero" name="deco"></lg-icon><lg-icon class="deco r" set="hero" name="deco"></lg-icon>`}#Q(t,e,a=""){let i=Math.max(0,t.findIndex(r=>r[2]))+1;return n`<div class=${`vsw ${a}`} data-n=${t.length} data-on=${i} role="tablist" aria-label=${e}><i class="thumb" aria-hidden="true"></i>
      ${t.map(r=>n`<button type="button" role="tab" aria-selected=${r[2]?"true":"false"} @click=${r[1]}>${r[0]}</button>`)}</div>`}#st(t){let e=this.#e,a=this._items?jt(e,Object.values(this._items)):[];this.#p=a.flatMap(h=>h.items.map(S=>S.id));let i=t.view.cls,r=this._sel?.kind==="ware"?this._sel.item:null,s=(h,S)=>n`<button type="button" aria-pressed=${this._stand===h?"true":"false"}
      @click=${()=>{this._stand=h}}>${S}</button>`,p=Nt(a),l=p.includes(this._rar)?this._rar:"all",c=(h,S)=>n`<button type="button" data-r=${h==="all"?d:h} aria-pressed=${l===h?"true":"false"}
      @click=${()=>{this._rar=h}}>${S}</button>`,q=0,g=0,z=a.map(h=>{let S=q;q+=h.items.length;let D=h.items.map(($,B)=>({it:$,i:B})).filter($=>l==="all"||v($.it.rarity)===l);return this._stand!=="all"&&this._stand!==h.stand.key||!D.length?d:(g+=D.length,n`<section class="stand" aria-label=${h.stand.name}>
        <h4>${h.stand.name}${h.stand.roles.includes(i)?n`<small>твой класс</small>`:d}</h4>
        <div class="shelf">${D.map(({it:$,i:B})=>{let H=_($);return n`<button type="button" class=${`ware${H>t.view.coins?" poor":""}`} data-r=${v($.rarity)}
            data-drag="ware" data-id=${S+B+1} aria-pressed=${r===$.id?"true":"false"} aria-label=${`${$.name}: ${H}`}>
            <span class="ic"><lg-item-art item=${$.id} size="48"></lg-item-art></span><lg-coins class="pr" short parts="2" fit .n=${H}></lg-coins></button>`})}</div></section>`)});return n`<section class="panel buyp" aria-label="Покупка">${this.#b()}<div class="in">
      <h3>Покупка</h3><p class="sub">Товар кузнеца. Нажми - на прилавок, перетащи в сумку - купишь сразу</p>
      <div class="chips" role="group" aria-label="Стенды">${s("all","Все")}${e.stands.map(h=>s(h.key,h.name))}</div>
      ${p.length>1?n`<div class="chips rar" role="group" aria-label="Редкость">${c("all","Все")}${p.map(h=>c(h,it[h]))}</div>`:d}
      ${this._items?g?z:n`<p class="sub none">Такого товара здесь нет</p>`:n`<p class="sub">Загрузка товара…</p>`}
    </div></section>`}#nt(t){let e=this._sel,a=e?m(e.item):void 0,i=e&&a?n`<button class="big" type="button" data-r=${v(a.rarity)} data-drag="counter" data-id=${this.#p.indexOf(e.item)+1}
        aria-label=${`${a.name}: убрать с прилавка`}><lg-item-art item=${e.item} size="96"></lg-item-art></button>`:n`<div class="big none"><span class="hint">Выбери вещь на полке</span></div>`;return n`<div class="counter">
      <div class="board">${i}</div>
      ${a?n`${this.#lt(t,a)}${this.#pt(t,a)}`:n`<p class="kind">Прилавок пуст. Нажми на вещь на полке или перетащи её в сумку - купишь сразу</p>`}
      ${this._last?n`<p class="last" role="status">${this._last}</p>`:d}
    </div>`}#ot(t){let e=this.#W(t),a=e.reduce((r,s)=>r+s.price,0),i=e.some(r=>be.has(v(r.b.rarity))||r.it.enh>0);return n`<section class="panel sellp" aria-label="Продажа">${this.#b()}<div class="in">
      <h3>Продажа</h3><p class="sub">Кузнец купит любую вещь из сумки, кроме руды. Надетое - сначала сними</p>
      <div class=${e.length?"cartzone":"cartzone none"}>${e.length?e.map(({it:r,b:s,n:p,price:l})=>n`<button type="button" class="ware" data-r=${v(s.rarity)}
          data-drag="cart" data-id=${r.id} aria-label=${r.n>1?`${s.name}: ${p} из ${r.n}, изменить`:`${s.name}: вынуть из продажи`}>
          <span class="ic"><lg-item-art item=${r.item} size="48" .n=${p} .enh=${r.enh}></lg-item-art></span><lg-coins class="pr" short parts="2" fit .n=${l}></lg-coins></button>`):n`<span>Перетащи сюда вещи из сумки - продашь кузнецу</span>`}</div>
      ${e.length?n`<div class="sum"><span>Итого: ${e.length}</span><lg-coins short .n=${a}></lg-coins></div>
        <div class="go">${this._ask?n`<button class="btn warn" type="button" ?disabled=${this._busy||this._wait} @click=${r=>{r.detail>1||performance.now()-this.#H<400||this.#X()}}>Точно? Продать</button>`:n`<button class="btn" type="button" ?disabled=${this._busy||this._wait} @click=${()=>{this._busy||(i?(this._ask=!0,this.#H=performance.now(),this.#a("askRare")):this.#X())}}>Продать всё за <lg-coins short .n=${a}></lg-coins></button>`}
          <p class="why">${i?"Есть редкая или заточенная - со вторым нажатием":"Нажми на вещь - вынуть"}</p></div>`:d}
      ${this._sold?n`<p class="last" role="status">${this._sold}</p>`:d}
    </div></section>`}#lt(t,e){let a=St(e),i=!!e.role&&e.role!==t.view.cls;return n`<p class="name" data-r=${v(e.rarity)}>${e.name}</p>
      <p class="kind">${a.rarity}${a.slot?` · ${a.slot}`:""}${a.who?n` · для: <span class=${i?"other":""}>${a.who}</span>`:d}</p>`}#Z(t,e){let a=nt(t?m(t):void 0);return a?yt(a,e):{}}#pt(t,e){let a=_(e),i=a>t.view.coins,r=t.bag.used>=t.bag.size,s=t.view.gear[e.slot],p=this.#Z(s?.item,s?.enh??0),l=this.#Z(e.id,0),c=st.filter(g=>(p[g]??0)!==0||(l[g]??0)!==0),q=s?m(s.item)?.name??s.item:null;return n`<div class="sheet">
        <div class="box"><h4>Характеристики</h4>
          ${c.filter(g=>l[g]).map(g=>n`<div class="row"><span>${j[g]}</span><b>${l[g]}</b></div>`)}
          ${c.some(g=>l[g])?d:n`<p class="note">Без характеристик</p>`}
        </div>
        <div class="box"><h4>Если надеть</h4>
          <p class="note">${q?n`Сейчас: <b>${q}${s&&s.enh>0?` +${s.enh}`:""}</b>`:"Слот пуст"}</p>
          ${c.map(g=>{let z=p[g]??0,h=l[g]??0;return n`<div class="row"><span>${j[g]}</span>
            <b>${z} <span class=${h>z?"up":h<z?"down":""}>→ ${h}</span></b></div>`})}
        </div>
      </div>
      <div class="sheet one"><div class="box">
        <div class="pay"><span>Цена</span><lg-coins short .n=${a}></lg-coins></div>
        <div class="pay"><span>У тебя</span><lg-coins short .n=${t.view.coins}></lg-coins></div>
      </div></div>
      <div class="go">
        <button class="btn" type="button" ?disabled=${i||r||this._busy||this._wait} @click=${()=>{this.#I(e.id)}}>Купить</button>
        ${i?n`<p class="why bad">Не хватает монет</p>`:r?n`<p class="why bad">Сумка полна</p>`:n`<p class="why">Товар не кончается</p>`}
      </div>`}#dt(t){return t.bag.items.flatMap(e=>{let a=m(e.item);return(e.place==="bag"||e.place==="worn")&&a&&O(a)&&y(e)<u?[{it:e,b:a,price:W(a.rarity,e.enh,y(e))}]:[]}).sort((e,a)=>+(a.it.place==="worn")-+(e.it.place==="worn")||y(e.it)-y(a.it))}#tt(t){return n`<span class=${t<=Z?"dbar low":"dbar"} aria-hidden="true"><i ${G(e=>{e instanceof HTMLElement&&(e.style.transform=`scaleX(${t/u})`)})}></i></span>`}#ht(t){let e=t.bag.items.find(l=>l.id===this._bench&&(l.place==="bag"||l.place==="worn")),a=e?m(e.item):void 0;if(!e||!a||y(e)>=u)return n`<div class="bench"><div class="spot" data-bench><b>Верстак</b><span>Перетащи сюда вещь из сумки или с героя - починим</span>
        ${this._whole?n`<em role="status">${this._whole}</em>`:d}</div></div>`;let i=y(e),r=W(a.rarity,e.enh,i),s=r>t.view.coins,p=this._busy||this._wait;return n`<div class="bench" data-r=${v(a.rarity)}>
      <button class="big" type="button" data-bench data-drag="bench" data-id=${e.id} aria-label=${`${a.name}: убрать с верстака`}>
        ${e.enh>0?n`<span class="enh">+${e.enh}</span>`:d}<lg-item-art item=${e.item} size="80"></lg-item-art></button>
      <div class="bt">
        <p class="name">${a.name}${e.enh>0?` +${e.enh}`:""}</p>
        <p class="kind">${e.place==="worn"?"надета на герое":"в сумке"}</p>
        <div class="durrow">${this.#tt(i)}<b class=${i<=Z?"low":""}>${i} / ${u}</b></div>
        <div class="pay"><span>Цена</span><lg-coins short .n=${r}></lg-coins></div>
        <button class="btn" type="button" ?disabled=${s||p} @click=${()=>{this.#J([{it:e,b:a,price:r}])}}>Починить</button>
        ${s?n`<p class="why bad">Не хватает монет</p>`:d}
      </div></div>`}#ct(t){let e=this.#dt(t),a=e.reduce((i,r)=>i+r.price,0);return n`${this.#ht(t)}
      ${this._last?n`<p class="last" role="status">${this._last}</p>`:d}
      <h4 class="lh">Поломанное: надетое и в сумке</h4>
      ${e.length?n`<ul class="rlist">${e.map(({it:i,b:r,price:s})=>{let p=y(i);return n`<li><button type="button" class=${this._bench===i.id?"rrow on":"rrow"} data-r=${v(r.rarity)} data-drag="rep" data-id=${i.id}
          aria-label=${`${r.name}: на верстак`}>
          <span class="ic"><lg-item-art item=${i.item} size="40" .enh=${i.enh}></lg-item-art></span>
          <span class="tx"><b>${r.name}${i.enh>0?` +${i.enh}`:""}</b>${this.#tt(p)}
            <small class=${p<=Z?"low":""}>${i.place==="worn"?"надета":"в сумке"} · прочность ${p} / ${u}</small></span>
          <span class="act"><lg-coins short .n=${s}></lg-coins></span></button></li>`})}</ul>
      <div class="sheet one"><div class="box">
        <div class="row sum"><span>Всё сразу: ${e.length}</span><b><lg-coins short .n=${a}></lg-coins></b></div>
        <div class="pay"><span>У тебя</span><lg-coins short .n=${t.view.coins}></lg-coins></div>
      </div></div>
      <div class="go"><button class="btn" type="button" ?disabled=${a>t.view.coins||this._busy||this._wait} @click=${()=>{this.#J(e)}}>Починить всё за <lg-coins short .n=${a}></lg-coins></button>
        ${a>t.view.coins?n`<p class="why bad">Не хватает монет</p>`:d}</div>`:n`<p class="empty"><b>Чинить нечего</b>Всё снаряжение целое</p>`}`}#gt(t){let e=t.view,a=lt({key:e.key,nick:e.nick,cls:e.cls,level:e.level,power:e.power,gear:e.gear},{channelStyle:this.#u.style}),i={};for(let r of t.bag.items)r.place==="worn"&&(i[r.id]=y(r));return n`<section class="panel left" aria-label="Снаряжение">${this.#b()}<div class="in gearin">
      <h3>Снаряжение</h3><p class="sub">Полоска под вещью - прочность. Нажми или перетащи на верстак</p>
      <lg-hero-doll side class=${`st-${this.#u.style}`} lamp=${this.#u.style==="legion"?"x-apse":"x-lamp"} .hero=${a} size=${this._narrow?190:220}
        ?compact=${this._narrow} pick ?paused=${this.#r.bg} .opened=${this._bench} .dur=${i}
        @lg-item-pick=${r=>{r.stopPropagation()}}></lg-hero-doll>
      <div class="sep"></div>
      <lg-shop-journal heading=${this.#e.journal} .rows=${this._log} now=${Date.now()}></lg-shop-journal>
    </div></section>`}#ut(t){let e=this.#e,a=i=>()=>{this._tab!==i&&i==="repair"&&this.#P(),this._tab=i,this._last="",this._ask=!1,this._whole="",this._pane==="cart"&&(this._pane="side")};return n`<section class="panel mid" aria-label=${this._tab==="shop"?"Прилавок":"Починка"}>${this.#b()}<div class="in">
      ${e.repair?this.#Q([["Лавка",a("shop"),this._tab==="shop"],["Починка",a("repair"),this._tab==="repair"]],"Что делаем"):d}
      ${this._tab==="shop"?this.#nt(t):this.#ct(t)}
    </div></section>`}#mt(t){let e=this._tab==="shop",a={};if(e)for(let s of this._cart)a[s.id]=s.n;let i={},r={};for(let s of t.bag.items){let p=s.place==="bag"?m(s.item):void 0;p&&(e?R(s.item)&&(i[s.id]=I(p,s.dur)):O(p)&&y(s)<u&&(r[s.id]=y(s)))}return n`<section class="panel right" aria-label="Сумка">${this.#b()}<div class="in">
      <lg-hero-bag simple part-mark part-short="прод." away-text="в продаже" .bag=${t.bag} .opened=${e?0:this._bench} .away=${a}
        .prices=${i} .dur=${r} note=${e?"Нажми или перетащи в «Продажу» - продашь кузнецу":"Нажми или перетащи на верстак - починим"}
        @lg-item-pick=${s=>{s.stopPropagation()}}></lg-hero-bag>
      <div class="wallet"><span>Кошелёк</span><lg-coins short .n=${t.view.coins}></lg-coins></div>
    </div></section>`}#bt(t){this._tab==="repair"?this.#m(t):this.#v(t)}#_=void 0;willUpdate(t){this.paused=this.#r.bg,(t.has("ch")||t.has("open")&&this.open)&&(this.#M=!1),t.has("ch")&&(this.#$=!1,this.#k=0,this._cart=[],this._bench=0,this._sel=null,this._log=[],this.#S++,this._tab==="repair"&&this.#P());let e=this.#t.data;e&&e!==this.#_&&(this.#_||(this.#a("hello",!1),this.#A()),this.#_=e,this.#wt(e)),this.#_&&this.open&&!this.#r.bg&&this.#A(),this._say&&(this.#d.tipId!==null||this._qty||this._card||this.#d.menuOpen)&&(this.#B=this.#o),(t.has("ch")||t.has("open")&&!this.open)&&(this._qty=null,this._card=null,this.#d.reset())}#wt(t){let e=new Map(t.bag.items.filter(i=>i.place==="bag").map(i=>[i.id,i.n])),a=this._cart.flatMap(i=>{let r=Math.min(i.n,e.get(i.id)??0);return r>0?[{id:i.id,n:r}]:[]});(a.length!==this._cart.length||a.some((i,r)=>i.n!==this._cart[r].n))&&(this._cart=a,this._ask=!1),this._bench&&!t.bag.items.some(i=>i.id===this._bench&&(i.place==="bag"||i.place==="worn"))&&(this._bench=0),this._qty&&!e.has(this._qty.id)&&(this._qty=null)}render(){this._items;let t=this.#t.data,e=this._tab==="shop",a=r=>()=>{this._pane=r},i=this.#Q(e?[["Полки",a("side"),this._pane==="side"],["Продажа",a("cart"),this._pane==="cart"],["Сумка",a("bag"),this._pane==="bag"]]:[["Герой",a("side"),this._pane!=="bag"],["Сумка",a("bag"),this._pane==="bag"]],"Что показать","pane");return n`<lg-window ?open=${this.open} heading=${V(this.#e,this.#u.style)}>${t?n`<div class="wb">${this.#s()}<div class="cols" data-pane=${this._pane}>
        ${this.#ut(t)}${i}${e?n`<div class="left lcol">${this.#st(t)}${this.#ot(t)}</div>`:this.#gt(t)}${this.#mt(t)}</div></div>${this.#d.render()}
        ${this.#rt(t)}${this.#et()}${this.#i()}`:this.#at()}
      ${this._wait?n`<p class="sub">${this.#e.approach}</p>`:d}
      ${this._toast?n`<p class="toast bad" role="alert">${this._toast}</p>`:d}</lg-window>`}};customElements.get("lg-shop-window")||customElements.define("lg-shop-window",tt);export{tt as LGShopWindow};
