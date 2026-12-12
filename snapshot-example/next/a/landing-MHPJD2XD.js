import{a as C}from"/next/a/chunk-BS237DTH.js";import{a as A}from"/next/a/chunk-JADYYG6Z.js";import{a as k}from"/next/a/chunk-YP3WPYVZ.js";import{b as D,c as w,d as $,i as H}from"/next/a/chunk-KU4QNH4I.js";import{c as d,e as g,g as h}from"/next/a/chunk-EM2DSG5S.js";d();g();h();d();g();h();var p={giantW:1414,giantH:1776,scene:707.3,k:7.073,maskX:50,maskY:24.26,handX:5.4,handY:.4876,handW:29.12,handOX:40.78,handOY:18.82},S="-84 -140 206 744",E="M-40 20 Q-30 -30 20 -36 Q66 -30 70 10 Q62 50 34 60 L46 600 L-58 600 L-44 40 Z M22 -30 Q48 -78 84 -110 L110 -134 L94 -100 Q70 -64 48 -20 Z M50 -6 Q90 -26 102 -2 L118 22 L94 12 Q80 18 66 18 Z M46 22 Q86 12 96 36 L108 62 L86 46 Q74 52 56 46 Z M-34 6 Q-58 -14 -66 -40 L-80 -66 L-56 -46 Q-42 -28 -22 -14 Z";d();g();h();var y=["Новые зрители? Отлично. Свежие души.","Вы пришли посмотреть стрим? Стрим посмотрит на вас.","Я читаю чат. Каждое слово. И запоминаю.","Ещё одно «го» в чате - и я заберу ваши души.","Модераторы! Где мои модераторы? А, точно - я их съел.","Ваши эмодзи не спасут вас.","Донаты? Мне донатят страхом.","Подписка на меня - это подписка на ужас. Без отмены.","Ваши ники я выгравирую на ступенях трона.","Лаги? Это не лаги. Это я замедляю время.","Я стримлю уже тысячу лет. Ни одного зрителя не отпустил.","Где мой кофе? А, неважно. Мне хватит вашего страха.","Я чувствую ваш страх. Он пахнет попкорном.","Не толпитесь. Я успею ко всем.","Улыбаюсь? Нет. Это маска. Под ней - хуже.","Кто-то из вас уже хочет домой. Я знаю, кто.","Кнопка «Войти» не кусается. В отличие от меня.","Войти через Twitch? Смело. Выйти будет сложнее.","Только для тестеров? Ничего, я подожду. У меня вечность.","Отряд внизу думает, что он страшный. Мило.","Ты уже минуту читаешь мои реплики. Я польщён.","Передай стримеру привет. И проклятие.","Не смотри в красный глаз. Ну вот, посмотрел.","Корону я не снимаю даже на ночь.","Цепь на груди - подарок прошлого отряда. Последний.","Игра на тридцать тысяч онлайн? Как раз мне на ужин.","Печати светятся. Это не красиво. Это угроза.","Курсор дрожит над кнопкой. Я это вижу.","Обновил сайт. Старый сгорел. Не спрашивай.","Гости здесь надолго не задерживаются. Входи.","Ты листаешь? Тут нечего листать. Тут только я."],V=["Ха. Ха. Ха.","Смешно. Мне - да.","Ой, не могу. Отряд."],M=["Не смотреть!","Отвернулись. Быстро.","Это… не то, что вы думаете.","Маска. Просто. Съехала."];d();g();h();var c=(a,t)=>[Math.cos(a)*t,Math.sin(a)*t],i=a=>a.toFixed(1),T=a=>`M${a} 0A${a} ${a} 0 1 1 ${-a} 0A${a} ${a} 0 1 1 ${a} 0Z`,v=a=>`M${a.map(([t,e])=>`${i(t)} ${i(e)}`).join(" L")} Z`,m=Math.PI*2,n=(a,t,e=.22)=>$`<path class="gl" d=${a} stroke-width=${i(t*4)} stroke-opacity=${e}/><path class="ln" d=${a} stroke-width=${t}/>`;function U(){let a=42,t=()=>(a=a*16807%2147483647,a/2147483647),e=s=>s[Math.floor(t()*s.length)],r=[],l=18;for(let s=0;s<l;s++){let o=s/l*m-Math.PI/2,f=["M0 -6 L0 6"];for(let u=e([1,2]);u>0;u--){let N=e([-6,-2,2]),P=e([-1,1]);f.push(`M0 ${N} L${P*4} ${N+e([-4,4])}`)}let[b,x]=c(o,84);r.push($`<g transform=${`translate(${i(b)} ${i(x)}) rotate(${i(o*180/Math.PI+90)})`}>${n(f.join(" "),1.6,.18)}</g>`)}return r}var F=Array.from({length:72},(a,t)=>{let e=t/72*m,[r,l]=c(e,95),[s,o]=c(e,t%6?99:103);return`M${i(r)} ${i(l)} L${i(s)} ${i(o)}`}).join(" "),J=v(Array.from({length:8},(a,t)=>c(t/8*m*3-Math.PI/2,68))),q=v(Array.from({length:4},(a,t)=>c(t/4*m+Math.PI/4,60))),B=v(Array.from({length:4},(a,t)=>c(t/4*m,60))),tt=v(Array.from({length:3},(a,t)=>c(t/3*m-Math.PI/2,46))),at=v(Array.from({length:3},(a,t)=>c(t/3*m+Math.PI/2,46))),et=Array.from({length:8},(a,t)=>c(t/8*m-Math.PI/2,74)),rt=U(),Q=a=>w`<svg class="seal-svg" viewBox="-125 -125 250 250" aria-hidden="true">
  <defs><radialGradient id=${a}><stop class="st0" offset="0"/><stop class="st1" offset=".55"/><stop class="st2" offset="1"/></radialGradient></defs>
  <circle class="s-aura" r="124" fill=${`url(#${a})`}/>
  <g class="s-out">${n(T(104),2.2)}${n(T(90),1.2)}${n(F,1.2,.14)}${rt}</g>
  <g class="s-mid">${n(J,1.6)}${n(T(74),1)}${et.map(([t,e])=>$`<circle class="sf" cx=${i(t)} cy=${i(e)} r="3"/>`)}</g>
  <g class="s-in">${n(q,1.4,.16)}${n(B,1.4,.16)}${n(tt,1.8)}${n(at,1.8)}${n(T(24),1.6)}
    <circle class="sf" r="9"/><circle class="sc" r="16"/></g>
</svg>`;var R="/next/a/giant-3VXLFBW3.webp";var z="/next/a/mask-under-AXXICR45.webp";var Z="/next/a/mask-piece-JQCXBL46.webp";var W="/next/a/crowd-TND3XJXQ.webp";var K=6500,Y=()=>5e3+500*Math.floor(Math.random()*21),nt=16,j=()=>Math.random()<.5?-1:1,_=a=>a[Math.floor(Math.random()*a.length)],lt={look(){let a=j()*(4+Math.random()*2),t=`translateX(${a*.8}px) rotate(${a}deg)`;return[[{transform:"none"},{transform:t,offset:.2},{transform:t,offset:.8},{transform:"none"}],2200]},laugh(){let a=[{transform:"none"}];for(let t=0;t<8;t++)a.push({transform:`translateY(${t%2?0:-3}px) rotate(${t%2?.8:-.8}deg)`});return a.push({transform:"none"}),[a,1300]},loom(){let a=`translateY(8px) rotate(${j()*2}deg) scale(1.06)`;return[[{transform:"none"},{transform:a,offset:.45},{transform:a,offset:.65},{transform:"none"}],3200]},breathe(){return[[{transform:"none"},{transform:"translateY(-5px) scale(1.035)",offset:.45},{transform:"none"}],2400]}},O=$`<path d="M4.3 2 3 5.4V19h4.6v3h2.6l3-3h3.7L22 13.8V2H4.3Zm15.9 10.9-3 3h-4.6l-2.6 2.6v-2.6H6.1V3.8h14.1v9.1ZM17.4 6.6v5.2h-1.8V6.6h1.8Zm-4.8 0v5.2h-1.8V6.6h1.8Z"/>`,I=class extends H{static properties={login:{},line:{state:!0},out:{state:!0}};static styles=[H.styles,D`
    :host {
      display: block; --bg: #0d0b09; --gold: #caa55c; --gold-hi: #e8c77d; --tx: 'Golos Text', 'Segoe UI', system-ui, sans-serif;
      --wt: 'Russo One', 'Golos Text', system-ui, sans-serif; --ease: cubic-bezier(.2, .7, .2, 1); --seal: #ffd58a; --seal-glow: #ff8a2c;
      /* ширина великана - по высоте экрана: всё в одном экране от 640 px высоты */
      --zw: clamp(220px, calc((100svh - 645px) / .98), 540px);
      color: var(--gw-ink); font: 400 16px/1.5 var(--tx);
    }
    a { color: inherit; }
    :focus-visible { outline: 3px solid var(--gold-hi); outline-offset: 3px; border-radius: 6px; }
    .page { position: relative; isolation: isolate; overflow: hidden; min-height: 100svh; display: grid; grid-template-rows: auto 1fr auto;
      background:
        radial-gradient(ellipse 30% 38% at 50% 26%, rgba(255, 58, 74, .24), transparent 70%),
        radial-gradient(ellipse 80% 45% at 50% 78%, rgba(214, 120, 40, .22), transparent 70%),
        radial-gradient(ellipse 80% 50% at 50% 0, #241c12 0, transparent 70%),
        linear-gradient(180deg, #17120d 0%, #110e0b 60%, var(--bg) 100%); }

    .top { position: relative; z-index: 5; display: flex; align-items: center; gap: 16px; padding: 12px 24px; }
    .brand { display: flex; align-items: center; gap: 12px; text-decoration: none; }
    .brand .mark { width: 26px; height: 26px; border: 2px solid var(--gold); transform: rotate(45deg) scale(.75); }
    .brand b { font: 400 20px/1 'Forum', Georgia, serif; letter-spacing: .12em; text-transform: uppercase; color: var(--gold); }
    .top .btn { margin-left: auto; }

    /* главная кнопка окна игры: контур 3px, блик сверху, тень снизу, нажатие - вниз */
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 8px 24px;
      background: var(--gw-acc); color: var(--gw-on-acc); border: 3px solid var(--gw-line); border-radius: 12px; text-decoration: none;
      font: 400 15px/1 var(--wt); cursor: pointer;
      box-shadow: inset 0 3px 0 rgba(255, 255, 255, .35), inset 0 -4px 0 rgba(0, 0, 0, .22), 0 4px 0 #0a0806;
      transition: transform .15s var(--ease), background-color .2s var(--ease), box-shadow .15s var(--ease); }
    .btn svg { width: 20px; height: 20px; flex: none; fill: currentColor; }
    .btn:hover { background: #d9b46a; }
    .btn:active { transform: translateY(3px); box-shadow: inset 0 3px 0 rgba(255, 255, 255, .35), inset 0 -2px 0 rgba(0, 0, 0, .22), 0 1px 0 #0a0806; }
    .btn.big { min-height: 58px; padding: 12px 40px; font-size: 18px; }
    .link { color: var(--gw-mute); text-decoration: underline; text-underline-offset: 4px; text-decoration-color: #5a4a33; transition: color .2s var(--ease); }
    .link:hover { color: var(--gw-ink); }

    /* сцена: великан встаёт из-за окна */
    .stage { position: relative; z-index: 2; align-self: center; width: min(820px, calc(100% - 48px)); margin: 0 auto; padding-bottom: 24px; }
    .float { position: relative; z-index: 1; animation: hover 6s ease-in-out infinite; }
    .giant { position: relative; z-index: 1; width: var(--zw); margin: 0 auto calc(var(--zw) * -.276); pointer-events: none; }
    .giant img { display: block; width: 100%; height: auto; }
    /* жесты - на теле целиком (опора - низ, как .zk-gm в игре); маска и рука - слои того же кадра */
    .gbody { position: relative; transform-origin: 50% 100%; }
    .giant .m-under, .giant .m-piece { position: absolute; inset: 0; height: 100%; }
    .giant .m-under { opacity: 0; }
    .giant .m-piece { transform-origin: ${p.maskX}% ${p.maskY}%; }
    /* рука - в рамке до низа окна: поднимается из-под окна и под ним не видна (высоту рамки и --ht ставит жест) */
    .hand-clip { position: absolute; left: 0; top: 0; width: 100%; height: 0; overflow: hidden; pointer-events: none; }
    .hand-pt { position: absolute; left: ${p.handX}%; top: calc(var(--ht, 0px) * ${p.handY}); width: ${p.handW}%; height: auto; opacity: 0;
      overflow: visible; transform-origin: ${p.handOX}% ${p.handOY}%; }
    .hand-pt path { fill: #000; }
    .glow { position: absolute; left: 60.5%; top: 37%; width: 22%; aspect-ratio: 1; translate: -50% -50%; border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 58, 74, .55), rgba(255, 58, 74, 0) 65%); animation: eye 2.4s ease-in-out infinite; }
    @keyframes hover { 50% { transform: translateY(-6px); } }
    @keyframes eye { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }

    /* печати - по бокам головы: три кольца вращаются с разной скоростью, свечение дышит */
    .seal { position: absolute; z-index: 0; top: calc(var(--zw) * .22); width: calc(var(--zw) * .36); aspect-ratio: 1; pointer-events: none; }
    .seal.l { right: calc(50% + var(--zw) * .44); }
    .seal.r { left: calc(50% + var(--zw) * .44); }
    .seal-svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .seal-svg g { transform-box: fill-box; transform-origin: center; }
    .seal-svg .gl { fill: none; stroke: var(--seal-glow); stroke-linecap: round; stroke-linejoin: round; }
    .seal-svg .ln { fill: none; stroke: var(--seal); stroke-linecap: round; stroke-linejoin: round; }
    .seal-svg .sf { fill: var(--seal); }
    .seal-svg .sc { fill: var(--seal-glow); opacity: .35; }
    .seal-svg .st0 { stop-color: var(--seal-glow); stop-opacity: .5; }
    .seal-svg .st1 { stop-color: var(--seal-glow); stop-opacity: .16; }
    .seal-svg .st2 { stop-color: var(--seal-glow); stop-opacity: 0; }
    .seal-svg .s-out { animation: spin 70s linear infinite; }
    .seal-svg .s-mid { animation: spin 40s linear infinite reverse; }
    .seal-svg .s-in { animation: spin 26s linear infinite; }
    .seal.r .seal-svg g { animation-direction: reverse; }
    .seal.r .seal-svg .s-mid { animation-direction: normal; }
    .seal-svg .s-aura { animation: aura 4s ease-in-out infinite; }
    @keyframes spin { to { transform: rotate(1turn); } }
    @keyframes aura { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }

    /* табличка реплики - в стиле окон, дышит с великаном (в той же группе .float) */
    .say { position: absolute; z-index: 3; left: calc(50% + var(--zw) * .3); top: calc(var(--zw) * -.03); width: max-content; max-width: 290px;
      margin: 0; animation: say .6s var(--ease) 1.1s both; }
    .say b { position: relative; z-index: 1; display: inline-block; margin: 0 0 -10px 14px; padding: 5px 12px 4px; background: #8a1a2a;
      color: var(--gw-on-hi); border: 3px solid var(--gw-line); border-radius: 8px; font: 400 13px/1.2 var(--wt); letter-spacing: .08em;
      text-transform: uppercase; box-shadow: 0 3px 0 rgba(0, 0, 0, .45); }
    .say p { position: relative; margin: 0; padding: 16px 16px 12px; min-height: 64px; display: flex; align-items: center;
      background: var(--gw-bg); border: 4px solid var(--gw-line); border-radius: 14px; color: var(--gw-ink); font: 600 17px/1.35 var(--tx);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), 0 5px 0 rgba(0, 0, 0, .45), 0 16px 40px rgba(0, 0, 0, .45); }
    .say p::before, .say p::after { content: ''; position: absolute; top: 22px; border-style: solid; border-color: transparent; }
    .say p::before { left: -17px; border-width: 10px 15px 10px 0; border-right-color: var(--gw-line); }
    .say p::after { left: -10px; top: 25px; border-width: 7px 11px 7px 0; border-right-color: var(--gw-bg); }
    .say .line { display: block; transition: opacity .35s var(--ease), transform .35s var(--ease); }
    .say .line.out { opacity: 0; transform: translateY(6px); }
    @keyframes say { from { opacity: 0; transform: translateY(8px) scale(.96); } }

    /* окно входа - как окно новой игры, стиль «Легион» */
    .win { position: relative; z-index: 2; padding: 40px 40px 24px; text-align: center; background: var(--gw-bg); color: var(--gw-ink);
      border: 5px solid var(--gw-line); border-radius: var(--gw-r);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), 0 8px 0 rgba(0, 0, 0, .45), 0 30px 70px rgba(0, 0, 0, .55); }
    .eyebrow { margin: 0 0 12px; font: 400 14px/1 var(--wt); letter-spacing: .18em; text-transform: uppercase; color: var(--gold); }
    h1 { margin: 0; font: 400 clamp(34px, 5vw, 60px)/1.05 var(--wt); color: var(--gold-hi); text-wrap: balance; }
    .lead { max-width: 36em; margin: 16px auto 0; font-size: 18px; color: #d9ccb0; text-wrap: pretty; }
    .cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px 24px; margin-top: 24px; }
    .note { margin: 16px 0 0; font-size: 14px; color: var(--gw-mute); }

    /* отряд легионеров: человечки игры во всех стилях каналов, к низу - тень */
    .crowd { position: relative; z-index: 1; height: clamp(100px, 17svh, 180px); margin-top: calc(-1 * clamp(40px, 6svh, 70px)); overflow: hidden;
      pointer-events: none; animation: march 1.2s var(--ease) .3s both; }
    .crowd img { position: absolute; left: 50%; bottom: 0; width: max(100%, 1200px); height: auto; translate: -50% 0; }
    .crowd::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(13, 11, 9, .7), rgba(13, 11, 9, 0) 45%); }
    @keyframes march { from { opacity: 0; transform: translateY(30px); } }

    /* искры от зарева: летят вверх и гаснут (параметры - CSSOM при первой отрисовке) */
    .embers { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
    .embers i { position: absolute; bottom: -10px; left: var(--x); width: var(--z, 3px); height: var(--z, 3px); border-radius: 50%;
      background: #ffb04a; box-shadow: 0 0 6px 2px rgba(255, 120, 40, .6); opacity: 0; animation: ember var(--d, 9s) linear var(--w, 0s) infinite; }
    @keyframes ember {
      0% { opacity: 0; transform: translate(0, 0); }
      10% { opacity: .9; }
      70% { opacity: .5; }
      100% { opacity: 0; transform: translate(var(--dx, 30px), -70svh); }
    }

    .foot { position: relative; z-index: 3; display: flex; gap: 24px; align-items: center; padding: 12px 24px; background: var(--bg);
      border-top: 1px solid #241f18; font-size: 14px; color: var(--gw-mute); }
    .foot .v { margin-left: auto; }

    /* невысокий экран (ноутбук 1440×900): окно компактнее - великану больше места */
    @media (max-height: 980px) and (min-width: 561px) {
      :host { --zw: clamp(240px, calc((100svh - 540px) / .98), 540px); }
      .win { padding: 24px 40px 16px; }
      h1 { font-size: clamp(32px, 4.2vw, 50px); }
      .lead { margin-top: 12px; font-size: 17px; }
      .cta { margin-top: 16px; }
      .btn.big { min-height: 52px; }
      .note { margin-top: 12px; }
      .crowd { height: clamp(90px, 14svh, 130px); }
    }
    @media (max-width: 900px) {
      .seal { width: calc(var(--zw) * .28); }
      .say { left: auto; right: 0; max-width: 210px; }
      .say p { font-size: 15px; }
      .say p::before, .say p::after { display: none; }
    }
    @media (max-width: 560px) {
      :host { --zw: clamp(190px, 60vw, 260px);   /* 03.12: строка лендинга длиннее - великан чуть меньше */ }
      .seal { display: none; }
      .top { padding: 12px 16px; }
      .brand b { font-size: 18px; }
      .top .btn { padding: 8px 16px; }
      .stage { width: calc(100% - 24px); }
      .say { top: calc(var(--zw) * .55); right: -6px; max-width: 150px; }
      .say b { font-size: 11px; }
      .say p { font-size: 13px; padding: 12px 12px 8px; min-height: 0; }
      .win { padding: 24px 16px 16px; }
      .lead { font-size: 15px; }
      .cta .btn { width: 100%; }
      .foot { padding: 12px 16px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; transition: none !important; }
      .embers { display: none; }
    }
  `];#n=new k(this);#l=new C(this,{ms:()=>this.#x(),bg:this.#n,tick:()=>{this.#c()}});#s=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;#o=0;#e=Date.now()+K;#r=this.#s?1/0:Date.now()+Y();#a=!1;#p="dev";constructor(){super(),this.login="",this.line=y[0],this.out=!1}get ticking(){return this.#l.running}connectedCallback(){super.connectedCallback(),this.#p=document.querySelector('meta[name="legion-version"]')?.getAttribute("content")??"dev"}firstUpdated(){let t=5,e=()=>(t=t*16807%2147483647,t/2147483647);for(let r of this.renderRoot.querySelectorAll(".embers i"))r.style.setProperty("--x",`${8+Math.floor(e()*85)}%`),r.style.setProperty("--d",`${(7+e()*6).toFixed(1)}s`),r.style.setProperty("--w",`-${(e()*12).toFixed(1)}s`),r.style.setProperty("--dx",`${Math.round(e()*120-60)}px`),r.style.setProperty("--z",`${[2,3,3,4][Math.floor(e()*4)]}px`)}#x(){return Math.min(this.#e,this.#r)-Date.now()}#c(){let t=Date.now();t>=this.#e&&this.#d(),!(t<this.#r)&&(this.#r=t+Y(),this.#a||this.gesture(this.#g()))}#d(){let t;do t=Math.floor(Math.random()*y.length);while(t===this.#o);this.#o=t,this.say(y[t])}say(t){if(this.#e=Date.now()+K,this.#s){this.line=t;return}this.out=!0,A(350).then(()=>{this.line=t,this.out=!1})}#g(){let t=Math.random();return t<.22?"mask":t<.47?"look":t<.62?"laugh":t<.82?"loom":"breathe"}#t(t){return this.renderRoot.querySelector(t)}#i(){return this.#t(".giant").clientWidth/p.scene}async gesture(t){if(this.#a)return;if(t==="mask"){await this.#h();return}let[e,r]=lt[t](),l=this.#i(),s=e.map(o=>({...o,transform:String(o.transform).replace(/(-?[\d.]+)px/g,(f,b)=>`${(+b*3*l).toFixed(1)}px`)}));t==="laugh"&&Math.random()<.5&&this.say(_(V)),this.#a=!0;try{await this.#t(".gbody").animate(s,{duration:r*1.3,easing:"ease-in-out"}).finished}finally{this.#a=!1}}async#h(){this.#a=!0;try{let t=this.#i(),e=p.k*t,r=this.#t(".gbody"),l=this.#t(".m-under"),s=this.#t(".m-piece"),o=this.#t(".hand-pt"),f=this.#t(".hand-clip"),b=`translate(${(-1.2*e).toFixed(1)}px,${(4*e).toFixed(1)}px) rotate(-7deg)`;f.style.height=`${this.#t(".win").getBoundingClientRect().bottom-6-r.getBoundingClientRect().top}px`,f.style.setProperty("--ht",`${this.#t(".g-orig").clientHeight}px`);let x=(u,N)=>`translate(${(u*t).toFixed(1)}px,${(N*t).toFixed(1)}px)`;l.style.opacity="1",await s.animate([{transform:"none"},{transform:`translate(0,${e.toFixed(1)}px) rotate(-2deg)`,offset:.3},{transform:"none",offset:.45},{transform:b}],{duration:520,fill:"forwards",easing:"ease-in"}).finished,Math.random()<.6&&this.say(_(M)),await A(500),o.style.opacity="1",await o.animate([{transform:x(0,620)},{transform:x(0,0)}],{duration:700,fill:"forwards",easing:"cubic-bezier(.2,.8,.3,1)"}).finished,o.animate([{transform:x(0,0)},{transform:x(4,-26)},{transform:x(0,-8)}],{duration:380,fill:"forwards",easing:"ease-out"}),await s.animate([{transform:b},{transform:"none"}],{duration:380,fill:"forwards",easing:"ease-out"}).finished,l.style.opacity="0",await A(260),await o.animate([{transform:x(0,-8)},{transform:x(0,620)}],{duration:600,fill:"forwards",easing:"ease-in"}).finished,o.style.opacity="0"}finally{this.#a=!1}}render(){return w`<div class="page">
      <header class="top">
        <a class="brand" href="/" aria-label="Легион - на главную"><span class="mark" aria-hidden="true"></span><b>Легион</b></a>
        <a class="btn" href=${this.login}><svg viewBox="0 0 24 24" aria-hidden="true">${O}</svg>Войти</a>
      </header>
      <main class="stage" aria-labelledby="hero-h">
        <div class="seal l">${Q("sgl")}</div>
        <div class="seal r">${Q("sgr")}</div>
        <div class="float">
          <div class="giant" aria-hidden="true">
            <div class="gbody">
              <img class="g-orig" src=${R} width=${p.giantW} height=${p.giantH} alt="">
              <img class="m-under" src=${z} alt="">
              <img class="m-piece" src=${Z} alt="">
              <span class="glow"></span>
              <div class="hand-clip"><svg class="hand-pt" viewBox=${S} aria-hidden="true"><path d=${E}/></svg></div>
            </div>
          </div>
          <figure class="say" aria-label="Реплика Закхуэля">
            <b>Закхуэль</b>
            <p><span class="line ${this.out?"out":""}" aria-live="polite">${this.line}</span></p>
          </figure>
        </div>
        <section class="win">
          <p class="eyebrow">Легион не ждёт эфира</p>
          <h1 id="hero-h">Поход Легиона</h1>
          <p class="lead">Думал, без стримера можно отдохнуть? Твой герой так не думает: качайся, крепни и днём, и ночью. А когда стример выходит в эфир - отряд идёт туда, куда в одиночку лучше не соваться.</p>
          <div class="cta"><a class="btn big" href=${this.login}><svg viewBox="0 0 24 24" aria-hidden="true">${O}</svg>Войти через Twitch</a></div>
          <p class="note">Сейчас новая игра открыта только тестерам.</p>
        </section>
      </main>
      <div>
        <div class="crowd" aria-hidden="true"><img src=${W} alt=""></div>
        <footer class="foot">
          <a class="link" href="/game">Об игре</a>
          <a class="link" href="/legal/terms">Условия</a>
          <span class="v">версия ${this.#p}</span>
        </footer>
      </div>
      <div class="embers" aria-hidden="true">${Array.from({length:nt},()=>w`<i></i>`)}</div>
    </div>`}};customElements.define("lg-landing",I);export{I as LGLanding,K as LINE_MS};
