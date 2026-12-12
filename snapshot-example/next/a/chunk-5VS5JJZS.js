import{b as i}from"/next/a/chunk-KU4QNH4I.js";import{c as r,e,g as a}from"/next/a/chunk-EM2DSG5S.js";r();e();a();var g=i`
  :host { display: contents; }
  /* размер - как окно «Почта»: до 1180×860, по экрану */
  /* 05.12 (правка стримера: внизу много пустоты): высота - по содержимому, не выше экрана (длинное - прокрутка внутри окна) */
  lg-window { --lg-win-w: 1180px; --lg-win-h: auto; --lg-win-head-line: 2px dashed var(--gw-sep);
    --lg-win-head-inset: 18px; --lg-win-head-pad: 12px 0 8px; --lg-win-head-gap: 0; --lg-win-title-align: baseline; }
  .body { box-sizing: border-box; height: 100%; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 12px 6px 8px 0; overscroll-behavior: contain; }
  .body::-webkit-scrollbar, .pane::-webkit-scrollbar { width: 12px; }
  .body::-webkit-scrollbar-track, .pane::-webkit-scrollbar-track { background: var(--gw-soft); border-radius: 99px; box-shadow: inset 0 0 0 2px var(--gw-sep); }
  .body::-webkit-scrollbar-thumb, .pane::-webkit-scrollbar-thumb { background: var(--gw-acc); border: 2px solid var(--gw-line); border-radius: 99px; }
  h3 { margin: 14px 0 8px; font: var(--gw-hdw, 400) 18px var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }   /* 07.12 (Уга-Буги): обводка букв - --gw-hd-stroke */
  p { margin: 0; }
  .note { color: var(--gw-mute); font-size: 14px; line-height: 1.4; }
  .note.sm { font-size: 12.5px; }
  .warn { padding: 6px 10px; border-radius: var(--gw-rt); background: var(--gw-warn); color: var(--gw-on-warn); font-weight: 700; font-size: 13.5px; }
  .empty { margin: auto; padding: 30px 14px; text-align: center; color: var(--gw-mute); }
  .empty.err { color: var(--gw-badtx); }
  .tg { font: 15px var(--gw-bt); color: var(--gw-tag); letter-spacing: .02em; }
  .emb { --lg-icon-size: 40px; flex: none; }
  .btn[aria-disabled="true"], .btn:disabled { opacity: .7; cursor: default; }
  button:focus-visible, input:focus-visible, textarea:focus-visible, [tabindex]:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
  input, textarea { box-sizing: border-box; min-height: 40px; padding: 6px 10px; border-radius: var(--gw-rt); border: 3px solid var(--gw-line); background: var(--gw-in);
    color: var(--gw-on-in); font: 15px var(--gw-tx); }
  textarea { display: block; width: 100%; min-height: 76px; resize: vertical; }
  label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 700; }
  .chk { flex-direction: row; align-items: center; gap: 8px; font-weight: 600; }
  .chk input { min-height: 0; width: 20px; height: 20px; accent-color: var(--gw-acc); }
  .row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .col { display: flex; flex-direction: column; gap: 8px; }
  /* 07.12: «скоро» - ручки «Скоро» окна «Герой» (Обезьяны: пунктирная рамка, трафарет) */
  .soon { display: inline-block; padding: 0 7px; border: var(--gw-m-bd, 0); border-radius: var(--gw-m-r, 99px); background: var(--gw-m-bg, var(--gw-chip)); color: var(--gw-m-ink, var(--gw-ink));
    font: 800 10.5px/18px var(--gw-tx); text-transform: uppercase; letter-spacing: .03em; }
  .badge { min-width: 18px; padding: 0 5px; border-radius: 99px; background: var(--gw-badge); color: var(--gw-on-badge); font: 800 11px/18px var(--gw-tx); text-align: center; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  /* ---------- без гильдии: приглашения, поиск, список, создать ---------- */
  .pick { max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 8px; }
  .invs, .glist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .inv { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 8px 10px; border-radius: var(--gw-rc);
    border: 3px solid var(--gw-ann-line); background: var(--gw-ann); color: var(--gw-on-ann); }
  .inv .who { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .inv small { color: var(--gw-ann-mute); }
  .acts { display: flex; gap: 6px; flex-wrap: wrap; }
  .mini { min-height: 34px; padding: 2px 12px; font-size: 13.5px; }
  .search { display: flex; gap: 8px; margin-top: 6px; }
  .search input { flex: 1 1 auto; min-width: 0; }
  .gr { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: var(--gw-rc); border: 2px solid var(--gw-line); background: var(--gw-card); color: var(--gw-ink); }
  .gr.full { opacity: .8; }
  .gn { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 2px 4px; border: 0; border-radius: var(--gw-rt);
    background: none; color: inherit; text-align: left; cursor: pointer; font: inherit; }
  .gn:hover b { text-decoration: underline; text-underline-offset: 3px; }
  .gn b { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--gw-btw, 400) 15.5px var(--gw-bt); }
  .gn small { color: var(--gw-mute); font-size: 12.5px; }
  .tagc { flex: none; padding: 2px 8px; border-radius: var(--gw-rt); background: var(--gw-chip); color: var(--gw-ink); font-size: 12.5px; font-weight: 700; }
  .more { align-self: center; min-width: 200px; }
  .newg { box-sizing: border-box; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; margin-top: 12px; padding: 12px; border-radius: var(--gw-rc); border: 2px dashed var(--gw-line); background: var(--gw-soft); }
  .newg .btn, .btn.price { box-sizing: border-box; max-width: 100%; display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 8px; }
  .newg lg-coins, .price lg-coins { --lg-coin-size: 18px; }

  /* ---------- знамя (bannerHtml) ---------- */
  /* 07.12: знамя, плитки Главной и объявление - ручки отсеков окна «Герой» (рамка, узор, тень, гвозди, скотч над знаменем - --gw-sec-deco) */
  .banner { position: relative; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 0; padding: 14px 12px; border-radius: var(--gw-rc);
    border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line)); background: var(--gw-panel-pat, none), var(--gw-card); color: var(--gw-ink); text-align: center;
    box-shadow: var(--gw-panel-sh, var(--gw-bsh)); clip-path: var(--gw-panel-clip, none); }   /* 07.12 (Уга-Буги): скол края - --gw-panel-clip (и у плиток Главной) */
  .banner::after, .gb::after, .annb::after { content: ""; position: absolute; inset: calc(var(--gw-panel-bw, 3px) * -1); border-radius: inherit; background: var(--gw-panel-frame, none); pointer-events: none; }
  .banner > .deco { display: var(--gw-sec-deco, none); position: absolute; top: calc(var(--gw-deco-y, -18px) + 8px);   /* тело окна прокручивается - выше не видно */
    z-index: 2; --lg-icon-w: var(--gw-deco-w, 44px); --lg-icon-h: var(--gw-deco-h, 32px); pointer-events: none; }
  .banner > .deco.l { left: 14px; rotate: var(--gw-deco-tilt, 0deg); }
  .banner > .deco.r { right: 14px; transform: scaleX(-1); rotate: calc(var(--gw-deco-tilt, 0deg) * -1); }
  .banner .emb { --lg-icon-size: 112px; }
  .bn { width: 100%; display: flex; flex-direction: column; gap: 6px; }
  .bn h2 { margin: 0; font: var(--gw-hdw, 400) var(--gw-h2, 24px)/1.15 var(--gw-hd); color: var(--gw-title); overflow-wrap: anywhere; -webkit-text-stroke-width: var(--gw-hd-stroke, 0); }
  .lvl-t { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 13px; }
  .lvl-t b { font: var(--gw-btw, 400) 15px var(--gw-bt); }
  .lvl-t span { color: var(--gw-mute); font-weight: 700; }
  /* 07.12 (Уга-Буги): высота и маска шкалы опыта - ручки шкал окна «Герой» (--gw-bar-h, --gw-bar-mask: отметины «счёт дней») */
  .xp { height: var(--gw-bar-h, 14px); -webkit-mask: var(--gw-bar-mask, none); mask: var(--gw-bar-mask, none); border-radius: var(--gw-bar-r, 999px); border: var(--gw-bar-bd, 3px solid var(--gw-line)); background: var(--gw-xpbg); box-shadow: var(--gw-bar-sh, none); overflow: hidden; }
  .xp i, .bar i { display: block; height: 100%; background: var(--gw-xp); transform-origin: left; transform: scaleX(var(--p, .03)); }
  .xp i { clip-path: var(--gw-bar-clip, none); }
  .bl { list-style: none; margin: 0; padding: 0; width: 100%; display: flex; flex-direction: column; gap: 4px; }
  /* 07.12: строки знамени - ручки строк окна «Герой» (Обезьяны: без фона, пунктир-«отточие» между названием и значением) */
  .bl li { display: flex; align-items: baseline; gap: 0; padding: 4px 8px; border-radius: var(--gw-rt); background: var(--gw-bl, var(--gw-soft)); font-size: 13.5px; text-align: left; }
  .bl li::after { content: ""; order: 1; flex: 1 1 8px; min-width: 8px; margin: 0 6px; border-bottom: var(--gw-row-lead, 0 none); transform: translateY(-4px); }
  .bl li span { color: var(--gw-mute); }
  .bl li b { order: 2; font-weight: 700; text-align: right; overflow-wrap: anywhere; }
  .bl li.role { background: var(--gw-bl-role, var(--gw-chip)); }
  .bl li.role span { color: var(--gw-ink); }
  .bl li.role.r-leader { background: var(--gw-acc); color: var(--gw-on-acc); }
  .bl li.role.r-leader span { color: var(--gw-on-acc); }
  .topbtn { width: 100%; min-height: 40px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
  .banner.strip { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 8px 12px; text-align: left; margin-bottom: 10px; }
  .banner.strip .emb { --lg-icon-size: 44px; }
  .banner.strip .bn { flex: 1 1 260px; width: auto; }
  .banner.strip .bn h2 { font-size: 19px; }
  .banner.strip .bl { flex: 1 1 300px; width: auto; flex-direction: row; flex-wrap: wrap; }
  .banner.strip .bl li { padding: 2px 8px; font-size: 12.5px; gap: 4px; }

  /* ---------- своя гильдия: вкладки и Главная ---------- */
  /* 07.12: черта под вкладками - ручка стиля (Обезьяны: верёвка, как под шапкой окна - --gw-head-line) */
  .tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; padding-bottom: 8px; border-bottom: var(--gw-tabs-line, 3px solid var(--gw-line));
    background: var(--gw-tabs-rope, none) left bottom / 100% var(--gw-head-line-h, 0px) no-repeat; }
  .tabs button { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 4px 14px; border-radius: var(--gw-rt); border: 2px solid var(--gw-line);
    background: var(--gw-tab-pat, none), var(--gw-tab); color: var(--gw-on-tab); font: var(--gw-btw, 400) 14px var(--gw-bt); cursor: pointer; --lg-icon-size: 18px; }
  .tabs button[aria-selected="true"] { background: var(--gw-sel-pat, var(--gw-tab-pat, none)), var(--gw-sel); color: var(--gw-on-sel); }   /* 07.12 (Чёртики): --gw-sel-pat */
  .tabs button { clip-path: var(--gw-tab-clip, none); }   /* 07.12: форма вкладок - ручка стиля */
  /* 07.12: вкладки - рамка, низ рамки, тень, шрифт (кассеты 42 Братух, камешки Уга-Буги), скругления второй и третьей, фон и рамка выбранной */
  .tabs button { border: var(--gw-tab-bd, 2px solid var(--gw-line)); border-bottom: var(--gw-tab-bb, var(--gw-tab-bd, 2px solid var(--gw-line))); box-shadow: var(--gw-tab-sh, none); font: var(--gw-tab-font, var(--gw-btw, 400) 14px var(--gw-bt));
    min-height: var(--gw-tab-h, 40px); }   /* высота - Легион «Храм» */
  .tabs button:nth-child(2) { border-radius: var(--gw-tab-r2, var(--gw-tab-r, var(--gw-rt))); }
  .tabs button:nth-child(3) { border-radius: var(--gw-tab-r3, var(--gw-tab-r, var(--gw-rt))); }
  .tabs button[aria-selected="true"] { background: var(--gw-tab-sel, var(--gw-sel-pat, var(--gw-tab-pat, none))), var(--gw-sel); border-color: var(--gw-tab-sel-line, var(--gw-line)); box-shadow: var(--gw-tab-sel-sh, var(--gw-tab-sh, none)); }
  /* 07.12 (Чёртики): скругление --gw-tab-r (вторая и третья - --gw-tab-r2|r3, если заданы), регистр и разрядка */
  .tabs button:not(:nth-child(2), :nth-child(3)) { border-radius: var(--gw-tab-r, var(--gw-rt)); }
  .tabs button { text-transform: var(--gw-tab-case, none); letter-spacing: var(--gw-tab-ls, normal); }
  .tabs button[aria-selected="true"] .badge { background: var(--gw-on-sel); color: var(--gw-sel); }
  .gm { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 12px; align-items: start; }
  .ml, .mr { min-width: 0; display: flex; flex-direction: column; gap: 10px; }
  .runb { box-sizing: border-box; padding: 10px 12px 12px; border: 3px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-sel); color: var(--gw-on-sel);
    box-shadow: 0 0 0 3px var(--gw-acc); margin: 3px; display: flex; flex-direction: column; gap: 6px; }
  .runh { display: flex; align-items: center; gap: 8px; --lg-icon-size: 34px; }
  .runh small { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: .04em; opacity: .85; }
  .runh h4 { margin: 1px 0 0; font: var(--gw-hdw, 400) 17px/1.1 var(--gw-hd); }
  .runb p { font-size: 13px; }
  .annb { position: relative; box-sizing: border-box; padding: 10px 12px; border-radius: var(--gw-rc); border: var(--gw-panel-bw, 3px) solid var(--gw-ann-line); background: var(--gw-ann-pat, var(--gw-panel-pat, none)), var(--gw-ann);   /* 07.12: --gw-ann-pat - узор объявления (Овощи - доска), иначе узор отсека */
    color: var(--gw-on-ann); box-shadow: var(--gw-panel-sh, none); }
  .annh { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 30px; margin-bottom: 4px; }
  .annh b { font: var(--gw-ann-h-font, var(--gw-btw, 400) 15px var(--gw-bt)); color: var(--gw-ann-h, inherit); text-transform: var(--gw-ann-h-case, none); letter-spacing: var(--gw-ann-h-ls, normal); }
  .pen { position: relative; z-index: 2; width: 34px; height: 34px; border-radius: var(--gw-pen-r, var(--gw-rt)); border: var(--gw-pen-bd, 2px solid var(--gw-ann-line)); background: none; color: inherit;
    font-size: 16px; cursor: pointer; }
  .annt { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 14.5px; }
  .annt.none { color: var(--gw-ann-mute); font-style: italic; }
  .annb .row { margin-top: 8px; }
  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .gb { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-width: 0; min-height: 156px; padding: 10px 6px 12px;
    box-sizing: border-box; border-radius: calc(var(--gw-rc) + 4px); border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line)); background: var(--gw-panel-pat, none), var(--gw-card);
    color: var(--gw-ink); cursor: pointer; box-shadow: var(--gw-panel-sh, var(--gw-bsh)); font-family: var(--gw-tx); clip-path: var(--gw-panel-clip, none); }
  .gb lg-icon { --lg-icon-size: 112px; transition: transform .15s ease-out; }
  .gb-l { font: var(--gw-gb-font, var(--gw-btw, 400) 15px/1.15 var(--gw-bt));   /* 07.12 (Уга-Буги): шрифт подписи плитки - --gw-gb-font */
    color: var(--gw-title); text-align: center; overflow-wrap: anywhere; text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
  .gb-n { position: absolute; top: 6px; right: 6px; min-width: 28px; padding: 1px 7px; box-sizing: border-box; border-radius: 999px; border: 2px solid var(--gw-line);
    background: var(--gw-chip); color: var(--gw-ink); font: 700 13px/20px var(--gw-tx); text-align: center; }
  .gb .soon { position: absolute; top: 8px; right: 8px; }
  .gb[aria-disabled="true"] lg-icon { opacity: .55; }
  .gb[aria-disabled="true"] .gb-l { color: var(--gw-mute); }
  .gb:not([aria-disabled="true"]):hover, .gb:not([aria-disabled="true"]):focus-visible { background: var(--gw-hi); color: var(--gw-on-hi); }
  .gb:not([aria-disabled="true"]):hover .gb-l, .gb:not([aria-disabled="true"]):focus-visible .gb-l { color: var(--gw-on-hi); }
  .gb:not([aria-disabled="true"]):hover lg-icon, .gb:not([aria-disabled="true"]):focus-visible lg-icon { transform: translateY(-3px) scale(1.03); }

  /* ---------- состав: клин руководства и разделы (wedgeHtml, memHtml) ---------- */
  .onl { margin: 0 0 8px; font-size: 12.5px; color: var(--gw-mute); }
  .onl b { color: var(--gw-ink); }
  .seg { display: flex; flex-wrap: wrap; gap: 4px; margin: 0 0 10px; padding: 4px; border-radius: var(--gw-rc); background: var(--gw-soft); }
  .seg button { flex: 1 1 auto; display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 40px; padding: 2px 12px; border-radius: var(--gw-rt);
    border: 2px solid var(--gw-line); background: var(--gw-tab); color: var(--gw-on-tab); font: var(--gw-btw, 400) 14px var(--gw-bt); cursor: pointer; --lg-icon-size: 16px; }
  .seg button[aria-selected="true"] { background: var(--gw-sel); color: var(--gw-on-sel); }
  .seg button[aria-selected="true"] .badge { background: var(--gw-on-sel); color: var(--gw-sel); }
  .wedge { box-sizing: border-box; list-style: none; margin: 4px 0 12px; padding: 12px 8px 10px; display: flex; justify-content: center; align-items: flex-end; gap: 6px;
    border: 3px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-card); }
  .wedge li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 1px; flex: 0 1 124px; min-width: 0; text-align: center; }
  .wedge li.p0 { margin-bottom: 22px; flex-basis: 170px; }
  .wedge li.p1 { margin-bottom: 12px; }
  .wedge li.p2 { margin-bottom: 4px; }
  .wedge li[data-hero] { cursor: pointer; }
  .wedge b { max-width: 100%; display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--gw-btw, 400) 14px var(--gw-bt); --lg-icon-size: 18px; }
  .wedge .p0 b { padding: 1px 12px; border-radius: var(--gw-rt); background: var(--gw-sel); color: var(--gw-on-sel); font-size: 18px; }
  .wedge small { max-width: 100%; font-size: 12px; color: var(--gw-mute); overflow-wrap: anywhere; }
  .wedge li.me b { outline: 2px solid var(--gw-title); outline-offset: 1px; border-radius: var(--gw-rt); padding: 0 8px; }
  .hf0 { box-sizing: border-box; display: grid; place-items: center; width: var(--w, 52px); aspect-ratio: 1 / 1.15; border: 2px dashed var(--gw-sep); border-radius: var(--gw-rc);
    color: var(--gw-mute); font: var(--gw-btw, 400) 22px var(--gw-bt); }
  .wedge li lg-hero-art { transition: transform .12s; }
  .wedge li[data-hero]:hover lg-hero-art, .wedge li[data-hero]:focus-visible lg-hero-art { transform: translateY(-4px) scale(1.06); }
  .msec { box-sizing: border-box; margin-top: 12px; padding: 10px; border: 3px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-soft); }
  .tier { display: flex; align-items: center; gap: 6px; margin: 0 0 8px; padding-bottom: 6px; border-bottom: 2px dashed var(--gw-sep); font: var(--gw-hdw, 400) 18px var(--gw-hd);
    color: var(--gw-title); --lg-icon-size: 20px; }
  .tier small { font: 700 13px var(--gw-tx); color: var(--gw-mute); }
  .mem { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .mem li { position: relative; display: flex; align-items: center; gap: 10px; min-width: 0; padding: 6px 10px; border: 2px solid var(--gw-line); border-radius: var(--gw-rc);
    background: var(--gw-card); color: var(--gw-ink); }
  .mem li[data-hero] { cursor: pointer; }
  /* 05.12 (правка стримера): наведение - рамка цвета акцента и лёгкий подъём, без жёлтой заливки; раздел руководства - как остальные */
  .mem li[data-hero] { transition: transform .12s, border-color .12s; }
  .mem li[data-hero]:hover, .mem li[data-hero]:focus-visible { border-color: var(--gw-acc); transform: translateY(-1px); }
  .mem li.me { border-color: var(--gw-title); }
  .mn { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 1px; }
  .mn b { max-width: 100%; display: flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--gw-btw, 400) 16px var(--gw-bt); --lg-icon-size: 16px; }
  .mn b small { font: 12px var(--gw-tx); color: var(--gw-mute); }
  .mh { display: flex; flex-wrap: wrap; gap: 2px 8px; font-size: 12px; }
  .mh span:first-child { font-weight: 800; }
  .seen { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: var(--gw-mute); white-space: nowrap; }
  .seen.on { color: var(--gw-ink); font-weight: 700; }
  .seen.on::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--gw-ok); box-shadow: 0 0 0 2px var(--gw-card); }
  .seen.old { color: var(--gw-badtx); font-weight: 700; }
  .dots { flex: none; width: 34px; height: 34px; border-radius: var(--gw-rt); border: 2px solid var(--gw-line); background: var(--gw-card); color: var(--gw-ink); font: 800 16px var(--gw-tx); cursor: pointer; }
  .reqh { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; margin: 12px 0 6px; }
  .reqh h3 { margin: 0; }
  .reqs { grid-template-columns: 1fr; }
  .reqs li { flex-wrap: wrap; cursor: default; }
  .invf { display: flex; gap: 8px; }
  .invf input { flex: 1 1 auto; min-width: 0; }

  /* ---------- чужая гильдия ---------- */
  .see { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 12px; align-items: start; }
  .see-r { min-width: 0; display: flex; flex-direction: column; gap: 10px; }
  .see-r .wedge { margin: 0; }
  .see-r .msec { margin-top: 0; }
  .see-go { width: 100%; }
  /* 05.12 (правка стримера): «К списку гильдий» - сверху, над гильдией, чтобы её было видно сразу */
  .see-back { display: inline-flex; align-self: flex-start; margin: 0 0 10px; }
  .see-no { width: 100%; box-sizing: border-box; padding: 6px 10px; border-radius: var(--gw-rt); background: var(--gw-warn); color: var(--gw-on-warn); font-weight: 700; font-size: 13.5px; }

  /* ---------- управление (setHtml) ---------- */
  .set { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
  .set section { box-sizing: border-box; min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border: 3px solid var(--gw-line); border-radius: var(--gw-rc);
    background: var(--gw-card); color: var(--gw-ink); }
  .set section h3 { margin: 0; }
  .set section.wide { grid-column: 1 / -1; }
  .set .bad h3 { color: var(--gw-badtx); }
  .minl input { width: 90px; text-align: center; }
  .embs { margin: 0; padding: 8px; border: 2px dashed var(--gw-sep); border-radius: var(--gw-rc); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
  .embs legend { padding: 0 6px; font-weight: 700; font-size: 14px; }
  .embp { position: relative; flex-direction: column; align-items: center; gap: 2px; padding: 6px 2px; border-radius: var(--gw-rt); border: 2px solid transparent; cursor: pointer;
    font-weight: 600; font-size: 12px; text-align: center; --lg-icon-size: 44px; }
  .embp input { position: absolute; opacity: 0; width: 1px; height: 1px; min-height: 0; }
  .embp:has(input:checked) { border-color: var(--gw-line); background: var(--gw-hi); color: var(--gw-on-hi); }
  .embp:has(input:focus-visible) { outline: 3px solid var(--gw-focus); outline-offset: 1px; }
  .price { display: inline-flex; align-items: center; gap: 6px; }
  .ferr { color: var(--gw-badtx); font-weight: 700; font-size: 13.5px; }

  /* ---------- окна поверх: меню, подтверждение, создать, журнал, задания ---------- */
  .mask { position: fixed; inset: 0; z-index: 110; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .45); }
  .box { box-sizing: border-box; width: min(440px, 100%); max-height: calc(100dvh - 32px); overflow-y: auto; display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; border-radius: var(--gw-rc);
    border: 3px solid var(--gw-line); background: var(--gw-card); color: var(--gw-ink); box-shadow: 0 16px 40px rgba(0, 0, 0, .4); }
  .box > b { font: var(--gw-hdw, 400) 19px var(--gw-hd); color: var(--gw-title); }
  .box p { font-size: 14px; }
  .box .row { justify-content: flex-end; }
  .box .btn { min-height: 42px; }
  .box.create { width: min(620px, 100%); }
  .sub { box-sizing: border-box; width: min(900px, 100%); height: min(680px, calc(100dvh - 32px)); display: flex; flex-direction: column; padding: 12px 16px 14px; border-radius: var(--gw-r);
    border: var(--gw-bw, 3px) solid var(--gw-wline, var(--gw-line)); background: var(--gw-pat), var(--gw-bg); color: var(--gw-ink); box-shadow: var(--gw-sh); }
  .subh { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
  .subh h3 { margin: 0; font-size: 21px; }
  .x { flex: none; width: 44px; height: 44px; border-radius: var(--gw-rt); border: 2px solid var(--gw-line); background: var(--gw-x); color: var(--gw-on-x); font: 800 22px/1 var(--gw-tx); cursor: pointer; }
  .subb { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
  .pane { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding-right: 4px; overscroll-behavior: contain; }
  .logf { flex: none; display: flex; gap: 8px; margin-bottom: 8px; }
  .logf input { flex: 1 1 auto; min-width: 0; }
  .logd { margin: 10px 0 4px; font-size: 15px; }
  .log { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
  .log li { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; align-items: center; gap: 8px; padding: 5px 8px; border-radius: var(--gw-rt); background: var(--gw-card);
    border: 2px solid var(--gw-sep); font-size: 14px; --lg-icon-size: 22px; }
  .log time { color: var(--gw-mute); font-size: 12.5px; font-weight: 700; }
  .logmore { display: block; margin: 10px auto 4px; min-width: 200px; }
  .menu { position: fixed; z-index: 120; min-width: 230px; max-width: calc(100vw - 16px); box-sizing: border-box; padding: 6px; border-radius: var(--gw-rc); border: 3px solid var(--gw-line);
    background: var(--gw-menu, var(--gw-card)); color: var(--gw-ink); box-shadow: 0 12px 30px rgba(0, 0, 0, .4); display: flex; flex-direction: column; gap: 2px; }
  .mask.menu-mask { z-index: 115; background: none; }
  .menu-h { padding: 4px 8px 6px; font: var(--gw-btw, 400) 15px var(--gw-bt); border-bottom: 2px dashed var(--gw-sep); margin-bottom: 2px; }
  .menu-h small { font: 600 12px var(--gw-tx); color: var(--gw-mute); }
  .menu button { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 38px; padding: 4px 10px; border: 0; border-radius: var(--gw-rt); background: none;
    color: inherit; font: 600 14px var(--gw-tx); text-align: left; cursor: pointer; }
  .menu button:hover, .menu button:focus-visible { background: var(--gw-hi); color: var(--gw-on-hi); }
  .menu button.bad { color: var(--gw-badtx); }
  .menu button.bad:hover, .menu button.bad:focus-visible { background: var(--gw-bad); color: var(--gw-on-bad); }
  .menu button[aria-disabled="true"] { color: var(--gw-mute); }
  .menu-sep { height: 2px; margin: 3px 4px; background: var(--gw-sep); }
  /* задания (tasksFill): слева - гильдия и уровень, справа - задания */
  .tw { display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: 14px; align-items: start; }
  .tl { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px; border: 3px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-card); text-align: center; }
  .tl .emb { --lg-icon-size: 72px; }
  .tl .bn { gap: 4px; }
  .rw { width: 100%; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 8px; border-radius: var(--gw-rt); background: var(--gw-soft); font-size: 13px; text-align: left; }
  /* 05.12 (пункт 11): награда за следующий уровень - монеты и вещи списком */
  div.rw { flex-direction: column; align-items: stretch; }
  .rwl { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px 10px; }
  .rwl li { display: flex; align-items: center; gap: 4px; font-weight: 700; }
  .tr { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
  .qh { display: flex; align-items: baseline; gap: 8px; margin: 4px 0 0; font: var(--gw-btw, 400) 16px var(--gw-bt); color: var(--gw-title); }
  .qh small { color: var(--gw-mute); font: 700 13px var(--gw-tx); }
  .q { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  /* 05.12 (правка стримера: шкала съезжала): столбцы одной ширины у всех строк - название, шкала, «N / M», награда или «выполнено» */
  .qc { display: grid; grid-template-columns: minmax(0, 1fr) 110px 64px 200px; align-items: center; gap: 10px; padding: 8px 12px; border: 2px solid var(--gw-line); border-radius: var(--gw-rc);
    background: var(--gw-card); }
  .qc.done { border-color: var(--gw-title); }
  .qc > span:first-child { font-size: 14px; font-weight: 700; min-width: 0; }
  .qc .n { text-align: right; font-size: 13.5px; font-weight: 700; white-space: nowrap; }
  .qc .ok, .qc .gx { justify-self: end; text-align: right; }
  .qc .ok { font: var(--gw-btw, 400) 13px var(--gw-bt); color: var(--gw-title); white-space: nowrap; }
  .qc .gx { font-size: 12.5px; color: var(--gw-mute); white-space: nowrap; display: inline-flex; align-items: center; gap: 2px; }
  .bar { display: block; height: 10px; border-radius: 99px; border: 2px solid var(--gw-line); background: var(--gw-xpbg); overflow: hidden; }
  @media (prefers-reduced-motion: reduce) {
    .gb lg-icon, .wedge li lg-hero-art { transition: none; }
    .gb:hover lg-icon, .gb:focus-visible lg-icon, .wedge li[data-hero]:hover lg-hero-art, .wedge li[data-hero]:focus-visible lg-hero-art,
      .mem li[data-hero]:hover, .mem li[data-hero]:focus-visible { transform: none !important; }
  }
  /* три вкладки - во всю ширину без значков, «Управление» не обрезается (старое окно, до 440 px) */
  @media (max-width: 440px) { .tabs button lg-icon { display: none; } .gb .soon { top: 4px; right: 4px; font-size: 9.5px; padding: 0 5px; } }
  /* телефон (старые правила до 560 px - здесь до 640): одна колонка, знамя полоской, кнопки помельче, окна поверх - на весь экран */
  @media (max-width: 640px) {
    .body { padding-right: 0; }
    .gm, .see, .set, .tw { grid-template-columns: minmax(0, 1fr); gap: 8px; }
    .banner:not(.strip) { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding: 8px 10px; text-align: left; }
    .banner:not(.strip) .emb { --lg-icon-size: 44px; }
    .banner:not(.strip) .bn { flex: 1 1 0; width: auto; min-width: 0; }
    .banner .bn h2 { font-size: 18px; }
    .banner.strip { gap: 4px 10px; padding: 8px 10px; }
    .banner.strip .bn { flex: 1 1 0; min-width: 0; }
    .banner.strip .bl { flex-basis: 100%; }
    .banner .bl { flex-direction: row; flex-wrap: wrap; }
    .banner .bl li { padding: 2px 8px; font-size: 12.5px; gap: 4px; }
    .banner .bl .b-lead, .banner .bl .b-open { display: none; }
    .see .banner .bl .b-lead, .see .banner .bl .b-open { display: flex; }
    .tabs { flex-wrap: nowrap; }
    .tabs button { flex: 1 1 0; min-width: 0; justify-content: center; padding: 2px 6px; font-size: 13.5px; }
    .grid { gap: 6px; }
    .gb { min-height: 116px; padding: 8px 2px 10px; }
    .gb lg-icon { --lg-icon-size: 76px; }
    .gb-l { font-size: 13px; }
    .wedge { gap: 2px; padding: 10px 2px 8px; }
    .wedge b { font-size: 11.5px; } .wedge .p0 b { font-size: 14px; padding: 1px 6px; }
    .wedge small { font-size: 10px; }
    .wedge li { flex-basis: 52px; } .wedge li.p0 { flex-basis: 80px; margin-bottom: 12px; } .wedge li.p1 { margin-bottom: 6px; } .wedge li.p2 { margin-bottom: 2px; }
    .wedge .cap, .wedge li.empty small { display: none; }
    .mem { grid-template-columns: minmax(0, 1fr); }
    .gr { flex-wrap: wrap; }
    .gr .gn { flex-basis: calc(100% - 60px); }
    .gr > .btn, .gr > .tagc { margin-left: 50px; }
    .embs { grid-template-columns: repeat(5, minmax(0, 1fr)); }
    .embp { --lg-icon-size: 36px; font-size: 10.5px; }
    .mask { padding: 0; }
    .sub { width: 100%; height: 100dvh; border-radius: 0; border-width: 0; padding: 8px 10px 10px; }
    .box.create { width: 100%; max-height: 100dvh; border-radius: 0; }
    .qc { grid-template-columns: minmax(0, 1fr) auto; gap: 4px 8px; }
    .qc .bar { grid-column: 1 / -1; order: 5; }
    .search .btn, .logf .btn, .invf .btn { padding-left: 10px; padding-right: 10px; }
  }
`;export{g as a};
