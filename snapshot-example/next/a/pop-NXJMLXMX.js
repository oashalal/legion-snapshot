import{a as _}from"/next/a/chunk-5VS5JJZS.js";import{d as $}from"/next/a/chunk-3DJX2U54.js";import{Vb as f,Wb as v,Xa as c,Xb as w,Yb as d}from"/next/a/chunk-F3MCT6IU.js";import{b as g,c as s,f as r,i as u}from"/next/a/chunk-KU4QNH4I.js";import{c as h,e as b,g as m}from"/next/a/chunk-EM2DSG5S.js";h();b();m();function T(l,t=Date.now()){if(!l)return"";let e=Math.max(0,Math.floor((t-Date.parse(l))/6e4));if(e<5)return"заходил недавно";if(e<60)return`заходил ${e} мин назад`;let n=Math.floor(e/60);if(n<24)return`заходил ${n} ч назад`;let a=Math.floor(n/24);return a===1?"заходил вчера":`заходил ${a} дн. назад`}var p=class extends u{static properties={start:{attribute:!1},ch:{attribute:!1},_view:{state:!0},_fail:{state:!0},_busy:{state:!0},_toast:{state:!0},_tab:{state:!0},_sure:{state:!0},_wbusy:{state:!0},_menu:{state:!0},_rooms:{state:!0}};static styles=[u.styles,_,g`
    :host { display: contents; }
    /* окно под кнопкой; высота - не закрывать нижний ряд кнопок окон вкладки (~110 px), прокрутка внутри */
    .pop { position: absolute; top: 72px; right: 16px; z-index: 3; width: min(340px, calc(100% - 20px)); max-height: max(200px, calc(100% - 200px)); overflow: auto;
      padding: 10px 12px 12px; background: var(--gw-pat), var(--gw-bg); color: var(--gw-ink); border: var(--gw-bw) solid var(--gw-line);
      border-radius: var(--gw-r); box-shadow: var(--gw-sh); overscroll-behavior: contain; }
    .tail { position: absolute; top: 63px; right: 33px; z-index: 4; width: 14px; height: 14px; rotate: 45deg; background: var(--gw-bg);
      border-left: 3px solid var(--gw-line); border-top: 3px solid var(--gw-line); pointer-events: none; }
    h2 { margin: 0 0 8px; font: var(--gw-hdw, 400) 16px/1.2 var(--gw-hd); color: var(--gw-title); outline: none; }
    .inv b { overflow-wrap: anywhere; }
    .empty { margin: 8px 0 0; padding: 10px 4px; }
    /* строка итога - в потоке (общая .toast сайта висит поверх - next/ui/styles/base.ts); пустая - без места */
    .toast { position: static; left: auto; bottom: auto; transform: none; animation: none; max-width: none; margin: 6px 0 0; }
    .toast:empty { display: none; }
    /* в сети: зелёная точка перед ником (--gw-fr-on, во всех стилях одна - стример 11.12); тёмный ободок - видно и на светлой карточке */
    .on { display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; background: var(--gw-fr-on); box-shadow: 0 0 0 2px rgba(0, 0, 0, .45); vertical-align: middle; }
    /* строки списков компактные (стример 11.12: больше друзей на экран) - во всех трёх вкладках одинаково */
    .invs { gap: 4px; }
    .invs .inv { flex-wrap: nowrap; gap: 6px; padding: 4px 6px 4px 10px; }
    .invs .who { flex: 1 1 auto; min-width: 0; }
    .invs .who > span { min-width: 0; line-height: 1.2; }
    .invs .inv b { font-size: 14px; }
    .invs .inv small { display: block; font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .invs .acts { flex: none; flex-wrap: nowrap; gap: 4px; }
    .invs .mini { min-height: 30px; padding: 0 10px; font-size: 12.5px; }
    /* PR 3: подарки - строка над списком и монетка у друга (круглая, без подписи) */
    .gifts { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 6px; padding: 4px 6px 4px 10px;
      border-radius: var(--gw-rc); background: var(--gw-hi); color: var(--gw-on-hi); font-size: 13px; font-weight: 700; }
    /* .invs - сильнее компактного .invs .mini (отступы 10 px сдвигали монетку и «⋯» из центра) */
    .invs .gift, .invs .more { min-width: 30px; width: 30px; padding: 0; display: grid; place-items: center; }
    .gift i { width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, var(--gw-ar-gold), var(--gw-hot));
      box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }
    .gift:disabled i { opacity: .25; }
    /* PR 3: меню друга «⋯» - под строкой во всю ширину (пункты - как меню по нику Города, next/ui/town/nick-menu.ts) */
    .invs .inv.open { flex-wrap: wrap; }
    .invs .more { font-weight: 800; letter-spacing: 0; }
    .fmenu { flex-basis: 100%; display: grid; gap: 4px; margin-top: 4px; }
    .fmenu button { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 34px; padding: 2px 10px; text-align: left; cursor: pointer;
      background: var(--gw-card); color: var(--gw-ink); border: 2px solid var(--gw-line); border-radius: var(--gw-rc); font: 600 13px/1.2 var(--gw-tx); }
    .fmenu button:not(:disabled):hover, .fmenu button:focus-visible { background: var(--gw-sel); color: var(--gw-on-sel); outline: none; }
    .fmenu button:disabled { cursor: default; opacity: .55; }
    .fmenu button.bad { background: var(--gw-bad); color: var(--gw-on-bad); }
    .fmenu small { font: 600 11px/1 var(--gw-tx); color: inherit; }
    /* флажок - как .chk окон (guild/styles.ts) */
    .where { margin: 10px 0 2px; font-size: 13px; color: var(--gw-mute); cursor: pointer; }
    /* вкладки - как у окна «Гильдия», компактнее (окно узкое) */
    .tabs { gap: 4px; margin: 10px 0 8px; padding-bottom: 6px; flex-wrap: nowrap; }
    .tabs button { flex: 1 1 auto; justify-content: center; min-width: 0; min-height: 34px; padding: 2px 6px; font-size: 13px; white-space: nowrap; }
    @media (max-width: 560px) { .pop { top: 66px; right: 10px; max-height: max(200px, calc(100% - 230px)); } .tail { top: 57px; right: 27px; } }
  `];#e=0;constructor(){super(),this.start="fr",this.ch="",this._view=null,this._fail=!1,this._busy=!1,this._toast=null,this._tab="fr",this._sure=null,this._wbusy=!1,this._menu=null,this._rooms=null}closeMenu(){if(this._menu===null)return!1;let t=this._menu;return this._menu=null,this._rooms=null,this._sure=null,this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-more="${t}"]`)?.focus({preventScroll:!0})}),!0}#o(t){if(this._menu===t){this.closeMenu();return}this._menu=t,this._rooms=null,this._sure=null,this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-menu="${t}"] button:not(:disabled)`)?.focus({preventScroll:!0})})}#r(t){this._menu!==null&&(t.composedPath().some(e=>e instanceof Element&&(e.classList.contains("fmenu")||e.hasAttribute("data-more")))||this.closeMenu())}#l(t,e){let n=!1;if(globalThis.dispatchEvent(new CustomEvent("lg-chat-dm",{detail:{acc:t,nick:e,ok:()=>{n=!0}}})),!n){this._toast={text:"Чат не загрузился - обнови страницу",bad:!0},this.closeMenu();return}this.dispatchEvent(new CustomEvent("lg-friends-close",{bubbles:!0,composed:!0}))}#u(){let t=null;globalThis.dispatchEvent(new CustomEvent("lg-chat-own",{detail:{reply:a=>{t=a}}}));let e=t;if(e===null){this._toast={text:"Чат ещё не готов - попробуй через секунду",bad:!0};return}if(!e.length){this._toast={text:"Своих чатов нет - создай чат в окне чата",bad:!0};return}this._rooms=e;let n=this._menu;this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-menu="${n}"] button:not(:disabled)`)?.focus({preventScroll:!0})})}async#c(t,e){if(this._busy)return;this._busy=!0;let n=await f({act:"add",room:t.id,target:e});this._busy=!1;let a=n!=="down"&&n.ok;this._toast={text:n==="down"?"Шлюз не ответил - попробуй ещё раз":n.ok?`${e} позван(а) в «${t.name}»`:n.error,bad:!a},this.closeMenu()}#i(t){if(t.key!=="ArrowDown"&&t.key!=="ArrowUp")return;t.preventDefault();let e=[...t.currentTarget.querySelectorAll("button:not(:disabled)")];if(!e.length)return;let n=e.indexOf(this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:e[0]);e[(n+(t.key==="ArrowDown"?1:-1)+e.length)%e.length].focus()}#d(t){let e=this._busy;if(this._rooms)return s`<div class="fmenu" role="menu" data-menu=${t.acc} aria-label=${`Позвать ${t.nick} в чат`} @keydown=${a=>{this.#i(a)}}>${this._rooms.map(a=>s`<button type="button" role="menuitem"
          ?disabled=${e} @click=${()=>{this.#c(a,t.nick)}}>${a.name}</button>`)}
        <button type="button" role="menuitem" @click=${()=>{this._rooms=null}}>Назад</button></div>`;let n=this._sure===t.acc;return s`<div class="fmenu" role="menu" data-menu=${t.acc} aria-label=${`Действия: ${t.nick}`} @keydown=${a=>{this.#i(a)}}>
      <button type="button" role="menuitem" @click=${()=>{this.#l(t.acc,t.nick)}}>Написать</button>
      <button type="button" role="menuitem" @click=${()=>{this.#u()}}>Позвать в чат</button>
      <button type="button" role="menuitem" disabled>Пригласить в группу <small>скоро</small></button>
      <button type="button" role="menuitem" class=${n?"bad":""} data-drop=${t.acc} ?disabled=${e}
        @click=${()=>{n?this.#t({op:"drop",to:t.acc},`${t.nick} - больше не друг`):this._sure=t.acc}}>${n?"Точно убрать?":"Убрать из друзей"}</button></div>`}connectedCallback(){super.connectedCallback(),this._tab=this.start,this.#s()}disconnectedCallback(){super.disconnectedCallback(),this.#e++}firstUpdated(){this.#n()}#n(){this.renderRoot.querySelector("h2")?.focus({preventScroll:!0})}async#s(){if(!this.isConnected)return;let t=++this.#e,e=await v();if(t===this.#e){if(e==="down"||!e.ok){this._fail=!0;return}this._fail=!1,this._view=this._wbusy&&this._view?{...e.data,where:this._view.where}:e.data,$(e.data.gifts)}}async#t(t,e){if(this._busy)return!1;this._busy=!0,this._sure=null,this._menu=null,this._rooms=null;let n=await d(t);this._busy=!1;let a=n!=="down"&&n.ok;return this._toast={text:n==="down"?"Шлюз не ответил - попробуй ещё раз":n.ok?typeof e=="string"?e:e(n.data):n.error,bad:!a},(a||n!=="down"&&(t.op==="gift"||t.op==="take"))&&await this.#s(),this.#n(),a}async#p(t){let e=this._view;if(!e||this._wbusy)return;this._wbusy=!0,this._view={...e,where:t};let n=await d({op:"where",on:t});if(this._wbusy=!1,n!=="down"&&n.ok){this._view&&(this._view={...this._view,where:t}),this._toast={text:t?"Друзья видят, где ты":"Друзья видят только «в сети»",bad:!1},this.#a();return}this._view&&(this._view={...this._view,where:!t}),this._toast={text:n==="down"?"Шлюз не ответил - попробуй ещё раз":n.error,bad:!0},this.#a()}#a(){this.updateComplete.then(()=>{this.renderRoot.querySelector("[data-where]")?.focus({preventScroll:!0})})}#h(){let t=this._view;if(!t)return s`<p class=${`empty${this._fail?" err":" wait"}`}>${this._fail?"Друзья не загрузились - закрой окно и открой ещё раз":"Загрузка…"}</p>`;let e=this._busy,n=this._tab,o=s`<div class="tabs" role="tablist" aria-label="Друзья">${[["fr","Друзья","Друзья"],["in","Заявки","Заявки в друзья"],["out","Мои","Мои заявки"]].map(([i,x,k])=>s`<button type="button" role="tab" data-tab=${i} title=${k}
        aria-selected=${i===n?"true":"false"} @click=${()=>{this._tab=i,this._sure=null,this._menu=null,this._rooms=null}}>${x}${i==="in"&&t.incoming.length?s` <b class="badge" aria-label=${`заявок: ${t.incoming.length}`}>${t.incoming.length}</b>`:r}</button>`)}</div>`;if(n==="in")return s`${o}<div role="tabpanel">${t.incoming.length?s`<ul class="invs" data-in>${t.incoming.map(i=>s`<li class="inv">
        <span class="who"><b>${i.nick}</b></span>
        <span class="acts"><button type="button" class="btn mini" data-yes=${i.acc} ?disabled=${e} @click=${()=>{this.#t({op:"yes",to:i.acc},`Теперь вы друзья: ${i.nick}`)}}>Принять</button>
          <button type="button" class="btn mini ghost" data-no=${i.acc} ?disabled=${e} @click=${()=>{this.#t({op:"no",to:i.acc},"Заявка отклонена")}}>Отказать</button></span></li>`)}</ul>`:s`<p class="empty">Заявок в друзья нет</p>`}</div>`;if(n==="out")return s`${o}<div role="tabpanel">${t.outgoing.length?s`<ul class="invs" data-out>${t.outgoing.map(i=>s`<li class="inv">
        <span class="who"><b>${i.nick}</b></span>
        <span class="acts"><button type="button" class="btn mini ghost" data-cancel=${i.acc} ?disabled=${e} @click=${()=>{this.#t({op:"cancel",to:i.acc},"Заявка отозвана")}}>Отозвать</button></span></li>`)}</ul>`:s`<p class="empty">Твоих заявок нет - позови по нику выше</p>`}</div>`;let y=t.gifts?s`<div class="gifts"><span>Подарки: ${t.gifts} мон.</span><button type="button" class="btn mini" data-take ?disabled=${e}
        @click=${()=>{this.#t({op:"take",ch:this.ch},i=>`+${i.coins} мон. герою`)}}>Забрать</button></div>`:r;return s`${o}<div role="tabpanel">${y}<p class="note sm">Друзей ${t.friends.length} из ${100}</p>
      ${t.friends.length?s`<ul class="invs" data-fr>${t.friends.map(i=>s`<li class=${`inv${this._menu===i.acc?" open":""}`}>
        <span class="who" title=${i.on?c(i.on):r}><span>${i.on?s`<i class="on" aria-hidden="true"></i>`:r}<b>${i.nick}</b><small>${i.on?c(i.on):T(i.seen)}</small></span></span>
        <span class="acts"><button type="button" class="btn mini ghost gift" data-gift=${i.acc} ?disabled=${e||i.gift} aria-label=${i.gift?`Сегодня уже подарено: ${i.nick}`:`Подарить монетку: ${i.nick}`}
          title=${i.gift?"Сегодня уже подарено":"Подарить монетку"} @click=${()=>{this.#t({op:"gift",to:i.acc},`Монетка подарена: ${i.nick}`)}}><i></i></button>
          <button type="button" class="btn mini ghost more" data-more=${i.acc} aria-label=${`Действия: ${i.nick}`} aria-haspopup="menu"
            aria-expanded=${this._menu===i.acc?"true":"false"} @click=${()=>{this.#o(i.acc)}}>⋯</button></span>
        ${this._menu===i.acc?this.#d(i):r}</li>`)}</ul>`:s`<p class="empty">Друзей пока нет - позови игрока по нику или из меню героя в Городе.</p>`}
      <label class="chk where"><input type="checkbox" data-where .checked=${t.where} ?disabled=${this._wbusy}
        @change=${i=>{this.#p(i.target.checked)}}>Показывать друзьям, где я</label></div>`}render(){return s`<span class="tail" aria-hidden="true"></span><div class="pop" id="fr-pop" role="dialog" aria-labelledby="fr-h" @pointerdown=${t=>{this.#r(t)}}>
      <h2 id="fr-h" tabindex="-1">Друзья</h2>
      <form class="invf" @submit=${t=>{t.preventDefault();let e=t.target,n=new FormData(e).get("nick"),a=typeof n=="string"?n.trim():"";a&&this.#t({op:"ask",nick:a},o=>w({ok:!0,data:o},a)).then(o=>{o&&e.reset()})}}><input name="nick" placeholder="Ник на Twitch" aria-label="Ник - позвать в друзья" autocomplete="off" required maxlength="25">
        <button type="submit" class="btn" ?disabled=${this._busy}>Позвать</button></form>
      <p class=${`toast${this._toast?.bad?" bad":""}`} role="status">${this._toast?.text??""}</p>
      ${this.#h()}
    </div>`}};customElements.get("lg-friends-pop")||customElements.define("lg-friends-pop",p);export{p as LGFriendsPop,T as seenText};
