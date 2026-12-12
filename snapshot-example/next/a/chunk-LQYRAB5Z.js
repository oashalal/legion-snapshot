import{a as g}from"/next/a/chunk-BS237DTH.js";import{b as m,c,g as h}from"/next/a/chunk-E6EMDVAN.js";import{a as d}from"/next/a/chunk-YP3WPYVZ.js";import{b as u,c as a,f as i,i as l}from"/next/a/chunk-KU4QNH4I.js";import{c as n,e as s,g as o}from"/next/a/chunk-EM2DSG5S.js";n();s();o();var E=m(class extends c{constructor(){super(...arguments),this.key=i}render(r,t){return this.key=r,t}update(r,[t,e]){return t!==this.key&&(h(r),this.key=t),e}});n();s();o();n();s();o();function f(r){let t=Math.max(0,Math.floor(r/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}var v=6e4,p=class extends l{static properties={text:{type:String},until:{type:Number},count:{type:Boolean},_now:{state:!0},_btns:{state:!0}};static styles=[l.styles,u`
    :host { position: fixed; top: var(--lg-banner-top, 76px); left: 0; right: 0; z-index: 900; display: flex; justify-content: center; padding: 0 12px;
      pointer-events: none; }
    .bar { display: flex; align-items: center; gap: 10px; max-width: 100%; padding: 8px 18px; pointer-events: none;
      background: var(--gw-pat), var(--gw-bg); color: var(--gw-ink); border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
      font: var(--gw-btw, 700) 17px/1.2 var(--gw-bt); text-align: center; animation: in .25s ease-out; }
    .t { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--gw-title, var(--gw-ink)); }
    ::slotted(*) { pointer-events: auto; }
    .msg { min-width: 0; }
    .btns { display: flex; gap: 8px; flex: none; }
    ::slotted(button) { flex: none; white-space: nowrap; min-height: 32px; min-width: 32px; padding: 0 10px; cursor: pointer; border-radius: var(--gw-r); border: 1px solid var(--gw-line);
      background: var(--gw-card, transparent); color: var(--gw-ink); font: 600 14px/1 var(--gw-bt); }
    ::slotted(button:hover) { border-color: var(--gw-sel, var(--gw-line)); }
    ::slotted(button:focus-visible) { outline: 2px solid var(--gw-sel, currentColor); outline-offset: 1px; }
    @keyframes in { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: none; } }
    @media (max-width: 560px) { :host { top: var(--lg-banner-top-ph, 112px); } .bar { font-size: 15px; padding: 6px 12px; } ::slotted(button) { min-height: 44px; min-width: 44px; }
      .bar.has-btns { flex-direction: column; gap: 6px; } }
    @media (prefers-reduced-motion: reduce) { .bar { animation: none; } }
  `];#e=new d(this);#t=null;constructor(){super(),this.text="",this.until=null,this.count=!0,this._now=Date.now(),this._btns=!1,new g(this,{ms:()=>this.#r(),bg:this.#e,tick:()=>{this._now=Date.now()}})}#r(){let t=this.until===null?-1:this.until-Date.now();return t<=0?v:this.count?t%1e3+5:Math.min(t+5,v)}willUpdate(t){super.willUpdate(t),t.has("until")&&(this._now=Date.now())}updated(t){super.updated(t);let e=this.until;e!==null&&this._now>=e&&this.#t!==e&&(this.#t=e,this.dispatchEvent(new CustomEvent("lg-done",{bubbles:!0,composed:!0})))}render(){let t=this.until;return a`<div class=${this._btns?"bar has-btns":"bar"}><span class="msg"><span role="status">${this.text}</span>${t===null||!this.count?i:a` <span class="t" aria-live="off">${f(t-this._now)}</span>`}</span><span class="btns"><slot @slotchange=${e=>{this._btns=e.target.assignedElements().length>0}}></slot></span></div>`}};customElements.get("lg-banner")||customElements.define("lg-banner",p);export{E as a,f as b};
