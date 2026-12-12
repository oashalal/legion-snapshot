import{d as wa,e as da}from"/next/a/chunk-PF3KBNDZ.js";import{a as v,b as ra,c as F,d as na}from"/next/a/chunk-Z3O6LT4J.js";import{c as ga}from"/next/a/chunk-Y7T7DBZV.js";import"/next/a/chunk-WQ4ICRNQ.js";import{c as pa}from"/next/a/chunk-C5FACDPF.js";import"/next/a/chunk-TKWR3SHF.js";import{a as ia,b as la,c as oa,d as sa}from"/next/a/chunk-HBE4C4ZM.js";import"/next/a/chunk-43IFA7A2.js";import"/next/a/chunk-INS56U2Q.js";import{a as L}from"/next/a/chunk-LQYRAB5Z.js";import"/next/a/chunk-BS237DTH.js";import"/next/a/chunk-E6EMDVAN.js";import"/next/a/chunk-3DJX2U54.js";import"/next/a/chunk-YDJT2IIA.js";import"/next/a/chunk-WRHF7T25.js";import"/next/a/chunk-RJKY4WLK.js";import"/next/a/chunk-FL3IMBON.js";import"/next/a/chunk-U7YGKJJ4.js";import"/next/a/chunk-QZW3RMCG.js";import"/next/a/chunk-JXSRAFQM.js";import{a as $}from"/next/a/chunk-JADYYG6Z.js";import{a as Y,b as Z}from"/next/a/chunk-7HRWHLTG.js";import{a as C}from"/next/a/chunk-YP3WPYVZ.js";import{Bb as ta,ab as T,b as k,cb as y,db as J,eb as aa,fb as E,gb as ea,jb as G,o as M,p as S,q as Q,s as X}from"/next/a/chunk-F3MCT6IU.js";import{b as u,c as g,f as r,h as W,i as w}from"/next/a/chunk-KU4QNH4I.js";import{c as i,e as l,g as o}from"/next/a/chunk-EM2DSG5S.js";i();l();o();i();l();o();i();l();o();var Ma=2e4,za="Пауза, рестарт игры",ka="Игра обновилась - страница сейчас обновится",A=1e3,ya=p=>p.ctrlKey||p.metaKey||p.altKey||p.key==="F5"||p.key==="F12",P=class extends w{static properties={why:{type:String},reload:{type:Boolean}};static styles=[w.styles,u`
    :host { position: fixed; inset: 0; z-index: ${A}; display: block; animation: in .2s ease-out; touch-action: none; }
    lg-window { --lg-win-w: 460px; }
    p { margin: 0 0 8px; font: 16px/1.4 var(--gw-tx); overflow-wrap: anywhere; }
    .why { white-space: pre-line; }
    .rl { color: var(--gw-title, var(--gw-ink)); font-weight: 700; }
    @keyframes in { from { opacity: 0; } to { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { :host { animation: none; } }
  `];rnd=Math.random;doReload=()=>{location.reload()};#a=new C(this);#t=!1;#e=!1;#p=a=>{if(ya(a))return;let e=a.target;e instanceof Element&&e!==document.body&&e!==document.documentElement&&!e.closest("[inert]")&&!this.contains(e)||(a.preventDefault(),a.stopImmediatePropagation())};#g=a=>{a.preventDefault(),a.stopPropagation()};constructor(){super(),this.why=null,this.reload=!1,this.#a.watch(a=>{!a&&this.#e&&(this.#e=!1,this.doReload())})}connectedCallback(){super.connectedCallback(),globalThis.addEventListener("keydown",this.#p,!0),this.addEventListener("pointerdown",this.#g,!0)}disconnectedCallback(){globalThis.removeEventListener("keydown",this.#p,!0),this.removeEventListener("pointerdown",this.#g,!0),super.disconnectedCallback()}updated(a){super.updated(a),!(!this.reload||this.#t)&&(this.#t=!0,$(Math.floor(this.rnd()*Ma)).then(()=>{if(this.isConnected){if(this.#a.bg){this.#e=!0;return}this.doReload()}}))}render(){return g`<lg-window open persistent compact heading=${za}>
      ${this.why?g`<p class="why">${this.why}</p>`:r}
      ${this.reload?g`<p class="rl" role="status">${ka}</p>`:r}
    </lg-window>`}};customElements.get("lg-pause")||customElements.define("lg-pause",P);i();l();o();var ha=["game","news","map"],z={game:"Игра",news:"Новости",map:"Карта мира"},Ea=/^\/c\/([a-z0-9_]{1,25})(?:\/(news|map))?\/?$/i,Ca=/^\/map\/?$/,$a=/^[a-z]{1,24}$/,Ra=/^[1-9]\d{0,9}$/,Da=/^[\w:.-]{1,120}~(atk|def)$/;function Sa(p,a){let e=new URLSearchParams(a).get("w"),t=e&&$a.test(e)?e:null;if(Ca.test(p))return{channel:null,tab:"map",win:t};let n=Ea.exec(p);if(!n)return{channel:null,tab:"game",win:null};let h=n[2]??"game",s=new URLSearchParams(a).get("n"),x=new URLSearchParams(a).get("r");return{channel:n[1].toLowerCase(),tab:h,win:t,...h==="news"&&s&&Ra.test(s)?{n:Number(s)}:{},...t==="arena"&&x&&Da.test(x)?{rep:x}:{}}}function d(p){if(!p.channel&&p.tab!=="map")return"/";let a=p.tab==="map"?"/map":`/c/${p.channel}/${p.tab==="game"?"":p.tab}`,e=[p.tab==="news"&&p.n?`n=${p.n}`:"",p.win?`w=${p.win}`:"",p.win==="arena"&&p.rep?`r=${encodeURIComponent(p.rep)}`:""].filter(Boolean).join("&");return e?`${a}?${e}`:a}function xa(p,a){return p.tab==="map"?`${z.map} · Легион`:p.channel?`${z[p.tab]} · ${a??p.channel} · Легион`:"Поход Легиона"}var R=class{#a;#t=new Set;constructor(a=window){this.#a=a,a.addEventListener("popstate",()=>{this.#e()})}get route(){return Sa(this.#a.location.pathname,this.#a.location.search)}go(a,e="push"){let t=d(a),n=this.route;t===d(n)&&!(n.tab==="map"&&n.channel)||(e==="push"?this.#a.history.pushState(null,"",t):this.#a.history.replaceState(null,"",t),this.#e())}on(a){return this.#t.add(a),()=>{this.#t.delete(a)}}#e(){let a=this.route;for(let e of this.#t)e(a)}};i();l();o();var ca=g`<svg class="dn" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>`,N=class extends w{static properties={me:{attribute:!1},channel:{attribute:!1},route:{attribute:!1},router:{attribute:!1},preview:{attribute:!1},login:{attribute:!1},menu:{state:!0}};static styles=[w.styles,u`
    :host { position: sticky; top: 0; z-index: 30; display: block; }
    .top { position: relative; display: flex; align-items: center; gap: 16px; min-height: var(--gw-top-h, 64px); padding: var(--gw-top-pad, 8px 20px);
      background: var(--gw-top-bg, var(--gw-tab)); border-bottom: var(--gw-top-line, 2px solid var(--gw-line)); box-shadow: var(--gw-top-sh, none); }
    .top::after { content: ""; position: absolute; left: var(--gw-top-deco-x, 0px); right: var(--gw-top-deco-x, 0px); bottom: var(--gw-top-deco-y, 0px);
      height: var(--gw-top-deco-h, 0px); background: var(--gw-top-deco, none); box-shadow: var(--gw-top-deco-sh, none); border-radius: var(--gw-top-deco-r, 0);
      pointer-events: none; }
    .top > * { position: relative; z-index: 1; }
    a { color: inherit; text-decoration: none; }
    .brand { display: flex; align-items: center; gap: 12px; flex: none; }
    .mark { --lg-icon-size: 34px; flex: none; }
    .brand b { font: 400 20px/1 'Forum', Georgia, serif; letter-spacing: .12em; text-transform: uppercase; color: var(--gw-logo, var(--lg-logo));
      text-shadow: var(--gw-logo-sh, none); }
    .dn { width: 16px; height: 16px; flex: none; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    .chsw { position: relative; display: inline-flex; align-items: center; gap: 8px; flex: none; min-width: 0; height: var(--gw-top-label-h, 44px);
      max-width: var(--gw-top-label-max, 220px); margin: var(--gw-top-label-m, 0); align-self: var(--gw-top-label-self, auto); padding: var(--gw-top-label-pad, 0 12px);
      cursor: pointer; background: var(--gw-top-label, transparent); color: var(--gw-on-top-label, var(--gw-ink));
      border: var(--gw-top-label-bd, 2px solid var(--gw-line)); border-radius: var(--gw-top-label-r, var(--gw-rb)); box-shadow: var(--gw-top-label-sh, none);
      transform: rotate(var(--gw-top-label-tilt, 0deg)); font: var(--gw-top-label-font, 600 15px/1 var(--gw-tx)); letter-spacing: var(--gw-top-label-ls, normal);
      text-transform: var(--gw-top-label-case, none); text-shadow: var(--gw-top-label-tsh, none); -webkit-text-stroke: var(--gw-top-label-stroke, 0 transparent);
      paint-order: stroke fill; }
    .chsw::before { content: ""; position: absolute; left: var(--gw-top-pin-x, 0px); top: var(--gw-top-pin-y, 0px); width: var(--gw-top-pin-w, 100%);
      height: var(--gw-top-pin-h, 100%); background: var(--gw-top-pin, none); border-radius: var(--gw-top-pin-r, 0); box-shadow: var(--gw-top-pin-sh, none);
      pointer-events: none; }
    .chsw::after { content: ""; position: absolute; left: var(--gw-top-tape-x, 0px); top: var(--gw-top-tape-y, 0px); width: var(--gw-top-tape-w, 0px);
      height: var(--gw-top-tape-h, 0px); background: var(--gw-top-tape, none); clip-path: var(--gw-top-tape-clip, none); opacity: var(--gw-top-tape-op, 1);
      transform: rotate(var(--gw-top-tape-tilt, 0deg)); box-shadow: var(--gw-top-tape-sh, none); pointer-events: none; }
    .chsw .cn { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .chsw .dn { color: var(--gw-top-arrow, currentColor); background: var(--gw-top-arrow-bg, none); box-shadow: var(--gw-top-arrow-sh, none);
      -webkit-text-stroke: 0; }
    .ca, .cb { position: absolute; pointer-events: none; }
    .ca { display: var(--gw-top-a, none); left: var(--gw-top-a-x, 0px); top: var(--gw-top-a-y, 0px); --lg-icon-w: var(--gw-top-a-w, 24px); --lg-icon-h: var(--gw-top-a-h, 24px); }
    .cb { display: var(--gw-top-b, none); left: var(--gw-top-b-x, 0px); top: var(--gw-top-b-y, 0px); --lg-icon-w: var(--gw-top-b-w, 24px); --lg-icon-h: var(--gw-top-b-h, 24px); }
    .cpic { display: var(--gw-top-pic, none); flex: none; margin: var(--gw-top-pic-m, 0); --lg-icon-w: var(--gw-top-pic-w, 24px); --lg-icon-h: var(--gw-top-pic-h, 24px); }
    nav { display: flex; gap: var(--gw-top-tabs-gap, 4px); min-width: 0; align-self: var(--gw-top-tabs-self, auto); margin: var(--gw-top-tabs-m, 0);
      padding: var(--gw-top-tabs-pad, 0); }
    nav a { position: relative; display: inline-flex; align-items: center; justify-content: center; height: var(--gw-top-tab-h, 44px); padding: var(--gw-top-tab-pad, 0 14px);
      white-space: nowrap; background: var(--gw-top-tab, transparent); color: var(--gw-on-top-tab, var(--gw-mute)); border: var(--gw-top-tab-bd, 0 solid transparent);
      border-bottom: var(--gw-top-tab-bb, 3px solid transparent); border-radius: var(--gw-top-tab-r, 0); clip-path: var(--gw-top-tab-clip, none);
      box-shadow: var(--gw-top-tab-sh, none); font: var(--gw-top-tab-font, var(--gw-hdw, 400) 15px/1 var(--gw-hd)); letter-spacing: var(--gw-top-tab-ls, .06em);
      text-transform: var(--gw-top-tab-case, uppercase); }
    nav a:nth-child(2) { transform: rotate(var(--gw-top-tab-tilt, 0deg)); }
    nav a:nth-child(3) { transform: rotate(calc(var(--gw-top-tab-tilt, 0deg) * -.7)); }
    nav a:hover { background: var(--gw-top-tab-hov, var(--gw-top-tab, transparent)); color: var(--gw-on-top-tab-hov, var(--gw-ink)); }
    nav a[aria-current="page"] { background: var(--gw-top-tab-on, transparent); color: var(--gw-on-top-tab-on, var(--gw-sel));
      border-color: var(--gw-top-tab-on-bd, var(--gw-sel)); box-shadow: var(--gw-top-tab-on-sh, none); }
    nav a:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: -6px; }
    nav a .nd { width: 9px; height: 9px; margin-left: 7px; flex: none; border-radius: 50%; background: var(--gw-badge); }
    .right { margin-left: auto; display: flex; align-items: center; gap: 10px; flex: none; }
    .mych { display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px; border: 2px solid var(--gw-line); border-radius: var(--gw-rb);
      font: var(--gw-btw, 400) 14px/1 var(--gw-bt); color: var(--gw-ink); }
    .who { position: relative; }
    .whob { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 6px; cursor: pointer; background: transparent; border: 0;
      color: var(--gw-top-who, var(--gw-ink)); font: var(--gw-top-who-font, 700 15px/1 var(--gw-tx)); letter-spacing: var(--gw-top-who-ls, normal);
      text-shadow: var(--gw-top-who-tsh, none); -webkit-text-stroke: var(--gw-top-who-stroke, 0 transparent); }
    .whob .wn { max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .whob .dn { color: var(--gw-top-who-arrow, currentColor); -webkit-text-stroke: 0; }
    .menu { position: absolute; right: 0; top: calc(100% + 6px); min-width: 200px; padding: 6px; display: grid; gap: 2px;
      background: var(--gw-menu); border: 3px solid var(--gw-line); border-radius: var(--gw-rc); box-shadow: 0 10px 30px rgba(0, 0, 0, .45); }
    .menu a, .menu button { display: flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: 8px; text-align: left;
      background: transparent; border: 0; color: var(--gw-ink); font: 600 15px/1 var(--gw-tx); cursor: pointer; }
    .menu a:hover, .menu button:hover { background: var(--gw-soft, var(--gw-chip)); }
    .adm { position: relative; padding: var(--gw-adm-pad, 4px 8px); border-radius: var(--gw-adm-r, 6px); background: var(--gw-adm, var(--gw-chip));
      color: var(--gw-on-adm, var(--gw-tag)); border: var(--gw-adm-bd, 0 solid transparent); clip-path: var(--gw-adm-clip, none); box-shadow: var(--gw-adm-sh, none);
      transform: rotate(var(--gw-adm-tilt, 0deg)); font: var(--gw-adm-font, 700 12px/1 var(--gw-tx)); letter-spacing: var(--gw-adm-ls, .06em);
      text-transform: uppercase; white-space: nowrap; }
    /* 10.12 (админ-панель): метка - ссылка на /admin, вид метки стиля прежний */
    a.adm:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }
    .pv { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; cursor: pointer; background: var(--gw-chip);
      color: var(--gw-tag); border: 2px solid var(--gw-line); border-radius: var(--gw-rb); font: 700 13px/1 var(--gw-tx); }
    .pv:hover { background: var(--gw-soft, var(--gw-chip)); }
    .pv:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .crown { display: inline-flex; color: var(--gw-sel); }
    .crown svg { width: 18px; height: 14px; }
    /* телефон: первая строка - знак, канал, ник, «Админ»; вторая - вкладки на всю ширину. Имя канала и ник сокращаются многоточием сами */
    @media (max-width: 560px) {
      .top { gap: 8px; min-height: 0; padding: var(--gw-top-pad-ph, 8px 12px); flex-wrap: wrap; }
      .brand b { display: none; }
      .mark { --lg-icon-size: 30px; }
      .chsw { flex: 0 1 auto; max-width: var(--gw-top-label-max-ph, 140px); height: var(--gw-top-label-h-ph, 40px); padding: var(--gw-top-label-pad-ph, 0 10px);
        margin: var(--gw-top-label-m-ph, 0); font-size: var(--gw-top-label-fs-ph, 13px); gap: 5px; }
      .ca, .cb { scale: var(--gw-top-ab-k-ph, .7); }
      .ca { transform-origin: 100% 100%; }
      .cb { transform-origin: 0 100%; }
      .cpic { scale: .8; margin: 0; }
      nav { order: 3; width: 100%; margin: var(--gw-top-tabs-m-ph, 0); padding: 0; }
      nav a { flex: 1; min-width: 0; height: 40px; padding: var(--gw-top-tab-pad-ph, 0 6px); font-size: var(--gw-top-tab-fs-ph, 12px); }
      .right { gap: 6px; min-width: 0; }
      .whob { padding: 0 2px; gap: 3px; font-size: var(--gw-top-who-fs-ph, 13px); }
      .whob .wn { max-width: 74px; }
      .adm { font-size: 10px; }
      .mych { display: none; }
      .pv b { display: none; }
    }
  `];#a=a=>{this.menu&&!a.composedPath().includes(this)&&(this.menu=!1)};#t=a=>{a.key==="Escape"&&this.menu&&(this.menu=!1)};#e=()=>{this.requestUpdate()};#p=a=>{a.key===ra&&this.requestUpdate()};constructor(){super(),this.me=null,this.channel=null,this.route={channel:null,tab:"game",win:null},this.router=null,this.preview=null,this.login="",this.menu=!1}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.#a),document.addEventListener("keydown",this.#t),window.addEventListener(F,this.#e),window.addEventListener("storage",this.#p)}disconnectedCallback(){document.removeEventListener("click",this.#a),document.removeEventListener("keydown",this.#t),window.removeEventListener(F,this.#e),window.removeEventListener("storage",this.#p),super.disconnectedCallback()}#g(a,e){!this.router||a.button!==0||a.ctrlKey||a.metaKey||a.shiftKey||a.altKey||(a.preventDefault(),this.menu=!1,this.router.go(e))}#r(){this.dispatchEvent(new CustomEvent("lg-channels",{bubbles:!0,composed:!0}))}#l(){this.menu=!1,this.dispatchEvent(new CustomEvent("lg-settings",{bubbles:!0,composed:!0}))}#i(){this.dispatchEvent(new CustomEvent("lg-preview-reset",{bubbles:!0,composed:!0}))}#w(){this.menu=!1,this.dispatchEvent(new CustomEvent("lg-logout",{bubbles:!0,composed:!0}))}render(){let a=this.channel,e=this.me,t=e?.mine[0],n={channel:a?a.login:null,tab:"game",win:null},h=(e?.news??0)>na();return g`<header class="top">
      <a class="brand" href=${d(n)} aria-label="Легион - к игре" @click=${s=>{this.#g(s,n)}}><lg-icon class="mark" name="logo"></lg-icon><b>Легион</b></a>
      ${a?g`<button class="chsw" type="button" aria-haspopup="dialog" title="Стримеры: открыть сайт другого канала"
        aria-label=${`Канал ${a.displayName}. Другие каналы`} @click=${()=>{this.#r()}}><lg-icon class="ca" name="x-top-a"></lg-icon><lg-icon class="cb" name="x-top-b"></lg-icon><lg-icon class="cpic" name="x-top-pic"></lg-icon><span class="cn">${a.displayName}</span>${ca}</button>`:r}
      ${a?g`<nav aria-label="Разделы">${ha.map(s=>{let x={channel:a.login,tab:s,win:null},m=s==="news"&&h;return g`<a href=${d(x)} aria-current=${s===this.route.tab?"page":r} aria-label=${m?`${z[s]} - есть новое`:r}
          @click=${ua=>{this.#g(ua,x)}}>${z[s]}${m?g`<i class="nd" title="Есть новое"></i>`:r}</a>`})}</nav>`:r}
      <div class="right">
        ${!e&&this.login?g`<a class="btn login" href=${this.login}>Войти</a>`:r}
        ${t&&a&&t.login!==a.login?g`<a class="mych" href=${d({channel:t.login,tab:"game",win:null})}
          title=${`Перейти в свой канал: ${t.displayName}`} @click=${s=>{this.#g(s,{channel:t.login,tab:"game",win:null})}}>Мой канал</a>`:r}
        ${e?g`<div class="who">
          <button class="whob" type="button" aria-haspopup="menu" aria-expanded=${this.menu?"true":"false"} aria-label=${`${e.displayName} - меню`}
            @click=${()=>{this.menu=!this.menu}}>${v(e.can,"premium")?g`<span class="crown" title=${e.premium.tier===2?"Премиум+":"Премиум"}><svg viewBox="0 0 18 14" aria-hidden="true"><path fill="currentColor" d="M1 3l4 4 4-6 4 6 4-4-1.5 10h-13z"/></svg></span>`:r}<span class="wn">${e.displayName}</span>${ca}</button>
          ${this.menu?g`<div class="menu" role="menu">
            ${t?g`<a role="menuitem" href=${d({channel:t.login,tab:"game",win:null})}
              @click=${s=>{this.#g(s,{channel:t.login,tab:"game",win:null})}}>Мой канал: ${t.displayName}</a>`:r}
            <button role="menuitem" type="button" @click=${()=>{this.#r(),this.menu=!1}}>Все каналы</button>
            ${v(e.can,"style.preview")?g`<button role="menuitem" type="button" @click=${()=>{this.#l()}}>Настройки</button>`:r}
            <button role="menuitem" type="button" @click=${()=>{this.#w()}}>Выйти из аккаунта</button>
          </div>`:r}
        </div>`:r}
        ${this.preview&&e&&v(e.can,"style.preview")?g`<button class="pv" type="button" title="Сбросить: стиль канала"
          aria-label=${`Стиль для просмотра: ${M[this.preview]}. Сбросить`} @click=${()=>{this.#i()}}><b>Стиль:</b>${M[this.preview]}<i aria-hidden="true">×</i></button>`:r}
        ${e&&v(e.can,"admin.panel")?g`<a class="adm" href="/admin" title="Админ-панель игры">Админ панель</a>`:r}
      </div>
    </header>`}};customElements.define("lg-top",N);i();l();o();var j=class extends w{static properties={open:{type:Boolean,reflect:!0},router:{attribute:!1},list:{state:!0},next:{state:!0},busy:{state:!0},failed:{state:!0}};static styles=[w.styles,u`
    form { display: flex; gap: 8px; margin: 0 0 12px; }
    input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; font: 16px var(--gw-tx);
      background: var(--gw-in); color: var(--gw-on-in); border: 3px solid var(--gw-wline); border-radius: var(--gw-rb); }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    a { display: flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: var(--gw-rc); background: var(--gw-card);
      color: var(--gw-ink); text-decoration: none; font: 600 16px/1.2 var(--gw-tx); }
    a:hover { background: var(--gw-hi); color: var(--gw-on-hi); }
    a small { margin-left: auto; color: var(--gw-mute); font-weight: 400; }
    .more { margin-top: 12px; }
  `];#a="";#t=0;constructor(){super(),this.open=!1,this.router=null,this.list=[],this.next=null,this.busy=!1,this.failed=!1}updated(a){a.has("open")&&this.open&&this.#e(!1)}async#e(a){let e=++this.#t;this.busy=!0;let t=await E(this.#a,a?this.next:null);if(e===this.#t){if(this.busy=!1,t==="down"){this.failed=!0;return}this.failed=!1,this.list=a?[...this.list,...t.channels]:t.channels,this.next=t.next}}#p(a,e){if(!this.router||a.button!==0||a.ctrlKey||a.metaKey||a.shiftKey||a.altKey)return;a.preventDefault(),this.open=!1,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}));let t={channel:e.login,tab:"game",win:null};this.router.go(t)}render(){return g`<lg-window heading="Каналы" ?open=${this.open} @lg-close=${()=>{this.open=!1}}>
      <form role="search" @submit=${a=>{a.preventDefault();let e=new FormData(a.target).get("q");this.#a=typeof e=="string"?e.trim().toLowerCase():"",this.#e(!1)}}>
        <input name="q" type="search" autocomplete="off" spellcheck="false" maxlength="25" placeholder="ник стримера" aria-label="Ник стримера">
        <button class="btn ghost" type="submit">Найти</button>
      </form>
      ${this.failed?g`<p class="mute">Шлюз не ответил - попробуйте ещё раз.</p>`:r}
      ${!this.failed&&!this.busy&&!this.list.length?g`<p class="mute">${this.#a?"Таких каналов нет.":"Каналов пока нет."}</p>`:r}
      <ul>${this.list.map(a=>g`<li><a href=${d({channel:a.login,tab:"game",win:null})}
        @click=${e=>{this.#p(e,a)}}>${a.displayName}<small>${a.login}</small></a></li>`)}</ul>
      ${this.next?g`<button class="btn ghost more" type="button" ?disabled=${this.busy} @click=${()=>{this.#e(!0)}}>Ещё</button>`:r}
    </lg-window>`}};customElements.define("lg-channels",j);i();l();o();i();l();o();var Ta=3;function ba(){return X({key:Ta,nick:"Новобранец",cls:"recruit",level:1,style:"legion"})}i();l();o();i();l();o();var Ga=p=>String(Math.trunc(p)).replace(/\B(?=(\d{3})+(?!\d))/g," ");function q(p){let a=Math.abs(Math.trunc(p)),e=a%10,t=a%100,n=e===1&&t!==11?"герой":e>=2&&e<=4&&(t<12||t>14)?"героя":"героев";return`${Ga(p)} ${n}`}var H=!1;function I(p,a,e){if(!e||p.button!==0||p.ctrlKey||p.metaKey||p.shiftKey||p.altKey||(p.preventDefault(),H))return;H=!0;let t={channel:a,tab:"game",win:null},n=d(e.route);aa(a).then(h=>{h||console.warn(`страница новичка: встать в строй канала ${a} не вышло - переходим на канал всё равно`)}).finally(()=>{H=!1,d(e.route)===n&&e.go(t)})}var O=class extends w{static properties={channel:{attribute:!1},router:{attribute:!1},broken:{state:!0}};static styles=[w.styles,u`
    :host { display: block; min-width: 0; }
    /* высота одна у всех стилей (рамка 4-6 px, свои шрифты) и с буквой вместо аватарки */
    a { display: flex; align-items: center; gap: 14px; height: 100px; padding: 14px 16px; text-decoration: none; color: var(--gw-ink);
      background: var(--gw-pat), var(--gw-bg); border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
      outline: var(--gw-win-outline); outline-offset: var(--gw-win-outline-offset); transition: transform .12s ease-out; }
    a:hover { transform: translateY(-2px); }
    a:active { transform: var(--gw-press); }
    a:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .ava { flex: none; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; overflow: hidden;
      background: var(--gw-acc); color: var(--gw-on-acc); font: var(--gw-hdw, 400) 26px/1 var(--gw-hd); }
    .ava img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .txt { flex: 1; min-width: 0; display: grid; gap: 4px; }
    b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); }
    small { white-space: nowrap; font: 14px/1.2 var(--gw-tx); color: var(--gw-mute); }
    .btn { flex: none; display: inline-flex; align-items: center; }
    @media (max-width: 420px) { a { gap: 10px; padding: 12px; } .ava { width: 48px; height: 48px; font-size: 22px; } .btn { padding: 0 12px; } }
    @media (prefers-reduced-motion: reduce) { a { transition: none; } a:hover { transform: none; } }
  `];constructor(){super(),this.channel=null,this.router=null,this.broken=!1}willUpdate(a){a.has("channel")&&(this.broken=!1,this.channel?this.dataset.gst=this.channel.style:delete this.dataset.gst)}render(){let a=this.channel;if(!a)return r;let e=(a.displayName.trim()[0]??a.login[0]??"?").toUpperCase();return g`<a href=${d({channel:a.login,tab:"game",win:null})} aria-label=${`${a.displayName}: ${q(a.heroes)}. Играть`}
        @click=${t=>{I(t,a.login,this.router)}}>
      <span class="ava" aria-hidden="true">${a.avatar&&!this.broken?g`<img src=${a.avatar} referrerpolicy="no-referrer" loading="lazy" width="56" height="56" alt="" @error=${()=>{this.broken=!0}}>`:g`<span class="letter">${e}</span>`}</span>
      <span class="txt"><b>${a.displayName}</b><small>${q(a.heroes)}</small></span>
      <span class="btn" aria-hidden="true">Играть</span>
    </a>`}};customElements.define("lg-channel-tile",O);var La=ba(),Fa=["Выбери стримера - у каждого стримера свой герой","Класс выбираешь в окне героя","Становись сильнее каждый день, а со стримерами открываются особые локации"],K=class extends w{static properties={router:{attribute:!1},top:{state:!0},look:{state:!0},found:{state:!0},next:{state:!0},busy:{state:!0},failed:{state:!0}};#a="";#t=0;constructor(){super(),this.router=null,this.top=null,this.look="",this.found=null,this.next=null,this.busy=!1,this.failed=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.top===null&&J().then(a=>{this.top=a})}async#e(a){let e=++this.#t;this.busy=!0;let t=await E(this.#a,a?this.next:null);if(e===this.#t){if(this.busy=!1,t==="down"){this.failed=!0;return}this.failed=!1,this.found=a?[...this.found??[],...t.channels]:t.channels,this.next=t.next}}#p(){return g`<section class="wl-hero" aria-labelledby="wl-hero-h">
      <h2 id="wl-hero-h">Каким будет твой герой</h2>
      <p class="wl-lead">Нажми «Играть» у стримера - и на его канале появится твой герой</p>
      <div class="wl-pic"><lg-hero-art .hero=${La} size="220" gst=${this.look||r}></lg-hero-art></div>
      <ul class="wl-kit" aria-label="Стартовый набор: оружие каждого класса">${oa.map(a=>g`<li><lg-item-art item=${a} size="48"></lg-item-art><span>${ia[sa[a]]}</span></li>`)}</ul>
      <p class="wl-coins">И ${la/100} серебра</p>
      <ol class="wl-steps">${Fa.map(a=>g`<li>${a}</li>`)}</ol>
    </section>`}#g(a){if(a instanceof PointerEvent&&a.pointerType==="touch")return;let e=a.target instanceof Element?a.target.closest("lg-channel-tile"):null;this.look=e?.dataset.gst??""}#r(a){let e=a instanceof FocusEvent?a.relatedTarget:null;e instanceof Node&&a.currentTarget instanceof Node&&a.currentTarget.contains(e)||(this.look="")}#l(){let a=this.top;return a==="down"?g`<p class="wl-mute">Не удалось загрузить каналы</p>`:a?g`<div class="wl-tiles" @pointerover=${e=>{this.#g(e)}} @focusin=${e=>{this.#g(e)}}
      @pointerleave=${e=>{this.#r(e)}} @focusout=${e=>{this.#r(e)}}>${a.map(e=>g`<lg-channel-tile .channel=${e} .router=${this.router}></lg-channel-tile>`)}</div>`:g`<div class="wl-tiles" aria-busy="true"></div>`}#i(){if(this.failed)return g`<p class="wl-mute">Шлюз не ответил - попробуйте ещё раз.</p>`;let a=this.found;return a?!a.length&&!this.busy?g`<p class="wl-mute">Таких каналов нет.</p>`:g`<ul class="wl-found">${a.map(e=>g`<li><a href=${d({channel:e.login,tab:"game",win:null})}
        @click=${t=>{I(t,e.login,this.router)}}>${e.displayName}<small>${e.login}</small></a></li>`)}</ul>
      ${this.next?g`<button class="btn ghost" type="button" ?disabled=${this.busy} @click=${()=>{this.#e(!0)}}>Ещё</button>`:r}`:r}render(){return g`<div class="wl">
      ${this.#p()}
      <section class="wl-pick" aria-labelledby="wl-pick-h">
        <h2 id="wl-pick-h">Выбери стримера <small>самые большие отряды</small></h2>
        ${this.#l()}
        <form class="wl-search" role="search" @submit=${a=>{a.preventDefault();let e=new FormData(a.target).get("q");this.#a=typeof e=="string"?e.trim().toLowerCase():"",this.#e(!1)}}>
          <input name="q" type="search" autocomplete="off" spellcheck="false" maxlength="25" placeholder="Нет твоего стримера? Найди по нику"
            aria-label="Ник стримера">
          <button class="btn ghost" type="submit">Найти</button>
        </form>
        ${this.#i()}
      </section>
    </div>`}};customElements.define("lg-welcome",K);i();l();o();var B=class extends w{static properties={open:{type:Boolean,reflect:!0},value:{attribute:!1},channel:{attribute:!1}};constructor(){super(),this.open=!1,this.value=null,this.channel="legion"}createRenderRoot(){return this}#a(a){this.dispatchEvent(new CustomEvent("lg-pick",{bubbles:!0,detail:{style:a}}))}#t(a,e,t,n){return g`<label class="st-opt">
      <input type="radio" name="gst" value=${a??""} .checked=${this.value===a} @change=${()=>{this.#a(a)}}>
      <span class="st-chip" data-gst=${e} aria-hidden="true"><i></i><b>Аа</b></span>
      <span class="st-name">${t}${n?g`<small>${n}</small>`:r}</span>
    </label>`}render(){return g`<lg-window ?open=${this.open} heading="Настройки">
      <fieldset class="st">
        <legend>Стиль игры (только админ)</legend>
        <p class="st-hint">Сайт в выбранном стиле - только у вас. Окна, значки и рисунок героя меняются сразу; стиль канала для остальных не меняется.</p>
        <div class="st-list">
          ${this.#t(null,this.channel,"Как у канала",M[this.channel])}
          ${k.map(a=>this.#t(a,a,M[a]))}
        </div>
      </fieldset>
    </lg-window>`}};customElements.define("lg-settings",B);var _="lg.lastChannel";function fa(){try{return localStorage.getItem(_)}catch(p){return null}}function D(p){try{p?localStorage.setItem(_,p):localStorage.removeItem(_)}catch(a){}}var Pa=1500,va={landing:()=>import("/next/a/landing-MHPJD2XD.js"),hero:()=>import("/next/a/window-JFAJTSGP.js"),post:()=>import("/next/a/window-Z26VW6UT.js"),guild:()=>import("/next/a/window-57K62GDJ.js"),arena:()=>import("/next/a/window-WVVQQEL5.js"),anvil:()=>import("/next/a/window-STWBQDHY.js"),forge:()=>import("/next/a/window-PAOUG22T.js"),chat:()=>import("/next/a/window-X3IPEWA5.js"),map:()=>import("/next/a/tab-MIT2MMAV.js"),news:()=>import("/next/a/tab-V3ZR67GH.js")},V="lg:gst";function Aa(){try{let p=localStorage.getItem(V);return p&&k.includes(p)?p:null}catch(p){return null}}function Na(p){try{p?localStorage.setItem(V,p):localStorage.removeItem(V)}catch(a){}}var ma="lg:ann:hid";function ja(){try{let p=Number(sessionStorage.getItem(ma));return Number.isSafeInteger(p)&&p>0?p:null}catch(p){return null}}function qa(p){try{sessionStorage.setItem(ma,String(p))}catch(a){}}var Ha=()=>document.querySelector('meta[name="legion-version"]')?.getAttribute("content")??"dev",Oa="Пауза игры через",Ia=p=>p==="localhost"||p==="127.0.0.1"||p.endsWith(".localhost"),U=class extends w{static properties={view:{state:!0},me:{state:!0},channel:{state:!0},route:{state:!0},channels:{state:!0},lazyFail:{state:!0},mailNew:{state:!0},heroLevel:{state:!0},settings:{state:!0},preview:{state:!0},pz:{state:!0},pzDone:{state:!0},pzReload:{state:!0},ann:{state:!0},annGone:{state:!0},annHid:{state:!0}};#a=null;#t=new C(this);#e=null;#p=null;router=new R;#g=null;#r=new Map;#l=0;#i=new Set;constructor(){super(),this.view="loading",this.me=null,this.channel=null,this.route=this.router.route,this.channels=!1,this.lazyFail=!1,this.mailNew=null,this.heroLevel=null,this.settings=!1,this.preview=Aa(),this.pz=null,this.pzDone=!1,this.pzReload=!1,this.ann=null,this.annGone=null,this.annHid=ja(),this.router.on(a=>{this.#b(a)})}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.#b(this.router.route)}disconnectedCallback(){this.#e?.stop(),this.#e=null,this.#p?.remove(),this.#p=null,super.disconnectedCallback()}#w(){let a=this.pz;return a&&!a.on&&a.warnAt!==null?a.warnAt-(this.#e?.skew??0):null}#s(){let a=this.pz,e=this.#w();return!!a&&(a.on||e!==null&&(this.pzDone||Date.now()>=e))}#k(a){if(this.#e)return;let e=new pa(ga({paused:this.#t.bg}),{bg:this.#t,recheck:async()=>{let t=await T();return t&&t!=="down"?t.pause??null:null}});this.#e=e,e.onPause(t=>{this.#y(t)}),e.onAnn(t=>{this.ann=t}),wa(!0),e.onWorld(t=>{if(t.id!=="main")return;da(t.rev);let n=this.querySelector("lg-tab-map");n&&typeof n.worldChanged=="function"&&n.worldChanged()}),a.pause&&e.apply(a.pause),a.ann&&e.applyAnn(a.ann),e.start()}#y(a){let e=this.#s();a.warnAt!==this.pz?.warnAt&&(this.pzDone=!1),this.pz=a,e&&!this.#s()&&a.ver&&a.ver!==Ha()&&(this.pzReload=!0)}#E(){return this.view==="shell"&&this.route.tab!=="map"?this.route.channel??null:null}#C(){return this.view==="shell"?this.route.channel??null:null}#$(a){return a.id!==this.annHid&&(a.ch===null||a.ch===this.#E())}#R(){let a=this.ann;if(!a||!this.#$(a))return null;let e=`${a.id}:${a.until??""}`,t=a.until===null?null:a.until-(this.#e?.annSkew??0);return this.annGone===e||t!==null&&Date.now()>=t?null:{a,until:t,key:e}}#D(a,e){this.router.go({channel:a,tab:"news",win:null,n:e})}#S(a){qa(a),this.annHid=a}#T(){let a=this.#s()||this.pzReload,e=a?null:this.#w(),t=a||e!==null?null:this.#R();if(!this.#p&&!a&&e===null&&!t)return;this.#p||(this.#p=document.createElement("div"),this.#p.id="svc",document.body.append(this.#p));let n=this.#C();W(g`${e!==null?L(e,g`<lg-banner .text=${Oa} .until=${e} @lg-done=${()=>{this.pzDone=!0}}></lg-banner>`):r}
      ${t?L(`ann:${t.key}`,g`<lg-banner class="ann" .text=${t.a.text} .until=${t.until} .count=${t.a.timer} @lg-done=${()=>{this.annGone=t.key}}>${t.a.news!==null&&n?g`<button class="more" type="button" @click=${()=>{this.#D(n,t.a.news)}}>Подробнее</button>`:r}<button
        class="x" type="button" aria-label="Скрыть объявление" title="Скрыть" @click=${()=>{this.#S(t.a.id)}}>×</button></lg-banner>`):r}
      ${a?g`<lg-pause .why=${this.pz?.why??null} .reload=${this.pzReload}></lg-pause>`:r}`,this.#p)}updated(a){super.updated(a),["pz","pzDone","pzReload","ann","annGone","annHid","route","view"].some(e=>a.has(e))&&this.#T(),this.#G()}#G(){let a=this.#s()||this.pzReload;for(let e of Array.from(this.children)){if(e.localName==="lg-chat"){e.toggleAttribute("inert",!1),e.style.zIndex=a?String(A+1):"";continue}e.hasAttribute("inert")!==a&&e.toggleAttribute("inert",a)}}#d="legion";#c(){let a=Ia(location.hostname)?new URLSearchParams(location.search).get("gst"):null,e=Q({query:a,override:this.preview,isAdmin:!!this.me&&v(this.me.can,"style.preview"),channel:this.#d}),t=document.documentElement;t.dataset.gst=e.style,e.preview?t.setAttribute(S,e.preview):t.removeAttribute(S)}#L(){this.settings=!1,this.querySelector("lg-top")?.shadowRoot?.querySelector(".whob")?.focus()}#h(a){this.preview=a,Na(a),this.#c()}async#b(a){let e=++this.#l;if(a.tab==="map"&&a.channel){D(a.channel),this.router.go({...a,channel:null},"replace");return}this.#g??=T();let t=null;if(a.channel){let h=this.#r.get(a.channel);t=h!==void 0?h:await y(a.channel),t!=="down"&&this.#r.set(a.channel,t)}let n=await this.#g;if(e===this.#l){if(n==="down"&&(this.#g=null),a.tab==="map"&&n&&n!=="down"&&n.access){if(t=await this.#F(n),e!==this.#l)return;t&&t!=="down"&&(a={...a,channel:t.login})}if(this.route=a,this.me=n==="down"?null:n,this.channel=t==="down"?null:t,document.title=xa(a,this.channel?.displayName),this.#d=n===null?"legion":this.channel?.style??"legion",this.#c(),n==="down"||t==="down"){this.view="down";return}if(!n){this.view=a.tab==="map"?"shell":"guest";return}if(!n.access){this.view="closed";return}if(this.#k(n),!a.channel&&a.tab!=="map"){let h=m=>{this.router.go({channel:m,tab:"game",win:null},"replace")},s=n.mine[0];if(s){h(s.login);return}let x=fa()?.toLowerCase();if(x){let m=this.#r.get(x)??await y(x);if(e!==this.#l)return;if(m==="down"){this.view="down";return}if(this.#r.set(x,m),m){h(x);return}D(null)}if(n.last){h(n.last.login);return}this.view="welcome";return}if(a.tab==="map"){this.view="shell";return}if(!t){this.view="nochannel";return}D(a.channel),this.view="shell"}}async#F(a){let e=fa()?.toLowerCase();for(let t of[e,a.last?.login.toLowerCase()]){if(!t)continue;let n=this.#r.has(t)?this.#r.get(t)??null:await y(t);if(n==="down")return"down";if(this.#r.set(t,n),n)return n;t===e&&D(null)}return null}#n(a){this.#i.has(a)||(this.#i.add(a),va[a]().catch(e=>{this.lazyFail=!0,Y(`кусок кода ${a} не загрузился`,e)}))}#f=!1;#P(){if(this.#f)return;this.#f=!0;let a=()=>{for(let e of["hero","post","guild","arena"])this.#i.has(e)||(this.#i.add(e),va[e]().catch(t=>{this.#i.delete(e)}))};$(Pa).then(a)}#v(){return this.lazyFail?g`<lg-window class="lazy-fail" open persistent heading="Не загрузилось">
      <p>Часть страницы не загрузилась - обнови страницу.</p>
      <button class="btn" slot="actions" type="button" @click=${()=>{location.reload()}}>Обновить страницу</button></lg-window>`:r}willUpdate(a){super.willUpdate(a),this.view==="guest"&&this.#n("landing");let e=this.view==="shell"&&this.me?this.route.win:null;e==="hero"&&this.#n("hero"),e==="mail"&&this.#n("post"),e==="guild"&&this.#n("guild"),e==="arena"&&this.#n("arena"),e==="anvil"&&this.#n("anvil"),e==="forge"&&this.#n("forge"),this.view==="shell"&&this.route.tab==="map"&&this.#n("map"),this.view==="shell"&&this.me&&this.route.tab==="news"&&this.#n("news"),this.view==="shell"&&this.me&&this.#P(),(this.view==="shell"||this.view==="welcome")&&this.me&&this.#n("chat");let t=this.view==="shell"?this.route.channel??null:null;t&&t!==this.#a&&(this.#a=t,this.heroLevel=null,this.#m(t))}#m(a){ta(a).then(e=>{this.#a===a&&(this.mailNew=e.unread,this.heroLevel=e.level)})}#o(){this.router.go({...this.route,win:null,rep:null},"replace")}async#x(){await ea(),location.assign("/")}#u(){return!this.settings||!this.me||!v(this.me.can,"style.preview")?r:g`<lg-settings open .value=${this.preview} .channel=${this.#d} @lg-pick=${a=>{this.#h(a.detail.style)}}
      @lg-close=${()=>{this.#L()}}></lg-settings>`}#M(){return g`<lg-channels .router=${this.router} ?open=${this.channels} @lg-close=${()=>{this.channels=!1}}></lg-channels>`}#A(){let a=this.route,e=this.me?a.win:null;return g`<lg-top .me=${this.me} .channel=${this.channel} .route=${a} .router=${this.router} .preview=${this.#z()} .login=${this.me?"":G(location.pathname+location.search)}
        @lg-channels=${()=>{this.channels=!0}} @lg-settings=${()=>{this.settings=!0}} @lg-preview-reset=${()=>{this.#h(null)}} @lg-logout=${()=>{this.#x()}}></lg-top>
      <main id="tab" @lg-open=${t=>{this.router.go({...a,win:t.detail.win,rep:null})}}>
        ${a.tab==="game"?g`<lg-tab-game .badges=${{mail:this.mailNew??0}} .level=${this.heroLevel} ch=${a.channel??""} .overlay=${!!e||this.channels||this.settings||this.lazyFail||this.#s()||this.pzReload}></lg-tab-game>`:a.tab==="map"?g`<lg-tab-map ch=${a.channel??""} .router=${this.router}></lg-tab-map>`:a.tab==="news"?g`<lg-tab-news ch=${a.channel??""} .router=${this.router} .n=${a.n??null} .me=${this.me} .svc=${this.#e}></lg-tab-news>`:r}
      </main>
      ${e==="hero"?g`<lg-hero-window open ch=${a.channel??""} prem=${this.me?.premium.tier??0} @lg-close=${()=>{this.#o()}}></lg-hero-window>`:r}
      ${e==="guild"?g`<lg-guild-window open ch=${a.channel??""} @lg-close=${()=>{this.#o()}}></lg-guild-window>`:r}
      ${e==="arena"?g`<lg-arena-window open ch=${a.channel??""} rep=${a.rep??""} @lg-close=${()=>{this.#o()}}
        @lg-rep-done=${()=>{this.router.go({...this.route,rep:null},"replace")}}></lg-arena-window>`:r}
      ${e==="anvil"?g`<lg-anvil-window open ch=${a.channel??""} @lg-close=${()=>{this.#o()}}></lg-anvil-window>`:r}
      ${e==="forge"?g`<lg-shop-window open shop="forge" ch=${a.channel??""} @lg-close=${()=>{this.#o()}}></lg-shop-window>`:r}
      ${e==="mail"?g`<lg-post-window open ch=${a.channel??""} @lg-close=${()=>{this.#o(),a.channel&&this.#m(a.channel)}}></lg-post-window>`:r}
      ${this.me?g`<lg-chat ch=${a.channel??""} @lg-arena-report=${t=>{a.channel&&this.router.go({...a,tab:"game",win:"arena",rep:`${t.detail.id}~${t.detail.s}`})}}></lg-chat>`:r}
      ${this.#M()}${this.#v()}${this.#u()}`}#z(){return this.me&&v(this.me.can,"style.preview")?this.preview:null}render(){let a=location.pathname+location.search;switch(this.view){case"loading":return r;case"down":return g`<lg-window open persistent heading="Шлюз не ответил">
        <p>Сайт игры сейчас недоступен. Попробуйте обновить страницу через минуту.</p>
        <button class="btn" slot="actions" type="button" @click=${()=>{location.reload()}}>Обновить</button></lg-window>`;case"guest":return g`<lg-landing .login=${G(a)}></lg-landing>${this.#v()}`;case"closed":return g`<lg-window open persistent heading="Новая игра пока закрыта">
        <p>Сейчас в новую игру играют только бета-тестеры. Вы вошли как <b>${this.me?.displayName??""}</b>.</p>
        <button class="btn ghost" slot="actions" type="button" @click=${()=>{this.#x()}}>Выйти</button></lg-window>`;case"nochannel":return g`<lg-window open persistent heading="Такого канала нет">
        <p>Канала <b>${this.route.channel??""}</b> нет в новой игре.</p>
        <a class="btn" slot="actions" href="/">На главную</a></lg-window>`;case"welcome":return g`<lg-top .me=${this.me} .router=${this.router} .preview=${this.#z()}
          @lg-channels=${()=>{this.channels=!0}} @lg-settings=${()=>{this.settings=!0}} @lg-preview-reset=${()=>{this.#h(null)}} @lg-logout=${()=>{this.#x()}}></lg-top>
        <lg-welcome .router=${this.router}></lg-welcome>
        <lg-chat></lg-chat>
        ${this.#M()}${this.#u()}`;case"shell":return this.#A()}}};customElements.define("lg-site",U);Z(window,"site");document.getElementById("app")?.append(document.createElement("lg-site"));
