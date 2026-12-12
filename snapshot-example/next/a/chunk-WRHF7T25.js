import{a as w,b as _,c as x,d as n,j as k,k as $,l as S}from"/next/a/chunk-RJKY4WLK.js";import{b}from"/next/a/chunk-QZW3RMCG.js";import{a as v}from"/next/a/chunk-YP3WPYVZ.js";import{D as g,r as y}from"/next/a/chunk-F3MCT6IU.js";import{a as u,b as c,c as o,i as f}from"/next/a/chunk-KU4QNH4I.js";import{c as p,e as m,g as d}from"/next/a/chunk-EM2DSG5S.js";p();m();d();var h=class extends f{static properties={hero:{attribute:!1},pose:{type:String},size:{type:Number},gst:{type:String},still:{type:Boolean,reflect:!0},small:{type:Boolean,reflect:!0},_map:{state:!0},_items:{state:!0},_itemsFailed:{state:!0},_img:{state:!0}};static styles=[u(g),c`
    :host { display: inline-block; line-height: 0; vertical-align: middle; }
    .h { position: relative; width: var(--lg-hero-w, 180px); height: var(--lg-hero-h, 200px); }
    .s { display: block; width: var(--lg-hero-w, 180px); height: var(--lg-hero-h, 200px); user-select: none; pointer-events: none; }
    .h img { position: absolute; display: block; max-width: none; user-select: none; pointer-events: none; }
    .f { box-sizing: border-box; width: var(--lg-hero-w, 180px); height: var(--lg-hero-h, 200px);
      border: 2px dashed var(--gw-line); border-radius: var(--gw-rc, 8px); background: var(--gw-card); }

    .pulse { animation: pulse var(--dur) ease-in-out var(--delay) infinite; }
    .rise { animation: rise var(--dur) linear var(--delay) infinite; }
    .bob { animation: bob var(--dur) ease-in-out var(--delay) infinite; }
    .twinkle { animation: twinkle var(--dur) ease-in-out var(--delay) infinite; }
    .spin { animation: spin var(--dur) linear var(--delay) infinite; }
    .flit { animation: flit var(--dur) linear var(--delay) infinite; }
    .flap { animation: flap var(--dur) linear var(--delay) infinite; }
    .fall { animation: fall var(--dur) linear var(--delay) infinite; }
    :host([paused]) .p, :host([still]) .p { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .p { animation-play-state: paused; } }

    @keyframes pulse { 0% { opacity: .7; } 50% { opacity: 1; } 100% { opacity: .7; } }
    @keyframes rise { 0% { transform: translateY(0); opacity: 0; } 20% { transform: translateY(-28%); opacity: 1; } 70% { transform: translateY(-98%); opacity: 1; } 100% { transform: translateY(-140%); opacity: 0; } }
    @keyframes bob { 0% { transform: translateY(0); } 50% { transform: translateY(-6%); } 100% { transform: translateY(0); } }
    @keyframes twinkle { 0% { transform: scale(.8); opacity: .6; } 50% { transform: scale(1); opacity: 1; } 100% { transform: scale(.8); opacity: .6; } }
    @keyframes spin {
      0% { transform: scale(1, .9091) rotate(0deg) translateX(88%) rotate(0deg) scale(1, 1.1); }
      100% { transform: scale(1, .9091) rotate(360deg) translateX(88%) rotate(-360deg) scale(1, 1.1); }
    }
    /* 08.12: листопад - падение на 120u (240 %) с поворотом; облёт нетопырей: тельце (flit) и крылья с взмахами (flap) - FLIT_CSS из next/data/hero/auras.ts */
    @keyframes fall { 0% { transform: translateY(0) rotate(0deg); opacity: 0; } 15% { transform: translateY(36%) rotate(54deg); opacity: 1; }
      80% { transform: translateY(192%) rotate(288deg); opacity: 1; } 100% { transform: translateY(240%) rotate(360deg); opacity: 0; } }
  `];#a=new y(this);#l=new v(this);#t=null;#i="";#e=null;#r=null;constructor(){super(),this.hero=null,this.pose="battle",this.size=180,this.gst="",this.still=!1,this.small=!1,this._map=null,this._items=null,this._itemsFailed=!1,this._img=null}willUpdate(a){super.willUpdate(a);let e=this.hero,t=e?this.gst||this.#a.preview||e.style||this.#a.style:"",r=t||this.gst||this.#a.style,s=this.small?"small":"big",i=`${r}/${s}`;this.#i!==i&&(this.#i=i,this._map=_(r,s));let[,,P,C]=this._map?.view??[n.x,n.y,n.w,n.h];if(this.style.setProperty("--lg-hero-w",`${this.size}px`),this.style.setProperty("--lg-hero-h",`${Math.round(this.size*C/P)}px`),this.toggleAttribute("paused",this.#l.bg),this.small){this.#t=null;let l=!!e&&$(e,this._items?"arrived":this._itemsFailed?"failed":"wait");this.isConnected&&this.#o(e&&!l?k(this._map,t,e,this.pose):null,t)}else this.#t=e?x(this._map,t,e,this.pose):null;this._map||w({style:r,size:s}).then(l=>{l&&this.#i===i&&(this._map=l)}),this._items||b().then(l=>{l?this._items=l:this._itemsFailed=!0})}#o(a,e){if(a===this.#e)return;this.#s(),this.#e=a,this._img=null;let t=this.hero;if(!a||!t)return;let r=S(this._map,e,t,{pose:this.pose});if(this.#r=r,!r){this.#e=null;return}r.p.then(s=>{this.#r===r&&(s?this._img=s.url:(this.#s(),this.#e=null))})}#s(){this.#r?.release(),this.#r=null}connectedCallback(){super.connectedCallback(),this.small&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.#s(),this.#e=null}render(){let a=this.hero?`Герой ${this.hero.nick}`:"Герой";if(this.small){let t=this._img;return t?o`<img class="s" src=${t} alt=${a} decoding="async" draggable="false">`:o`<div class="f" role="img" aria-label=${a}></div>`}let e=this.#t;return e?o`<div class="h" role="img" aria-label=${a}>${e.map(t=>o`<img class=${t.aura?`p ${t.aura.move}`:""} src=${t.src} crossorigin="anonymous" alt="" decoding="async" draggable="false">`)}</div>`:o`<div class="f" role="img" aria-label=${a}></div>`}updated(a){super.updated(a);let e=this.#t;if(!e)return;let t=this.renderRoot.querySelectorAll("img");e.forEach((r,s)=>{let i=t[s]?.style;i&&(i.setProperty("left",`${r.box[0]}%`),i.setProperty("top",`${r.box[1]}%`),i.setProperty("width",`${r.box[2]}%`),i.setProperty("height",`${r.box[3]}%`),r.aura&&(i.setProperty("--dur",`${r.aura.dur}ms`),i.setProperty("--delay",`${-r.aura.delay}ms`)))})}};customElements.get("lg-hero-art")||customElements.define("lg-hero-art",h);
