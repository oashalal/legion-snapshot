import{b as f,c as a,f as g,i as u}from"/next/a/chunk-KU4QNH4I.js";import{c as p,e as c,g as d}from"/next/a/chunk-EM2DSG5S.js";p();c();d();var m={update:"Обновление",balance:"Баланс",event:"Событие",fix:"Исправления"},A={title:200,body:2e4,comment:500,ann:140,page:20,cpage:20},S=30;var $=[5,10,30,60,180];function _(r){return!Array.isArray(r)||r.some(t=>typeof t!="string"||!Object.hasOwn(m,t))?null:Object.keys(m).filter(t=>r.includes(t))}p();c();d();var x={P:[],BR:[],B:[],I:[],UL:[],LI:[],A:["href","rel","target"],IMG:["src","width","height","loading","alt"]},v=/^https?:\/\//i,k=/^\/next\/n\/[0-9a-f]{64}\.webp$/;function E(r){let t=new DOMParser().parseFromString(`<!doctype html><body>${r}</body>`,"text/html"),i=o=>{if(o.nodeType===Node.TEXT_NODE)return document.createTextNode(o.textContent??"");if(o.nodeType!==Node.ELEMENT_NODE)return null;let e=o,w=Object.hasOwn(x,e.tagName)?x[e.tagName]:null;if(!w)return document.createTextNode(e.textContent??"");let s=document.createElement(e.tagName.toLowerCase());for(let l of w){let n=e.getAttribute(l);n!==null&&s.setAttribute(l,n)}if(e.tagName==="A"&&!v.test(s.getAttribute("href")??"")&&s.removeAttribute("href"),e.tagName==="IMG"&&!k.test(s.getAttribute("src")??""))return null;for(let l of e.childNodes){let n=i(l);n&&s.append(n)}return s};return[...t.body.childNodes].map(i).filter(o=>o!==null)}var T=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",year:"numeric"}),h=class extends u{static properties={item:{attribute:!1},preview:{type:Boolean},liked:{attribute:!1}};static styles=[u.styles,f`
    :host { display: block; min-width: 0; color: var(--gw-ink); font: 16px/1.6 var(--gw-tx); }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }
    .tag { padding: 3px 12px; border-radius: 999px; background: var(--gw-chip); color: var(--gw-ink); border: 1px solid var(--gw-line); font: 13px/1.4 var(--gw-tx); }
    h2.title { margin: 0 0 6px; font: var(--gw-hdw, 400) var(--gw-h2, 28px) / 1.15 var(--gw-hd); color: var(--gw-title);
      text-transform: var(--gw-btn-case, none); letter-spacing: var(--gw-btn-ls, normal); overflow-wrap: anywhere; }
    .meta { margin: 0 0 14px; color: var(--gw-mute); font-size: 14px; }
    .body { overflow-wrap: anywhere; }
    .body p { margin: 0 0 12px; }
    .body ul { margin: 0 0 12px; padding-left: 22px; }
    .body li { margin: 4px 0; }
    .body a { color: var(--gw-title); }
    .body img { display: block; max-width: 100%; height: auto; margin: 4px 0 14px; border-radius: var(--gw-rc); background: var(--gw-card); }
    .acts { display: flex; align-items: center; gap: 16px; margin-top: 16px; }
    .cm { color: var(--gw-mute); font-size: 15px; }
  `];#t="";#e=[];constructor(){super(),this.item=null,this.preview=!1,this.liked=null}willUpdate(t){t.has("item")&&(this.item?.html??"")!==this.#t&&(this.#t=this.item?.html??"",this.#e=E(this.#t))}render(){let t=this.item;return t?a`<article>
      ${t.tags.length?a`<div class="tags">${t.tags.map(i=>a`<span class="tag">${m[i]}</span>`)}</div>`:g}
      <h2 class="title">${t.title}</h2>
      <p class="meta">${T.format(t.at)} · Администрация</p>
      <div class="body">${this.#e}</div>
      <div class="acts">
        ${this.preview?a`<span class="cm lk" title="Нравится">♥ ${t.likes}</span>`:a`<button class=${this.liked?"btn like":"btn ghost like"} type="button" aria-pressed=${this.liked?"true":"false"} ?disabled=${this.liked===null}
            @click=${()=>{this.dispatchEvent(new CustomEvent("lg-like",{bubbles:!0,composed:!0}))}}>♥ Нравится · ${t.likes}</button>`}
        <span class="cm" title="Комментарии">💬 ${t.comments}</span>
      </div>
    </article>`:g}};customElements.define("lg-news-article",h);export{m as a,A as b,S as c,$ as d,_ as e};
