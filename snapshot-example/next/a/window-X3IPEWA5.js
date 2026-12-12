import{a as j,b as vt}from"/next/a/chunk-YPAAAIEN.js";import{c as T}from"/next/a/chunk-Y7T7DBZV.js";import{c as R}from"/next/a/chunk-TKWR3SHF.js";import{a as xt}from"/next/a/chunk-HBE4C4ZM.js";import{b as X,d as Y}from"/next/a/chunk-3DJX2U54.js";import{a as wt}from"/next/a/chunk-YP3WPYVZ.js";import{Qb as H,Rb as rt,Tb as st,Ub as at,Vb as lt,Xb as ct,Yb as dt,Zb as F,_b as ut,ac as mt,bc as ht,cc as pt,dc as gt,ec as ft,fc as bt}from"/next/a/chunk-F3MCT6IU.js";import{b as it,c as l,f as u,i as B}from"/next/a/chunk-KU4QNH4I.js";import{c as w,e as x,g as v}from"/next/a/chunk-EM2DSG5S.js";w();x();v();w();x();v();w();x();v();w();x();v();var zt="(?:вы|за|у|до|при|по|на|от|ото|раз|рас|разъ|об|объ|отъ|съ|подъ|под|про|недо|пере|из|изъ|долбо|долба|мозго|мудо|ни|въ)",Wt=[/^(?!.*(?:страх|псих)).*ху[йяеиюе]/u,/пизд/u,new RegExp(`^${zt}?еб(?:а|у|л|н|и|ы|о|е|ш|ц|с|т|к|ч|ь|$)`,"u"),/^бля(?:д|т|$)/u,/^сук(?:а|и|у|ой|е|ам|ами|ах|ин|ина|ины|ину|ином|ен)$/u,/^муд(?:ак|ач|ил|ень|озвон|об)/u,/^п[ие]д(?:о|а|е)?р(?!о$)/u,/^п[ие]дик/u,/^г[ао]нд[ао]н/u,/^шлюх/u,/^залуп/u,/^дроч/u,/^ублюд/u,/^чмо(?:ш|$)/u,/^сучар/u,/^манд(?:а|у|ой|е|ы|ень|ав)$/u,/^(?:на|по|от)?хер(?:ня|ов|н|$)/u,/^fuck/u,/^shit/u,/^bitch/u,/^cunt/u,/^nig(?:er|a|az)/u,/^fagot/u,/^motherf/u];var we=new RegExp("(\\p{M}{2})\\p{M}+","gu");var V=r=>[...r].length,$t="(?<![\\p{L}\\p{N}-])",kt="(?![\\p{L}\\p{N}])",Ut="ru|com|net|org|рф|su|io|gg|me|tv|xyz|top|site|online|ly|be|link|app|dev|info|biz|cc|to|pro|club|shop|store|fun|live|space|ua|by|kz|de|uk|us|eu",xe=new RegExp(["https?:\\/\\/","www\\s*\\.",`${$t}[\\p{L}\\p{N}-]{2,}\\s*(?:\\.|\\[\\.\\]|\\(\\.\\)|\\s+(?:точка|dot)\\s+)\\s*(?:${Ut})${kt}`,`${$t}t\\s*\\.\\s*me${kt}`,"discord\\s*\\.\\s*gg"].join("|"),"iu");var qt=/^[\w:.-]{1,120}$/;function yt(r){if(!r||typeof r!="object")return null;let t=r;return t.k!=="arena"||typeof t.id!="string"||!qt.test(t.id)||t.s!=="atk"&&t.s!=="def"?null:{k:"arena",id:t.id,s:t.s,win:t.win===!0,me:typeof t.me=="string"?t.me.slice(0,60):"?",foe:typeof t.foe=="string"?t.foe.slice(0,60):"?"}}var Mt=/^[a-z]{1,20}$/;function k(r){if(r==="w"||r==="t")return{kind:r,n:null};if(typeof r!="string")return null;let t=/^([cpg]):([1-9]\d{0,17})$/.exec(r);if(t&&Number.isSafeInteger(Number(t[2])))return{kind:t[1],n:Number(t[2])};let e=/^d:([1-9]\d{0,9}):([1-9]\d{0,9})$/.exec(r);if(!e)return null;let n=Number(e[1]),i=Number(e[2]);return n<i?{kind:"d",n:null,a:n,b:i}:null}function N(r,t){if(r===t)throw new RangeError("личный чат с самим собой");return`d:${Math.min(r,t)}:${Math.max(r,t)}`}var Z=200;var Gt=200,Te=7*86400,Rt=2e3,Ee=3*86400,Ae=30*86400,Kt=50;var Bt=32,Ft=50,Xt=10,_t=30,Yt=20;function jt(r){let t=k(r)?.kind;return t==="w"?"в Мир":t==="t"?"в Торговлю":t==="d"?"в личку":t==="p"?"в этот чат":t==="g"?"в чат гильдии":"в Канал"}var Se={long:`Слишком длинно - до ${Z} символов`,empty:"Пустое сообщение",link:"Ссылки в чате нельзя",slash:"Сообщение не может начинаться с «/»",repeat:"Такое уже было - подожди",closed:"Этот чат тебе недоступен",banned:"Тебе запрещено писать в чат",blocked:"Этот игрок не принимает твои личные сообщения",blockMax:`В блоке уже ${Gt} игроков`,dmMany:`Сегодня уже ${Kt} новых разговоров - новые завтра`,roomMany:`У тебя уже ${Xt} своих чатов`,roomFull:`В чате уже ${Ft} человек`,roomIn:`Игрок уже в ${_t} чатах`,roomMine:`Ты уже в ${_t} чатах`,roomBlocked:"Этот игрок не принимает приглашения",roomOwner:"Это может только создатель чата",roomAddMany:`Звать можно до ${Yt} человек в минуту`,roomName:"Нужно название",roomNameLong:`Название - до ${Bt} символов`,muted:(r,t)=>`Ты не можешь писать${r===null?"":` до ${new Date(r).toLocaleTimeString("ru-RU",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit"})} МСК`}${t?` - причина: ${t}`:""}`,gap:(r,t,e)=>`Писать ${jt(r)} можно раз в ${Math.round(t/1e3)} с - ещё ${Math.max(1,Math.ceil(e/1e3))} с`};w();x();v();var Vt=200,M=r=>r&&typeof r=="object"&&!Array.isArray(r)?r:null,f=r=>typeof r=="number"&&Number.isFinite(r);function Zt(r){let t=M(r);if(!t||!f(t.id)||!f(t.a)||!f(t.l)||!f(t.at)||typeof t.n!="string"||typeof t.t!="string")return null;let e={id:t.id,a:t.a,n:t.n,l:t.l,t:t.t,at:t.at};typeof t.c=="string"&&Mt.test(t.c)&&(e.c=t.c),t.s===1&&(e.s=1);let n=yt(t.x);return n&&(e.x=n),e}var J=r=>Array.isArray(r)?r.map(Zt).filter(t=>t!==null):[],y=r=>k(r)?r:null;function P(r,t){let e=new Map;for(let n of r)e.set(n.id,n);for(let n of t)e.set(n.id,n);return[...e.values()].sort((n,i)=>n.id-i.id).slice(-Vt)}var O=class{me=null;rooms=[];mods={w:!1,t:!1,c:!1,d:!1,p:!1,g:!1};open=null;ch=null;rp=0;hidden=!1;msgs=new Map;more=new Map;dots=new Set;unread=new Map;blocks=new Set;moreDms=!1;lastDm=null;error=null;waitUntil=0;#o=new Map;#t;constructor(t=Date.now){this.#t=t}addOwn(t,e,n){if(k(t)?.kind!=="p")return;let i=this.rooms.find(a=>a.id===t);i?(i.name=e,i.own=n,this.rooms=[...this.rooms]):this.rooms.push({id:t,kind:"p",name:e,own:n})}totalUnread(){let t=0;for(let e of this.unread.values())t+=e;return t}addDm(t,e){!this.rooms.some(n=>n.id===t)&&k(t)?.kind==="d"&&this.rooms.push({id:t,kind:"d",name:e})}dropDm(t){this.rooms=this.rooms.filter(e=>e.id!==t),this.unread.delete(t),this.msgs.delete(t)}addDms(t,e,n){for(let i of t)this.addDm(i.id,i.name);this.moreDms=e,this.lastDm=n}#e(t){return this.blocks.size?t.filter(e=>e.s===1||!this.blocks.has(e.a)):t}#m(t){return(Array.isArray(t)?t:[]).flatMap(e=>{let n=M(e),i=y(n?.id),a=k(i);return!n||!i||!a||typeof n.name!="string"?[]:[a.kind==="p"?{id:i,kind:a.kind,name:n.name,own:n.own===!0}:{id:i,kind:a.kind,name:n.name}]})}last(t){return this.msgs.get(t)?.at(-1)?.id??0}first(t){return this.msgs.get(t)?.[0]?.id??null}gapAfter(t){let e=this.#o.get(t)??null;return this.#o.delete(t),e}apply(t){let e=M(t);if(e)switch(e.k){case"ci":{let n=M(e.me);this.me=n&&f(n.acc)&&typeof n.nick=="string"&&f(n.lvl)?{acc:n.acc,nick:n.nick,lvl:n.lvl}:null,this.rooms=this.#m(e.rooms),this.unread.clear();for(let[c,s]of Object.entries(M(e.u)??{}))y(c)&&f(s)&&s>0&&this.rooms.some(m=>m.id===c)&&this.unread.set(c,s);this.blocks=new Set(Array.isArray(e.blocks)?e.blocks.filter(f):[]),this.rp=f(e.rp)?e.rp:0;let i=M(e.ch);this.ch=i&&f(i.id)?{id:i.id,own:i.own===!0}:null,this.moreDms=e.more===!0,this.lastDm=typeof e.last=="string"?e.last:null;let a=M(e.mods);this.mods={w:a?.w===!0,t:a?.t===!0,c:a?.c===!0,d:!1,p:a?.p===!0,g:a?.g===!0};return}case"cf":{let n=y(e.room);if(!n)return;let i=this.#e(J(e.msgs));this.msgs.set(n,f(e.after)?P(this.msgs.get(n)??[],i):P([],i)),this.unread.delete(n),f(e.after)||this.more.set(n,e.more===!0),this.#o.delete(n),this.open=n,this.dots.delete(n);return}case"cp":{let n=y(e.room);if(!n)return;this.msgs.set(n,P(this.#e(J(e.msgs)),this.msgs.get(n)??[])),this.more.set(n,e.more===!0);return}case"cm":{let n=y(e.room),i=J(e.d),a=this.#e(i);if(!n||!i.length)return;let c=this.msgs.get(n)??[],s=c.at(-1)?.id??0,m=i.filter(h=>h.id>s).sort((h,_)=>h.id-_.id);e.cut!==1&&n===this.open&&s&&m[0]&&m[0].id>s+1&&!this.#o.has(n)&&this.#o.set(n,s),this.msgs.set(n,P(c,a));return}case"cn":{Array.isArray(e.dot)&&(this.dots=new Set(e.dot.map(y).filter(n=>n!==null&&(this.hidden||n!==this.open))));for(let[n,i]of Object.entries(M(e.u)??{}))y(n)&&f(i)&&(i>0?this.unread.set(n,i):this.unread.delete(n));return}case"cr":{let n=M(e.add),i=y(n?.id);i&&typeof n?.name=="string"&&(k(i)?.kind==="p"?this.addOwn(i,n.name,n.own===!0):this.addDm(i,n.name));let a=y(e.del);a&&this.dropDm(a);return}case"cb":{this.blocks=new Set(Array.isArray(e.blocks)?e.blocks.filter(f):[]);for(let[n,i]of this.msgs)this.msgs.set(n,this.#e(i));return}case"cx":{let n=y(e.room),i=new Set(Array.isArray(e.del)?e.del.filter(f):[]);if(!n||!i.size)return;this.msgs.set(n,(this.msgs.get(n)??[]).filter(a=>!i.has(a.id)));return}case"err":e.chat===1&&typeof e.error=="string"&&(this.error=e.error);return;case"cok":this.error=null;return;case"cno":this.error=typeof e.error=="string"?e.error:"Не отправилось",this.waitUntil=f(e.waitMs)&&e.waitMs>0?this.#t()+e.waitMs:0;return;default:}}},z=320,W=240,U=340,Jt=380,Qt=320,te=16,ee=64;function D(r,t,e){let n=M(r)??{},i=(_,C)=>f(_)?Math.round(_):C,a=Math.max(Math.min(z,t),Math.min(t,i(n.w,Jt))),c=Math.max(Math.min(W,e),Math.min(e,i(n.h,Qt))),s=Math.max(0,Math.min(t-a,i(n.x,te))),m=Math.max(0,Math.min(e-c,i(n.y,e-c-ee))),h=n.rail!=="mini"&&a>=U?"full":"mini";return{x:s,y:m,w:a,h:c,open:n.open===!0,rail:h,room:y(n.room)}}function Ct(r,t,e){let n=M(r);return!n||!f(n.x)||!f(n.y)||!f(n.w)||!f(n.h)?D(r,t,e):D(r,Math.max(t,n.x+n.w,z),Math.max(e,n.y+n.h,W))}w();x();v();var ne=["ci","cf","cp","cm","cn","cx","cr","cb","cok","cno","err"],oe=1e4,Tt=0;function Et(r,t,e,n,i=Date.now,a=(c,s)=>R.set(c,s)){let c=[],s=!1,m=d=>{let p=t.last(d);r.send(p?{t:"copen",room:d,after:p}:{t:"copen",room:d})},h=()=>{s=!1,r.send(e?{t:"chat",ch:e}:{t:"chat"})};c.push(r.onOpen(h)),c.push(r.on("fr",d=>{X(d.n),Y(d.g)}));let _=new Map;for(let d of ne)c.push(r.on(d,p=>{let $=(d==="cok"||d==="cno")&&typeof p.req=="string"?_.get(p.req):void 0;if($){_.delete(p.req),$(d==="cok"?null:typeof p.error=="string"?p.error:"Не отправилось");return}t.apply(p),d==="ci"&&(X(p.fr),Y(p.frg),s=!0,t.open&&!t.hidden&&t.rooms.some(Ot=>Ot.id===t.open)?m(t.open):t.hidden&&r.send({t:"cclose"}));let b=t.open,ot=b&&!t.hidden?t.gapAfter(b):null;b&&ot!==null&&r.send({t:"copen",room:b,after:ot}),n(d)}));h();let C=new Map,g=new Map,G=new Set,nt=!1,K={open(d){t.open=d,t.hidden=!1,t.dots.delete(d),s&&m(d),n("open")},hide(){t.hidden=!0,s&&r.send({t:"cclose"}),n("hide")},more(){let d=t.open,p=d?t.first(d):null;d&&p!==null&&r.send({t:"cmore",room:d,before:p})},say(d){let p=`c${Date.now().toString(36)}${(++Tt).toString(36)}`;return t.open&&s&&r.send({t:"csay",room:t.open,text:d,req:p})?p:null},stop(){nt=!0;for(let d of c.splice(0))d()},read(d){if(!(d.startsWith("d:")||d.startsWith("p:")||d.startsWith("g:"))||!s)return;let p=i(),$=t.last(d);if($<=(g.get(d)??0))return;let b=Rt-(p-(C.get(d)??-1/0));if(b>0){G.has(d)||(G.add(d),a(()=>{G.delete(d),!nt&&t.open===d&&!t.hidden&&K.read(d)},b));return}C.set(d,p),g.set(d,$),t.unread.delete(d),r.send({t:"cread",room:d})},share(d,p){return new Promise($=>{let b=`s${Date.now().toString(36)}${(++Tt).toString(36)}`;if(!s||!r.send({t:"csay",room:d,att:p,req:b})){$("Шлюз не ответил - попробуй ещё раз");return}_.set(b,$),a(()=>{_.delete(b)&&$("Шлюз не ответил - попробуй ещё раз")},oe)})},openDm(d,p){let $=t.me?.acc;if($===void 0||$===d)return;let b=N($,d);t.addDm(b,p),K.open(b)}};return K}w();x();v();function St(r,t=null){let e=k(r)?.kind,n=e==="w"?"Мир":e==="t"?"Торговля":e==="c"?"Канал":e==="g"?"Гильдия":e==="p"?"Свой чат":e==="d"?"Личные":r;return t&&(e==="c"||e==="g"||e==="p")?`${n} «${t}»`:n}var ie={legionary:"⚔️",archer:"🏹",mage:"🔮",priest:"✨",rogue:"🗡️",necromancer:"💀",paladin:"☀️",recruit:"🌱"},Dt=r=>ie[r]??"◆",Q=r=>xt[r]??r,It=r=>([...r.name][0]??"#").toUpperCase(),At=r=>String(r).padStart(2,"0");function I(r){let t=new Date(r);return`${At(t.getHours())}:${At(t.getMinutes())}`}var Lt=r=>r>0?`ещё ${Math.ceil(r/1e3)} с`:"",Ht=r=>`${V(r)}/${Z}`,tt=[{min:5,label:"5 минут"},{min:60,label:"1 час"},{min:1440,label:"1 день"},{min:10080,label:"7 дней"}],o={title:"Чат",open:"Открыть чат",hide:"Свернуть чат",rail:"Свернуть список чатов",railOpen:"Развернуть список чатов",common:"Общие",quiet:"Здесь пока тихо",earlier:"Ещё раньше",fresh:r=>`Новые ↓ ${r}`,send:"Отправить",place:r=>`Написать: ${r}…`,del:"Удалить сообщение",mute:"Запретить писать",gmute:"Запретить писать в гильдии",ban:"Бан чата",reason:"Причина",cancel:"Отмена",offline:"Нет связи - переподключаемся…",dms:"Личные",dm:"Написать лично",friend:"Позвать в друзья",block:"Блок",unblock:"Разблокировать",moreDms:"Ещё",hideDm:"Скрыть разговор",own:"Свои",newRoom:"Новый чат",roomName:"Название чата",make:"Создать",roomMenu:"Действия с чатом",invite:"Позвать",inviteNick:"Ник игрока",inviteTo:"Позвать в свой чат",rename:"Переименовать",leave:"Выйти из чата",kick:"Исключить",profile:"Профиль",soon:"Скоро",plus:"Новый чат или личка",members:r=>`Участники: ${r}`,owner:"создатель",cmute:"Запретить писать в Канале",cmods:r=>`Модераторы канала: ${r}`,cmodsNone:"Модераторов пока нет - значок модератора в чате Twitch или «Сделать модератором» в меню ника",cmodMake:"Сделать модератором",cmodDrop:"Снять модератора",srcTwitch:"значок Twitch",srcHand:"назначен",chanMenu:"Модераторы канала",report:"Пожаловаться",reportWhy:"Что не так (необязательно)",reportSend:"Отправить жалобу",reportSent:"Жалоба отправлена - модераторы посмотрят",modWin:"Модерация",modOpen:"В очереди",modDone:"Разобранные",modNone:"Жалоб нет",modSnap:"Снимок",modHide:"Скрыть",modResolve:"Разобрано",modBack:"В очередь",modRefresh:"Обновить",modClose:"Закрыть",arena:"Отчёт о бое",arenaOpen:"Открыть",arenaNoCh:"Отчёт открывается на странице канала",shareNoCh:"На этой странице нет чата канала",shareNoGuild:"Ты не в гильдии",shareSelf:"Себе отправить нельзя",down:"Шлюз не ответил - попробуй ещё раз",modMore:"Ещё",modMuted:"Запрет поставлен",modDeleted:"Сообщение удалено",dmNick:"Ник - написать лично"},q=r=>r>99?"99+":String(r),re=["#ffc94d","#ff8a80","#ffab6e","#f4ff81","#b9f6ca","#69f0ae","#84ffff","#80d8ff","#9fa8ff","#b388ff","#ea80fc","#ff80ab","#ffd180","#a7ffeb","#ccff90","#ffcdd2"];function L(r){let t=2166136261;for(let e=0;e<r.length;e++)t^=r.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0)%re.length}function se(r,t){if(!t)return!1;let e=r.toLowerCase(),n=`@${t.toLowerCase()}`;for(let i=e.indexOf(n);i>=0;i=e.indexOf(n,i+1)){let a=e[i+n.length];if((i===0||/\s/.test(e[i-1]))&&(a===void 0||!/[\p{L}\p{N}_]/u.test(a)))return!0}return!1}var Nt=(r,t)=>r.n!==t&&se(r.t,t);var Pt="lg-chat",ae=300,le=5e3,ce=16;function de(){try{return JSON.parse(localStorage.getItem(Pt)??"null")}catch(r){return null}}function ue(r){try{localStorage.setItem(Pt,JSON.stringify(r))}catch(t){}}function me(r){let t=new Date(r),e=new Date;return t.toDateString()===e.toDateString()?I(r):`${String(t.getDate()).padStart(2,"0")}.${String(t.getMonth()+1).padStart(2,"0")} ${I(r)}`}var et=class extends B{static properties={ch:{type:String},_lay:{state:!0},_fly:{state:!0},_draft:{state:!0},_fresh:{state:!0},_menu:{state:!0},_note:{state:!0},_side:{state:!0},_plus:{state:!0},_rmenu:{state:!0},_mw:{state:!0},_cmods:{state:!0},_cmenu:{state:!0}};#o=new wt(this);#t=new O;#e=null;#m=null;#v=null;#s=null;#l=null;#i=!0;#h=0;#p="";#y=0;#c=null;#d=null;constructor(){super(),this.ch="",this.#n=Ct(de(),globalThis.innerWidth,globalThis.innerHeight),this._lay=D(this.#n,globalThis.innerWidth,globalThis.innerHeight),this._fly=!1,this._draft="",this._fresh=0,this._menu=null,this._note=null,this._side=!1,this._plus=null,this._rmenu=null,this._cmods=null,this._cmenu=!1,this._mw=null}connectedCallback(){super.connectedCallback();let t=T({paused:this.#o.bg});this.#v=this.#o.watch(e=>{e?t.pause():t.resume()}),globalThis.addEventListener("resize",this.#I),globalThis.addEventListener(j,this.#H),globalThis.addEventListener("lg-chat-dm",this.#R),globalThis.addEventListener("lg-chat-own",this.#T),this.#o.bg&&t.pause()}disconnectedCallback(){super.disconnectedCallback(),this.#v?.(),this.#v=null,globalThis.removeEventListener("resize",this.#I),globalThis.removeEventListener(j,this.#H),globalThis.removeEventListener("lg-chat-dm",this.#R),globalThis.removeEventListener("lg-chat-own",this.#T),this.#c!==null&&(R.clear(this.#c),this.#c=null),this.#e?.stop(),this.#e=null,this.#m=null,this.#l!==null&&(R.clear(this.#l),this.#l=null)}willUpdate(t){super.willUpdate(t);let e=this.ch||null;(!this.#e||e!==this.#m)&&(this.#e?.stop(),this.#m=e,this.#e=Et(T(),this.#t,e,n=>{this.#U(n)}),this._lay.room?(this.#t.open=this._lay.room,this.#t.hidden=!this._lay.open):this.#t.hidden=!this._lay.open)}#U(t){let e=this.#t;if(t==="ci"&&this.#b){let i=this.#b;this.#b=null,this.#C(i.acc,i.nick)}if(t==="cr"&&this._rmenu&&this.#z(this._rmenu.room),t==="cok"&&(this.#p=""),e.rooms[0]&&(!e.open||!e.rooms.some(i=>i.id===e.open))){if(this._lay.open){this.#g(e.rooms[0].id);return}e.open=e.rooms[0].id,this.#r({...this.#n,room:e.open})}e.error&&!this._draft&&this.#p&&(this._draft=this.#p,this.#p="");let n=e.open?e.msgs.get(e.open)?.length??0:0;!this.#i&&n>this.#h&&(this._fresh+=n-this.#h),this.#h=n,this.#M(),this.requestUpdate()}#M(){this.#l!==null||this.#o.bg||this.#t.waitUntil<=Date.now()||(this.#l=R.set(()=>{this.#l=null,this.requestUpdate(),this.#M()},1e3))}updated(t){super.updated(t),this.#d||this.#D(this._lay);let e=this.#t.open;(e?.startsWith("d:")||e?.startsWith("p:")||e?.startsWith("g:"))&&this._lay.open&&this.#i&&!this.#o.bg&&this.#e?.read(e);let n=this.renderRoot.querySelector(".feed");n&&this.#i&&(n.scrollTop=n.scrollHeight)}#n;#r(t){this.#n=t,ue(t),this._lay=D(t,globalThis.innerWidth,globalThis.innerHeight)}#R=t=>{let e=t.detail;if(!(!e||typeof e.acc!="number"||!Number.isSafeInteger(e.acc)||e.acc<=0||typeof e.nick!="string"||!e.nick)){if(typeof e.ok=="function"&&e.ok(),!this.#t.me){this.#b={acc:e.acc,nick:e.nick};return}this.#C(e.acc,e.nick)}};#b=null;#C(t,e){this._lay.open||(this.#i=!0,this._fresh=0,T().resume()),this._fly=!1,this._side=!1,this.#h=0,this.#e?.openDm(t,e),this.#r({...this.#n,open:!0,room:this.#t.open})}#T=t=>{let e=t.detail?.reply;typeof e=="function"&&this.#t.me&&e(this.#t.rooms.filter(n=>n.kind==="p"&&n.own).map(n=>({id:n.id,name:n.name})))};#E(t){if(this.#r({...this.#n,open:t}),!t){this._mw=null,this.#e?.hide();return}this.#i=!0,this._fresh=0,T().resume();let e=this.#t.open??this.#t.rooms[0]?.id;e&&this.#e?.open(e)}#g(t){this._fly=!1,this._side=!1,this._fresh=0,this.#i=!0,this.#h=0,this.#e?.open(t),this.#r({...this.#n,room:t})}#A(t,e){t.button!==0||globalThis.innerWidth<=480||(t.currentTarget.setPointerCapture(t.pointerId),this.#d={mode:e,px:t.clientX,py:t.clientY,l:this._lay},t.preventDefault())}#q(t){let e=this.#d;if(!e)return;let n=t.clientX-e.px,i=t.clientY-e.py,a=globalThis.innerWidth,c=globalThis.innerHeight,s=e.mode==="move"?{...e.l,x:Math.max(0,Math.min(a-e.l.w,e.l.x+n)),y:Math.max(0,Math.min(c-e.l.h,e.l.y+i))}:(()=>{let m=Math.max(z,Math.min(a-e.l.x,e.l.w+n)),h=Math.max(W,Math.min(c-e.l.y,e.l.h+i));return{...e.l,w:m,h,rail:m<U?"mini":e.l.rail}})();e.cur=s,s.rail!==this._lay.rail&&(this._lay={...this._lay,rail:s.rail}),this.#D(s)}#S(){let t=this.#d;t&&(this.#d=null,t.cur&&this.#r({...t.cur,room:this.#n.room,open:this.#n.open}))}#D(t){let e=this.renderRoot.querySelector(".win");e&&(e.style.setProperty("transform",`translate(${t.x}px, ${t.y}px)`),e.style.setProperty("width",`${t.w}px`),e.style.setProperty("height",`${t.h}px`))}#I=()=>{this.#d||this.#c===null&&(this.#c=R.set(()=>{this.#c=null;let t=D(this.#n,globalThis.innerWidth,globalThis.innerHeight),e=this._lay;(t.x!==e.x||t.y!==e.y||t.w!==e.w||t.h!==e.h||t.rail!==e.rail)&&(this._lay=t)},ce))};#L(){this.#s!==null&&(R.clear(this.#s),this.#s=null),this._fly=!0}#G(){this.#s!==null&&R.clear(this.#s),this.#s=R.set(()=>{this.#s=null,this._fly=!1},ae)}#K(t){let e=t.currentTarget;this.#i=e.scrollHeight-e.scrollTop-e.clientHeight<24,this.#i&&this._fresh&&(this._fresh=0)}#B(){this.#i=!0,this._fresh=0,this.requestUpdate()}#F(t){t.preventDefault();let e=this._draft.trim();if(!(!e||!this.#e||this.#t.waitUntil>Date.now())){if(this.#t.error=null,!this.#e.say(e)){this._note=o.offline,Date.now()-this.#y>le&&(this.#y=Date.now(),T().resume());return}this.#p=e,this._draft="",this.#i=!0}}async#w(t){this._menu=null;let e=await ht(t);this._note=e==="down"?o.down:e.ok?null:e.error,e!=="down"&&e.ok&&(t.act==="grant"||t.act==="revoke")&&this.#$()}async#$(){let t=this.#t.ch;if(!t)return;let e=await pt(t.id);if(e==="down"||!e.ok){this._note=e==="down"?o.down:e.error;return}this._cmods=e.data}#X(){let t=this.#t,e=this._cmods;return!this._cmenu||!t.ch?u:l`<div class="menu" role="menu" @click=${n=>{n.stopPropagation()}}>
      ${e?l`<div class="mh">${o.cmods(e.length)}</div>
        ${e.length?l`<ul class="who">${e.map(n=>l`<li><span class=${`nc-${L(n.nick)}`}>${n.nick}</span><small>${n.source==="twitch"?o.srcTwitch:o.srcHand}</small>
          ${t.ch?.own?l`<button class="x" aria-label=${`${o.cmodDrop}: ${n.nick}`} title=${o.cmodDrop} @click=${()=>{t.ch&&this.#w({act:"revoke",channel:t.ch.id,acc:n.acc})}}>×</button>`:u}</li>`)}</ul>`:l`<p class="hint">${o.cmodsNone}</p>`}`:u}
      <button role="menuitem" @click=${()=>{this._cmenu=!1}}>${o.cancel}</button>
    </div>`}#H=t=>{let e=t.detail;!e||e.taken||(e.taken=!0,this.#Y(e).then(e.done))};async#Y(t){let e=this.#t,n=this.#e;if(!n)return o.down;let i;if(t.to==="world")i="w";else if(t.to==="channel"){if(!e.ch)return o.shareNoCh;i=`c:${e.ch.id}`}else if(t.to==="guild"){let a=e.rooms.find(c=>c.kind==="g");if(!a)return o.shareNoGuild;i=a.id}else if("room"in t.to){let a=k(t.to.room);if(!a||a.kind!=="d")return o.down;i=t.to.room}else{let a=e.me?.acc,c=await F(t.to.nick);if(c==="down")return o.down;if(!c.ok)return c.error;if(a===void 0)return o.down;if(c.data.acc===a)return o.shareSelf;i=N(a,c.data.acc);let s=await n.share(i,t.att);return s===null&&e.addDm(i,c.data.login),s}return n.share(i,t.att)}#j(t){if(!this.ch){this._note=o.arenaNoCh;return}this.dispatchEvent(new CustomEvent(vt,{detail:{id:t.id,s:t.s},bubbles:!0,composed:!0}))}#V(){if(this._mw){this._mw=null;return}this._menu=null,this._rmenu=null,this._cmenu=!1,this._plus=null,this._mw={state:"open",rows:null,next:null,open:new Set,err:null,note:new Map,mute:null,seq:0,loading:!1,busy:new Set},this.#f(!1),this.updateComplete.then(()=>{this.renderRoot.querySelector(".modwin")?.focus()})}async#f(t,e){let n=this._mw;if(!n||t&&(n.loading||n.next===null))return;let i=n.seq+1,a=t?{...n,seq:i,loading:!0}:{...n,state:e??n.state,seq:i,loading:!0,rows:null,next:null,err:null,...e&&e!==n.state?{open:new Set,mute:null}:{}};this._mw=a;let c=await ft(a.state,t?a.next:null),s=this._mw;if(!s||s.seq!==i)return;if(c==="down"||!c.ok){this._mw={...s,loading:!1,err:c==="down"?o.down:c.error};return}let m=new Set((s.rows??[]).map(h=>h.id));this._mw={...s,loading:!1,err:null,rows:t?[...s.rows??[],...c.data.rows.filter(h=>!m.has(h.id))]:c.data.rows,next:c.data.next},a.state==="open"&&!t&&(this.#t.rp=c.data.next===null?c.data.rows.length:Math.max(this.#t.rp,c.data.rows.length),this.requestUpdate())}#k(t,e){let n=this._mw;if(!n)return;let i=new Map(n.note);i.set(t,e),this._mw={...n,note:i}}async#N(t,e){if(!this.#u(t.id,!0))return;let n=await bt(t.id,e);if(this.#u(t.id,!1),n==="down"||!n.ok){this.#k(t.id,n==="down"?o.down:n.error);return}let i=this._mw;i&&(this._mw={...i,rows:(i.rows??[]).filter(a=>a.id!==t.id)}),i?.loading&&this.#f(!1),n.data.changed&&(!e&&this.#t.rp>0&&this.#t.rp--,e&&this.#t.rp++,this.requestUpdate())}#u(t,e){let n=this._mw;if(!n)return!e;if(e&&n.busy.has(t))return!1;let i=new Set(n.busy);return e?i.add(t):i.delete(t),this._mw={...n,busy:i},!0}async#Z(t){if(!this.#u(t.id,!0))return;let e=await H({act:"del",room:t.room,id:t.msgId});this.#u(t.id,!1),this.#k(t.id,e==="down"?o.down:e.ok?o.modDeleted:e.error)}async#J(t,e,n){if(!this.#u(t.id,!0))return;let i=await H({act:"mute",target:t.whom,minutes:e,reason:n});this.#u(t.id,!1);let a=this._mw;a&&i!=="down"&&i.ok&&(this._mw={...a,mute:null}),this.#k(t.id,i==="down"?o.down:i.ok?o.modMuted:i.error)}#Q(t,e){let n=e.open.has(t.id),i=e.note.get(t.id),a=e.mute?.id===t.id?e.mute:null,c=e.busy.has(t.id),s=m=>{this._mw&&(this._mw={...this._mw,...m})};return l`<li class="rep" data-id=${t.id}>
      <div class="rh"><time>${me(Date.parse(t.at))}</time> <b>${t.who}</b> → <b class=${`nc-${L(t.whom)}`}>${t.whom}</b> <small>${St(t.room,t.place)}</small></div>
      <div class="rt">${t.text}</div>
      ${t.reason?l`<div class="rr">${t.reason}</div>`:u}
      ${n?l`<ol class="snapl">${t.snapshot.map(m=>l`<li class=${m.id===t.msgId?"hit":""}>${m.s?l`<i>${m.t}</i>`:l`<b>${m.n}</b>: ${m.t}`}</li>`)}</ol>`:u}
      ${a?l`<div class="terms">${tt.map(m=>l`<button class=${a.term===m.min?"on":""} @click=${()=>{s({mute:{...a,term:m.min}})}}>${m.label}</button>`)}</div>
        <div class="ln"><input aria-label=${o.reason} placeholder=${o.reason} maxlength="100" .value=${a.reason} @input=${m=>{s({mute:{...a,reason:m.target.value}})}}>
        <button class="ok" aria-label=${o.mute} title=${o.mute} ?disabled=${a.term===null||c} @click=${()=>{a.term!==null&&this.#J(t,a.term,a.reason)}}>✓</button></div>`:u}
      <div class="ra">
        <button @click=${()=>{let m=new Set(e.open);m.has(t.id)?m.delete(t.id):m.add(t.id),s({open:m})}}>${n?o.modHide:o.modSnap}</button>
        ${t.room.startsWith("d:")?u:l`<button class="bad" ?disabled=${c} @click=${()=>{this.#Z(t)}}>${o.del}</button>`}
        <button @click=${()=>{s({mute:a?null:{id:t.id,term:null,reason:""}})}}>${o.mute}</button>
        ${t.state==="done"?l`<button ?disabled=${c} @click=${()=>{this.#N(t,!0)}}>${o.modBack}</button>`:l`<button class="go2" ?disabled=${c} @click=${()=>{this.#N(t,!1)}}>${o.modResolve}</button>`}
      </div>
      ${i?l`<div class="rn">${i}</div>`:u}
    </li>`}#tt(){let t=this._mw;if(!t)return u;let e=(n,i)=>l`<button class=${t.state===n?"on":""} data-state=${n}
      @click=${()=>{t.state!==n&&this.#f(!1,n)}}>${i}</button>`;return l`<section class="modwin" role="dialog" tabindex="-1" aria-label=${o.modWin} @click=${n=>{n.stopPropagation()}}
      @keydown=${n=>{n.key==="Escape"&&(this._mw=null)}}>
      <header><h2>${o.modWin}</h2>
        <button class="ib" aria-label=${o.modRefresh} title=${o.modRefresh} @click=${()=>{this.#f(!1)}}>↻</button>
        <button class="ib" aria-label=${o.modClose} title=${o.modClose} @click=${()=>{this._mw=null}}>×</button></header>
      <div class="mtabs">${e("open",o.modOpen)}${e("done",o.modDone)}</div>
      ${t.err?l`<p class="err">${t.err}</p>`:u}
      <ul class="reps">${t.rows===null?t.err?u:l`<li class="quiet">…</li>`:t.rows.length?t.rows.map(n=>this.#Q(n,t)):l`<li class="quiet">${o.modNone}</li>`}</ul>
      ${t.next!==null?l`<button class="more" ?disabled=${t.loading} @click=${()=>{this.#f(!0)}}>${o.modMore}</button>`:u}
    </section>`}async#P(t){this._menu=null;let e=await ut(t);this._note=e==="down"?o.down:e.ok?null:e.error}async#et(t,e){this._menu=null;let n=await dt({op:"ask",to:t});this._note=n==="down"?o.down:ct(n,e)}async#_(t){this._menu=null;let e=await H(t);this._note=e==="down"?o.down:e.ok?null:e.error}#O(t,e,n){let i=this.#t.rooms.find(a=>a.id===n)?.kind;!i||e.a===this.#t.me?.acc||(t.stopPropagation(),this._menu={m:e,room:n,reason:"",term:null},i==="c"&&this.#t.ch?.own&&!this._cmods&&this.#$())}#nt(){let t=this._menu,e=this.#t;if(!t)return u;let n=e.rooms.find(g=>g.id===t.room),i=n?.kind,a=!!i&&e.mods[i],c=e.blocks.has(t.m.a),s=e.rooms.filter(g=>g.kind==="p"&&g.own&&g.id!==t.room),m=i==="g"?k(t.room)?.n??null:null,h=i==="c"?k(t.room)?.n??null:null,_=h!==null&&e.ch?.id===h&&e.ch.own,C=!!this._cmods?.some(g=>g.acc===t.m.a);return l`<div class="menu" role="menu" @click=${g=>{g.stopPropagation()}}>
      <div class="mh">${t.m.n}</div>
      <button role="menuitem" disabled title=${o.soon}>${o.profile}</button>
      ${i!=="d"?l`<button role="menuitem" @click=${()=>{this._menu=null,this.#e?.openDm(t.m.a,t.m.n),this.#r({...this.#n,room:this.#t.open})}}>${o.dm}</button>`:u}
      ${c?u:l`<button role="menuitem" data-friend @click=${()=>{this.#et(t.m.a,t.m.n)}}>${o.friend}</button>`}
      ${i==="p"&&n?.own?l`<button role="menuitem" class="bad" @click=${()=>{this.#a({act:"kick",room:t.room,target:t.m.n})}}>${o.kick}</button>`:u}
      ${s.length?l`<div class="mh">${o.inviteTo}</div>${s.map(g=>l`<button role="menuitem" @click=${()=>{this.#a({act:"add",room:g.id,target:t.m.n})}}>${g.name}</button>`)}`:u}
      <button role="menuitem" @click=${()=>{this.#at(t.m.n,!c)}}>${c?o.unblock:o.block}</button>
      ${t.rep===void 0?l`<button role="menuitem" @click=${()=>{this._menu={...t,rep:""}}}>${o.report}</button>`:l`
        <input aria-label=${o.reportWhy} placeholder=${o.reportWhy} maxlength="100" .value=${t.rep} @input=${g=>{this._menu={...t,rep:g.target.value}}}>
        <button role="menuitem" class="bad" @click=${()=>{this.#st(t.room,t.m.id,t.rep??"")}}>${o.reportSend}</button>`}
      ${_&&h!==null&&this._cmods?l`<button role="menuitem" @click=${()=>{this.#w({act:C?"revoke":"grant",channel:h,acc:t.m.a})}}>${C?o.cmodDrop:o.cmodMake}</button>`:u}
      ${a?l`
        <button role="menuitem" @click=${()=>{m!==null?this.#P({act:"del",guild:m,room:t.room,id:t.m.id}):h!==null?this.#w({act:"del",channel:h,id:t.m.id}):this.#_({act:"del",room:t.room,id:t.m.id})}}>${o.del}</button>
        <div class="mh">${m!==null?o.gmute:h!==null?o.cmute:o.mute}</div>
        <div class="terms">${tt.map(g=>l`<button class=${t.term===g.min?"on":""} @click=${()=>{this._menu={...t,term:g.min}}}>${g.label}</button>`)}</div>
        <input aria-label=${o.reason} placeholder=${o.reason} maxlength="100" .value=${t.reason} @input=${g=>{this._menu={...t,reason:g.target.value}}}>
        <button role="menuitem" ?disabled=${t.term===null} @click=${()=>{t.term!==null&&(m!==null?this.#P({act:"mute",guild:m,acc:t.m.a,minutes:t.term,reason:t.reason}):h!==null?this.#w({act:"mute",channel:h,acc:t.m.a,minutes:t.term,reason:t.reason}):this.#_({act:"mute",target:t.m.n,minutes:t.term,reason:t.reason}))}}>${o.mute}</button>
        ${e.mods.w?l`<button role="menuitem" class="bad" @click=${()=>{this.#_({act:"ban",target:t.m.n,reason:t.reason})}}>${o.ban}</button>`:u}`:u}
      <button role="menuitem" @click=${()=>{this._menu=null}}>${o.cancel}</button>
    </div>`}#ot(){let t=this._plus;return t?l`<div class="menu pm" role="menu" @click=${e=>{e.stopPropagation()}}>
      <div class="mh">${o.newRoom}</div>
      <form class="ln" @submit=${e=>{e.preventDefault(),t.name.trim()&&this.#a({act:"new",name:t.name})}}>
        <input aria-label=${o.roomName} placeholder=${o.roomName} maxlength="32" .value=${t.name} @input=${e=>{this._plus={...t,name:e.target.value}}}>
        <button role="menuitem" class="ok" aria-label=${o.make} title=${o.make} ?disabled=${!t.name.trim()}>+</button></form>
      <div class="mh">${o.dm}</div>
      <form class="ln" @submit=${e=>{e.preventDefault(),t.nick.trim()&&this.#it(t.nick)}}>
        <input aria-label=${o.dmNick} placeholder=${o.inviteNick} maxlength="26" .value=${t.nick} @input=${e=>{this._plus={...t,nick:e.target.value}}}>
        <button role="menuitem" class="ok" aria-label=${o.dm} title=${o.dm} ?disabled=${!t.nick.trim()}>➤</button></form>
    </div>`:u}async#it(t){let e=await F(t.trim());if(e==="down"||!e.ok){this._note=e==="down"?o.down:e.error;return}this._plus=null,this._note=null,this.#e?.openDm(e.data.acc,e.data.login),this.#r({...this.#n,room:this.#t.open})}#rt(){let t=this._rmenu,e=t?this.#t.rooms.find(n=>n.id===t.room):null;return!t||!e?u:l`<div class="menu" role="menu" @click=${n=>{n.stopPropagation()}}>
      <div class="mh">${e.name}</div>
      ${e.own?l`
        <div class="ln"><input aria-label=${o.inviteNick} placeholder=${o.inviteNick} maxlength="25" .value=${t.nick} @input=${n=>{this._rmenu={...t,nick:n.target.value}}}>
          <button role="menuitem" class="ok" aria-label=${o.invite} title=${o.invite} ?disabled=${!t.nick.trim()} @click=${()=>{this.#a({act:"add",room:t.room,target:t.nick.trim()})}}>+</button></div>
        <div class="ln"><input aria-label=${o.roomName} placeholder=${o.roomName} maxlength="32" .value=${t.name} @input=${n=>{this._rmenu={...t,name:n.target.value}}}>
          <button role="menuitem" ?disabled=${!t.name.trim()||t.name.trim()===e.name} class="ok" aria-label=${o.rename} title=${o.rename} @click=${()=>{this.#a({act:"name",room:t.room,name:t.name})}}>✓</button></div>`:u}
      ${t.who?l`<div class="mh">${o.members(t.who.length)}</div>
        <ul class="who">${t.who.map(n=>l`<li><span class=${`nc-${L(n.nick)}`}>${n.nick}</span>${n.own?l`<small>${o.owner}</small>`:u}
          ${e.own&&n.acc!==this.#t.me?.acc?l`<button class="x" aria-label=${`${o.kick}: ${n.nick}`} title=${o.kick} @click=${()=>{this.#a({act:"kick",room:t.room,target:n.nick})}}>×</button>`:u}</li>`)}</ul>`:u}
      <button role="menuitem" class="bad" @click=${()=>{this.#a({act:"leave",room:t.room})}}>${o.leave}</button>
      <button role="menuitem" @click=${()=>{this._rmenu=null}}>${o.cancel}</button>
    </div>`}async#z(t){let e=await mt(t);if(this._rmenu?.room===t){if(e==="down"||!e.ok){this._note=e==="down"?o.down:e.error;return}this._rmenu={...this._rmenu,who:e.data}}}async#a(t){this._menu=null,this._rmenu=null;let e=await lt(t);if(e==="down"||!e.ok){this._note=e==="down"?o.down:e.error;return}this._note=null;let n=this.#t;if(t.act==="new"&&e.data.room){n.addOwn(e.data.room,t.name.trim(),!0),this._plus=null,this.#g(e.data.room);return}if(t.act==="leave"&&(n.dropDm(t.room),n.open===t.room&&n.rooms[0])){this.#g(n.rooms[0].id);return}this.requestUpdate()}async#st(t,e,n){this._menu=null;let i=await gt(t,e,n);this._note=i==="down"?o.down:i.ok?o.reportSent:i.error}async#at(t,e){this._menu=null;let n=await rt(t,e);this._note=n==="down"?o.down:n.ok?null:n.error}async#lt(t){let e=await st(t);if(e==="down"||!e.ok){this._note=e==="down"?o.down:e.error;return}let n=this.#t;n.dropDm(t),n.open===t&&n.rooms[0]?this.#g(n.rooms[0].id):this.requestUpdate()}async#ct(){let t=await at(this.#t.lastDm);if(t==="down"||!t.ok){this._note=t==="down"?o.down:t.error;return}this.#t.addDms(t.data.rooms,t.data.more,t.data.last),this.requestUpdate()}#x(t,e){let n=this.#t,i=n.unread.get(t.id)??0,a=t.kind==="d";return l`<div class=${t.id===n.open?"row on":"row"}><button class="room" title=${t.name} aria-current=${t.id===n.open?"true":"false"}
        @click=${c=>{if(e&&c.pointerType!=="mouse"&&!this._fly){c.stopPropagation(),this.#L();return}this.#g(t.id)}}>${e?l`<span class="ic">${It(t)}</span>`:l`<span class="nm">${t.name}</span>`}${i?l`<b class="num">${q(i)}</b>`:n.dots.has(t.id)?l`<i class="dot" aria-label="есть новое"></i>`:u}</button>
      ${a&&!e?l`<button class="x" aria-label=${o.hideDm} title=${o.hideDm} @click=${()=>{this.#lt(t.id)}}>×</button>`:u}</div>`}#W(t){let e=this.#t,n=e.rooms.filter(c=>c.kind!=="d"&&c.kind!=="p"),i=e.rooms.filter(c=>c.kind==="d"),a=e.rooms.filter(c=>c.kind==="p");return l`<nav class=${t?"rail mini":"rail"} aria-label="Чаты">
      ${t?u:l`<div class="grp">${o.common}</div>`}
      ${n.map(c=>this.#x(c,t))}
      ${i.length||e.moreDms?l`${t?l`<hr>`:l`<div class="grp">${o.dms}</div>`}${i.map(c=>this.#x(c,t))}
        ${e.moreDms&&!t?l`<button class="more" @click=${()=>{this.#ct()}}>${o.moreDms}</button>`:u}`:u}
      ${t?a.length?l`<hr>${a.map(c=>this.#x(c,t))}`:u:l`
        ${a.length?l`<div class="grp">${o.own}</div>${a.map(c=>this.#x(c,t))}`:u}`}
      <button class="plus" aria-label=${o.plus} title=${o.plus} @click=${c=>{c.stopPropagation(),this._menu=null,this._rmenu=null,this._plus=this._plus?null:{name:"",nick:""}}}>+</button>
    </nav>`}render(){let t=this.#t,e=this._lay;if(!e.open){let s=t.totalUnread();return l`<button class="fab" @click=${()=>{this.#E(!0)}} aria-label=${o.open}>${o.title}${s?l`<b class="num">${q(s)}</b>`:t.dots.size?l`<i class="dot"></i>`:u}</button>`}let n=t.rooms.find(s=>s.id===t.open)??null,i=t.open?t.msgs.get(t.open)??[]:[],a=Math.max(0,t.waitUntil-Date.now()),c=e.rail==="mini"&&globalThis.innerWidth>480;return l`<section class="win" role="dialog" aria-label=${o.title}
        @pointermove=${s=>{this.#q(s)}} @pointerup=${()=>{this.#S()}} @pointercancel=${()=>{this.#S()}} @click=${()=>{this._menu=null,this._rmenu=null,this._plus=null,this._cmenu=!1,this._fly=!1}}>
      <header @pointerdown=${s=>{this.#A(s,"move")}}>
        <button class="ib wide" aria-label=${c?o.railOpen:o.rail} @pointerdown=${s=>{s.stopPropagation()}}
          @click=${()=>{this.#r({...this.#n,rail:c&&e.w>=U?"full":"mini"})}}>${c?"»":"«"}</button>
        <button class="ib side" aria-label=${o.railOpen} @pointerdown=${s=>{s.stopPropagation()}} @click=${()=>{this._side=!this._side}}>☰</button>
        <h2>${n?n.name:o.title}</h2>
        ${n?.kind==="p"?l`<button class="ib" aria-label=${o.roomMenu} title=${o.roomMenu} @pointerdown=${s=>{s.stopPropagation()}}
          @click=${s=>{if(s.stopPropagation(),this._menu=null,this._rmenu){this._rmenu=null;return}this._rmenu={room:n.id,nick:"",name:n.name,who:null},this.#z(n.id)}}>⋯</button>`:u}
        ${n?.kind==="c"&&t.mods.c?l`<button class="ib" aria-label=${o.chanMenu} title=${o.chanMenu} @pointerdown=${s=>{s.stopPropagation()}}
          @click=${s=>{s.stopPropagation(),this._menu=null,this._cmenu=!this._cmenu,this._cmenu&&this.#$()}}>⋯</button>`:u}
        ${t.mods.w?l`<button class="ib mod" aria-label=${o.modWin} title=${o.modWin} @pointerdown=${s=>{s.stopPropagation()}}
          @click=${s=>{s.stopPropagation(),this.#V()}}>🛡${t.rp?l`<b class="num">${q(t.rp)}</b>`:u}</button>`:u}
        <button class="ib" aria-label=${o.hide} @pointerdown=${s=>{s.stopPropagation()}} @click=${()=>{this.#E(!1)}}>–</button>
      </header>
      <div class=${this._side?"body side-on":"body"}>
        <div class="railbox" @pointerenter=${s=>{c&&s.pointerType==="mouse"&&this.#L()}}
            @pointerleave=${s=>{s.pointerType==="mouse"&&this.#G()}}>
          ${this.#W(c)}
          ${c&&this._fly?l`<div class="fly">${this.#W(!1)}</div>`:u}
        </div>
        <div class="main">
          <div class="feed" role="log" aria-live="off" @scroll=${s=>{this.#K(s)}}>
            ${t.open&&t.more.get(t.open)?l`<button class="earlier" @click=${()=>{this.#i=!1,this.#e?.more()}}>${o.earlier}</button>`:u}
            ${i.length?i.map(s=>s.s?l`<p class="msg sys"><time>${I(s.at)}</time> ${s.t}</p>`:l`<p class=${Nt(s,t.me?.nick??"")?"msg ping":"msg"}><time>${I(s.at)}</time> ${s.c?l`<i class="cls" role="img" title=${Q(s.c)} aria-label=${Q(s.c)}>${Dt(s.c)}</i>`:u}<button class=${`nick nc-${L(s.n)}`} @click=${m=>{t.open&&this.#O(m,s,t.open)}}
              @contextmenu=${m=>{m.preventDefault(),t.open&&this.#O(m,s,t.open)}}>${s.n}</button><span class="lv">${s.l}</span>${s.x?l`:
              <button class="arep" @click=${()=>{s.x&&this.#j(s.x)}}><b>⚔ ${o.arena}</b><span>${s.x.me} против ${s.x.foe} - <em class=${s.x.win?"won":"lost"}>${s.x.win?"победа":"поражение"}</em></span><small>${o.arenaOpen} ›</small></button>`:l`: ${s.t}`}</p>`):l`<p class="quiet">${o.quiet}</p>`}
          </div>
          ${this._fresh?l`<button class="fresh" @click=${()=>{this.#B()}}>${o.fresh(this._fresh)}</button>`:u}
          ${t.error||this._note?l`<p class="err" role="status">${this._note??t.error}</p>`:u}
          <form @submit=${s=>{this.#F(s)}}>
            <input aria-label=${o.send} placeholder=${n?o.place(n.name):""} .value=${this._draft} autocomplete="off"
              @input=${s=>{this._draft=s.target.value,this._note&&(this._note=null)}}>
            ${this._draft?l`<span class="cnt">${Ht(this._draft)}</span>`:u}
            <button class="go" ?disabled=${a>0||!this._draft.trim()} aria-label=${o.send}>${a>0?Lt(a):"➤"}</button>
          </form>
        </div>
      </div>
      ${this.#nt()}
      ${this.#rt()}
      ${this.#ot()}
      ${this.#X()}
      <div class="grip" aria-hidden="true" @pointerdown=${s=>{this.#A(s,"size")}}></div>
    </section>${this.#tt()}`}static styles=[B.styles,it`
    /* одно оформление на все стили (решение стримера 10.12): шрифт, заголовок, кнопки, полосы прокрутки и рамка фокуса - свои, не стиля канала */
    :host { position: fixed; inset: 0; pointer-events: none; z-index: 40; font: 500 13px/1.3 system-ui, sans-serif; color: var(--gw-chat-ink); }
    button, input { font: inherit; }
    button:focus-visible, input:focus-visible { outline: 2px solid var(--gw-chat-acc-line); outline-offset: 1px; }
    ::-webkit-scrollbar { width: 10px; height: 10px; }
    ::-webkit-scrollbar-track { background: var(--gw-chat-rail); border-radius: 5px; }
    ::-webkit-scrollbar-thumb { background: var(--gw-chat-line); background-clip: padding-box; border: 2px solid transparent; border-radius: 5px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--gw-chat-mute); background-clip: padding-box; }
    @supports not selector(::-webkit-scrollbar) { * { scrollbar-color: var(--gw-chat-line) var(--gw-chat-rail); } }
    .fab, .win { pointer-events: auto; }
    /* 11.12 (карта мира): --lg-dock-lift - на телефоне кнопка над полосой карточки округа (ставит next/ui/map/tab.ts у корня документа) */
    .fab { position: absolute; left: 16px; bottom: calc(16px + var(--lg-dock-lift, 0px)); min-height: 36px; padding: 0 14px; border-radius: 18px; border: 1px solid var(--gw-chat-line);
      background: var(--gw-chat-bg); color: var(--gw-chat-acc); font-weight: 600; cursor: pointer; box-shadow: 0 6px 18px rgba(0, 0, 0, .45); }
    .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--gw-chat-dot); margin-left: 6px; vertical-align: middle; }
    .win { position: absolute; left: 0; top: 0; display: flex; flex-direction: column; background: var(--gw-chat-glass); color: var(--gw-chat-ink);
      border: 1px solid var(--gw-chat-line); border-radius: 4px; box-shadow: 0 6px 20px rgba(0, 0, 0, .3); overflow: hidden; }
    header { display: flex; align-items: center; gap: 0; padding: 0 1px; min-height: 22px; background: var(--gw-chat-glass-bar);
      border-bottom: 1px solid var(--gw-chat-line); cursor: move; touch-action: none; user-select: none; }
    h2 { flex: 1; margin: 0 0 0 3px; font: 700 12px/1.2 system-ui, sans-serif; color: var(--gw-chat-acc); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ib { width: 22px; height: 20px; border: 0; background: none; color: var(--gw-chat-mute); font-size: 13px; line-height: 1; cursor: pointer; border-radius: 4px; }
    .ib:hover { background: var(--gw-chat-sel); color: var(--gw-chat-ink); }
    .ib.side { display: none; }
    .body { flex: 1; display: flex; min-height: 0; position: relative; }
    .railbox { position: relative; display: flex; }
    .rail { width: 104px; overflow-y: auto; display: flex; flex-direction: column; background: var(--gw-chat-glass-bar); border-right: 1px solid var(--gw-chat-line); padding: 2px 0; }
    .rail.mini { width: 26px; }
    .grp { padding: 3px 6px 0; font-size: 9px; color: var(--gw-chat-mute); text-transform: uppercase; letter-spacing: .06em; }
    .room { display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 20px; padding: 0 5px; border: 0;
      border-left: 3px solid transparent; background: none; color: var(--gw-chat-mute); text-align: left; cursor: pointer; font: inherit; }
    .room:hover { background: var(--gw-chat-sel); color: var(--gw-chat-ink); }
    .row { display: flex; align-items: center; }
    .row .room { flex: 1; min-width: 0; }
    .row.on .room { background: var(--gw-chat-sel); color: var(--gw-chat-acc); border-left-color: var(--gw-chat-acc-line); font-weight: 600; }
    .row .x { width: 18px; height: 20px; border: 0; background: none; color: var(--gw-chat-mute); cursor: pointer; font-size: 16px; }
    .row .x:hover { color: var(--gw-chat-ink); }
    .num { min-width: 14px; padding: 0 3px; border-radius: 7px; background: var(--gw-chat-dot); color: var(--gw-chat-on-btn); font-size: 11px; font-weight: 700;
      line-height: 14px; font-size: 10px; text-align: center; margin-left: 3px; }
    .more { display: block; width: calc(100% - 12px); margin: 2px 6px; min-height: 22px; border: 1px solid var(--gw-chat-line); border-radius: 6px;
      background: none; color: var(--gw-chat-mute); cursor: pointer; }
    .plus { margin-top: auto; align-self: flex-start; width: 22px; height: 20px; margin-left: 3px; margin-bottom: 2px; border: 1px solid var(--gw-chat-line);
      border-radius: 4px; background: none; color: var(--gw-chat-acc); cursor: pointer; font: 700 13px/1 system-ui, sans-serif; padding: 0; }
    .plus:hover { background: var(--gw-chat-sel); }
    .menu.pm { left: 6px; right: auto; top: auto; bottom: 28px; }
    .menu form.ln { padding: 0; border: 0; }
    .msg.sys { color: var(--gw-chat-mute); font-style: italic; }
    .rail hr { border: 0; border-top: 1px solid var(--gw-chat-line); margin: 2px 4px; }
    .mini .room { justify-content: center; padding: 0; }
    .nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ic { font-weight: 700; }
    .fly { position: absolute; left: 26px; top: 0; bottom: 0; z-index: 3; box-shadow: 8px 0 20px rgba(0, 0, 0, .45); display: flex; }
    .main { flex: 1; display: flex; flex-direction: column; min-width: 0; position: relative; }
    .feed { flex: 1; overflow-y: auto; padding: 2px 5px; overscroll-behavior: contain; }
    .msg { margin: 0 0 1px; overflow-wrap: anywhere; }
    /* 11.12: значок класса героя перед ником (как в старом чате); подсказка - название класса */
    .msg .cls { font-style: normal; font-size: 11px; margin-right: 2px; cursor: default; }
    /* 11.12: отчёт арены в ленте - карточка (нажатие - окно арены с отчётом) */
    .arep { display: flex; flex-direction: column; gap: 2px; width: 100%; margin: 2px 0 3px; padding: 5px 8px; border: 1px solid var(--gw-chat-line); border-left: 3px solid var(--gw-chat-acc-line);
      border-radius: 4px; background: var(--gw-chat-in); color: var(--gw-chat-ink); font: inherit; text-align: left; cursor: pointer; }
    .arep:hover { border-color: var(--gw-chat-acc-line); }
    .arep b { font-size: 12px; } .arep small { align-self: flex-end; color: var(--gw-chat-mute); font-size: 11px; }
    .arep em { font-style: normal; font-weight: 700; } .arep .won { color: var(--gw-chat-acc-line); } .arep .lost { color: var(--gw-chat-bad); }
    time { color: var(--gw-chat-mute); font-size: 10px; }
    .nick { border: 0; padding: 0; background: none; color: var(--gw-chat-ink); font: inherit; font-weight: 800; cursor: pointer; }
    /* цвет ника - свой у каждого ника, как в старой игре (text.ts nickColor) */
    .nc-0 { color: var(--gw-chat-n0); } .nc-1 { color: var(--gw-chat-n1); } .nc-2 { color: var(--gw-chat-n2); } .nc-3 { color: var(--gw-chat-n3); }
    .nc-4 { color: var(--gw-chat-n4); } .nc-5 { color: var(--gw-chat-n5); } .nc-6 { color: var(--gw-chat-n6); } .nc-7 { color: var(--gw-chat-n7); }
    .nc-8 { color: var(--gw-chat-n8); } .nc-9 { color: var(--gw-chat-n9); } .nc-10 { color: var(--gw-chat-n10); } .nc-11 { color: var(--gw-chat-n11); }
    .nc-12 { color: var(--gw-chat-n12); } .nc-13 { color: var(--gw-chat-n13); } .nc-14 { color: var(--gw-chat-n14); } .nc-15 { color: var(--gw-chat-n15); }
    .msg.ping { background: var(--gw-chat-ping); box-shadow: inset 2px 0 0 var(--gw-chat-acc-line); border-radius: 3px; padding: 0 4px; }
    .lv { margin-left: 2px; font-size: 10px; color: var(--gw-chat-mute); }
    .quiet { color: var(--gw-chat-mute); text-align: center; margin-top: 12px; }
    .earlier { display: block; margin: 0 auto 4px; border: 1px solid var(--gw-chat-line); background: none; color: var(--gw-chat-mute);
      border-radius: 10px; padding: 1px 10px; cursor: pointer; font-size: 12px; }
    .fresh { position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); border: 0; border-radius: 10px; padding: 2px 10px;
      background: var(--gw-chat-btn); color: var(--gw-chat-on-btn); font-weight: 600; cursor: pointer; }
    .err { margin: 0; padding: 2px 6px; color: var(--gw-chat-bad); font-size: 12px; }
    form { display: flex; align-items: center; gap: 3px; padding: 3px; border-top: 1px solid var(--gw-chat-line); }
    form input { flex: 1; min-width: 0; min-height: 24px; padding: 0 6px; border: 1px solid var(--gw-chat-line); border-radius: 4px;
      background: var(--gw-chat-in); color: var(--gw-chat-ink); font: inherit; }
    .cnt { font-size: 10px; color: var(--gw-chat-mute); }
    .go { min-width: 26px; min-height: 24px; padding: 0 6px; border: 0; border-radius: 4px; background: var(--gw-chat-btn); color: var(--gw-chat-on-btn);
      font-weight: 700; cursor: pointer; white-space: nowrap; }
    .go:disabled { opacity: .5; cursor: default; }
    .grip { position: absolute; right: 0; bottom: 0; width: 10px; height: 10px; cursor: nwse-resize; touch-action: none; }
    .menu { position: absolute; right: 6px; top: 24px; z-index: 5; width: 196px; padding: 3px; display: flex; flex-direction: column; gap: 2px;
      background: var(--gw-chat-panel); border: 1px solid var(--gw-chat-line); border-radius: 8px; box-shadow: 0 8px 24px rgba(0, 0, 0, .5); }
    .menu .mh { font-size: 10px; color: var(--gw-chat-mute); padding: 1px 4px 0; }
    .menu button { min-height: 22px; padding: 0 6px; border: 0; border-radius: 4px; background: var(--gw-chat-sel); color: var(--gw-chat-ink); cursor: pointer; font: inherit; font-size: 12px; }
    .menu button.on { background: var(--gw-chat-btn); color: var(--gw-chat-on-btn); }
    .menu button.bad { color: var(--gw-chat-bad); }
    .menu button:disabled { opacity: .5; cursor: default; }
    .menu .ln { display: flex; gap: 2px; }
    .menu .who { list-style: none; margin: 0; padding: 0 2px; max-height: 160px; overflow-y: auto; }
    .menu .who li { display: flex; align-items: center; gap: 4px; min-height: 20px; font-size: 12px; font-weight: 700; }
    .menu .who small { color: var(--gw-chat-mute); font-weight: 500; font-size: 10px; }
    .menu .who .x { margin-left: auto; min-height: 18px; width: 18px; padding: 0; background: none; color: var(--gw-chat-mute); }
    .menu .who .x:hover { color: var(--gw-chat-bad); }
    .menu .hint { margin: 0; padding: 2px 4px; font-size: 11px; color: var(--gw-chat-mute); }
    .ib.mod { position: relative; width: auto; padding: 0 3px; font-size: 12px; }
    .ib.mod .num { margin-left: 2px; }
    .modwin { pointer-events: auto; position: fixed; left: 50%; top: 10vh; z-index: 2; transform: translateX(-50%); width: min(460px, calc(100vw - 16px));
      max-height: 76vh; display: flex; flex-direction: column; background: var(--gw-chat-bg); color: var(--gw-chat-ink);
      border: 1px solid var(--gw-chat-line); border-radius: 4px; box-shadow: 0 8px 24px rgba(0, 0, 0, .5); font-size: 12px; }
    .modwin header { cursor: default; }
    .modwin:focus { outline: none; }
    .mtabs { display: flex; gap: 2px; padding: 3px; border-bottom: 1px solid var(--gw-chat-line); }
    .mtabs button, .ra button { min-height: 22px; padding: 0 6px; border: 0; border-radius: 4px; background: var(--gw-chat-sel); color: var(--gw-chat-ink); cursor: pointer; font: inherit; font-size: 12px; }
    .mtabs button.on, .ra button.go2 { background: var(--gw-chat-btn); color: var(--gw-chat-on-btn); }
    .ra button.bad { color: var(--gw-chat-bad); }
    .reps { list-style: none; margin: 0; padding: 3px; overflow-y: auto; flex: 1; }
    .rep { padding: 4px; border-bottom: 1px solid var(--gw-chat-line); }
    .rh small, .rr, .rn { color: var(--gw-chat-mute); }
    .rt { margin: 2px 0; overflow-wrap: anywhere; }
    .ra { display: flex; flex-wrap: wrap; gap: 2px; margin-top: 3px; }
    .rep .terms { margin-top: 3px; }
    .rep .ln { display: flex; gap: 2px; margin-top: 2px; }
    .rep .ln input { flex: 1; min-width: 0; min-height: 22px; padding: 0 5px; border: 1px solid var(--gw-chat-line); border-radius: 4px; background: var(--gw-chat-in); color: var(--gw-chat-ink); font: inherit; }
    .rep .ln .ok { width: 24px; border: 0; border-radius: 4px; background: var(--gw-chat-sel); color: var(--gw-chat-ink); cursor: pointer; }
    .snapl { margin: 3px 0; padding-left: 18px; }
    .snapl li.hit { background: var(--gw-chat-ping); }
    .modwin .more { margin: 3px; }
    .menu .ln input { flex: 1; min-width: 0; }
    .menu .ln button { flex: none; width: 24px; padding: 0; font-weight: 700; }
    .menu input { min-height: 22px; padding: 0 5px; font-size: 12px; border: 1px solid var(--gw-chat-line); border-radius: 4px; background: var(--gw-chat-in); color: var(--gw-chat-ink); }
    .terms { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }
    @media (max-width: 480px) {
      /* телефон: окно во весь экран - фон непрозрачный, кнопки и строки - под палец */
      .win { transform: none !important; width: 100% !important; height: 100% !important; border-radius: 0; background: var(--gw-chat-bg); }
      header { min-height: 40px; }
      .ib { width: 36px; height: 36px; font-size: 18px; }
      .room { min-height: 36px; }
      form input, .go { min-height: 36px; }
      .grip, .ib.wide { display: none; }
      .ib.side { display: inline-block; }
      .railbox { position: absolute; inset: 0 auto 0 0; z-index: 4; transform: translateX(-100%); opacity: 0; transition: transform .2s, opacity .2s; }
      .side-on .railbox { transform: none; opacity: 1; }
      .rail, .rail.mini { width: 150px; background: var(--gw-chat-rail); }
      .fly { display: none; }
      .modwin { top: 8px; max-height: calc(100vh - 16px); }
      .modwin .mtabs button, .modwin .ra button, .modwin .terms button, .modwin .ln .ok, .modwin .more { min-height: 36px; }
      .modwin .ln input { min-height: 36px; }
    }
    @media (prefers-reduced-motion: reduce) { .railbox { transition: none; } }
  `]};customElements.define("lg-chat",et);export{et as LGChat};
