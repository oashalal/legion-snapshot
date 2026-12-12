import{a as mt,b as U,c as bt,d as wt,e as vt,f as ft,g as xt}from"/next/a/chunk-GONE5JAW.js";import{a as gt,b as ht,c as F,e as ut}from"/next/a/chunk-K7SKJ57D.js";import"/next/a/chunk-2GREUULQ.js";import{a as dt}from"/next/a/chunk-JP7T7JMI.js";import"/next/a/chunk-SZOAWJK5.js";import{c as ct}from"/next/a/chunk-OJDGST5B.js";import{d as pt}from"/next/a/chunk-TKWR3SHF.js";import"/next/a/chunk-HBE4C4ZM.js";import"/next/a/chunk-43IFA7A2.js";import"/next/a/chunk-INS56U2Q.js";import"/next/a/chunk-E6EMDVAN.js";import{a as x,b as N,c as q,d as W,e as G,f as m,g as b,h as y,i as v,j as R,l as _,m as z,o as X,p as nt,q as V}from"/next/a/chunk-6JJCWPTT.js";import{e as ot,f as lt}from"/next/a/chunk-NAMJLQXU.js";import"/next/a/chunk-OO6LY3HL.js";import"/next/a/chunk-WRHF7T25.js";import"/next/a/chunk-RJKY4WLK.js";import"/next/a/chunk-FL3IMBON.js";import"/next/a/chunk-U7YGKJJ4.js";import{b as rt,c as f}from"/next/a/chunk-QZW3RMCG.js";import"/next/a/chunk-JXSRAFQM.js";import{a as j}from"/next/a/chunk-JADYYG6Z.js";import"/next/a/chunk-7HRWHLTG.js";import{a as it}from"/next/a/chunk-YP3WPYVZ.js";import{kb as tt,mb as et,ob as at,r as K,rb as st,s as Z}from"/next/a/chunk-F3MCT6IU.js";import{b as J,c as i,f as u,i as O}from"/next/a/chunk-KU4QNH4I.js";import{c as I,e as M,g as L}from"/next/a/chunk-EM2DSG5S.js";I();M();L();I();M();L();function yt(c){let t=[],e=(a,s)=>{a&&t.push({el:a,to:s})};return c.from==="anvil"?(e(c.bag?.gridEl??null,"bag"),c.slot&&e(c.doll?.slotEl(c.slot)??null,"slot")):c.from==="boost"?(e(c.mats,"mats"),e(c.bag?.gridEl??null,"bag")):(c.ench&&c.kind&&e(c.kind==="item"?c.anvil:c.socket,c.kind),c.from==="bag"&&t.push(...ut(c.bag,"cell"))),t.length?{item:c.item,targets:t,hosts:[c.doll,c.bag].filter(a=>!!a)}:null}var At=6e3,Ht=Object.fromEntries([...ot,...lt].map(c=>[c.key,c.ru])),Q=class extends O{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},_tab:{state:!0},_on:{state:!0},_way:{state:!0},_seal:{state:!0},_forge:{state:!0},_items:{state:!0},_ask:{state:!0},_last:{state:!0},_busy:{state:!0},_wait:{state:!0},_toast:{state:!0},_made:{state:!0},_pane:{state:!0},_narrow:{state:!0},_card:{state:!0},paused:{type:Boolean,reflect:!0}};static styles=[O.styles,gt,bt,J`
    :host { display: contents; }
    [data-r="common"] { --rc: var(--gw-r-common); } [data-r="uncommon"] { --rc: var(--gw-r-uncommon); } [data-r="rare"] { --rc: var(--gw-r-rare); }
    [data-r="epic"] { --rc: var(--gw-r-epic); } [data-r="legendary"] { --rc: var(--gw-r-legendary); }
    lg-window { --lg-win-w: 1680px; --lg-win-h: min(1000px, calc(100dvh - 32px)); --lg-win-head-line: 3px solid var(--gw-line);
      --lg-win-head-inset: 18px; --lg-win-head-pad: 14px 0 8px; --lg-win-head-gap: 0; }
    /* телефон: заголовок в одну строку - у Легиона разрядка .3em и ярлык с широкими полями (46 px) не влезают в узкую шапку, слово рвалось посреди */
    @media (max-width: 700px) { lg-window { --gw-label-ls: .08em; --lg-win-head-inset: 10px; } }
    /* три колонки (ПК): герой и материалы | наковальня | сумка; каждая прокручивается сама. Уже 1180 px тела окна - одна колонка:
       наковальня, под ней переключатель «Снаряжение / Сумка» (как телефонный режим окна «Герой»), окно прокручивается целиком */
    .wb { container: aw / inline-size; height: 100%; }
    .cols { box-sizing: border-box; display: grid; grid-template-columns: minmax(380px, 450px) minmax(480px, 1fr) minmax(400px, 520px);
      grid-template-rows: minmax(0, 1fr); grid-template-areas: "left mid right"; gap: 12px; height: 100%; padding-top: 20px; }
    .left { grid-area: left; } .mid { grid-area: mid; } .right { grid-area: right; }
    .vsw.pane { display: none; }
    @container aw (max-width: 1179px) {
      .cols { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "mid" "pane" "side"; height: auto; padding-top: 16px; }
      .panel > .in { overflow: visible; }
      .vsw.pane { display: grid; grid-area: pane; justify-self: center; width: min(100%, 360px); margin: 6px 0 0; }
      .cols[data-pane="gear"] .left, .cols[data-pane="bag"] .right { grid-area: side; }
      .cols[data-pane="gear"] .right, .cols[data-pane="bag"] .left { display: none; }
      .cols .stage { transform: scale(.86); transform-origin: 50% 100%; margin-top: -24px; }
    }
    /* телефон (тело окна уже 600 px): гнездо усилителя - справа сверху (рядом с вещью места нет), характеристики и шанс - друг под другом,
       шкала - в два ряда */
    @container aw (max-width: 599px) {
      .cols .stage { transform: none; margin-top: 4px; height: 250px; }
      .cols .anv { --lg-icon-w: 290px; --lg-icon-h: 169px; margin-left: -145px; }
      .cols .sock.item { left: calc(50% - 145px + 157px - 58px); bottom: calc(169px - 33px - 4px); width: 116px; height: 116px; }
      .cols .boostw { top: 0; bottom: auto; width: 88px; }
      .cols .sock.boost { width: 72px; height: 72px; }
      .cols .sheet { grid-template-columns: 1fr; }
      .cols .track .pips { grid-template-columns: repeat(8, minmax(0, 1fr)); row-gap: 4px; }
      .cols .track .lg { flex-direction: column; }
    }
    .wb:has(.cols) { overflow: auto; }
    .panel { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line));
      border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: var(--gw-panel-sh, none);
      outline: var(--gw-card-line); outline-offset: -7px; clip-path: var(--gw-panel-clip, none); }
    .panel::after { content: ""; position: absolute; inset: calc(var(--gw-panel-bw, 3px) * -1); z-index: 1; border-radius: var(--gw-rc); background: var(--gw-panel-frame, none); pointer-events: none; }
    .panel > .in { flex: 1 1 auto; min-height: 0; overflow: auto; overflow-x: hidden; padding: 14px; scrollbar-width: thin; }
    .deco { position: absolute; top: var(--gw-deco-y, -18px); z-index: 2; --lg-icon-w: var(--gw-deco-w, 44px); --lg-icon-h: var(--gw-deco-h, 32px); pointer-events: none; }
    .deco.l { left: var(--gw-deco-x, 20px); rotate: var(--gw-deco-tilt, 0deg); }
    .deco.r { right: var(--gw-deco-x, 20px); transform: scaleX(-1); rotate: calc(var(--gw-deco-tilt, 0deg) * -1); }
    h3 { margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0);
      text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .sub { margin: 2px 0 0; color: var(--gw-mute); font: 600 13px/1.35 var(--gw-tx); }
    .sep { position: relative; z-index: 1; height: 0; margin: 28px 0 14px; border-top: var(--gw-sep); }

    /* слева: герой и материалы */
    .left lg-hero-doll { margin-top: 26px; overflow: clip; overflow-clip-margin: 0; }   /* декор сцены стиля (арка и факелы Легиона) - для большой середины окна «Герой»; здесь не вылезает на «Материалы» */
    /* 10.12 (правка стримера): Легион - апсида без жаровен (x-apse 220×420), уменьшена под героя 200 px (в окне «Герой» - 300×420 при 315) */
    .left lg-hero-doll.st-legion { --gw-lamp-w: 150px; --gw-lamp-h: 286px; --gw-lamp-ml: -75px; --gw-lamp-y: 14px; }
    .left lg-hero-doll:not([compact]) { --sw: 150px; --sh: 92px; --art: 38px; --gap: 10px; }
    /* материалы - списком: картинка, название и что даёт, число */
    .mats { display: grid; gap: 6px; margin: 10px 0 0; padding: 0; list-style: none; }
    .mat { display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; gap: 10px; width: 100%; min-height: 56px; padding: 4px 12px 4px 4px;
      cursor: pointer; font: inherit; color: var(--gw-ink); text-align: left; border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-soft);
      transition: transform .15s ease; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }   /* iOS: долгое нажатие - шторка, не выделение и не меню */
    .mat:hover { transform: translateX(2px); }
    .mat .ic { display: grid; place-items: center; width: 48px; height: 48px; border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line)); border-radius: var(--gw-rt);
      background: var(--gw-slot, var(--gw-card)); }
    .mat .tx { display: grid; gap: 2px; min-width: 0; }
    .mat .tx b { font: var(--gw-btw, 400) 15px/1.2 var(--gw-bt); }
    .mat .tx small { font: 600 12px/1.3 var(--gw-tx); color: var(--gw-mute); }
    .mat .n { font: var(--gw-hdw, 400) 17px/1 var(--gw-num, var(--gw-hd)); font-variant-numeric: tabular-nums; }
    .mat[aria-pressed="true"] { background: var(--gw-sel-pat, none), var(--gw-sel); color: var(--gw-on-sel); }
    .mat[aria-pressed="true"] .tx small { color: inherit; opacity: .8; }
    .mat.zero .ic, .mat.zero .tx b { opacity: .55; }
    .mat:disabled { cursor: default; transform: none; }
    .mat .tx em { font-style: normal; color: var(--gw-acc); }
    .mat[aria-pressed="true"] .tx em { color: inherit; }
    .empty { margin: 8px 0 0; padding: 12px; border: 2px dashed var(--gw-line); border-radius: var(--gw-rc); color: var(--gw-mute); font: 600 13px/1.4 var(--gw-tx); }

    /* середина */
    .mid > .in { display: flex; flex-direction: column; align-items: center; }
    .vsw { position: relative; isolation: isolate; display: grid; grid-template-columns: 1fr 1fr; gap: var(--gw-seg-gap, 4px); padding: var(--gw-seg-pad, 4px);
      margin-bottom: 8px; border: var(--gw-seg-bd, 0); border-radius: var(--gw-rt); background: var(--gw-seg-bg, var(--gw-chip)); overflow: hidden; flex-shrink: 0; }
    .vsw button { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; min-width: 140px; min-height: 40px; padding: 4px 14px;
      cursor: pointer; font: var(--gw-btw, 400) 14px/1 var(--gw-bt); border: 2px solid transparent; border-radius: var(--gw-seg-r, var(--gw-rt)); background: transparent;
      color: var(--gw-ink); clip-path: var(--gw-key-clip, none); text-transform: var(--gw-tab-case, none); letter-spacing: var(--gw-tab-ls, normal); transition: color .25s ease; }
    .vsw button[aria-selected="true"] { color: var(--gw-on-sel); }
    .vsw .thumb { position: absolute; z-index: 0; top: var(--gw-seg-pad, 4px); bottom: var(--gw-seg-pad, 4px); left: var(--gw-seg-pad, 4px);
      width: calc((100% - 2 * var(--gw-seg-pad, 4px) - var(--gw-seg-gap, 4px)) / 2); border-radius: var(--gw-seg-r, var(--gw-rt));
      background: var(--gw-sel-pat, none), var(--gw-key-on, var(--gw-sel)); box-shadow: var(--gw-key-on-sh, none); clip-path: var(--gw-key-clip, none); transition: transform .25s ease; }
    .vsw[data-on="seal"] .thumb { transform: translateX(calc(100% + var(--gw-seg-gap, 4px))); }

    /* сцена: наковальня (рисунок стиля, lg-icon ui/anvil 240×140), вещь на рабочей плоскости, гнездо усилителя - справа у основания;
       плоскость рисунка - y 28 из 140. Анимации удара пока нет (правка стримера 10.12) */
    .stage { position: relative; width: 460px; max-width: 100%; height: 280px; margin-top: 14px; flex-shrink: 0; }
    .stage .glow { position: absolute; left: 50%; top: 30px; width: 380px; height: 230px; margin-left: -190px; border-radius: 50%; pointer-events: none;
      background: radial-gradient(closest-side, color-mix(in srgb, var(--gw-acc) 30%, transparent), transparent); opacity: .6; }
    .anv { position: absolute; left: 50%; bottom: 0; z-index: 1; margin-left: -165px; --lg-icon-w: 330px; --lg-icon-h: 192px; }
    /* вещь: низ гнезда - на плоскости (192 × 28/140 ≈ 38 px от верха рисунка), центр - x 130 из 240 */
    .sock.item { position: absolute; left: calc(50% - 165px + 179px - 66px); bottom: calc(192px - 38px - 4px); z-index: 3; }
    .boostw { position: absolute; right: 0; bottom: 6px; z-index: 3; display: grid; justify-items: center; gap: 6px; width: 104px; }
    .boostw .lb { font: 700 12px/1.25 var(--gw-tx); color: var(--gw-mute); text-align: center; }
    .boostw .lb b { display: block; color: var(--gw-ink); font: var(--gw-btw, 400) 13px/1.2 var(--gw-bt); }
    .sock { position: relative; display: grid; place-items: center; box-sizing: border-box; cursor: pointer; font: inherit; color: var(--gw-mute); padding: 0;
      border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line)); border-radius: var(--gw-rc); background: var(--gw-slot, var(--gw-soft));
      box-shadow: 0 4px 0 var(--rc, var(--gw-line)); user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    .sock.item { width: 132px; height: 132px; }
    .sock.boost { width: 84px; height: 84px; }
    .sock.none { border-style: dashed; box-shadow: none; background: color-mix(in srgb, var(--gw-slot, var(--gw-soft)) 60%, transparent); cursor: default; }
    .sock .hint { padding: 0 8px; font: 700 12px/1.25 var(--gw-tx); text-align: center; }
    .sock .enh { position: absolute; left: 6px; top: 6px; z-index: 2; padding: 2px 6px; border-radius: var(--gw-rt); background: var(--gw-acc); color: var(--gw-on-acc);
      font: var(--gw-hdw, 400) 13px/1.2 var(--gw-num, var(--gw-hd)); }
    .sock:focus-visible, .mat:focus-visible, .btn:focus-visible, .vsw button:focus-visible, .rung:focus-visible, .pip:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }

    @media (prefers-reduced-motion: reduce) { .vsw .thumb, .vsw button { transition: none; } }

    .name { margin: 10px 0 0; font: var(--gw-hdw, 400) 22px/1.2 var(--gw-hd); color: var(--rc, var(--gw-title)); text-align: center; }
    .lvl { display: flex; align-items: center; gap: 14px; margin-top: 6px; font: var(--gw-hdw, 400) 30px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); }
    .lvl .to { color: var(--gw-acc); }
    .lvl i { width: 28px; height: 3px; background: currentColor; position: relative; color: var(--gw-mute); }
    .lvl i::after { content: ""; position: absolute; right: -2px; top: -5px; border: 6px solid transparent; border-left-color: currentColor; border-right: 0; }
    .last { margin: 4px 0 0; font: 700 14px/1.3 var(--gw-tx); color: var(--gw-mute); text-align: center; }
    .last.ok { color: var(--gw-acc); } .last.bad { color: var(--gw-badtx, var(--gw-bad)); }

    .sheet { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: min(100%, 540px); margin-top: 10px; }
    .box { padding: 10px 12px; border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-soft); }
    .box h4 { margin: 0 0 6px; font: 700 12px/1.2 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
    .row { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; border-bottom: var(--gw-sep); font: 600 15px/1.3 var(--gw-tx); }
    .row:last-child { border-bottom: 0; }
    .row b { font: var(--gw-hdw, 400) 14px/1.3 var(--gw-num, var(--gw-hd)); font-variant-numeric: tabular-nums; }
    .row .up { color: var(--gw-acc); }
    .odds { display: grid; align-content: start; gap: 8px; }
    .pct { font: var(--gw-hdw, 400) 38px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); font-variant-numeric: tabular-nums; }
    .bar { height: 10px; border: 2px solid var(--gw-line); border-radius: 999px; background: var(--gw-card); overflow: hidden; }
    .bar i { display: block; height: 100%; background: var(--gw-acc); transform-origin: left; transition: transform .35s cubic-bezier(.16, 1, .3, 1); }
    .risk { margin: 0; font: 700 13px/1.35 var(--gw-tx); color: var(--gw-mute); }
    .risk.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .pay { display: flex; align-items: center; justify-content: space-between; gap: 10px; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); }   /* 11.12: цена - не мельче 15 px */
    .pay lg-coins, .row lg-coins { flex: none; max-width: none; --lg-coin-wrap: nowrap; }   /* 11.12 (стример): сумма - одной строкой */
    .row b lg-coins { font-size: 15px; }   /* 11.12: сумма в строке итога - не мельче 15 px (числа характеристик - 14 px) */

    /* шкала заточки +1…+15: пройдено, следующий, риск (без сферы и печати неудача ломает вещь) */
    .track { width: min(100%, 540px); margin-top: 14px; }
    .track .pips { display: grid; grid-template-columns: repeat(15, minmax(0, 1fr)); gap: 3px; }
    .pip { display: grid; justify-items: center; gap: 3px; padding: 5px 0 4px; border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-card);
      font: var(--gw-hdw, 400) 12px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-mute); }
    .pip small { font: 700 10px/1 var(--gw-tx); }
    .pip.done { background: color-mix(in srgb, var(--gw-acc) 35%, var(--gw-card)); color: var(--gw-ink); }
    .pip.next { background: var(--gw-sel-pat, none), var(--gw-sel); color: var(--gw-on-sel); }
    .track .lg { display: flex; justify-content: space-between; gap: 8px; margin-top: 6px; font: 600 12px/1.3 var(--gw-tx); color: var(--gw-mute); }

    .go { display: grid; justify-items: center; gap: 6px; width: min(100%, 540px); margin-top: 14px; }
    .btn { min-width: 240px; min-height: 52px; padding: 8px 24px; cursor: pointer; font: var(--gw-btw, 400) 20px/1 var(--gw-bt); color: var(--gw-on-acc);
      border: var(--gw-btn-bw, 3px) solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-acc); box-shadow: 0 4px 0 var(--gw-line);
      transition: transform .1s ease; }
    .btn:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--gw-line); }
    .btn:disabled { opacity: .5; cursor: default; transform: none; }
    .btn.warn { background: var(--gw-bad); color: var(--gw-on-bad, #fff); }
    .go .why { margin: 0; color: var(--gw-mute); font: 600 13px/1.3 var(--gw-tx); text-align: center; }
    .go .why.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .go .cheap { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; }
    .take { min-height: 32px; padding: 4px 12px; cursor: pointer; font: var(--gw-btw, 400) 13px/1 var(--gw-bt); color: var(--gw-ink); border: 2px solid var(--gw-line);
      border-radius: var(--gw-rt); background: var(--gw-soft); }
    .take:disabled { opacity: .5; cursor: default; }
    .take:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }

    /* печати */
    .rung { position: relative; display: grid; justify-items: center; gap: 2px; padding: 6px 0 4px; cursor: pointer; font: inherit; color: var(--gw-ink);
      border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-soft); }
    .rung .lv { font: var(--gw-hdw, 400) 13px/1 var(--gw-num, var(--gw-hd)); }
    .rung .n { font: 700 11px/1 var(--gw-tx); color: var(--gw-mute); }
    .rung.zero lg-item-art { opacity: .35; }
    .rung[aria-pressed="true"] { background: var(--gw-sel-pat, none), var(--gw-sel); color: var(--gw-on-sel); }
    .rung[aria-pressed="true"] .n { color: inherit; }
    .forge { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; margin-top: 34px; }
    .trio { display: flex; gap: 12px; }
    .trio .sock { width: 96px; height: 96px; }
    .hearth { display: grid; justify-items: center; gap: 4px; color: var(--gw-mute); font: 700 12px/1.2 var(--gw-tx); }
    .hearth .fire { width: 84px; height: 84px; border-radius: 50%; background: radial-gradient(closest-side, var(--gw-acc), color-mix(in srgb, var(--gw-bad) 70%, transparent) 70%, transparent);
      animation: flick 1.6s ease-in-out infinite alternate; }
    @keyframes flick { from { transform: scale(.92); opacity: .8; } to { transform: scale(1.05); opacity: 1; } }
    :host([paused]) .hearth .fire { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .hearth .fire { animation: none; } }
    .sock.res { width: 140px; height: 140px; }
    .gives { margin: 16px 0 0; text-align: center; font: 700 14px/1.35 var(--gw-tx); color: var(--gw-ink); }
    .sheet.one { grid-template-columns: 1fr; }
    .gives b { color: var(--gw-title); }
  `];#p=!1;#c=0;#x=0;#n=null;#d=()=>{this._narrow=!!this.#n?.matches};#g=new it(this);#h=new K(this);#y=new ht(this);#t=new pt(this,{load:()=>this.#H(),pollMs:12e4,bg:this.#g});constructor(){super(),this.open=!1,this.ch="",this._tab="ench",this._on=null,this._way="plain",this._seal=null,this._forge=10,this._items=null,this._ask=!1,this._last=null,this._busy=!1,this._wait=!1,this._toast="",this._made="",this._pane="gear",this._narrow=!1,this._card=null,this.paused=!1}connectedCallback(){super.connectedCallback(),rt().then(t=>{t&&(this._items=t)}),this.#n=matchMedia("(max-width: 700px)"),this.#n.addEventListener("change",this.#d),this.#d()}disconnectedCallback(){super.disconnectedCallback(),this.#n?.removeEventListener("change",this.#d)}#o(t){return this.#t.data?.bag.items.find(e=>e.id===t&&(e.place==="bag"||e.place==="worn"))??null}#E(t){if(this._tab!=="ench")return null;let e=this.#r(t);return this._way==="star"&&this.#s(t,m)?{id:m,way:"star"}:this._way==="sphere"&&this.#s(t,b)?{id:b,way:"sphere"}:this._way==="seal"&&this._seal!==null&&(e[this._seal]??0)?{id:v(this._seal),way:"seal",seal:this._seal}:null}#R(t){let e=[],a={},s=this._tab==="ench"?this.#f(t):null,r=this.#E(t.bag);s&&(s.place==="worn"?e.push(s.id):a[s.id]=s.n);let o=r?t.bag.items.find(n=>n.place==="bag"&&n.item===r.id):void 0;return o&&(a[o.id]=(a[o.id]??0)+1),{doll:e,bag:a,boost:r?.id??null}}#A(){return wt(this.#t)}async#H(){if(!this.ch)return null;let[t,e]=await Promise.all([at(this.ch),st(this.ch)]);if(t==="none")throw mt();if(t==="down"||"slow"in t)throw U(t,"Наковальня не загрузилась");if(e==="down"||"slow"in e)throw U(e,"Наковальня не загрузилась");return this.#_(t)?{view:t,bag:e}:this.#t.data??null}#_(t){if(t.door==="anvil")this.#p=!0,this._wait=!1;else{if(this.#p||this.#c>=ft)return this._wait=!1,this.#m(),!1;this.#c++,this._wait=!0,j(vt).then(()=>{this.#t.nudge()})}return!0}async#u(t,e){let a=this.ch,s=await ct(a,t,{...e,win:1}),r=s!=="down"&&s.ok&&s.reply&&typeof s.reply=="object"?s.reply:null,o=r?.win;if(o&&typeof o=="object"&&o.view&&typeof o.view=="object"&&o.bag&&typeof o.bag=="object"&&this.ch===a){let n=tt(o.view);this.#_(n)&&this.#t.set({view:n,bag:et(o.bag)})}else await this.#t.nudge();return s==="down"||!s.ok?s:{ok:!0,reply:r&&"r"in r?r.r:s.reply}}#m(){this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}))}#s(t,e){return t.items.filter(a=>a.place==="bag"&&a.item===e).reduce((a,s)=>a+s.n,0)}#r(t){let e={};for(let a of t.items){let s=a.place==="bag"?R(a.item):null;s!==null&&(e[s]=(e[s]??0)+a.n)}return e}#$=0;#b(t,e){let a=t.items.find(o=>o.id===e),s=a?f(a.item):void 0;if(!a||!s||this._busy||this._tab!=="ench")return;if(a.item===m){this.#e("star");return}if(a.item===b){this.#e("sphere");return}let r=R(a.item);if(r!==null){this.#e("seal",r);return}q.includes(s.slot)&&(this._on=e,this._ask=!1,this._last=null)}#w(t){return t===m||t===b||R(t)!==null?"boost":q.includes(f(t)?.slot??"")?"item":null}#a(){return!this._busy&&!this._wait}entry(t){let e=this.#o(t);return e?{item:e.item,worn:e.place==="worn",wear:e.place==="bag"&&!!F(e.item),enh:e.enh,n:e.n}:null}plan(t,e){let a=this.#t.data,s=a?.bag.items.find(l=>l.id===t),r=this.renderRoot;if(!a||!s||!this.#a())return null;let o=this.#w(s.item),n=l=>r.querySelector(l);return yt({from:e,item:s.item,kind:o,slot:s.place==="worn"?s.slot??null:null,ench:this._tab==="ench",bag:n("lg-hero-bag"),doll:n("lg-hero-doll"),anvil:n(".stage .sock.item"),socket:n(".boostw .sock"),mats:n(".matbox")})}drop(t,e,a){let s=this.#t.data;!s||!this.#a()||(a==="anvil"?(this._on=null,this._ask=!1):a==="boost"?this.#e("plain"):e.to==="cell"?e.cell!==void 0&&this.#v("move",{id:t,cell:e.cell}):this.#b(s.bag,t))}pick(t,e){let a=this.#t.data;!a||!this.#a()||(e==="anvil"?(this._on=null,this._ask=!1):e==="boost"?this.#e("plain"):e==="mat"?this.#S(a.bag,t):this.#b(a.bag,t))}quick(t,e){let a=this.#t.data;return!a||!this.#a()?!0:e==="anvil"?(this._on=null,this._ask=!1,!0):e==="boost"?(this.#e("plain"),!0):this.#k(a.bag,t)}menu(t,e){let a=this.#o(t);return a?xt({from:e,kind:this.#w(a.item),wear:a.place==="bag"&&!!F(a.item),worn:a.place==="worn"}):[]}choose(t,e,a,s){if(t==="info"){this.card(e,a,s,this._narrow);return}let r=this.#t.data;if(!r||!this.#a())return;let o=!!this._card;this._card=null,t==="equip"||t==="unequip"?this.#v(t,{id:e}):t==="off"?a==="anvil"?(this._on=null,this._ask=!1):this.#e("plain"):this.#k(r.bag,e),o&&this.#C(t,s)}card(t,e,a,s){this.#o(t)&&(this._card={id:t,from:e,anchor:a,sheet:s})}busy(){return!this.#a()}scrollRoots(){let t=this.renderRoot.querySelector("lg-window")?.shadowRoot;return t?[this.renderRoot,t]:[this.renderRoot]}carded(t){return this._card?.id===t}#S(t,e){let a=t.items.find(n=>n.id===e),s=a?R(a.item):null;if(!a)return;let r=a.item===m?"star":a.item===b?"sphere":s!==null?"seal":null;if(!r)return;let o=this._way===r&&(r!=="seal"||this._seal===s);this.#e(o?"plain":r,s??void 0)}#k(t,e){let a=t.items.find(s=>s.id===e);return!a||!this.#w(a.item)||this._busy?!1:(this._tab="ench",this.#b(t,e),!0)}#C(t,e){let a=t==="anvil"?"item":t==="boost"?"boost":null;this.updateComplete.then(()=>{let s=this.renderRoot,r=a==="item"?s.querySelector(".stage .sock.item"):a==="boost"?s.querySelector(".boostw .sock"):e;r?.isConnected&&r.focus()})}#I(){let t=this._card?.anchor;this._card=null,t?.isConnected&&t.focus()}#M(){let t=this._card,e=t?this.#o(t.id):null,a=t&&e?this.menu(t.id,t.from).filter(s=>s.act!=="info").map(s=>({id:s.act,label:s.label})):null;return i`<lg-item-card ?open=${!!e} ?sheet=${!!t?.sheet} ?busy=${this.busy()} ch=${this.ch} .entry=${e} .anchor=${t?.anchor??null} .acts=${a}
      @lg-card-close=${s=>{s.stopPropagation(),this.#I()}}
      @lg-item-act=${s=>{s.stopPropagation();let r=this._card;r&&this.choose(s.detail.cmd,r.id,r.from,r.anchor)}}></lg-item-card>`}async#v(t,e){if(!(!this.ch||this._busy)){this._busy=!0,this._toast="";try{let s=await this.#u(t,e);s==="down"?this.#i("Шлюз не ответил - попробуй ещё раз"):s.ok||this.#i(s.error)}finally{this._busy=!1}}}sort(t){this.#a()&&this.#v("sort",{by:t})}#l(){return i`<lg-icon class="deco l" set="hero" name="deco"></lg-icon><lg-icon class="deco r" set="hero" name="deco"></lg-icon>`}#L(t,e){return this._tab==="seal"?this.#B(t):this.#z(t,e)}#z(t,e){let a=t.view,s=t.bag,r=this.#r(s),o=Z({key:a.key,nick:a.nick,cls:a.cls,level:a.level,power:a.power,gear:a.gear},{channelStyle:this.#h.style}),n=[],l=(d,w,A,k,T)=>{let B=f(d),$=s.items.find(H=>H.place==="bag"&&H.item===d);return i`<li><button class="mat" type="button" data-drag="mat" data-id=${$?.id??0} aria-pressed=${A?"true":"false"} data-r=${B?.rarity??"common"}>
        <span class="ic"><lg-item-art item=${d} size="40"></lg-item-art></span><span class="tx"><b>${k}</b><small>${T}</small></span><span class="n">×${w}</span></button></li>`},h=this.#s(s,m)-(e.boost===m?1:0),g=this.#s(s,b)-(e.boost===b?1:0);h>0&&n.push(l(m,h,this._way==="star","Звезда",`+${G}% к шансу, вещь может сломаться`)),g>0&&n.push(l(b,g,this._way==="sphere","Сфера","неудача не ломает: заточка −1"));for(let d=y;d<=x;d++){let w=(r[d]??0)-(e.boost===v(d)?1:0);w>0&&n.push(l(v(d),w,this._way==="seal"&&this._seal===d,`Печать ${d}`,`точно, без риска - до +${d}`))}return i`<section class="panel left" aria-label="Герой и материалы">${this.#l()}<div class="in">
      <h3>Снаряжение</h3><p class="sub">Перетащи вещь на наковальню или нажми на неё</p>
      <lg-hero-doll side class=${`st-${this.#h.style}`} lamp=${this.#h.style==="legion"?"x-apse":"x-lamp"} .hero=${o} size=${this._narrow?190:200} ?compact=${this._narrow} pick ?paused=${this.#g.bg} .opened=${this._on??0} .away=${e.doll}
        @lg-item-pick=${d=>{d.stopPropagation()}}></lg-hero-doll>
      <div class="sep"></div>
      <h3>Материалы</h3><p class="sub">Перетащи в гнездо усилителя или нажми</p>
      <div class="matbox">${n.length?i`<ul class="mats">${n}</ul>`:e.boost?i`<p class="empty">Всё в гнезде</p>`:i`<p class="empty">Материалов нет. Звёзды дают награды Гильдии, сферы и печати - Арены.</p>`}</div>
    </div></section>`}#B(t){let e=this.#r(t.bag),a=s=>{let r=s===y?0:Math.min(Math.floor((e[s-1]??0)/_),Math.floor(t.view.coins/z(s))),o=s===y?"основа, из наград Арены":`точно до +${s}`;return i`<li><button class=${e[s]?"mat":"mat zero"} type="button" aria-pressed=${s===this._forge?"true":"false"} data-r=${f(v(s))?.rarity??"rare"}
        ?disabled=${s===y} @click=${()=>{this._busy||(this._forge=s,this._made="")}}>
        <span class="ic"><lg-item-art item=${v(s)} size="40"></lg-item-art></span>
        <span class="tx"><b>Печать ${s}</b><small>${o}${r?i` · <em>можно сковать: ${r}</em>`:u}</small></span><span class="n">×${e[s]??0}</span></button></li>`};return i`<section class="panel left" aria-label="Печати">${this.#l()}<div class="in">
      <h3>Печати Ауруса</h3><p class="sub">Нажми на печать - посередине её ковка из трёх младших</p>
      <ul class="mats">${Array.from({length:x-y+1},(s,r)=>x-r).map(a)}</ul>
    </div></section>`}#e(t,e){this._busy||(this._way=t,e!==void 0&&(this._seal=e),this._ask=!1)}#f(t){return t.bag.items.find(e=>e.id===this._on&&(e.place==="bag"||e.place==="worn"))??null}#i(t){let e=++this.#x;this._toast=t,j(At).then(()=>{this.#x===e&&(this._toast="")})}async#T(t,e){let a=this.#f(t),s=a?f(a.item):void 0,r=this.ch;if(!(!a||!s||!r||this._busy)){this._ask=!1,this._busy=!0,this._toast="";try{let o=e==="seal"&&this._seal!==null?{seal:this._seal}:{},n=await this.#u("enchant",{id:a.id,enh:a.enh,way:e,...o,price:X(s,a.enh)});if(n==="down")this.#i("Шлюз не ответил - попробуй ещё раз");else if(!n.ok)n.error===N?this.#m():this.#i(n.error);else if(this.ch===r){let l=n.reply??{},h=typeof l.enh=="number"?l.enh:a.enh;l.result==="up"?this._last={ok:!0,text:`Удача! Теперь +${h}`}:l.result==="save"?this._last={ok:!1,text:`Не вышло. Сфера спасла вещь: +${h}`}:l.result==="keep"?this._last={ok:!1,text:`Не вышло. Заточка осталась +${h}`}:l.result==="broke"&&(this._last={ok:!1,text:"Не вышло - вещь сломалась"},this._on=null),(l.result==="up"||l.result==="save"||l.result==="keep"||l.result==="broke")&&(this._way="plain")}}finally{this._busy=!1}}}async#D(t){let e=this.ch;if(!(!e||this._busy)){this._busy=!0,this._toast="",this._made="";try{let a=await this.#u("sealCraft",{n:t,price:z(t)});a==="down"?this.#i("Шлюз не ответил - попробуй ещё раз"):a.ok?this.ch===e&&(this._made=`Готово: печать ${t}`):a.error===N?this.#m():this.#i(a.error)}finally{this._busy=!1}}}#P(t){let e=this.#f(t),a=e?f(e.item):void 0,s=this.#r(t.bag),r=this.#s(t.bag,m),o=this.#s(t.bag,b),n=e?.enh??0,l=n+1,h=n>=x,g=this._way==="star"&&!r||this._way==="sphere"&&!o||this._way==="seal"&&!(s[this._seal??0]??0)?"plain":this._way,d=g==="seal"&&(this._seal??0)<l,w=e&&!h?nt(n,g,g==="seal"?this._seal??void 0:void 0):0,A=e&&a&&!h?X(a,n):0,k=(g==="plain"||g==="star")&&w<100,T=!!e&&!h&&A>t.view.coins,B=e&&!h&&g==="seal"&&!d?this._seal??0:0,$=Array.from({length:Math.max(0,B-Math.max(l,y))},(p,P)=>Math.max(l,y)+P).find(p=>(s[p]??0)>0)??null,H=!!e&&!h&&e.place==="worn"&&k,E=g==="star"?m:g==="sphere"?b:g==="seal"&&this._seal!==null?v(this._seal):null,S=g==="star"?["Звезда",`+${G}% к шансу`]:g==="sphere"?["Сфера","вещь не сломается"]:g==="seal"?[`Печать ${this._seal??""}`,d?`только до +${this._seal??""}`:"точно, без риска"]:null,D=E?t.bag.items.find(p=>p.place==="bag"&&p.item===E):void 0,C=a?.stats??{},_t=V(C,n),$t=V(C,Math.min(x,l)),Y=Object.keys(C).filter(p=>(C[p]??0)>0).slice(0,5),kt=!e||h?"":g==="seal"?d?`Печать ${this._seal??""} точит только до +${this._seal??""}`:"Без риска: печать точит наверняка":g==="sphere"?`Неудача: заточка −1 (станет +${Math.max(0,n-1)})`:w>=100?"Без риска":"Неудача: вещь сломается";return i`
      <div class="stage">
        <span class="glow" aria-hidden="true"></span>
        <lg-icon class="anv" set="ui" name="anvil"></lg-icon>
        ${e&&a?i`<button class="sock item" type="button" data-r=${a.rarity} data-tip=${e.id} data-drag="anvil" data-id=${e.id} aria-label=${`${a.name}: убрать с наковальни`}>
            ${n?i`<span class="enh">+${n}</span>`:u}<lg-item-art item=${e.item} size="92"></lg-item-art></button>`:i`<div class="sock item none"><span class="hint">Перетащи сюда вещь с героя или из сумки</span></div>`}
        <div class="boostw">
          ${E?i`<button class="sock boost" type="button" data-r=${f(E)?.rarity??"rare"} data-tip=${D?.id??u}
              data-drag=${D?"boost":u} data-id=${D?.id??u}
              aria-label=${`${S?.[0]??""}: убрать из гнезда`}><lg-item-art item=${E} size="56"></lg-item-art></button>`:i`<div class="sock boost none"><span class="hint">Усилитель</span></div>`}
          <span class="lb">${S?i`<b>${S[0]}</b>${S[1]}`:"звезда, сфера или печать"}</span>
        </div>
      </div>
      ${e&&a?i`<p class="name" data-r=${a.rarity}>${a.name}</p>
        <div class="lvl">${h?i`<span>+${x} - предел</span>`:i`<span>+${n}</span><i></i><span class="to">+${l}</span>`}</div>`:u}
      ${this._last?i`<p class=${this._last.ok?"last ok":"last bad"} role="status">${this._last.text}</p>`:u}
      <div class="sheet">
        <div class="box"><h4>Характеристики</h4>
          ${Y.length?Y.map(p=>i`<div class="row"><span>${Ht[p]??p}</span><b>${_t[p]} <span class="up">→ ${$t[p]}</span></b></div>`):i`<p class="risk">Положи вещь - покажем, что вырастет</p>`}
        </div>
        <div class="box odds"><h4>Шанс</h4>
          <div class="pct">${e&&!h?`${w}%`:"-"}</div>
          <div class="bar"><i ${dt(p=>{p instanceof HTMLElement&&(p.style.transform=`scaleX(${w/100})`)})}></i></div>
          <p class=${k||d?"risk bad":"risk"}>${kt}</p>
          <div class="pay"><span>Цена</span>${e&&!h?i`<lg-coins short .n=${A}></lg-coins>`:i`<span>-</span>`}</div>
          <div class="pay"><span>У тебя</span><lg-coins short .n=${t.view.coins}></lg-coins></div>
        </div>
      </div>
      <div class="track" aria-label="Шкала заточки">
        <div class="pips">${Array.from({length:x},(p,P)=>P+1).map(p=>i`<span class=${p<=n?"pip done":p===l&&e?"pip next":"pip"}
          title=${`+${p}: шанс ${W[p]??0}%`}>+${p}<small>${W[p]??0}%</small></span>`)}</div>
        <div class="lg"><span>Шанс каждого шага заточки</span><span>Сфера - не ломает, печать N - точно до +N</span></div>
      </div>
      <div class="go">
        ${this._ask?i`<button class="btn warn" type="button" ?disabled=${T||this._busy||this._wait} @click=${p=>{p.detail>1||performance.now()-this.#$<400||this.#T(t,g)}}>Точно? Вещь может сломаться</button>`:i`<button class="btn" type="button" ?disabled=${!e||h||d||T||this._busy||this._wait} @click=${()=>{k?(this._ask=!0,this.#$=performance.now()):this.#T(t,g)}}>${h?"Предел":`Усилить до +${l}`}</button>`}
        ${T?i`<p class="why">Не хватает монет</p>`:u}
        ${$!==null?i`<p class="why cheap"><span>Хватит печати ${$}</span> <button class="take" type="button" ?disabled=${this._busy}
            @click=${()=>{this.#e("seal",$)}}>Взять печать ${$}</button></p>`:u}
        ${H?i`<p class="why bad">Надета: если сломается - снимется с героя</p>`:u}
      </div>`}#O(t){let e=this.#r(t.bag),a=this._forge,s=e[a-1]??0,r=z(a),o=s>=_&&t.view.coins>=r;return i`
      <h3>Ковка печати ${a}</h3><p class="sub">Печать N точит наверняка до +N. Три печати - одна старше.</p>
      <div class="forge">
        <div class="trio">${[0,1,2].map(n=>n<s?i`<div class="sock" data-r="rare"><lg-item-art item=${v(a-1)} size="66"></lg-item-art></div>`:i`<div class="sock none"><span class="hint">${a-1}</span></div>`)}</div>
        <div class="hearth"><span class="fire" aria-hidden="true"></span>горн</div>
        <div class="sock res" data-r="epic"><lg-item-art item=${v(a)} size="104"></lg-item-art><span class="enh">${a}</span></div>
      </div>
      <p class="gives">Печать ${a}: заточка до <b>+${a}</b> без риска</p>
      <div class="sheet one"><div class="box">
        <div class="row"><span>Нужно</span><b>${_} печати ${a-1} <span class=${s>=_?"up":""}>(есть ${s})</span></b></div>
        <div class="row"><span>Цена</span><b><lg-coins short .n=${r}></lg-coins></b></div>
      </div></div>
      ${this._made?i`<p class="last ok" role="status">${this._made}</p>`:u}
      <div class="go"><button class="btn" type="button" ?disabled=${!o||this._busy||this._wait} @click=${()=>{this.#D(a)}}>Сковать печать ${a}</button>
        ${o?u:i`<p class="why">${s<_?`Не хватает печатей ${a-1}: ${_-s}`:"Не хватает монет"}</p>`}</div>`}#j(t){let e=(a,s)=>i`<button type="button" role="tab" aria-selected=${this._tab===a?"true":"false"}
      @click=${()=>{this._tab=a}}>${s}</button>`;return i`<section class="panel mid" aria-label="Наковальня">${this.#l()}<div class="in">
      <div class="vsw" data-on=${this._tab} role="tablist" aria-label="Что делаем"><i class="thumb" aria-hidden="true"></i>${e("ench","Заточка")}${e("seal","Печати")}</div>
      ${this._tab==="ench"?this.#P(t):this.#O(t)}
    </div></section>`}#N(t,e){return i`<section class="panel right" aria-label="Сумка">${this.#l()}<div class="in">
      <lg-hero-bag simple .bag=${t.bag} .opened=${this._on??0} .away=${e.bag} 
        @lg-item-pick=${a=>{a.stopPropagation()}}></lg-hero-bag>
    </div></section>`}#q(){let t=(e,a)=>i`<button type="button" role="tab" aria-selected=${this._pane===e?"true":"false"}
      @click=${()=>{this._pane=e}}>${a}</button>`;return i`<div class="pane vsw" data-on=${this._pane==="bag"?"seal":"ench"} role="tablist" aria-label="Что показать"><i class="thumb" aria-hidden="true"></i>${t("gear","Снаряжение")}${t("bag","Сумка")}</div>`}willUpdate(t){this.paused=this.#g.bg,t.has("ch")&&(this.#p=!1,this.#c=0),(t.has("ch")||t.has("open")&&this.open)&&(this._made=""),(t.has("ch")||t.has("open")&&!this.open)&&(this._card=null,this.#y.reset())}render(){this._items;let t=this.#t.data,e=t?this.#R(t):null;return i`<lg-window ?open=${this.open} heading="Наковальня">${t&&e?i`<div class="wb"><div class="cols" data-pane=${this._pane}>
        ${this.#j(t)}${this.#q()}${this.#L(t,e)}${this.#N(t,e)}</div></div>${this.#y.render()}${this.#M()}`:this.#A()}
      ${this._wait?i`<p class="sub">Подходим к наковальне…</p>`:u}
      ${this._toast?i`<p class="toast bad" role="alert">${this._toast}</p>`:u}</lg-window>`}};customElements.get("lg-anvil-window")||customElements.define("lg-anvil-window",Q);export{Q as LGAnvilWindow};
