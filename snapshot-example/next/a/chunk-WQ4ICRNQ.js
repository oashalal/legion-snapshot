import{a as b,c as w}from"/next/a/chunk-3DJX2U54.js";import{a as k,e as E}from"/next/a/chunk-FL3IMBON.js";import{a as y}from"/next/a/chunk-JADYYG6Z.js";import{a as c}from"/next/a/chunk-7HRWHLTG.js";import{Mb as f,Pb as x}from"/next/a/chunk-F3MCT6IU.js";import{b as p,c as t,f as r,i as d}from"/next/a/chunk-KU4QNH4I.js";import{c as a,e as s,g as l}from"/next/a/chunk-EM2DSG5S.js";a();s();l();a();s();l();var u={minLevel:5,team:5,fightsDaily:5,perSquadDaily:5,buyPrice:1e3,refreshFree:3,refreshPrice:1e3,offers:3,offerPlaces:3,ratingStart:1e3,ratingK:32,defShare:.5,compress:.5,inviteMs:2592e5,invitesMax:20,revengeMax:10,logShow:30,logDays:30};a();s();l();var M=null,L=()=>M??=import("/next/a/pop-NXJMLXMX.js").catch(o=>{throw M=null,o}),h=class extends d{static properties={ch:{attribute:!1},_open:{state:!0},_ready:{state:!0},_n:{state:!0},_g:{state:!0},_err:{state:!0}};static styles=[d.styles,p`
    :host { display: contents; }
    /* кнопка - как «Кого показывать» (круги вкладки, 48 px), в самом углу; «Кого показывать» - левее. z-index 2: подсказка двери сцены (3) - над ней */
    .fbtn { position: absolute; top: 16px; right: 16px; z-index: 2; display: grid; place-items: center; width: 48px; height: 48px; padding: var(--gw-wb-pad, 0);
      cursor: pointer; border-radius: var(--gw-wb-r, 50%); border: var(--gw-wb-bd, 0 solid transparent); background: var(--gw-wb, var(--gw-pat), var(--gw-bg));
      box-shadow: var(--gw-wb-ring, 0 0 0 2px var(--gw-line), 0 5px 12px rgba(0, 0, 0, .5)); transition: transform .15s ease; }
    .fbtn lg-icon { --lg-icon-size: 36px; }
    .fbtn:hover { transform: translateY(-2px); }
    .fbtn:active { transform: scale(.94); }
    .fbtn:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 4px; }
    /* число заявок - как .nb кнопок окон вкладки */
    .nb { position: absolute; top: -4px; right: -4px; min-width: 22px; height: 22px; padding: 0 6px; display: grid; place-items: center;
      border-radius: var(--gw-wb-n-r, 11px); border: var(--gw-wb-n-bd, 0 solid transparent); background: var(--gw-wb-n, var(--gw-badge));
      color: var(--gw-on-wb-n, var(--gw-on-badge)); box-shadow: var(--gw-wb-n-sh, 0 0 0 2px var(--gw-line)); font: var(--gw-wb-n-font, 800 12px/1 var(--gw-tx));
      pointer-events: none; }
    /* PR 3: подарки ждут - монетка у нижнего края кнопки (число заявок - сверху) */
    .gb { position: absolute; bottom: -4px; right: -4px; width: 18px; height: 18px; border-radius: 50%; pointer-events: none;
      background: radial-gradient(circle at 35% 35%, var(--gw-ar-gold), var(--gw-hot)); box-shadow: 0 0 0 2px var(--gw-line); }
    .err { position: absolute; top: 72px; right: 16px; z-index: 3; margin: 0; padding: 8px 12px; border-radius: 8px; background: var(--gw-toast); color: var(--gw-on-toast);
      font: 600 14px/1.2 var(--gw-tx); }
    @media (max-width: 560px) { .fbtn { top: 10px; right: 10px; } .err { top: 66px; right: 10px; } }
    @media (prefers-reduced-motion: reduce) { .fbtn { transition: none; } }
  `];constructor(){super(),this._open=!1,this._ready=!1,this.ch="",this._n=b(),this._g=w(),this._err=!1}#i=e=>{let n=e.detail;typeof n=="number"&&(this._n=n)};#t=e=>{let n=e.detail;typeof n=="number"&&(this._g=n)};connectedCallback(){super.connectedCallback(),this._n=b(),this._g=w(),globalThis.addEventListener("lg-friends-n",this.#i),globalThis.addEventListener("lg-friends-g",this.#t)}disconnectedCallback(){super.disconnectedCallback(),globalThis.removeEventListener("lg-friends-n",this.#i),globalThis.removeEventListener("lg-friends-g",this.#t),globalThis.removeEventListener("pointerdown",this.#r,!0),globalThis.removeEventListener("keydown",this.#e,!0)}async#n(e){if(e!==this._open){if(this._open=e,this._err=!1,this.dispatchEvent(new CustomEvent("lg-friends-open",{detail:e,bubbles:!0,composed:!0})),e){globalThis.addEventListener("pointerdown",this.#r,!0),globalThis.addEventListener("keydown",this.#e,!0);try{await L(),this._ready=!0}catch(n){this._err=!0}return}globalThis.removeEventListener("pointerdown",this.#r,!0),globalThis.removeEventListener("keydown",this.#e,!0),await this.updateComplete,this.renderRoot.querySelector(".fbtn")?.focus()}}#r=e=>{let n=e.composedPath(),i=this.renderRoot.querySelector("lg-friends-pop"),g=this.renderRoot.querySelector(".fbtn");i&&n.includes(i)||g&&n.includes(g)||(e.stopPropagation(),this.#n(!1))};#e=e=>{e.key!=="Escape"||(e.stopPropagation(),this.renderRoot.querySelector("lg-friends-pop")?.closeMenu?.())||this.#n(!1)};render(){let e=this._n,n=this._g,i=e||n?`Друзья: ${[e?`заявок ${e}`:"",n?`подарков ${n}`:""].filter(Boolean).join(", ")}`:"Друзья";return t`<button type="button" class="fbtn" aria-label=${i} aria-haspopup="dialog" aria-expanded=${this._open?"true":"false"}
        @click=${()=>{this.#n(!this._open)}}><lg-icon name="friends"></lg-icon>${e?t`<span class="nb" aria-hidden="true">${e>99?"99+":e}</span>`:r}${n?t`<span class="gb" aria-hidden="true"></span>`:r}</button>
      ${this._open&&this._ready?t`<lg-friends-pop .start=${e>0?"in":"fr"} .ch=${this.ch}
        @lg-friends-close=${()=>{this.#n(!1)}}></lg-friends-pop>`:r}
      ${this._open&&this._err?t`<p class="err" role="alert">Окно не загрузилось - обнови страницу</p>`:r}`}};customElements.get("lg-friends")||customElements.define("lg-friends",h);var R=null,v=null,N=1500,T="mine",P=!1;function O(o){let e=E(),n=o&&e.towns.includes(o)?o:e.towns[0];return n&&e.print?k(n,e.print):null}var D=[{win:"hero",label:"Герой",live:!0},{win:"guild",label:"Гильдия",live:!0},{win:"arena",label:"Арена",live:!0},{win:"mail",label:"Почта",live:!0},{win:"quest",label:"Поход",live:!1}],z=p`
  .err { position: absolute; left: 50%; top: 24px; transform: translateX(-50%); max-width: calc(100% - 32px); margin: 0; padding: 10px 16px;
    background: var(--gw-pat), var(--gw-bg); border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
    color: var(--gw-badtx); font: 600 15px/1.3 var(--gw-tx); text-align: center; }
`,se="Добро пожаловать в новый мир - входим...",le=p`
  .nw { position: absolute; left: 50%; top: 24px; transform: translateX(-50%); max-width: calc(100% - 32px); margin: 0; padding: 10px 16px;
    pointer-events: none; background: var(--gw-pat), var(--gw-bg); border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r);
    box-shadow: var(--gw-sh); color: var(--gw-ink); font: 600 15px/1.3 var(--gw-tx); text-align: center; z-index: 2; }
`,A=1e4;function I(o,e,n){return o&&e!==null&&n<e}function q(o,e){return o==="arena"&&e!==null&&e<u.minLevel?`Арена - с ${u.minLevel} уровня`:null}var m=class extends d{static properties={soon:{state:!0},badges:{attribute:!1},level:{attribute:!1},ch:{type:String},overlay:{attribute:!1},sceneFail:{state:!0},mine:{state:!0},friendsOpen:{state:!0}};static styles=[d.styles,z,p`
    /* 03.12: высота - остаток экрана под шапкой (base.css: lg-site колонкой, #tab > * - flex: 1), шапка на телефоне выше 64 px; не меньше
       кнопок */
    :host { position: relative; display: block; min-height: 320px; overflow: hidden; }   /* фон - страницы (--gw-page) */
    .acts { position: absolute; right: 24px; bottom: 24px; display: flex; gap: 16px; align-items: flex-end; }
    .wrap { position: relative; --s: 58px; --i: 44px; }
    .wrap.main { --s: 72px; --i: 56px; }
    .acts button { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: var(--s); padding: 0; cursor: pointer;
      background: none; border: 0; color: var(--gw-wb-label, var(--gw-ink)); font: var(--gw-wb-font, 700 12px/1 var(--gw-bt));
      letter-spacing: var(--gw-wb-ls, normal); text-transform: var(--gw-wb-case, none); text-shadow: var(--gw-wb-tsh, 0 1px 3px rgba(0, 0, 0, .95)); }
    .main button { color: var(--gw-wb-main-label, var(--gw-wb-label, var(--gw-ink))); font-size: var(--gw-wb-main-fs, 13px); }
    .acts button[aria-disabled="true"] { opacity: .6; cursor: help; color: var(--gw-wb-off-label, var(--gw-wb-main-label, var(--gw-wb-label, var(--gw-ink)))); }
    .gi { position: relative; display: grid; place-items: center; width: var(--s); height: var(--s); border-radius: var(--gw-wb-r, 50%);
      border: var(--gw-wb-bd, 0 solid transparent); padding: var(--gw-wb-pad, 0); background: var(--gw-wb, var(--gw-pat), var(--gw-bg));
      box-shadow: var(--gw-wb-ring, 0 0 0 2px var(--gw-line), 0 5px 12px rgba(0, 0, 0, .5)); transition: transform .15s ease; }
    .gi::after { content: ""; position: absolute; inset: var(--gw-wb-in-at, 3px); border-radius: var(--gw-wb-r, 50%); border: var(--gw-wb-in, 0 none transparent);
      background: var(--gw-wb-in-bg, none); box-shadow: var(--gw-wb-in-sh, none); pointer-events: none; }
    .gi lg-icon { position: relative; z-index: 1; --lg-icon-size: var(--i); }
    .main .gi { border: var(--gw-wb-main-bd, var(--gw-wb-bd, 0 solid transparent)); padding: var(--gw-wb-main-pad, var(--gw-wb-pad, 0));
      background: var(--gw-wb-main, var(--gw-wb, var(--gw-pat), var(--gw-bg)));
      box-shadow: var(--gw-wb-main-ring, var(--gw-wb-ring, 0 0 0 2px var(--gw-line), 0 5px 12px rgba(0, 0, 0, .5))); }
    .acts button[aria-disabled="true"] .gi { border: var(--gw-wb-off-bd, var(--gw-wb-main-bd, var(--gw-wb-bd, 0 solid transparent)));
      background: var(--gw-wb-off, var(--gw-wb-main, var(--gw-wb, var(--gw-pat), var(--gw-bg))));
      box-shadow: var(--gw-wb-off-ring, var(--gw-wb-main-ring, var(--gw-wb-ring, 0 0 0 2px var(--gw-line)))); }
    .acts button:hover .gi { transform: translateY(-3px); }
    .acts button:active .gi { transform: scale(.94); }
    .acts button[aria-disabled="true"]:hover .gi, .acts button[aria-disabled="true"]:active .gi { transform: none; }
    .acts button:focus-visible { outline: none; }
    .acts button:focus-visible .gi { outline: 3px solid var(--gw-focus); outline-offset: 4px; }
    /* подсказка «Скоро» - над кнопкой (справа - край экрана, слева - соседняя кнопка) */
    .soon { position: absolute; right: 0; bottom: calc(100% + 8px); padding: 6px 10px; white-space: nowrap; pointer-events: none;
      background: var(--gw-toast); color: var(--gw-on-toast); border-radius: 8px; font: 600 14px/1.2 var(--gw-tx);
      animation: soon 1.8s ease-in forwards; }
    /* 05.12: число новых (почта) - на углу круга, как в старой игре (gameui.js b.gu-n); вид - у стиля (кружок, наклейка, помидорчик, камешек) */
    .nb { position: absolute; z-index: 2; top: var(--gw-wb-n-y, -3px); right: calc(50% - var(--s) / 2 + var(--gw-wb-n-x, -3px)); min-width: 22px; height: 22px;
      padding: 0 6px; display: grid; place-items: center; border-radius: var(--gw-wb-n-r, 11px); border: var(--gw-wb-n-bd, 0 solid transparent);
      background: var(--gw-wb-n, var(--gw-badge)); color: var(--gw-on-wb-n, var(--gw-on-badge)); box-shadow: var(--gw-wb-n-sh, 0 0 0 2px var(--gw-line));
      font: var(--gw-wb-n-font, 800 12px/1 var(--gw-tx)); transform: rotate(var(--gw-wb-n-tilt, 0deg)); pointer-events: none; }
    .nb::before { content: ""; position: absolute; top: -4px; left: 50%; width: 10px; height: 5px; margin-left: -5px; border-radius: 50% 50% 0 0;
      background: var(--gw-wb-n-top, none); }
    /* 08.12: «с 5 лвл» под подписью закрытой кнопки (Арена ниже уровня) */
    .lv { display: block; margin-top: 1px; font: 700 10px/1 var(--gw-tx); color: var(--gw-wb-off-label, var(--gw-mute)); text-transform: none; letter-spacing: normal; }
    @keyframes soon { 0%, 70% { opacity: 1; } 100% { opacity: 0; } }
    @media (max-width: 560px) {
      .acts { right: 10px; bottom: 14px; display: grid; grid-template-columns: repeat(3, 58px); gap: 10px 4px; justify-items: center; align-items: end; }
      .wrap { --s: 48px; --i: 36px; }
      .wrap.main { --s: 56px; --i: 44px; grid-column: 3; }
      .wrap[data-k="mail"] { grid-column: 2; }
      .acts button, .main button { min-width: 0; gap: 4px; font-size: var(--gw-wb-fs-ph, 11px); }
    }
    /* 10.12: отказ входа в шахту - подсказка над серединой сцены */
    .soon.mine-soon { right: auto; bottom: auto; left: 50%; top: 40%; transform: translateX(-50%); }
    @media (prefers-reduced-motion: reduce) { .soon { animation: none; } .gi { transition: none; } }
  `];constructor(){super(),this.soon="",this.badges={},this.level=null,this.ch="",this.overlay=!1,this.sceneFail=!1,this.mine=null,this.friendsOpen=!1}connectedCallback(){super.connectedCallback(),O()&&(R??=import("/next/a/scene-HWBZY246.js"),R.catch(e=>{this.sceneFail=!0,P||(P=!0,c("кусок кода сцены города не загрузился",e))}))}async#i(e=!0){if(!(e&&this.#t)){this.#t=!0;try{await this.#n(e)}finally{e&&(this.#t=!1)}}}#t=!1;async#n(e){v??=import("/next/a/scene-JVL7XPVA.js").catch(C=>(v=null,c("кусок кода сцены шахты не загрузился",C),null));let[n,i]=await Promise.all([f(this.ch,"mineEnter",{},`mine-${Date.now().toString(36)}`),v]);if(!i){this.sceneFail=!0;return}if(n!=="down"&&!n.ok&&e&&/двер/.test(n.error))return await y(N),this.#n(!1);let g=n!=="down"&&n.ok?x(n.reply):null;if(g){this.#e=null,this.mine=g;return}this.soon="",await this.updateComplete,this.soon=T,this.#r=n==="down"?"Нет связи - попробуйте ещё раз":n.ok?"Шахта не открылась":n.error}#r="";#e=null;#a(e){let n=I(e,this.#e,Date.now());this.#e=null,n||this.#i()}#o(e){return q(e,this.level)}#s(e){if(e.live&&!this.#o(e.win)){this.dispatchEvent(new CustomEvent("lg-open",{detail:{win:e.win},bubbles:!0,composed:!0}));return}this.soon="",this.updateComplete.then(()=>{this.soon=e.win})}render(){return t`${this.sceneFail?t`<p class="err" role="alert">Город не загрузился - обновите страницу</p>`:this.mine?t`<lg-mine-scene ch=${this.ch} .enter=${this.mine} @lg-mine-out=${e=>{this.#e=e.detail?.world===!0?Date.now()+A:null,this.mine=null}}></lg-mine-scene>`:t`<lg-town-scene ch=${this.ch} .level=${this.level} .overlay=${this.overlay||this.friendsOpen} @lg-mine=${e=>{this.#a(e.detail?.auto===!0)}}></lg-town-scene>`}
      ${this.soon===T?t`<p class="soon mine-soon" role="status" @animationend=${()=>{this.soon=""}}>${this.#r}</p>`:r}
      <lg-friends .ch=${this.ch} @lg-friends-open=${e=>{this.friendsOpen=e.detail}}></lg-friends>
      <div class="acts" role="toolbar" aria-label="Игра">
        ${D.map(e=>t`<div class=${e.win==="quest"?"wrap main":"wrap"} data-k=${e.win}>
          ${this.soon===e.win?t`<span class="soon" role="status" @animationend=${()=>{this.soon=""}}>${this.#o(e.win)??`${e.label} - скоро`}</span>`:r}
          <button type="button" aria-disabled=${e.live&&!this.#o(e.win)?"false":"true"} title=${e.live?this.#o(e.win)??r:`${e.label} - скоро`}
            aria-label=${this.#o(e.win)??((this.badges[e.win]??0)>0?`${e.label}, новых: ${this.badges[e.win]}`:r)}
            @click=${()=>{this.#s(e)}}><span class="gi"><lg-icon name=${`win-${e.win}`}></lg-icon></span><span>${e.label}${this.#o(e.win)?t`<span class="lv" aria-hidden="true">с ${u.minLevel} лвл</span>`:r}</span></button>${(this.badges[e.win]??0)>0?t`<span class="nb" aria-hidden="true">${this.badges[e.win]}</span>`:r}
        </div>`)}
      </div>`}};customElements.define("lg-tab-game",m);export{O as a,z as b,se as c,le as d,q as e};
