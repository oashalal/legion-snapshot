import"/next/a/chunk-SZOAWJK5.js";import{a as y,b as B,c as g}from"/next/a/chunk-OJDGST5B.js";import"/next/a/chunk-43IFA7A2.js";import"/next/a/chunk-INS56U2Q.js";import{b as N}from"/next/a/chunk-OO6LY3HL.js";import"/next/a/chunk-U7YGKJJ4.js";import{b as j,c as K}from"/next/a/chunk-QZW3RMCG.js";import"/next/a/chunk-JXSRAFQM.js";import{a as V}from"/next/a/chunk-JADYYG6Z.js";import"/next/a/chunk-7HRWHLTG.js";import{Ab as k,d as z,f as L,ia as x,ja as v,ka as u,la as C,ma as E,n as b,na as I,oa as O,pa as A,qa as q,r as S,ra as f,xb as D}from"/next/a/chunk-F3MCT6IU.js";import{b as T,c as n,d as c,f as l,i as m}from"/next/a/chunk-KU4QNH4I.js";import{c as R,e as M,g as P}from"/next/a/chunk-EM2DSG5S.js";R();M();P();var U=6e3,Y="(max-width: 640px)",F={game:c`<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>`,admin:c`<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>`,streamer:c`<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>`,guild:c`<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>`,fight:c`<path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M9.5 6.5L13 3h3v3l-3.5 3.5"/><path d="M5 14l4 4M7 17l-3 3M3 19l2 2"/>`},H=c`<path d="M15 7l-6.5 6.5a2 2 0 0 0 3 3L18 10a4 4 0 0 0-6-6l-6.5 6.5a6 6 0 0 0 9 9L20 14"/>`,Q=c`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`,W=c`<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>`,w=p=>n`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,_=class extends m{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},_page:{state:!0},_tab:{state:!0},_sel:{state:!0},_view:{state:!0},_narrow:{state:!0},_busy:{state:!0},_ask:{state:!0},_got:{state:!0},_toast:{state:!0},_fail:{state:!0},_items:{state:!0},_more:{state:!0}};static styles=[m.styles,T`
    :host { display: contents; }
    /* размер старого окна: до 1180×860, по экрану */
    lg-window { --lg-win-w: 1180px; --lg-win-h: min(860px, calc(100dvh - 32px)); --lg-win-head-line: 2px dashed var(--gw-sep);
      --lg-win-head-inset: 18px; --lg-win-head-pad: 12px 0 8px; --lg-win-head-gap: 0; --lg-win-title-align: baseline; }
    .cnt { align-self: baseline; color: var(--gw-mute); font: 700 13.5px var(--gw-tx); }
    .body { box-sizing: border-box; display: flex; flex-direction: column; height: 100%; min-height: 0; }
    .mmain { flex: 1; min-height: 0; display: grid; grid-template-columns: 380px minmax(0, 1fr); gap: 14px; padding: 12px 0 0; }
    .mlist { min-height: 0; display: flex; flex-direction: column; gap: 8px; }
    /* 07.12: вкладки писем - ручки переключателей окна «Герой» (--gw-seg-*) */
    .mfl { display: flex; padding: var(--gw-seg-pad, 3px); gap: var(--gw-seg-gap, 3px); border-radius: var(--gw-rt); border: var(--gw-seg-bd, 2px solid var(--gw-line));
      background: var(--gw-seg-bg, var(--gw-soft)); overflow-x: auto; scrollbar-width: none; }
    .mfl button + button { box-shadow: var(--gw-seg-div, none); }
    .mfl button { flex: 1 1 auto; min-height: 34px; padding: 2px 6px; border: 0; border-radius: var(--gw-seg-r, calc(var(--gw-rt) * .8)); background: none; color: var(--gw-ink);
      font: var(--gw-mfl-font, var(--gw-btw, 400) 12.5px var(--gw-bt)); cursor: pointer; white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
    /* 07.12 (Легион «Храм»): разделы - плитки, как переключатели окна «Герой» (--gw-key, --gw-key-clip, регистр и разрядка вкладок, золото выбранной) */
    .mfl button { background: var(--gw-key, none); clip-path: var(--gw-key-clip, none); text-transform: var(--gw-tab-case, none); letter-spacing: var(--gw-tab-ls, normal); }
    .mfl button[aria-selected="true"] { background: var(--gw-sel-pat, none), var(--gw-post-sel, var(--gw-acc)); color: var(--gw-on-post-sel, var(--gw-on-acc));   /* 07.12: выбранное Почты - --gw-post-sel (Овощи - зелень), иначе акцент */
      box-shadow: inset 0 0 0 2px var(--gw-seg-sel-line, var(--gw-line)); }
    .nb { min-width: 17px; padding: 0 4px; border-radius: 99px; background: var(--gw-badge); color: var(--gw-on-badge); font: 800 10.5px/17px var(--gw-tx); text-align: center; }
    .mul { flex: 1; min-height: 0; overflow: auto; margin: 0; padding: 2px 6px 6px 2px; list-style: none; display: flex; flex-direction: column; gap: 6px; overscroll-behavior: contain; }
    .mit { position: relative; box-sizing: border-box; width: 100%; display: grid; grid-template-columns: 42px minmax(0, 1fr) auto; gap: 2px 10px; align-items: center;
      padding: 8px 10px; border-radius: var(--gw-rc); border: var(--gw-item-bd, 2px solid var(--gw-sep)); background: var(--gw-panel-pat, none), var(--gw-card); color: var(--gw-ink);
      text-align: left; cursor: pointer; font: 500 13px var(--gw-tx); }
    .mit:hover, .mit.new { border-color: var(--gw-line); }
    .mit.sel { border-color: var(--gw-line); box-shadow: 0 0 0 3px var(--gw-post-sel, var(--gw-acc)); }
    /* 07.12: метка нового письма - ручки стиля (Обезьяны: красная кнопка-гвоздик в углу); пусто - полоска слева */
    .mit.new::before { content: ''; position: absolute; left: var(--gw-new-x, -2px); top: var(--gw-new-y, 10px); bottom: var(--gw-new-b, 10px); width: var(--gw-new-w, 5px);
      height: var(--gw-new-h, auto); border-radius: var(--gw-new-r, 0 4px 4px 0); background: var(--gw-new, var(--gw-badge)); box-shadow: var(--gw-new-sh, none); }
    .av { grid-row: 1 / 3; display: grid; place-items: center; width: 42px; height: 42px; border-radius: var(--gw-av-r, 50%); border: 2px solid var(--gw-line); background: var(--kc);
      color: var(--gw-on-k); font: 900 18px var(--gw-hd); }
    .av svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    .k-game { --kc: var(--gw-k-game); } .k-admin { --kc: var(--gw-k-admin); } .k-streamer { --kc: var(--gw-k-streamer); } .k-guild { --kc: var(--gw-k-guild); }
    .k-player { --kc: var(--gw-k-player); } .k-fight { --kc: var(--gw-k-fight); }
    .fr { min-width: 0; display: flex; align-items: baseline; gap: 6px; }
    .fr b { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--gw-from-font, var(--gw-btw, 400) 14px var(--gw-bt)); }   /* 07.12 (Уга-Буги): шрифт отправителя - --gw-from-font */
    .fr small { flex: none; color: var(--gw-mute); font: 700 11px var(--gw-tx); text-transform: uppercase; letter-spacing: .03em; }
    .at { color: var(--gw-mute); font: 700 12px var(--gw-tx); white-space: nowrap; }
    .tt { grid-column: 2 / 4; min-width: 0; display: flex; align-items: center; gap: 6px; }
    .tt > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .mit.new .tt > span:first-child { font-weight: 800; }
    .mit:not(.new) .tt > span:first-child { color: var(--gw-mute); }
    /* 07.12: «вложение» - ручки «Ур.» окна «Герой» (Обезьяны: скотч), «забрано» - ручки «Скоро» (Обезьяны: пунктирная рамка) */
    .clip { flex: none; display: inline-flex; align-items: center; gap: 3px; margin-left: auto; padding: 0 7px; border-radius: 99px; background: var(--gw-pill, var(--gw-hi));
      color: var(--gw-on-pill, var(--gw-on-hi)); clip-path: var(--gw-pill-clip, none); rotate: var(--gw-pill-tilt, 0deg); font: 800 11px/19px var(--gw-tx); }
    .clip.done, .clip.busy { border: var(--gw-m-bd, 0); border-radius: var(--gw-m-r, 99px); background: var(--gw-m-bg, var(--gw-chip)); color: var(--gw-m-ink, var(--gw-ink));
      clip-path: none; rotate: 0deg; }
    .clip svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; }
    .mempty { margin: auto; padding: 30px 14px; text-align: center; color: var(--gw-mute); }
    .mempty.err { color: var(--gw-badtx); }
    .mmore { padding: 8px; text-align: center; color: var(--gw-mute); font: 700 12px var(--gw-tx); list-style: none; }
    .mbot { display: flex; justify-content: space-between; gap: 8px; padding: 2px 4px 0; border-top: var(--gw-mbot-line, 0); }
    .mlink { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 4px 6px; border: 0; border-radius: 8px; background: none; color: var(--gw-ink);
      font: 700 13.5px var(--gw-tx); cursor: pointer; transition: transform .08s ease-out; }
    .mlink svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    /* 08.12 (стример: «не понятно, что навёл или нажал»): доступная - подложка при наведении (--gw-mlink-hov, иначе акцент стиля на четверть) и текст цвета заголовка,
       нажатие (--gw-press, как у кнопок); недоступная - приглушена, без отклика */
    .mlink:not([aria-disabled="true"]):hover { background: var(--gw-mlink-hov, color-mix(in srgb, var(--gw-acc) 26%, transparent)); color: var(--gw-title); }
    .mlink:not([aria-disabled="true"]):active { transform: var(--gw-press); }
    .mlink[aria-disabled="true"] { color: var(--gw-mute); cursor: default; opacity: .75; }
    @media (prefers-reduced-motion: reduce) { .mlink { transition: none; } }
    /* письмо */
    /* 07.12: письмо - ручки отсеков окна «Герой» (рамка, узор, тень); клеймо на пустом месте - --gw-post-crest-a|b и печать x-seal */
    .mview { position: relative; min-height: 0; overflow: auto; padding: 16px 18px; border-radius: var(--gw-rc); border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line));
      background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: var(--gw-panel-sh, none); clip-path: var(--gw-panel-clip, none);   /* 07.12 (Уга-Буги): скол края */
      display: flex; flex-direction: column; gap: 12px; overscroll-behavior: contain; }
    .mback { display: none; }
    .lh { display: flex; gap: 12px; align-items: center; padding-bottom: var(--gw-lh-pb, 0); border-bottom: var(--gw-lh-line, 0); }
    .crest { position: absolute; left: 30px; bottom: 80px; z-index: 0; display: flex; align-items: center; gap: 26px; pointer-events: none; }
    .crest .lot { font: 400 26px/1 var(--gw-hd); letter-spacing: .12em; color: color-mix(in srgb, var(--gw-ink) 10%, transparent); rotate: -3deg; }
    .crest .lot::before { content: var(--gw-post-crest-a, none); }
    .crest .lot::after { content: var(--gw-post-crest-b, none); display: block; margin-top: 6px; font-size: 11px; letter-spacing: .3em; }
    .crest lg-icon { --lg-icon-w: var(--gw-seal-w, 112px); --lg-icon-h: var(--gw-seal-h, 112px); opacity: var(--gw-seal-op, .3); rotate: calc(var(--gw-seal-tilt, 12deg) * -1); }   /* 07.12 (Уга-Буги): ручки печати, как в «Герое» */
    @media (max-width: 899px) { .crest { display: none; } }
    .lh .av { width: 52px; height: 52px; font-size: 22px; flex: none; }
    .lh .av svg { width: 30px; height: 30px; }
    .lh h3 { margin: 0; font: var(--gw-hdw, 400) 21px/1.15 var(--gw-hd); color: var(--gw-title); overflow-wrap: anywhere; -webkit-text-stroke-width: var(--gw-hd-stroke, 0); }   /* 07.12 (Уга-Буги): обводка букв - --gw-hd-stroke */
    .lh h3:focus { outline: none; }
    .from { margin-top: 3px; color: var(--gw-mute); font-size: 13px; }
    .from b { color: var(--gw-ink); }
    .kch { display: inline-block; padding: 0 7px; margin-right: 4px; border-radius: 99px; background: var(--kc); color: var(--gw-on-k); border: 1.5px solid var(--gw-line);
      font: 800 11px/18px var(--gw-tx); text-transform: uppercase; }
    .term { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px; border: var(--gw-term-bd, 0); border-radius: var(--gw-term-r, 99px);
      background: var(--gw-chip); color: var(--gw-ink);
      font: 700 12.5px/22px var(--gw-tx); }
    .term.keep { background: var(--gw-hi); color: var(--gw-on-hi); }
    .lbody { font-size: 15px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
    .lbody .mute { color: var(--gw-mute); }
    .att { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px; border-radius: var(--gw-rc); border: var(--gw-att-bd, 2px dashed var(--gw-line));
      background: var(--gw-att, var(--gw-soft)); }
    .att.taken { border-style: solid; border-color: var(--gw-sep); }
    .att h4 { margin: 0; display: flex; align-items: center; gap: 8px; font: var(--gw-hdw, 400) 15px var(--gw-hd); color: var(--gw-title); }
    .att h4 span { margin-left: auto; font: 700 12.5px var(--gw-tx); color: var(--gw-mute); text-align: right; }
    .agrid { display: flex; flex-wrap: wrap; gap: 8px; }
    .ai { position: relative; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 4px; width: 92px; padding: 8px 6px 6px;
      border-radius: calc(var(--gw-rc) * .8); border: 2px solid var(--gw-line); background: var(--gw-slot, var(--gw-card)); box-shadow: var(--gw-slot-sh, none);
      color: var(--gw-ink); text-align: center; font: inherit; }
    button.ai { cursor: pointer; }
    button.ai:hover { box-shadow: 0 0 0 3px var(--gw-acc); }
    button.ai[aria-disabled="true"] { cursor: default; box-shadow: none; }
    .pic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 12px; background: var(--rb); box-shadow: inset 0 0 0 2px var(--rr); --lg-art-size: 46px; }
    /* рамка - цвет редкости (как в сумке окна «Герой»), фон - мягкий стиля */
    .ai { --rb: var(--gw-soft); --rr: var(--gw-r-common); }
    .r-uncommon { --rr: var(--gw-r-uncommon); } .r-rare { --rr: var(--gw-r-rare); } .r-epic { --rr: var(--gw-r-epic); } .r-legendary { --rr: var(--gw-r-legendary); }
    .r-coins { --rr: var(--gw-title); }
    .ai b { font: 700 11.5px/1.15 var(--gw-tx); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .ai small { color: var(--gw-mute); font: 700 10.5px/1.15 var(--gw-tx); }
    .q { position: absolute; top: 4px; right: 4px; min-width: 22px; padding: 0 5px; border-radius: 99px; clip-path: var(--gw-n-clip, none); background: var(--gw-n, var(--gw-toast));
      color: var(--gw-on-n, var(--gw-on-toast)); font: 800 11px/18px var(--gw-tx); }
    /* монеты письма - значками стиля (lg-coins, 05.12): золото, серебро, бронза рядом */
    .pic lg-coins { --lg-coin-size: 22px; --gw-coin-k: 1; justify-content: center; max-width: 52px; }   /* 11.12: плитка 52 px - две монеты в ряд; поправка стиля (--gw-coin-k, coins.ts) - нет: с ней по одной в ряд, плитка выше */
    .ai.r-coins { width: auto; min-width: 92px; max-width: 200px; }
    .ai.r-coins b { -webkit-line-clamp: 3; }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .row .btn { min-width: 160px; }
    .ok { display: inline-flex; align-items: center; gap: 6px; font-weight: 800; }
    .lacts { display: flex; gap: 8px; flex-wrap: wrap; margin-top: auto; padding-top: 6px; border-top: 2px dashed var(--gw-sep); }
    .lacts .btn { min-height: 42px; }
    .btn[aria-disabled="true"], .btn:disabled { opacity: .75; cursor: default; }
    .mul::-webkit-scrollbar, .mview::-webkit-scrollbar { width: 12px; }
    .mul::-webkit-scrollbar-track, .mview::-webkit-scrollbar-track { background: var(--gw-soft); border-radius: 99px; box-shadow: inset 0 0 0 2px var(--gw-sep); }
    .mul::-webkit-scrollbar-thumb, .mview::-webkit-scrollbar-thumb { background: var(--gw-acc); border: 2px solid var(--gw-line); border-radius: 99px; }
    button:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    /* окошки поверх окна: подтверждение и «Забрано!» */
    .mask { position: fixed; inset: 0; z-index: 110; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .45); }
    .mask.gotm { background: rgba(0, 0, 0, .55); }
    .box { box-sizing: border-box; width: min(420px, 100%); display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; border-radius: var(--gw-rc);
      border: 3px solid var(--gw-line); background: var(--gw-card); color: var(--gw-ink); box-shadow: 0 16px 40px rgba(0, 0, 0, .4); }
    .box > b { font: var(--gw-hdw, 400) 18px var(--gw-hd); color: var(--gw-title); }
    .box p { margin: 0; font-size: 14px; }
    .box .row { justify-content: flex-end; }
    .box .btn { min-height: 42px; min-width: 0; }
    .box.got { position: relative; overflow: hidden; width: min(380px, 100%); gap: 8px; padding: 14px 16px; align-items: center; text-align: center; animation: gbox .35s cubic-bezier(.2, 1.4, .4, 1) backwards; }
    .box.got > :not(.rays) { position: relative; }   /* лучи - позади, не в потоке (иначе окно выше на их размер) */
    .rays { position: absolute; left: 50%; top: 34px; width: 300px; height: 300px; margin: -150px 0 0 -150px; border-radius: 50%; pointer-events: none;
      background: repeating-conic-gradient(from 0deg, var(--gw-rays) 0 10deg, transparent 10deg 24deg); animation: grays 14s linear infinite; opacity: .9; }
    .box.got > b { font-size: 24px; line-height: 1.1; animation: gtitle .5s .1s cubic-bezier(.2, 1.6, .4, 1) backwards; }
    .box.got p { color: var(--gw-mute); font-size: 13px; }
    .ggrid { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0; }
    .ggrid .ai { width: 80px; padding: 6px 4px 5px; }
    .ggrid .ai { animation: gpop .45s cubic-bezier(.2, 1.5, .4, 1) backwards; }
    .ggrid .ai:nth-child(2) { animation-delay: .37s; } .ggrid .ai:nth-child(3) { animation-delay: .49s; } .ggrid .ai:nth-child(4) { animation-delay: .61s; }
    .ggrid .ai:nth-child(n+5) { animation-delay: .73s; } .ggrid .ai:first-child { animation-delay: .25s; }
    .box.got .gleft { color: var(--gw-badtx); font-weight: 700; }
    .box.got .row { justify-content: center; }
    .box.got .btn { min-width: 140px; min-height: 38px; }
    @keyframes gbox { from { opacity: 0; transform: scale(.7); } }
    @keyframes gtitle { from { opacity: 0; transform: translateY(-14px) scale(.6); } }
    @keyframes gpop { from { opacity: 0; transform: translateY(16px) scale(.4) rotate(-8deg); } }
    @keyframes grays { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .box.got, .box.got *, .rays { animation: none !important; } }
    /* телефон: список и письмо по очереди */
    @media (max-width: 640px) {
      .mmain { grid-template-columns: minmax(0, 1fr); padding: 8px 0; }
      .mmain.view .mlist { display: none; }
      .mmain:not(.view) .mview { display: none; }
      .mview { padding: 12px; border-width: 2px; }
      .mback { display: inline-flex; align-self: flex-start; }
      .lh h3 { font-size: 18px; }
      .ai { width: calc(33.3% - 6px); }
      .att h4 span { display: none; }
      .lacts .btn { flex: 1; }
      .mfl button { padding: 2px 4px; gap: 3px; min-width: 0; font-size: 12px; }
      .mlink { font-size: 13px; }
    }
  `];#a=null;#e=null;#o=null;#i=null;#c=0;#s=0;#l=!1;constructor(){super(),this.open=!1,this.ch="",this._page=null,this._tab="system",this._sel=null,this._view="list",this._narrow=!1,this._busy=[],this._ask=null,this._got=null,this._toast=null,this._fail=null,this._items=null,this._more=!1}#x=new S(this);#p=()=>{this._narrow=!!this.#a?.matches};#g=t=>{if(!(t.key!=="Escape"||!this.open)){if(this._got){t.stopPropagation(),this._got=null;return}if(this._ask){t.stopPropagation(),this.#n(!1);return}this._narrow&&this._view==="view"&&(t.stopPropagation(),this._view="list")}};connectedCallback(){super.connectedCallback(),this.#a=matchMedia(Y),this.#a.addEventListener("change",this.#p),this.#p(),document.addEventListener("keydown",this.#g,!0),this._items||j().then(t=>{t&&(this._items=t)})}disconnectedCallback(){this.#a?.removeEventListener("change",this.#p),document.removeEventListener("keydown",this.#g,!0),this.#e?.disconnect(),this.#e=null,this.#o=null,this.#i=null,super.disconnectedCallback()}willUpdate(t){if(super.willUpdate(t),!this.open){this.#l=!1;return}!this.#l&&this.ch&&(this.#l=!0,this.#r(null))}updated(t){super.updated(t);let e=this.renderRoot.querySelector(".mmore"),i=this.renderRoot.querySelector(".mul");i!==this.#o&&(this.#e?.disconnect(),this.#e=i?new IntersectionObserver(r=>{r.some(s=>s.isIntersecting)&&this.#v()},{root:i,rootMargin:"0px 0px 160px 0px"}):null,this.#o=i,this.#i=null),e!==this.#i&&(this.#i&&this.#e?.unobserve(this.#i),e&&this.#e?.observe(e),this.#i=e)}async#r(t,e=!1){let i=++this.#s;t&&(this._tab=t);let r=await k(this.ch,t,null);if(i!==this.#s)return;if(r==="down"||"slow"in r){this._fail=r==="down"?"down":"slow";return}this._fail=null,this._page=r,this._tab=r.tab;let s=e&&this._sel!==null&&r.letters.some(o=>o.id===this._sel)?this._sel:null;this._sel=s,s===null&&!this._narrow&&r.letters[0]&&this.#d(r.letters[0],!1)}async#v(){let t=this._page;if(!t?.more||this._more)return;let e=t.letters[t.letters.length-1];if(!e)return;this._more=!0;let i=this.#s,r=this._tab,s=await k(this.ch,r,e.id);if(this._more=!1,i!==this.#s||this._page!==t)return;if(s==="down"||"slow"in s){this.#t(s==="down"?"Письма не загрузились - прокрути ещё раз":"Слишком часто - подожди немного",!0);return}let o=new Set(t.letters.map(a=>a.id));this._page={...t,letters:[...t.letters,...s.letters.filter(a=>!o.has(a.id))],more:s.more,unread:s.unread,total:s.total}}#d(t,e=!0){if(this._sel=t.id,e&&(this._view="view"),this.updateComplete.then(()=>{let r=this.renderRoot.querySelector(".mview");r&&(r.scrollTop=0),e&&this._narrow&&this.renderRoot.querySelector(".lh h3")?.focus({preventScroll:!0})}),t.read)return;this.#h(t.id,{read:!0});let i=this._page;i&&(this._page={...i,unread:{...i.unread,[this._tab]:Math.max(0,i.unread[this._tab]-1)}}),D(this.ch,"postRead",{letter:t.id},B("read"))}#h(t,e){let i=this._page;i&&(this._page={...i,letters:i.letters.map(r=>r.id===t?{...r,...e}:r)})}#t(t,e=!1){let i=++this.#c;this._toast={text:t,bad:e},V(U).then(()=>{this.#c===i&&(this._toast=null)})}#u(t){return new Promise(e=>{this._ask?.res(!1),this._ask={...t,res:e}})}#n(t){let e=this._ask;this._ask=null,e?.res(t)}async#w(t,e){if(this._busy.includes(t.id))return;this._busy=[...this._busy,t.id];let i=await g(this.ch,"take",{letter:t.id,...e!==void 0?{id:e}:{}});if(this._busy=this._busy.filter(d=>d!==t.id),i==="down"){this.#t("Шлюз не ответил - попробуй ещё раз",!0);return}if(!i.ok){this.#t(i.error,!0);return}if(i.reply===null){await this.#r(this._tab,!0),this.#t(y);return}let r=G(i.reply),s=new Set(r.map(d=>d.id)),o=this._page?.letters.find(d=>d.id===t.id)??t,a=o.items.filter(d=>!s.has(d.id));this.#h(t.id,{items:a,took:!a.length,read:!0}),this._got={letters:1,items:f(r),left:a.length?1:0,why:""}}async#f(){let t=this._tab,e=await g(this.ch,"takeAll",{tab:t});if(e==="down"){this.#t("Шлюз не ответил - попробуй ещё раз",!0);return}if(!e.ok){this.#t(e.error,!0);return}if(e.reply===null){await this.#r(t,!0),this.#t(y);return}let i=$(e.reply),r=h(i.letters),s=h(i.left),o=typeof i.why=="string"?i.why:"";if(await this.#r(t,!0),r){this._got={letters:r,items:f(G(e.reply)),left:s,why:o};return}this.#t(s?`Места нет - вложения ждут в письмах${o?`: ${o}`:""}`:"Забирать нечего - письма вкладки прочитаны",!!s)}async#k(t){if(t.items.length){this.#t("Сначала забери вложение");return}if(!await this.#u({title:"Удалить письмо?",text:`«${t.title}» - восстановить не получится.`,ok:"Удалить"}))return;this._busy=[...this._busy,t.id];let e=await g(this.ch,"postDel",{letter:t.id});if(this._busy=this._busy.filter(a=>a!==t.id),e==="down"){this.#t("Шлюз не ответил - попробуй ещё раз",!0);return}if(!e.ok){this.#t(e.error,!0);return}let i=this._page;if(!i)return;let r=i.letters.findIndex(a=>a.id===t.id),s=i.letters.filter(a=>a.id!==t.id);this._page={...i,letters:s,total:Math.max(0,i.total-1)},this._sel=null,this._view="list",this.#t("Письмо удалено");let o=s[Math.min(Math.max(0,r),s.length-1)];o&&!this._narrow&&this.#d(o,!1)}async#y(){let t=this._page,e=t?.letters??[],i=e.filter(a=>a.read&&!a.items.length),r=e.filter(a=>a.read&&a.items.length).length;if(!i.length&&!t?.more){this.#t(r?"Прочитанные письма с вложением не удаляются - сначала забери":"Прочитанных писем во вкладке нет");return}let s=t?.more?"все прочитанные письма":`${i.length} ${u(i.length,"письмо","письма","писем")}`;if(!await this.#u({title:`Удалить прочитанное: ${s}?`,text:`Вкладка «${x[this._tab]}». Восстановить не получится. Письма с незабранным вложением останутся.`,ok:"Удалить"}))return;let o=await g(this.ch,"postDelRead",{tab:this._tab});if(o==="down"){this.#t("Шлюз не ответил - попробуй ещё раз",!0);return}if(!o.ok){this.#t(o.error,!0);return}this._sel=null,this._view="list",await this.#r(this._tab),this.#t("Прочитанные письма удалены")}#m(t,e){let i=F[t];return n`<span class=${`av k-${t}`} aria-hidden="true">${i?w(i):e.slice(0,1).toUpperCase()||"?"}</span>`}#_(t){let e=t.id===this._sel,i=O(t,this._busy.includes(t.id));return n`<li><button type="button" class=${`mit${e?" sel":""}${t.read?"":" new"}`} aria-current=${e?"true":l} data-id=${t.id}
        @click=${()=>{this.#d(t)}}>
      ${this.#m(t.kind,t.from)}<span class="fr"><b>${t.from}</b><small>${v[t.kind]}</small></span><span class="at">${C(t.at)}</span>
      <span class="tt"><span>${t.read?l:n`<span class="sr">Не прочитано: </span>`}${t.title}</span>
        ${i?n`<span class=${`clip ${i.cls}`}>${w(H)}${i.text}</span>`:l}</span>
    </button></li>`}#$(){let t=this._page,e=t?.letters??[],i=t?.unread,r=!!i?.[this._tab]||e.some(a=>a.items.length>0),s=e.some(a=>a.read&&!a.items.length)||!!t?.more,o=t?e.length?n`<ul class="mul" aria-label="Письма">${e.map(a=>this.#_(a))}${t.more?n`<li class="mmore" aria-hidden="true">${this._more?"Загружаем ещё":""}</li>`:l}</ul>`:n`<p class="mempty">${A(this._tab)}</p>`:n`<p class=${`mempty${this._fail?" err":""}`}>${this.#R()??"Загружаем письма"}</p>`;return n`<nav class="mlist" aria-label="Письма">
      <div class="mfl" data-tail role="tablist" aria-label="Разделы почты">${b.map(a=>{let d=i?.[a]??0;return n`<button type="button" role="tab" aria-selected=${a===this._tab?"true":"false"} data-tab=${a}
          @click=${()=>{a!==this._tab&&(this._sel=null,this._view="list",this.#r(a))}}>${x[a]}${d?n`<span class="nb" aria-label=${`новых ${d}`}>${d}</span>`:l}</button>`})}</div>
      ${o}
      <div class="mbot">
        <button type="button" class="mlink" data-takeall aria-disabled=${r?"false":"true"} @click=${()=>{r?this.#f():this.#t("Забирать нечего - всё уже у тебя")}}>${w(Q)}Забрать всё</button>
        <button type="button" class="mlink" data-delread aria-disabled=${s?"false":"true"} @click=${()=>{this.#y()}}>${w(W)}Удалить прочитанное</button>
      </div>
    </nav>`}#R(){return this._fail==="down"?"Почта не загрузилась - закрой окно и открой ещё раз":this._fail==="slow"?"Слишком много запросов - подожди немного":null}#b(t,e){let i=K(e.item),r=i?.name??e.item,s=L(i?.rarity),o=`${r}${e.enh>0?` +${e.enh}`:""} - ${z[s].toLowerCase()}`,a=n`<span class="pic"><lg-item-art item=${e.item} size="46" .enh=${e.enh}></lg-item-art></span><b>${r}</b>${e.n>1?n`<span class="q">×${e.n}</span>`:l}`;if(!t||!("id"in e))return n`<span class=${`ai r-${s}`} title=${o}>${a}</span>`;let d=this._busy.includes(t.id);return n`<button type="button" class=${`ai r-${s}`} title=${`${o}. Нажми - забрать`} data-item=${e.id} aria-disabled=${d?"true":"false"}
      @click=${()=>{d||this.#w(t,e.id)}}>${a}</button>`}#M(t){let e=`${t} ${t%10===1&&t%100!==11?"жетон":t%10>=2&&t%10<=4&&(t%100<10||t%100>=20)?"жетона":"жетонов"} навыков`;return n`<span class="ai r-coins" title=${`${e} - уже у героя`}><span class="pic"><lg-icon set="hero" name="token"></lg-icon></span><b>${e}</b><small>у героя</small></span>`}#P(t){let e=N(t,this.#x.style);return n`<span class="ai r-coins" title=${`${e} - уже в кошельке`}><span class="pic"><lg-coins icons .n=${t}></lg-coins></span>
      <b>${e}</b><small>в кошельке</small></span>`}#T(){let t=this._page?.letters.find(a=>a.id===this._sel)??null,e=n`<button type="button" class="btn ghost mback" @click=${()=>{this._view="list"}}>← Письма</button>`;if(!t)return n`<p class="mempty">${this._page?.letters.length?"Выбери письмо слева.":"Писем нет."}</p>`;let i=I(t),r=this._busy.includes(t.id),s=t.items.length>0,o=s||t.took||t.coins>0||t.tokens>0?n`<div class=${`att${s?"":" taken"}`}>
        <h4>Вложение<span>${s?t.items.length>1?"всё влезет в сумку - заберётся всё, иначе - нажатая вещь":"вещь - в сумку":t.took?"уже у тебя":t.coins>0?"монеты - уже в кошельке":"жетоны - уже у героя"}</span></h4>
        <div class="agrid">${t.coins>0?this.#P(t.coins):l}${t.tokens>0?this.#M(t.tokens):l}${t.items.map(a=>this.#b(t,a))}</div>
        ${s?n`<div class="row">${r?n`<button type="button" class="btn" disabled>Забирается…</button>`:n`<button type="button" class="btn" data-take @click=${()=>{this.#w(t)}}>Забрать</button>`}</div>`:t.took?n`<div class="row"><span class="ok">✓ Забрано</span></div>`:l}
      </div>`:l;return n`${e}
      <div class="lh">${this.#m(t.kind,t.from)}<div><h3 tabindex="-1">${t.title}</h3>
        <div class="from"><span class=${`kch k-${t.kind}`}>${v[t.kind]}</span><b>${t.from}</b> · ${E(t.at)}</div></div></div>
      <span class=${`term${i.keep?" keep":""}`}>${i.text}</span>
      <div class="lbody">${t.text??n`<span class="mute">без текста</span>`}</div>
      ${o}
      <div class="crest" aria-hidden="true"><lg-icon set="hero" name="x-seal"></lg-icon><span class="lot"></span></div>
      <div class="lacts"><button type="button" class="btn ghost" data-del aria-disabled=${s||r?"true":"false"} title=${s?"Сначала забери вложение":l}
        @click=${()=>{r||this.#k(t)}}>Удалить</button></div>`}#z(){let t=this._ask;return t?n`<div class="mask" @click=${e=>{e.target===e.currentTarget&&this.#n(!1)}}>
      <div class="box" role="alertdialog" aria-modal="true" aria-label=${t.title}><b>${t.title}</b><p>${t.text}</p>
        <div class="row"><button type="button" class="btn ghost" @click=${()=>{this.#n(!1)}}>Отмена</button>
          <button type="button" class="btn bad" data-ask-ok @click=${()=>{this.#n(!0)}}>${t.ok}</button></div></div></div>`:l}#L(){let t=this._got;if(!t)return l;let e=()=>{this._got=null};return n`<div class="mask gotm" @click=${i=>{i.target===i.currentTarget&&e()}}>
      <div class="box got" role="alertdialog" aria-modal="true" aria-label="Забрано"><span class="rays" aria-hidden="true"></span>
        <b>Забрано!</b><p>${t.letters} ${u(t.letters,"письмо","письма","писем")} · вещи - в сумке</p>
        <div class="ggrid">${t.items.map(i=>this.#b(null,i))}</div>
        ${t.left?n`<p class="gleft">Не влезло: ${t.left} ${u(t.left,"письмо с вещами ждёт","письма с вещами ждут","писем с вещами ждут")}${t.why?` - ${t.why}`:""}</p>`:l}
        <div class="row"><button type="button" class="btn" data-got-ok @click=${e}>Отлично</button></div></div></div>`}render(){let t=this._page,e=t?b.reduce((i,r)=>i+t.unread[r],0):0;return n`<lg-window ?open=${this.open} heading="Почта" @lg-close=${()=>{this._got=null,this._ask=null}}>
        ${t?n`<span slot="head" class="cnt">${q(t.total,t.max,e)}</span>`:l}
        <div class="body"><div class=${`mmain${this._view==="view"?" view":""}`}>${this.#$()}<section class="mview" aria-live="polite">${this.#T()}</section></div></div>
        ${this._toast?n`<p class=${`toast${this._toast.bad?" bad":""}`} role="alert">${this._toast.text}</p>`:l}
      </lg-window>${this.#z()}${this.#L()}`}},$=p=>p&&typeof p=="object"&&!Array.isArray(p)?p:{},h=p=>typeof p=="number"&&Number.isSafeInteger(p)&&p>0?p:0;function G(p){let t=$(p).got;return Array.isArray(t)?t.flatMap(e=>{let i=$(e);return typeof i.item=="string"?[{id:h(i.id),item:i.item,enh:h(i.enh),n:Math.max(1,h(i.n))}]:[]}):[]}customElements.get("lg-post-window")||customElements.define("lg-post-window",_);export{_ as LGPostWindow};
