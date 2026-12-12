import{c as dt}from"/next/a/chunk-YPAAAIEN.js";import"/next/a/chunk-VMRWTGLX.js";import"/next/a/chunk-2GREUULQ.js";import"/next/a/chunk-SZOAWJK5.js";import{a as st,c as lt}from"/next/a/chunk-OJDGST5B.js";import{a as pt}from"/next/a/chunk-HBE4C4ZM.js";import"/next/a/chunk-43IFA7A2.js";import"/next/a/chunk-INS56U2Q.js";import{a as ot}from"/next/a/chunk-BS237DTH.js";import{d as X,e as it,f as nt,h as L}from"/next/a/chunk-NAMJLQXU.js";import{a as at,b as rt}from"/next/a/chunk-OO6LY3HL.js";import"/next/a/chunk-WRHF7T25.js";import"/next/a/chunk-RJKY4WLK.js";import"/next/a/chunk-FL3IMBON.js";import"/next/a/chunk-U7YGKJJ4.js";import"/next/a/chunk-QZW3RMCG.js";import{a as et}from"/next/a/chunk-JXSRAFQM.js";import{a as A}from"/next/a/chunk-JADYYG6Z.js";import"/next/a/chunk-7HRWHLTG.js";import{a as tt}from"/next/a/chunk-YP3WPYVZ.js";import{Hb as Y,Ib as G,Jb as K,Kb as Z,Lb as F,Ub as Q,r as N,s as W,sa as S,ta as $,ua as B,va as k,wa as _,xa as E,ya as j,za as J}from"/next/a/chunk-F3MCT6IU.js";import{b as w,c as i,f as d,i as I}from"/next/a/chunk-KU4QNH4I.js";import{c as h,d as y,e as x,g as b}from"/next/a/chunk-EM2DSG5S.js";h();x();b();h();x();b();var ct=w`
  :host { display: contents; }
  lg-window { --lg-win-w: 1640px; --lg-win-pic-r: 640px; }   /* 07.12: рисунок стиля в шапке (x-head) - левее, справа в шапке счётчик боёв и «Купить бой» */
  .av-root { position: relative; padding: 6px 0 4px; }
  h3 { display: flex; align-items: center; gap: 8px; margin: 0; font: var(--gw-hdw, 700) 18px/1.1 var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }   /* 07.12 (Уга-Буги): обводка букв - --gw-hd-stroke */
  h3 lg-icon, .btn lg-icon { --lg-icon-size: 18px; flex: none; }
  .lab { font: 600 12px/1 var(--gw-tx); color: var(--gw-mute); letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
  .tag { text-decoration: none; color: var(--gw-ar-tag); font: inherit; font-size: .8em; }

  /* карточка блока: рамка, линия внутри (ручка стиля --gw-card-line) */
  /* 07.12: отсек - ручки отсеков окна «Герой» (рамка, узор, тень, гвозди --gw-panel-frame) и скотч над ним (--gw-sec-deco: block) */
  .sec { position: relative; border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line)); border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card);
    box-shadow: var(--gw-panel-sh, none); outline: var(--gw-card-line); outline-offset: -7px; clip-path: var(--gw-panel-clip, none); }   /* 07.12 (Уга-Буги): скол края - --gw-panel-clip */
  .sec::after { content: ""; position: absolute; inset: calc(var(--gw-panel-bw, 3px) * -1); z-index: 1; border-radius: var(--gw-rc); background: var(--gw-panel-frame, none); pointer-events: none; }
  .sec > .deco { display: var(--gw-sec-deco, none); position: absolute; top: var(--gw-deco-y, -18px); z-index: 9; --lg-icon-w: var(--gw-deco-w, 44px); --lg-icon-h: var(--gw-deco-h, 32px); pointer-events: none; }
  .sec > .deco.l { left: var(--gw-deco-x, 20px); rotate: var(--gw-deco-tilt, 0deg); }
  .sec > .deco.r { right: var(--gw-deco-x, 20px); transform: scaleX(-1); rotate: calc(var(--gw-deco-tilt, 0deg) * -1); }

  /* 07.12 (Легион «Храм»): жирные подписи и числа Арены (ники в списках, очки, счёт) - шрифт --gw-ar-bold (у Легиона заголовки - тонкая
     антиква Forum, жирные мелкие подписи ею не читаются), бирки ников на сцене - --gw-ar-nm-font (имя - как у Уга-Буги); пусто - --gw-hd, --gw-bt */
  /* кнопки: общие .btn каркаса + свои варианты */
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; white-space: nowrap; font-size: 14px; }
  .btn.cut { clip-path: var(--gw-ar-cut); padding: 0 28px; }
  /* 07.12: «Атака» - ручки стиля: узор поверх цвета (Обезьяны: косая полоса штампа), скругление, обводка, наклон, шрифт */
  .btn.atk { width: 100%; min-height: 46px; font-size: 17px; background: var(--gw-ar-atk-pat, none), var(--gw-ar-atk); color: var(--gw-ar-on-atk);
    border-radius: var(--gw-ar-atk-r, var(--gw-rb)); outline: var(--gw-ar-atk-out, var(--gw-btn-dash, none)); rotate: var(--gw-ar-atk-tilt, var(--gw-btn-tilt, 0deg));
    font-family: var(--gw-ar-atk-font, var(--gw-bt)); letter-spacing: var(--gw-ar-atk-ls, normal); text-transform: var(--gw-ar-atk-case, none); }
  .btn.inv { background: var(--gw-ar-btn-pat, none), var(--gw-ar-btn); color: var(--gw-ar-on-btn); }   /* 07.12 (Легион): узор кнопки - --gw-ar-btn-pat (сусальное золото) */
  .btn.armed { background: var(--gw-ar-atk) !important; color: var(--gw-ar-on-atk) !important; }
  .btn:disabled { background: var(--gw-ar-dis); color: var(--gw-on-ar-dis); border-color: var(--gw-ar-disl); cursor: default; transform: none; }
  .badge { min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: var(--gw-badge); color: var(--gw-on-badge); font: 700 11px/20px var(--gw-tx); text-align: center; }
  .btn:focus-visible, .cupb:focus-visible, .cm:focus-visible, .defbtn:focus-visible, .jl li:focus-visible, .jrbig:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }

  /* шапка справа: «Осталось боёв» и «Купить бой» */
  .hfl { display: flex; align-items: center; justify-content: flex-end; gap: 10px; }
  .hn { font: 800 26px/1 var(--gw-num, var(--gw-hd));   /* 07.12: шрифт чисел - --gw-num */ white-space: nowrap; color: var(--gw-ink); }
  .hn small { font: 600 14px/1 var(--gw-tx); color: var(--gw-mute); }
  .buy { min-height: 36px; font-size: 12.5px; background: var(--gw-ar-btn-pat, none), var(--gw-ar-btn); color: var(--gw-ar-on-btn); }
  .cn { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; } .cn > span { display: inline-flex; align-items: center; gap: 3px; } .cn lg-icon { --lg-icon-size: 16px; }

  /* верх: левая колонка | соперники */
  .wrow { display: grid; grid-template-columns: 341px minmax(0, 1fr); gap: 24px; align-items: stretch; }
  .wleft { display: flex; flex-direction: column; gap: 14px; }
  .wright { display: flex; flex-direction: column; min-width: 0; }

  /* «Топ арены» */
  .topa { padding: 14px 16px; }
  .tah { display: flex; align-items: center; gap: 10px; }
  .cupb { flex: none; padding: 4px; border: 0; border-radius: 12px; background: none; cursor: pointer; --lg-icon-size: 72px; --lg-icon-h: 82px; transition: transform .15s ease-out; }
  .cupb:hover { transform: translateY(-2px) scale(1.04); }
  .tah .big { display: block; font: 800 40px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); margin: 3px 0 4px; font-variant-numeric: tabular-nums; }
  .sub2 { font-size: 12.5px; color: var(--gw-mute); } .sub2 b { color: var(--gw-ink); }
  .t3 { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 4px; }
  /* 07.12: строки списков Арены (топ, журнал, «Победа / Поражение») - ручки стиля «ящичек»: фон и рамка (--gw-well, --gw-well-bd) */
  .t3 li { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 4px 8px; border-radius: var(--gw-rt);
    border: var(--gw-well-bd, 0); background: var(--gw-well, var(--gw-soft)); font-size: 13px; }
  .t3 li.e0 { display: block; color: var(--gw-mute); }
  .t3 b { font: 700 13px/1.1 var(--gw-ar-bold, var(--gw-hd)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .t3 li > span:last-child { font: 700 12.5px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-mute); white-space: nowrap; }
  .pl { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid rgba(0, 0, 0, .6); font: 800 11px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-on-ar-g); background: var(--gw-chip); }
  .pl.g1 { background: var(--gw-ar-g1); } .pl.g2 { background: var(--gw-ar-g2); } .pl.g3 { background: var(--gw-ar-g3); }
  .pl.plm { width: auto; min-width: 22px; padding: 0 4px; border-radius: 11px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); }
  .t3 li.gap { display: block; padding: 0; border: 0; background: none; text-align: center; color: var(--gw-mute); line-height: 8px; letter-spacing: .3em; }
  .t3 li.me { border: 1.5px solid var(--gw-acc); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); }
  .t3 li.me > span:last-child { color: var(--gw-title); }
  .t3 li.me em { margin-left: 4px; padding: 2px 5px 1px; border-radius: 2px; background: var(--gw-acc); color: var(--gw-on-acc); font: 700 10px/1.2 var(--gw-tx); font-style: normal; text-transform: uppercase; letter-spacing: .05em; vertical-align: 1px; }
  .prize2 { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
  .plab { font: 600 12px/1.2 var(--gw-tx); color: var(--gw-mute); white-space: nowrap; flex: none; }
  .pzg { display: inline-flex; align-items: center; gap: 9px; padding: 4px 10px 4px 6px; border-radius: var(--gw-rt); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); }
  .pi { display: inline-flex; align-items: center; gap: 5px; cursor: help; font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .pi + .pi { padding-left: 9px; border-left: 1px solid color-mix(in srgb, var(--gw-acc) 35%, transparent); }
  .pi lg-item-art { width: 22px; height: 22px; }
  .tm { display: flex; align-items: center; gap: 6px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--gw-sep); font-size: 12.5px; color: var(--gw-mute); --lg-icon-size: 15px; }
  .tm b { color: var(--gw-ink); font: 700 12.5px/1 var(--gw-ar-bold, var(--gw-hd)); font-variant-numeric: tabular-nums; }

  /* «Победы сегодня» */
  .wmini { padding: 14px 16px; }
  .dwh { display: flex; justify-content: space-between; align-items: baseline; }
  .dwn { font-size: 13px; color: var(--gw-mute); } .dwn b { font: 800 22px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); }
  .bar5 { position: relative; height: 70px; margin: 8px 24px 0; }
  .b5t { position: absolute; left: 0; right: 0; top: 22px; height: 12px; border-radius: 6px; background: var(--gw-xpbg); border: 1.5px solid rgba(0, 0, 0, .6); overflow: hidden; }
  .b5t i { display: block; height: 100%; background: var(--gw-xp); border-radius: 6px; transform-origin: 0 50%; transform: scaleX(var(--p, 0)); transition: transform .4s ease-out; }
  .tk { position: absolute; top: 24px; left: calc(var(--at) * 1%); width: 2px; height: 9px; margin-left: -1px; background: rgba(0, 0, 0, .5); }
  .cm { position: absolute; top: -6px; left: calc(var(--at) * 1%); width: 54px; margin-left: -27px; display: flex; flex-direction: column; align-items: center; padding: 0; border: 0; background: none; cursor: pointer; --lg-icon-size: 50px; --lg-icon-h: 46px; }
  .cm small { font: 700 11px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-mute); }
  .cm.got small, .cm.rdy small { color: var(--gw-title); }
  .cm.lock lg-icon { opacity: .55; }
  .cm.next::before { content: ""; position: absolute; top: -4px; left: -3px; width: 60px; height: 56px; border-radius: 50%; border: 1.5px dashed var(--gw-ar-next); }
  .cm.next small { color: var(--gw-ar-next); }
  .cm.rdy lg-icon { animation: rdy .8s ease-in-out infinite alternate; }
  @keyframes rdy { from { transform: translateY(0); } to { transform: translateY(-3px); } }
  .chp { position: absolute; z-index: 8; top: 62px; left: calc(var(--at) * 1%); transform: translateX(-50%); width: max-content; max-width: 220px; padding: 8px 12px 10px; text-align: center;
    border: 3px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-card); color: var(--gw-ink); box-shadow: 0 8px 22px rgba(0, 0, 0, .35); font: 600 12.5px/1.35 var(--gw-tx); }
  .chp > b { display: block; font: 700 13px var(--gw-ar-bold, var(--gw-hd)); margin-bottom: 7px; } .chp small { display: block; margin-top: 6px; color: var(--gw-mute); font-size: 11px; }
  .chp .btn { margin-top: 8px; min-height: 36px; }
  .rw { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; justify-content: center; }
  .ri { position: relative; min-width: 38px; height: 38px; padding: 0 4px; border-radius: 8px; background: var(--gw-chip); display: grid; place-items: center; border: 2px solid var(--gw-sep); }
  .ri[data-r="rare"] { border-color: var(--gw-r-rare); }
  .ri lg-item-art { width: 30px; height: 30px; }
  .ri b { position: absolute; right: -6px; bottom: -6px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: var(--gw-toast); color: var(--gw-on-toast); font: 800 11px/18px var(--gw-hd); text-align: center; }

  /* соперники */
  .sech { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; align-items: end; margin-bottom: 16px; }
  .sech h3 { font-size: 26px; gap: 10px; } .sech h3 lg-icon { --lg-icon-size: 26px; color: var(--gw-acc); }
  .refresh { width: 100%; min-height: 38px; font-size: 13.5px; }
  .soon2 { padding: 3px 6px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 11px/1 var(--gw-tx); }
  .offs { flex: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 0; padding: 0; list-style: none; align-items: stretch; }
  .off { display: flex; flex-direction: column; padding: 14px 16px 16px; }
  .off .defw { flex: 1; display: flex; }
  .off .scene { flex: 1; min-height: 260px; aspect-ratio: auto; }
  .offh { margin: 12px 0 0; text-align: center; } .offh b { font: 700 18px/1.1 var(--gw-ar-bold, var(--gw-hd)); }
  .dl { display: flex; justify-content: space-between; gap: 8px; margin: 12px 0; padding: 8px 12px; border-radius: var(--gw-rt); background: var(--gw-well, var(--gw-soft));
    border: var(--gw-well-bd, 1px solid var(--gw-sep)); font: 700 15px/1.2 var(--gw-tx); }
  .dl .w { color: var(--gw-ar-win); } .dl .l { color: var(--gw-ar-lose); }
  .ghost { opacity: .6; } .offnote { grid-column: 1 / -1; text-align: center; }
  .plate { display: inline-flex; align-items: center; gap: 8px; padding: 7px 16px; border: 3px solid var(--gw-line); border-radius: var(--gw-rb); background: var(--gw-card); color: var(--gw-title); font: 700 16px var(--gw-ar-bold, var(--gw-hd)); }

  /* сцена: фон локации дня, табличка силы, клин из 5 (места 0 впереди, 1-2 середина, 3-4 сзади) */
  .defw { position: relative; }
  /* 07.12: табличка силы - ручки стиля (Обезьяны: сосновая дощечка с гвоздями, как ярлык заголовка) */
  .dpow { position: absolute; z-index: 7; left: 50%; top: 10px; transform: translateX(-50%); display: inline-flex; align-items: baseline; gap: 8px; padding: var(--gw-ar-pow-pad, 6px 14px 5px); border-radius: 3px;
    background: var(--gw-ar-pow, var(--gw-ar-plq)); color: var(--gw-on-ar-pow, var(--gw-on-ar-plq)); font: 600 13px/1 var(--gw-tx); box-shadow: 0 4px 12px rgba(0, 0, 0, .45); white-space: nowrap; }
  .dpow b { font: 800 22px/1 var(--gw-num, var(--gw-hd)); }
  .big .dpow { padding: 8px 18px 7px; font-size: 15px; } .big .dpow b { font-size: 28px; }
  .scene { position: relative; display: block; width: 100%; border: 2px solid rgba(0, 0, 0, .7); border-radius: 6px; overflow: hidden; box-shadow: 0 0 0 1.5px var(--gw-ar-frame), inset 0 0 30px rgba(0, 0, 0, .4);
    background: var(--gw-chip) center bottom / cover no-repeat; background-image: var(--bg, none); aspect-ratio: 384 / 250; container-type: size; }
  .mw { position: absolute; inset: 0; --u: min(calc(100cqw / 130), calc(100cqh / 85)); }
  .mh { position: absolute; left: calc(var(--x) * 1% - var(--k) * 15 * var(--u)); bottom: calc(var(--y) * 1%); --fw: calc(var(--k) * 30 * var(--u)); width: var(--fw); }
  button.mh { padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
  button.mh:hover .nm, button.mh:focus-visible .nm { outline: 2px solid var(--gw-acc); }
  .mh.p0 { --x: 52; --y: 9; --k: 1; z-index: 3; } .mh.p1 { --x: 34; --y: 24; --k: .84; z-index: 2; } .mh.p2 { --x: 69; --y: 26; --k: .84; z-index: 2; }
  .mh.p3 { --x: 17; --y: 36; --k: .72; z-index: 1; } .mh.p4 { --x: 85; --y: 38; --k: .72; z-index: 1; }
  /* человечек: рамка .f (ширина --fw, 120×170), холст героя больше рамки (как окно «Гильдия»: 1,9 ширины, срез полей сбоку и сверху) */
  .f { position: relative; display: block; width: var(--fw); aspect-ratio: 120 / 170; }
  .f lg-hero-art { position: absolute; left: calc(var(--fw) * -0.456); top: calc(var(--fw) * -0.57);
    --lg-hero-w: calc(var(--fw) * 1.9) !important; --lg-hero-h: calc(var(--fw) * 2.111) !important; pointer-events: none; }
  .r .f lg-hero-art { transform: scaleX(-1); }
  /* 07.12 (Уга-Буги): шрифт бирки ника на сцене - --gw-ar-nm-font (Rubik Mono One слишком широк - Golos Text) */
  .nm { position: absolute; left: 50%; top: calc(100% - 6px); transform: translateX(-50%); display: flex; align-items: center; gap: 4px; max-width: 120px; width: max-content;
    padding: 3px 7px 2px 3px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 var(--fs, 11.5px)/1 var(--gw-ar-nm-font, var(--gw-bt)); white-space: nowrap; z-index: 6; box-shadow: 0 2px 4px rgba(0, 0, 0, .45); }
  .nm b { flex: none; display: grid; place-items: center; min-width: 17px; height: 15px; padding: 0 3px; border-radius: 2px; background: var(--gw-ar-lv); color: var(--gw-on-ar-lv); font: 800 10px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .nm.ld b { background: var(--gw-ar-g1); color: var(--gw-on-ar-g); }
  .nm span { overflow: hidden; text-overflow: ellipsis; }
  .nm.w2 { white-space: normal; max-width: 92px; --fs: 9px; } .nm.w2 span { line-height: 1.12; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .mhe .f { display: grid; place-items: center; border: 3px dashed color-mix(in srgb, var(--gw-ar-plq) 70%, transparent); border-radius: 14px; background: rgba(0, 0, 0, .18);
    font: 900 calc(var(--fw) * .4) var(--gw-hd); color: var(--gw-ar-plq); }

  /* низ: журнал | оборона | кнопки отряда */
  .cdef { display: grid; grid-template-columns: 320px minmax(0, 1fr) 280px; gap: 22px; align-items: stretch; padding: 18px; margin-top: 22px; }
  .mine { display: flex; flex-direction: column; gap: 10px; padding-right: 22px; border-right: 1px solid var(--gw-sep); min-width: 0; }
  .mine h3 { font-size: 16px; }
  .jl { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .jl li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 8px; align-items: baseline; padding: 7px 10px; border-radius: var(--gw-rt);
    border: var(--gw-well-bd, 0); background: var(--gw-well, var(--gw-soft)); font-size: 12.5px; cursor: pointer; }
  .jl li.e0 { display: block; color: var(--gw-mute); cursor: default; }
  .jl li.ok { box-shadow: inset 3px 0 0 var(--gw-ar-win); } .jl li.bad { box-shadow: inset 3px 0 0 var(--gw-ar-lose); }
  .jl b { font: 700 12.5px/1 var(--gw-ar-bold, var(--gw-hd)); } .jl em { font: 800 12.5px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; }
  .jl li.ok b, .jl li.ok em { color: var(--gw-ar-win); } .jl li.bad b, .jl li.bad em { color: var(--gw-ar-lose); }
  .jl span { color: var(--gw-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  /* 07.12: «Весь журнал» - ручки стиля (Обезьяны: красный штамп «Выбросить» окна «Герой» - те же --gw-drop, --gw-drop-bd, --gw-drop-r) */
  .jrbig { display: inline-flex; align-items: center; gap: 12px; width: 100%; min-height: 46px; margin-top: auto; padding: 6px 18px 6px 14px; border-radius: var(--gw-ar-jr-r, var(--gw-rb));
    border: var(--gw-ar-jr-bd, 2px solid var(--gw-ar-tag)); background: var(--gw-ar-jr, color-mix(in srgb, var(--gw-ar-tag) 16%, var(--gw-card)));
    color: var(--gw-on-ar-jr, var(--gw-ink)); font: 700 15px/1.15 var(--gw-bt); cursor: pointer; text-align: left; --lg-icon-size: 26px; }
  /* 07.12 (Чёртики): текст, подпись и значок, наведение «Весь журнал» - ручки (липовая бирка: выжженные буквы, бордо); пусто - как раньше */
  .jrbig lg-icon { color: var(--gw-ar-jr-sub, var(--gw-ar-tag)); } .jrbig small { font: 600 12px/1 var(--gw-tx); color: var(--gw-ar-jr-sub, var(--gw-ar-tag)); }
  .jrbig:hover { background: var(--gw-ar-jr-hov, color-mix(in srgb, var(--gw-ar-tag) 26%, var(--gw-card))); }
  .defbtn { display: block; cursor: pointer; min-width: 0; border-radius: 6px; }
  .defbtn .scene { height: 260px; aspect-ratio: auto; }
  .defbtn:hover .scene { box-shadow: 0 0 0 2px var(--gw-title), inset 0 0 30px rgba(0, 0, 0, .4); }
  .side { display: flex; flex-direction: column; gap: 10px; }
  .side h3 { margin-bottom: 6px; }
  .side .btn { width: 100%; }
  /* 07.12: кнопки отряда и «Другие соперники» без заливки - ручки стиля (Обезьяны: прямоугольные доски без пунктира и наклона) */
  .side .btn.ghost, .btn.ghost.refresh { border-radius: var(--gw-ar-ghost-r, var(--gw-rb)); outline: var(--gw-ar-ghost-out, var(--gw-btn-dash, none));
    rotate: var(--gw-ar-ghost-tilt, var(--gw-btn-tilt, 0deg)); box-shadow: var(--gw-ar-ghost-sh, var(--gw-bsh)); }
  .bots { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding-top: 8px; border-top: 1px dashed var(--gw-sep); }
  .bots .lab { grid-column: 1 / -1; } .bots .btn { min-height: 36px; font-size: 12.5px; }
  .side .leave { width: auto; align-self: flex-end; margin-top: auto; min-height: 34px; padding: 0 12px; font-size: 12.5px; color: var(--gw-mute); }

  /* карточка героя у героя (щелчок по любому герою): поверх всего, стрелка к герою */
  .hpop { position: absolute; z-index: 40; box-sizing: border-box; width: 500px; padding: 12px 14px; border-radius: var(--gw-rc); border: 2px solid var(--gw-acc);
    background: var(--gw-pat), var(--gw-bg); box-shadow: 0 24px 60px rgba(0, 0, 0, .7); animation: popin .16s ease-out; }
  .hpop::before { content: ""; position: absolute; left: var(--ax, 50%); top: -12px; width: 22px; height: 22px; margin-left: -11px; background: var(--gw-bg);
    border-left: 2px solid var(--gw-acc); border-top: 2px solid var(--gw-acc); border-radius: 2px 0 0 0; transform: rotate(45deg); }
  .hpop.above::before { top: auto; bottom: -12px; transform: rotate(225deg); }
  @keyframes popin { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
  @media (max-width: 560px) { .hpop { width: calc(100% - 16px); left: 8px !important; } .hpop .hpb { grid-template-columns: 1fr; } }

  /* ниже 5 уровня: окно видно, но закрыто полупрозрачным экраном */
  .lockscr { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; background: color-mix(in srgb, var(--gw-bg) 72%, transparent); border-radius: var(--gw-r); }
  .lockscr .plate { font-size: 19px; }
  .tip { position: absolute; z-index: 30; max-width: 250px; padding: 8px 11px; border-radius: var(--gw-rt); background: var(--gw-toast); color: var(--gw-on-toast); font: 500 12px/1.4 var(--gw-tx); box-shadow: 0 6px 18px rgba(0, 0, 0, .35); pointer-events: none; }
  .tip b { display: block; color: var(--gw-title); font: 700 13px var(--gw-ar-bold, var(--gw-hd)); margin-bottom: 2px; }
  /* .toast - общий, next/ui/styles/base.ts (08.12) */
  .note { padding: 40px 12px; text-align: center; color: var(--gw-mute); }

  /* узко (до 1300 px): нижний ряд - журнал и кнопки под сценой */
  @media (max-width: 1299px) {
    .wrow { grid-template-columns: 300px minmax(0, 1fr); gap: 16px; }
    .cdef { grid-template-columns: minmax(0, 1fr) 260px; }
    .mine { grid-column: 1 / -1; grid-row: 2; padding-right: 0; border-right: 0; }
  }
  /* телефон и планшет (до 900 px): колонкой, соперники листаются вбок */
  @media (max-width: 899px) {
    .hfl .lab { display: none; } .hn { font-size: 20px; }
    .wrow { grid-template-columns: 1fr; }
    .sech { display: flex; flex-wrap: wrap; gap: 8px; } .sech > span { display: none; } .sech h3 { font-size: 20px; } .refresh { width: 100%; }
    .offs { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 -20px; padding: 0 20px 8px; scrollbar-width: none; }
    .offs::-webkit-scrollbar { display: none; }
    .offs > li { flex: 0 0 84%; scroll-snap-align: center; }
    .off .scene { min-height: 0; aspect-ratio: 384 / 250; }
    .dl { font-size: 13px; padding: 7px 10px; }
    .cdef { grid-template-columns: 1fr; padding: 12px; }
    .defbtn .scene { height: auto; aspect-ratio: 384 / 250; }
    .mine { grid-row: auto; }
  }
  @media (prefers-reduced-motion: reduce) { .cm.rdy lg-icon { animation: none; } .b5t i, .cupb { transition: none; } }
`;h();x();b();var mt=[...it,...nt],Ot=["helmet","armor","trinket"],It=["weapon","shield"],D=o=>pt[o]??o;function T(o,t,a=5,e=""){return i`<span class=${`shelf ${e}`}>${Array.from({length:a},(r,n)=>{let s=t[n];return s?i`<button type="button" class=${`zh${s.lead?" ld":""}`} title=${s.nick} @click=${l=>{o.pop(l,s)}}>${o.fig(s)}${o.nmOf(s)}</button>`:i`<span class="zh ze" aria-hidden="true"><i>+</i></span>`})}</span>`}function gt(o,t,a){let e=t.worn.find(r=>r.slot===a);return e?i`<span class="rds" tabindex="0" @pointerenter=${r=>{o.itemTip(r,e)}} @pointerleave=${r=>{o.itemTip(r,null)}}
    @focus=${r=>{o.itemTip(r,e)}} @blur=${r=>{o.itemTip(r,null)}}><lg-item-art item=${e.item} size="30"></lg-item-art><small>${X[a]??a}</small></span>`:i`<span class="rds emp"><i>+</i><small>${X[a]??a}</small></span>`}function Ft(o){return o?.ab.length?i`<div class="hsk">${o.ab.map(t=>i`<span class="rsk tipx" tabindex="0" aria-label=${`${t.name}: ${t.text}`}><i>${t.icon}</i><span>${t.name}</span>
    <span class="rtip" role="tooltip"><b>${t.name}</b>${t.slot==="ult"?i`<em>ульта</em>`:d}${t.text}</span></span>`)}</div>`:i`<div class="hsk"><span class="mute">Навыков Арены нет</span></div>`}function Xt(o,t){return i`<div class="hpst">${mt.map(a=>i`<span class=${`hps st-${a.key}`} tabindex="0" @pointerenter=${e=>{o.statTip(e,a.key)}}
    @pointerleave=${e=>{o.statTip(e,null)}}><small>${a.ru}</small><b>${t?L(a.key,t.stats[a.key]??0):"-"}</b></span>`)}</div>`}function R(o,t,a={}){let e=t.card;return i`<div class=${`hpb${a.stats===!1?" nost":""}`}><div><div class="rd3">
      <div class="rdsl">${Ot.map(r=>gt(o,t,r))}</div>
      <div class="hpmid"><div class="hpid"><b>${t.nick}</b><span class="rtags"><span>${D(t.cls)}</span><span>${t.level} ур.</span>${e?i`<span class="hpw">Сила ${Math.round(e.power)}</span>`:d}${a.tag??d}</span></div>
        <div class="rdfig">${o.fig(t)}</div></div>
      <div class="rdsl">${It.map(r=>gt(o,t,r))}</div>
    </div>${Ft(e)}</div>${a.stats===!1?d:Xt(o,e)}</div>`}function M(o,t,a){return i`<div class="rcmp">${mt.map(e=>{let r=t?.card?.stats[e.key],n=a?.card?.stats[e.key],s=(l,p)=>l!==void 0&&p!==void 0&&l>p?"up":"";return i`<span class=${`rcr st-${e.key}`} tabindex="0" @pointerenter=${l=>{o.statTip(l,e.key)}} @pointerleave=${l=>{o.statTip(l,null)}}>
      <b class=${s(r,n)}>${r===void 0?"-":L(e.key,r)}</b><small>${e.ru}</small><b class=${s(n,r)}>${n===void 0?"-":L(e.key,n)}</b></span>`})}</div>`}function f(o,t,a=d,e=""){return i`<div class="dh"><h2 class="lbl" id=${e||d}>${o}</h2><span class="sp"></span>${a}
    <button class="xb" type="button" aria-label="Закрыть" @click=${t}><lg-icon name="close"></lg-icon></button></div>`}var ut=w`
  /* окно поверх Арены: на всё окно (по высоте как Арена), затемнение под ним */
  .ov { position: absolute; inset: calc(var(--gw-bw) * -1); z-index: 30; display: grid; place-items: stretch center; border-radius: var(--gw-r); background: color-mix(in srgb, var(--gw-xpbg) 78%, transparent); animation: ovin .18s ease-out; }
  .ov.c { place-items: center; padding: 24px; }
  .ov.under > .dlg { visibility: hidden; }
  @keyframes ovin { from { opacity: 0; } to { opacity: 1; } }
  .dlg { position: relative; box-sizing: border-box; width: min(1160px, 100%); height: 100%; display: flex; flex-direction: column; padding: 18px 30px 24px; overflow: hidden;
    background: var(--gw-pat), var(--gw-bg); color: var(--gw-ink); border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
    outline: var(--gw-win-outline); outline-offset: var(--gw-win-outline-offset); animation: dlgin .22s ease-out; }
  .ov.c > .dlg { height: auto; max-height: 100%; }
  @keyframes dlgin { from { transform: translateY(10px) scale(.98); opacity: 0; } to { transform: none; opacity: 1; } }
  .dh { display: flex; align-items: center; gap: 14px; flex: none; }
  .dh .sp { flex: 1; }
  .lbl { position: relative; margin: 0; padding: var(--gw-label-pad, 0); border-radius: var(--gw-label-r, 0); background: var(--gw-label, none); color: var(--gw-on-label, var(--gw-title));
    box-shadow: var(--gw-label-sh, none); transform: rotate(var(--gw-label-tilt, 0deg)); font: var(--gw-hdw, 700) var(--gw-h2, 22px)/1.2 var(--gw-hd); white-space: nowrap;
    -webkit-text-stroke-width: var(--gw-h2-stroke, 0); text-shadow: var(--gw-h2-shadow, var(--gw-label-tsh, none)); text-transform: var(--gw-label-case, none); letter-spacing: var(--gw-label-ls, normal); }   /* 07.12: надпись «пальцем» (Уга-Буги), буквы ярлыка (Легион) - как у <lg-window> */
  .lbl::before { content: ""; position: absolute; top: -9px; left: 50%; width: 34px; height: 16px; margin-left: -17px; background: var(--gw-clip, none); border-radius: 4px 4px 2px 2px; box-shadow: var(--gw-clip-sh, none); }
  .xb { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; cursor: pointer; --lg-icon-size: 22px;
    background: var(--gw-x); color: var(--gw-on-x); border: var(--gw-x-bw, 3px) solid var(--gw-x-line, var(--gw-wline)); border-radius: var(--gw-x-r, var(--gw-rb)); }
  .dsub { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 12px 0; padding-bottom: 10px; border-bottom: 2px solid var(--gw-acc); font-size: 13px; color: var(--gw-mute); flex: none; }
  .dsub b { color: var(--gw-ink); } .dsub .dot { opacity: .6; } .dsub .ok { color: var(--gw-ar-win); } .dsub .bad { color: var(--gw-ar-lose); } .dsub .nw b { color: var(--gw-ar-tag); }
  .dsub lg-icon { --lg-icon-size: 16px; color: var(--gw-acc); }
  .dbody { flex: 1; min-height: 0; overflow: auto; padding-right: 4px; }
  .mute { color: var(--gw-mute); }
  .tabs2 { display: inline-flex; border: 1.5px solid var(--gw-line); border-radius: var(--gw-rt); overflow: hidden; }
  .tabs2 button { height: 40px; padding: 0 18px; border: 0; background: var(--gw-tab-pat, none), var(--gw-tab); color: var(--gw-on-tab); font: 600 13.5px/1 var(--gw-bt); cursor: pointer; }
  .tabs2 button + button { border-left: 1px solid var(--gw-line); }
  .tabs2 button[aria-selected="true"] { background: var(--gw-sel-pat, var(--gw-tab-pat, none)), var(--gw-sel); color: var(--gw-on-sel); }   /* 07.12 (Легион): --gw-sel-pat - золото выбранной */
  .tabs2 button { clip-path: var(--gw-tab-clip, none); }   /* 07.12: форма вкладок - ручка стиля */
  .tabs2 button[aria-selected="true"] { background: var(--gw-tab-sel, var(--gw-tab-pat, none)), var(--gw-sel); }   /* 07.12 (Уга-Буги): фон выбранной - --gw-tab-sel */
  .tabs2 button:disabled { color: var(--gw-mute); cursor: default; }
  .tabs2 .soon { margin-left: 6px; padding: 2px 5px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 10px/1 var(--gw-tx); }

  /* полка героев */
  .shelf { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; align-items: end; padding: 6px 12px 0; --fw: 46px;
    background: linear-gradient(180deg, transparent 72%, color-mix(in srgb, var(--gw-acc) 18%, transparent) 72%, color-mix(in srgb, var(--gw-acc) 10%, transparent));
    border-bottom: 3px solid color-mix(in srgb, var(--gw-acc) 45%, transparent); }
  .zh { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 0; padding: 0 0 6px; border: 0; background: none; cursor: pointer; color: inherit; }
  .zh.ld { --fw: 54px; }
  .zh .nm { position: relative; left: auto; top: auto; transform: none; max-width: 100%; margin-top: -4px; }
  .zh:hover .nm, .zh:focus-visible .nm { outline: 2px solid var(--gw-acc); }
  .ze { cursor: default; } .ze i { display: grid; place-items: center; width: 34px; height: 34px; margin-bottom: 14px; border: 2px dashed var(--gw-sep); border-radius: 50%; color: var(--gw-mute); font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; }

  /* карточка героя */
  .hpb { display: grid; grid-template-columns: minmax(0, 1fr) 176px; gap: 12px; }
  .hpb.nost { grid-template-columns: minmax(0, 1fr); }
  .hpb > div:first-child { align-self: center; min-width: 0; }
  .rd3 { display: grid; grid-template-columns: 54px minmax(0, 1fr) 54px; gap: 6px; align-items: center; }
  .rdsl { display: grid; gap: 6px; align-content: center; }
  .rds { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 5px 2px 4px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); cursor: help; }
  .rds:hover, .rds:focus-visible { border-color: var(--gw-acc); }
  .rds lg-item-art { width: 30px; height: 30px; }
  .rds small { font: 600 10px/1 var(--gw-tx); color: var(--gw-mute); }
  .rds.emp { border-style: dashed; opacity: .55; cursor: default; } .rds.emp i { display: grid; place-items: center; width: 30px; height: 30px; font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; color: var(--gw-mute); }
  .hpmid { display: flex; flex-direction: column; align-items: center; min-width: 0; }
  .hpid { text-align: center; max-width: 100%; }
  .hpid b { display: block; font: 700 16px/1.15 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-title); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .rtags { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin-top: 4px; }
  .rtags span { padding: 3px 6px 2px; border-radius: 2px; background: var(--gw-chip); font: 600 11px/1 var(--gw-tx); color: var(--gw-ink); }
  .rtags .hpw { background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font-weight: 700; }
  .rdfig { display: grid; place-items: end center; width: 100%; min-height: 120px; --fw: 70px;
    background: radial-gradient(ellipse 60% 18% at 50% 92%, color-mix(in srgb, var(--gw-acc) 30%, transparent), transparent 70%), radial-gradient(ellipse 50% 50% at 50% 45%, color-mix(in srgb, var(--gw-title) 10%, transparent), transparent 70%); }
  .hsk { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .rsk { position: relative; display: inline-flex; flex-direction: column; align-items: center; gap: 4px; max-width: 110px; font: 600 12px/1.2 var(--gw-tx); text-align: center; cursor: help; }
  .rsk > i { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); font-style: normal; font-size: 18px; }
  .rsk:hover > i, .rsk:focus-visible > i { border-color: var(--gw-acc); }
  .rtip { position: absolute; z-index: 5; left: 50%; bottom: calc(100% + 8px); width: 240px; transform: translateX(-50%); padding: 9px 11px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-acc);
    background: var(--gw-card); color: var(--gw-ink); font: 500 12px/1.4 var(--gw-tx); text-align: left; box-shadow: 0 10px 24px rgba(0, 0, 0, .55); opacity: 0; pointer-events: none; transition: opacity .12s; }
  .rtip b { display: block; margin-bottom: 4px; font: 700 13px/1.2 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-title); }
  .rtip em { display: inline-block; margin: 0 0 4px; padding: 1px 5px; border-radius: 2px; background: var(--gw-chip); font: 700 10px/1.3 var(--gw-tx); font-style: normal; text-transform: uppercase; }
  .tipx:hover .rtip, .tipx:focus-visible .rtip { opacity: 1; }
  .hpst { display: grid; gap: 3px; align-content: start; }
  .hps { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 9px; border-radius: var(--gw-rt); background: var(--gw-xpbg); box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--c) 70%, transparent); cursor: help; }
  .hps small { font: 600 11.5px/1 var(--gw-tx); color: var(--gw-mute); } .hps b { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .st-hp { --c: var(--gw-st-hp); } .st-atk { --c: var(--gw-st-atk); } .st-mag { --c: var(--gw-st-mag); } .st-def { --c: var(--gw-st-def); } .st-crit { --c: var(--gw-st-crit); }
  .st-critDmg { --c: var(--gw-st-critdmg); } .st-dodge { --c: var(--gw-st-dodge); } .st-pierce { --c: var(--gw-st-pierce); } .st-healPow { --c: var(--gw-st-healpow); }
  .st-luck { --c: var(--gw-st-luck); } .st-resist { --c: var(--gw-st-resist); }

  /* сравнение двух героев */
  .rcmp { display: grid; gap: 3px; align-content: start; }
  .rcr { display: grid; grid-template-columns: 64px minmax(0, 1fr) 64px; align-items: center; gap: 6px; padding: 4px 8px; border-radius: var(--gw-rt); background: var(--gw-xpbg);
    box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--c) 70%, transparent); cursor: help; }
  .rcr small { text-align: center; font: 600 11.5px/1 var(--gw-tx); color: var(--gw-mute); }
  .rcr b { font: 800 14px/1 var(--gw-ar-bold, var(--gw-hd)); } .rcr b:last-child { text-align: right; } .rcr b.up { color: var(--gw-ar-win); }
`;h();x();b();var Dt={enchant_sphere:"Сфера сохранения",aurus_seal_5:"Печать Ауруса 5"},V=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];function Vt(o,t){let a=n=>new Date(n+108e5),e=a(o),r=a(t-1);return e.getUTCMonth()===r.getUTCMonth()?`${e.getUTCDate()} - ${r.getUTCDate()} ${V[r.getUTCMonth()]}`:`${e.getUTCDate()} ${V[e.getUTCMonth()]} - ${r.getUTCDate()} ${V[r.getUTCMonth()]}`}function ht(o,t){return i`${t.items.map(a=>i`<span class="pi" title=${Dt[a.id]??a.id}><lg-item-art item=${a.id} size="22"></lg-item-art><b>×${a.n}</b></span>`)}
    ${t.coins?i`<span class="pi" title="Монеты">${o.cn(t.coins,!0)}</span>`:d}`}function Ut(o,t,a){return i`<li class=${`zc zm${t.place}`}><div class="zch"><lg-icon set="arena" name=${`cup-${t.place}`}></lg-icon>
      <span class="zcn"><small>${t.place} место</small><b>${o.sq(t.name,t.tag)}</b><span class="zcpz">${ht(o,t.prize)}${a?i`<small class="zgot">выдано</small>`:d}</span></span>
      <span class="zcp"><b>${t.pts}</b><small>очков</small></span></div>
    <div class="wedge5">${t.team.slice(0,5).map((e,r)=>i`<button type="button" class=${`wq q${r}${e.lead?" ld":""}`} title=${e.nick} @click=${n=>{o.pop(n,e)}}>${o.fig(e)}${o.nmOf(e)}</button>`)}</div></li>`}function vt(o,t,a){return i`<li class=${`zr${a?" me":""}${t.place<=3?` zm${t.place}`:""}`}><span class="zflag"><b>${t.place}</b></span>
    <span class="zinfo"><b>${o.sq(t.name,t.tag)}</b>${a?i`<em>твой</em>`:d}<span class="zrw" title=${`Награда за ${t.place} место - каждому герою`}><small>награда</small><span class="zri">${ht(o,t.prize)}</span></span></span>
    ${T(o,t.team)}<span class="zpt"><b>${t.pts}</b><small>очков</small></span></li>`}function xt(o,t,a,e){let r=t.data,n=i`<div class="tabs2" role="tablist">${["cur","prev"].map(l=>i`<button type="button" role="tab" aria-selected=${t.tab===l?"true":"false"}
    @click=${()=>{t.tab!==l&&a(l)}}>${l==="cur"?"Эта неделя":"Прошлая неделя"}</button>`)}</div>`,s;if(r==="load")s=i`<p class="note">Загружаем рейтинг…</p>`;else if(r==="down")s=i`<p class="note">Шлюз не ответил - попробуй позже.</p>`;else{let l=r.rows.filter(m=>m.place<=3),p=r.rows.filter(m=>m.place>3),c=r.me,g=c!==null&&r.rows.some(m=>m.place===c.place);s=i`<div class="dsub">${r.w==="cur"?i`<lg-icon set="arena" name="clock"></lg-icon><span>итог через <b>${_(r.endAt-o.now)}</b></span><span class="dot">·</span><span>отрядов: <b>${r.count}</b></span><span class="dot">·</span><span>награды - всем отрядам, каждому герою</span>`:i`<span>неделя <b>${Vt(r.from,r.from+7*864e5)}</b></span>${c?i`<span class="dot">·</span><span>твой отряд - <b>${c.place} место</b></span>`:d}<span class="dot">·</span><span>награды выданы всем отрядам</span>`}</div>
      <div class="dbody rtb">${l.length?i`<ol class="ztop">${l.map(m=>Ut(o,m,r.given))}</ol>`:i`<p class="note">Боёв на этой неделе ещё не было - стань первым.</p>`}
        <ol class="zl">${p.map(m=>vt(o,m,c?.place===m.place))}
          ${c&&!g?i`<li class="zgap" aria-hidden="true">···</li>${vt(o,c,!0)}`:d}</ol></div>`}return i`<div class="ov rating" role="dialog" aria-modal="true" aria-labelledby="rt-h"><div class="dlg">${f("Рейтинг недели",e,n,"rt-h")}${s}</div></div>`}var bt=w`
  .rating .lbl { font-size: 26px; }
  .rtb { display: flex; flex-direction: column; gap: 10px; }
  .ztop { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; align-items: stretch; flex: none; }
  .zm1 { --m: var(--gw-ar-g1); } .zm2 { --m: var(--gw-ar-g2); } .zm3 { --m: var(--gw-ar-g3); }
  .zc { position: relative; isolation: isolate; display: flex; flex-direction: column; border-radius: var(--gw-rc); border: 3px solid var(--m); overflow: hidden;
    background: linear-gradient(180deg, color-mix(in srgb, var(--m) 38%, var(--gw-card)) 0, color-mix(in srgb, var(--m) 16%, var(--gw-card)) 45%, color-mix(in srgb, var(--m) 10%, var(--gw-card)) 100%);
    box-shadow: inset 0 4px 0 var(--m), 0 8px 22px color-mix(in srgb, var(--m) 18%, transparent); }
  .zc.zm2 { order: 1; } .zc.zm1 { order: 2; } .zc.zm3 { order: 3; }
  .zch { display: flex; align-items: flex-start; gap: 10px; padding: 14px 14px 0; --lg-icon-size: 46px; }
  .zc.zm1 .zch { padding-top: 18px; --lg-icon-size: 54px; }
  .zcn { flex: 1; min-width: 0; }
  .zcn small { display: table; margin-bottom: 6px; padding: 3px 6px 2px; border-radius: 2px; background: var(--m); color: var(--gw-on-ar-g); font: 700 11px/1 var(--gw-tx); text-transform: uppercase; letter-spacing: .08em; }
  .zcn b { font: 700 18px/1.15 var(--gw-ar-bold, var(--gw-hd)); } .zc.zm1 .zcn b { font-size: 20px; }
  .zcpz { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 6px; }
  .zgot { font-size: 11.5px; font-weight: 700; color: var(--gw-ar-win); }
  .zcp { text-align: right; } .zcp b { display: block; font: 800 26px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--m); } .zc.zm1 .zcp b { font-size: 30px; }
  .zcp small, .zpt small { font-size: 11px; color: var(--gw-mute); }
  .pi { display: inline-flex; align-items: center; gap: 5px; font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); cursor: help; }
  .pi lg-item-art { width: 22px; height: 22px; }
  /* клин на карточке пьедестала: глава впереди по центру */
  .wedge5 { position: relative; flex: 1; min-height: 160px; margin-top: 2px; --fw: 44px;
    background: linear-gradient(180deg, color-mix(in srgb, var(--m) 10%, transparent), transparent 55%, color-mix(in srgb, var(--m) 34%, transparent) 72%, color-mix(in srgb, var(--m) 18%, transparent));
    border-bottom: 3px solid var(--m); }
  .wq { position: absolute; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; padding: 0; border: 0; background: none; cursor: pointer; color: inherit; }
  .wq.ld { --fw: 52px; }
  .wq .nm { position: relative; left: auto; top: auto; transform: none; margin-top: -4px; }
  .wq:hover .nm { outline: 2px solid var(--gw-acc); }
  .wq.q3 { left: 13%; bottom: 52px; } .wq.q1 { left: 31%; bottom: 30px; z-index: 1; } .wq.q0 { left: 50%; bottom: 6px; z-index: 2; } .wq.q2 { left: 69%; bottom: 30px; z-index: 1; } .wq.q4 { left: 87%; bottom: 52px; }
  /* витрина: 4 место и ниже */
  .zl { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  .zr { position: relative; display: grid; grid-template-columns: 58px 210px minmax(0, 1fr) 100px; align-items: stretch; min-height: 96px; border-radius: var(--gw-rc);
    border: 1.5px solid var(--gw-line); background: var(--gw-soft); overflow: hidden; isolation: isolate; }
  .zr .shelf { --fw: 50px; gap: 22px; padding: 8px 18px 0; } .zr .shelf .zh.ld { --fw: 58px; }
  .zr.me { position: sticky; bottom: 0; z-index: 2; border: 2px solid var(--gw-acc); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); box-shadow: 0 -10px 18px rgba(0, 0, 0, .6); }
  .zflag { display: grid; place-items: center; background: var(--gw-chip); border-right: 1.5px solid var(--gw-line); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 86%, 0 100%); }
  .zflag b { font: 800 22px/1 var(--gw-ar-bold, var(--gw-hd)); margin-top: -8px; }
  .zr.me .zflag { background: var(--gw-ar-plq); } .zr.me .zflag b { color: var(--gw-on-ar-plq); }
  .zinfo { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px 16px; min-width: 0; }
  .zinfo > b { font: 700 17px/1.2 var(--gw-ar-bold, var(--gw-hd)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  .zinfo em { padding: 2px 6px 1px; border-radius: 2px; background: var(--gw-acc); color: var(--gw-on-acc); font: 700 10.5px/1.2 var(--gw-tx); font-style: normal; text-transform: uppercase; }
  .zrw { display: flex; flex-direction: column; gap: 4px; cursor: help; } .zrw small { font: 600 11px/1 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
  .zri { display: flex; gap: 14px; }
  .zpt { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-left: 1px solid var(--gw-sep); }
  .zpt b { font: 800 26px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-title); }
  .zgap { text-align: center; color: var(--gw-mute); letter-spacing: .3em; line-height: 12px; }
  @media (max-width: 899px) {
    .ztop { grid-template-columns: 1fr; } .zc.zm1 { order: 0; }
    .zr { grid-template-columns: 46px minmax(0, 1fr) 70px; } .zr .shelf { grid-column: 1 / -1; grid-row: 2; gap: 6px; padding: 6px; }
  }
`;h();x();b();function Nt(o,t,a){let e=t.side==="atk";return i`<li class=${`jr2 ${t.win?"ok":"bad"}${t.isNew?" new":""}`}>
    <span class="jinfo"><span class="jwho"><button type="button" class="jrep" title="Отчёт о бое" aria-label="Отчёт о бое" @click=${()=>{a.report(t.id)}}><lg-icon set="arena" name="scroll"></lg-icon></button>
      <b>${o.sq(t.sq,t.tag)}</b></span><small>${e?"ты напал":"напали на тебя"} · ${k(t.at,o.now)}</small></span>
    ${T(o,t.team)}
    <span class="jd"><em>${E(t)}</em>${t.test?"тест":$(t.d)}<small>рейтинг</small></span>
    <span class="jacts">${t.revenge?i`<button type="button" class="btn cut atk jrv" @click=${()=>{a.revenge(t)}}>Месть</button>`:d}</span></li>`}function yt(o,t,a,e){let r=t.data;return i`<div class=${`ov journal${e?" under":""}`} role="dialog" aria-modal="true" aria-labelledby="jr-h"><div class="dlg">${f("Журнал битв",a.close,d,"jr-h")}
    ${r==="load"?i`<p class="note">Загружаем журнал…</p>`:r==="down"?i`<p class="note">Шлюз не ответил - попробуй позже.</p>`:i`
      <div class="dsub"><span><b>${r.rows.length}</b> последних боёв</span><span class="dot">·</span><span>побед <b class="ok">${r.wins}</b>, поражений <b class="bad">${r.losses}</b></span>
        ${r.isNew?i`<span class="dot">·</span><span class="nw"><b>${r.isNew}</b> новых нападения</span>`:d}</div>
      <ol class="dbody jl3">${r.rows.length?r.rows.map(n=>Nt(o,n,a)):i`<li class="note">Нападений и обороны пока не было.</li>`}</ol>`}
  </div></div>`}function wt(o,t,a,e,r,n){let s=Math.max(0,Math.min(100,t.hp/t.hpMax*100));return i`<div class=${`rps${n?" rr2":""}`}><div class="rpsh"><b>${o.sq(t.name,t.tag)}</b><small>${a}</small></div>
    <div class="rpw">${t.team.slice(0,5).map((l,p)=>i`<button type="button" class=${`wq q${p}${l.lead?" ld":""}${e===p?" sel":""}`} title=${l.nick} @click=${()=>{r(p)}}>${o.fig(l)}${o.nmOf(l)}</button>`)}</div>
    <div class="rhp"><span class="rhl">Осталось ХП</span><span class="rhb"><i data-p=${s/100}></i></span><b>${t.hp} <small>/ ${t.hpMax}</small></b></div></div>`}function ft(o,t,a,e,r,n=!1){let s=t[a];return i`<div class=${`rpc${r?" rr2":""}`}><div class="rpcn"><button type="button" class="ib2" aria-label="Предыдущий герой" @click=${()=>{e(-1)}}>‹</button>
      <span class="rpct">${r?"соперник":n?"отряд":"твой отряд"} · ${a+1} из ${t.length}</span><button type="button" class="ib2" aria-label="Следующий герой" @click=${()=>{e(1)}}>›</button></div>
    ${s?R(o,s,{stats:!1}):d}</div>`}function $t(o,t,a){let e=t.data;if(e==="load"||e==="down"||e==="gone"){let u=e==="load"?"Загружаем отчёт…":e==="gone"?"Отчёта нет - бой удалён (хранится 30 дней) или его не выкладывали в чат.":"Шлюз не ответил - попробуй позже.";return i`<div class="ov c report" role="dialog" aria-modal="true"><div class="dlg">${f("Отчёт о бое",a.close)}<p class="note">${u}</p></div></div>`}let r=e.side==="atk",[n,s]=t.sel,l=e.shared===!0,p=o.sq(e.me.name,e.me.tag),c=o.sq(e.foe.name,e.foe.tag),g=l?r?i`<b>${p}</b> напал на <b>${c}</b>`:i`на <b>${p}</b> напал <b>${c}</b>`:r?i`ты напал на <b>${c}</b>`:i`на тебя напал <b>${c}</b>`,m=i`<div class="rpinfo"><span>${k(e.at,o.now)}</span><span class="dot">·</span><span>${g}</span>
    <span class="dot">·</span><span>рейтинг <b class=${e.win?"ok":"bad"}>${$(e.d)}</b></span></div>`,v=u=>Math.max(1,u.length);return i`<div class="ov c report" role="dialog" aria-modal="true" aria-labelledby="rp-h"><div class="dlg">${f("Отчёт о бое",a.close,m,"rp-h")}
    <div class="dbody"><div class="rvs">
      ${wt(o,e.me,`${l?"отряд":"твой отряд"} · ${r?"нападение":"оборона"}`,n,u=>{a.pick(0,u)},!1)}
      <div class="cx"><span class=${`wpn w-${e.me.style}`} title=${l?"Оружие стиля отряда":"Оружие твоего стиля"}><lg-icon set="arena" name="sword"></lg-icon></span>
        <span class=${`wpn r w-${e.foe.style}`} title="Оружие стиля соперника"><lg-icon set="arena" name="sword"></lg-icon></span>
        <span class=${`cardw ${e.win?"win":"lose"}`}>${e.win?"Победа":"Поражение"}</span></div>
      ${wt(o,e.foe,r?"оборона":"напал",s,u=>{a.pick(1,u)},!0)}
    </div>
    <div class="rp3">${ft(o,e.me.team,n,u=>{a.pick(0,(n+u+v(e.me.team))%v(e.me.team))},!1,l)}
      <div class="rmid">${M(o,e.me.team[n]??null,e.foe.team[s]??null)}
        <div class="rbtns"><button type="button" class="rplay" title="Запись боя" aria-label="Запись боя" @click=${a.play}><lg-icon set="arena" name="play"></lg-icon></button>
          ${l?d:i`<button type="button" class="rplay" title="Поделиться отчётом" aria-label="Поделиться отчётом" @click=${a.share}><lg-icon set="arena" name="share"></lg-icon></button>`}</div></div>
      ${ft(o,e.foe.team,s,u=>{a.pick(1,(s+u+v(e.foe.team))%v(e.foe.team))},!0)}</div></div>
  </div></div>`}var Wt=[{id:"world",name:"Мир",sub:"все игроки всех каналов",icon:"🌐"},{id:"channel",name:"Канал",sub:"чат канала этой страницы",icon:"💬"},{id:"guild",name:"Гильдия",sub:"чат твоей гильдии",icon:"🛡"}];function kt(o,t){let a=(n,s,l,p)=>i`<button type="button" role="radio" aria-checked=${o.to===n?"true":"false"}
    class=${`shr${o.to===n?" on":""}`} @click=${()=>{t.pick(n)}}><i>${s}</i><span><b>${l}</b><small>${p}</small></span><u></u></button>`,e=t.close,r=t.send;return i`<div class="ov c share" role="dialog" aria-modal="true" aria-labelledby="sh-h"><div class="dlg">${f("Поделиться отчётом",e,d,"sh-h")}
    <div class="shp"><lg-icon set="arena" name="scroll"></lg-icon><span><b>Отчёт о бое</b><small>${o.title}</small></span></div>
    <div class="shl" role="radiogroup" aria-label="Куда отправить"><h6>Чаты</h6>${Wt.map(n=>a(n.id,n.icon,n.name,n.sub))}
      <h6>Личные</h6>${o.dms===null?i`<p class="mute">Загружаем разговоры…</p>`:o.dms.map(n=>a(n.id,"✉",n.name,"личный разговор"))}
      <label class=${`shr shn${o.to==="nick"?" on":""}`}><i>✎</i><input aria-label="Ник игрока" placeholder="Ник игрока" maxlength="25" .value=${o.nick}
        @focus=${()=>{t.pick("nick")}} @input=${n=>{t.nick(n.target.value)}}></label></div>
    ${o.note?i`<p class="shnote" role="status">${o.note}</p>`:d}
    <div class="shb"><button type="button" class="btn ghost" @click=${e}>Отмена</button><button type="button" class="btn cut inv" ?disabled=${o.busy} @click=${r}>${o.busy?"Отправляем…":"Отправить"}</button></div>
  </div></div>`}var _t=w`
  .jl3 { list-style: none; margin: 0; display: flex; flex-direction: column; gap: 8px; }
  .jr2 { flex: none; display: grid; grid-template-columns: 230px minmax(0, 1fr) 120px 130px; align-items: stretch; min-height: 96px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); overflow: hidden; isolation: isolate; }
  .jr2.ok { box-shadow: inset 5px 0 0 var(--gw-ar-win); } .jr2.bad { box-shadow: inset 5px 0 0 var(--gw-ar-lose); }
  .jr2.new { border: 2px solid var(--gw-ar-tag); background: color-mix(in srgb, var(--gw-ar-tag) 9%, var(--gw-card)); }
  .jinfo { display: flex; flex-direction: column; justify-content: center; gap: 5px; min-width: 0; padding-left: 22px; }
  .jwho { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .jwho b { font: 700 17px/1.15 var(--gw-ar-bold, var(--gw-hd)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .jinfo small { font-size: 12px; color: var(--gw-mute); }
  .jrep { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); color: var(--gw-acc); cursor: pointer; --lg-icon-size: 18px; }
  .jrep:hover { border-color: var(--gw-acc); color: var(--gw-title); }
  .jr2 .shelf { --fw: 44px; gap: 20px; justify-content: center; } .jr2 .shelf .zh.ld { --fw: 50px; }
  .jd { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font: 800 24px/1 var(--gw-ar-bold, var(--gw-hd)); border-left: 1px solid var(--gw-sep); }
  .jd em { font: 700 13px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; margin-bottom: 4px; } .jd small { font: 500 11px/1 var(--gw-tx); color: var(--gw-mute); }
  .jr2.ok .jd { color: var(--gw-ar-win); } .jr2.bad .jd { color: var(--gw-ar-lose); }
  .jacts { display: flex; align-items: center; justify-content: flex-end; gap: 6px; padding: 0 14px; }
  .jrv { width: auto; min-height: 36px; font-size: 13px; padding: 0 22px; }

  .report > .dlg { width: min(1160px, 100%); }
  .rpinfo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13.5px; color: var(--gw-mute); margin-right: 8px; }
  .rpinfo b { color: var(--gw-ink); } .rpinfo .ok { color: var(--gw-ar-win); } .rpinfo .bad { color: var(--gw-ar-lose); } .rpinfo .dot { opacity: .6; }
  .rvs { display: grid; grid-template-columns: minmax(0, 1fr) 150px minmax(0, 1fr); gap: 0; margin-top: 14px; padding: 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); }
  .rps { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .rpsh { display: flex; align-items: baseline; gap: 8px; } .rpsh b { font: 700 17px/1.1 var(--gw-ar-bold, var(--gw-hd)); } .rpsh small { font-size: 12px; color: var(--gw-mute); }
  .rr2 .rpsh { justify-content: flex-end; }
  .rpw { position: relative; height: 150px; --fw: 40px; }
  .rpw .wq.sel .nm { outline: 2px solid var(--gw-title); }
  .rr2 .rpw .wq .f lg-hero-art { transform: scaleX(-1); }
  .rhp { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 8px; font-size: 12px; color: var(--gw-mute); }
  .rhb { height: 8px; border-radius: 4px; background: var(--gw-xpbg); overflow: hidden; } .rhb i { display: block; height: 100%; background: var(--gw-hp); transform-origin: 0 50%; transform: scaleX(var(--p, 0)); }
  .rhp b { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-ink); } .rhp small { color: var(--gw-mute); }
  .cx { position: relative; display: grid; place-items: center; }
  .wpn { position: absolute; top: 34px; left: 50%; display: grid; place-items: center; width: 70px; height: 70px; margin-left: -35px; color: var(--gw-title); --lg-icon-size: 64px; transform: rotate(-12deg); }
  .wpn.r { transform: scaleX(-1) rotate(-12deg); color: var(--gw-ar-tag); }
  .cardw { position: absolute; bottom: 16px; padding: 7px 14px 6px; border-radius: 3px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 800 15px/1 var(--gw-ar-bold, var(--gw-hd)); box-shadow: 0 4px 12px rgba(0, 0, 0, .45); }
  .cardw.win { color: var(--gw-on-ar-plq); box-shadow: inset 0 -3px 0 var(--gw-ar-win), 0 4px 12px rgba(0, 0, 0, .45); }
  .cardw.lose { box-shadow: inset 0 -3px 0 var(--gw-ar-lose), 0 4px 12px rgba(0, 0, 0, .45); }
  .rp3 { display: grid; grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); gap: 14px; margin-top: 14px; align-items: start; }
  .rpc { padding: 10px 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); }
  .rpcn { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
  .rpct { font: 600 12px/1 var(--gw-tx); color: var(--gw-mute); }
  .ib2 { display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border-radius: 50%; border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); color: var(--gw-ink); font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); cursor: pointer; }
  .ib2:hover { border-color: var(--gw-acc); }
  .rmid { display: flex; flex-direction: column; gap: 10px; }
  .rbtns { display: flex; justify-content: center; gap: 10px; }
  .rplay { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2px solid var(--gw-acc); background: var(--gw-xpbg); color: var(--gw-acc); cursor: pointer; --lg-icon-size: 20px; }
  .rplay:hover { color: var(--gw-title); border-color: var(--gw-title); }

  .share > .dlg { width: min(460px, 100%); padding: 16px 20px 18px; }
  .shp { display: flex; align-items: center; gap: 10px; margin: 14px 0 10px; padding: 10px 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); --lg-icon-size: 20px; color: var(--gw-acc); }
  .shp span { display: flex; flex-direction: column; gap: 3px; color: var(--gw-ink); } .shp b { font: 700 14px/1 var(--gw-ar-bold, var(--gw-hd)); } .shp small { font-size: 12px; color: var(--gw-mute); }
  .shl { display: flex; flex-direction: column; gap: 6px; }
  .shl h6 { margin: 6px 0 2px; font: 700 11px/1 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
  .shr { display: grid; grid-template-columns: 32px minmax(0, 1fr) 18px; align-items: center; gap: 10px; padding: 8px 10px; border-radius: var(--gw-rt); border: 1.5px solid var(--gw-line); background: var(--gw-soft); color: var(--gw-ink); text-align: left; cursor: pointer; }
  .shr i { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--gw-chip); font-style: normal; }
  .shn { grid-template-columns: 32px minmax(0, 1fr); cursor: text; }
  .shn input { min-width: 0; height: 30px; padding: 0 8px; border: 1px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-card); color: var(--gw-ink); font: inherit; }
  .shnote { margin: 8px 0 0; font-size: 12.5px; color: var(--gw-ar-lose); }
  .shr span { display: flex; flex-direction: column; gap: 3px; } .shr b { font: 700 13.5px/1 var(--gw-ar-bold, var(--gw-hd)); } .shr small { font-size: 11.5px; color: var(--gw-mute); }
  .shr u { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--gw-mute); }
  .shr.on { border-color: var(--gw-acc); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); } .shr.on u { border-color: var(--gw-acc); box-shadow: inset 0 0 0 3px var(--gw-card), inset 0 0 0 8px var(--gw-acc); }
  .shb { display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px; }
  .shb .btn { min-width: 120px; }
  @media (max-width: 899px) {
    .jr2 { grid-template-columns: minmax(0, 1fr) 90px; } .jr2 .shelf { grid-column: 1 / -1; grid-row: 2; gap: 6px; } .jacts { grid-column: 1 / -1; padding: 0 10px 10px; }
    .rvs { grid-template-columns: 1fr; } .cx { min-height: 110px; } .rp3 { grid-template-columns: 1fr; }
  }
`;h();x();b();function zt(o,t,a,e){let r=t.data;if(r==="load"||r==="down")return i`<div class="ov c invite" role="dialog" aria-modal="true"><div class="dlg">${f("Пригласить в отряд",e.close)}<p class="note">${r==="load"?"Загружаем…":"Шлюз не ответил - попробуй позже."}</p></div></div>`;let n=r.squad,s=n.members.length,l=[...new Set([...r.waiting,...t.asked])],p=r.online.filter(c=>t.tab==="search"?c.st==="ищет отряд":!t.q||c.nick.toLowerCase().startsWith(t.q.toLowerCase()));return i`<div class="ov c invite" role="dialog" aria-modal="true" aria-labelledby="iv-h"><div class="dlg">${f("Пригласить в отряд",e.close,d,"iv-h")}
    <div class="ivs">${n.tag?i`<u class="tag">[${n.tag}]</u> `:d}${n.lead} · в отряде <b>${s} из 5</b> · сила <b>${n.power}</b></div>
    <div class="ivsq">${Array.from({length:5},(c,g)=>{let m=n.members[g];return m?i`<span class=${`ivm${m.lead?" ld":""}`}>${m.lead?i`<lg-icon set="arena" name="crown" class="crown"></lg-icon>`:d}
        <button type="button" class="ivh" title=${m.nick} @click=${v=>{o.pop(v,m)}}>${o.fig(m)}${o.nmOf(m)}</button>
        ${a&&!m.lead?i`<button type="button" class="ivx" aria-label=${`Исключить ${m.nick}`} title="Исключить" @click=${()=>{e.kick(m.key,m.nick)}}>✕</button>`:d}</span>`:i`<span class="ivm emp"><i>+</i><small>свободно</small></span>`})}</div>
    <div class="tabs2 ivt" role="tablist"><button type="button" role="tab" aria-selected=${t.tab==="nick"?"true":"false"} @click=${()=>{e.tab("nick")}}>По нику</button>
      <button type="button" role="tab" aria-selected="false" disabled title="Друзья - скоро">Друзья<span class="soon">скоро</span></button>
      <button type="button" role="tab" aria-selected=${t.tab==="search"?"true":"false"} @click=${()=>{e.tab("search")}}>Поиск</button></div>
    <div class="ivbody">
      ${t.tab==="nick"?i`<form class="ivf" @submit=${c=>{c.preventDefault(),t.q.trim()&&e.ask(t.q.trim())}}>
          <input type="search" placeholder="ник игрока этого канала" aria-label="Ник игрока" maxlength="25" .value=${t.q} @input=${c=>{e.q(c.target.value)}}>
          <button type="submit" class="btn cut inv" ?disabled=${!t.q.trim()||s>=5}>Позвать</button></form>
        <p class="ivh2">Игрок получит приглашение в окне «Арена» и письмом на почту.</p>`:i`<p class="ivh2">Игроки канала, которые сейчас ищут отряд.</p>`}
      <h6><i class="live"></i>${t.tab==="nick"?"Сейчас в сети и без отряда":"Ищут отряд"} <b>${p.length}</b></h6>
      <ul class="ivl">${p.length?p.map(c=>{let g=l.includes(c.nick);return i`<li><span class="ivn"><b>${c.nick}</b><small>${D(c.cls)}, ${c.level} ур. · сила ${c.power}</small></span><span class="ivst">${c.st}</span>
          <button type="button" class=${`btn ${g?"ghost":"cut inv"}`} ?disabled=${g||s>=5} @click=${()=>{e.ask(c.nick)}}>${g?"Позван":"Позвать"}</button></li>`}):i`<li class="mute">Никого не нашли.</li>`}</ul>
    </div>
    ${l.length?i`<div class="ivw"><span>Ждём ответа:</span>${l.map(c=>i`<span class="chip2">${c}</span>`)}</div>`:d}
  </div></div>`}function qt(o,t,a,e){return i`<div class="ov c invites" role="dialog" aria-modal="true" aria-labelledby="ip-h"><div class="dlg">${f("Приглашения",e.close,d,"ip-h")}
    <div class="ivs">тебя зовут в отряд: <b>${t.length}</b> · приглашение живёт 3 суток</div>
    ${a?i`<p class="ipnote"><lg-icon set="arena" name="clock"></lg-icon>Ты в отряде ${a.tag?i`<u class="tag">[${a.tag}]</u> `:d}<b>${a.lead}</b>. Чтобы принять приглашение, сначала покинь свой отряд.</p>`:d}
    <ul class="ipl">${t.length?t.map(r=>i`<li class="ipc">
        <div class="iph"><span><b>${o.sq(r.from,r.tag)}</b><small>зовёт в отряд · в отряде ${r.n} из 5 · ${k(r.at,o.now)}</small></span>
          <span class="ipr"><span class="ippw">Сила <b>${r.power}</b></span><small><lg-icon set="arena" name="clock"></lg-icon>осталось ${_(r.until-o.now)}</small></span></div>
        ${T(o,r.team,5,"ipsh")}
        <div class="ipb"><button type="button" class="btn cut inv" ?disabled=${!!a} title=${a?"Сначала покинь свой отряд":""} @click=${()=>{e.accept(r)}}>Принять</button>
          <button type="button" class="btn ghost" @click=${()=>{e.decline(r)}}>Отказаться</button></div></li>`):i`<li class="note">Приглашений нет.</li>`}</ul>
  </div></div>`}var At=w`
  .invite > .dlg, .invites > .dlg { width: min(640px, 100%); padding: 16px 22px 20px; }
  .ov.c.invite > .dlg { height: min(720px, 100%); }
  .ivs { margin: 12px 0 8px; font-size: 13px; color: var(--gw-mute); } .ivs b { color: var(--gw-ink); }
  .ivsq { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; align-items: end; padding: 6px 8px 0; --fw: 44px;
    background: linear-gradient(180deg, transparent 72%, color-mix(in srgb, var(--gw-acc) 18%, transparent) 72%); border-bottom: 3px solid color-mix(in srgb, var(--gw-acc) 45%, transparent); }
  .ivm { position: relative; display: flex; flex-direction: column; align-items: center; padding-bottom: 6px; min-width: 0; }
  .ivm.ld { --fw: 52px; }
  .ivh { display: flex; flex-direction: column; align-items: center; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; max-width: 100%; }
  .ivh .nm { position: relative; left: auto; top: auto; transform: none; margin-top: -4px; max-width: 104px; }
  .ivh:hover .nm { outline: 2px solid var(--gw-acc); }
  .crown { position: absolute; top: -4px; left: 50%; z-index: 2; margin-left: -10px; --lg-icon-size: 20px; color: var(--gw-title); }
  .ivx { position: absolute; top: 0; right: 8px; z-index: 2; display: grid; place-items: center; width: 22px; height: 22px; padding: 0; border-radius: 50%; border: 1.5px solid var(--gw-line);
    background: var(--gw-card); color: var(--gw-mute); font: 700 11px/1 var(--gw-tx); cursor: pointer; }
  .ivx:hover { color: var(--gw-ar-lose); border-color: var(--gw-ar-lose); }
  .ivm.emp i { display: grid; place-items: center; width: 40px; height: 40px; margin: 10px 0 6px; border: 2px dashed var(--gw-sep); border-radius: 50%; color: var(--gw-mute); font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; }
  .ivm.emp small { font-size: 11px; color: var(--gw-mute); }
  .ivt { margin: 14px 0 0; }
  .ivbody { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 6px; padding-top: 10px; }
  .ivf { display: flex; gap: 8px; }
  .ivf input { flex: 1; min-width: 0; height: 44px; padding: 0 12px; border-radius: var(--gw-rt); border: 1.5px solid var(--gw-line); background: var(--gw-in); color: var(--gw-on-in); font: 500 14px var(--gw-tx); }
  .ivf input:focus { outline: 2px solid var(--gw-focus); }
  .ivh2 { margin: 0; font-size: 12px; color: var(--gw-mute); }
  .ivbody h6 { display: flex; align-items: center; gap: 6px; margin: 8px 0 2px; font: 700 11px/1 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
  .live { width: 8px; height: 8px; border-radius: 50%; background: var(--gw-ar-win); }
  .ivl { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .ivl li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 10px; padding: 6px 8px 6px 12px; border-radius: var(--gw-rt); background: var(--gw-soft); border: 1px solid var(--gw-sep); }
  .ivn { display: flex; flex-direction: column; gap: 3px; min-width: 0; } .ivn b { font: 700 14px/1 var(--gw-ar-bold, var(--gw-hd)); } .ivn small { font-size: 11.5px; color: var(--gw-mute); }
  .ivst { font-size: 11.5px; color: var(--gw-ar-win); white-space: nowrap; }
  .ivl .btn { min-height: 36px; font-size: 12.5px; padding: 0 18px; }
  .ivw { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--gw-sep); font-size: 12px; color: var(--gw-mute); }
  .chip2 { padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 11px/1 var(--gw-tx); }
  .invites > .dlg { max-height: min(720px, 100%); }
  .ipnote { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; padding: 8px 12px; border-radius: var(--gw-rt); background: var(--gw-soft); border: 1px solid var(--gw-sep); font-size: 12.5px; --lg-icon-size: 16px; }
  .ipnote lg-icon { color: var(--gw-acc); }
  .ipl { list-style: none; margin: 0; padding: 0 4px 0 0; display: flex; flex-direction: column; gap: 10px; overflow: auto; }
  .ipc { padding: 10px 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); }
  .iph { display: flex; justify-content: space-between; gap: 10px; }
  .iph > span:first-child { display: flex; flex-direction: column; gap: 4px; min-width: 0; } .iph b { font: 700 15px/1.1 var(--gw-ar-bold, var(--gw-hd)); } .iph small { font-size: 11.5px; color: var(--gw-mute); }
  .ipr { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; } .ipr small { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; color: var(--gw-mute); --lg-icon-size: 13px; }
  .ippw { padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 600 11px/1 var(--gw-tx); } .ippw b { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .ipsh { margin-top: 8px; --fw: 40px; } .ipsh .zh.ld { --fw: 46px; }
  .ipb { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; } .ipb .btn { min-width: 120px; min-height: 38px; }
`;h();x();b();var Tt={legionary:0,paladin:0,rogue:1,archer:2,mage:3,priest:4,necromancer:4,recruit:5};function St(o){return[...o].sort((t,a)=>(Tt[t.cls]??5)-(Tt[a.cls]??5)||a.level-t.level).map(t=>t.key)}function jt(o,t){let[a,e]=o;return a===t?[a,e]:e===t?[t,a]:[t,a]}function Ht(o,t,a,e,r,n){let s=new Map(a.map(m=>[m.key,m])),l=t.order.join()!==t.saved.join(),p=t.sel[0]!==null?s.get(t.sel[0])??null:null,c=t.sel[1]!==null?s.get(t.sel[1])??null:null,g=(m,v)=>i`<div class=${`rpc fmc${v?" rr2 s2":" s1"}`}>
    <div class="rpcn"><button type="button" class="ib2" aria-label="Предыдущий герой" @click=${()=>{n.step(v,-1)}}>‹</button>
      <span class="rpct">${m?`место: ${Rt(t.order.indexOf(m.key))}`:"выбери героя на сцене"}</span><button type="button" class="ib2" aria-label="Следующий герой" @click=${()=>{n.step(v,1)}}>›</button></div>
    ${m?R(o,m,{stats:!1}):i`<p class="note">Щелчок по герою на сцене - он здесь.</p>`}</div>`;return i`<div class="ov form" role="dialog" aria-modal="true" aria-labelledby="fm-h"><div class="dlg">${f("Состав обороны",n.close,d,"fm-h")}
    <div class="dsub">${e.tag?i`<u class="tag">[${e.tag}]</u>`:d}<b>${e.lead}</b><span class="dot">·</span><span>${a.length} из 5</span><span class="dot">·</span><span>сила <b>${e.power}</b></span>
      <span class="dot">·</span><span>перетащи героя на другого - поменяются местами; щелчок - в сравнение</span></div>
    <div class="dbody fmb">
      <div class="fmg scene" data-bg=${r}>
        <span class="fml r3">сзади</span><span class="fml r2">середина</span><span class="fml r1">впереди</span>
        ${[3,4,1,2,0].map(m=>{let v=t.order[m],u=v!==void 0?s.get(v):void 0;if(!u)return d;let H=t.sel[0]===u.key?" sel":t.sel[1]===u.key?" sel s2":"";return i`<button type="button" class=${`fq p${m}${m===2||m===4?" r":""}${H}`} data-k=${u.key} aria-label=${`${u.nick}, ${Rt(m)}`}
            @pointerdown=${O=>{n.down(O,u.key)}} @click=${()=>{n.pick(u.key)}}>${o.fig(u)}${o.nmOf(u)}</button>`})}
      </div>
      <div class="rp3 fm3">${g(p,0)}<div class="rmid">${M(o,p,c)}</div>${g(c,1)}</div>
    </div>
    <div class="fmf">${l?i`<span class="fmdirty">есть несохранённые изменения</span>`:d}
      <button type="button" class="btn ghost" ?disabled=${t.busy} @click=${n.auto}>Авторасстановка</button>
      <button type="button" class="btn cut inv" ?disabled=${t.busy} @click=${n.save}>Сохранить</button></div>
  </div></div>`}var Rt=o=>o===0?"впереди":o<=2?"середина":o<=4?"сзади":"-",Et=w`
  .fmb { display: flex; flex-direction: column; gap: 12px; }
  .fmg { position: relative; flex: none; height: 400px; aspect-ratio: auto; touch-action: none; user-select: none; --u: min(calc(100cqw / 130), calc(100cqh / 85)); }
  .fml { position: absolute; left: 10px; z-index: 8; padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 10.5px/1 var(--gw-tx); text-transform: uppercase; letter-spacing: .06em; }
  .fml.r3 { top: 36%; } .fml.r2 { top: 56%; } .fml.r1 { top: 80%; }
  .fq { position: absolute; left: calc(var(--x) * 1% - var(--k) * 15 * var(--u)); bottom: calc(var(--y) * 1%); --fw: calc(var(--k) * 30 * var(--u)); width: var(--fw); padding: 0; border: 0; background: none;
    cursor: grab; color: inherit; transform: translate(var(--dx, 0), var(--dy, 0)); transition: transform .18s ease-out; }
  .fq.p0 { --x: 50; --y: 8; --k: 1; z-index: 3; } .fq.p1 { --x: 31; --y: 26; --k: .86; z-index: 2; } .fq.p2 { --x: 69; --y: 26; --k: .86; z-index: 2; }
  .fq.p3 { --x: 16; --y: 42; --k: .74; z-index: 1; } .fq.p4 { --x: 84; --y: 42; --k: .74; z-index: 1; }
  .fq.dr { z-index: 9; transition: none; cursor: grabbing; opacity: .92; }
  .fq.hot .nm { outline: 2px solid var(--gw-title); }
  .fq.sel .nm { outline: 2px solid var(--gw-title); } .fq.sel.s2 .nm { outline-color: var(--gw-ar-tag); }
  .fq:hover .nm { outline: 2px solid var(--gw-acc); }
  .fm3 { margin-top: 0; }
  .fmc.s1 { box-shadow: inset 0 3px 0 var(--gw-title); } .fmc.s2 { box-shadow: inset 0 3px 0 var(--gw-ar-tag); }
  .fmf { position: relative; flex: none; display: flex; justify-content: flex-end; gap: 10px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--gw-sep); }
  .fmf .btn { min-width: 170px; }
  .fmdirty { position: absolute; left: 50%; top: -11px; transform: translateX(-50%); padding: 3px 9px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 11px/1 var(--gw-tx); white-space: nowrap; }
  @media (max-width: 899px) { .fmg { height: 280px; } .fml { display: none; } }
  @media (prefers-reduced-motion: reduce) { .fq { transition: none; } }
`;h();x();b();function P(o,t,a,e){let r={};for(let n of[...e,...o.def.filter(s=>s!==null)])r[String(n.key)]=n.card?.stats.hp??100;return{offer:o,order:t,def:a,phase:"prep",speed:1,hp:{...r},max:r,act:null,win:!1,d:0}}function Lt(o,t,a,e,r,n){let s=String(a.key),l=t.hp[s]??0,p=t.max[s]??1,c=t.phase!=="prep"&&l<=0,g=t.act,m=g?.a===s,v=g?.d===s,u=`au ${r?"foe":"own"} p${e}${m?" hitter":""}${v?g?.miss?" miss":" hurt":""}${c?" dead":""}`,H=i`${o.fig(a)}${o.nmOf(a)}${t.phase!=="prep"?i`<span class="ahp"><i data-p=${Math.max(0,l/p)}></i></span>`:d}
    ${m&&g?.say?i`<span class="asay">${g.say}</span>`:d}${v&&g?.crit?i`<span class="acrit">крит!</span>`:d}${v&&g?.miss?i`<span class="acrit">мимо</span>`:d}`;return r||t.phase!=="prep"?i`<span class=${u} data-k=${s}>${H}</span>`:i`<button type="button" class=${`${u} drag`} data-k=${s} aria-label=${`${a.nick} - перетащи, чтобы поменять местами`} @pointerdown=${O=>{n.down(O,a.key)}}>${H}</button>`}function Mt(o,t,a,e,r,n){let s=new Map(a.map(g=>[g.key,g])),l=t.offer,p=t.phase==="fight"||t.phase==="end",c=t.order.join()!==t.def.join();return i`<div class="ov c atk" role="dialog" aria-modal="true" aria-label="Атака"><div class=${`dlg${p?" full":""}`}>
    <div class=${`atf scene${p?" on":""}`} data-bg=${r}>
      <div class=${`plq${p?" gone":""}`} aria-hidden=${p?"true":"false"}><span class="cord l"></span><span class="cord r"></span>
        <span class="pq l"><b>${o.sq(e.name,e.tag)}</b><small>Сила <b>${e.power}</b></small></span><span class="vs">VS</span>
        <span class="pq r"><b>${o.sq(l.lead,l.tag)}</b><small>Сила <b>${l.power}</b></small></span></div>
      ${t.order.map((g,m)=>{let v=s.get(g);return v?Lt(o,t,v,m,!1,n):d})}
      ${l.def.map((g,m)=>g?Lt(o,t,g,m,!0,n):d)}
      ${t.phase==="fight"?i`<div class="spd"><span>Скорость</span>${[1,2,4].map(g=>i`<button type="button" class=${t.speed===g?"on":""} @click=${()=>{n.speed(g)}}>×${g}</button>`)}
        <button type="button" class="skip" @click=${n.skip}>Пропустить</button></div>`:d}
      ${t.phase==="end"?i`<button type="button" class="aend" @click=${n.close}><span class=${`aw ${t.win?"win":"lose"}`}><b>${t.win?"Победа":"Поражение"}</b><small>${$(t.d)} рейтинга</small></span>
        <small class="ahint">нажми в любом месте, чтобы закрыть</small></button>`:d}
    </div>
    ${p?d:i`<div class="atb"><button type="button" class="btn ghost" ?disabled=${!c||t.phase!=="prep"} @click=${n.reset}>Как в обороне</button>
      ${t.rv?i`<small class="rvn">Месть: состав - на момент того боя, в бою - нынешний строй отряда</small>`:d}
      <span class="sp"></span><button type="button" class="btn ghost" @click=${n.close}>Отмена</button>
      <button type="button" class="btn cut atkgo" ?disabled=${t.phase!=="prep"} @click=${n.go}>${t.phase==="send"?"Бой…":"В бой"}</button></div>`}
  </div></div>`}function Pt(o,t){return o.t==="hit"&&o.a&&o.d?{act:{a:o.a,d:o.d,say:"",crit:o.crit===1,miss:o.dodged===1},hp:typeof o.hp=="number"?[o.d,o.hp]:null}:o.t==="heal"&&o.a&&o.d?{act:{a:o.a,d:o.d,say:`+${Math.round(o.amt??0)}`,crit:!1,miss:!1},hp:typeof o.hp=="number"?[o.d,o.hp]:null}:o.t==="ab"&&o.a?{act:{a:o.a,d:"",say:t[o.id??""]??"навык",crit:!1,miss:!1},hp:null}:o.t==="dot"&&o.d?{act:{a:"",d:o.d,say:"",crit:!1,miss:!1},hp:typeof o.hp=="number"?[o.d,o.hp]:null}:null}var Ct=w`
  .ov.c.atk > .dlg { width: min(1160px, 100%); height: min(697px, 100%); padding: 18px; gap: 12px; }
  .atf { position: relative; flex: 1; min-height: 0; aspect-ratio: auto; height: auto; touch-action: none; user-select: none; --u: min(calc(100cqw / 270), calc(100cqh / 115)); }
  /* 07.12 (Легион «Храм» - мраморная табула с «ушами» на цепях): фон, текст, поля, тень и обводка таблички - --gw-ar-pq, --gw-on-ar-pq,
     --gw-ar-pq-pad, --gw-ar-pq-sh, --gw-ar-pq-out; пусто - как ярлыки ников (--gw-ar-plq) */
  .plq { position: absolute; z-index: 8; left: 50%; top: 18px; display: flex; align-items: center; gap: 16px; padding: var(--gw-ar-pq-pad, 12px 22px 10px); transform: translateX(-50%); border-radius: 4px;
    background: var(--gw-ar-pq, var(--gw-ar-plq)); color: var(--gw-on-ar-pq, var(--gw-on-ar-plq)); box-shadow: var(--gw-ar-pq-sh, 0 8px 22px rgba(0, 0, 0, .5), inset 0 -3px 0 var(--gw-ar-atk));
    outline: var(--gw-ar-pq-out, 1px dashed color-mix(in srgb, var(--gw-on-ar-plq) 35%, transparent)); outline-offset: -6px;
    transition: transform .5s ease-in, opacity .5s ease-in; animation: swing 1.2s ease-out 1; transform-origin: 50% -40px; }
  .plq.gone { transform: translate(-50%, -160%); opacity: 0; }
  @keyframes swing { 0% { transform: translateX(-50%) rotate(-3deg); } 40% { transform: translateX(-50%) rotate(2deg); } 70% { transform: translateX(-50%) rotate(-1deg); } 100% { transform: translateX(-50%) rotate(0); } }
  .cord { position: absolute; top: -40px; width: 2px; height: 42px; background: var(--gw-title); } .cord.l { left: 24px; transform: rotate(-12deg); } .cord.r { right: 24px; transform: rotate(12deg); }
  .pq { display: flex; flex-direction: column; gap: 4px; min-width: 150px; } .pq.r { align-items: flex-end; text-align: right; }
  .pq > b { font: 700 18px/1.1 var(--gw-ar-bold, var(--gw-hd)); } .pq small { font: 600 12px/1 var(--gw-tx); } .pq small b { font: 800 18px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .vs { font: 800 italic 26px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-on-ar-pq, var(--gw-on-ar-plq)); letter-spacing: .04em; }
  /* поле: свои слева остриём вправо, соперник справа остриём влево */
  .au { position: absolute; left: calc(var(--x) * 1% - var(--k) * 15 * var(--u)); bottom: calc(var(--y) * 1%); --fw: calc(var(--k) * 30 * var(--u)); width: var(--fw); padding: 0; border: 0; background: none; color: inherit;
    transform: translate(var(--dx, 0), var(--dy, 0)); transition: transform .18s ease-out, opacity .35s ease-out; }
  .au.own.p0 { --x: 40; --y: 14; --k: 1; z-index: 3; } .au.own.p1 { --x: 29; --y: 32; --k: .86; z-index: 2; } .au.own.p2 { --x: 30; --y: 4; --k: .92; z-index: 4; }
  .au.own.p3 { --x: 17; --y: 44; --k: .74; z-index: 1; } .au.own.p4 { --x: 18; --y: 18; --k: .8; z-index: 2; }
  .au.foe.p0 { --x: 60; --y: 14; --k: 1; z-index: 3; } .au.foe.p1 { --x: 71; --y: 32; --k: .86; z-index: 2; } .au.foe.p2 { --x: 70; --y: 4; --k: .92; z-index: 4; }
  .au.foe.p3 { --x: 83; --y: 44; --k: .74; z-index: 1; } .au.foe.p4 { --x: 82; --y: 18; --k: .8; z-index: 2; }
  .au.foe .f lg-hero-art { transform: scaleX(-1); }
  .au.drag { cursor: grab; } .au.dr { z-index: 9; transition: none; cursor: grabbing; } .au.hot .nm { outline: 2px solid var(--gw-title); }
  .au.own.hitter { --dx: calc(var(--fw) * .35); } .au.foe.hitter { --dx: calc(var(--fw) * -.35); }
  .au.hurt { animation: hurt .28s ease-out; } .au.miss { --dy: -6px; }
  @keyframes hurt { 0%, 100% { opacity: 1; } 40% { opacity: .35; } }
  .au.dead { opacity: .25; --dy: 8px; }
  .ahp { position: absolute; left: 10%; right: 10%; top: -10px; height: 6px; border-radius: 3px; background: rgba(0, 0, 0, .6); overflow: hidden; }
  .ahp i { display: block; height: 100%; background: var(--gw-hp); transform-origin: 0 50%; transform: scaleX(var(--p, 1)); transition: transform .25s ease-out; }
  .au.own .ahp i { background: var(--gw-ar-win); }
  .asay, .acrit { position: absolute; left: 50%; top: -30px; transform: translateX(-50%); padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 11px/1 var(--gw-tx); white-space: nowrap; z-index: 10; animation: say .6s ease-out; }
  .acrit { background: var(--gw-ar-atk); color: var(--gw-ar-on-atk); top: -46px; }
  @keyframes say { from { opacity: 0; transform: translate(-50%, 6px); } to { opacity: 1; transform: translate(-50%, 0); } }
  .spd { position: absolute; z-index: 9; left: 14px; top: 14px; display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: var(--gw-rt); background: color-mix(in srgb, var(--gw-ar-plate) 92%, transparent); color: var(--gw-ar-lbl); font: 600 12px/1 var(--gw-tx); }
  .spd button { min-width: 38px; height: 30px; padding: 0 8px; border-radius: var(--gw-rt); border: 1.5px solid color-mix(in srgb, var(--gw-ar-lbl) 35%, transparent); background: none; color: var(--gw-ar-lbl); font: 700 12px/1 var(--gw-ar-bold, var(--gw-hd)); cursor: pointer; }
  .spd button.on { background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); border-color: var(--gw-ar-plq); }
  .spd .skip { margin-left: 6px; }
  .aend { position: absolute; inset: 0; z-index: 12; display: grid; place-items: center; padding: 0; border: 0; background: none; cursor: pointer; color: inherit; animation: ovin .3s ease-out; }
  .aw { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 40px; border-radius: var(--gw-rc); background: color-mix(in srgb, var(--gw-xpbg) 65%, transparent); }
  .aw b { font: 800 64px/1 var(--gw-ar-bold, var(--gw-hd)); } .aw.win b { color: var(--gw-ar-win); } .aw.lose b { color: var(--gw-ar-lose); }
  .aw small { font: 700 20px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-ink); }
  .ahint { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); padding: 4px 10px; border-radius: 3px; background: color-mix(in srgb, var(--gw-xpbg) 65%, transparent); color: var(--gw-ink); font: 600 12.5px/1 var(--gw-tx); white-space: nowrap; }
  .atb { flex: none; display: flex; align-items: center; gap: 10px; } .atb .sp { flex: 1; } .atb .btn { min-width: 150px; }
  .rvn { font: 600 12px/1.3 var(--gw-tx); color: var(--gw-mute); }
  .atkgo { background: var(--gw-ar-atk); color: var(--gw-ar-on-atk); font-size: 16px; }
  @media (prefers-reduced-motion: reduce) { .plq, .au, .ahp i { transition: none; animation: none; } .au.hurt, .asay, .acrit { animation: none; } }
`;var C=i`<lg-icon class="deco l" set="hero" name="deco"></lg-icon><lg-icon class="deco r" set="hero" name="deco"></lg-icon>`,Bt=[3,4,1,2,0],Jt=5e3,Yt=3e3,Gt=520,Kt=700,Zt=500,Qt={enchant_sphere:"Сфера сохранения",aurus_seal_5:"Печать Ауруса 5"},U=class extends I{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},gst:{type:String,reflect:!0},rep:{type:String},_v:{state:!0},_fail:{state:!0},_toast:{state:!0},_chest:{state:!0},_tip:{state:!0},_now:{state:!0},_armed:{state:!0},_ov:{state:!0},_rating:{state:!0},_journal:{state:!0},_report:{state:!0},_share:{state:!0},_invite:{state:!0},_form:{state:!0},_atk:{state:!0},_pop:{state:!0},_itip:{state:!0},_stip:{state:!0}};static styles=[I.styles,ct,ut,bt,_t,At,Et,Ct];#d="";#A=new tt(this);#i=new N(this);#h=new Map;#c=!1;#x=0;#b=0;#r=0;#n=!1;#o=null;#s=!1;#w=t=>{if(!(t.key!=="Escape"||!this.open)){if(this._pop){this._pop=null,t.stopPropagation();return}if(this._share){this._share=null,t.stopPropagation();return}if(this._report){this._report=null,t.stopPropagation();return}this._ov&&(t.stopPropagation(),this.#l())}};#f=t=>{if(!this._pop)return;t.composedPath().some(e=>e instanceof HTMLElement&&(e.classList.contains("hpop")||e.classList.contains("zh")||e.classList.contains("mh")||e.classList.contains("wq")||e.classList.contains("ivh")||e.classList.contains("fq")))||(this._pop=null)};constructor(){super(),this.open=!1,this.ch="",this.gst="legion",this.rep="",this._v=null,this._fail=null,this._toast=null,this._chest=null,this._tip=null,this._now=Date.now(),this._armed=null,this._ov=null,this._rating=null,this._journal=null,this._report=null,this._share=null,this._invite=null,this._form=null,this._atk=null,this._pop=null,this._itip=null,this._stip=null,new ot(this,{ms:1e3,bg:this.#A,tick:()=>{this.open&&this._v&&(this._now=Date.now())}})}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.#w,!0),document.addEventListener("pointerdown",this.#f,!0)}disconnectedCallback(){document.removeEventListener("keydown",this.#w,!0),document.removeEventListener("pointerdown",this.#f,!0),super.disconnectedCallback()}willUpdate(t){super.willUpdate(t);let a=this.#i.preview??this.#i.style;if(this.gst!==a&&(this.gst=a),!this.open){this.#c=!1,this._ov=null,this._report=null,this._share=null,this._pop=null,this.#r++;return}if(!this.#c&&this.ch&&(this.#c=!0,this.#a()),this.rep||(this.#d=""),this.rep&&this.rep!==this.#d&&this.ch){this.#d=this.rep;let[e,r]=this.rep.split("~");e&&(r==="atk"||r==="def")&&this.#p(e,r)}}updated(t){super.updated(t);for(let r of this.renderRoot.querySelectorAll("[data-p]")){let n=r.dataset.p??"0";r.style.getPropertyValue("--p")!==n&&r.style.setProperty("--p",n)}for(let r of this.renderRoot.querySelectorAll("[data-at]")){let n=r.dataset.at??"0";r.style.getPropertyValue("--at")!==n&&r.style.setProperty("--at",n)}for(let r of this.renderRoot.querySelectorAll("[data-bg]")){let n=r.dataset.bg?`url("${et}${r.dataset.bg}")`:"none";r.style.getPropertyValue("--bg")!==n&&r.style.setProperty("--bg",n)}for(let r of this.renderRoot.querySelectorAll("[data-fs]")){let n=`${r.dataset.fs}px`;r.style.getPropertyValue("--fs")!==n&&r.style.setProperty("--fs",n)}let a=this.renderRoot.querySelector(".tip");a&&this._tip&&(a.style.left=`${this._tip.x}px`,a.style.top=`${this._tip.y}px`);let e=this.renderRoot.querySelector(".hpop");e&&this._pop&&(e.style.setProperty("left",`${this._pop.x}px`),e.style.setProperty("top",`${this._pop.y}px`),e.style.setProperty("--ax",`${this._pop.ax}px`))}async#a(){let t=await Y(this.ch);if(this.open){if(t==="down"){this._fail="down";return}if("slow"in t){this._fail="slow";return}this._fail=null,this._v=t,this._now=Date.now()}}async#e(t,a={}){let e=await lt(this.ch,t,a);return e==="down"?(this.#t("Шлюз не ответил - попробуй позже",!0),null):e.ok?e.reply??!0:(this.#t(e.error,!0),null)}#t(t,a=!1){this._toast={text:t,bad:a};let e=++this.#x;A(Jt).then(()=>{this.#x===e&&(this._toast=null)})}#T(){this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}))}#l(){let t=this._ov;this._ov=null,this._pop=null,this._itip=null,this._stip=null,t==="atk"&&(this.#r++,this._atk&&this._atk.phase!=="prep"&&this.#a(),this._atk=null)}#y(t,a,e=""){let r=t.currentTarget,n=this.renderRoot.querySelector(".av-root");if(!n)return;let s=r.getBoundingClientRect(),l=n.getBoundingClientRect();this._tip={title:a,text:e,x:Math.max(4,Math.min(l.width-254,s.left-l.left+s.width/2-120)),y:s.bottom-l.top+8}}#$(){this._tip=null}itemTip(t,a){this._itip=a?{entry:{id:0,item:a.item,enh:a.enh,place:"worn",n:1},el:t.currentTarget}:null}statTip(t,a){this._stip=a?{key:a,el:t.currentTarget}:null}get now(){return this._now}#R(t){let a=this.#h.get(t.key);return(!a||a.nick!==t.nick||a.level!==t.level||a.cls!==t.cls||t.style!==null&&a.style!==t.style)&&(a=W({key:t.key,nick:t.nick,cls:t.cls,level:t.level,look:t.look,gear:t.gear,style:t.style??void 0},{channelStyle:this.gst}),this.#h.set(t.key,a)),a}fig(t){return i`<span class="f"><lg-hero-art small size="120" .hero=${this.#R(t)}></lg-hero-art></span>`}nmOf(t){let a=t.nick.length,e=a<=8?11.5:a<=12?10.5:a<=18?9.5:8.5;return i`<span class=${`nm${t.lead?" ld":""}${a>12?" w2":""}`} data-fs=${a>12?d:e}><b>${t.level}</b><span title=${t.nick}>${t.nick}</span></span>`}sq(t,a){return i`${a?i`<u class="tag">[${a}]</u> `:d}${t}`}cn(t,a=!1){let e=this.#i.preview??this.#i.style;return i`<span class="cn" role="img" aria-label=${rt(t,e)}>${at(t,e).map(r=>i`<span aria-hidden="true"><lg-icon name=${`coin-${r.key}`}></lg-icon>${a?"×":""}${r.n}</span>`)}</span>`}pop(t,a){if(t.stopPropagation(),this.#s)return;if(this._pop?.h.key===a.key){this._pop=null;return}let e=this.renderRoot.querySelector("lg-window"),r=e?.panelRect();if(!r)return;let n=parseFloat(getComputedStyle(this).getPropertyValue("--gw-bw"))||0,s=t.currentTarget.getBoundingClientRect(),l=500,p=300,c=s.left+s.width/2-r.left-n,g=Math.max(8,Math.min(r.width-2*n-l-8,c-l/2)),m=s.bottom+p+14>r.bottom&&s.top-p-14>r.top;this._pop={h:a,x:g,y:m?s.top-r.top-n-p-12:s.bottom-r.top-n+12,ax:Math.max(20,Math.min(l-20,c-g)),up:m}}#g(){return(typeof y>"u"?void 0:y)?.[this._v?.loc??"colosseum"]?.stage??""}#S(t,a){return i`<span class="mw">${Bt.map(e=>{let r=t[e]??null,n=e===2||e===4?" r":"";return r?i`<button type="button" class=${`mh p${e}${n}`} title=${r.nick} @click=${s=>{this.pop(s,r)}}>${this.fig(r)}${this.nmOf(r)}</button>`:a?i`<span class=${`mh p${e} mhe`}><span class="f">＋</span></span>`:d})}</span>`}#m(t,a){if(this._armed===t){this._armed=null,a();return}this._armed=t;let e=++this.#b;A(Yt).then(()=>{this.#b===e&&this._armed===t&&(this._armed=null)})}#k(t="cur"){this._ov="rating",this._rating={tab:t,data:"load"},G(this.ch,t).then(a=>{this._ov==="rating"&&this._rating?.tab===t&&(this._rating={tab:t,data:a==="down"||"slow"in a?"down":a})})}#_(){this._ov="journal",this._journal={data:"load"},K(this.ch).then(t=>{this._ov==="journal"&&(this._journal={data:t==="down"||"slow"in t?"down":t},typeof this._journal.data=="object"&&this._journal.data.isNew&&this.#e("arena.seen").then(()=>{this._v&&(this._v={...this._v,me:{...this._v.me,newDef:0}})}))})}#p(t,a=null){a===null&&this._ov!=="journal"&&this.#_(),this._report={id:t,data:"load",sel:[0,0]},Z(this.ch,t,a).then(e=>{this._report?.id===t&&(this._report={id:t,data:e==="down"||e==="gone"?e:"slow"in e?"down":e,sel:[0,0]})})}#j(){let t=this._report?.data,a=this._report?.id;typeof t!="object"||!a||(this._share={id:a,to:"world",title:`${t.me.tag?`[${t.me.tag}] `:""}${t.me.name} против ${t.foe.tag?`[${t.foe.tag}] `:""}${t.foe.name} - ${t.win?"победа":"поражение"}`,dms:null,nick:"",busy:!1,note:null},Q(null).then(e=>{this._share?.id===a&&(this._share={...this._share,dms:e!=="down"&&e.ok?e.data.rooms.filter(r=>r.id.startsWith("d:")).slice(0,5):[]})}))}#H(){let t=this._share;if(!t||t.busy)return;let a=t.to==="world"||t.to==="channel"||t.to==="guild"?t.to:t.to==="nick"?t.nick.trim()?{nick:t.nick.trim()}:null:{room:t.to};if(!a){this._share={...t,note:"Впиши ник"};return}this._share={...t,busy:!0,note:null},dt(a,{k:"arena",id:t.id}).then(e=>{if(this._share?.id===t.id){if(e){this._share={...this._share,busy:!1,note:e};return}this._share=null,this.#t("Отчёт отправлен в чат")}})}#E(){this._ov="invite",this._invite={tab:"nick",q:"",data:"load",asked:[]},F(this.ch,"").then(t=>{this._ov==="invite"&&this._invite&&(this._invite={...this._invite,data:t==="down"||"slow"in t?"down":t})})}#u(){let t=this._v?.me,a=t?.squad;if(!t||!a?.full){this.#t("Расставить можно полный отряд из 5");return}let e=j(t).map(r=>r?.key??0).filter(r=>r);this._ov="form",this._form={order:e,saved:[...e],sel:[e[0]??null,e[1]??null],busy:!1}}#L(t){let a=this._v?.me,e=a?.squad;if(!a||!e)return;let r=j(a).map(n=>n?.key??0).filter(n=>n);this._ov="atk",this._atk=P(t,[...r],r,e.members)}#M(t){let a=this._v?.me,e=a?.squad;if(!a||!e){this.#t("Отомстить можно отрядом - собери его",!0);return}let r=j(a).map(s=>s?.key??0).filter(s=>s),n={key:0,lead:t.sq,tag:t.tag,rating:0,win:0,lose:0,power:t.team.reduce((s,l)=>s+(l.card?.power??0),0),test:t.test,def:t.team};this._journal=null,this._report=null,this._ov="atk",this._atk={...P(n,[...r],r,e.members),rv:t.id}}#P(){let t=this._invite;this._ov!=="invite"||!t||F(this.ch,"").then(a=>{this._ov==="invite"&&this._invite&&(this._invite={...this._invite,data:a==="down"||"slow"in a?"down":a})})}#z(t,a,e){if(t.button!==0)return;let r=t.currentTarget;this.#o={k:a,x:t.clientX,y:t.clientY,el:r,moved:!1,hot:null,kind:e};let n=l=>{let p=this.#o;if(!p)return;let c=l.clientX-p.x,g=l.clientY-p.y;if(!p.moved&&Math.hypot(c,g)<6)return;p.moved=!0,p.el.classList.add("dr"),p.el.style.setProperty("--dx",`${c}px`),p.el.style.setProperty("--dy",`${g}px`);let m=e==="form"?".fq":".au.own",v=this.renderRoot.elementsFromPoint(l.clientX,l.clientY).map(u=>u.closest(m)).find(u=>u&&u!==p.el)??null;v!==p.hot&&(p.hot?.classList.remove("hot"),v?.classList.add("hot"),p.hot=v)},s=()=>{window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s);let l=this.#o;if(this.#o=null,!l||(l.el.classList.remove("dr"),l.el.style.removeProperty("--dx"),l.el.style.removeProperty("--dy"),l.hot?.classList.remove("hot"),!l.moved))return;this.#s=!0,A(0).then(()=>{this.#s=!1});let p=Number(l.hot?.dataset.k);Number.isFinite(p)&&p!==l.k&&this.#q(l.k,p,e)};window.addEventListener("pointermove",n),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s)}#q(t,a,e){let r=n=>{let s=[...n],l=s.indexOf(t),p=s.indexOf(a);return l>=0&&p>=0&&(s[l]=a,s[p]=t),s};e==="form"&&this._form&&(this._form={...this._form,order:r(this._form.order)}),e==="atk"&&this._atk&&(this._atk={...this._atk,order:r(this._atk.order)})}async#C(){let t=this._atk;if(!t||t.phase!=="prep")return;this._atk={...t,phase:"send"};let a=await this.#e("arena.fight",t.rv?{revenge:t.rv,order:t.order}:{offer:t.offer.key,order:t.order});if(!this._atk||this._ov!=="atk")return;if(a===!0){this.#l(),this.#t(st);return}if(!a||typeof a!="object"){this._atk={...this._atk,phase:"prep"};return}let e=J(a),r=++this.#r;this.#n=matchMedia("(prefers-reduced-motion: reduce)").matches;let n=e.foe?{...P({...this._atk.offer,def:e.foe,power:e.foe.reduce((l,p)=>l+(p.card?.power??0),0)},this._atk.order,this._atk.def,this._v?.me.squad?.members??[]),speed:this._atk.speed,rv:this._atk.rv}:this._atk;this._atk={...n,phase:"fight",win:e.win,d:e.d};let s={};for(let l of[...this._v?.me.squad?.members??[],...n.offer.def])for(let p of l?.card?.ab??[])s[p.id]=p.name;this.#n||await A(Zt+500);for(let l of e.log){if(r!==this.#r||!this._atk)return;let p=Pt(l,s);if(!p)continue;let c=p.hp?{...this._atk.hp,[p.hp[0]]:p.hp[1]}:this._atk.hp;if(this.#n){this._atk={...this._atk,hp:c,act:null};continue}this._atk={...this._atk,hp:c,act:p.act},await A((l.t==="ab"?Kt:Gt)/this._atk.speed)}r!==this.#r||!this._atk||(this._atk={...this._atk,act:null,phase:"end"})}#O(t){if(!t.hero)return d;let a=t.today,e=this._armed==="buy";return i`<div slot="head" class="hfl">
      <span class="lab">Осталось боёв</span><span class="hn">${a.left} <small>из ${a.max}</small></span>
      ${a.price>0?i`<button type="button" class=${`btn cut buy${e?" armed":""}`} aria-live="polite"
        @click=${()=>{this.#m("buy",()=>{this.#e("arena.buy").then(r=>{r&&(this.#t("Бой куплен"),this.#a())})})}}
        @pointerenter=${r=>{this.#y(r,"Купить бой",`Новые бои бесплатно в 00:00 по Москве - через ${_(a.resetAt-this._now)}. Каждая следующая покупка дороже вдвое${a.buy?` · куплено сегодня: ${a.buy}`:""}`)}}
        @pointerleave=${()=>{this.#$()}}>${e?"Точно купить? · ":"+ Купить бой · "}${this.cn(a.price)}</button>`:d}
    </div>`}#I(t,a){let e=t.week,r=e?.me??null,n=a.squad,s=e?.list.slice(0,3)??[],l=r!==null&&r.place<=3;return i`<section class="sec topa" aria-label="Топ арены">${C}
      <div class="tah"><button type="button" class="cupb" aria-label="Открыть рейтинг недели" title="Рейтинг недели" @click=${()=>{this.#k()}}>
          <lg-icon set="arena" name="cup-1"></lg-icon></button>
        <div><span class="lab">Рейтинг</span><b class="big">${a.rating}</b>${r?i`<span class="sub2"><b>${r.place} место</b> за неделю</span>`:d}</div></div>
      <ol class="t3">${s.length?s.map(p=>i`<li><span class=${`pl g${p.place}`}>${p.place}</span><b>${this.sq(p.name,p.tag)}</b><span>${p.pts} оч.</span></li>`):i`<li class="e0">Боёв на этой неделе ещё не было - стань первым.</li>`}
        ${r&&n&&!l?i`<li class="gap" aria-hidden="true">···</li>
          <li class="me"><span class="pl plm">${r.place}</span><b>${this.sq(n.members.find(p=>p.key===n.lead)?.nick??a.nick,n.tag)} <em>твой</em></b><span>${r.pts} оч.</span></li>`:d}</ol>
      ${e?.est?i`<div class="prize2"><span class="plab">Предполагаемая награда:</span><span class="pzg">
          ${e.est.items.map(p=>i`<span class="pi" title=${Qt[p.id]??p.id}><lg-item-art item=${p.id} size="22"></lg-item-art><b>×${p.n}</b></span>`)}
          ${e.est.coins?i`<span class="pi" title="Монеты">${this.cn(e.est.coins,!0)}</span>`:d}</span></div>`:d}
      ${e?i`<div class="tm"><lg-icon set="arena" name="clock"></lg-icon>до итога недели <b>${_(e.endAt-this._now)}</b></div>`:d}
    </section>`}#F(t,a){let e=a.today,r=t.rules.steps;if(!a.hero||!r.length)return d;let n=new Set(e.got),s=Math.min(5,e.wins),l=g=>Math.max(0,(g-1)/4)*100,p=r.find(g=>!n.has(g.wins)&&s<g.wins)?.wins??null,c=r.find(g=>g.wins===this._chest)??null;return i`<section class="sec wmini" aria-label="Победы сегодня">${C}
      <div class="dwh"><span class="lab">Победы сегодня</span><span class="dwn"><b>${e.wins}</b> из 5</span></div>
      <div class="bar5"><span class="b5t"><i data-p=${l(s)/100}></i></span>
        ${[25,50,75].map(g=>i`<span class="tk" data-at=${g}></span>`)}
        ${r.map(g=>{let m=n.has(g.wins)?"got":s>=g.wins?"rdy":g.wins===p?"next":"lock";return i`<button type="button" class=${`cm ${m}`} data-at=${l(g.wins)} aria-expanded=${this._chest===g.wins?"true":"false"}
            aria-label=${`${g.wins} ${S(g.wins,"победа","победы","побед")} - подарок${m==="got"?" забран":""}`}
            @click=${()=>{this._chest=this._chest===g.wins?null:g.wins}}><lg-icon set="arena" name=${m==="got"?"chest-open":"chest"}></lg-icon><small>${g.wins}</small></button>`})}
        ${c?i`<div class="chp" data-at=${l(c.wins)} role="dialog" aria-label="Подарок">
          <b>${n.has(c.wins)?"Получено":s>=c.wins?"Можно забрать":`Подарок за ${c.wins} ${S(c.wins,"победу","победы","побед")}`}</b>
          <span class="rw">${c.coins>0?i`<span class="ri"><lg-coins short .n=${c.coins}></lg-coins></span>`:d}
            ${c.spheres>0?i`<span class="ri" data-r="rare"><lg-item-art item="enchant_sphere" size="30"></lg-item-art><b>${c.spheres}</b></span>`:d}</span>
          ${s<c.wins?i`<small>ещё ${c.wins-s} ${S(c.wins-s,"победа","победы","побед")}</small>`:n.has(c.wins)?d:i`<button type="button" class="btn" @click=${()=>{this.#e("arena.chest",{wins:c.wins}).then(g=>{g&&(this._chest=null,this.#t("Подарок забран"),this.#a())})}}>Забрать</button>`}
        </div>`:d}
      </div>
    </section>`}#v(t,a,e,r=!1){return i`<div class=${`defw${r?" big":""}`}>${a!==null?i`<span class="dpow">Сила <b>${B(a)}</b></span>`:d}
      <div class="scene" data-bg=${this.#g()}>${this.#S(t,e)}</div></div>`}#X(t,a){let e=a.refresh,r=this._armed==="refresh",n=e.left<=0&&e.price>0,s=()=>{this.#e("arena.refresh",{price:e.price}).then(c=>{c&&(this.#t("Соперники обновлены"),this.#a())})},l=i`<div class="sech"><h3><lg-icon set="arena" name="sword"></lg-icon>Соперники</h3><span></span>
      <button type="button" class=${`btn ghost refresh${r?" armed":""}`} ?disabled=${!a.hero} aria-live="polite" @click=${()=>{n?this.#m("refresh",s):s()}}>
        <lg-icon set="arena" name="refresh"></lg-icon>${r?"Точно сменить?":"Другие соперники"}
        <span class="soon2">${n?this.cn(e.price):`бесплатно ${e.left} из ${e.free}`}</span></button></div>`;if(!t.offers.length)return i`${l}<ul class="offs">${[1,2,3].map(()=>i`<li class="sec off ghost" aria-hidden="true">${this.#v([],null,!1)}</li>`)}
        <li class="offnote"><p class="plate">Собранных отрядов пока нет - соперники появятся, когда игроки соберут отряды из 5.</p></li></ul>`;let p=a.why||(a.today.left<=0?"бои на сегодня кончились":"");return i`${l}<ul class="offs" aria-label="Соперники">${t.offers.map(c=>i`<li class="sec off">${C}
      ${this.#v(c.def,c.power,!1)}
      <div class="offh"><b>${this.sq(c.lead,c.tag)}</b></div>
      <div class="dl">${c.test?i`<span>тестовый бой, без рейтинга</span>`:i`<span class="w">Победа: +${c.win}</span><span class="l">Поражение: −${c.lose}</span>`}</div>
      <button type="button" class="btn cut atk" ?disabled=${!a.canAttack} @click=${()=>{this.#L(c)}}
        @pointerenter=${g=>{!a.canAttack&&p&&this.#y(g,"Атака",p)}} @pointerleave=${()=>{this.#$()}}><lg-icon set="arena" name="sword"></lg-icon>Атака</button>
    </li>`)}</ul>`}#D(t){let a=t.side==="atk";return i`<li class=${t.win?"ok":"bad"} tabindex="0" title=${`${a?"Ты напал на":"На тебя напал"} ${t.tag?`[${t.tag}] `:""}${t.sq} · ${k(t.at,this._now)} - отчёт о бое`}
      @click=${()=>{this.#p(t.id)}} @keydown=${e=>{e.key==="Enter"&&this.#p(t.id)}}><b>${E(t)}</b><span>${a?"→":"←"} ${t.sq}</span><em>${t.test?"тест":$(t.d)}</em></li>`}#V(t,a){let e=a.squad,r=this._armed==="leave";return i`<section class="sec cdef">${C}
      <div class="mine"><h3><lg-icon set="arena" name="scroll"></lg-icon>Журнал битв</h3>
        <ol class="jl">${t.mine.length?t.mine.slice(0,4).map(n=>this.#D(n)):i`<li class="e0">Нападений и обороны пока не было.</li>`}</ol>
        <button type="button" class="jrbig" @click=${()=>{this.#_()}}><lg-icon set="arena" name="scroll"></lg-icon>
          <span>Весь журнал${a.newDef?i`<br><small>${a.newDef} ${S(a.newDef,"новое нападение","новых нападения","новых нападений")}</small>`:d}</span></button></div>
      <div class="defbtn" role="button" tabindex="0" aria-label="Расставить оборону" @click=${()=>{this.#u()}} @keydown=${n=>{n.key==="Enter"&&this.#u()}}>${this.#v(j(a),e?e.power:null,!0,!0)}</div>
      <div class="side"><h3><lg-icon set="arena" name="shield"></lg-icon>Состав обороны</h3>
        <button type="button" class="btn cut inv" ?disabled=${!a.hero} @click=${()=>{this.#E()}}>+ Пригласить</button>
        <button type="button" class="btn ghost" ?disabled=${!a.hero} @click=${()=>{this._ov="invites"}}><lg-icon set="arena" name="mail"></lg-icon>Приглашения
          ${a.invites.length?i`<span class="badge">${a.invites.length}</span>`:d}</button>
        <button type="button" class="btn ghost" ?disabled=${!e?.full} @click=${()=>{this.#u()}}><lg-icon set="arena" name="shield"></lg-icon>Расставить</button>
        ${a.canBots?i`<div class="bots" aria-label="Тестовые боты (администратор)"><span class="lab">Тестовые боты · ${a.bots}</span>
          <button type="button" class="btn ghost" @click=${()=>{this.#e("arena.bots",{op:"add",n:Math.min(3,a.bots+1)}).then(n=>{n&&(this.#t("Боты добавлены: свой отряд добит, отряды ботов - в соперниках"),this.#a())})}}>+ Боты</button>
          <button type="button" class="btn ghost" ?disabled=${!a.bots&&!e?.members.some(n=>n.nick.startsWith("бот "))} @click=${()=>{this.#e("arena.bots",{op:"clear"}).then(n=>{n&&(this.#t("Боты убраны"),this.#a())})}}>Убрать</button></div>`:d}
        ${e?i`<button type="button" class=${`btn ghost leave${r?" armed":""}`} aria-live="polite"
          @click=${()=>{this.#m("leave",()=>{this.#e("arena.leave").then(n=>{n&&(this.#t("Ты вышел из отряда"),this.#a())})})}}><lg-icon set="arena" name="exit"></lg-icon>${r?"Точно покинуть?":"Покинуть отряд"}</button>`:d}
      </div>
    </section>`}#U(t){let a=t.me;return i`<div class="wrow"><div class="wleft">${this.#I(t,a)}${this.#F(t,a)}</div><div class="wright">${this.#X(t,a)}</div></div>
      ${this.#V(t,a)}
      ${a.hero&&a.level>=t.rules.minLevel?d:i`<div class="lockscr" role="note"><p class="plate">Арена открывается с ${t.rules.minLevel} уровня${a.hero?` - у тебя ${a.level}`:""}</p></div>`}`}#N(t){let a=t.me,e=a.squad,r=()=>{this.#l()};switch(this._ov){case"rating":return this._rating?xt(this,this._rating,n=>{this.#k(n)},r):d;case"journal":return this._journal?yt(this,this._journal,{report:n=>{this.#p(n)},close:r,revenge:n=>{this.#M(n)}},this._report!==null):d;case"invite":{let n=this._invite;return n?zt(this,n,!e||e.lead===a.key,{tab:s=>{this._invite={...n,tab:s}},q:s=>{this._invite={...n,q:s}},close:r,ask:s=>{this.#e("arena.invite",{nick:s}).then(l=>{l&&this._invite&&(this._invite={...this._invite,q:"",asked:[...this._invite.asked,s]},this.#t(`Приглашение отправлено: ${s}`))})},kick:(s,l)=>{this.#e("arena.kick",{key:s}).then(p=>{p&&(this.#t(`${l} исключён из отряда`),this.#a(),this.#P())})}}):d}case"invites":return qt(this,a.invites,e?{tag:e.tag,lead:e.members.find(n=>n.key===e.lead)?.nick??a.nick}:null,{close:r,accept:n=>{this.#e("arena.accept",{sq:n.sq}).then(s=>{s&&(this.#t(`Ты в отряде ${n.from}`),this.#a())})},decline:n=>{this.#e("arena.decline",{sq:n.sq}).then(s=>{s&&this._v&&(this._v={...this._v,me:{...this._v.me,invites:this._v.me.invites.filter(l=>l.sq!==n.sq)}},this.#t(`Приглашение ${n.from} отклонено`))})}});case"form":{let n=this._form;return!n||!e?d:Ht(this,n,e.members,{tag:e.tag,lead:e.members.find(s=>s.key===e.lead)?.nick??a.nick,power:e.power},this.#g(),{close:r,down:(s,l)=>{this.#z(s,l,"form")},swap:(s,l)=>{this.#q(s,l,"form")},pick:s=>{!this.#s&&this._form&&(this._form={...this._form,sel:jt(this._form.sel,s)})},step:(s,l)=>{let p=this._form;if(!p)return;let c=p.sel[s],g=c===null?-1:p.order.indexOf(c),m=p.order[(g+l+p.order.length)%p.order.length]??null;this._form={...p,sel:s===0?[m,p.sel[1]]:[p.sel[0],m]}},auto:()=>{this._form&&(this._form={...this._form,order:St(e.members)})},save:()=>{let s=this._form;s&&(this._form={...s,busy:!0},this.#e("arena.def",{order:s.order}).then(l=>{if(this._form){if(!l){this._form={...this._form,busy:!1};return}this._v&&(this._v={...this._v,me:{...this._v.me,def:[...s.order]}}),this.#l(),this.#t("Оборона сохранена: вещи героев запомнены")}}))}})}case"atk":{let n=this._atk;return!n||!e?d:Mt(this,n,e.members,{name:e.members.find(s=>s.key===e.lead)?.nick??a.nick,tag:e.tag,power:e.power},this.#g(),{close:r,down:(s,l)=>{this.#z(s,l,"atk")},reset:()=>{this._atk&&(this._atk={...this._atk,order:[...this._atk.def]})},go:()=>{this.#C()},speed:s=>{this._atk&&(this._atk={...this._atk,speed:s})},skip:()=>{this.#n=!0}})}default:return d}}#W(){let t=this._report,a=this._share;return i`${t?$t(this,t,{close:()=>{this._report=null,this._share=null,this.rep&&this.dispatchEvent(new CustomEvent("lg-rep-done",{bubbles:!0,composed:!0}))},play:()=>{this.#t("Запись боя - вместе с полем боя на сервере Арены")},share:()=>{this.#j()},pick:(e,r)=>{if(this._report){let n=[...this._report.sel];n[e]=r,this._report={...this._report,sel:n}}}}):d}
      ${a?kt(a,{pick:e=>{this._share&&(this._share={...this._share,to:e,note:null})},nick:e=>{this._share&&(this._share={...this._share,nick:e,to:"nick",note:null})},send:()=>{this.#H()},close:()=>{this._share=null}}):d}
      ${this._pop?i`<div class=${`hpop${this._pop.up?" above":""}`} role="dialog" aria-label=${`Герой ${this._pop.h.nick}`}>${R(this,this._pop.h)}</div>`:d}`}render(){let t=this._v;return i`<lg-window ?open=${this.open} heading="Арена 5×5" @lg-close=${()=>{this.#T()}}>
      ${t?this.#O(t.me):d}
      <div class="av-root">
        ${t?this.#U(t):this._fail==="slow"?i`<p class="note">Слишком часто - подожди немного и открой окно снова.</p>`:this._fail==="down"?i`<p class="note">Шлюз не ответил - попробуй позже.</p>`:i`<p class="note">Загружаем Арену…</p>`}
        ${this._tip?i`<div class="tip" role="tooltip"><b>${this._tip.title}</b>${this._tip.text}</div>`:d}
      </div>
      ${t?this.#N(t):d}${t||this._report?this.#W():d}
      ${this._toast?i`<div class=${`toast${this._toast.bad?" bad":""}`} role="status">${this._toast.text}</div>`:d}
    </lg-window>
    <lg-item-tip .entry=${this._itip?.entry??null} .anchor=${this._itip?.el??null}></lg-item-tip><lg-stat-tip .stat=${this._stip?.key??null} .anchor=${this._stip?.el??null}></lg-stat-tip>`}};customElements.define("lg-arena-window",U);export{U as LGArenaWindow};
