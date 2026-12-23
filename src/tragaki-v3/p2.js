
const CSS = `
:host{display:block}
*{box-sizing:border-box}
.wrap{position:fixed;inset:0;z-index:100;background:#0B0B0C;overflow:hidden}
.screen{--tx:#fff;--ic:#E8E6E3;--mu:#B8BDC4;--soft:rgba(255,255,255,.07);--soft2:rgba(255,255,255,.12);--line:rgba(255,255,255,.1);--badbg:linear-gradient(160deg,#5a1a1a,#2a1414);--ok:#4ED19A;--warn:#FFC36B;--badtx:#FF8A8A;--hot:#FF9A5A;position:absolute;left:0;top:0;width:1280px;height:800px;transform-origin:0 0;color:#EDEBE8;font-family:Poppins,system-ui,sans-serif;font-weight:400;padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
  background:radial-gradient(ellipse 70% 55% at 85% 0%,rgba(175,99,75,.16),transparent 70%),radial-gradient(ellipse 60% 50% at 0% 100%,rgba(60,80,120,.14),transparent 70%),linear-gradient(180deg,#141519,#0E0F12)}
button{font:inherit;color:inherit;cursor:pointer;margin:0}
.hdr{height:64px;flex:none;display:flex;align-items:center;gap:16px;padding:0 4px}
.clock{font-size:46px;font-weight:300;line-height:1;color:#fff}
.sub{display:flex;flex-direction:column;line-height:1.2;font-size:18px;color:#D3D6DB;white-space:nowrap}
.tabs{flex:1;display:flex;justify-content:center;gap:6px}
.tab{height:52px;padding:0 15px;font-size:19px;white-space:nowrap;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#E8E6E3}
.tab.on{border-color:var(--a);background:rgba(175,99,75,.32);color:#fff}
.inside{font-size:19px;color:#D3D6DB;white-space:nowrap;text-align:right;line-height:1.2}
.main{flex:1;min-height:0;display:flex;gap:14px}
.card{border-radius:24px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(160deg,#1D1F24,#16171B);padding:18px 20px}
.card.on{border-color:rgba(233,165,142,.45);background:linear-gradient(160deg,rgba(110,58,42,.55),#1B1B1E)}
.muted{color:#B8BDC4}.dim{color:#9CA2AA}.white{color:#fff}
.lbl2{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#A9AEB5}
.h2{font-size:24px;color:#fff;line-height:1.2}
.dot{width:12px;height:12px;border-radius:50%;flex:none;background:#5A5E66;display:inline-block}
.dot.on{background:var(--a);box-shadow:0 0 8px var(--a)}
.dot.ok{background:#4ED19A;box-shadow:0 0 8px #4ED19A}
.dot.red{background:#E5484D;box-shadow:0 0 8px #E5484D}
.btn{color:var(--tx);border-radius:18px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);display:flex;align-items:center;justify-content:center;gap:12px;padding:0 16px;font-size:20px;color:#fff}
.btn.sel{border-color:var(--a);background:rgba(175,99,75,.35)}
.sbtn{border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);font-size:18px;height:48px;color:#fff;padding:0 14px}
.sbtn.sel{border-color:var(--a);background:rgba(175,99,75,.38)}
.row{display:flex;justify-content:space-between;align-items:center;font-size:20px;gap:12px}
.pill{flex:none;font-size:15px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.1);color:#E2E4E7;white-space:nowrap}
.pill.on{background:rgba(175,99,75,.4);color:#FBE0D4}
.pill.red{background:rgba(229,72,77,.35);color:#FFD5D6}
/* device tiles */
.tile{position:relative;overflow:hidden;border-radius:24px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(160deg,#1E1F23,#17181B)}
.tile.on{border-color:rgba(233,165,142,.5);background:linear-gradient(160deg,rgba(110,58,42,.58),#1B1B1E)}
.tile .tap{position:absolute;inset:0;border:none;background:transparent;padding:16px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;border-radius:24px}
.tile .ci{width:54px;height:54px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.tile.on .ci{background:rgba(175,99,75,.3)}
.tname{font-size:23px;line-height:1.15;color:#fff;margin-top:auto}
.tstate{font-size:18px;color:#B8BDC4;margin-top:2px}
.tile.on .tstate{color:var(--a2)}
.swt{width:60px;height:34px;border-radius:999px;border:none;padding:0;position:relative;flex:none;background:rgba(255,255,255,.22)}
.swt.on{background:var(--a)}
.swt span{position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;background:#FBF7EF;transition:left .2s ease}
.swt.on span{left:30px}
.tk{position:relative;height:36px;touch-action:none;cursor:pointer}
.tk .row{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.tk .row i{width:2px;height:11px;border-radius:1px;background:rgba(255,255,255,.32)}
.tk .row i.big{height:18px}
.tk .row i.lit{background:var(--a2)}
.tk .kn{position:absolute;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid #FBF7EF;box-shadow:0 0 0 3px rgba(0,0,0,.35);background:radial-gradient(circle,#FBF7EF 0 3px,transparent 4px);pointer-events:none}
.vtk{position:relative;flex:1;width:48px;margin:12px 0;touch-action:none;cursor:pointer}
.vtk .col{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;pointer-events:none}
.vtk .col i{width:12px;height:2px;border-radius:1px;background:rgba(255,255,255,.35)}
.vtk .col i.big{width:24px}
.vtk .col i.lit{background:var(--a)}
.vtk .kn{position:absolute;left:50%;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%;border:3px solid var(--a);background:radial-gradient(circle,var(--a) 0 5px,#16171B 6px);pointer-events:none}
.pm2{display:flex;width:max-content;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.pm2 button{width:60px;height:52px;border:none;background:transparent;color:#fff;font-size:26px;padding:0}
.pm2 button+button{border-left:1px solid rgba(255,255,255,.15)}
.ud3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ud3 button{height:56px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:#fff;display:grid;place-items:center;padding:0;font-size:18px}
.fav{height:50px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:#fff;font-size:17px}
/* home dock tiles */
.dt{position:relative;border-radius:22px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(160deg,#1E1F23,#17181B);padding:14px 16px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-width:0}
.dt.on{border-color:rgba(233,165,142,.55);background:linear-gradient(160deg,rgba(110,58,42,.6),#1B1B1E)}
.dt .dn{margin-top:auto;font-size:21px;line-height:1.15;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.dt .ds{font-size:17px;color:#A9AEB5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.dt.on .ds{color:#F6D2C2}
.dt .swt{width:50px;height:28px}.dt .swt span{top:3px;left:3px;width:22px;height:22px}.dt .swt.on span{left:25px}
/* rooms */
.mz{position:relative;overflow:hidden;border-radius:26px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(150deg,#22242A,#17181B);cursor:pointer;padding:20px;display:flex;flex-direction:column;text-align:left}
.mz.on{border-color:rgba(233,165,142,.5);background:radial-gradient(ellipse 80% 70% at 20% 0%,rgba(175,99,75,.42),transparent 70%),linear-gradient(150deg,#2A2220,#17181B)}
.mz .big{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07)}
.mz.on .big{background:rgba(175,99,75,.35);box-shadow:0 0 30px rgba(175,99,75,.35)}
.mz .bb{position:absolute;right:16px;top:16px;width:60px;height:60px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06)}
.mz.on .bb{border-color:var(--a);background:rgba(175,99,75,.35)}
.pchip{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);font-size:16px;color:#fff;white-space:nowrap}
.roombar{height:64px;flex:none;display:flex;gap:8px}
.rb{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:10px;font-size:19px;white-space:nowrap;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#E2E4E7}
.rb.cur{border-color:var(--a);background:rgba(175,99,75,.32);color:#fff}
/* lights page */
.lr{position:relative;height:76px;flex:none;display:flex;align-items:center;gap:12px;padding:0 12px 0 14px;border-radius:20px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}
.lr.cur{border:2px solid var(--a);background:rgba(120,62,44,.55)}
.lr.cur::after{content:'';position:absolute;right:-25px;top:50%;margin-top:-24px;border-top:24px solid transparent;border-bottom:24px solid transparent;border-left:24px solid var(--a)}
.lr .hm{width:46px;height:46px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.lr.lit .hm{background:rgba(175,99,75,.3)}
.rd{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;padding:0;border:2px solid rgba(255,255,255,.3);background:transparent}
.rd.on{border-color:var(--a);background:var(--a)}
.lt{padding:16px 18px;border-radius:24px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.12);background:linear-gradient(160deg,#1E1F23,#17181B)}
.lt.on{border-color:rgba(233,165,142,.5);background:linear-gradient(160deg,rgba(110,58,42,.55),#1B1B1E)}
.lt .ci{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.lt.on .ci{background:rgba(175,99,75,.3)}
/* popup */
.lpw{position:absolute;inset:0;z-index:300;display:grid;place-items:center;background:rgba(6,8,12,.6)}
.lpc{width:520px;padding:24px 26px 26px;border-radius:28px;border:1px solid rgba(233,165,142,.35);background:linear-gradient(165deg,#3A2A25,#16181D);box-shadow:0 20px 60px rgba(0,0,0,.55);color:#fff;display:flex;flex-direction:column;gap:14px}
.lpc .lbl{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#B8BDC4}
.lpc .pm{display:flex;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.lpc .pm button{width:64px;height:52px;border:none;background:transparent;color:#fff;font-size:26px;padding:0}
.lpc .pm button+button{border-left:1px solid rgba(255,255,255,.15)}
.lpc .tk{height:44px}
.lpc .scale{display:flex;justify-content:space-between;font-size:14px;color:#9CA2AA;margin-top:-6px}
.ctk .row i{background:rgba(255,255,255,.35)}
.hue{position:relative;height:34px;border-radius:999px;touch-action:none;cursor:pointer;background:linear-gradient(90deg,#f00,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00)}
.hue .kn,.ctk .kn{position:absolute;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px rgba(0,0,0,.4);pointer-events:none}
.sw{display:flex;gap:10px;flex-wrap:wrap}
.sw button{width:50px;height:50px;border-radius:50%;border:2px solid rgba(255,255,255,.2);padding:0;display:grid;place-items:center;color:#222;font-size:20px}
.sw button.sel{border-color:#fff;box-shadow:0 0 0 3px var(--a)}
/* cameras */
.camt{position:relative;overflow:hidden;padding:0;border-radius:24px;border:1px solid rgba(255,255,255,.16);background:#0B0B0C}
.camimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#0B0B0C}
.label{position:absolute;padding:8px 14px;border-radius:999px;background:rgba(10,12,16,.72);font-size:19px;color:#fff;display:inline-flex;align-items:center;gap:10px}
/* alarm keypad */
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.kp button{height:auto;min-height:0;border-radius:22px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);font-size:54px;font-weight:500;color:#fff;padding:0}
.kp button.fn{font-size:40px;color:var(--a2)}
.code{height:72px;border-radius:20px;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;gap:16px;font-size:24px;color:#9CA2AA}
.code i{width:20px;height:20px;border-radius:50%;background:#fff}
.bar{height:12px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden}.bar>i{display:block;height:100%;border-radius:999px;background:var(--a)}
.scroll{overflow:auto}
.lrow{display:grid;grid-template-columns:64px 18px 1fr;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:19px}

/* ===== LIGHT GLASS THEME (sunset photo behind frosted white glass, dark text) ===== */
.screen.light{--tx:#121418;--ic:#262A31;--mu:#3B4049;--soft:rgba(255,255,255,.55);--soft2:rgba(255,255,255,.7);--line:rgba(20,22,26,.12);
  --badbg:linear-gradient(160deg,rgba(255,214,214,.92),rgba(255,236,236,.88));--ok:#0F7A4C;--warn:#9A5B00;--badtx:#B3141A;--hot:#C2410C;
  color:var(--tx);background:var(--bgimg) center/cover no-repeat,#E9C6B0}
.screen.light::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0) 30%,rgba(255,255,255,.10));pointer-events:none}
.screen.light>*{position:relative}
.light .clock{color:#121418;text-shadow:0 1px 12px rgba(255,255,255,.7)}
.light .sub,.light .inside{color:#1F232A;font-weight:500;text-shadow:0 1px 10px rgba(255,255,255,.8)}
.light .muted{color:#3B4049}.light .dim{color:#4A505A}.light .white{color:#121418}
.light .lbl2,.light .lpc .lbl{color:#4A505A;font-weight:600}
.light .h2{color:#121418}
/* glass surfaces */
.light .card,.light .tile,.light .dt,.light .mz,.light .lt,.light .lr,.light .tab,.light .rb,.light .btn,.light .sbtn,.light .kp button,.light .ud3 button,.light .fav,.light .pchip{
  background:rgba(255,255,255,.74);border:1px solid rgba(255,255,255,.95);box-shadow:0 6px 22px rgba(70,30,15,.14),inset 0 1px 0 rgba(255,255,255,.9);color:#121418}
.light.blur .card,.light.blur .tile,.light.blur .dt,.light.blur .mz,.light.blur .lt,.light.blur .lr,.light.blur .tab,.light.blur .rb{-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);background:rgba(255,255,255,.55)}
.light .card.on,.light .tile.on,.light .dt.on,.light .mz.on,.light .lt.on{background:linear-gradient(160deg,#FFD9C4,#FFEDE3);border:2px solid #AF634B;box-shadow:0 8px 26px rgba(175,99,75,.35)}
.light .tab.on,.light .rb.cur,.light .btn.sel,.light .sbtn.sel{background:#AF634B;border-color:#AF634B;color:#fff}
.light .tab.on svg,.light .btn.sel svg{stroke:#fff}
.light .lr.cur{background:rgba(255,226,208,.95);border:2px solid #AF634B}
.light .dt .dn,.light .tname{color:#121418}
.light .dt .ds,.light .tstate{color:#3B4049}
.light .dt.on .ds,.light .tile.on .tstate{color:#8E3B20;font-weight:500}
.light .tile .ci,.light .lt .ci,.light .lr .hm,.light .mz .big{background:rgba(255,255,255,.8)}
.light .tile.on .ci,.light .lt.on .ci,.light .lr.lit .hm,.light .mz.on .big{background:rgba(175,99,75,.2);box-shadow:none}
.light .mz .bb{background:rgba(255,255,255,.85);border-color:rgba(20,22,26,.15)}
.light .mz.on .bb{background:#AF634B;border-color:#AF634B}.light .mz.on .bb svg{stroke:#fff}
.light .swt{background:rgba(20,22,26,.25)}.light .swt.on{background:#AF634B}
.light .swt span{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.light .pill{background:rgba(20,22,26,.08);color:#1F232A;font-weight:500}
.light .pill.on{background:#AF634B;color:#fff}
.light .pill.red{background:#C62828;color:#fff}
.light .pchip{box-shadow:none;background:rgba(255,255,255,.75)}
.light .rd{border-color:rgba(20,22,26,.3)}.light .rd.on{border-color:#AF634B;background:#AF634B}
.light .tk .row i{background:rgba(20,22,26,.3)}.light .tk .row i.lit{background:#AF634B}
.light .tk .kn{border-color:#AF634B;background:radial-gradient(circle,#AF634B 0 4px,#fff 5px);box-shadow:0 1px 4px rgba(0,0,0,.3)}
.light .vtk .col i{background:rgba(20,22,26,.3)}.light .vtk .kn{background:radial-gradient(circle,var(--a) 0 5px,#fff 6px)}
.light .pm2,.light .lpc .pm{background:rgba(255,255,255,.8);box-shadow:0 2px 8px rgba(0,0,0,.1)}
.light .pm2 button,.light .lpc .pm button{color:#121418}
.light .pm2 button+button,.light .lpc .pm button+button{border-left-color:rgba(20,22,26,.15)}
.light .bar{background:rgba(20,22,26,.12)}
.light .lrow{border-bottom-color:rgba(20,22,26,.1)}
.light .code{background:rgba(255,255,255,.8);color:#3B4049}.light .code i{background:#121418}
.light .kp button.fn{color:#8E3B20}
.light .lpw{background:rgba(40,25,20,.35)}
.light .lpc{background:rgba(255,250,246,.97);border-color:rgba(175,99,75,.5);color:#121418;box-shadow:0 20px 60px rgba(40,20,10,.35)}
.light .lpc .scale{color:#4A505A}
.light .sw button{border-color:rgba(20,22,26,.2)}.light .sw button.sel{border-color:#121418}
.light .camt{border-color:rgba(255,255,255,.9);box-shadow:0 6px 22px rgba(70,30,15,.2)}
.label{color:#fff}
.light .dot{background:#8A9099}

/* home room cards with lights inside */
.dt.rg{padding:12px 14px}
.lb{min-width:0;display:flex;align-items:center;gap:8px;padding:0 8px;border-radius:18px;text-align:left;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:var(--tx)}
.lb .li{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.lb.on{border-color:var(--a);background:rgba(175,99,75,.3)}.lb.on .li{background:var(--a)}
.lb .ln{display:block;font-size:20px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb .ls{display:block;font-size:16px;color:var(--mu);white-space:nowrap}.lb.on .ls{color:var(--a2);font-weight:500}
.light .lb{background:rgba(255,255,255,.8);border:1px solid rgba(20,22,26,.1)}
.light .lb.on{background:#fff;border:2px solid #AF634B}
.light .lb .li{background:rgba(20,22,26,.06)}.light .lb.on .li{background:#AF634B}


.tab.alm{color:#FF6B6B;font-weight:600}.tab.alm.on{background:#C62828;border-color:#C62828;color:#fff}
.light .tab.alm{color:#C62828;font-weight:600}.light .tab.alm.on{background:#C62828;border-color:#C62828;color:#fff}

.light.dbg .clock,.light.dbg .sub,.light.dbg .inside,.light.dbg .inside b{color:#fff !important;text-shadow:none}
.light.dbg::before{display:none}

.light.dbg .card,.light.dbg .tile,.light.dbg .dt,.light.dbg .mz,.light.dbg .lt,.light.dbg .lr,.light.dbg .tab,.light.dbg .rb,.light.dbg .btn,.light.dbg .sbtn,.light.dbg .kp button{background:rgba(255,255,255,.93)}
.light.dbg .card.on,.light.dbg .tile.on,.light.dbg .dt.on,.light.dbg .mz.on,.light.dbg .lt.on{background:linear-gradient(160deg,#FFE0CF,#FFF3EC)}
.light.dbg .btn.sel,.light.dbg .sbtn.sel{background:#AF634B}
.light.dbg .tab.on{background:#fff;border:3px solid #7A3A26;color:#7A3A26;font-weight:600}.light.dbg .tab.on svg{stroke:#7A3A26}
.light.dbg .tab.alm.on{background:#C62828;border-color:#fff;color:#fff}

.light.dbg .onbg,.light.dbg .onbg div{color:#fff !important}
.light.dbg .swt:not(.on){background:rgba(20,22,26,.3)}.light.dbg .onbg .swt:not(.on){background:rgba(255,255,255,.45)}

.light.dbg .rb.cur{background:#fff;border:3px solid #7A3A26;color:#7A3A26;font-weight:600}
`;
