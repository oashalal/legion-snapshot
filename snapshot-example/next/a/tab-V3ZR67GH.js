import{a as P,e as J}from"/next/a/chunk-KNY73IF5.js";import{a as X,d as tt,e as q}from"/next/a/chunk-Z3O6LT4J.js";import{b as Q}from"/next/a/chunk-C5FACDPF.js";import{c as g}from"/next/a/chunk-TKWR3SHF.js";import{a as x,b as V,c as H,d as Z,g as W}from"/next/a/chunk-E6EMDVAN.js";import{a as Y}from"/next/a/chunk-YP3WPYVZ.js";import{$a as w,wb as G}from"/next/a/chunk-F3MCT6IU.js";import{b as v,c as a,e as R,f as d,i as c}from"/next/a/chunk-KU4QNH4I.js";import{c as p,e as m,g as h}from"/next/a/chunk-EM2DSG5S.js";p();m();h();p();m();h();p();m();h();p();m();h();var U=V(class extends H{constructor(n){if(super(n),n.type!==x.PROPERTY&&n.type!==x.ATTRIBUTE&&n.type!==x.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Z(n))throw Error("`live` bindings can only contain a single expression")}render(n){return n}update(n,[t]){if(t===R||t===d)return t;let e=n.element,i=n.name;if(n.type===x.PROPERTY){if(t===e[i])return R}else if(n.type===x.BOOLEAN_ATTRIBUTE){if(!!t===e.hasAttribute(i))return R}else if(n.type===x.ATTRIBUTE&&e.getAttribute(i)===t+"")return R;return W(n),t}});var nt="lg:news:sort",et=500,y=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},f=(n,t)=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=t?n:null;function ot(n){let t=y(n),e=f(t.id,1),i=typeof t.at=="number"&&Number.isFinite(t.at)?t.at:null;if(e===null||i===null)return null;let s={id:e,acc:f(t.acc,0)??0,nick:typeof t.nick=="string"?t.nick:"",at:i,html:typeof t.html=="string"?t.html:"",likes:f(t.likes,0)??0,replies:f(t.replies,0)??0,parent:f(t.parent,1)};return typeof t.to=="string"&&t.to&&(s.to=t.to),t.deleted===!0&&(s.deleted=!0),Array.isArray(t.r2)&&(s.r2=S(t.r2)),s}var S=n=>Array.isArray(n)?n.map(ot).filter(t=>t!==null):[];async function it(n,t,e,i=!1,s=w){let r=new URLSearchParams({sort:t});e&&r.set("cur",e);let o=await s(`/api/next/news/${n}/comments?${r}`,i?{cache:"no-cache"}:void 0);if(o.status===429)return"slow";let l=y(y(o.body).data);return o.status!==200||!Array.isArray(l.items)?"down":{items:S(l.items),more:typeof l.more=="string"&&l.more?l.more:null,total:f(l.total,0)}}async function ut(n,t,e=w){let i=await e(`/api/next/news/comments/${n}/replies${t?`?after=${t}`:""}`),s=y(y(i.body).data);return i.status!==200||!Array.isArray(s.items)?"down":{items:S(s.items),more:f(s.more,1)!==null}}async function b(n,t,e=w){let i=await e(`/api/next/news/${n}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),s=y(i.body),r=typeof s.error=="string"?s.error:"";return i.status===200&&s.ok===!0?{ok:!0,data:y(s.data)}:r?{ok:!1,error:r}:{ok:!1,error:i.status===429?G(i.retryAfterMs):"Не вышло - шлюз не ответил"}}var pt=n=>`${n}-${Date.now().toString(36)}-${Math.floor(Math.random()*1e9).toString(36)}`;function mt(n){return[...new DOMParser().parseFromString(`<!doctype html><body>${n}</body>`,"text/html").body.childNodes].map(e=>e.nodeType===Node.ELEMENT_NODE&&e.tagName==="BR"?document.createElement("br"):document.createTextNode(e.textContent??""))}var ht=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),st=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",year:"numeric"}),ct=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit"}),O=n=>ht.format(n).replace(",",""),ft=n=>st.format(n)===st.format(Date.now())?ct.format(n):O(n);function wt(){try{return localStorage.getItem(nt)==="new"?"new":"top"}catch(n){return"top"}}function gt(n){try{localStorage.setItem(nt,n)}catch(t){}}var rt=(n,t,e,i)=>({news:n,sort:t,rows:[],more:null,total:e,load:"load",busy:!1,fm:i?.fm??{draft:"",rdraft:"",err:null,rto:null,reqs:{},own:[]}}),k=n=>({...n,kids:(n.r2??[]).map(t=>({...t})),after:n.r2?.at(-1)?.id??null}),D=class extends c{static properties={item:{attribute:!1},me:{attribute:!1},mine:{attribute:!1},jump:{attribute:!1},store:{attribute:!1},_sort:{state:!0},_toast:{state:!0},_hl:{state:!0}};static styles=[c.styles,v`
    :host { display: block; min-width: 0; margin-top: 20px; padding-top: 18px; border-top: 2px dashed var(--gw-sep); color: var(--gw-ink); font: 15px/1.5 var(--gw-tx); }
    .head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; margin: 0 0 14px; }
    h3 { margin: 0 auto 0 0; font: var(--gw-hdw, 400) 22px / 1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-btn-case, none); letter-spacing: var(--gw-btn-ls, normal); }
    .sort { display: inline-flex; gap: 6px; }
    .chip { min-height: 44px; padding: 0 14px; cursor: pointer; border-radius: 999px; border: 1px solid var(--gw-line); background: var(--gw-chip);
      color: var(--gw-ink); font: 600 14px/1 var(--gw-tx); white-space: nowrap; }
    .chip[aria-pressed="true"] { background: var(--gw-sel); color: var(--gw-on-sel); border-color: var(--gw-sel); }
    .btn.sm { padding: 0 14px; font-size: 14px; }
    /* решение стримера 11.12 (варианты A+C): ветка и поле «Написать» - окно в стиле игры, внутри каждый комментарий - своя карточка */
    form.new, ol.list > li, .closed, .muted { background: color-mix(in srgb, var(--gw-card) 88%, transparent); border: 2px solid var(--gw-line);
      border-radius: var(--gw-r, 12px); box-shadow: var(--gw-sh, 0 3px 0 #0006); }
    form.new, form.rf { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: start; margin: 0 0 18px; }
    form.new { padding: 14px 16px; }
    form.rf { grid-template-columns: minmax(0, 1fr); margin: 0 0 0 23px; padding: 12px 14px; border-radius: 12px;
      background: color-mix(in srgb, var(--gw-bg) 82%, transparent); border: 1px solid color-mix(in srgb, var(--gw-line) 70%, transparent); }
    textarea { width: 100%; min-height: 44px; max-height: 240px; resize: vertical; padding: 10px 14px; border-radius: var(--gw-rc); border: 2px solid var(--gw-line);
      background: var(--gw-card); color: var(--gw-ink); font: 15px/1.4 var(--gw-tx); }
    textarea:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 1px; }
    .rlab { margin: 0; color: var(--gw-mute); font-size: 14px; }
    .rlab b { color: var(--gw-title); }
    .rbtn { display: flex; gap: 8px; justify-content: flex-end; }
    .err { grid-column: 1 / -1; margin: 0; color: var(--gw-bad); font-size: 14px; }
    .closed, .muted { margin: 0 0 18px; padding: 12px 16px; color: var(--gw-ink); }
    ol.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
    ol.list > li { display: grid; gap: 8px; min-width: 0; padding: 14px 16px; }
    .c { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 12px; min-width: 0; padding: 12px 14px 4px; border-radius: 12px;
      background: color-mix(in srgb, var(--gw-bg) 82%, transparent); border: 1px solid color-mix(in srgb, var(--gw-line) 70%, transparent); }
    .c.hl { background: color-mix(in srgb, var(--gw-hi) 35%, var(--gw-bg)); outline: 2px solid var(--gw-hi); outline-offset: 2px; }
    .c.gone { padding-bottom: 12px; background: color-mix(in srgb, var(--gw-bg) 60%, transparent); border-style: dashed; }
    .ava { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--gw-chip); border: 2px solid var(--gw-line);
      color: var(--gw-title); font: 700 17px/1 var(--gw-tx); }
    .hd { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
    .nick { color: var(--gw-title); font-weight: 700; overflow-wrap: anywhere; }
    .tm { color: var(--gw-mute); font-size: 13px; }
    .line { margin: 2px 0 0; overflow-wrap: anywhere; }
    .to { color: var(--gw-title); font-weight: 600; }
    .gone .line { color: var(--gw-mute); font-style: italic; }
    .gone .ava { opacity: .7; }
    .ac { display: flex; flex-wrap: wrap; gap: 0 4px; margin-left: -10px; }
    .ln { min-height: 44px; padding: 0 10px; cursor: pointer; border: 0; border-radius: var(--gw-rc); background: none; color: var(--gw-mute); font: 600 14px/1 var(--gw-tx); }
    .ln:hover { color: var(--gw-title); }
    .ln[aria-pressed="true"] { color: var(--gw-title); }
    .ln.bad { color: var(--gw-bad); }
    .kids { display: grid; gap: 8px; margin: 0 0 0 20px; padding-left: 14px; border-left: 3px solid var(--gw-sep); min-width: 0; }
    .kids .c { grid-template-columns: 32px minmax(0, 1fr); gap: 10px; }
    .kids .ava { width: 32px; height: 32px; font-size: 14px; }
    form.mf { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin: 6px 0 8px; padding: 8px 12px; border-radius: var(--gw-rc); background: var(--gw-card); border: 1px solid var(--gw-line); }
    form.mf label { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; cursor: pointer; }
    .more-c { width: 100%; margin-top: 16px; }
    .note, .empty { margin: 0; color: var(--gw-mute); }
    .toast { position: fixed; }
    @media (max-width: 760px) {
      .head h3 { flex-basis: 100%; }
      form.new { grid-template-columns: minmax(0, 1fr) auto; }
      form.new .ava { display: none; }
      form.new textarea { min-height: 68px; }
      form.new { padding: 10px; }
      ol.list { gap: 10px; }
      ol.list > li { padding: 8px; gap: 6px; }
      .c { grid-template-columns: 32px minmax(0, 1fr); gap: 8px; padding: 10px 10px 2px; }
      .c .ava { width: 32px; height: 32px; font-size: 14px; }
      .kids { margin-left: 6px; padding-left: 8px; gap: 6px; }
      .kids .c { grid-template-columns: 28px minmax(0, 1fr); }
      .kids .ava { width: 28px; height: 28px; font-size: 13px; }
      form.rf { margin-left: 9px; padding: 10px; }
    }
  `];#r=new WeakMap;#t=new Set;#i=null;#s=1;#e=!1;#n=null;#h=null;constructor(){super(),this.item=null,this.me=null,this.mine=null,this.jump=null,this.store=new Map,this._sort=wt(),this._toast=null,this._hl=null}disconnectedCallback(){this.#n!==null&&(g.clear(this.#n),this.#n=null),super.disconnectedCallback()}get#o(){return this.item?this.store.get(this.item.id)??null:null}willUpdate(t){let e=this.item;if(!t.has("item")||!e)return;let i=t.get("item");if(i&&i.id===e.id)return;this.#i=null,this._hl=null;let s=this.store.get(e.id);if(!(s&&s.sort===this._sort)){if(this._sort==="top"){this.store.set(e.id,{...rt(e.id,"top",e.comments,s),rows:e.comments1.map(k),more:e.cmore,load:"ok"});return}this.#u(e.id,this._sort,!1)}}updated(){let t=this.jump;t&&t!==this.#h&&this.#o?.load==="ok"&&(this.#h=t,this.#y(t))}#m(t,e=null){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#x(t,e=!0){this._toast={text:t,bad:e},this.#n!==null&&g.clear(this.#n),this.#n=g.set(()=>{this.#n=null,this._toast=null},3500)}#d(t,e){t.total=Math.max(0,e),this.#m("lg-count",{news:t.news,n:t.total})}#a(t,e,i=!0){this.item?.id===t&&this.#x(e,i)}async#u(t,e,i){let s=this.store.get(t),r=s&&s.sort===e?s:{...rt(t,e,s?.total??this.item?.comments??0,s),rows:s?.rows??[]};r.busy=!0,(!s||s.sort!==e)&&(r.load="load"),this.store.set(t,r),this.requestUpdate();let o=await it(t,e,null,i);if(this.store.get(t)!==r||r.sort!==e)return;if(r.busy=!1,o==="down"||o==="slow"){r.load==="load"?r.load=o:this.#a(t,o==="slow"?"Слишком часто - подождите немного":"Комментарии не загрузились"),this.requestUpdate();return}r.rows=o.items.map(k),r.more=o.more,r.load="ok";let l=this.#l(r),u=o.total===null?null:l?Math.max(o.total,r.total):o.total;u!==null&&u!==r.total&&this.#d(r,u),this.requestUpdate()}#p(t){t===this._sort||!this.item||(this._sort=t,gt(t),this.#u(this.item.id,t,!1))}#l(t){let e=new Set(t.rows.map(r=>r.id)),i=t.rows.at(-1)?.id??0,s=t.fm.own.filter(r=>!e.has(r.id)&&(t.sort==="top"||!t.more||r.id>i));return s.length?(t.rows=t.sort==="new"?[...t.rows,...s.map(k)].sort((r,o)=>o.id-r.id):[...s.map(k),...t.rows],s.length):0}async#c(){let t=this.#o,e=this.item?.id;if(!t||!t.more||t.busy||e===void 0)return;t.busy=!0,this.requestUpdate();let i=await it(e,t.sort,t.more);if(t.busy=!1,i==="down"||i==="slow"){this.#x(i==="slow"?"Слишком часто - подождите немного":"Комментарии не загрузились"),this.requestUpdate();return}let s=new Set(t.rows.map(r=>r.id));t.rows=[...t.rows,...i.items.filter(r=>!s.has(r.id)).map(k)],t.more=i.more,this.requestUpdate()}async#$(t,e=!1){if(t.busy)return!1;t.busy=!0,this.requestUpdate();let i=!0;for(;;){let s=await ut(t.id,t.after);if(s==="down"){i=!1,this.#x("Ответы не загрузились");break}let r=new Set(t.kids.map(o=>o.id));if(t.kids=[...t.kids,...s.items.filter(o=>!r.has(o.id))].sort((o,l)=>o.id-l.id),t.after=s.items.at(-1)?.id??t.after,!s.more){t.replies=t.kids.length;break}if(!e)break}return t.busy=!1,this.requestUpdate(),i}async#y(t){let e=this.#o;if(!e)return;let i=()=>e.rows.some(o=>o.id===t.id||o.kids.some(l=>l.id===t.id)),s=t.root===void 0?void 0:e.rows.find(o=>o.id===t.root);!i()&&s&&s.kids.length<s.replies&&await this.#$(s,!0),await this.updateComplete;let r=this.renderRoot.querySelector(`.c[data-id="${t.id}"]`)??this.renderRoot.querySelector("h3");i()&&(this._hl=t.id),r?.scrollIntoView({block:"center"}),this.#m("lg-focused")}#f(t){return!!this.mine?.clikes.has(t)}async#_(t){let e=this.mine,i=`like:${t.id}`,s=this.item?.id??0;if(!e||this.#t.has(i))return;this.#t.add(i);let r=!e.clikes.has(t.id),o=t.likes;r?e.clikes.add(t.id):e.clikes.delete(t.id),t.likes=Math.max(0,o+(r?1:-1)),this.requestUpdate();let l=await b("comment/like",{id:t.id,on:r});if(this.#t.delete(i),l.ok){let u=f(l.data.likes,0);u!==null&&(t.likes=u)}else r?e.clikes.delete(t.id):e.clikes.add(t.id),t.likes=o,this.#a(s,l.error);this.requestUpdate()}async#w(t,e){t.preventDefault();let i=this.#o;if(!i)return;let s=i.news,r=`send:${e}:${s}`;if(this.#t.has(r))return;let o=i.fm,l=(e==="new"?o.draft:o.rdraft).trim(),u=e==="rf"?o.rto:null,E=u?u.to.id:null;if(!l){o.err={form:e,text:"Напишите что-нибудь"},this.requestUpdate();return}let C=o.reqs[e],B=C&&C.text===l&&C.parent===E?C.req:pt("c");o.reqs[e]={text:l,parent:E,req:B},this.#t.add(r),o.err=null,this.requestUpdate();let $=await b("comment",{news:s,text:l,req:B,...E!==null?{parent:E}:{}});this.#t.delete(r);let _=$.ok?ot($.data):null;if(!$.ok||!_){o.err={form:e,text:$.ok?"Не вышло - шлюз не ответил":$.error},this.requestUpdate();return}delete o.reqs[e],_.parent===null&&!o.own.some(dt=>dt.id===_.id)&&(o.own=[{..._},...o.own]),e==="new"?o.draft="":(o.rdraft="",o.rto=null);let K=this.store.get(s);K&&this.#R(K,_),this.requestUpdate()}#R(t,e){let i=e.parent===null?null:t.rows.find(s=>s.id===e.parent);i?i.kids.some(s=>s.id===e.id)||(i.kids=[...i.kids,e].sort((s,r)=>s.id-r.id),i.replies++,this.#d(t,t.total+1)):e.parent===null&&!t.rows.some(s=>s.id===e.id)&&(t.rows=[k(e),...t.rows],this.#d(t,t.total+1))}#v(t,e,i){let s=e.parent===null?t.rows.find(r=>r.id===e.id):t.rows.find(r=>r.id===e.parent);if(s){if(s.id!==e.id){s.kids=s.kids.filter(r=>r.id!==e.id),s.replies=Math.max(0,s.replies-1),s.deleted&&s.replies===0&&(t.rows=t.rows.filter(r=>r!==s)),this.#d(t,t.total-1);return}i==="del"&&s.replies>0?Object.assign(s,{deleted:!0,nick:"",html:"",likes:0,acc:0}):t.rows=t.rows.filter(r=>r!==s),this.#d(t,t.total-(i==="hide"?(s.deleted?0:1)+s.replies:1))}}async#k(t,e){let i=this.#o,s=`${e}:${t.id}`;if(!i||this.#t.has(s))return;this.#t.add(s);let r=e==="del"?await b("comment/delete",{id:t.id}):await b("mod",{act:"hide",id:t.id});if(this.#t.delete(s),!r.ok){this.#a(i.news,r.error);return}i.fm.own=i.fm.own.filter(o=>o.id!==t.id),this.#v(i,t,e),this.requestUpdate()}async#E(t,e){t.preventDefault();let i=this.#o,s=`mute:${e.id}`,r=this.#s,o=this.#e;if(!i||this.#t.has(s))return;this.#t.add(s);let l=await b("mod",{act:"mute",target:e.nick,days:r,hideAll:o});if(this.#t.delete(s),!l.ok){this.#a(i.news,l.error);return}this.item?.id===i.news&&(this.#i=null);let u=f(l.data.until,1);this.#a(i.news,`Запрет писать: ${e.nick} - ${u===null?"навсегда":`до ${O(u)} (МСК)`}`,!1),o&&this.#u(i.news,i.sort,!0),this.requestUpdate()}async#C(t,e){let i=this.#o;i&&(i.fm.rto?.to.id!==e.id&&(i.fm.rdraft=""),i.fm.rto={root:t.id,to:e},i.fm.err?.form==="rf"&&(i.fm.err=null),this.requestUpdate(),await this.updateComplete,this.renderRoot.querySelector("form.rf textarea")?.focus())}#g(t){let e=this.#r.get(t);return e||(e=mt(t.html),this.#r.set(t,e)),e}#S(t,e){let i=this.me,s=!!i&&X(i.can,"news.moderate"),r=!!i?.acc&&t.acc===i.acc,o=this.#b();if(t.deleted)return a`<div class="c gone" data-id=${t.id}><span class="ava" aria-hidden="true">·</span><div><p class="line">Комментарий удалён</p>
        ${t===e?this.#T(e):d}</div></div>`;let l=u=>this.#t.has(`${u}:${t.id}`);return a`<div class=${this._hl===t.id?"c hl":"c"} data-id=${t.id}>
      <span class="ava" aria-hidden="true">${(t.nick[0]??"?").toUpperCase()}</span>
      <div>
        <div class="hd"><b class="nick">${t.nick}</b><span class="tm">${ft(t.at)}</span></div>
        <p class="line">${t.to?a`<span class="to">@${t.to}</span> `:d}<span class="tx">${this.#g(t)}</span></p>
        <div class="ac">
          <button class="ln lk" type="button" aria-pressed=${this.#f(t.id)?"true":"false"} ?disabled=${!this.mine} title=${this.mine?"Нравится":"Загрузка…"}
            @click=${()=>{this.#_(t)}}>♥ ${t.likes}</button>
          ${o?a`<button class="ln re" type="button" @click=${()=>{this.#C(e,t)}}>Ответить</button>`:d}
          ${t===e?this.#T(e):d}
          ${r?a`<button class="ln del" type="button" ?disabled=${l("del")} @click=${()=>{this.#k(t,"del")}}>Удалить</button>`:d}
          ${s&&!r?a`<button class="ln bad hide" type="button" ?disabled=${l("hide")} @click=${()=>{this.#k(t,"hide")}}>Скрыть</button>
            <button class="ln bad mute" type="button" aria-expanded=${this.#i===t.id?"true":"false"}
              @click=${()=>{this.#i=this.#i===t.id?null:t.id,this.#s=1,this.#e=!1,this.requestUpdate()}}>Запрет писать…</button>`:d}
        </div>
        ${this.#i===t.id?this.#P(t):d}
      </div>
    </div>`}#P(t){let e=(i,s)=>a`<label><input type="radio" name="d" .checked=${this.#s===i}
      @change=${()=>{this.#s=i}}>${s}</label>`;return a`<form class="mf" @submit=${i=>{this.#E(i,t)}}>
      ${e(1,"1 день")}${e(7,"7 дней")}${e(null,"навсегда")}
      <label><input type="checkbox" .checked=${this.#e} @change=${i=>{this.#e=i.target.checked}}>скрыть все его комментарии</label>
      <button class="btn bad sm" type="submit" ?disabled=${this.#t.has(`mute:${t.id}`)}>Запретить</button>
      <button class="btn ghost sm" type="button" @click=${()=>{this.#i=null,this.requestUpdate()}}>Отмена</button>
    </form>`}#T(t){let e=t.replies-t.kids.length;return e<=0?d:a`<button class="ln more-r" type="button" ?disabled=${!!t.busy} @click=${()=>{this.#$(t)}}>${t.busy?"Загрузка…":`Ответы (${e}) ▾`}</button>`}#b(){return!!this.item?.commentsOn&&(this.mine?.mute??!1)===!1}#N(t){let e=this.item,i=this.mine;if(!e.commentsOn)return a`<p class="closed">Комментарии закрыты</p>`;if(i&&i.mute!==!1)return a`<p class="muted" role="note">${i.mute===null?"Вы не можете писать комментарии - навсегда":`Вы не можете писать до ${O(i.mute)} (МСК)`}</p>`;let s=(this.me?.login[0]??"?").toUpperCase();return a`<form class="new" @submit=${r=>{this.#w(r,"new")}}>
      <span class="ava" aria-hidden="true">${s}</span>
      <textarea rows="1" maxlength=${et} placeholder="Написать комментарий (до 500 знаков)" aria-label="Написать комментарий (до 500 знаков)"
        .value=${U(t.fm.draft)} @input=${r=>{t.fm.draft=r.target.value}}></textarea>
      <button class="btn" type="submit" ?disabled=${this.#t.has(`send:new:${t.news}`)}>Отправить</button>
      ${t.fm.err?.form==="new"?a`<p class="err" role="alert">${t.fm.err.text}</p>`:d}
    </form>`}#M(t){let e=t.fm.rto.to;return a`<form class="rf" @submit=${i=>{this.#w(i,"rf")}}>
      <p class="rlab">Ответ для <b>@${e.nick}</b></p>
      <textarea rows="2" maxlength=${et} aria-label=${`Ответ для @${e.nick}`}
        .value=${U(t.fm.rdraft)} @input=${i=>{t.fm.rdraft=i.target.value}}></textarea>
      ${t.fm.err?.form==="rf"?a`<p class="err" role="alert">${t.fm.err.text}</p>`:d}
      <div class="rbtn"><button class="btn ghost sm" type="button" @click=${()=>{t.fm.rto=null,t.fm.rdraft="",t.fm.err?.form==="rf"&&(t.fm.err=null),this.requestUpdate()}}>Отмена</button>
        <button class="btn sm" type="submit" ?disabled=${this.#t.has(`send:rf:${t.news}`)}>Ответить</button></div>
    </form>`}#A(t){return t.load==="load"?a`<p class="note">Загрузка…</p>`:t.load==="down"||t.load==="slow"?a`<p class="note">${t.load==="slow"?"Слишком часто - подождите немного.":"Комментарии не загрузились."}</p>
        <button class="btn ghost more-c" type="button" @click=${()=>{this.item&&this.#u(this.item.id,this._sort,!0)}}>Повторить</button>`:t.rows.length?a`<ol class="list">${t.rows.map(e=>a`<li>
        ${this.#S(e,e)}
        ${e.kids.length?a`<div class="kids">${e.kids.map(i=>this.#S(i,e))}</div>`:d}
        ${t.fm.rto?.root===e.id?this.#M(t):d}
      </li>`)}</ol>
      ${t.more?a`<button class="btn ghost more-c" type="button" ?disabled=${t.busy} @click=${()=>{this.#c()}}>${t.busy?"Загрузка…":"Ещё комментарии"}</button>`:d}`:this.item?.commentsOn?a`<p class="empty">Комментариев пока нет - будьте первым.</p>`:a``}render(){let t=this.#o;if(!this.item||!t)return d;let e=(i,s)=>a`<button class="chip" type="button" aria-pressed=${this._sort===i?"true":"false"}
      @click=${()=>{this.#p(i)}}>${s}</button>`;return a`<section aria-labelledby="ch">
      <div class="head">
        <h3 id="ch">Комментарии (${t.total})</h3>
        <div class="sort" role="group" aria-label="Порядок">${e("top","Популярные")}${e("new","Сначала новые")}</div>
        <button class="btn ghost sm refresh" type="button" ?disabled=${t.busy} @click=${()=>{this.item&&this.#u(this.item.id,this._sort,!0)}}>Обновить</button>
      </div>
      ${this.#N(t)}
      ${this.#A(t)}
      ${this._toast?a`<p class=${this._toast.bad?"toast bad":"toast"} role="status">${this._toast.text}</p>`:d}
    </section>`}};customElements.define("lg-news-comments",D);p();m();h();var bt=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit"}),xt=Object.keys(P),I=class extends c{static properties={ch:{type:String},items:{attribute:!1},tag:{attribute:!1},sel:{attribute:!1},fresh:{attribute:!1},more:{attribute:!1},busy:{attribute:!1},state:{attribute:!1},reply:{attribute:!1}};static styles=[c.styles,v`
    :host { display: block; min-width: 0; }
    h2 { margin: 0 0 14px; font-size: var(--gw-h2, 28px); text-transform: var(--gw-btn-case, none); letter-spacing: var(--gw-btn-ls, normal); }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; padding: 0; }
    .chip { min-height: 44px; padding: 0 14px; cursor: pointer; border-radius: 999px; border: 1px solid var(--gw-line); background: var(--gw-chip);
      color: var(--gw-ink); font: 600 14px/1 var(--gw-tx); white-space: nowrap; }
    .chip[aria-pressed="true"] { background: var(--gw-sel); color: var(--gw-on-sel); border-color: var(--gw-sel); }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    a.row { display: block; padding: 10px 14px; border-radius: var(--gw-rc); color: var(--gw-ink); text-decoration: none; }
    a.row:hover { background: var(--gw-soft, var(--gw-chip)); }
    a.row[aria-current="true"] { background: var(--gw-hi); color: var(--gw-on-hi); }
    a.row:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: -3px; }
    .t { display: block; font: 600 16px/1.3 var(--gw-tx); overflow-wrap: anywhere; }
    .nd { display: inline-block; width: 9px; height: 9px; margin: 0 8px 1px 0; border-radius: 50%; background: var(--gw-badge); vertical-align: middle; }
    .mt { display: block; margin-top: 4px; color: var(--gw-mute); font-size: 13px; }
    a.row[aria-current="true"] .mt { color: inherit; opacity: .8; }
    .more { width: 100%; margin-top: 12px; }
    .note { margin: 8px 14px; }
    .line { margin: 16px 0 0; border: 0; border-top: 2px dashed var(--gw-sep); }
    a.reply { display: block; margin-top: 12px; min-height: 44px; padding: 10px 14px; border-radius: var(--gw-rc); color: var(--gw-ink); text-decoration: none; }
    a.reply:hover { background: var(--gw-soft, var(--gw-chip)); }
    a.reply:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: -3px; }
    a.reply .mt { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    @media (max-width: 760px) {
      .chips { flex-wrap: nowrap; overflow-x: auto; margin-inline: -16px; padding: 0 16px 4px; overscroll-behavior-x: contain; }
      .chip { flex: none; }
      a.row { min-height: 44px; }
    }
  `];constructor(){super(),this.ch="",this.items=[],this.tag=null,this.sel=null,this.fresh=()=>!1,this.more=!1,this.busy=!1,this.state="load",this.reply=null}#r(t,e=null){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#t(t,e){t.button!==0||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(t.preventDefault(),e===null?this.#r("lg-reply"):this.#r("lg-pick",{id:e}))}#i(){let t=this.reply;return t?a`<a class="reply" href=${`/c/${this.ch}/news?n=${t.news}`} @click=${e=>{this.#t(e,null)}}>
      <span class="t"><i class="nd"></i>Вам ответили: ${t.n}</span><span class="mt">в «${t.title}»</span></a>`:d}#s(t){let e=[bt.format(t.at),...t.tags.map(i=>P[i])].join(" · ");return a`<li><a class="row" href=${`/c/${this.ch}/news?n=${t.id}`} data-id=${t.id} aria-current=${t.id===this.sel?"true":d}
      @click=${i=>{this.#t(i,t.id)}}>
      <span class="t">${this.fresh(t)?a`<i class="nd" title="Новое"></i>`:d}${t.title}</span>
      <span class="mt">${e} · <span title="Комментарии">💬 ${t.comments}</span></span></a></li>`}#e(){return this.state==="load"?a`<p class="note mute">Загрузка…</p>`:this.state==="down"||this.state==="slow"?a`<p class="note mute">${this.state==="slow"?"Слишком часто - подождите немного.":"Новости не загрузились."}</p>
        <button class="btn ghost more" type="button" @click=${()=>{this.#r("lg-retry")}}>Повторить</button>`:this.items.length?a`<ul>${this.items.map(t=>this.#s(t))}</ul>
      ${this.more?a`<button class="btn ghost more" type="button" ?disabled=${this.busy} @click=${()=>{this.#r("lg-more")}}>${this.busy?"Загрузка…":"Ещё"}</button>`:d}`:a`<p class="note mute">${this.tag?"С этой меткой новостей нет.":"Новостей пока нет."}</p>`}render(){let t=(e,i)=>a`<button class="chip" type="button" aria-pressed=${this.tag===e?"true":"false"}
      @click=${()=>{this.tag!==e&&this.#r("lg-tag",{tag:e})}}>${i}</button>`;return a`<h2 id="nh">Новости</h2>
      <div class="chips" role="group" aria-label="Метки">${t(null,"Все")}${xt.map(e=>t(e,P[e]))}</div>
      <nav aria-labelledby="nh">${this.#e()}</nav>
      <hr class="line">${this.#i()}`}};customElements.define("lg-news-list",I);var N=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},T=(n,t)=>typeof n=="number"&&Number.isSafeInteger(n)&&n>=t?n:null;function lt(n){let t=N(n),e=T(t.id,1),i=typeof t.at=="number"&&Number.isFinite(t.at)?t.at:null;return e===null||i===null||typeof t.title!="string"?null:{id:e,title:t.title,tags:J(t.tags)??[],at:i,likes:T(t.likes,0)??0,comments:T(t.comments,0)??0}}var z=n=>n.status===200?N(n.body).data:void 0;async function at(n,t,e=w){let i=new URLSearchParams;n&&i.set("tag",n),t!==null&&i.set("after",String(t));let s=await e(`/api/next/news${i.size?`?${i}`:""}`);if(s.status===429)return"slow";let r=N(z(s));return Array.isArray(r.items)?{items:r.items.map(lt).filter(o=>o!==null),more:r.more===!0}:"down"}async function yt(n,t=w){let e=await t(`/api/next/news/${n}`);if(e.status===404)return null;if(e.status===429)return"slow";let i=z(e),s=lt(i),r=N(i);return!s||typeof r.html!="string"?"down":{...s,html:r.html,commentsOn:r.commentsOn===!0,comments1:S(r.comments1),cmore:typeof r.cmore=="string"&&r.cmore?r.cmore:null}}async function vt(n,t=w){let e=await t(`/api/next/news/mine?news=${n}`),i=N(z(e));if(e.status!==200||typeof i.likes!="boolean")return null;let s=i.mute===null?null:T(i.mute,1)??!1;return{likes:i.likes,clikes:new Set(Array.isArray(i.clikes)?i.clikes.filter(r=>T(r,1)!==null):[]),mute:s,reply:Q(i.reply)}}var j="(max-width: 760px)",L=class extends c{static properties={ch:{type:String},router:{attribute:!1},n:{attribute:!1},me:{attribute:!1},svc:{attribute:!1},_reply:{state:!0},_focus:{state:!0},_toast:{state:!0},_items:{state:!0},_more:{state:!0},_tag:{state:!0},_feed:{state:!0},_busy:{state:!0},_item:{state:!0}};static styles=[c.styles,v`
    :host { display: flex; flex-direction: column; padding: 24px 16px; }   /* высота - остаток экрана под шапкой (base.css); панель - до низа */
    .win { flex: 1; width: 100%; display: grid; grid-template-columns: 300px minmax(0, 1fr); align-content: start; max-width: 1240px; margin: 0 auto; background: var(--gw-pat), var(--gw-bg);
      border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh); }
    .side { padding: 24px 18px 24px 22px; border-right: 2px dashed var(--gw-sep); min-width: 0; }
    .main { padding: 24px 28px 32px; min-width: 0; }
    .back { display: none; }
    .note { margin: 0; }
    .note + .btn { margin-top: 12px; }
    @media (max-width: 760px) {
      :host { padding: 0; }
      .win { grid-template-columns: minmax(0, 1fr); border-width: 0 0 var(--gw-bw); border-radius: 0; box-shadow: none; }
      .side { border-right: 0; padding: 16px; }
      .main { padding: 12px 16px 24px; }
      .win.art .side, .win:not(.art) .main { display: none; }
      .back { display: inline-flex; align-items: center; margin-bottom: 12px; }
    }
    .toast { position: fixed; }
  `];#r=new Y(this);#t=null;#i=!1;#s=new Map;#e=new Map;#n=new Set;#h=new Set;#o=new Set;#m=0;#x=new Map;#d=0;#a=null;#u=!1;#p=null;#l=null;#c=0;#$=tt();#y=new Set;#f=!1;#_=0;#w=null;constructor(){super(),this.ch="",this.router=null,this.n=null,this._items=[],this._more=!1,this._tag=null,this._feed="load",this._busy=!1,this._item=void 0,this.me=null,this.svc=null,this._reply=null,this._focus=null,this._toast=null}connectedCallback(){if(super.connectedCallback(),!this.#r.bg){this.#R();return}this.#t=this.#r.watch(t=>{t||this.#R()})}disconnectedCallback(){this.#t?.(),this.#t=null,this.#a?.(),this.#a=null,this.#p!==null&&(g.clear(this.#p),this.#p=null),super.disconnectedCallback()}#R(){this.#t?.(),this.#t=null,!this.#i&&(this.#i=!0,this.#v(),this.n!==null&&this.#b(this.n))}willUpdate(t){if(t.has("svc")){this.#a?.(),this.#a=null;let e=this.svc;e&&(this.#a=e.onReply(i=>{i.id<=this.#m||(this.#d++,this._reply=i)}),e.reply&&!this._reply&&e.reply.id>this.#m&&(this._reply=e.reply))}t.has("n")&&this.#i&&(this.n!==null?this.#b(this.n):(this.#f=!1,this.#k()))}updated(t){t.has("n")&&t.get("n")&&this.n===null&&matchMedia(j).matches&&window.scrollTo(0,this.#_)}async#v(){let t=++this.#c,e=this._tag;this._feed="load";let i=await at(e,null);if(t===this.#c){if(i==="down"||i==="slow"){this._feed=i;return}this._items=i.items,this._more=i.more,this._feed="ok",e===null&&(this.#w=i.items[0]?.id??null),this.n===null&&this.#l===null&&this.#k()}}#k(){this.#w!==null&&!matchMedia(j).matches&&this.#b(this.#w)}async#E(){let t=this._items.at(-1);if(!t||this._busy)return;let e=this.#c;this._busy=!0;let i=await at(this._tag,t.id);if(this._busy=!1,e!==this.#c||i==="down"||i==="slow")return;let s=new Set(this._items.map(r=>r.id));this._items=[...this._items,...i.items.filter(r=>!s.has(r.id))],this._more=i.more}#C(t){if(this.#n.has(t))return;if(this.#e.has(t)){if(!this.#h.has(t)||this.#o.has(t))return;this.#o.add(t)}this.#h.delete(t),this.#n.add(t);let e=this.#d;vt(t).then(i=>{if(this.#n.delete(t),!i){this.#h.add(t),this.#e.has(t)||this.#e.set(t,{likes:!1,clikes:new Set,mute:!1}),this.requestUpdate();return}if(this.#e.set(t,i),e===this.#d&&(this._reply=i.reply&&i.reply.id>this.#m?i.reply:null),i.mute!==!1)for(let s of this.#e.values())s.mute=i.mute;this.requestUpdate()})}#g(t,e){let i=this.#s.get(t);i&&this.#s.set(t,{...i,...e});let s=this._item;s&&typeof s=="object"&&s.id===t&&(this._item={...s,...e}),this._items.some(r=>r.id===t)&&(this._items=this._items.map(r=>r.id===t?{...r,...e}:r))}#S(t){this._toast=t,this.#p!==null&&g.clear(this.#p),this.#p=g.set(()=>{this.#p=null,this._toast=null},3500)}async#P(){let t=this._item;if(!t||typeof t!="object"||this.#u)return;let e=this.#e.get(t.id);if(!e)return;this.#u=!0;let i=!e.likes,s=t.likes;e.likes=i,this.#g(t.id,{likes:Math.max(0,s+(i?1:-1))});let r=await b("like",{news:t.id,on:i});if(this.#u=!1,r.ok){let o=r.data.likes;typeof o=="number"&&Number.isSafeInteger(o)&&o>=0&&this.#g(t.id,{likes:o});return}e.likes=!i,this.#g(t.id,{likes:s}),this.#S(r.error)}#T(){let t=this._reply;t&&(this._reply=null,this.#d++,this.#m=Math.max(this.#m,t.id),this._focus={news:t.news,id:t.id,...t.root?{root:t.root}:{}},b("replies/seen",{id:t.id}),(this.#l!==t.news||this.n!==t.news)&&this.#N(t.news))}#b(t){if(!(t===this.#l&&this._item!=="down"&&this._item!=="slow")){if(this.#l=t,this.#C(t),this.#s.has(t)){this.#y.add(t),this._item=this.#s.get(t),this._item&&q(this._item.at);return}this._item=void 0,yt(t).then(e=>{e!=="down"&&e!=="slow"&&this.#s.set(t,e),this.#l===t&&(this._item=e,e&&typeof e=="object"&&(this.#y.add(t),q(e.at)))})}}#N(t){let e=matchMedia(j).matches;e&&(this.#_=window.scrollY,this.#f=!0),this.router?this.router.go({...this.router.route,n:t}):this.n=t,e&&window.scrollTo(0,0)}#M(){if(this.#f){this.#f=!1,history.back();return}this.router?this.router.go({...this.router.route,n:null},"replace"):this.n=null}#A(t){this._tag=t,this._items=[],this._more=!1,this.#v()}#F(){let t=this._item;if(this.#l===null)return this._feed==="load"?a`<p class="note mute">Загрузка…</p>`:d;if(t===void 0)return a`<p class="note mute">Загрузка…</p>`;if(t===null)return a`<p class="note mute">Такой новости нет - её сняли или удалили.</p>`;if(t==="down"||t==="slow")return a`<p class="note mute">${t==="slow"?"Слишком часто - подождите немного.":"Новость не загрузилась."}</p>
        <button class="btn ghost" type="button" @click=${()=>{this.#l!==null&&this.#b(this.#l)}}>Повторить</button>`;let e=this.#e.get(t.id)??null,i=this._focus;return a`<lg-news-article .item=${t} .liked=${e?e.likes:null} @lg-like=${()=>{this.#P()}}></lg-news-article>
      <lg-news-comments .store=${this.#x} .item=${t} .me=${this.me} .mine=${e} .jump=${i&&i.news===t.id?i:null}
        @lg-count=${s=>{this.#g(s.detail.news,{comments:s.detail.n})}} @lg-focused=${()=>{this._focus=null}}></lg-news-comments>`}render(){let t=this.n!==null,e=i=>i.at>this.#$&&!this.#y.has(i.id);return a`<section class=${t?"win art":"win"} aria-label="Новости">
      <div class="side">
        <lg-news-list ch=${this.ch} .items=${this._items} .tag=${this._tag} .sel=${this.#l} .fresh=${e} .more=${this._more} .busy=${this._busy}
          .state=${this._feed} .reply=${this._reply} @lg-reply=${()=>{this.#T()}} @lg-pick=${i=>{this.#N(i.detail.id)}} @lg-more=${()=>{this.#E()}}
          @lg-tag=${i=>{this.#A(i.detail.tag)}} @lg-retry=${()=>{this.#v()}}></lg-news-list>
      </div>
      <div class="main">
        ${t?a`<button class="btn ghost back" type="button" @click=${()=>{this.#M()}}>← Новости</button>`:d}
        ${this.#F()}
      </div>
      ${this._toast?a`<p class="toast bad" role="status">${this._toast}</p>`:d}
    </section>`}};customElements.define("lg-tab-news",L);export{L as LGTabNews,at as loadNewsFeed,yt as loadNewsItem,vt as loadNewsMine};
