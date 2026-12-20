{const s=document.createElement("style");s.textContent="*{box-sizing:border-box}\n:root{color-scheme:dark;--ink:#10182b;--paper:#fff4d7;--light:#ffe7af;--gold:#ffc36b;--pale:#ffe09a;--panel:#19273c;--edge:#ffffff24;--muted:#b4bfd2;--font:\"Microsoft YaHei UI\",\"PingFang SC\",\"Noto Sans CJK SC\",sans-serif;--serif:\"STKaiti\",\"KaiTi\",\"Kaiti SC\",\"SimSun\",serif;--mono:Georgia,serif}\nbody{margin:0;background:var(--ink);font:15px/1.55 var(--font);color:var(--paper);overflow:hidden;-webkit-font-smoothing:antialiased}\nh1,h2,h3,h4,p,nav{margin:0}\nstrong,b{font-weight:700}\nh2,h3{font-weight:bold}\nh2{font-size:23px;letter-spacing:1px}\nh3{font-size:18px}\nh4{font-size:14px;font-weight:500;color:#d1dced}\nbutton,input{font:inherit;color:inherit}\nbutton{background:none;border:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0;transition:color .15s,background-color .15s,box-shadow .15s,transform .15s,border-color .15s;line-height:1.35;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none}\nbutton:focus-visible,input:focus-visible{outline:3px solid #ffe797;outline-offset:3px}\nbutton:hover:enabled{color:#fff5c9}\nbutton:active:enabled{transform:translateY(2px)}\nbutton:disabled{opacity:.48;cursor:default}\n.ico{flex-shrink:0;align-self:center;vertical-align:middle}\nbutton small{display:block}\nsmall{font-size:12px;color:var(--muted)}\n*{scrollbar-width:thin;scrollbar-color:#5f728a transparent}\n#app{isolation:isolate}\n.screen,.loading{width:100%;height:100vh;height:100dvh;position:relative;overflow:auto}\n.loading{display:grid;place-items:center;color:var(--gold)}\n.screen>header,.tools,.tool,.profile,.subnav,.home footer,.topline>div,.hud>div,.live-stats,.live-stats b,.section-title,.seat-strip,.lineup,.dialog>header,.option,.seat-head,.invitation,.share>div,.seat-action,.bio,.result-actions,.result-links{display:flex;align-items:center}\n.screen>header,.home footer,.section-title,.lineup,.dialog>header,.option,.seat-head,.invitation{justify-content:space-between}\n.pawn,.art{display:inline-block;flex-shrink:0;aspect-ratio:1;background-image:url(\"./art/pawns.webp?v=38cdf0dea2cf0b49\");background-position:var(--x) var(--y);background-size:300% 200%;background-repeat:no-repeat;vertical-align:middle;pointer-events:none}\n.pawn.hero-piece{background-image:url(\"./art/heroes.webp?v=80dad7470dd297eb\")}\n.art{background-image:url(\"./art/ink.webp?v=a2a34fa06218b8ba\");background-size:600% 600%}\n.unknown{background:none;display:grid;place-items:center}\n.tools{gap:10px}\n.tool{width:40px;height:40px;border:1px solid var(--edge);background:#132037b0;color:#fcebcf;border-radius:10px;flex-shrink:0}\n.tool:hover:enabled,.secondary:hover:enabled{background-color:#344661;border-color:#d6b474}\n.text-btn{color:#eed19b;font-size:14px;min-height:30px}\n.primary,.secondary{border-radius:8px;min-height:42px;padding:9px 20px;font-size:16px;font-weight:600;letter-spacing:.04em}\n.primary,.menu-btn.gold{background:linear-gradient(175deg,#ffda88,#ffb654 65%,#fa9a46);color:#35211b;text-shadow:0 1px #fff3bf5c;border:1px solid #ffdf9a;box-shadow:inset 0 0 0 2px #db88391c,0 3px #a45431,0 6px 12px #04081966}\n.primary{min-height:49px}\n.primary:hover:enabled,.menu-btn.gold:hover:enabled{color:#24170e;background:linear-gradient(175deg,#ffeab0,#ffc262 70%,#ffaf51);box-shadow:0 3px #ba6537,0 0 24px #ffc46930}\n.secondary{border:1px solid #58667d;background:#263650;color:#f4ead5}\n.wide{width:100%;margin-top:18px}\n.danger-text{color:#ff968b}\n.home{overflow:hidden;display:flex;flex-direction:column;justify-content:center;background:#141d34 url(\"./art/sunset.webp?v=832cd1a33b8842fb\") center center/cover no-repeat}\n.home>header,.home footer{position:absolute;left:3.6%;right:3.6%;z-index:2}\n.home>header{top:max(24px,4%,env(safe-area-inset-top))}\n.home footer{bottom:max(20px,3%,env(safe-area-inset-bottom));color:#bdc6d8;font-size:13px}\n.home footer small{font:12px Georgia;letter-spacing:2px;color:#d7d7d7}\n.home .tool,.home .profile{border-color:#fff0d644;border-radius:50%;background:#10192d9e;box-shadow:0 2px 0 #0d132a55}\n.home .tool{width:43px;height:43px}\n.home .profile{padding:4px 14px 4px 5px;border-radius:24px;gap:12px}\n.home .profile .pawn{width:34px}\n.home .profile .unknown .ico{display:block;width:80%;height:auto}\n.home .profile .ico{color:#f1cc8d}\n.home .profile:hover{border-color:var(--gold)}\n.home .profile span{max-width:32vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.titlemenu{text-align:center;padding:24px 0 0;width:clamp(460px,42vw,730px);margin-left:clamp(0px,5vw,125px);position:relative;z-index:1;align-self:flex-start}\n.titlemenu h1{width:min(94%,79vh);margin:auto;filter:drop-shadow(0 3px #803e28) drop-shadow(0 5px 5px #070d1c)}\n.titlemenu h1 svg{display:block;width:100%;height:auto}\n.latin{display:flex;align-items:center;justify-content:center;gap:15px;color:#ffc36b;margin:clamp(8px,1.8vh,24px) auto 0}\n.latin .ico{fill:#ff9b44;filter:drop-shadow(0 0 8px #f5944e80)}\n.latin i,.round-title i{position:relative;background:linear-gradient(90deg,transparent,#ffcf83);width:12%;height:1px}\n.latin i:last-child,.round-title i:last-of-type{transform:scaleX(-1)}\n.latin i:after,.round-title i:after{content:\"\";background:currentColor;position:absolute;right:0;top:0;width:6px;height:6px;transform:translateY(-50%) rotate(45deg)}\n.mainnav{width:clamp(274px,22vw,350px);margin:auto;display:flex;flex-direction:column;gap:clamp(12px,2vh,22px)}\n.saved-match{display:grid;grid-template-columns:1fr auto;gap:10px}\n.saved-match .menu-btn{letter-spacing:.06em}\n.saved-match .menu-btn .ico:last-child{display:none}\n.saved-match .menu-btn .ico:first-child{position:static;width:20px}\n.saved-match .menu-btn:hover:enabled{transform:none}\n.abandon{padding:0 12px;font-size:14px;color:#ffd1bd;border:1px solid #c68a74aa;background:#241c2be6;border-radius:9px}\n.abandon:hover:enabled{background:#572d32;border-color:#ffad8a}\n.menu-btn{height:clamp(52px,7.2vh,74px);font-weight:700;font-size:clamp(18px,1.5vw,24px);letter-spacing:.17em;position:relative;border:1px solid #8290a9;background:linear-gradient(115deg,#32425f,#263552 55%,#212d47);border-radius:9px;box-shadow:0 4px 0 #0b1325,0 6px 15px #070e2238,inset 0 0 0 3px #172239;transition:transform .2s ease,border-color .2s}\n.menu-btn:before{content:\"\";position:absolute;inset:4px;border:1px solid #f0e1bf21;border-radius:5px;pointer-events:none}\n.menu-btn.gold:before{border-color:#914b2b63}\n.menu-btn .ico{position:absolute;left:9%;color:#efc489}\n.menu-btn .ico:last-child{right:9%;left:auto;transition:transform .15s;opacity:.62}\n.menu-btn.gold .ico{color:#533224}\n.menu-btn:hover:enabled{transform:translateX(5px);border-color:#ffc974}\n.menu-btn:hover .ico:last-child{transform:translateX(4px);opacity:1}\n.subnav{justify-content:center;gap:clamp(16px,1.6vw,26px);margin-top:clamp(25px,4.5vh,64px);font-size:clamp(14px,1.1vw,17px);color:#f0dfc3}\n.subnav i{height:15px;width:1px;background:#a8a3a85c}\n.subnav button:hover,.home footer button:hover{color:var(--gold)}\n.subnav .ico{color:#dda869}\n.motes{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.motes i{position:absolute;bottom:-6vh;width:4px;height:5px;border-radius:0 80%;background:#ffba50;opacity:0;animation:drift 14s linear infinite}\n@keyframes drift{0%{opacity:0;transform:rotate(0)}20%{opacity:.65}75%{opacity:0}100%{transform:translate(-19vw,-82vh) rotate(350deg)}}\n.interior{background:linear-gradient(115deg,#0d1528f5,#152037bc 64%,#152137d9),url(\"./art/sunset.webp?v=832cd1a33b8842fb\") center/cover fixed;isolation:isolate;padding-bottom:24px}\n.topline{width:min(1190px,94%);margin:auto;height:clamp(68px,10vh,100px)}\n.topline>div,.hud>div{gap:14px}\n.prematch{padding-bottom:0;scroll-padding-bottom:110px}\n.prematch .topline,.workbench{width:min(1110px,94%)}\n.prematch .topline{height:clamp(58px,8dvh,84px)}\n.workbench{margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding-bottom:max(12px,env(safe-area-inset-bottom))}\n.panel,.dialog{border:1px solid #68778a80;box-shadow:0 10px 30px #0309154f,inset 0 1px #f7eedd09;background:linear-gradient(120deg,#1c2b43f7,#172438f7);border-radius:16px}\n.setup{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(18px,2.6vw,32px);padding:clamp(14px,2.2vh,26px) clamp(18px,2.2vw,32px);align-items:start}\n.picker{min-width:0;container:picker / inline-size}\n.setup .rule-form{grid-area:1/2/3/3;border-left:1px solid var(--edge);padding-left:clamp(18px,2.6vw,32px);min-width:0;align-self:stretch}\n.setup .lineup-rules{grid-column:1;min-width:0}\n.setup .rule-form:has(.keep-options)>h4,.setup .rule-form:has(.keep-options) .pace-picker{margin-top:12px}\n.setup .lineup-rules h4{color:var(--paper);font-weight:700;margin-bottom:7px}\n.setup .lineup-rules .formats{margin:0 0 13px}\n.setup .pace-picker{margin-top:clamp(12px,2.4vh,22px)}\n.setup .rule-text{min-height:0;line-height:1.55;margin-top:5px;padding:0}\n.setup .bonus-label{font-size:13px;color:var(--pale);line-height:1.5}\n.setup .rule-form>h4{margin:clamp(12px,2.4vh,22px) 0 7px}\n.setup .pack-access{justify-content:flex-start;gap:22px}\n.setup .pack-access button{font-size:13px;color:#c5d4e7}\n.setup .ability{padding:9px 14px}\n.setup .ability p{margin-top:3px;line-height:1.55}\n.setup .formats{margin:13px 0}\n.setup .formats button,.setup .pills button{border-color:#53658061;background:#293a53;min-height:36px;padding:6px 4px}\n.setup :is(.formats,.pills) button:hover{background:#354860;border-color:#b6c7db99}\n.setup :is(.formats,.pills) button.active{background:#503d30;border-color:#efb967;color:#ffda8e;box-shadow:none}\n.setup .formats .active small{color:var(--pale)}\n.setup .school-grid button{border-width:1px;border-color:#51627a;padding:7px 2px;gap:3px}\n.setup .school-grid button.active,.setup .school-grid button:hover{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}\n.setup .school-grid:not(.only-one) .pawn{height:clamp(54px,calc(16vh - 56px),116px);width:auto}\n.setup .school-grid:not(.only-one) span:not(.pawn){white-space:normal;overflow-wrap:anywhere;line-height:1.3}\n.workbench>.lineup{position:sticky;bottom:0;z-index:2;gap:18px;padding:10px clamp(16px,2.2vw,30px) max(13px,env(safe-area-inset-bottom));\n  background:#15233a;box-shadow:0 -6px 22px #050c184f;border-color:#536884}\n.workbench .seating{display:flex;flex-direction:row-reverse;align-items:center;justify-content:flex-end;gap:14px}\n.workbench .seating h4{margin:0;white-space:nowrap}\n.workbench .seat-strip{flex:1;max-width:720px}\n.workbench .seat-strip button{background:#1b3049;padding:5px 9px}\n.workbench .seat-strip button.rival{background:#292e40}\n.workbench .seat-strip button>span:not(.pawn){min-width:0}\n.workbench .seat-strip button b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.workbench .seat-strip .pawn{width:36px}\n.workbench .seat-strip .pawn svg{width:100%;height:auto}\n.workbench .seat-strip{min-width:0}\n.workbench .seat-strip:has([data-i=\"3\"]) button{padding-inline:6px;gap:4px}\n.workbench .seat-strip:has([data-i=\"3\"]) button b{font-size:13px}\n.workbench .seat-strip:has([data-i=\"3\"]) .pawn{width:30px}\n.workbench .seat-strip button small{margin:1px 0 0}\n.workbench .seat-strip:not(:has([data-i=\"2\"])){max-width:366px}\n.section-title h3,.selection h2{display:flex;gap:10px;align-items:center;letter-spacing:1px}\n.section-title h3:before{content:\"\";width:4px;height:18px;background:var(--gold);border-radius:3px}\n.picker .school-heading{justify-content:flex-start;gap:12px}\n.school-heading .text-btn{margin-left:auto;gap:5px;white-space:nowrap}\n.random-school{gap:5px;border:1px solid #667993;border-radius:8px;background:#293a53;color:#e1e9f7;font-size:14px;font-weight:600;min-height:34px;padding:5px 10px;white-space:nowrap}\n.random-school:hover,.random-school.active{border-color:var(--gold);color:var(--pale)}\n.random-school.active{background:#503d30;box-shadow:inset 0 0 0 1px var(--gold)}\n@container picker (max-width:375px){\n .picker .school-heading{gap:8px}\n .school-heading h3{font-size:16px;letter-spacing:0;gap:6px}\n .school-heading .text-btn,.random-school{font-size:13px;gap:4px}\n .random-school{padding-inline:7px}\n}\n@container picker (max-width:315px){\n .school-heading .text-btn .ico{display:none}\n .school-heading .text-btn{font-size:12px}\n .picker .school-heading{gap:5px}\n .random-school{padding-inline:5px}\n}\n.school-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px auto}\n.school-grid button{position:relative;flex-direction:column;gap:4px;background:radial-gradient(ellipse at center 80%,color-mix(in srgb,var(--accent) 23%,#152132),#101b30);padding:10px 0;border-radius:12px;border:2px solid #4a5a70;font-weight:700}\n.school-grid .pawn{height:clamp(79px,11vh,128px);max-width:98%}\n.school-grid .active,.school-grid button:hover{border-color:var(--accent);color:var(--paper);background:linear-gradient(#162438,color-mix(in srgb,var(--accent) 35%,#17223a))}\n.school-grid button:hover .pawn{transform:translateY(-4px)}\n.school-grid .ico.i-check{position:absolute;right:6px;top:6px;color:var(--accent)}\n.ability{padding:13px 18px;background:#101c2e;border-left:3px solid var(--accent);border-radius:0 8px 8px 0}\n.ability h3{color:var(--accent);display:flex;align-items:center;gap:12px}\n.ability small{font:14px var(--font)}\n.ability p,.desc-text,.rule-text,.seat-form p,.room-seat p,.guide p,.info p,.dialog-scroll>p{font-size:14px;line-height:1.7;color:#c8d2e4;margin-top:5px}\n.formats,.pills{display:flex;align-items:stretch;gap:6px}\n.formats{margin:18px 0}\n.formats button,.pills button{flex:1;min-width:0;border:1px solid #435370;background-color:#25344c;color:#dce4f0;padding:10px 3px;border-radius:7px;font-size:14px;white-space:nowrap}\n.formats button{flex-direction:column;gap:3px}\n.formats button b{font:700 17px var(--mono)}\n.formats small{font-size:11px}\n.formats button:hover,.pills button:hover{border-color:#e4c28e;background-color:#354966}\n.formats .active,.pills .active{color:#ffda8e;background:#483832;border-color:#eaae5f;box-shadow:inset 0 0 0 1px #eaae5f36}\n.active small{color:#efcca0}\n.rule-form h4,.seat-form h4{margin:16px 0 8px;font-weight:bold;color:var(--paper)}\n.rule-text{min-height:42px;font-size:13px;line-height:1.65;color:var(--muted);padding:2px 0}\n.lineup{padding:18px clamp(16px,3vw,38px);gap:24px}\n.seating{flex:1;min-width:0}\n.seating h4{font-size:12px;color:var(--muted);margin-bottom:9px}\n.seat-strip{gap:9px}\n.seat-strip button{flex:1;max-width:168px;min-width:0;gap:7px;justify-content:flex-start;text-align:left;background:#142034;border:1px solid #445670;border-radius:9px;padding:7px}\n.seat-strip button:hover{border-color:var(--gold)}\n.seat-strip .pawn{width:clamp(32px,3vw,42px)}\n.seat-strip button b{font-size:14px}\n.seat-strip button small{font-size:11px;margin-top:3px}\n.seat-strip .i-edit{margin-left:auto;color:#899aaf}\n.seat-strip em,.versus{color:var(--gold);font:bold italic 15px Georgia}\n.lineup>.primary{min-width:190px}\n\n/* Rooms and panels */\n.invitation{padding:20px 30px;gap:20px}\n.invitation h4,.share small{font-size:13px;color:#c1cde0}\n.code{letter-spacing:.15em;color:var(--gold);font:bold 32px monospace}\n.share{width:min(570px,70%)}\n.share>div{gap:10px;margin-top:5px}\n.share input{font:15px monospace;color:var(--paper)}\n.share .secondary{white-space:nowrap;font-size:14px}\n.invitation.share-enabled{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px clamp(24px,5vw,68px);padding:16px clamp(18px,3vw,30px)}\n.share-enabled>div:first-child{grid-row:1/3}\n.room-forward{min-width:0;border-bottom:1px solid var(--edge);padding-bottom:10px}\n.forward-start,.forward-ready,.share-enabled .share{display:flex;align-items:center;gap:9px}\n.forward-start{justify-content:space-between}\n.room-forward h4,.forward-ready label{color:var(--pale);font-size:14px;font-weight:600;white-space:nowrap}\n.room-forward small,.room-forward p{display:block;margin-top:4px;line-height:1.45;font-size:13px;overflow-wrap:anywhere}\n.share-enabled .secondary{min-height:39px;padding:7px 12px;white-space:nowrap;font-size:14px}\n.room-forward .forward-action{border-color:#d8a561;color:var(--pale);background-color:#47382e}\n.room-forward .forward-action:hover:enabled{background-color:#624831}\n.share-enabled .share{width:auto;min-width:0}\n.share-enabled .share>div{flex:1;min-width:0;gap:9px;margin-top:0}\n.share-enabled input{height:39px;padding:5px 10px;font:14px monospace;color:var(--paper)}\n.share-enabled #address{margin:0;max-width:clamp(104px,14vw,165px);min-height:32px}\n@media(max-width:800px){\n  .invitation.share-enabled{display:flex;align-items:stretch;padding:12px 14px;gap:9px}\n  .share-enabled>div:first-child{display:flex;align-items:center;justify-content:space-between}\n  .share-enabled input{font-size:13px}\n}\n@media(max-width:580px){\n  .forward-start,.forward-ready,.share-enabled .share{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px}\n  .forward-ready{grid-template-columns:minmax(0,1fr) auto auto}\n  .forward-ready input,.share-enabled .share>div{grid-area:2/1/3/-1}\n  .forward-start>div{grid-column:1/-1}\n  .forward-start button{grid-column:1/-1}\n  .share-enabled .secondary{font-size:13px;padding-inline:9px;gap:5px}\n  .share-enabled #address{max-width:165px}\n  .room-forward small,.room-forward p{font-size:12px}\n}\n@media(max-height:780px) and (min-width:801px){\n  .invitation.share-enabled{padding-block:10px;row-gap:6px}\n  .room-forward{padding-bottom:6px}\n}\n.room-slots{padding:25px;display:flex;gap:18px;justify-content:center}\n.room-seat{flex:auto;width:25%;min-width:0;text-align:center;border:1px solid #455774;background:radial-gradient(ellipse at center 35%,#354f6a,#15243a 70%);border-radius:12px;overflow:hidden;padding:16px}\n.room-seat.rival{background:radial-gradient(ellipse at center 35%,#704648,#1f2436 70%);border-color:#6d5151}\n.seat-head{font-size:12px;color:#e2d6c4}\n.room-seat>.pawn,.empty-pawn{width:min(100%,160px);aspect-ratio:1;margin:16px auto 8px}\n.room-seat>.pawn.unknown{margin-inline:auto}\n.room-seat>.unknown .ico{width:54%;height:auto;transform:rotate(-12deg);color:var(--pale);filter:drop-shadow(0 4px 5px #09132466)}\n.empty-pawn{display:grid;place-items:center;color:#91a2b7}\n.room-seat h3,.seat-head{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.seat-action{min-height:42px;margin-top:14px;gap:7px;justify-content:center}\n.seat-action .secondary{padding:5px 12px;min-height:37px;font-size:14px}\n.seat-action .tool{width:35px;height:35px}\n.overlay,#toasts,#fx{position:fixed;inset:0;z-index:15}\n.overlay{background:#050a16b5;display:grid;place-items:center;padding:14px}\n.dialog{width:min(430px,100%);max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;background:linear-gradient(140deg,#253550,#111d33 80%);border-color:#7c8293;box-shadow:0 12px 66px #030613bd;animation:fadeup .18s ease-out}\n.dialog>header{padding:16px 23px;border-bottom:1px solid var(--edge)}\n.dialog header h2{font-size:20px}\n.dialog .tool{width:34px;height:34px}\n.dialog.medium{width:min(620px,100%)}\n.dialog.big{width:min(1000px,100%)}\n.dialog-scroll{overscroll-behavior:contain;overflow:auto;padding:22px 24px 25px;min-height:0}\n.dialog.seat-dialog{width:min(500px,100%)}\n.seat-form .school-grid{gap:7px;margin-block:10px}\n.seat-form .school-grid .pawn{height:auto;width:min(80%,84px)}\n.seat-form .school-grid button{font-size:13px}\n.field-label{display:block;color:#d4dcea;font-size:14px;margin-bottom:15px}\ninput{border:1px solid #526581;background:#101b31;border-radius:8px;min-width:0;width:100%;height:45px;padding:5px 14px}\n.field-label input{margin-top:6px;color:var(--paper);font-size:17px}\n#roomcode{text-transform:uppercase;letter-spacing:3px}\n.option,.advanced .rule-row{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:12px 0}\n.option+.option,.advanced .rule-row+.rule-row{border-top:1px solid var(--edge)}\n.option button{border-radius:30px;padding:8px 15px;background:#34445f;color:#ccd3de;font-size:13px}\n.option .on{background:#eec078;color:#162033}\n.option .on:hover:enabled{color:black}\n.rules-dialog .dialog-scroll{padding-block:9px 14px}\n.rules-dialog>footer{display:flex;flex:none;align-items:center;justify-content:flex-end;gap:14px;border-top:1px solid var(--edge);padding:12px 22px}\n.rules-dialog>footer .primary{min-width:142px;min-height:41px;padding:8px 16px;font-size:15px}\n.rules-dialog>footer .text-btn{margin-right:auto}\n.rules-dialog .section-title{margin:8px 0}\n.advanced .rule-row{padding:9px 0}\n.advanced .rule-row>b{flex:0 0 7em}\n.advanced .pills{flex:1;min-width:0}\n.advanced .rule-row b small{display:block;color:var(--muted);font-size:12px;font-weight:400;margin-top:2px}\n.advanced .pills button{padding:7px 4px}\n.rule-help{margin-top:10px}\n.rule-help summary{font-size:14px;color:var(--pale);cursor:pointer;padding:5px 0}\n@media(max-width:540px),(max-height:500px){\n  .rules-dialog>header{padding:8px 14px}\n  .rules-dialog>footer{padding:9px 14px;gap:10px}\n  .rules-dialog>footer .primary{min-width:120px}\n  .advanced .rule-row>b{flex-basis:5em}\n  .advanced .rule-row{padding:7px 0}\n}\n.info p{margin:10px 0;line-height:1.85}\n.guide-dialog{height:min(86dvh,706px)}\n.guide-dialog .dialog-scroll{padding-top:0;scroll-padding-top:72px}\n.guide-find{display:flex;align-items:center;position:sticky;top:0;z-index:1;background:#1c2c46;padding:13px 0}\n.guide-find .ico{position:absolute;left:12px;color:var(--muted);pointer-events:none}\n.guide-find input{min-width:0;width:100%;min-height:40px;padding:6px 8px 6px 37px;border-radius:8px;background:#101c30;border:1px solid #617696;color:var(--paper);font-size:16px}\n.guide-find input::placeholder{font-size:14px}\n.guide-start{padding-bottom:7px}\n.guide p{margin:7px 0 10px;overflow-wrap:anywhere}\n.guide details{border-top:1px solid var(--edge)}\n.guide summary{display:flex;align-items:center;justify-content:space-between;min-height:44px;gap:8px;cursor:pointer;font-size:15px;font-weight:600;color:#e3ebf7}\n.guide summary::-webkit-details-marker{display:none}\n.guide summary:after{content:'';width:7px;height:7px;border:solid #b3ceed;border-width:0 2px 2px 0;margin:0 6px 3px;transform:rotate(45deg)}\n.guide summary:hover,.guide details[open] summary{color:var(--pale)}\n.guide details[open] summary:after{transform:rotate(225deg);margin-block:3px 0}\n.guide summary:focus-visible{outline:2px solid var(--gold)}\n.guide [hidden]{display:none}\n.guide b,.logs b,.info b{color:#ffe0a3}\n.guide p b{margin-right:10px}\n.guide .guide-empty{text-align:center;margin:24px 0;color:var(--muted)}\n.record,.logs p{display:flex;align-items:center;gap:16px;width:100%;padding:13px 0;border-bottom:1px solid var(--edge);font-size:14px}\n.record small{margin-left:auto}\n.record strong{color:var(--gold)}\n.logs p{align-items:baseline}\n.logs p b{white-space:nowrap}\n.recap section{margin-bottom:16px}\n.recap h4{border-bottom:1px solid var(--edge);color:#efbb69;padding:6px 0}\n.recap p{font-size:14px;padding-top:8px}\n.recap small{font-size:13px}\n.live-stats{justify-content:space-evenly;border-block:1px solid var(--edge);margin:15px auto;padding:12px 0}\n.live-stats b{gap:6px}\n.bio{gap:20px}\n.bio .pawn{width:92px;flex-shrink:0}\n.codex-tabs{margin-bottom:16px}\n.gallery{margin:10px auto 0;width:100%;min-width:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));justify-items:center;gap:16px 10px}\n.relic-library{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n.relic{background:#132034;border:1px solid #6c7583;display:flex;gap:20px;align-items:center;border-radius:12px;padding:16px;text-align:left}\n.relic .art{width:64px;border:2px solid #dfbb7b;border-radius:50%}\n.relic h3{color:var(--gold)}\n.relic p{font-size:14px;margin-top:6px;color:#d5ddef;line-height:1.6}\n.empty{color:var(--muted);padding:16px;text-align:center}\n#toasts,#fx{z-index:30;pointer-events:none;display:flex;flex-direction:column;align-items:center;top:12%;gap:6px}\n#fx{display:block;top:0;z-index:13;overflow:hidden}\n#toasts>div,#disconnect{background:#101827ef;color:#ffe9bc;box-shadow:0 6px 18px #0012;border-radius:12px;border:1px solid #c7a872;padding:10px 20px;font-size:14px;animation:fadeup .2s ease-out}\n#disconnect{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:200;white-space:nowrap}\n#address{max-width:180px;background-color:#132137;color:var(--paper);border:1px solid var(--edge);border-radius:5px;margin-left:8px;font-size:13px;padding:2px 4px}\n@media(max-width:530px){#address{max-width:110px;font-size:12px;margin-left:5px}}\n@keyframes fadeup{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}\n@media(max-height:780px) and (min-width:801px){\n  .topline{height:63px}\n  .workbench{gap:10px}\n  .setup{padding:14px 24px}\n  .school-grid .pawn{height:80px}\n  .school-grid{margin:12px 0}\n  .rule-form h4{margin:12px 0 5px}\n  .formats{margin:12px 0}\n  .formats button,.pills button{padding-block:8px}\n  .lineup{padding-block:12px}\n  .rule-text{min-height:36px}\n  .mainnav{gap:12px}\n  .subnav{margin-top:25px}\n}\n@media(max-width:990px){\n  .titlemenu{margin-left:0}\n  .seat-strip .i-edit{display:none}\n  .seat-strip button{justify-content:center}\n  .setup{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);padding:16px;gap:16px}\n  .workbench .seating h4{display:none}\n  .school-grid .pawn{height:auto;width:80%}\n  .room-seat{padding:10px}\n  .room-slots{gap:10px;padding:16px}\n  .lineup>.primary{min-width:150px}\n  .gallery{grid-template-columns:repeat(4,minmax(0,1fr))}\n}\n@media(max-width:800px){\n  .home{background-position:60% center}\n  .titlemenu{width:54%;min-width:330px}\n  .mainnav{width:246px}\n  .topline{height:65px}\n  .topline .tools{gap:5px}\n  .topline .tool,.home .tool{width:36px;height:36px}\n  .topline h2{font-size:20px}\n  .workbench,.prematch .topline{max-width:600px}\n  .workbench{gap:10px}\n  .setup{display:flex;flex-direction:column;gap:14px;padding:14px}\n  .setup>div{width:100%}\n  .setup .rule-form{padding:12px 0 0;border:0;border-top:1px solid var(--edge)}\n  .setup .rule-form>h4{margin:12px 0 6px}\n  .setup .school-grid:not(.only-one) .pawn{height:clamp(39px,11vw,60px)}\n  .school-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}\n  .school-grid button{padding:5px 0;font-size:12px}\n  .school-grid .i-check{width:13px;height:13px;top:0;right:0;background:#192433;border-radius:50%}\n  .ability{padding:8px 12px}\n  .ability h3{font-size:16px}\n  .ability p{font-size:13px}\n  .lineup{flex-direction:column;padding:14px;gap:15px}\n  .seating,.lineup>.primary,.lineup>div{width:100%}\n  .workbench>.lineup{padding:8px 10px max(10px,env(safe-area-inset-bottom));gap:10px;flex-direction:row;border-radius:12px}\n  .workbench .lineup>.primary{width:auto;min-width:116px;min-height:44px;padding:7px 12px;font-size:15px;white-space:nowrap}\n  .workbench .seat-strip{gap:4px}\n  .workbench .seat-strip button{padding:5px 3px;gap:3px;min-height:44px;text-align:center}\n  .workbench .seat-strip button b{font-size:12px}\n  .seat-strip em{font-size:10px}\n  .workbench .seat-strip .pawn{width:28px}\n  .seat-strip small{white-space:nowrap;font-size:10px}\n  .formats{margin:10px 0}\n  .formats button,.pills button{padding:8px 2px;font-size:13px}\n  .formats small{font-size:10px}\n  .rule-form h4{margin:10px 0 6px}\n  .rule-text{min-height:unset}\n  .room-slots{display:grid;grid-template-columns:1fr 1fr;padding:10px}\n  .room-seat{width:auto}\n  .room-seat>.pawn,.empty-pawn{width:86px;margin:8px 0 0}\n  .empty-pawn{margin-left:auto;margin-right:auto}\n  .seat-action{margin-top:5px}\n  .invitation{flex-direction:column;gap:8px;align-items:stretch;padding:16px}\n  .share,.share input{width:100%}\n  .share input{font-size:12px}\n  .code{font-size:26px}\n  .gallery{grid-template-columns:repeat(3,minmax(0,1fr))}\n  .relic-library{grid-template-columns:1fr}\n  .codex-tabs .pills{display:grid;grid-template-columns:repeat(4,1fr)}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .home{--cover-height:51vh;justify-content:flex-end;align-items:center;background-position:91% top;background-size:auto var(--cover-height);background-color:#131d33}\n  .home:has(.saved-match){--cover-height:clamp(57vw,100vh - 475px,51vh)}\n  .home:before{content:\"\";position:absolute;inset:0;background:linear-gradient(transparent calc(var(--cover-height)*.4),#15203622 calc(var(--cover-height)*.58),#141e33 var(--cover-height),#0e172b 99%);pointer-events:none}\n  .titlemenu{margin:auto 0 0;align-self:center;padding-top:0;padding-bottom:max(75px,9vh);width:100%;min-width:0}\n  .titlemenu h1{width:min(89%,420px)}\n  .home>header{top:max(14px,env(safe-area-inset-top))}\n  .home .profile{padding:3px 10px 3px 4px;gap:6px;font-size:13px}\n  .home .profile .pawn{width:27px}\n  .tools{gap:6px}\n  .home .tool,.home .profile{background:#0f1d33d4}\n  .latin{margin-top:9px}\n  .mainnav{gap:14px;width:min(72vw,310px)}\n  .menu-btn{height:clamp(41px,6.5vh,61px);font-size:17px}\n  .subnav{margin-top:26px}\n  .home footer{bottom:20px}\n  .fullscreen{display:none}\n}\n@media(max-width:570px){\n  .gallery{grid-template-columns:1fr 1fr;gap:12px 6px}\n  .dialog-scroll{padding:14px}\n  .dialog>header{padding:11px 15px}\n  .dialog h2{font-size:17px}\n  .overlay{padding:9px}\n  .advanced .rule-row{font-size:13px;gap:10px}\n  .advanced .pills{gap:4px}\n  .advanced .pills button{font-size:12px}\n  .relic{gap:12px;padding:12px}\n  .record{gap:6px;font-size:12px}\n}\n@media(max-height:610px) and (orientation:landscape){\n  .home .titlemenu{width:50%;padding:0 0 0 6vw;min-width:300px}\n  .titlemenu h1{width:min(90%,65vh)}\n  .home>header{top:10px;left:2%;right:2%}\n  .home .profile{max-width:40px;padding:0;gap:0;height:40px}\n  .home .profile .ico,.home .profile span:not(.pawn){display:none}\n  .home footer{bottom:8px;font-size:11px}\n  .latin{margin-top:4px}\n  .latin .ico{height:16px}\n  .mainnav{gap:9px;width:220px}\n  .menu-btn{height:10vh;font-size:15px}\n  .menu-btn .ico{width:20px}\n  .subnav{font-size:12px;margin-top:16px}\n}\n.reduce *, .reduce *:before,.reduce *:after{animation:none!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n/* The active library can change without reloading the page. */\n.titlemenu .latin{margin-bottom:clamp(12px,2.4vh,28px)}\n.pack-toggle{color:#ffe4b5;background:#111a31b5;border:1px solid #eed4a444;border-radius:30px;font-size:13px;padding:7px 15px;margin-bottom:clamp(12px,2.7vh,30px);gap:8px}\n.pack-toggle:hover{border-color:#f3c178}\n.pack-toggle span{max-width:148px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;color:#fff5dc}\n.pack-now,.pack-actions,.file-row,.select-pack,.pack-access{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\n.pack-now{border:1px solid #877454;background:#172335;padding:12px 16px;border-radius:10px;color:var(--gold)}\n.pack-now small{display:block}\n.pack-form p{font-size:14px;color:#ccdaea;line-height:1.7;margin:12px 0}\n.file-row label{display:flex;align-items:center;gap:5px;cursor:pointer}\n.file-row label:hover{border-color:var(--gold)}\n.file-row .secondary,.select-pack .secondary{font-size:14px;padding:8px 13px}\n.pack-form textarea{width:100%;resize:vertical;margin-top:12px;color:var(--paper);font:14px/1.55 var(--font);padding:12px;min-height:115px;border:1px solid #526580;border-radius:8px;background:#0e192d}\n.pack-form textarea:focus{outline:2px solid var(--gold)}\n#check-pack{white-space:pre-line;font-size:13px;max-height:128px;overflow:auto;margin:7px 0 12px}\n#check-pack.bad{color:#ffaaa0}\n#check-pack.good{color:#a6e9ae}\n.pack-actions>*{flex:1;min-height:42px}\n.select-pack{border-top:1px solid var(--edge);margin:22px 0 12px;padding-top:16px;gap:10px}\n.pack-access{justify-content:space-between;margin-top:7px}\n.school-grid.only-one{grid-template-columns:1fr}\n.school-grid.many-roles{max-height:36vh;overflow-y:auto}\n.school-grid button span:not(.pawn){max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.school-grid.only-one button{padding-block:20px}\n.school-grid.only-one button .pawn{height:clamp(120px,19vh,200px)}\n.school-grid.only-one .i-check{display:none}\n.codex-tabs .pills{flex-wrap:wrap}\n.codex-tabs .pills button{min-width:72px}\n.codex-tabs{max-height:27vh;overflow:auto}\n.pawn.custom-image,.pawn.emblem{background:none;position:relative}\n.custom-image img,.card-image{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1}\n.pawn.emblem{container-type:inline-size;color:#ffdfad;display:inline-grid;place-items:center;background:radial-gradient(circle,#33445f 0 38%,#141e31 39% 48%,var(--seal) 49% 51%,#172338 52% 56%,transparent 57%);filter:drop-shadow(0 3px 4px #0a0f2466);font:bold 22px var(--serif)}\n.pawn.emblem .ico{width:44%;height:44%;color:var(--seal);stroke-width:1.55}\n.unit .pawn.emblem{font-size:clamp(26px,4.3vw,76px)}\n.school-grid .pawn.emblem{font-size:34px}\n.seat-strip .pawn.emblem,.tr .emblem,.profile .emblem{font-size:14px}\n.rival .pawn.emblem,.room-seat.rival .pawn.emblem{--seal:#ff9076!important;color:#ffb7a6}\n.friend .pawn.emblem,.room-seat.friend .pawn.emblem{--seal:#8bd7ff!important;color:#caeeff}\n@media(max-width:900px){\n  .school-grid.only-one button{flex-direction:row;gap:12px;padding-block:10px}\n  .school-grid.only-one button .pawn{height:73px}\n  .pack-access{margin-top:2px}\n  .codex-tabs .pills button{min-width:0}\n}\n@media(max-width:520px){\n  .school-grid.many-roles{grid-template-columns:repeat(4,minmax(0,1fr))}\n  .file-row{gap:10px}\n  .file-row .text-btn,.file-row label,.select-pack .secondary{font-size:13px}\n  .pack-toggle{font-size:12px;padding:6px 12px}\n  .pack-actions .primary,.pack-actions .secondary{padding:8px 6px;font-size:14px}\n}\n@media(max-height:620px){\n  .titlemenu .latin{margin-bottom:7px}\n  .pack-toggle{font-size:12px;padding:4px 12px;margin-bottom:10px}\n  .home .subnav{margin-top:14px}\n}\n@media(max-width:370px),(max-height:610px) and (orientation:landscape){\n  .abandon{font-size:13px;padding:0 8px}\n  .saved-match{gap:7px}\n  .saved-match .menu-btn{font-size:15px;gap:4px}\n}\n@media(max-height:355px) and (orientation:landscape){\n  .home footer{left:55%}\n}\n@media(orientation:portrait) and (max-height:710px){\n  .home .titlemenu{padding-bottom:54px}\n  .home .mainnav{gap:10px}\n  .titlemenu .latin{margin-bottom:9px}\n  .home .subnav{margin-top:16px}\n}\n\n.starter-summary{font-size:13px;line-height:1.5;color:var(--muted);margin-top:6px}\n.starter-summary b{color:#d3deeb;font-weight:500}\n.starter-summary strong{font-weight:600;color:var(--gold)}\n.ability .starter-summary{border-top:1px solid #7586a03b;margin-top:6px;padding-top:5px;font-size:13px}\n.keep-options{display:flex;align-items:center;flex-wrap:wrap;gap:0 18px;margin-top:4px}\n.deck-option{min-height:34px;color:#cfdef1;font-size:13px;gap:6px}\n.deck-option i{display:grid;place-items:center;width:17px;height:17px;border:1px solid #7b90aa;border-radius:4px;background:#152238}\n.deck-option[aria-checked=false] .ico{visibility:hidden}\n.deck-option[aria-checked=true]{color:#ffdf9a}\n.deck-option[aria-checked=true] i{background:#ffce7e;color:#413325;border-color:#ffd994}\n.pace-picker{margin-top:14px}\n.pace-picker h4,.rule-form .pace-picker h4{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 7px;font-weight:bold;color:var(--paper)}\n.pace-picker small{font-size:12px;font-weight:500;color:var(--gold)}\n.pace-picker p{color:var(--muted);font-size:13px;line-height:1.5;margin-top:6px;font-variant-numeric:tabular-nums}\n.pace-picker p b{color:var(--gold);font-weight:500}\n.pace-picker .pills button{padding-block:8px}\n@media(max-height:780px),(max-width:470px){\n .pace-picker{margin-top:10px}\n .pace-picker .pills button{font-size:13px;padding-block:7px}\n .pace-picker p{font-size:12px}\n}\n.setup .school-grid{margin:10px auto}\n@media(min-width:801px){\n .workbench .setup{row-gap:14px;grid-template-rows:auto 1fr}\n}\n@media(min-width:801px) and (max-height:800px){\n .setup .school-grid:not(.only-one) .pawn{height:clamp(48px,calc(18vh - 80px),64px)}\n .setup .school-grid:not(.only-one){gap:8px}\n .setup .school-grid button{padding:5px 2px;font-size:14px}\n .setup .ability .starter-summary{padding-top:4px;margin-top:4px}\n .workbench .setup{row-gap:10px}\n}\n@media(max-width:800px){\n .setup .pace-picker{margin-top:12px}\n}\n@media(max-width:1100px){\n .workbench .seating:has([data-i=\"2\"]) h4{display:none}\n .workbench .seat-strip:has([data-i=\"3\"]) .i-edit{display:none}\n .workbench .seat-strip:has([data-i=\"3\"]) .pawn{width:25px}\n}\n@media(max-width:920px){\n .workbench .seat-strip:has([data-i=\"2\"]) .pawn{display:none}\n .workbench .seat-strip:has([data-i=\"3\"]) button{padding-inline:2px}\n .workbench .seat-strip:has([data-i=\"3\"]) button b{font-size:12px}\n}\n@media(max-width:530px){\n .prematch{scroll-padding-bottom:132px}\n .setup .school-grid button{padding:5px 0}\n .setup .ability{padding:8px 10px}\n .workbench>.lineup:has([data-i=\"2\"]){flex-direction:column;gap:7px}\n .workbench>.lineup:has([data-i=\"2\"])>.primary{width:100%}\n .workbench .seat-strip button{position:relative}\n .workbench .seat-strip button>span:not(.pawn){max-width:100%}\n .workbench .seat-strip button b{white-space:normal;overflow-wrap:anywhere}\n .workbench .seat-strip:has([data-i=\"2\"]) button b{font-size:11px}\n .workbench .seat-strip .pawn{width:25px}\n}\n@media(max-width:450px){\n .workbench .seat-strip .pawn{display:none}\n .workbench .seat-strip button b{font-size:11px}\n .workbench .seating{gap:0}\n .workbench .seat-strip{gap:3px}\n .workbench .lineup>.primary{min-width:104px;padding-inline:8px}\n}\n@media(max-width:360px){\n .setup{padding-inline:10px}\n .setup .formats{gap:4px}\n .setup .formats button{padding-inline:0}\n .setup .formats b{font-size:15px}\n .setup .road-switch .text-btn{font-size:12px}\n .workbench .lineup>.primary{min-width:90px;font-size:14px;gap:3px}\n .workbench .lineup>.primary .ico{width:14px}\n .workbench .seat-strip:has([data-i=\"3\"]) button b{font-size:11px}\n}\n@media(min-width:801px) and (max-height:730px){\n .workbench .setup{padding-block:11px;row-gap:8px}\n .setup .rule-form>h4,.setup .pace-picker{margin-top:13px}\n .setup .school-grid:not(.only-one){margin-block:8px}\n .workbench>.lineup{padding-block:8px 11px}\n}\n@media(max-width:980px){\n .setup .rule-form .pills button{font-size:12px}\n .setup .rule-form .pills button[data-field=\"build\"]{white-space:normal}\n .setup .rule-form .pills button[data-value=\"quick\"]{flex:1.27}\n}\n@media(max-width:470px){\n .setup .rule-form .pills:has([data-field=\"build\"]),.dialog .rule-form .pills:has([data-field=\"build\"]){display:grid;grid-template-columns:1fr 1fr}\n .ability .starter-summary{font-size:12px}\n .ability h3{gap:6px;flex-wrap:wrap}\n .ability h3 small{font-size:12px}\n}\n/* Public draft choices and deck inspection */\n.table-decks{gap:0;white-space:nowrap;font-size:14px;min-height:34px;color:#b8e1ff}\n.table-decks .ico{margin-right:5px}\n.table-decks:hover:enabled{color:#fff}\n.info .deck-person{width:100%;padding-block:9px;margin:0 0 10px;font-size:14px}\n.dialog.deck-dialog{width:min(880px,100%)}\n.deck-dialog .dialog-scroll{padding-top:0}\n.deck-seats,.reveal-grid{display:grid;grid-template-columns:repeat(var(--seats),minmax(0,1fr));gap:8px;min-width:0}\n.deck-seats{position:sticky;top:0;padding:16px 0 12px;background:#1b2a41;z-index:2}\n.deck-seat{padding:7px 10px;min-width:0;justify-content:flex-start;text-align:left;background:#111d30;border-radius:10px;border:1px solid #596c875c}\n.deck-seat:hover{border-color:#92cbed}\n.deck-seat[aria-pressed=true]{background:#313d52;border-color:#edba72;color:var(--pale);box-shadow:inset 0 -2px #edba72}\n.deck-seat .pawn{width:40px}\n.deck-seat>span:last-child{display:grid;min-width:0;gap:3px}\n.deck-seat b,.deck-seat small,.reveal-seat small,.reveal-seat b{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.deck-seat small,.deck-caption small{color:var(--muted);font-size:12px}\n.deck-caption{display:flex;align-items:baseline;gap:6px 16px;flex-wrap:wrap;justify-content:space-between;padding:5px 0 16px}\n.deck-caption strong{color:var(--pale);overflow-wrap:anywhere}\n.deck-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr));align-items:start;gap:18px}\n.deck-column{min-width:0;--kind:#b7c4d5}\n.deck-column:has(h3 .i-sword){--kind:#ffad91}\n.deck-column:has(h3 .i-shield){--kind:#84d9ff}\n.deck-column:has(h3 .i-flame){--kind:#e3b5ff}\n.deck-column h3{display:flex;align-items:center;gap:7px;color:var(--kind);font:600 14px var(--font);margin:0 0 8px}\n.deck-column h3 b{font-size:13px;font-variant-numeric:tabular-nums}\n.deck-row{display:flex;align-items:center;justify-content:flex-start;text-align:left;width:100%;padding:6px 9px;gap:7px;border:1px solid #53698742;border-radius:8px;background:#101d31a8;font-size:14px}\n.deck-row+.deck-row{margin-top:5px}\nbutton.deck-row:hover{border-color:var(--kind);background:#2c3d57}\n.deck-row .art{width:32px;border-radius:6px}\n.deck-row i{display:grid;place-items:center;color:#baf4ff;background:#214866;border:1px solid #407da0;border-radius:50%;font:700 13px var(--font);width:22px;height:22px;flex-shrink:0}\n.deck-row b{font-weight:600;overflow-wrap:anywhere}\n.deck-row .deck-up{color:#8eeac2}\n.deck-row small{color:#ffdc86}\n.deck-row strong{margin-left:auto;color:var(--kind);font-size:14px}\ndiv.deck-row{flex-wrap:wrap}\n.deck-row p{width:100%;font-size:12px;color:var(--muted)}\n.choosing .selection:has(.reveal-bar){justify-content:safe center;overflow:auto;gap:clamp(8px,2vh,18px);padding-block:clamp(8px,2vh,24px)}\n.reveal-bar{display:flex;align-items:center;gap:15px;padding:10px 15px;border:1px solid #435e78;background:#0d1b30bb;border-radius:12px;color:#c4d1e5;font-size:13px;flex:none}\n.reveal-bar strong{color:var(--pale);display:flex;align-items:center;gap:6px;white-space:nowrap}\n.reveal-bar.active{border-color:#e9b770;background:#423136b8}\n.reveal-grid{flex:1}\n.reveal-seat{padding:0 7px;border-left:1px solid #51647d;min-width:0;display:flex;flex-wrap:wrap;gap:3px 8px}\n.reveal-seat small{flex:1 0 100%;font-size:12px;color:#becbdf}\n.reveal-seat button,.reveal-seat>span{display:flex;align-items:center;gap:4px;font-size:13px;min-height:24px;max-width:100%;min-width:0}\n.reveal-seat button{color:#91dcff}\n.reveal-seat button:hover b{text-decoration:underline}\n.reveal-seat i{border:1px solid #547290;color:#ddeaff;border-radius:5px;padding:0 4px;font:600 11px/17px var(--font)}\n@media(max-width:1150px){\n .hud .table-decks span{display:none}\n .hud .table-decks{font-size:13px}\n .hud:has(.table-decks)>div:last-child{gap:7px}\n}\n@media(max-width:950px){\n .hud:has(.table-decks) .round-title{position:relative;left:auto;transform:none;min-width:0;flex:1;justify-content:center}\n .hud:has(.table-decks) .round-title i,.hud:has(.table-decks) .mode small{display:none}\n .hud .table-decks .ico{display:none}\n .reveal-bar{gap:8px;padding:7px 9px}\n .reveal-grid{gap:5px}\n}\n@media(max-width:760px){\n .hud:has(.table-decks) .mode,.hud:has(.table-decks) .tool[data-act=\"guide\"]{display:none}\n .hud:has(.table-decks)>div:last-child{gap:4px}\n .hud .table-decks{font-size:12px;min-width:29px}\n .reveal-bar:not(.notice){align-items:stretch;flex-direction:column;gap:4px}\n .reveal-seat{padding-left:6px}\n .deck-seats,.reveal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n .deck-seats{gap:5px;padding:9px 0}\n .deck-seat{padding:5px;gap:5px;font-size:13px}\n .deck-seat .pawn{width:31px}\n .deck-seat small,.deck-caption small{font-size:11px}\n .deck-caption{padding:2px 0 12px}\n .deck-groups{gap:14px}\n}\n@media(max-width:530px){\n .reveal-bar{font-size:11px;gap:4px 10px;flex-wrap:wrap}\n .reveal-seat{gap:1px 6px}\n .reveal-seat button,.reveal-seat>span{justify-content:flex-start;font-size:12px;min-height:21px}\n .reveal-seat small{font-size:11px}\n .choosing .selection:has(.reveal-bar){gap:8px}\n .reveal-seat b{font-weight:500}\n .deck-dialog .dialog-scroll{padding-inline:12px}\n .deck-row{padding:5px 8px}\n .deck-dialog .deck-seat .pawn{width:26px}\n}\n@media(max-height:520px){\n .choosing .selection:has(.reveal-bar){gap:5px;padding-block:4px}\n .reveal-bar{padding:3px 7px;font-size:11px}\n .reveal-seat{gap:3px}\n .reveal-seat button,.reveal-seat small,.reveal-seat>span{font-size:11px;min-height:18px}\n .deck-dialog .deck-seats{position:static}\n}\n@media(max-width:600px) and (orientation:portrait){\n .selection:has(.reveal-bar) .offer:not(.many){--card:min(38vw,max(107px,16.7dvh));padding-block:8px;gap:10px}\n .selection:has(.reveal-bar) .draft-controls{min-height:40px}\n}\n@media(max-height:520px) and (orientation:landscape){\n .choosing .selection:has(.reveal-bar){max-height:calc(100dvh - 51px)}\n .selection .reveal-bar:not(.notice){flex-direction:row;align-items:center;gap:7px}\n .selection .reveal-grid{grid-template-columns:repeat(var(--seats),minmax(0,1fr));gap:2px}\n .selection .reveal-seat{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));padding:0 3px;gap:0 3px}\n .selection .reveal-seat small,.selection .reveal-seat>:nth-child(2):last-child{grid-column:1/-1}\n .selection .reveal-seat button,.selection .reveal-seat>span{justify-content:flex-start;gap:2px}\n .selection .reveal-seat i{font-size:10px;padding-inline:2px}\n .selection:has(.reveal-bar) .draft-title .secondary{padding-block:4px}\n .selection:has(.reveal-bar) .draft-controls{min-height:34px}\n .selection:has(.reveal-bar) .offer:not(.many){padding-block:8px;--card:min(25vh,20vw)}\n}\n/* End public decks */\n\n/* The board sits on a single illustrated stage. No render loop is needed. */\n.board{--head:clamp(54px,8vh,78px);--top:51%;--stage:clamp(135px,min(26vh,18vw),300px);--card:clamp(130px,min(18vh,12vw),192px);overflow:hidden;background:#0e172a;isolation:isolate;display:grid;grid-template-rows:var(--head) calc(var(--top) - var(--head)) 1fr;user-select:none}\n.scenery{position:absolute;z-index:-1;inset:0 0 auto;height:100%;background:linear-gradient(#08122485,#18273912 23%,transparent 46%,#0e172a12 52%,#0e172a 69%),url(\"./art/pass.webp?v=39951c4aef443483\") center top/100% 100% no-repeat}\n.hud{padding:0 2.6%;min-height:56px;background:#121d31ed;color:#fff1cf;border-bottom:1px solid #d4b6825c;position:relative}\n.hud .tool{height:34px;width:34px;background:none;border-color:#8394ae70}\n.mode{font-size:15px;color:var(--light)}\n.mode small{font-size:14px;font-weight:500;color:#c8d4e8}\n.round-title{position:absolute;left:50%;transform:translateX(-50%);font-size:20px;font-weight:bold;color:#ffdc98;white-space:nowrap;justify-content:center}\n.round-title i{width:55px}\n.timer{display:flex;align-items:center;justify-content:center;gap:5px;color:#fdf1c8;position:absolute;left:50%;top:calc(100% + 10px);transform:translateX(-50%);border-radius:0 0 10px 10px;padding:3px 14px 5px;background:#141e31eb;font:14px var(--font);z-index:3}\n.timer.low{color:#ff8a77}\n.field,.side,.unit-top,.unit-foot,.unit .meters,.unit .badges,.unit .statusbar,.prompt,.belt,.playzone,.hand,.resources,.actions,.instruction,.draft-title,.draft-title>div,.draft-controls,.offer,.boons,.results{display:flex;align-items:center;justify-content:center}\n.field{align-items:flex-end;width:min(1500px,93%);margin:0 auto;position:relative;min-height:0;z-index:3}\n.versus{color:#fff3cf;opacity:.78;text-shadow:0 3px #273947;font-size:clamp(22px,2.6vw,42px);letter-spacing:-.1em;position:absolute;left:50%;transform:translate(-50%,-52%) rotate(-9deg);bottom:21%;pointer-events:none}\n.side{height:100%;align-items:flex-end;flex:var(--units);min-width:0;gap:min(2vw,40px)}\n.side.right{flex-direction:row-reverse}\n.side.left,.side.right{justify-content:space-evenly}\n.side.right .pawn{transform:scaleX(-1)}\n.field:has(.side[style*=\"--units:3\"]) .versus,.field:has(.side[style*=\"--units:2\"]):has(.side[style*=\"--units:1\"]) .versus{display:none}\n.unit{width:clamp(176px,21vw,335px);max-width:95%;min-width:0;flex-shrink:1;height:100%;position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;color:var(--paper);outline:none;border-radius:20px;transition:opacity .14s;touch-action:manipulation}\n.unit:active:enabled{transform:none}\n.unit-top,.unit-foot{width:100%;gap:5px;flex-direction:column;white-space:nowrap;pointer-events:none}\n.unit-name{padding:2px 12px;font-size:clamp(13px,1.1vw,17px);letter-spacing:.035em;font-weight:700;color:white;text-shadow:0 2px 3px #0b1224,1px 1px 3px #0c1935;max-width:100%;overflow:hidden;text-overflow:ellipsis}\n.unit-top{gap:4px;min-height:0}\n.unit .meters{gap:5px;min-height:26px;font-size:14px}\n.meters b,.statusbar strong,.badges b{display:inline-flex;align-items:center;gap:3px}\n.meters b{padding:4px 10px;background:#142135de;border:1.5px solid #96adbd;border-radius:8px;box-shadow:0 2px 0 #091623a8;line-height:1.1}\n.meters b.harm{background:#862e31;border-color:#ff9984}\n.meters b.harm em{color:#beff92;font-weight:600;font-size:12px;font-style:normal}\n.meters b.shield{background:#14537a;border-color:#75ccff;color:#cbecff}\n.meters b.quiet{font-size:12px;font-weight:500;color:#edf5ff}\n.unit .model{position:relative;height:min(var(--stage),calc(100% - 68px));max-width:100%;display:flex;align-items:flex-end;justify-content:center;margin-bottom:-3px;pointer-events:none}\n.unit .model .pawn{height:100%;max-width:100%;width:auto;align-self:flex-end;position:relative;z-index:1;transition:filter .2s;filter:drop-shadow(2px 5px 1px #11192d59)}\n.model i{position:absolute;width:94%;height:11%;bottom:0;background:#060e2080;border-radius:50%;filter:blur(1px)}\n.unit:hover .pawn,.unit.eligible .pawn{filter:drop-shadow(0 0 6px #ffe3a4)}\n.unit-foot{position:absolute;top:calc(100% + 5px);z-index:1;width:min(94%,252px)}\n.hp{border:2px solid #0a1220;background:#141823;border-radius:6px;height:22px;width:100%;position:relative;overflow:hidden;box-shadow:0 1px #fff3}\n.hp span{display:block;height:100%;background:linear-gradient(#ff7469,#bf4245);border-top:2px solid #ff9f8b}\n.friend .hp span{background:linear-gradient(#60c4c4,#277e98);border-top-color:#a5ebdb}\n.hp b{position:absolute;inset:0;text-shadow:0 1px 2px black;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-variant-numeric:tabular-nums}\n.statusbar{width:100%;gap:11px;line-height:17px;color:#ffdda0;font-size:12px}\n.statusbar i{font-style:normal;color:#e7e9f5}\n.statusbar strong{font-weight:500}\n.badges{gap:3px;min-height:17px}\n.badges b{color:#f4ead8;border-radius:5px;background:#444d66;font-size:11px;line-height:16px;padding:1px 5px}\n.unit.dead{opacity:.56;filter:grayscale(.94)}\n.unit.dead .model{transform:rotate(-13deg) scale(.77);transform-origin:50% 100%}\n.unit.dim{opacity:.56}\n.unit.eligible .model i,.unit.acting .model i{background:#ffd47740;border:2px solid var(--gold);filter:none}\n.unit.eligible .unit-name,.unit.acting .unit-name{color:#ffe49b}\n.unit.hover-target.eligible .model .pawn,.unit.eligible:hover .model .pawn{filter:drop-shadow(0 0 16px #ffd667) brightness(1.2)}\n.unit:focus-visible{outline:2px dashed #ffdb94}\n.dashboard{min-height:0;display:flex;justify-content:flex-end;flex-direction:column;padding:0 2% 8px;position:relative;z-index:2}\n.prompt{position:relative;min-height:36px;gap:5px;margin-bottom:clamp(6px,1.25vh,14px);font-size:14px;color:var(--light)}\n.instruction{gap:6px;min-height:24px;text-align:center}\n.instruction b{color:var(--gold)}\n.instruction .tired{color:#ff947c}\n.forecast .i-sword{color:#ff8d7b}\n.forecast .i-shield{color:#91cffe}\n.previous,.owned{position:absolute;color:var(--muted);font-size:12px}\n.previous{right:0}\n.attack-receipt{flex-direction:column;align-items:flex-end;gap:1px;max-width:18%;text-align:right;font-size:13px;line-height:1.2}\n.attack-receipt span,.attack-receipt b{display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.attack-receipt b{color:#ffca89}\n.attack-receipt:hover{text-decoration:underline}\n.resources .attack-receipt{display:none}\n.owned{left:0;display:flex;gap:6px}\n.tiny-relic .art{border-radius:50%;border:2px solid #bb935e;width:30px}\n.playzone{flex:0 0 auto;gap:10px;min-height:0;position:relative}\n.hand{gap:clamp(6px,1vw,20px);flex:1;height:calc(var(--card)*1.46);min-width:0;align-items:center}\n.card{--accent:#eec379;position:relative;display:block;width:min(100%,var(--card,170px));aspect-ratio:1 / 1.46;min-width:0;flex-shrink:0;container-type:inline-size;padding:0;border:2px solid #0e0f1d;border-radius:10px 10px 13px 13px;box-shadow:0 3px 0 #090d17,0 7px 10px #060c1c64;background:var(--accent);font-weight:400;color:#271d1e;isolation:isolate;transition:transform .14s ease,filter .16s ease,box-shadow .16s ease;outline-offset:3px}\n.card-ink{position:absolute;inset:2.6%;border-radius:6px 6px 10px 10px;border:1.5px solid #372d31cd;background:linear-gradient(150deg,#fff2ce,#ebd1a6);padding:0 3%;display:flex;flex-direction:column;align-items:center;pointer-events:none;text-align:center}\n.card-ink>strong{width:100%;display:flex;align-items:center;justify-content:center;height:18%;padding-left:6%;font-size:11.2cqw;line-height:1.05;font-weight:900;color:#292332;white-space:nowrap;letter-spacing:.01em}\n.card-ink .cost{font-family:Georgia,serif;display:grid;place-items:center;position:absolute;left:-8.5%;top:-5%;border-radius:50%;width:26%;aspect-ratio:1;background:radial-gradient(circle at 50% 25%,#70d9e7,#236786 74%);color:#fff9d8;border:1.6cqw solid #222032;box-shadow:inset 0 0 0 1.3cqw #bcf3f3,0 2px #17163345;font-size:16cqw;line-height:1;text-shadow:0 1px 2px #1c3348;z-index:1}\n.illustration{width:100%;height:43%;overflow:hidden;background:#21212a;border:1.5cqw solid #332833;border-radius:4px;position:relative;display:flex;align-items:center;justify-content:center}\n.illustration .art{height:105%;width:auto;aspect-ratio:1;position:relative;z-index:1;box-shadow:0 0 17px 12px #0002}\n.illustration:before{content:\"\";position:absolute;inset:0;background:color-mix(in srgb,var(--accent),#191225 35%)}\n.illustration .gem-replay{position:absolute;z-index:2;top:5%;right:3%;padding:1.6cqw 3cqw;border-radius:2.7cqw;border:1px solid #ffe4a0;background:linear-gradient(#ffea9c,#ecad47);color:#3a2011;font-size:clamp(10px,8.4cqw,16px);line-height:1.1;font-weight:900;white-space:nowrap;box-shadow:0 1px 4px #210e0bcc}\n.card-type{font-size:7.2cqw;letter-spacing:.16em;color:#fff1cf;background:#392e35;padding:.4cqw 8cqw;border-radius:2cqw;line-height:1.3;transform:translateY(-45%);margin-bottom:-4%;z-index:2}\n.card .desc{font-size:clamp(11px,8.4cqw,15px);line-height:1.38;white-space:normal;display:flex;flex:1;flex-direction:column;justify-content:center;color:#251c20;font-weight:500;padding:0 1.5% 2%;text-wrap:pretty}\n.card .desc b{font-weight:900;color:#7e301c;display:contents}\n.card .desc{display:block;align-content:center}\n.card-label{color:#b2bfce;font-size:11px;position:absolute;top:calc(100% + 11px);font-family:var(--mono)}\n.hand .card{touch-action:pan-x;cursor:grab;transform-origin:50% bottom}\n.hand .card.unavailable{filter:saturate(.5) brightness(.68);cursor:default}\n@media(hover:hover){.hand .card:hover{z-index:8;transform:translateY(-3px) scale(1.05);box-shadow:0 0 0 2px #ffe0a2,0 14px 24px #0a112986}}\n.hand .card.chosen{z-index:9;transform:translateY(-7px) scale(1.03);box-shadow:0 0 0 3px #ffce69,0 8px 35px #fcbd4070}\n.hand .card.dragging{opacity:.23}\n.ghost{width:140px;position:absolute;left:0;top:0;transition:none;opacity:.96;pointer-events:none;z-index:200;box-shadow:0 8px 25px #0019}\n.ghost .card-label{display:none}\n.ghost[data-aim] .card-ink .card-type{max-width:97%;font-size:9cqw}\n.ghost .aim-values{display:flex;align-content:center;justify-content:center;flex-wrap:wrap;gap:2px 7px;font-size:9cqw;line-height:1.15;flex:1;width:100%;min-height:0;padding-bottom:6px}\n.ghost .aim-values span{white-space:nowrap}\n.ghost .aim-values span:only-child{font-size:11cqw}\n.ghost .aim-values b{font-size:1.14em;color:#732d16}\n.ghost .aim-values b.up{color:#116737}\n.ghost .aim-values b.down{color:#b12223}\n.ghost[data-aim=\"many\"] .illustration{display:none}\n.ghost[data-aim=\"many\"] .card-type{transform:none;margin:3px 0}\n.ghost[data-aim=\"many\"] .aim-values{font-size:8.3cqw}\n.unit .hp .aim-loss{background:#f5af45;border:0}\n.unit .hp .aim-loss.restored{background:#57ddb4}\n.unit .hp:has(.aim-loss){border-color:#ffcf78}\n.resources,.actions{flex-direction:column;align-self:center;gap:12px;width:clamp(112px,12vw,200px);flex-shrink:0}\n.energy-btn{flex-direction:column;gap:6px}\n.energy-btn small{font-size:13px;color:#d7e6f2;letter-spacing:.16em}\n.energy{width:clamp(67px,9vh,98px);aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:50%;background:radial-gradient(ellipse at 40% 3%,#4db5cc,#245775 62%,#172f54);border:3px solid #efc777;color:#fff4c6;box-shadow:0 4px #5f4135,inset 0 0 0 4px #132649,inset 0 0 0 5px #7abed1;font:bold clamp(28px,4.5vh,46px) Georgia;text-shadow:0 2px 3px #152e49}\n.energy .ico{fill:#ffdb80;width:31%;height:auto}\n.pile-btn,.undo{color:#cfdbf0;font-size:13px;min-height:27px;white-space:nowrap}\n.reserve-btn{color:#8ce9df;border:1px solid #5eadae88;border-radius:9px;background:#143344;min-height:30px;padding:3px 13px;font-size:13px;white-space:nowrap}\n.reserve-btn.active,.reserve-btn:hover{background:#1a665f;color:#fff5ce;border-color:#8ce9df}\n.actions.reservable{gap:7px}\n.hand .card.hold-option{box-shadow:0 0 0 2px #81e1da,0 0 16px #61e8da44;cursor:pointer}\n.hand .card.held{box-shadow:0 0 0 3px #79f7da}\n.hand .card.held:after{content:\"留\";position:absolute;z-index:4;top:17%;right:6%;background:#0e615c;color:#eaffef;border:1px solid #8ee8d3;border-radius:5px;font-size:clamp(11px,9cqw,16px);padding:1% 4%;font-weight:800}\n@media(max-width:800px){\n  .actions.reservable .reserve-btn{padding:3px 7px;font-size:12px}\n  .actions.reservable .end{width:87px;flex:0 1 32%}\n  .actions.reservable .undo,.actions.reservable .pile-btn{width:auto}\n}\n@media(max-height:590px) and (orientation:landscape){\n  .actions.reservable{gap:3px}\n  .actions.reservable .reserve-btn{min-height:22px;font-size:11px;padding:1px 6px}\n  .actions.reservable .end{flex:none}\n}\n.end{width:100%;max-width:168px;padding:10px 6px;white-space:nowrap}\n.belt{justify-content:space-between;gap:20px;font-size:12px;color:#98abc4;padding:18px 0 0}\n.belt>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.belt .text-btn{font-size:12px;color:#c7d4ed;white-space:nowrap}\n.float{font:900 36px Georgia;position:absolute;color:#ff8c7d;text-shadow:0 2px 3px #230c0c,0 0 6px #230c0c;animation:lost 1.1s ease-out both}\n.float.heal{color:#98e896}\n.float.guard{color:#a2deff}\n@keyframes lost{0%{opacity:0;transform:translateY(15px) scale(.5)}15%{opacity:1;transform:scale(1.2)}65%{opacity:1}100%{opacity:0;transform:translateY(-65px)}}\n\n@media(min-width:801px){\n  .hand{gap:0}\n  .hand .card+.card{margin-left:min(1vw,(100% - var(--n) * var(--card)) / max(1,var(--n) - 1))}\n}\n/* Selection and debrief */\n.choosing{display:flex;flex-direction:column;padding:0}\n.choosing .hud{padding-top:10px;padding-bottom:10px}\n.selection{width:min(1100px,93%);margin:auto;display:flex;flex-direction:column;justify-content:center;gap:24px;max-height:calc(100dvh - 58px);padding:26px 0}\n.draft-title{justify-content:space-between;gap:10px}\n.draft-title>div{gap:16px}\n.draft-title .pawn{width:74px}\n.draft-title p,.blessings>p{color:var(--muted);font-size:14px;margin-top:4px}\n.draft-title button{white-space:nowrap}\n.draft-controls{gap:16px;min-height:50px}\n.draft-controls .primary{min-width:176px}\n.offer{--card:clamp(160px,19vw,222px);gap:clamp(15px,3vw,45px);padding:12px 10px 18px}\n.offer.many{--card:163px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:18px 14px;justify-items:center;align-items:start;overflow:auto}\n.offer .card:hover:enabled{transform:translateY(-5px);box-shadow:0 0 0 2px var(--gold),0 10px 10px #060c1c64}\n.card.picked{box-shadow:0 0 0 3px #ffe696}\n.card.picked:after{content:\"✓\";position:absolute;right:-4%;top:-3%;width:22%;aspect-ratio:1;background:var(--gold);color:#141f32;font-size:14cqw;border-radius:50%;font-weight:900;line-height:1.5}\n.blessings{text-align:center}\n.blessings h2{display:block;color:var(--gold);font-size:28px}\n.boons{gap:22px}\n.boons .relic{width:27%;flex-direction:column;text-align:center;align-self:stretch;padding:36px 22px;background:linear-gradient(#27374c,#142035)}\n.boons .relic:hover{border-color:var(--gold);transform:translateY(-5px)}\n.boons .art{width:min(96px,100%)}\n.results{padding:20px}\n.summary{padding:28px 32px;text-align:center;max-width:700px;width:100%;margin:auto}\n.summary>.ico{color:var(--gold)}\n.summary h1{font:600 50px var(--serif);letter-spacing:.15em;color:var(--gold);margin:8px}\n.summary h1.no-win{color:#d1dbe7}\n.summary p{font-size:14px;color:var(--muted)}\n.table{margin:22px 0;text-align:left;background:#10192bc4;border-radius:12px;padding:10px 18px;font-size:14px}\n.tr{display:grid;grid-template-columns:2.4fr repeat(4,1fr);align-items:center;text-align:center;padding:6px 0;font-variant-numeric:tabular-nums}\n.tr+.tr{border-top:1px solid var(--edge)}\n.tr:first-child{color:#bfcae0;font-size:13px}\n.tr .pawn{width:42px;margin-right:10px}\n.tr span:first-child{display:flex;align-items:center;text-align:left;min-width:0}\n.tr span b{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.tr.won{color:var(--pale)}\n.result-links,.result-actions{gap:16px;justify-content:center;flex-wrap:wrap}\n.result-actions{margin-top:20px}\n@media(min-width:801px) and (max-height:760px){\n  .board{--card:clamp(113px,min(17.9vh,11vw),135px)}\n  .belt{padding-top:14px}\n  .dashboard{padding-bottom:2px}\n  .unit-foot{gap:2px}\n  .prompt{min-height:22px;font-size:13px}\n}\n@media(min-width:801px) and (max-height:620px){\n  .belt{display:none}\n  .dashboard{padding-bottom:20px}\n  .board{--card:105px;--top:48%}\n  .prompt{font-size:12px;min-height:22px;margin-bottom:4px}\n  .unit-foot{gap:2px}\n}\n@media(max-width:970px){\n  .previous{display:none}\n  .board{--card:120px}\n  .resources,.actions{width:98px}\n  .unit .meters{gap:3px}\n  .meters b{padding:4px 6px}\n}\n@media(max-width:800px){\n  .board{--top:48%;--head:55px;--card:clamp(117px,17vh,145px);--stage:min(23vh,28vw)}\n  .board.four{--stage:min(22vh,20vw)}\n  .scenery{background-size:100% 94%,100% 94%;background-repeat:no-repeat}\n  .hud{padding:0 12px;min-height:52px}\n  .hud>div{gap:7px}\n  .hud .tool{width:31px;height:31px}\n  .hud .ico{width:17px}\n  .hud .text-btn span,.mode small,.round-title i{display:none}\n  .round-title{font-size:17px}\n  .timer{top:calc(100% + 13px);padding:3px 9px}\n  .field{width:97%}\n  .unit-name{font-size:12px;padding:1px 2px}\n  .unit{max-width:90%}\n  .multi .unit{max-width:98%}\n  .unit-foot{gap:2px;width:98%}\n  .unit .meters{font-size:13px}\n  .unit .badges b{font-size:10px}\n  .multi .unit .meters{flex-wrap:wrap;gap:3px;min-height:23px}\n  .multi .meters b{padding:3px 4px;font-size:11px}\n  .multi .meters .ico{width:13px;height:13px}\n  .multi .meters b em{font-size:10px}\n  .multi .statusbar{gap:4px;font-size:10px}\n  .multi .badges{flex-wrap:wrap}\n  .multi .unit-name{max-width:95%;font-size:11px}\n  .multi .statusbar .i-sword{display:none}\n  .multi .statusbar strong:nth-child(3){display:none}\n  .multi .versus{display:none}\n  .owned{display:none}\n  .dashboard{padding:0}\n  .playzone{padding:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto;gap:0}\n  .resources,.actions{flex-direction:row;width:auto;justify-content:flex-start;padding:4px 12px;gap:12px}\n  .energy-btn{flex-direction:row}\n  .energy-btn small{display:none}\n  .energy{width:48px;font-size:24px;border-width:2px}\n  .actions{justify-content:flex-end}\n  .actions .end{font-size:14px;min-height:41px;width:100px}\n  .pile-btn,.undo{font-size:12px;gap:4px}\n  .hand{grid-row:2;grid-column:1/3;overflow-x:auto;overflow-y:hidden;justify-content:safe center;gap:10px;padding:12px 16px 14px;box-sizing:content-box;scrollbar-width:thin;overscroll-behavior-x:contain}\n  .hand .card.chosen,.hand .card:hover{transform:translateY(-5px)}\n  .card-label{display:none}\n  .belt{padding:3px 10px;gap:10px}\n  .belt>span,.belt .text-btn{font-size:11px}\n  .prompt{padding:0 10px;font-size:12px;min-height:22px;margin:0 0 4px}\n  .instruction{flex-wrap:wrap}\n  .selection{gap:12px;padding:16px 0 18px}\n  .draft-title .pawn{width:54px}\n  .draft-title h2{font-size:18px}\n  .draft-title p{font-size:12px}\n  .draft-title .secondary{font-size:13px;padding:6px 10px}\n  .offer.many{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 10px}\n  .offer{--card:27vw;gap:11px}\n  .boons{gap:10px}\n  .boons .relic{width:32%;padding:22px 14px}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .board{--top:43%;--head:52px;--stage:min(23vh,40vw);--card:clamp(117px,17.5vh,155px)}\n  .board.multi{--stage:min(22vh,29vw)}\n  .board.four{--stage:21.5vw}\n  .scenery{background-size:100% 84%,auto 84%;background-position:center top}\n  .hud .mode{font-size:12px}\n  .mode>.ico{display:none}\n  .multi .unit .meters{height:44px;align-content:flex-end}\n  .unit-foot{top:calc(100% + 3px)}\n  .unit .badges{gap:2px}\n  .unit .badges b{font-size:9px;padding:0 2px}\n  .hp{height:19px}\n  .hp b{font-size:11px}\n  .resources,.actions{padding:4px 8px;gap:7px}\n  .actions{grid-column:1/3;justify-content:space-between}\n  .resources{grid-column:1/3;grid-row:1;justify-content:space-between;padding-inline:12px}\n  .resources .attack-receipt{display:flex;position:static;align-items:center;min-width:0;max-width:44%;font-size:11px}\n  .actions .end{flex:0 0 43%;max-width:200px}\n  .energy-btn small{display:block}\n  .actions .pile-btn,.actions .undo{width:25%}\n  .hand{padding-bottom:10px}\n  .belt{padding-bottom:env(safe-area-inset-bottom)}\n  .belt>span{font-size:10px}\n  .prompt{position:relative;width:100%;margin-bottom:3px;min-height:20px}\n  .prompt,.forecast{font-size:11px}\n  .selection{max-height:calc(100dvh - 54px);overflow:auto;justify-content:safe center}\n  .offer:not(.many){display:grid;grid-template-columns:1fr 1fr;--card:min(39vw,27vh);justify-items:center;overflow:auto;gap:12px;min-height:0}\n  .offer:not(.many) .card:last-child{grid-column:1/3}\n  .offer.many{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .boons{flex-direction:column}\n  .boons .relic{flex-direction:row;width:100%;padding:14px;text-align:left}\n  .boons .art{width:60px}\n  .draft-title .pawn{display:none}\n  .draft-title h2{font-size:15px}\n  .draft-controls{gap:10px}\n  .draft-controls button{padding:8px 14px;font-size:14px}\n  .results{padding:12px}\n  .summary{padding:22px 12px}\n  .table{padding:8px;font-size:12px}\n  .tr{grid-template-columns:minmax(0,2.8fr) repeat(4,1fr)}\n  .tr .pawn{width:30px;margin-right:5px}\n  .tr>span{min-width:0;font-size:12px}\n  .result-actions{gap:8px}\n  .result-actions button{font-size:13px;padding:7px 10px;min-height:38px}\n}\n@media(max-height:735px) and (max-width:600px) and (orientation:portrait){\n  .board{--top:40%;--card:clamp(106px,17vh,124px)}\n  .scenery{background-size:100% 78%,auto 78%}\n  .belt{display:none}\n  .actions{padding-bottom:8px}\n  .energy{width:38px;font-size:20px}\n  .board.multi .unit-top{gap:1px}\n  .hand{padding-top:8px}\n  .unit .badges{min-height:13px}\n}\n@media(max-height:590px) and (orientation:landscape){\n  .board{--head:40px;--top:45%;--stage:24vh;--card:clamp(90px,24.5vh,112px)}\n  .hud{min-height:38px}\n  .hud>div{gap:9px}\n  .round-title{font-size:15px}\n  .hud .tool{width:28px;height:28px}\n  .timer{position:static;transform:none;padding:0}\n  .scenery{background-size:100% 88%,100% 88%}\n  .unit-top{gap:0}\n  .unit{gap:1px}\n  .unit-name{font-size:11px;line-height:14px}\n  .unit .meters,.multi .unit .meters{min-height:20px;gap:3px}\n  .unit .meters b{padding:2px 4px;font-size:10px}\n  .unit .meters .ico{height:12px;width:12px}\n  .unit .model{height:min(24vh,calc(100% - 36px))}\n  .unit-foot{gap:0;top:100%}\n  .hp{height:16px;max-width:150px}\n  .hp b{font-size:10px}\n  .statusbar{font-size:10px}\n  .unit .badges{position:absolute;top:15px;left:0}\n  .unit .badges b{font-size:9px;line-height:12px}\n  .dashboard{padding:0 4px}\n  .playzone{display:flex}\n  .hand{padding:8px;box-sizing:content-box;justify-content:safe center;gap:6px;overflow-x:auto;overflow-y:hidden}\n  .hand .card+.card{margin:0}\n  .hand .card:hover,.hand .card.chosen{transform:translateY(-3px)}\n  .card-label,.previous,.owned,.belt{display:none}\n  .prompt{font-size:11px;line-height:1.05;min-height:17px;margin-bottom:0}\n  .instruction{min-height:16px}\n  .energy{width:48px;font-size:21px}\n  .energy-btn small{display:none}\n  .resources,.actions{flex-direction:column;width:87px;gap:7px;padding:4px 1px}\n  .actions .end{font-size:13px;width:85px;min-height:35px;padding:5px}\n  .undo,.pile-btn{min-height:19px;font-size:11px}\n  .card .desc{font-size:9.5px}\n  .selection{gap:6px;padding:8px 0}\n  .draft-title .pawn{display:none}\n  .draft-title p{display:none}\n  .offer{--card:min(26vh,20vw)}\n  .draft-controls button{font-size:13px;min-height:34px}\n  .selection .boons{overflow:auto;min-height:0}\n  .boons .relic{padding:8px 10px;gap:3px}\n  .boons .art{width:44px}\n  .boons .relic p{font-size:12px}\n}\n\n/* Keep intrinsic hand/scroll width out of the single-column board layout. */\n.board{grid-template-columns:minmax(0,1fr)}\n.field,.dashboard,.playzone,.prompt,.belt,.hand{min-width:0}\n@media(max-width:800px) and (orientation:portrait){\n  .playzone{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .hand{width:100%;box-sizing:border-box;height:calc(var(--card)*1.46 + 30px)}\n  .unit .model{width:min(100%,var(--stage));height:auto;aspect-ratio:1}\n  .unit .model .pawn{width:100%;height:auto;aspect-ratio:1}\n  .field .side{gap:2px}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .board{--top:clamp(235px,calc(100dvh - 425px),46%);--card:clamp(112px,16.4vh,150px)}\n  .scenery{height:calc(var(--top)*1.97);background-size:100% 100%,auto 100%}\n  .board.four .field{width:99%}\n  .field .side{margin:0 2px}\n  .field .unit-foot{width:95%}\n  .unit .badges{line-height:11px}\n  .unit .badges b{line-height:12px}\n  .multi .unit-name{font-size:10.5px}\n  .instruction{line-height:1.4;min-height:17px}\n  .prompt{min-height:18px}\n  .energy{width:39px}\n  .playzone .energy-btn,.playzone .actions{font-size:12px}\n  .playzone .hand{padding:8px 12px;height:calc(var(--card)*1.46 + 21px)}\n}\n@media(max-width:600px) and (max-height:740px) and (orientation:portrait){\n  .board{--top:40%;--card:clamp(100px,16.4vh,119px)}\n  .energy{width:34px;font-size:19px}\n  .playzone .actions{padding-top:0;padding-bottom:6px}\n  .actions .end{min-height:36px}\n  .hand .card .desc{font-size:10px}\n}\n@media(max-width:600px) and (max-height:610px) and (orientation:portrait){\n  .board{--top:38%;--card:99px;overflow-y:auto;min-height:550px}\n  .board .unit-top .meters{min-height:20px;height:auto}\n  .unit .badges{display:none}\n  .instruction{font-size:10px}\n  .board .unit .model{width:min(100%,98px)}\n  .hud .tool{width:28px}\n  .hud>div{gap:3px}\n}\n\n.card-type.live{background:#155269;color:#f7ffff;font-size:8cqw;font-weight:700;letter-spacing:.02em;line-height:1.2;white-space:nowrap;padding:.6cqw 6cqw}\n.unit .mark,.unit.marked .unit-name{color:#ffe18d}\n.mark .ico{vertical-align:-2px;margin-right:2px}\n.unit.marked .model i{background:#ffb93d40;border:2px dashed #ffc56e}\n.unit .badges b.planned{background:#793f43;color:#fff0ce}\n.card-ink .desc.long{font-size:min(8.1cqw,14.5px);line-height:1.27}\n@media(max-width:600px){.unit .mark .ico{display:none}.unit.marked .unit-name{padding:1px 2px}.multi .unit .badges{max-height:30px;overflow:hidden}}\n\n.hand .card.discarding{box-shadow:0 0 0 2px #ff936f,0 0 18px #ff816566;cursor:pointer}\n.card-ink>strong.small-name{font-size:8cqw;white-space:normal;line-height:1.02;padding-left:18%}\n.paint{position:relative;display:grid;place-items:center;width:100%;height:100%;color:#ffdb9a;background:radial-gradient(ellipse at 52% 60%,#61363a,#291e31)}\n.paint .ico{height:78%;width:70%;stroke-width:1.6;filter:drop-shadow(2px 3px #090e2677)}\n.paint-shield{color:#b0efff;background:radial-gradient(ellipse at 45% 60%,#36789b,#1a2741)}\n.paint-deck,.paint-bolt{color:#afe8c4;background:#26574d}\n.paint-lock{color:#dcc4fb;background:#392e50}\n.paint-heart{color:#ffa393;background:#52253b}\n.paint-swords{color:#ffdb9a;background:#833d38}\n\n.card-index{display:grid;grid-template-columns:minmax(140px,1fr) auto;align-items:center;gap:8px 14px;margin-top:12px;min-height:0;grid-template-rows:auto minmax(0,1fr)}\n.card-index #card-search{padding:7px 12px;border-radius:8px;min-height:35px;font-size:14px;max-width:380px;width:100%}\n#card-results{display:contents}\n.index-nav{display:flex;gap:12px;align-items:center;margin-left:auto}\n.index-nav .text-btn{min-width:24px}\n.index-nav small,.index-nav span{font-size:13px}\n.index-nav button:disabled{opacity:.25}\n.card-index .gallery,.card-index .offer,.index-empty{grid-column:1/-1;justify-self:stretch;min-width:0;width:100%;margin-inline:0}\n.energy-btn .compact-kit{display:none}\n@media(max-width:850px) and (orientation:portrait){\n  .energy-btn .compact-kit{display:inline-block;color:#ffe0a5;white-space:nowrap;font-size:12px;letter-spacing:0}\n  .energy-btn:has(.compact-kit) .energy-name{display:none}\n}\n.deckbuilder{margin:0;min-height:0}\n.deckbuilder .offer{margin:0;min-height:0;align-self:stretch;align-content:start}\n.index-tile{width:100%;max-width:163px;display:flex;flex-direction:column;align-items:center;gap:8px}\n.index-tile>div{display:flex;align-items:center;justify-content:space-between;width:100%;font-size:12px;color:var(--muted);min-height:30px}\n.index-tile .in-deck{box-shadow:0 0 0 3px #ffd888}\n.index-tile .card.in-deck:disabled{opacity:.93}\n.index-tile .remove-card{color:#f7d4b5;border:1px solid #bda08244;background:#303545;border-radius:6px;padding:4px 8px}\n.index-tile .remove-card:hover{background:#58373b;border-color:#efba8e}\n.selection:has(.deckbuilder){gap:12px}\n@media(max-width:560px){\n .card-index{grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr);gap:5px}\n .index-nav{margin:0;justify-content:space-between}\n .index-nav button,.index-nav small{font-size:13px}\n .index-tile>div{gap:4px}\n .index-tile .remove-card{padding:5px 10px}\n .selection:has(.deckbuilder){gap:7px}\n}\n@media(max-height:540px) and (orientation:landscape){\n .selection:has(.deckbuilder){padding-block:3px;gap:3px}\n .selection:has(.deckbuilder) .draft-title h2{font-size:15px}\n .selection:has(.deckbuilder) .draft-controls{min-height:38px}\n .index-tile{max-width:120px}\n}\n\n/* Supplied card collection, inspection sheet and mid-turn decisions. */\n.card-ink .star-price{position:absolute;z-index:2;top:17%;left:-8%;padding:1% 4%;border-radius:6px;background:#593f20;border:1.4cqw solid #ffd974;box-shadow:0 2px #271d1e56;color:#ffec86;line-height:1.1;font-weight:800;font-size:11.5cqw}\n.card-ink .cost.altered{color:#c0ff8c}\n.card-ink.upgraded>strong{color:#386537}\n.card-ink .desc.long{font-size:min(7.5cqw,13.5px);line-height:1.18}\n.card-ink .desc.very-long{font-size:min(7.1cqw,12.5px);line-height:1.15}\n.card-ink:has(.very-long) .illustration{height:37%}\n.card-ink .desc{overflow:hidden}\n.card-ink .card-type{white-space:nowrap;padding-inline:min(4cqw,9px);max-width:105%;overflow:hidden;text-overflow:ellipsis}\n.galleries .card,.gallery button.card,.choices button.card{cursor:pointer}\n.gallery button.card:hover,.choices button.card:hover{box-shadow:0 0 0 2px var(--gold),0 5px 16px #0808148c}\n.source-tabs .pills{display:flex;gap:5px;flex-wrap:wrap;justify-content:start}\n.source-tabs .pills button{flex:0 0 auto;min-width:0;padding:7px 11px}\ndialog.card-detail{border:1px solid #8b8b97;border-radius:17px;color:var(--paper);width:min(650px,96vw);margin:auto;padding:0;max-height:93dvh;position:fixed;inset:0;overflow:hidden}\ndialog.card-detail:not([open]){display:none}\ndialog.card-detail::backdrop{background:#050a16d9}\n.card-detail header{display:flex;align-items:center;justify-content:space-between}\n.card-detail header small{font-size:15px;font-weight:400;color:var(--muted)}\n.card-detail p{font-size:14px;line-height:1.6;margin-bottom:12px}\n.card-detail .dialog-scroll>small{display:block;color:var(--muted);margin-top:10px}\n.card-detail .card-meta{margin-top:0;color:var(--gold)}\n.compare{display:flex;justify-content:space-around;gap:18px}\n.compare:not(:has(p)){margin-bottom:18px}\n.compare>div{flex:1;max-width:270px;display:flex;flex-direction:column;align-items:center;gap:12px}\n.compare .card{width:min(100%,192px);cursor:default}\n.compare h3,.card-detail p b{color:var(--gold)}\n.compare h3{text-align:center}\n.compare h3 small{display:block;margin-top:4px;color:#9fdcfc;font-size:13px;font-weight:500}\n.compare p{margin:0 0 13px;text-align:center;color:var(--paper)}\n.card-detail .change-note{padding:10px 14px;background:#473b3b;border-radius:8px}\n.relations{display:flex;align-items:center;gap:7px;flex-wrap:wrap}\n.relations button{padding:5px 11px;min-height:36px}\n.card-detail .variants p{margin:0 0 6px}\n.kit-panel{border-block:1px solid var(--edge)}\n.role-meter,.badges b.resource-badge{color:#ffe1a9;background:#2f2938;border:1px solid #bf9a5b77;border-radius:6px}\n.role-meter{font-size:12px;padding:4px 9px;max-width:18vw;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.unit .badges{flex-wrap:wrap;align-content:flex-start}\n.model .pet{position:absolute;font-style:normal;bottom:4%;right:0;z-index:3;border:2px solid #30284f;background:#ab90d6;color:#200e34;padding:3px 8px 4px;border-radius:16px;font-size:12px;white-space:nowrap;font-weight:bold}\n.choice-stage{position:absolute;inset:56px 0 0;z-index:10;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;background:#090e1ead;padding:12px;min-height:0}\n.choice-stage .panel{display:flex;flex-direction:column;padding:18px;width:min(1080px,100%);max-height:100%;overflow:hidden;min-height:0;align-self:center}\n.choice-stage header,.choice-stage header>div:last-child{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.choice-stage header{margin-bottom:12px}\n.choice-stage h2{font-size:20px;line-height:1.2}\n.choice-stage small{color:var(--muted)}\n.choice-stage .primary,.choice-stage .secondary{min-height:38px;font-size:14px;padding:7px 14px;white-space:nowrap}\n.choices{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:24px 14px;overflow:auto;min-height:0;padding:10px 8px 28px;--card:clamp(135px,21vh,175px)}\n@media(max-width:850px){\n .source-tabs .pills button{font-size:12px;padding:6px 9px}\n .card-detail .compare{gap:9px}\n .card-detail .compare h3,.card-detail header h2{font-size:16px}\n .card-detail header small,.card-detail p{font-size:13px}\n .choice-stage{inset:46px 0 0;padding:6px}\n .choice-stage .panel{padding:10px}\n .choice-stage h2{font-size:16px}\n .choice-stage header{margin-bottom:6px}\n .choice-stage .secondary,.choice-stage .primary{min-height:32px;font-size:12px;padding:6px 10px}\n .choices{--card:min(39vw,150px);gap:14px 12px;padding:9px}\n .choices .card-label{display:none}\n .model .pet{font-size:10px;padding:1px 4px}\n .role-meter{font-size:10px;padding:3px 4px}\n}\n@media(max-width:680px),(max-height:520px){\n .owned .role-meter{display:none}\n .unit .badges b.resource-badge{font-size:9px;line-height:1.05;padding:1px 2px}\n .card-detail .dialog-scroll{padding:12px}\n}\n\n.deck-library h3{font-size:16px;color:var(--gold);margin:16px 0 5px}\n.deck-library h3:first-child{margin-top:0}\n.deck-library p,.deck-library small{font-size:14px;color:#c9d6e5;line-height:1.6;overflow-wrap:anywhere}\n.deck-library small{font-size:13px;display:block;color:var(--muted)}\n.deck-line,.deck-entry>div,.deck-entry span{display:flex;gap:10px;align-items:center}\n.deck-line{margin:12px 0}\n.deck-line input{flex:1}\n.deck-library .primary,.deck-library .secondary{font-size:14px;min-height:40px;min-width:64px;padding:7px 14px}\n.deck-entry{border-top:1px solid var(--edge);padding-top:12px;margin-top:12px}\n.deck-entry>div{justify-content:space-between;margin-bottom:5px;flex-wrap:wrap}\n.deck-entry span{margin-left:auto}\n.deck-entry b{overflow-wrap:anywhere}\n.deck-entry .text-btn{font-size:13px;min-height:36px}\n@media(max-width:600px){\n .selection:has(.deckbuilder) .draft-controls{gap:6px}\n .selection:has(.deckbuilder) .draft-controls button{min-width:0;padding-inline:10px;white-space:nowrap;font-size:13px}\n .selection:has(.deckbuilder) .draft-controls .ico{display:none}\n .deck-line{gap:6px}\n .deck-line input{font-size:14px;padding:5px 7px}\n .deck-line button.secondary,.deck-line button.primary{padding:7px}\n}\n\n/* Committed intentions and the result of ending the turn now. */\n.exchange{\n  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;\n  width:clamp(236px,23vw,324px);max-height:98%;z-index:1;padding:8px 14px 12px;\n  color:#fff4db;background:linear-gradient(145deg,#17243be8,#101a2edd);\n  border:1px solid #c8d7ef70;border-radius:12px;box-shadow:0 5px 18px #0d1b2c24;\n  text-align:center;font-variant-numeric:tabular-nums\n}\n.exchange-grid{display:grid;grid-template-columns:1fr repeat(3,1.1fr);align-items:center;gap:7px 3px}\n.exchange-grid small{font-size:clamp(12px,.95vw,15px);color:#bccde4;padding-bottom:5px;border-bottom:1px solid #8c9cb650}\n.exchange-grid>span{font-size:clamp(12px,1.02vw,16px);color:#ffdc9b;font-weight:bold}\n.exchange-grid b{font-size:clamp(16px,1.27vw,22px);line-height:1.1}\n.exchange-grid .received{color:#ffdec0}\n.exchange-grid .guarded,.forecast b.blue{color:#90dcff}\n.exchange-grid .lost,.forecast .red,.forecast .loss,.statusbar .net-loss{color:#ff9b88;font-weight:800}\n.exchange-grid .saved,.forecast .safe{color:#94e8c8}\n.exchange-grid .pending{font-size:13px;color:#c3d0e2}\n.unit .meters{font-variant-numeric:tabular-nums;max-width:100%}\n.meters b{white-space:nowrap}\n.statusbar .echo-now{display:none}\n.hp .hp-loss{position:absolute;inset-block:0;display:block;background:repeating-linear-gradient(-55deg,#9a3135 0 4px,#e8755b 4px 7px);border-left:1px solid #ffe19b}\n.hp b{font-weight:800;text-shadow:0 1px 2px #020710,0 0 4px #000b}\n.badges .toxin{color:#d9ffb3;background:#344d38}\n.forecast{display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:5px clamp(9px,1.5vw,22px);color:#dde7f8;font-variant-numeric:tabular-nums}\n.forecast>span,.forecast>strong{white-space:nowrap}\n.forecast>b,.forecast>span>b{font-size:1.18em;margin-left:2px}\n.forecast strong{font-size:1.08em}\n.forecast .after{font-weight:700;color:#fff1ce}\n.prompt .after.unchanged,.board:has(.prompt .forecast) .mine .net-loss{display:none}\n/* On smaller screens the prompt is the only complete forecast. */\n@media(min-width:741px) and (min-height:421px){\n  .field:has(.exchange)+.dashboard .forecast-base{display:none}\n}\n.info .forecast{display:flex;justify-content:flex-start;gap:6px 14px}\n.info .intent-note{font-weight:700;color:#ffe3ac}\n@media(min-width:981px){\n  .prompt>.instruction{max-width:62%;font-size:clamp(14px,1.08vw,18px)}\n  .previous{max-width:18%;text-align:right;line-height:1.2}\n}\n@media(max-height:640px){\n  .exchange{padding:8px 10px}\n  .exchange-grid{gap:5px}\n}\n@media(max-width:980px){\n  .board .meters b{font-size:12px;padding:3px 6px}\n  .board.multi .meters b{font-size:11px;padding:3px 4px}\n  .board.multi .meters .ico{display:none}\n  .exchange{width:min(24vw,202px);padding:10px}\n  .exchange-grid{gap:6px 2px}\n  .exchange-grid small,.exchange-grid span{font-size:11px}\n  .exchange-grid b{font-size:15px}\n}\n@media(max-width:740px),(max-height:420px){\n  .exchange{display:none}\n  .statusbar .echo-now{display:inline-flex;color:#ffdc9b;font-weight:700}\n  .statusbar:has(.echo-now) i{min-width:0;overflow:hidden;text-overflow:ellipsis}\n  .board .meters b,.board.multi .meters b{font-size:11px;padding:3px 4px}\n  .board .meters .ico{display:none}\n  .forecast{gap:3px 10px}\n  .board .unit-top{gap:3px}\n  .board .unit .meters{gap:3px;min-height:21px}\n  .board .hp b{font-size:10px}\n  .board.multi .meters{flex-direction:column;flex-wrap:nowrap;height:43px;justify-content:flex-end}\n  .board.multi .meters b{font-size:10px;line-height:1;padding:3px 4px}\n  .board.multi .unit .model{height:min(var(--stage),calc(100% - 73px))}\n}\n@media(max-width:440px){\n  .board .meters b{font-size:10px}\n  .board.four .unit-foot{width:99%}\n  .board.four .hp b{font-size:9px}\n  .board .forecast{font-size:11px;gap:3px 8px}\n  .board .forecast .after{display:none}\n  .board .statusbar{gap:5px;font-size:11px}\n}\n@media(max-height:440px) and (orientation:landscape){\n  .board.multi .meters{height:20px;flex-direction:row;justify-content:center}\n  .board.multi .unit .model{height:min(22vh,calc(100% - 45px))}\n  .board .meters b{font-size:10px}\n  .board .unit-top{gap:1px}\n}\n\n/* The round number opens the timeline. Nothing blocks the next input. */\n.round-link{font:inherit;color:inherit;padding:2px 4px;letter-spacing:inherit}\n.round-link:hover{color:white;text-decoration:underline;text-underline-offset:4px}\n.exchange.delayed{width:clamp(244px,23vw,322px);padding-top:9px}\n.time-label{display:flex;align-items:center;justify-content:space-between;font-size:clamp(12px,1vw,15px);color:#ffdc94;font-weight:700;margin-bottom:6px}\n.round-detail>div{border:1px solid #7da7ce55;background:#16263b;padding:12px 16px;border-radius:10px;margin:0 0 10px}\n.round-detail>div:first-child:not(:only-child){background:#131e32}\n.round-detail>div:last-child{background:#302839;border-color:#d19a5652}\n.round-detail h3{font-size:16px;color:#ffdc94;margin:0 0 8px}\n.round-detail p{font-size:14px;line-height:1.6;color:#e5eaf1}\n.round-detail .forecast{justify-content:start;gap:4px 12px}\n@media(max-width:980px){\n  .exchange.delayed{width:min(28vw,228px);padding:8px}\n  .time-label{font-size:11px}\n}\n@media(max-width:740px),(max-height:420px){\n  .board.echo .forecast{max-width:100%;align-items:center;justify-content:center}\n  .board.echo .unit .meters b{font-size:10px}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .board.echo .forecast{display:flex;gap:3px 8px;max-width:340px}\n  .board.echo{--top:clamp(208px,calc(100dvh - 452px),42%)}\n  .board.echo .scenery{height:calc(var(--top)*1.96)}\n  .board.echo .unit .model{width:min(97%,var(--stage),calc(var(--top) - 30px))}\n}\n@media(max-width:600px) and (max-height:710px) and (orientation:portrait){\n  .board.echo{--top:37%;--stage:32vw}\n  .board.echo.four{--stage:21vw}\n  .board.echo .unit .model{width:min(94%,var(--stage),calc(37dvh - 110px))}\n  .board.echo .unit .meters b{padding-inline:3px}\n}\n@media(max-height:500px){\n  .exchange.delayed .time-label{margin-bottom:3px}\n}\n\n.exchange .mod-note{display:block;color:#d4c9ff;font-size:12px;margin-top:6px;line-height:1.25}\n.unit .badges .pet-block{color:#f1eaff;background:#644896}\n.exchange.delayed:has(.mod-note){padding-bottom:8px}\n@media(max-width:980px),(max-height:600px){\n  .exchange .mod-note{font-size:11px;line-height:1.2;margin-top:4px}\n}\n\n/* Current settlement and public card sequences. */\n.intent-button{\n  gap:5px;min-height:33px;padding:5px 10px;background:#314158;color:#ffdfa5;font-size:14px;\n  border:1px solid #947e5e;border-radius:7px;white-space:nowrap;font-weight:600\n}\n.intent-button:hover{background:#614c50;border-color:#ffda92}\n.exchange .strike-source,.exchange .guard-source{line-height:1.35;font-size:clamp(12px,.92vw,14px);overflow-wrap:anywhere}\n.exchange .strike-source{border-top:1px solid #8c9cb650;padding-top:7px;margin-top:8px;color:#ffccb2}\n.exchange .guard-source{color:#a3deff;margin-top:3px}\n.peek-current{pointer-events:auto;min-height:30px;font-size:clamp(11px,.94vw,14px);padding:4px 2px;gap:4px;color:#c4defd;font-weight:500}\n.peek-current:hover{text-decoration:underline;text-underline-offset:3px}\n@media(max-width:1040px){\n  .hud>div{gap:8px}\n  .round-title i{width:28px}\n  .intent-button{font-size:13px;padding:4px 8px}\n  .exchange .guard-source,.exchange .strike-source{font-size:11px}\n  .peek-current .ico{display:none}\n}\n@media(max-width:765px){\n  .board .hud .tool[data-act=\"guide\"]{display:none}\n  .intent-button{font-size:12px;min-height:29px;padding:3px 6px}\n  .intent-button .ico{display:none}\n  .board .hud .mode{font-size:12px}\n  .board .hud>div{gap:5px}\n}\n@media(max-width:420px){\n  .board .hud{padding:0 7px}\n  .board .hud .mode .ico{display:none}\n  .board .hud .tool,.board .hud .text-btn{width:26px}\n  .board .hud>div{gap:3px}\n  .board .round-title{font-size:15px}\n  .intent-button{font-size:11px}\n}\n@media(max-width:350px){.board .hud .text-btn[data-act=\"log\"]{display:none}}\n@media(max-height:635px),(max-width:980px){\n  .exchange .time-label{margin-bottom:4px}\n  .exchange .guard-source{display:none}\n  .exchange .strike-source{padding-top:4px;margin-top:5px}\n  .exchange:has(.mod-note) .strike-source{display:none}\n  .peek-current{min-height:25px}\n}\n@media(max-height:510px){\n  .exchange .strike-source{display:none}\n  .exchange .mod-note{display:none}\n  .exchange-grid{gap:3px}\n}\n\n/* Ordered plays, targets and arithmetic. Long card names always wrap. */\n.orders,.round-detail,.settled{font-variant-numeric:tabular-nums;overflow-wrap:anywhere;user-select:text}\n.orders h3,.settled summary{color:#ffdc94;font-size:16px;line-height:1.45}\n.orders h3{margin:15px 0 7px}\n.orders .arrival{border:1px solid #5893b8;border-radius:10px;padding:11px 14px;background:#112a43}\n.orders .arrival h3{margin:0 0 5px}\n.orders .arrival p,.waiting-orders,.settled p,.log-seat{font-size:13px;line-height:1.6;color:#cbd8ea}\n.orders .arrival .forecast{justify-content:start;font-size:15px;gap:6px 12px;margin-bottom:4px;color:#ffefcb}\n.order-group,.settled{border:1px solid #4a607a;border-radius:10px;background:#101e33;margin:6px 0 12px;padding:10px 12px}\n.order-group>header,.order-title,.brief-play{display:flex;align-items:center;gap:5px 8px;flex-wrap:wrap}\n.order-group>header{justify-content:space-between;color:#c0d1e9;font-size:13px}\n.order-group h4,.settled h4,.log-seat h4{font-size:14px;color:#efe6cd;margin:0;line-height:1.55}\n.order-group>p{font-size:13px;margin-top:4px;color:#adbfda}\n.order-group .order-total,.order-total b{font-size:15px;color:#ffc1ab;font-weight:700}\n.order-card{width:100%;margin-top:7px;background:#20334e;border:1px solid #384c69;display:grid;grid-template-columns:22px 42px minmax(0,1fr);align-items:center;gap:9px;border-radius:8px;color:#d9e3f4;padding:8px;text-align:left;line-height:1.4;white-space:normal}\nbutton.order-card:hover,button.order-card:focus-visible{background:#2a415f;border-color:#ffda92}\n.order-card .art{width:42px;border-radius:6px;border:1px solid #c2a47199}\n.order-no,.brief-play i{display:inline-flex;justify-content:center;align-items:center;flex:none;font-style:normal;color:#ffd895;background:#152339;border:1px solid #687989;border-radius:50%;font-size:12px;width:22px;height:22px}\n.order-body{display:grid;gap:3px;font-size:13px;min-width:0}\n.order-title b,.packet-line b{color:#ffdfaa;font-size:15px}\n.order-title small{color:#9fdcfc;font-size:12px}\n.order-title>span{color:#edf3fe}\n.order-effect{display:flex;flex-wrap:wrap;gap:2px 10px;color:#c2cde1}\n.order-effect strong{color:#ffb89f}\n.order-effect span,.order-change{color:#a9dfeb}\n.order-hint{color:#c0cde0}\n.orders .arrival .shield-line,.round-detail .shield-line,.info .shield-line{font-size:13px;color:#bad9ee;line-height:1.5;margin:4px 0}\n.shield-line b,.info .shield-line b{color:#90ddff;font-weight:700}\n.packet-line{padding:5px 0;border-top:1px solid #a7bad429;line-height:1.55;font-size:14px}\n.packet-line small{display:block;color:#ffc1ac;font-size:13px}\n.round-detail>div{background:#13243b;border-color:#536b89}\n.settled summary{font-weight:700;cursor:pointer}\n.settled-seat,.log-seat{border-top:1px solid #8394b442;margin-top:8px;padding-top:8px}\n.brief-play{margin:6px 0;font-size:13px;line-height:1.4;color:#d1def1}\n.brief-play b{color:#fcddae}\n.brief-play small{margin-left:auto;font-size:12px;color:#a6d8f3}\n.recap .review-hits{display:block;font-size:13px;color:#ffc3af;padding:6px 0}\n@media(max-width:570px){\n  .order-card{grid-template-columns:18px 31px minmax(0,1fr);gap:6px;padding:7px 5px}\n  .order-card .art{width:31px}\n  .order-group{padding:9px}\n  .order-body{font-size:12px}\n  .order-title b{font-size:14px}\n  .order-no,.brief-play i{font-size:11px;width:18px;height:18px}\n  .order-title{gap:2px 6px}\n  .orders .arrival .forecast{font-size:13px}\n  .orders .arrival,.round-detail>div{padding:9px 10px}\n  .brief-play small{margin-left:25px}\n}\n\n/* Keep the scores inside the existing header height, including landscape phones. */\n.hud.scored .round-title{width:min(32vw,400px);gap:6px}\n.hud.scored .round-title i{display:none}\n.live-score{display:grid;grid-template-columns:minmax(0,1fr);gap:2px;line-height:1.2;min-width:0;font-size:17px}\n.live-score small{display:inline;margin-left:10px;font-weight:500;color:#ebc991}\n.live-points,.live-points>span{display:flex;align-items:baseline;justify-content:center;gap:4px}\n.live-points{gap:14px;color:#cedbee;font-size:12px;font-weight:500}\n.live-points>span{min-width:0}\n.live-points>span>span{max-width:5em;overflow:hidden;text-overflow:ellipsis}\n.live-points b{font-size:15px;color:#fff1d8}\n.live-points .mine,.live-points .mine b,.scoreboard .mine strong{color:#85ede0}\n.intermission{display:flex;flex-direction:column;padding-bottom:0;gap:18px}\n.intermission .hud{flex:none}\n.intermission::after{content:\"\"}\n.bout-summary{margin:auto;width:min(620px,95%);padding:clamp(16px,3vw,34px);text-align:center;color:#d9e0ee}\n.bout-summary h1{font:600 clamp(27px,4vw,38px) var(--serif);color:var(--pale);margin:4px 0 20px}\n.bout-goal,.ready-count{font-size:13px;color:var(--muted)}\n.scoreboard{display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:8px;margin:16px 0}\n.scoreboard>div{display:flex;align-items:center;justify-content:space-between;flex-direction:column;gap:3px;border:1px solid #465978;border-radius:10px;background:#101c30;padding:10px 6px;font-size:14px;overflow-wrap:anywhere}\n.scoreboard .mine{border-color:#418680;background:#132d3c}\n.scoreboard strong{font:700 30px/1.15 var(--mono);color:var(--pale)}\n.scoreboard small{font:13px var(--font);color:inherit}\n.bout-record{background:#101a2b;border-radius:10px;padding:8px 14px;margin-bottom:18px;font-size:14px}\n.knockout{display:grid;grid-template-columns:auto 1fr 1fr;gap:12px;align-items:baseline;text-align:left;padding:4px 0;overflow-wrap:anywhere}\n.knockout b{text-align:right;color:var(--pale)}\n.report-score{color:#8cddd8;overflow-wrap:anywhere}\n.ready-list{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin:18px 0 5px;font-size:14px;color:#c4cede;overflow-wrap:anywhere}\n.ready-list .ready{color:#85ede0}\n.bout-summary .primary{min-width:140px}\n@media(max-width:1200px){\n  .hud.scored .round-title{position:relative;left:auto;transform:none;flex:1;min-width:0}\n  .hud.scored>div:not(.round-title){flex:none}\n  .hud.scored .road-bag span{display:none}\n}\n@media(max-width:730px){\n  .board .hud.scored .mode,.intermission .hud .mode{display:none}\n  .live-score{font-size:15px}\n  .live-points{gap:8px}\n  .live-points>span>span{max-width:3em}\n}\n@media(max-width:520px){\n  .live-score small,.intermission .hud .tool[data-act=\"guide\"]{display:none}\n  .live-points{gap:5px;font-size:11px}\n  .live-points>span{gap:2px}\n  .live-points b{font-size:13px}\n  .scoreboard:has(>div:nth-child(4)){grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:row}\n  .scoreboard>div{font-size:13px}\n  .bout-summary .result-actions{gap:8px}\n  .bout-summary .result-actions button{min-width:0;flex:1;font-size:14px;padding:8px 4px}\n  .bout-record{padding:6px 10px}\n  .knockout{gap:6px;font-size:13px}\n}\n@media(max-height:500px){\n  .live-score{font-size:14px;gap:0}\n  .live-points b{font-size:13px}\n}\n\n/* Targets share the seat number and colour shown beside each name. */\n.multi .side.right{flex-direction:row}\n.source-round{color:#c7d8f0}\n.unit{--tile:clamp(21px,3.1vh,30px);gap:4px}\n.unit .unit-face{position:absolute;inset:0 0 -34px;width:100%;border-radius:14px}\n.unit .unit-face:active{transform:none}\n.unit .model{height:min(var(--stage),calc(100% - 70px - var(--tile)))}\n.multi .unit-name,.routes,.route-mark,.casts,.cast-cards,.order-person{display:inline-flex;align-items:center}\n.multi .unit-name{gap:5px;line-height:1.35}\n.unit-name .standby{flex:none;background:#153f49;color:#a6ffe1;border:1px solid #70d5bc;border-radius:5px;padding:0 .27em;font-size:.9em;text-shadow:none}\n.multi .unit-name>span,.route-name,.order-person,.order-chain{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.seat-pin{display:inline-grid;place-items:center;font:800 12px/1 var(--font);color:#142035;background:var(--pin);text-shadow:none;width:1.57em;height:1.57em;border:1px solid #fff7;box-shadow:0 0 0 1.5px #111d31ab;border-radius:50%;flex:none;letter-spacing:0}\n.pin-0{--pin:#67e5d3}.pin-1{--pin:#ffd174}.pin-2{--pin:#d7afff}.pin-3{--pin:#93caff}\n.multi .unit .meters{width:100%;height:29px;min-height:29px;flex-wrap:nowrap}\n.board.multi .unit .meters .shield{flex:none;padding:4px 7px}\n.board.multi .unit .meters .i-shield{display:inline-block;width:14px;height:14px}\n.meters .route-idle{color:#cfdaea;font-size:12px;background:#162336bd;border-color:#99b3cc99}\n.routes{gap:3px;min-width:0;max-width:100%;justify-content:center}\n.routes .route-mark{gap:4px;min-width:0;font-size:14px;font-weight:600;white-space:nowrap;line-height:1.15;color:#ffedb6;background:#352b27f5;border:1px solid #efbf7e;border-radius:8px;padding:4px 7px;box-shadow:0 2px 1px #10182866;pointer-events:auto;cursor:pointer}\n.routes .route-mark.danger,.trace-layer b.danger{background:#8a2936;border-color:#ff9a88;color:#fff3df}\n.routes .route-mark.aid,.trace-layer b.aid{background:#114b61;border-color:#72dbef;color:#c5fcff}\n.route-mark .seat-pin{font-size:11px}\n.route-mark .go{font-weight:900}\n.route-mark strong{font-weight:800}\n.route-name{font-size:12px;max-width:5em}\n.meters .split .route-name,.meters .split .ico{display:none}\n.meters .split .route-mark{font-size:13px;padding:4px 5px;gap:2px}\n.meters .split:has(>:nth-child(3)) .route-mark{padding-inline:3px;font-size:12px}\n.meters .split:has(>:nth-child(3)) .seat-pin{font-size:10px}\n.unit-top{flex:none}\n.casts{--edge:#758da6;position:relative;height:calc(var(--tile) + 6px);flex:none;border-radius:7px;border:1px solid var(--edge);padding:2px 6px 2px 4px;gap:4px;background:#0f1c32e6;box-shadow:0 2px 3px #0b152543;max-width:100%;color:#ffdc90;z-index:2}\n.empty-casts{border:none;box-shadow:none;background:none;pointer-events:none}\n.casts:hover,.casts:focus-visible,.tracing .casts:has(.trace-step){border-color:#ffda82;background-color:#152135}\n.casts>.ico{flex:none}\n.cast-cards{min-width:0;gap:2px;height:100%;overflow:hidden;border-radius:3px}\n.cast{display:flex;align-items:center;justify-content:center;min-width:0;width:var(--tile);flex:0 1 auto;height:100%;overflow:hidden;border:1px solid #f6d59d8c;border-radius:3px;background:#415370}\n.cast .art{width:var(--tile)}\n.cast>*{pointer-events:none}\n.cast-caption{display:none;position:absolute;left:50%;transform:translateX(-50%);top:calc(100% + 3px);padding:3px 8px;border:1px solid #eab777;color:#ffe4a8;background:#142033fa;box-shadow:0 2px 5px #10132188;border-radius:5px;font-size:13px;white-space:nowrap;pointer-events:none}\n.tracing .casts:has(.trace-step) .cast:not(.trace-step){opacity:.62}\n.field:has(.trace-layer) .versus{visibility:hidden}\n.tracing .casts:has(.trace-step) .cast-caption{display:block}\n.cast.trace-step{border-color:#fff5b8;filter:brightness(1.24);box-shadow:inset 0 0 0 2px #ffdf78}\n.echo-landed{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:0;max-width:100%}\n.echo-landed .route-mark{position:relative;z-index:1}\n.echo-from,.echo-live{flex:none;font-size:12px;line-height:1;font-weight:700}\n.echo-from{color:#fff5d8;text-shadow:0 1px 2px #071226,0 0 4px #071226}\n.echo-live{color:#92edf2}\n.ally-last{flex:none;max-width:54%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:clamp(10px,1.1vw,14px);font-weight:700;color:#fff2cf}\n.unit[data-echo-cast] .casts:not(.empty-casts){border-color:#6aa6b6}\n.trace-layer b.echo-source{color:#baf8ff;border-color:#85dce6;background:#0e3349;font-size:14px}\n@media(max-width:1100px),(max-height:510px){\n  .echo-landed{gap:2px}\n  .echo-from,.echo-live,.trace-layer b.echo-source{font-size:10px}\n  .unit[data-echo-cast] .casts>.ico{display:none}\n}\n@media(max-width:580px){\n  .echo-landed:has(.split) .echo-from{writing-mode:vertical-rl}\n  .echo-landed .route-mark .ico{display:none}\n  .trace-layer b.echo-source{font-size:10px;padding:2px 3px}\n}\n.aiming .casts,.aiming .route-mark{pointer-events:none}\n.trace-layer{position:absolute;inset:0;pointer-events:none;z-index:5}\n.trace-layer svg{display:block;overflow:visible}\n.trace-layer .edge{stroke:#141c2aae;stroke-width:6px}\n.trace-layer .ray{stroke-dasharray:9 5;animation:trace-ray .6s linear infinite}\n@keyframes trace-ray{to{stroke-dashoffset:-28}}\n.trace-layer b{position:absolute;transform:translate(-50%,-50%);font:bold 16px/1.2 var(--font);color:#fff2cc;background:#473020;border:1.5px solid #ffda80;border-radius:6px;padding:3px 7px;box-shadow:0 2px 5px #1119;white-space:nowrap}\n.trace-target .model .pawn{filter:drop-shadow(0 0 8px #ffba77) brightness(1.1)}\n.trace-help .model .pawn{filter:drop-shadow(0 0 8px #85edff)}\n@media(prefers-reduced-motion:reduce){.trace-layer .ray{animation:none}}\n.table-order{padding:0 12px}\n.table-order summary{display:grid;grid-template-columns:minmax(0,1fr) auto 12px;align-items:center;gap:5px 10px;padding:11px 0;cursor:pointer;font-size:15px;color:#f4e9ce;list-style:none}\n.table-order summary::-webkit-details-marker{display:none}\n.table-order summary::after{content:'›';font:23px/1 var(--font);color:#f2ca84;grid-column:3;grid-row:1}\n.table-order[open] summary::after{transform:rotate(90deg)}\n.table-order .order-person{gap:8px}\n.table-order .order-chain{font-size:13px;font-weight:500;color:#c1d1e9;grid-row:2;grid-column:1/-1}\n.table-order .routes{flex-wrap:wrap;justify-content:end;max-width:360px}\n.table-order .route-mark{font-size:13px}\n.table-order .route-name{max-width:4em}\n.table-order[open]{padding-bottom:10px}\n.table-order[open] .order-chain{display:none}\n.table-order[open] header{padding-top:7px;border-top:1px solid #465d75}\n@media(max-width:1100px){\n  .board.multi .unit .route-mark{gap:2px;font-size:12px;padding:3px 5px}\n  .board.multi .split .route-mark{padding-inline:3px;font-size:11px}\n  .meters .route-name{max-width:3em}\n  .board.multi .unit .meters .shield{padding:3px 4px}\n  .meters .seat-pin{font-size:10px}\n}\n@media(max-width:920px){\n  .board.multi .meters .route-name{display:none}\n  .board.multi .meters:has(.split){height:43px;flex-direction:column;justify-content:flex-end;gap:3px}\n  .board.multi .meters .split .route-mark{gap:1px;padding:2px 3px}\n  .board.multi .meters .split:has(>:nth-child(3)) .go{font-size:10px}\n  .board.multi .unit .model{height:min(var(--stage),calc(100% - 86px - var(--tile)))}\n  .unit{--tile:20px}\n}\n@media(max-width:740px),(max-height:510px){\n  .unit{--tile:17px;gap:2px}\n  .board.multi .unit .meters{flex-direction:column;flex-wrap:nowrap;min-height:43px;height:43px;gap:2px;justify-content:flex-end}\n  .board.multi .unit .meters b{font-size:11px;line-height:1;padding:1px 4px;gap:2px}\n  .board.multi .unit .meters .shield{padding:2px 4px}\n  .board.multi .unit .meters .shield .ico{width:12px;height:12px}\n  .board.multi .meters .seat-pin{font-size:9px}\n  .board.multi .unit .model{height:min(var(--stage),calc(100% - 91px))}\n  .board.multi .unit-name{gap:3px}\n  .unit-name .seat-pin{font-size:10px}\n  .casts{border-radius:5px;padding:1px 3px;gap:2px;height:calc(var(--tile) + 4px)}\n  .casts>.ico{width:10px}\n  .cast-caption{white-space:normal;max-width:22vw;width:max-content;font-size:11px;line-height:1.25;padding:2px 4px}\n  .trace-layer b{font-size:12px;padding:2px 4px}\n  .table-order .routes{max-width:48vw}\n  .table-order .split .route-name,.table-order .split .ico{display:none}\n}\n@media(max-width:530px){\n  .board.multi .unit-name>.ico{display:none}\n  .board.multi .unit .meters .split .route-mark{font-size:10px;padding:2px}\n  .board.multi .unit .meters .split{gap:1px}\n  .board.multi .unit .meters .split{flex-wrap:wrap;align-items:center;justify-content:center}\n  .board.multi .unit .meters .split .route-mark{flex:none;font-size:10px;padding:2px;gap:1px}\n  .board.multi .unit .meters .split:has(>:nth-child(3)) .seat-pin{font-size:8px}\n  .board.multi .unit:has(.split) .meters{height:auto;min-height:43px}\n  .unit-face{bottom:-22px}\n}\n@media(max-height:490px) and (orientation:landscape){\n  .board .unit{gap:1px;--tile:15px}\n  .board.multi .unit .meters{min-height:19px;height:19px;flex-direction:row;justify-content:center}\n  .board.multi .unit .model,.board .unit .model{height:min(21vh,calc(100% - 61px))}\n  .board.multi .unit:has(.split:has(>:nth-child(3))) .meters{flex-direction:column;height:38px}\n  .board.multi .unit:has(.split:has(>:nth-child(3))) .model{height:min(21vh,calc(100% - 80px))}\n  .board.multi .unit-foot .badges{top:-16px;left:auto;right:0;max-width:100%;max-height:15px;overflow:hidden}\n}\n\n/* Keep incoming damage modifiers anchored to their own HP bar, outside the\n   resource list which may be clipped or hidden when screen space runs out. */\n.unit-foot{container:unit-stats / inline-size}\n/* Match the pivot to the point where the shaft meets the sprite. */\n.pawn .lodged-arrow{position:absolute;pointer-events:none;z-index:2;left:53%;top:62%;width:max(28px,61%);color:#63d9ff;\n  transform-origin:left center;transform:translateY(-50%) rotate(-14deg)}\n.pawn .lodged-arrow.own{color:#ff7139}\n.pawn .lodged-arrow[data-slot=\"1\"]{left:51%;top:55%;transform:translateY(-50%) rotate(-29deg)}\n.lodged-arrow svg{display:block;width:100%;height:auto;margin-left:-16%;transform-origin:16% 50%;clip-path:inset(0 0 0 16%)}\n.model .arrow-pin{position:absolute;z-index:3;left:0;top:3%;display:inline-flex;align-items:center;gap:3px;white-space:nowrap;pointer-events:auto;cursor:pointer;background:#162e44;color:#caf4ff;border:1px solid #75cce6;border-radius:7px;padding:2px 5px;font-size:clamp(11px,1vw,14px);font-weight:800;line-height:1.2;box-shadow:0 2px 3px #09112499}\n.side.right .model .arrow-pin{left:auto;right:0}\n.model .arrow-pin.own{color:#ffe39b;border-color:#fdc454;background:#332439}\n.model .arrow-pin small{color:inherit;font-size:11px}\n@media(max-width:800px),(max-height:590px){\n  .model .arrow-pin{padding:1px 4px;gap:2px}\n  .board.multi .arrow-pin{font-size:0;padding:0 3px;gap:1px}\n  .board.multi .arrow-pin:before{content:attr(data-left);font-size:12px}\n  .board.multi .arrow-pin small{font-size:10px}\n}\n.unit:has(.debuffs) .model .pet{bottom:max(32px,22%);right:-2px}\n.side.left .model:has(.lodged-arrow) .pet{left:0;right:auto}\n/* Very short stages have more room beside the pawn than above its feet. */\n@media(max-height:490px) and (orientation:landscape){\n  .board .unit .model .arrow-pin{top:0;left:calc(100% + 3px);right:auto}\n  .board .unit .model:has(.lodged-arrow) .pet{bottom:0;left:calc(100% + 6px);right:auto}\n  .board .unit:has(.lodged-arrow) .unit-foot .debuffs{width:max-content;flex-direction:column;align-items:flex-end;\n    right:calc(50% + min(12vh,12.25vw - 36px));bottom:calc(100% + 4px)}\n}\n@media(max-width:540px) and (orientation:portrait){\n  .board .unit:has(.lodged-arrow) .unit-foot .debuffs{bottom:100%}\n  .board .unit:has(.lodged-arrow) .debuff{padding-block:1px}\n  .board.multi .unit .model .arrow-pin{top:0}\n  .board.multi .unit:has(.debuffs) .model:has(.lodged-arrow) .pet{bottom:16px}\n}\n@media(max-height:610px) and (orientation:portrait){\n  .board:not(.multi) .side.left .model .arrow-pin{left:-10px}\n  .board:not(.multi) .side.right .model .arrow-pin{right:-10px}\n  .board:not(.multi) .unit:has(.lodged-arrow) .debuffs{justify-content:space-between}\n  .board.multi .unit .model .arrow-pin{top:-2px}\n  .board.multi .model:has(.lodged-arrow) .pet{font-size:10px;padding:1px 2px;border-width:1px}\n  .board .unit:has(.lodged-arrow) .debuff{font-size:10px}\n}\n.debuffs{position:absolute;bottom:calc(100% + 3px);width:100%;display:flex;justify-content:center;align-items:flex-end;flex-wrap:wrap;gap:3px;font-size:13px;line-height:1.3;font-variant-numeric:tabular-nums}\n.debuff{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:2px 7px;border-radius:6px;color:#fff8e9;box-shadow:inset 0 0 0 1px var(--edge),0 1px 3px #070e21ba}\n.debuff.vulnerable{--edge:#ff9983;background:#882e35}\n.debuff.weak{--edge:#ceabff;background:#563581}\n.debuff em{font-style:normal;color:#fff2c1;font-size:.92em}\n.debuff:not(.pending) em{padding-left:4px;border-left:1px solid var(--edge)}\n.debuff.pending{outline:1px dashed var(--edge);outline-offset:-1px;background:#172237;box-shadow:0 1px 2px #070e21aa;color:var(--edge)}\n@container unit-stats (max-width:175px){\n  .debuffs{font-size:11px;gap:2px}\n  .debuff{padding:2px 4px;gap:2px}\n}\n@container unit-stats (max-width:128px){\n  .debuffs{font-size:10px}\n  .debuff{padding:2px 3px}\n  .debuff:not(.pending):has(em){flex-direction:column;gap:0}\n  .debuff:not(.pending) em{padding:0;border:0}\n}\n@container unit-stats (max-width:99px){\n  .debuffs{gap:1px}\n  .debuff{padding:2px;word-spacing:-2px}\n  .debuff.pending{gap:0}\n}\n@media(max-height:590px) and (orientation:landscape){\n  .unit-foot .debuffs{font-size:10px;bottom:calc(100% + 2px)}\n  .unit-foot .debuff{padding:1px 4px}\n  .board .unit .unit-foot:has(.debuffs) .badges{position:static;max-height:15px;overflow:hidden}\n}\n.board.multi .statusbar .target-delta{background:#58252a;color:#ffe0bb;border-radius:4px;box-shadow:inset 0 0 0 1px #bd7661;padding:0 6px;font-size:clamp(10px,1vw,13px);font-weight:800;font-variant-numeric:tabular-nums}\n\n/* Orbs sit beside their owner, outside the lines for attacks and health. */\n.orb-space{position:absolute;inset:0;z-index:2;container:orb-zone / size;pointer-events:none}\n.orb-rack{\n  --orb-size:clamp(12px,min(23cqw,calc(76cqh / var(--rows))),36px);\n  --offset:calc(-.83 * var(--orb-size));\n  display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--rows),var(--orb-size));\n  gap:calc(.16 * var(--orb-size));padding:0;position:absolute;top:47%;translate:0 -50%;\n  left:var(--offset);pointer-events:auto;border-radius:12px\n}\n.right .orb-rack{left:auto;right:var(--offset)}\n.orb-rack.double{--offset:calc(-1.5 * var(--orb-size))}\n.aiming .orb-rack{pointer-events:none}\n.orb-slot,.orb-core{position:relative;display:grid;place-items:center;width:var(--orb-size);height:var(--orb-size);border-radius:50%}\n.orb-slot.vacant{border:1.5px dashed #d3e9f2cb;background:#18283787;box-shadow:inset 0 2px 4px #0d132c99;scale:.79}\n.orb-core{\n  --rim:#ffed9c;--glint:#fff7c1;--hue:#ffb620;--shade:#b14d03;color:#502100;\n  background:radial-gradient(circle at 32% 19%,var(--glint),var(--hue) 45%,var(--shade) 82%);\n  box-shadow:0 0 0 1.5px #0d1826,0 2px 4px #0c152fb0,inset 0 0 0 1.5px var(--rim)\n}\n.orb-core.frost{--rim:#b5f4ff;--glint:#f4ffff;--hue:#5bddff;--shade:#1761c2;color:#073e69}\n.orb-core.dark{--rim:#e3b9ff;--glint:#c485ff;--hue:#6022ac;--shade:#251944;color:#fcdaff}\n.orb-core.plasma{--rim:#ffe2c5;--glint:#fff2d8;--hue:#ff8054;--shade:#b21e61;color:#5c1023}\n.orb-core.glass{--rim:#baffe5;--glint:#e2fff9;--hue:#71efb0;--shade:#148775;color:#094740}\n.orb-core svg{display:block;width:70%;height:70%;translate:-4% -4%}\n.orb-core b{position:absolute;bottom:-8%;right:-10%;min-width:1.15em;text-align:center;padding:0 2px;\n  color:white;background:#122033;border:1px solid var(--rim);border-radius:6px;font-size:clamp(10px,calc(var(--orb-size) * .41),15px);\n  font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums;letter-spacing:-.02em}\n.orb-slot:first-child[data-orb]::before{content:\"\";position:absolute;inset:-9%;border-radius:50%;background:#ffdf84;\n  box-shadow:0 0 0 1px #6e4d33,0 0 8px #ffcd5bca}\n.orb-slot:first-child[data-orb]::after{content:\"\";position:absolute;left:-28%;width:20%;height:32%;\n  clip-path:polygon(0 0,100% 50%,0 100%);background:#ffdf84}\n.right .orb-slot:first-child[data-orb]::after{right:-28%;left:auto;scale:-1 1}\n.orb-slot:hover .orb-core{filter:brightness(1.13)}\n.model:has(.arrow-pin) .orb-rack{top:55%;--orb-size:clamp(11px,min(21cqw,calc(59cqh / var(--rows))),32px)}\n.orb-details{padding:10px 12px;margin-block:10px;background:#0e1b2e;border:1px solid #425974;border-radius:10px}\n.orb-details h4{color:#ffdc91;font-weight:700}\n.orb-entry{--orb-size:28px;display:grid;grid-template-columns:36px minmax(48px, .6fr) 1fr 1.28fr;align-items:center;\n  padding:8px 0;border-top:1px solid var(--edge);gap:6px;font-size:14px;line-height:1.4;color:#e2ecfa}\n.orb-entry small{display:block;font-size:11px;color:#ffda89}\n.orb-heading,.info .orb-details p{font-size:12px;color:#b8cce4;line-height:1.45}\n.orb-heading{border:0;padding:7px 0 4px}\n.orb-heading span:first-child{grid-column:span 2}\n.info .orb-details p{margin:5px 0 0}\n@media(max-width:1050px){\n  .orb-rack,.orb-rack.double{--offset:0px}\n}\n@media(max-width:550px){\n  .orb-entry{font-size:12px;--orb-size:24px;grid-template-columns:28px 37px 1fr 1.25fr;gap:5px}\n  .orb-details{padding:8px}\n}\n@container orb-zone (max-height:125px){\n  .orb-core b{border:0;min-width:0;padding:0 1px;right:-18%;bottom:-12%;font-size:10px;line-height:1;border-radius:3px}\n  .orb-rack:has(:nth-child(5)) .orb-core b{display:none}\n  .orb-slot.vacant{border-width:1px}\n}\n@container orb-zone (max-height:77px){\n  .orb-rack,.model:has(.arrow-pin) .orb-rack{--orb-size:min(15px,calc(76cqh / var(--rows)))}\n  .orb-rack:has(:nth-child(4)) .orb-core b{display:none}\n}\n@container orb-zone (max-height:60px){\n  .orb-core b{display:none}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .unit:has(.debuffs) .orb-rack{top:39%;--orb-size:min(18px,calc(62cqh / var(--rows)))}\n  .unit:has(.debuffs) .orb-slot:has(.dark) b{right:-32%}\n}\n@media(hover:hover) and (min-width:1100px) and (min-height:620px){\n  .primary[data-space-hint]:not([data-assist])::after{\n    content:\"空格\";flex:none;padding:2px 4px;border:1px solid #6c380890;border-bottom-width:2px;\n    border-radius:4px;color:#633004;background:#fff6c970;font-size:11px;line-height:1.15;font-weight:600;\n    letter-spacing:0;white-space:nowrap;text-shadow:none\n  }\n}\n\n/* 旅途与行囊 */\n.auto-stop .road-scene{margin-top:22px}\n.auto-stop .road-targets{border-top:none;padding-top:0;margin-top:0}\n.auto-stop .road-targets .road-grid{margin-top:0}\n.auto-stop .road-offer{display:flex;justify-content:center;flex-wrap:wrap;gap:clamp(12px,3vw,42px);--card:clamp(154px,19vw,216px)}\n.fresh-offer{display:flex;justify-content:center;align-items:center;gap:12px;color:#cbd9eb;margin-top:14px}\n.fresh-offer .secondary{gap:7px;font-size:14px}\n.gear-history>div{display:flex;align-items:center;gap:12px;padding:6px 0}\n.gear-history .art,.gear-history .ico{width:38px;aspect-ratio:1;flex:none;border-radius:8px}\n.gear-history b,.past-hand b,.power-line b,.past-bout{color:#ffdc9c}\n.gear-history h4,.past-bout,.gear-history+h4{margin:16px 0 8px}\n.gear-history p,.past-hand,.power-line{color:#cee0f0;line-height:1.6;font-size:14px}\n.past-hand{border:1px solid #48617b;background:#152239;border-radius:10px;margin-top:10px;padding:12px}\n.past-hand summary{cursor:pointer}\n.past-hand summary span{display:block;margin:4px 0;color:#aee8e0}\n@media(max-width:680px){\n .auto-stop .road-offer{--card:clamp(126px,35vw,165px);gap:10px;padding-inline:0}\n .fresh-offer{flex-wrap:wrap}\n}\n.road-bag,.road-bag b,.road-status,.road-status span,.road-head,.road-actions>div,.road-task,.bag-row{display:flex;align-items:center}\n.road-bag{color:var(--pale);font-size:13px;gap:5px;padding:4px 9px;border:1px solid #dbb46477;border-radius:8px;background:#402f27aa}\n.road-bag b,.used-potion{color:#85e6d8}\n.screen.road-screen{display:flex;flex-direction:column;padding:0;background:linear-gradient(#101a32b3,#101b32aa 40%,#0a1426ed),url(\"./art/sunset.webp?v=832cd1a33b8842fb\") center/cover fixed}\n.road-screen .hud{flex:none;z-index:3}\n.road-screen .hud,.road-actions{background:#121d31fa}\n.road-content,.road-actions>div{width:min(1080px,94%);margin:0 auto}\n.road-content{flex:1;padding:clamp(20px,4vh,48px) 0}\n.road-head,.road-actions>div{justify-content:space-between;gap:18px}\n.road-head h2,.road-wait h2{color:#fff0ce;text-shadow:0 2px 3px #0c1527;font-size:clamp(20px,2.1vw,29px)}\n.road-head p,.road-scene p,.road-wait p{color:#dbe4f3;font-size:15px}\n.road-head b{color:#ffb28e}\n.road-status{gap:6px 16px;flex-wrap:wrap;justify-content:center;color:#bccbe1;font-size:13px}\n.road-status strong,.road-status .text-btn{font-size:15px;color:#ffdc91}\n.road-status span{gap:5px}\n.road-status .road-hp{color:#ffbfaf;font-weight:700;font-size:15px}\n.road-content nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:24px 0 18px}\n.road-path{gap:15px;border:1px solid #a7bdd159;border-radius:12px;min-height:82px;line-height:1.4;text-align:left;font-weight:700;font-size:18px;background:linear-gradient(120deg,#233751f5,#16263ee8);color:#f4e5c7;box-shadow:0 4px 9px #0610213b}\n.road-path .ico{color:#f6ca81}\n.road-path small{font-weight:400;font-size:13px;margin-top:3px}\n.road-path[aria-pressed=\"true\"]{border-color:#ffdaa0;color:#ffdf97;background:linear-gradient(120deg,#664329,#372d2b);box-shadow:inset 0 0 0 2px #e4ab5e48,0 0 18px #f9ae4721}\n.road-path[aria-pressed=\"true\"] small{color:#fae3bb}\n.road-path:hover,.road-option:has(button.road-pick:enabled:hover),.road-target:hover{border-color:#ffdc9e}\n.road-scene{background:linear-gradient(140deg,#18283fef,#101a2cf7);border:1px solid #c9b68c66;border-radius:16px;padding:clamp(18px,2.3vw,32px);box-shadow:0 12px 42px #040a1f4f}\n.road-scene h2,.road-scene h3,.travel-list h3,.road-report b{color:var(--pale)}\n.road-scene h2{display:flex;gap:14px;align-items:center;margin-bottom:5px}\n.road-scene h2:after{content:\"\";height:1px;background:linear-gradient(90deg,#d8b06066,transparent);flex:1}\n.road-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:12px;margin-top:20px}\n.road-camp .road-scene{margin-top:clamp(12px,3vh,28px);background:radial-gradient(ellipse at top,#72462877,transparent 65%),linear-gradient(140deg,#1e293eee,#0f1a2df7)}\n.camp-heading{display:flex;align-items:center;gap:12px;color:#ffbd68}\n.camp-heading .ico{flex:none;filter:drop-shadow(0 0 9px #ffa43b66)}\n.camp-heading p{color:#ffe4bb}\n.camp-choices{grid-template-columns:repeat(2,minmax(0,1fr))}\n.camp-choices .road-option .road-pick{align-items:center}\n.camp-choices .road-option:first-child .road-icon{color:#92e4bd;background:#17373b}\n.camp-choices .road-option:last-child .road-icon{color:#ffd28d;background:#453229}\n.camp-choices .road-option.unavailable .road-icon{color:#a4b2c9;background:#111e32}\n.road-camp .road-targets{scroll-margin-top:128px}\n.road-camp .road-targets .road-grid{margin-top:0}\n@media(max-width:560px){\n .road-camp .camp-choices{grid-template-columns:1fr}\n .road-camp .road-targets{scroll-margin-top:225px;padding-top:13px;margin-top:13px}\n .camp-heading .ico{width:35px;height:35px}\n}\n@media(max-height:540px){\n .road-camp .road-scene{padding:10px 13px;margin-top:8px}\n .road-camp .camp-choices{margin-top:7px}\n .road-camp .camp-choices .road-pick{padding-block:8px}\n .road-camp .camp-heading .ico{width:28px;height:28px}\n .road-camp .road-targets{scroll-margin-top:12px;padding-top:9px;margin-top:10px}\n}\n.road-option{position:relative;background:#22344f;border:1px solid #4b607c;border-radius:10px;box-shadow:0 4px 8px #080d2030;display:flex;flex-direction:column;overflow:hidden}\n.road-option.selected{background:linear-gradient(120deg,#224249,#203448);border-color:#77e1cc;box-shadow:inset 0 0 0 1px #77e1cc61}\n.road-option.unavailable{background:#19263b;border-color:#3a4960}\n.road-option .road-pick{position:relative;flex:auto;width:100%;align-items:flex-start;justify-content:flex-start;text-align:left;padding:20px 30px 20px 16px;gap:14px;line-height:1.55}\n.road-pick:disabled{opacity:.75}\n.road-pick:focus-visible{outline-offset:-4px}\n.road-icon,.road-icon .art,.road-target .art,.bag-row .art{width:46px;aspect-ratio:1;border-radius:10px;display:grid;place-items:center;flex:none}\n.road-icon{background:#111e32;color:#ffcf85}\n.road-pick strong,.road-target strong{display:block;font-size:17px;color:#ffe4ad}\n.road-pick i{display:flex;position:absolute;right:10px;top:13px;color:#afbdd3}\n.selected .road-pick i,.road-target>.ico,.road-up{color:#85ead1}\n.road-info>span,.road-target small{display:block;margin-top:5px;font-size:14px;color:#d3dded}\n.road-info em{display:block;margin-top:6px;font-size:13px;color:#ffb3a5;font-style:normal}\n.road-price{color:#ffcd6c;font-size:14px}\n.road-links{display:flex;gap:8px;flex-wrap:wrap;padding:0 12px 10px}\n.road-card-link{font-size:13px;border-radius:6px;padding:6px 9px;color:#b5dcff;background:#111e32;gap:5px}\n.road-targets{padding-top:20px;border-top:1px solid var(--edge);margin-top:20px;scroll-margin-top:10px}\n.road-target{flex-direction:row;padding:14px;gap:12px;text-align:left;justify-content:flex-start}\n.road-target strong{display:inline}\n.road-count{display:inline-block;margin-left:10px;font-size:12px;font-weight:400;color:#abdafa;white-space:nowrap}\n.road-target>span:not(.art){min-width:0;overflow-wrap:anywhere}\n.road-target>.ico{flex:none;margin-left:auto}\n.road-target .road-up{color:#93e6c7}\n.road-delta{display:inline-block;max-width:100%;margin-inline:2px;font-variant-numeric:tabular-nums}\n.road-delta b{color:#93e6c7}\n.road-grid.stock .road-pick{padding:12px 26px 12px 12px;gap:10px}\n.stock .road-info strong{display:inline;margin-right:8px;font-size:16px}\n.road-actions{border-top:1px solid #cbb17777;position:sticky;bottom:0;z-index:2;padding:14px 0 max(16px,env(safe-area-inset-bottom))}\n.road-actions p{flex:1;color:#dbebff;overflow-wrap:anywhere}\n.road-actions .primary{min-width:148px}\n.road-actions .text-btn{padding:8px 16px;color:#bdcbe1}\n.road-wait{margin:auto;text-align:center;color:#ffda8f;padding:22px}\n.road-wait p{margin:12px 0 20px}\n.road-report,.travel-list .road-task,.road-task{background:#15283e;border:1px solid #495d73;border-radius:8px;padding:10px 14px;margin-top:14px;color:#c4d9ef;line-height:1.7}\n.road-task,.road-scene .challenge-note{color:#ffdf9a;gap:8px;font-size:14px}\n.travel-list h3{margin:16px 0 6px}\n.travel-list h3:first-child{margin-top:0}\n.bag-row{padding:12px 0;gap:14px;border-bottom:1px solid var(--edge)}\n.bag-row>div{flex:1}\n.bag-row .secondary{flex:none}\n.travel-list p{color:#cedbee;margin:0}\n@media(max-width:1050px){\n .road-bag span{display:none}\n .road-bag{padding:3px 5px}\n .road-content nav{gap:8px}\n .road-path{font-size:16px;gap:9px}\n .road-head{flex-wrap:wrap;gap:8px}\n .road-status{justify-content:flex-start}\n .road-grid{grid-template-columns:repeat(auto-fit,minmax(min(236px,100%),1fr))}\n .road-option .road-pick{padding:14px 27px 14px 12px;gap:10px}\n .road-icon,.road-icon .art,.road-target .art{width:38px}\n}\n@media(max-width:720px),(max-height:550px){\n .road-content{padding:15px 0}\n .auto-stop .road-scene{margin-top:12px}\n .road-content nav{margin:12px 0;gap:6px}\n .road-path{min-height:62px;font-size:14px;gap:4px;flex-direction:column;text-align:center;padding:8px 0}\n .road-path small{display:none}\n .road-path .ico{width:23px;height:23px}\n .road-head p,.road-scene p,.road-actions p{font-size:13px}\n .road-scene{padding:14px}\n .road-grid{gap:8px;margin-top:12px}\n .road-scene h2{font-size:18px}\n .road-status{gap:2px 10px}\n .road-status,.road-status strong,.road-status .text-btn,.road-status .road-hp{font-size:12px}\n .road-status .text-btn{gap:3px}\n .road-info>span,.road-target small{font-size:13px;margin-top:3px}\n .road-pick strong,.road-target strong{font-size:15px}\n .road-actions{padding-top:9px;padding-bottom:max(12px,env(safe-area-inset-bottom))}\n .road-actions>div{gap:8px}\n .road-actions .text-btn{font-size:13px;padding:4px}\n .road-actions .primary{min-width:90px;padding:7px 12px;min-height:40px;font-size:14px}\n .road-screen .hud .mode,.road-screen .hud .tool[data-act=\"guide\"]{display:none}\n .road-screen .round-title{font-size:16px}\n .board .hud:has(.road-bag) .mode{display:none}\n}\n@media(max-width:440px){\n .road-actions>div{display:grid;grid-template-columns:1fr 1.4fr;gap:5px 15px}\n .road-actions p{grid-column:1/-1;text-align:center;font-size:12px;max-height:3em;overflow:auto}\n .road-bag{gap:0;padding:3px}\n .road-bag b .ico{display:none}\n}\n@media(max-height:500px){\n .road-actions .primary{min-height:32px}\n .road-actions{padding:6px 0 9px}\n}\n\n.road-head h2 small{font-size:14px;font-weight:500;margin-left:6px;color:#c9dae9}\n@media(min-width:1051px) and (max-height:860px){\n .road-content:has(.stock){padding:12px 0 14px}\n .road-content:has(.stock) .road-head h2{font-size:21px}\n .road-content:has(.stock) nav{margin:10px 0}\n .road-content:has(.stock) .road-path{min-height:60px}\n .road-content:has(.stock) .road-scene{padding:12px 18px 16px}\n .road-content:has(.stock) .road-scene h2{display:inline;font-size:18px;margin-right:14px}\n .road-content:has(.stock) .road-scene h2:after{display:none}\n .road-content:has(.stock) .road-scene>p{display:inline;font-size:14px}\n .road-grid.stock{margin-top:9px;gap:9px}\n .stock .road-pick{padding:9px 23px 9px 11px}\n .stock .road-icon,.stock .art{width:37px}\n .stock .road-info small{display:inline;margin-right:6px}\n .stock .road-info>span,.stock .road-info em{font-size:13px;margin-top:2px}\n .stock .road-card-link{padding:3px 7px;font-size:12px}\n .stock .road-links{padding:0 10px 8px}\n .road-actions{padding:9px 0 12px}\n .road-actions .primary{min-height:40px}\n}\n\n.road-switch,.book-links{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.road-switch .text-btn{min-height:21px;gap:5px;font-size:13px}\n.road-book h3{color:#ffdf9e;margin-top:22px;padding-bottom:5px;border-bottom:1px solid var(--edge)}\n.road-book h4{color:#90d9e6;margin:15px 0 6px;font-weight:bold}\n.road-book summary{cursor:pointer;font-weight:bold;color:#f5e8cc;padding:9px 14px}\n.road-book details{background:#101d33;border-radius:7px;margin-top:5px}\n.road-book details[open] summary,.road-book summary:hover{color:var(--pale);background:#283850}\n.road-book details>div{color:#c9d7ee;padding:10px 14px;font-size:14px}\n.road-book details>div+div{border-top:1px solid var(--edge)}\n.road-book details b{color:#ffda8d}\n.book-links{flex-wrap:wrap;justify-content:flex-start;margin-top:6px}\n.book-links button{background:#243a57}\n\n.road-targets>.secondary{margin-top:12px}\n.road-option.selected .road-pick:disabled,.road-path[aria-pressed=\"true\"]:disabled{opacity:1}\n.crystal-game{display:grid;grid-template-columns:1fr minmax(46%,355px);gap:24px;align-items:center}\n.crystal-game h3{margin-bottom:8px}\n.crystal-game p{margin:7px 0}\n.crystal-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}\n.crystal-cell{border:1px solid #8c95c8;background:radial-gradient(ellipse at center,#405777,#263958);color:#d6e7ff;min-height:65px;border-radius:9px;flex-direction:column;gap:4px;padding:5px}\n.crystal-cell small{font-size:11px;color:inherit}\n.crystal-cell:disabled{opacity:1;background:#172339;color:#c4d6ec;border-color:#526b89}\n.crystal-cell.match,.crystal-cell:hover:enabled{background:#543d29;color:#ffe0a4;border-color:var(--gold)}\n.crystal-cell.complete{background:#1c4c51;color:#9ff6d6;border-color:#84d9be}\n.crystal-cell.curse{background:#542836;color:#ffa9b2;border-color:#d58897}\n@media(max-width:750px){\n .crystal-game{grid-template-columns:minmax(0,1fr);gap:10px}\n .crystal-grid{gap:4px}\n .crystal-cell{min-height:58px;font-size:13px;padding:3px}\n .road-actions .primary:only-of-type{grid-column:1/-1}\n}\n\n.road-book details>.secondary{margin:5px 14px 14px;font-size:14px;min-height:34px;padding:7px 14px}\n.tier-actions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}\n.tier-actions button{font-size:13px;min-height:35px;padding:6px 12px}\n.tier-actions [aria-pressed=true]{border-color:#ebc678;color:#ffdb90}\n.road-task button{margin-left:auto;white-space:nowrap}\n\n/* Keep each quick-use target separate from the inventory and its discard controls. */\n.vial-bar,.vial-actions,.vial-empty{display:flex;align-items:center;gap:5px}\n.vial-bar{flex:none}\n.vial-use,.vial-empty{position:relative;justify-content:center;min-height:33px;min-width:34px;padding:3px 6px;gap:2px;border:1px solid #60a59f;border-radius:8px;background:#15363f;color:#adf3e2;font-size:13px;font-weight:700;white-space:nowrap}\n.vial-empty{color:#91a2b9;background:#152036;border:1px dashed #566c86}\n.vial-block,.vial-dexterity{background:#173658;color:#a5dcff;border-color:#669ccf}\n.vial-strength,.vial-energy{background:#472f22;color:#ffda94;border-color:#dba461}\n.vial-FOUL_POTION{background:#592533;color:#ffc4bd;border-color:#de8279}\n.vial-use[data-assist]::after{content:\"✦\";position:absolute;right:-4px;top:-6px;font:700 14px/16px var(--font);color:#ffe495;background:#513712;border-radius:50%;width:16px}\n.bag-row>.vial-actions{flex:none;gap:12px}\n.vial-actions .text-btn{color:#ffab9e;min-height:36px}\n.hud:has(.vial-bar) .road-bag{min-width:40px}\n@media(max-width:1500px){\n .hud:has(.vial-bar) .road-bag span{display:none}\n .hud:has(.vial-bar) .road-bag{min-width:0;flex:none}\n .hud:has(.vial-bar) .mode small{display:none}\n}\n@media(min-width:1201px) and (max-width:1500px){\n .screen>.hud:has(.vial-bar)>div:first-child{gap:6px;max-width:none}\n .hud:has(.vial-bar) .round-title{position:relative;left:auto;transform:none;min-width:0;flex:1}\n .hud:has(.vial-bar) .round-title i{display:none}\n .hud:has(.vial-bar)>div:not(.round-title){flex:none}\n}\n@media(max-width:1200px){\n .hud:has(.vial-bar) .mode{display:none}\n}\n@media(max-width:760px){\n .vial-use .ico{display:none}\n .vial-bar{gap:3px}\n .vial-use,.vial-empty{min-width:32px;padding:2px 3px;font-size:12px}\n .vial-empty{min-width:23px}\n .bag-row>.vial-actions{flex-direction:column;gap:2px}\n .vial-actions .secondary{padding:6px 10px;min-height:34px;font-size:14px}\n}\n@media(min-width:541px) and (max-width:660px){\n .board .hud:has(.vial-bar)>div:not(.round-title){gap:3px}\n .hud:has(.vial-bar) .gold-balance small{display:none}\n}\n@media(max-width:430px){\n .screen>.hud:has(.vial-bar) .gold-balance{position:absolute;left:6px;bottom:3px;padding:3px 5px}\n .hud:has(.vial-bar) .gold-balance small{display:none}\n .screen>.hud:has(.vial-bar) .round-title{padding-left:64px;gap:3px}\n .hud:has(.vial-bar) .road-bag{padding-inline:3px}\n .screen>.hud:has(.vial-bar)>div:not(.round-title){gap:3px}\n}\n@media(max-width:355px){\n .screen>.hud:has(.vial-bar){padding-inline:4px}\n .screen>.hud:has(.vial-bar) .live-points>span>span{max-width:2em}\n}\n\n/* Pace controls, the round handoff and in-battle card lookup. */\n.tempo>header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}\n.tempo>header small{font-size:13px;color:#c2d4e7;font-variant-numeric:tabular-nums}\n.tempo>div{display:flex;gap:5px;padding:4px;border:1px solid #465776;background:#101c30;border-radius:10px;margin:9px 0}\n.tempo>div button{flex:1;min-height:36px;color:#d7e7ff;border-radius:7px}\n.tempo>div button[aria-pressed=true]{color:#231d21;background:#ffd387;font-weight:bold}\n.tempo .option{padding:6px 0}\n.tempo .option b{display:flex;align-items:center;gap:5px;color:#ffdb95}\n.tempo p{font-size:13px;line-height:1.7;color:#c2d4e7;margin:4px 0 10px}\n.accelerated .dialog,.accelerated #toasts>div{animation-duration:60ms}\n.accelerated .trace-layer .ray{animation-duration:.2s}\n.accelerated .motes i{animation-duration:4.67s}\n.accelerated :is(button,.card,.unit,.pawn,.menu-btn .ico){transition-duration:50ms}\n.accelerated .resolving .scenery:after{animation-duration:.17s}\n.accelerated .resolve-content{animation-duration:.16s;animation-delay:40ms}\n.round-change{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:grid;justify-items:center;\n  padding:4px 10px;min-width:100%;background:#111d32;color:#f1f6ff;border-radius:9px;\n  pointer-events:none;line-height:1.42;font-size:13px;animation:round-in ease both}\n.round-change strong{color:#ffda91;font-size:15px}\n.hud .round-title:has(.round-change)>:not(.timer,.round-change){opacity:0}\n@keyframes round-in{0%{translate:0 -3px}10%,100%{translate:0 0}}\n@media(max-width:740px),(max-height:510px){\n  .round-title .round-change{padding:2px 4px;font-size:11px}\n  .round-change strong{font-size:12px}\n}\n\n/* Keep all three rewards comparable on a phone. Reuse the card buttons\n   so selection, long-press inspection, and confirmation stay the same. */\n@media(max-width:590px),(max-height:510px) and (orientation:landscape){\n  .auto-stop[data-path=\"draft\"]{padding:9px 0}\n  .auto-stop[data-path=\"draft\"] .road-head{position:relative;gap:4px}\n  .auto-stop[data-path=\"draft\"] .road-head h2{padding-right:78px}\n  .auto-stop[data-path=\"draft\"] .road-status>span:last-child{position:absolute;right:0;top:5px}\n  .auto-stop[data-path=\"draft\"] .road-scene{padding:7px;margin-top:9px}\n  .auto-stop .fresh-offer{margin-top:5px;gap:4px 10px}\n  .auto-stop .fresh-offer button{font-size:13px;padding:7px 10px;min-height:36px}\n  .auto-stop .fresh-offer small{font-size:12px}\n  .offer.round-offer{display:flex;flex-flow:column nowrap;justify-content:flex-start;gap:9px;padding:5px;width:100%}\n  .round-offer .card{width:100%;aspect-ratio:auto;padding:3px;border-radius:10px}\n  .round-offer .card:hover:enabled{transform:none}\n  .round-offer .card-ink{position:relative;inset:auto;display:grid;grid-template-columns:52px minmax(0,1fr) auto auto;\n    grid-template-rows:auto 1fr;text-align:left;gap:3px 7px;align-items:center;padding:6px;border-radius:6px}\n  .round-offer .card-ink .illustration{grid-area:1/1/3/2;height:52px;border-width:2px}\n  .round-offer .card-ink .cost{z-index:3;left:-5px;top:-5px;width:24px;border-width:1px;box-shadow:inset 0 0 0 1px #bcf3f3;font-size:16px}\n  .round-offer .card-ink .star-price{left:0;top:auto;bottom:0;font-size:12px;border-width:1px;padding:2px 4px}\n  .round-offer .card-ink>strong{grid-area:1/2;justify-content:start;padding:0;height:auto;white-space:normal;font-size:15px;line-height:1.25}\n  .round-offer .card-ink .card-type{grid-area:1/3;margin:0;transform:none;border-radius:4px;font-size:11px;padding:2px 5px;letter-spacing:0}\n  .round-offer .card-label{display:block;grid-area:1/4;position:static;color:#664424;font:600 11px var(--font)}\n  .round-offer .card-ink .desc{grid-area:2/2/3/-1;align-self:start;padding:0;font-size:13px;line-height:1.38;overflow-wrap:anywhere}\n  .round-offer .card.picked{box-shadow:0 0 0 3px #ffdb76}\n  .round-offer .card.picked:after{left:39px;top:auto;bottom:3px;width:22px;font-size:15px;line-height:22px}\n  .round-offer .card.picked .card-ink{background:linear-gradient(150deg,#fff7d9,#ffda8b)}\n  .rewards.selection{padding:10px 0;gap:10px}\n}\n@media(max-width:590px) and (max-height:630px){\n  .auto-stop[data-path=\"draft\"] .road-head p{font-size:12px}\n  .auto-stop[data-path=\"draft\"] .road-scene{margin-top:6px;padding:4px}\n  .offer.round-offer{gap:6px}\n  .round-offer .card-ink{grid-template-columns:44px minmax(0,1fr) auto auto;padding:4px;gap:2px 6px}\n  .round-offer .card-ink .illustration{height:44px}\n  .round-offer .card-ink .desc{line-height:1.28}\n  .round-offer .card.picked:after{left:32px}\n}\n@media(max-height:510px) and (orientation:landscape){\n  .auto-stop[data-path=\"draft\"]{padding:5px 0}\n  .auto-stop[data-path=\"draft\"] .road-head{align-items:center;gap:0 8px}\n  .auto-stop[data-path=\"draft\"] .road-head h2{padding:0;font-size:16px}\n  .auto-stop[data-path=\"draft\"] .road-head p{display:none}\n  .auto-stop[data-path=\"draft\"] .road-status>span:last-child{position:static}\n  .auto-stop[data-path=\"draft\"] .road-scene{padding:3px 5px;margin-top:4px}\n  .auto-stop .fresh-offer{margin:1px 0}\n  .auto-stop .fresh-offer button{min-height:30px;padding-block:4px}\n  .offer.round-offer{flex-direction:row;align-items:stretch}\n  .round-offer .card{flex:1;width:auto;display:flex;align-items:stretch}\n  .round-offer .card-ink{width:100%;grid-template-columns:42px auto 1fr;grid-template-rows:auto auto 1fr;\n    gap:3px 6px;padding:4px 6px}\n  .round-offer .card-ink .illustration{height:42px}\n  .round-offer .card-ink>strong{grid-area:1/2/2/-1;font-size:14px}\n  .round-offer .card-ink .card-type{grid-area:2/2}\n  .round-offer .card-label{grid-area:2/3}\n  .round-offer .card-ink .desc{grid-area:3/1/4/-1;font-size:13px;line-height:1.3}\n  .round-offer .card-ink .star-price{bottom:auto;top:27px}\n  .round-offer .card.picked:after{left:30px;top:0;bottom:auto}\n}\n\n/* The balance stays visible even when the travel bag collapses to its icon. */\n.gold-balance{display:inline-flex;flex:none;align-items:center;vertical-align:middle;gap:6px;padding:6px 10px;\n  white-space:nowrap;border-radius:9px;border:1px solid #d5a14c94;background:linear-gradient(120deg,#4c3824,#292328);\n  color:#ffe491;line-height:1.1;font-variant-numeric:tabular-nums}\n.gold-balance small{font-size:13px;color:#ffda8e;font-weight:600}\n.gold-balance strong{font-size:18px;color:#ffea9f}\n.gold-balance em{padding-left:6px;border-left:1px solid #edc27d80;font:700 14px/1 var(--font);color:#fff3cc}\n.gold-coin{display:grid;place-items:center;width:19px;height:19px;border-radius:50%;border:1px solid #ffe998;\n  background:linear-gradient(140deg,#fff4b1,#ffbe42 55%,#db781b);box-shadow:inset 0 0 0 2px #ad561a99,0 1px 0 #874612}\n.gold-coin:after{content:\"\";width:5px;height:5px;transform:rotate(45deg);background:#a85919;box-shadow:1px 1px #fff090}\n.hud .mode,.hud .tool,.hud .road-bag b{flex:none}\n.hud .road-bag{min-width:0;white-space:nowrap}\n.hud .road-bag span{overflow:hidden;text-overflow:ellipsis}\n@media(min-width:1201px){\n  .hud>div:first-child{max-width:calc(50% - 165px);gap:10px}\n  .hud.scored>div:first-child,.hud:has(.timer)>div:first-child{max-width:calc(50% - 208px)}\n}\n@media(max-width:1399px){\n  .hud .road-bag .bag-when{display:none}\n  .hud.scored:has(.road-bag) .mode small,.hud:has(.timer,.road-bag b) .mode small{display:none}\n}\n@media(max-width:1200px){\n  .hud .round-title{position:relative;left:auto;transform:none;flex:1;min-width:0}\n  .hud .round-title i,.hud .road-bag span{display:none}\n  .hud>div:not(.round-title){flex:none}\n}\n@media(max-width:850px){\n  .hud .mode{display:none}\n  .gold-balance{gap:4px;padding:5px 7px}\n  .gold-balance strong{font-size:16px}\n}\n@media(max-width:680px){\n  .live-score small{display:none}\n  .gold-coin{width:16px;height:16px}\n  .hud .road-bag{position:relative}\n  .hud .road-bag b{position:absolute;top:-6px;right:-4px;padding:1px 3px;background:#14343d;border-radius:6px;font-size:11px}\n  .hud .road-bag b .ico{display:none}\n}\n@media(min-width:541px) and (max-width:620px){\n  .board .hud{padding-inline:7px}\n  .board .hud .round-title{margin-inline:6px}\n  .hud .live-points{gap:5px;font-size:11px}\n  .hud .live-points>span{gap:2px}\n  .hud .timer .ico{display:none}\n}\n\n/* Keep the stage, name positions and health bars continuous with the turn. */\n.board.resolving{--rise:cubic-bezier(.22,.73,.18,1);font-variant-numeric:tabular-nums}\n.resolving .scenery:after{content:\"\";position:absolute;inset:0;background:linear-gradient(#10193355,transparent 45%,#0c1528 70%);animation:resolve-veil .52s both}\n.screen>.resolve-title{position:relative;gap:12px;justify-content:center;background:#101b31ee;color:#ffdc98;border-bottom:1px solid #d4b68261}\n.resolve-title .gold-balance{position:absolute;left:2.6%}\n.resolve-title .text-btn{position:absolute;right:calc(2.6% + 41px);height:34px;min-width:32px}\n.resolve-title .tool{position:absolute;right:2.6%;width:34px;height:34px}\n.resolve-title h2{font-size:clamp(16px,2.45vh,24px);letter-spacing:.085em}\n.resolve-title:before,.resolve-title:after{content:\"\";height:1px;width:min(13vw,160px);background:linear-gradient(90deg,transparent,#b49a6a)}\n.resolve-title:after{transform:scaleX(-1)}\n.resolving .unit{gap:7px}\n.resolving .unit-name{display:flex;align-items:center;gap:6px;min-height:1.7em}\n.resolving .unit .unit-face{z-index:2;bottom:-26px}\n.resolving .unit .unit-face:focus-visible{outline:2px solid #ffd689}\n.impact-tally{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;max-width:100%;line-height:1.15;pointer-events:none}\n.impact-tally>*{display:inline-flex;align-items:center;gap:3px;border:1px solid #9cddca;color:#c6ffe9;background:#114343;padding:5px 9px;border-radius:7px;font-size:clamp(14px,1.25vw,21px);font-weight:bold;\n  animation:resolve-tally calc(var(--impact)*1.15) calc(var(--impact)*.2) var(--rise) both}\n.impact-tally strong{animation-delay:calc(var(--impact)*.95)}\n.impact-tally span{background:#144369;border-color:#84cfff;color:#b4e7ff}\n.impact-tally .heal{background:#12483e;border-color:#92dcc2;color:#c1ffe8;animation-delay:calc(var(--impact)*1.95)}\n.struck .impact-tally strong{background:#802c35;border-color:#ff9184;color:#fff1d8}\n.resolving .hp span{animation:settle-hp calc(var(--impact)*1.9) calc(var(--impact)*.95) var(--rise) both}\n.resolving .hp .recovered{animation-name:settle-recover;animation-duration:calc(var(--impact)*2.4)}\n.resolving .struck .model{animation:settle-hit calc(var(--impact)*2) calc(var(--impact)*.95)}\n.resolving .fallen .model{filter:grayscale(.85);opacity:.58;transform:rotate(-10deg) scale(.85);transform-origin:50% 100%}\n.resolve-content{min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;\n  gap:clamp(9px,2.4vh,26px);padding:clamp(30px,5.5vh,64px) 12px max(16px,env(safe-area-inset-bottom));animation:resolve-tally .5s .18s var(--rise) both}\n.impact-summary{max-width:min(100%,820px);flex:none;padding:9px 14px;gap:16px;color:#eee9d9;border:1px solid #b1986977;\n  border-radius:10px;background:linear-gradient(115deg,#1f324a,#1b293e);font-size:clamp(14px,1.8vh,18px);font-variant-numeric:tabular-nums}\n.impact-summary:hover,.attack-receipt:hover{border-color:#ffce7b;background-color:#30435e}\n.impact-summary>b{display:flex;align-items:center;gap:4px;white-space:nowrap;color:#ffdc97;font-size:14px}\n.impact-summary-body{display:grid;min-width:0;gap:5px;text-align:left}\n.impact-summary-body small{color:#ffe2a5;font-size:.94em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-spacing:2px}\n@media(min-height:591px),(orientation:portrait){\n  .impact-summary-body small{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px 12px;white-space:normal;overflow-wrap:anywhere;word-spacing:normal}\n}\n.impact-routes{display:flex;align-items:center;flex-wrap:wrap;gap:3px 22px}\n.impact-routes>span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.impact-routes b{color:#9db8db;font-weight:500;margin-right:3px}\n.impact-routes strong{color:#ffaf98}\n.impact-routes>.dealt strong{color:#ffd688}\n.impact-routes em{font-size:.92em;color:#a5dfff;font-style:normal;white-space:nowrap;margin-left:.5em}\n.impact-routes .past-attacks{color:#cad8ec;white-space:nowrap}\n.loss-equation{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px .42em;color:#dbe6f9;font-variant-numeric:tabular-nums}\n.loss-equation>*{white-space:nowrap}\n.loss-equation .loss{color:#ffad9b}\n.loss-equation .safe{color:#98e7c8}\n.turn-history .loss-equation{margin:7px 0 5px}\n.turn-history article.reviewing{border-color:#debb78;background:linear-gradient(#5f4d2d44,transparent 90px)}\n.impact-routes>.received+.dealt{border-left:1px solid #70839f88;padding-left:12px}\n.resolve-moves{max-width:min(100%,820px);min-height:0;overflow:auto;display:grid;gap:8px;font-size:clamp(14px,1.15vw,19px);color:#eef2f7}\n.resolve-moves p{display:grid;grid-template-columns:minmax(3em,auto) 1fr;gap:18px}\n.resolve-moves p>span{word-break:keep-all;overflow-wrap:anywhere}\n.resolve-moves b{display:flex;align-items:center;gap:5px;color:#ffd797;max-width:9em}\n.resolve-moves b>span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.resolve-moves i:not(.seat-pin){font-style:normal;margin:0 .3em;color:#c6a266}\n.resolve-moves small{font-size:.94em;color:#afcee5;text-align:center}\n.resolve-actions{flex:none}\n.resolve-actions button{font-size:15px;min-height:44px;min-width:164px;padding:8px 16px}\n@keyframes resolve-veil{from{opacity:0}}\n@keyframes settle-hp{from{width:var(--from)}}\n@keyframes settle-recover{from{width:var(--from)}43%,53%{width:var(--low)}}\n@keyframes resolve-tally{from{opacity:0;transform:translateY(8px)}}\n@keyframes settle-hit{24%{filter:brightness(1.45);transform:translateY(-4px) scale(.97)}}\n@media(max-width:740px),(max-height:510px){\n  .resolving .unit{gap:3px}\n  .impact-tally{gap:3px}\n  .impact-tally>*{font-size:12px;padding:3px 5px}\n  .resolve-moves{gap:5px;font-size:13px}\n  .resolve-moves p{gap:10px;grid-template-columns:5em 1fr}\n  .resolve-moves i:not(.seat-pin){margin:0}\n  .resolve-actions button{padding:7px 11px;font-size:14px}\n  .impact-summary{font-size:13px;padding:7px 10px;gap:10px}\n  .impact-summary>b{font-size:12px}\n  .impact-routes{column-gap:12px}\n  .impact-summary-body{gap:3px}\n  .impact-summary-body .impact-routes{flex-wrap:nowrap}\n  .impact-summary-body .impact-routes>span{min-width:0}\n}\n@media(max-width:600px){\n  .resolve-title:before,.resolve-title:after,.resolve-title .text-btn span{display:none}\n  .resolve-title h2{font-size:clamp(14px,4vw,18px)}\n  .screen>.resolve-title{gap:5px}\n}\n@media(max-width:540px){\n  .board{--head:70px}\n  .screen>.hud,.screen>.resolve-title{display:grid;grid-template-columns:1fr auto;grid-template-rows:40px 27px;\n    gap:0;min-height:70px;padding:0 8px}\n  .screen>.hud>div:first-child,.screen>.hud>div:last-child{grid-row:1;gap:clamp(3px,1.4vw,8px)}\n  .screen>.hud>div:last-child{justify-self:end}\n  .screen>.hud .tool[data-act=\"guide\"]{display:none}\n  .screen>.hud .round-title,.resolve-title h2{grid-area:2/1/3/-1;width:100%;text-align:center;font-size:14px;letter-spacing:0}\n  .hud .live-score,.round-title .round-change{display:flex;align-items:center;justify-content:center;gap:10px;font-size:14px}\n  .round-title .round-change{width:100%;font-size:11px;gap:5px}\n  .round-title .timer{position:static;transform:none;padding:0 0 0 4px;font-size:12px}\n  .hud .live-points{min-width:0;gap:8px}\n  .hud .live-points>span>span{max-width:3em}\n  .resolve-title>.i-swords{display:none}\n  .resolve-title .gold-balance{position:static;justify-self:start;grid-area:1/1}\n  .resolve-title .text-btn,.resolve-title .tool{grid-area:1/2;position:relative;right:auto;justify-self:end}\n  .resolve-title .text-btn{margin-right:46px}\n  .resolve-title .text-btn span{display:inline}\n  .screen>.hud .text-btn[data-act=\"log\"]{display:inline-flex}\n}\n@media(max-width:370px){\n  .gold-balance{gap:3px;padding:5px}\n  .gold-balance small{font-size:12px}\n  .screen>.hud>div:first-child,.screen>.hud>div:last-child{gap:3px}\n  .screen>.hud .tool,.screen>.hud .text-btn{width:26px}\n  .hud .live-score{font-size:13px;gap:6px}\n}\n/* In a compact header the clock shares the title line, including during a notice. */\n@media(max-width:540px),(max-height:590px) and (orientation:landscape){\n  .hud .round-title:has(.timer):has(.round-change){padding-right:54px}\n  .hud .round-title:has(.timer) .round-change{left:0;right:54px;min-width:0;width:auto;transform:translateY(-50%)}\n  .hud .round-title:has(.round-change) .timer{position:absolute;left:auto;right:0;top:50%;transform:translateY(-50%);padding:0 3px;font-size:12px}\n}\n@media(max-height:510px) and (orientation:landscape){\n  .board.resolving .unit .model{height:min(19vh,calc(100% - 58px))}\n  .resolve-content{padding-block:24px 13px;gap:9px}\n  .resolve-moves{gap:1px;font-size:12px}\n  .resolve-moves p{grid-template-columns:6em 1fr}\n  .resolve-actions button{min-height:36px;padding:4px 10px}\n  .impact-summary{padding-block:4px;font-size:12px}\n  .impact-summary-body{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px 12px}\n  .impact-summary-body .impact-routes{min-width:0;flex-wrap:wrap}\n  .impact-summary-body small{display:flex;flex-wrap:wrap;gap:2px 10px;white-space:normal;word-spacing:normal}\n  .resolving.multi .resolve-moves{width:100%;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px}\n  .resolving.multi .resolve-moves small{grid-column:1/-1}\n  .resolving.multi .resolve-moves p{grid-template-columns:auto minmax(0,1fr);gap:6px}\n  .resolving.multi .resolve-moves b>span{max-width:3em}\n}\n@media(max-height:420px) and (min-width:541px) and (orientation:landscape){\n  .resolving .resolve-content{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);\n    align-items:center;gap:6px 14px;padding:23px 12px 12px}\n  .resolve-content .impact-summary{grid-column:1/-1;justify-self:center}\n  .resolving .resolve-moves{min-width:0;max-height:100%;justify-self:center}\n  .resolve-content .resolve-actions button{min-width:112px;min-height:42px;font-size:13px;padding:4px 8px}\n}\n@media(max-height:355px) and (min-width:541px) and (orientation:landscape){\n  .resolving .resolve-content{column-gap:8px}\n  .resolving.multi .resolve-moves{gap:2px 6px}\n  .resolve-content .resolve-actions button{min-width:103px}\n  .impact-summary-body .impact-routes>.received+.dealt{border:0;padding:0}\n}\n@media(max-width:540px) and (orientation:portrait){\n  .impact-summary{width:100%;justify-content:space-between}\n  .impact-summary-body .impact-routes{flex-wrap:wrap}\n  .impact-summary-body .impact-routes>.received+.dealt{border:0;padding:0}\n  .resolve-content{gap:clamp(9px,2.2vh,18px)}\n}\n\n@media(min-width:760px) and (min-height:591px){\n  .resolving.multi .resolve-moves{width:min(92%,820px);grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 22px}\n  .resolving.multi .resolve-moves p{grid-template-columns:auto minmax(0,1fr);gap:10px}\n  .resolving.multi .resolve-moves small{grid-column:1/-1}\n}\n@media(max-width:540px) and (max-height:650px) and (orientation:portrait){\n  .resolving .resolve-content{padding-block:29px 15px;gap:7px}\n  .resolving .resolve-moves{gap:3px;font-size:12px;line-height:1.28}\n  .resolving .impact-summary{padding:5px 7px;gap:6px;font-size:12px}\n  .resolving .impact-routes{column-gap:8px}\n  .resolving .impact-summary-body{gap:2px}\n}\n@media(max-height:355px) and (min-width:541px) and (orientation:landscape){\n  .resolving.multi .resolve-moves{line-height:1.22;min-height:15px}\n  .resolving.multi .resolve-moves .seat-pin{font-size:10px}\n}\n\n/* Relay resolves at each actor's turn end. Keep the next defense visually\n   separate from the completed rows and the destination outside the scroll. */\n.resolving.relay .resolve-content{gap:clamp(8px,1.7vh,20px);padding-block:clamp(30px,4.5vh,54px) max(12px,env(safe-area-inset-bottom))}\n.relay-report{display:flex;flex-direction:column;width:min(100%,790px);min-height:0;overflow:hidden;\n  color:#e4efff;background:#15233a;border:1px solid #889fbc66;border-radius:12px;font-size:clamp(14px,1.1vw,18px);line-height:1.4;scrollbar-width:thin}\n.relay-events,.relay-next{overflow:auto;overscroll-behavior:contain}\n.relay-events{min-height:0}\n.relay-events thead{position:sticky;top:0;z-index:1;background:#15233a}\n.relay-heading,.relay-next{flex:none}\n.relay-next{max-height:33%}\n.turn-history .relay-next{max-height:none;margin-bottom:10px;border-radius:7px;font-size:14px}\n.relay-heading,.relay-heading>span,.relay-pending{display:flex;align-items:center;gap:8px}\n.relay-heading{justify-content:space-between;padding:3px 12px 3px 17px;background:#20334d;color:#d7e7fb;font-size:.95em}\n.relay-heading .i-cycle{color:#ffce80}\n.relay-heading .text-btn{padding:5px;color:#ffda93;font-size:inherit;min-height:30px}\n.relay-report table{width:100%;table-layout:fixed;border-collapse:collapse;text-align:center;font-variant-numeric:tabular-nums}\n.relay-report th,.relay-report td{padding:7px 9px;border-bottom:1px solid #8199b63d}\n.relay-report tr>:first-child,.relay-report tr>:nth-child(2){text-align:left}\n.relay-report tr>:first-child{width:19%;padding-left:17px}\n.relay-report tr>:nth-child(3){width:24%}\n.relay-report tr>:nth-child(n+4){width:10%}\n.relay-report thead th{font-size:.9em;font-weight:500;color:#b2c8e3;padding-block:6px}\n.relay-report tr.self{background:#1b2c46}\n.relay-name{display:flex;justify-content:start;gap:8px;color:#ffdc98;font-size:inherit;font-weight:700;width:100%;padding:2px 0}\n.relay-name:hover span{text-decoration:underline}\n.relay-name i:not(.seat-pin){border:1px solid #b4c7dd7a;color:#cadcf2;border-radius:50%;font-size:.84em;line-height:1.52;width:1.66em;text-align:center;font-style:normal;flex:none}\n.relay-name small{flex:none;white-space:nowrap}\n.relay-name span,.relay-hit small{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.relay-report small{color:#b4cae4;font-weight:400;font-size:.88em}\n.relay-chain{overflow-wrap:anywhere}\n.relay-chain i{font-style:normal;color:#cbac75;margin:0 3px}\n.relay-chain .relay-notes{display:block;color:#f4cd91;margin-top:2px}\n.relay-hit small{display:inline-block;max-width:calc(100% - 3em);vertical-align:middle;margin-right:.6em}\n.relay-hit strong,.relay-report tr td:nth-last-child(-n+2){font-size:1.1em;font-weight:700}\n.relay-block{color:#80d9ff}\n.relay-report .loss{color:#ff9f8f}\n.relay-report .safe{color:#92e6c4}\n.relay-pending{padding:9px 17px;gap:14px;flex-wrap:wrap;overflow-wrap:anywhere;background:#193451}\n.relay-pending b{color:#91dbff}\n.relay-pending strong{color:#ffcc8c}\n.relay-pending small{margin-left:auto;color:#cadff4}\n.relay-pending.outgoing{background:#2e3042}\n.relay-pending.outgoing b{color:#ffcf87}\n.relay-bonus{color:#ffdc9d;padding:6px 12px;font-size:.93em;text-align:center}\n@media(min-height:511px) and (min-width:741px){\n  .board.resolving.relay.multi{--top:46%}\n  .multi .relay-report{width:min(96%,910px)}\n  .multi .relay-report :is(th,td){padding-block:4px}\n  .multi .relay-heading,.multi .relay-bonus{padding-block:3px}\n  .multi .relay-pending{padding-block:6px}\n}\n@media(max-width:740px),(max-height:650px){\n  .relay-report{font-size:13px}\n  .relay-report th,.relay-report td{padding:5px}\n  .relay-name,.relay-pending{gap:6px}\n  .relay-report tr>:first-child{padding-left:9px}\n  .relay-heading,.relay-pending{padding-inline:9px}\n  .relay-heading{padding-block:0}\n  .relay-pending{padding-block:6px}\n  .relay-chain i{margin:0}\n}\n@media(max-width:540px){\n  .resolving.relay .resolve-content{padding-inline:8px;gap:9px}\n  .relay-report tr>:first-child{width:24%}\n  .relay-report tr>:nth-child(3){width:21%}\n  .relay-report tr>:nth-child(n+4){width:13%}\n  .relay-report th,.relay-report td{padding-inline:2px}\n  .relay-heading,.relay-heading>span,.relay-name{gap:4px}\n  .relay-name i{font-size:11px}\n  .relay-name:has(small){flex-wrap:wrap;row-gap:0}\n  .relay-name small{width:100%;text-align:left}\n  .relay-hit small{display:block;max-width:100%;margin:0}\n  .relay-pending{gap:3px 8px}\n  .relay-pending small{font-size:12px}\n}\n@media(max-height:510px) and (orientation:landscape){\n  .resolving.relay .resolve-content{padding:23px 8px 7px;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr);gap:7px}\n  .relay-report{font-size:12px;max-height:100%;justify-self:center}\n  .relay-report th,.relay-report td,.relay-report thead th{padding-block:2px}\n  .relay-heading .text-btn{min-height:24px;padding:2px}\n  .relay-pending,.relay-bonus{padding-block:3px}\n  .relay-pending{gap:2px 8px}\n  .relay-hit small{max-width:calc(100% - 2.4em);margin-right:3px}\n  .relay-report tr>:nth-child(3){width:27%}\n  .relay-report tr>:first-child{width:18%}\n  .relay-report small{font-size:11px}\n  .relay .resolve-actions button{min-width:100px}\n  .relay-report:has(.relay-name small) tr>:first-child{width:23%}\n  .relay-name:has(small){flex-wrap:nowrap;gap:3px}\n  .relay-name small{width:auto}\n  .relay-name{padding-block:0}\n  .relay-name i{font-size:10px}\n  .relay-report :is(th,td),.relay-report thead th{padding-block:1px}\n}\n@media(max-height:355px) and (orientation:landscape){\n  .board.resolving.relay.multi{--top:42%}\n  .multi .relay-report{line-height:1.3}\n  .multi .relay-report :is(th,td){padding-block:0}\n}\n\n/* Playback uses the existing instruction line so that the hand stays still. */\n.trace-controls{display:flex;align-items:center;gap:5px;min-width:0;max-width:100%;padding:1px 5px;\n  border-radius:9px;background:#14243b;border:1px solid #ad9465;line-height:1.25;color:#ffdc94}\n.trace-controls span{min-width:0;margin:0 8px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.trace-controls button{height:29px;min-width:31px;padding:0 5px;color:#d9efff;font-size:13px;flex:none;border-radius:6px}\n.trace-controls button:hover:enabled{background:#39557a}\n.prompt:has(.trace-controls)>:not(.trace-controls){display:none}\n.board:has(.trace-controls) .tracing .casts .cast-caption{display:none}\n.board:has(.trace-controls) .trace-step{outline:2px solid #ffda80;outline-offset:-2px}\n@media(max-width:800px),(max-height:590px){\n  .trace-controls{gap:2px;padding:1px 3px}\n  .trace-controls span{margin:0 3px}\n  .trace-controls button{height:25px;min-width:27px;padding:0 3px;font-size:12px}\n}\n@media(max-height:500px) and (orientation:landscape){\n  .trace-controls{position:absolute;bottom:0}\n  .trace-controls button{height:20px}\n}\n.hand-lookup{border:1px solid #8aa8c67a;border-radius:8px;background:#1c2b42;padding:4px 9px;color:#ffdfa7}\n.hand-lookup:has(.can-count){display:grid;grid-template-columns:auto auto;gap:1px 6px;line-height:1.16}\n.hand-lookup .ico{grid-row:1/3}\n.hand-lookup .can-count{color:#93e8d8;font-size:12px}\n.hand .card.unavailable[aria-description]{filter:saturate(.48) brightness(.79)}\n.hand .card[aria-description] .card-type.live{background:#642e27;color:#fff3dd}\n.hand .desc strong{color:#07517a;font-size:1.16em;font-weight:800}\n.hand-insight{margin:0 0 12px;padding:10px 12px;border-left:3px solid #69d4c6;border-radius:5px;background:#10263a;color:#dbeaf7;overflow-wrap:anywhere}\n.hand-insight h3{font-size:14px;color:#93e9ce}\n.card-detail .hand-insight p{margin:4px 0 0;font-size:14px}\n.prompt:has(.play-outlook) .instruction{visibility:hidden}\n.play-outlook{position:absolute;inset-inline:20%;display:flex;align-items:center;justify-content:center;\n  gap:clamp(8px,1.35vw,20px);color:#e9f2ff;font-variant-numeric:tabular-nums;line-height:1.4;\n  white-space:nowrap;pointer-events:none;overflow:hidden}\n.play-outlook b{color:#ffdb91;flex:0 1 auto;overflow:hidden;text-overflow:ellipsis}\n.play-outlook span{flex:none}\n.play-outlook span:last-child{color:#a4ebdf;font-weight:700}\n.unit .statusbar:has(.outlook-badge)>:not(.outlook-badge){display:none}\n.unit .statusbar .outlook-badge{color:#c6f6f4;padding:0 5px;font-weight:700;font-size:clamp(11px,1vw,14px);background:#163e4d;border-radius:5px;box-shadow:inset 0 0 0 1px #5eafb5}\n.unit.rival .statusbar .outlook-badge{color:#ffe4b8;background:#59302d;box-shadow:inset 0 0 0 1px #cb8562}\n.unit:has(.outlook-badge) .hp{border-color:#ffcf78}\n.unit.eligible:has(.unit-face:focus-visible){outline:2px solid #ffe0a7;background:#ffd98719}\n.unit.eligible .unit-face:focus-visible{outline:none}\n.actions .end.fatal-end{color:#fff6e6;border-color:#ffb4a1;background:linear-gradient(#b94b3d,#8a282f);gap:4px}\n.actions .end.fatal-end:before{content:\"!\";font:bold .86em/1.05 var(--font);width:1.1em;border:1px solid;border-radius:50%}\n.results .fall-link,.bout-record .fall-link{color:#ffd694}\n.results .deciding-round{margin-top:10px;color:#eedcba;line-height:1.5}\n@media(max-width:560px){\n  .results .result-links:has(.fall-link){gap:5px 10px}\n  .results .result-links:has(.fall-link) button{font-size:12px;min-height:32px}\n}\n.exchange b.preview-value{border-radius:4px;background:#f8bc5521;box-shadow:0 0 0 1px #e6bb6c88}\n.exchange .time-label .preview-value{color:#ffe19b}\n.trace-layer b{text-align:center}\n.trace-layer b small{display:block;margin-top:2px;color:#bdedff;font-size:.9em}\n.float.guard{font:800 clamp(13px,1.65vw,25px)/1.2 var(--font);white-space:nowrap}\n@media(max-width:980px){.play-outlook{inset-inline:23% 26%;font-size:12px}}\n@media(max-width:600px) and (orientation:portrait){.play-outlook{inset-inline:6px;gap:9px}}\n@media(max-height:590px) and (orientation:landscape){.play-outlook{inset-inline:1% 36%;font-size:11px}}\n.attack-receipt{border:1px solid #7999bd77;border-radius:8px;background:#1b2c44;color:#e1edff;\n  padding:4px 12px;min-width:120px;align-items:center;text-align:center;min-height:36px;font-variant-numeric:tabular-nums}\n.attack-receipt:hover{text-decoration:none}\n.attack-receipt span:after{content:\" ›\";color:#ffd79a}\n.turn-dialog>header{gap:16px;padding-block:12px}\n.turn-tabs{flex:1;display:flex;align-items:center;gap:7px}\n.turn-tabs button{padding:7px 12px;min-height:36px;font-size:14px;border-radius:8px;white-space:nowrap}\n.turn-tabs button[aria-pressed]{background:#132137;border:1px solid #516785;color:#c2daef}\n.turn-tabs button[aria-pressed=true]{color:#ffde9c;background:#413634;border-color:#dcb576}\n.turn-tabs .text-btn{margin-left:auto;padding-inline:3px}\n.turn-history{font-variant-numeric:tabular-nums;overflow-wrap:anywhere}\n.turn-history header{display:flex;justify-content:space-between;align-items:baseline;gap:5px 12px;flex-wrap:wrap}\n.turn-history h3{font-size:17px;color:#ffde9c}\n.turn-history .impact-routes{padding:8px 0 12px;gap:5px 12px;font-size:15px;overflow-wrap:anywhere}\n.turn-history .impact-routes>span{white-space:normal}\n.turn-history .round-income{color:#ffdb92;font-size:14px;line-height:1.55}\n.turn-history article{border-top:1px solid #819abc55;padding:12px 0;font-size:14px;color:#cbdbee}\n.turn-history article:last-child{padding-bottom:0}\n.turn-history article h4{display:flex;align-items:center;gap:5px;flex-wrap:wrap;color:#ffde9c;font-weight:700}\n.turn-history article h4 span{margin-left:auto;font-weight:500;color:#d6e7fb}\n.turn-history h4 .loss{color:#ffa28f}\n.turn-history h4 .safe{color:#94e8c8}\n.turn-history article p{margin:5px 0;line-height:1.55}\n.turn-history summary{display:flex;align-items:center;gap:9px;line-height:1.5;min-height:34px;cursor:pointer;color:#c4d7ed}\n.turn-history summary::-webkit-details-marker{display:none}\n.turn-history summary b{flex:none;font-size:13px;font-weight:500;color:#a9daff}\n.settled-cards summary span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.settled-hits summary b,.turn-history .hit-line b{color:#ffceb0}\n.turn-history .hit-line b{font-size:13px;font-weight:500;margin-right:5px;white-space:nowrap}\n.settled-hits[open] p{border-left:2px solid #eab79588;padding-left:9px;font-size:13px}\n.turn-history summary:after{content:'';flex:none;width:6px;height:6px;border:solid #a9daff;border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 4px 3px auto}\n.turn-history details[open] summary:after{transform:rotate(225deg);margin-block:3px 0}\n.turn-history summary:hover b{color:#ffe0a7}\n.turn-history summary:focus-visible{outline:2px solid #ffe0a7;outline-offset:2px}\n.summary .victors{margin:0 0 10px;overflow-wrap:anywhere}\n.summary .victors b{font-size:17px;color:#ffda94}\n.summary p:has(.deciding-score){margin-top:14px}\n.deciding-score{display:block;font-size:17px;color:#ffe0a2;font-variant-numeric:tabular-nums;text-wrap:balance;overflow-wrap:anywhere}\n.deciding-score span{display:inline-block;max-width:100%}\n.turn-history .knockout{grid-template-columns:auto 2fr 3fr}\n@media(max-width:440px){\n  .turn-dialog>header{gap:9px}\n  .turn-tabs{gap:5px}\n  .turn-tabs button{font-size:12px;padding-inline:7px}\n  .turn-tabs .text-btn{gap:3px}\n  .turn-history article h4{font-size:13px}\n  .turn-history .brief-play small{margin-left:0}\n}\n@media(min-width:601px) and (max-width:980px),(max-height:590px) and (orientation:landscape){\n  .board .prompt>.attack-receipt{display:flex;position:static;flex:none;max-width:24%;min-width:0;min-height:0;padding:3px 7px;font-size:11px}\n  .board .prompt>.instruction{flex:1;min-width:0}\n  .board .prompt{padding-inline:8px;justify-content:space-between}\n  .board .prompt>.owned{position:static;max-width:21%}\n  .board .prompt>.attack-receipt{min-width:min(116px,21vw)}\n}\n@media(max-height:590px) and (orientation:landscape){\n  .board .prompt>.owned{display:none}\n  .board .prompt>.attack-receipt{flex-direction:row;gap:5px;max-width:35%;padding:2px 5px;font-size:10px}\n  .board .prompt>.attack-receipt b{flex:none}\n  .board .prompt{padding-inline:1px}\n  .board .hand-lookup{padding-block:2px}\n  .board .hand-lookup .can-count{font-size:10px}\n}\n.hand-lookup:hover{border-color:#ffcf80}\n.playzone .hand-edge{position:absolute;z-index:12;width:24px;height:49px;padding:0;flex-direction:column;gap:2px;\n  translate:0 -50%;background:#152841f7;border:1px solid #c7b17a;color:#ffdf9e;border-radius:0 9px 9px 0;\n  font-size:12px;font-weight:bold;box-shadow:0 2px 8px #0008;touch-action:manipulation}\n.playzone .hand-edge.forward{translate:-100% -50%;border-radius:9px 0 0 9px}\n.hand-edge b{font:700 24px/.75 var(--font)}\n.playzone .hand-edge[hidden]{display:none}\n.playzone .hand-edge:hover{background:#354965}\n.playzone .hand-edge.hint-edge{border-color:#ffdb77;background:#543912;color:#ffe092;box-shadow:0 0 8px #ffb53599}\n.playzone .hand-edge.hint-edge::before{content:\"✦\";position:absolute;top:-10px;background:#432e17;border-radius:50%;width:16px;color:#ffdc76}\n.hand .card.located,.hand .card:focus-visible{z-index:10;box-shadow:0 0 0 3px #ffdb84,0 0 22px #ffb74f66;filter:none;outline:none}\n.hand .card.located.unavailable{filter:saturate(.55)}\n@media(min-width:801px) and (min-height:591px){\n  .resources{gap:8px}\n  .energy-btn{gap:2px}\n  .hand-lookup{min-height:32px}\n  .hand.packed{padding:12px 8px 25px;margin-block:-12px -25px;box-sizing:content-box;gap:9px;overflow:auto hidden;justify-content:safe center;overscroll-behavior-x:contain}\n  .hand.packed .card{width:clamp(112px,calc((100% + 9px)/var(--n) - 9px),var(--card))}\n  .hand.packed .card+.card{margin:0}\n  .hand.packed .card:hover{transform:translateY(-4px)}\n}\n@media(max-width:800px) and (min-height:591px){\n  .resources{gap:7px}\n  .hand-lookup{min-height:32px}\n  .playzone .hand{scroll-padding-inline:12px}\n  .playzone .energy-btn .compact-kit{max-width:20vw;overflow:hidden;text-overflow:ellipsis}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .resources:has(.attack-receipt) .energy-btn .energy-name{display:none}\n  .resources:has(.attack-receipt){gap:4px;padding-inline:7px}\n  .resources .attack-receipt{flex:1;max-width:36%;padding-inline:4px}\n  .resources .pile-btn{gap:3px}\n  .resources .hand-lookup{padding:4px 7px}\n  .hand .card .card-label{display:block;top:46%;right:5%;z-index:2;min-width:17px;line-height:17px;background:#111d32ee;border-radius:4px;color:#ffecba;font:600 11px/17px var(--font)}\n  .board .ghost[data-aim],#fx .ghost[data-aim]{width:118px;aspect-ratio:1/1.13}\n  #fx .ghost[data-aim] .illustration{display:none}\n  #fx .ghost[data-aim] .card-type{transform:none;margin:4px 0}\n}\n@media(max-width:425px) and (orientation:portrait){\n  .resources:has(.attack-receipt) .energy-btn{flex-direction:column;gap:1px}\n  .resources .hand-lookup .ico{display:none}\n  .resources .hand-lookup:has(.can-count){grid-template-columns:auto}\n  .resources .hand-lookup .can-count{font-size:11px}\n  .resources .attack-receipt{max-width:40%}\n  .resources .pile-btn[data-act=\"draw\"] .ico{display:none}\n}\n@media(max-height:590px) and (orientation:landscape){\n  .resources{gap:4px}\n  .hand-lookup{padding:2px 6px}\n  .board .unit .unit-foot .badges{top:-20px;left:auto;right:0;max-width:100%;max-height:15px;overflow:hidden}\n}\n\n/* Reserve the room taken by health, status and the forecast. At short\n   heights the stage can give up space before the hand would cover them. */\n.board:not(.resolving){\n  --foot-space:78px;\n  grid-template-rows:var(--head) minmax(0,calc(var(--top) - var(--head))) minmax(max-content,1fr)\n}\n.board .dashboard{padding-top:var(--foot-space)}\n@media(min-width:981px){\n  .board .prompt{min-height:42px}\n}\n@media(max-height:760px),(max-width:800px){\n  .board:not(.resolving){--foot-space:69px}\n}\n@media(max-width:600px) and (orientation:portrait){\n  .board:not(.resolving){--foot-space:65px}\n}\n@media(max-width:600px) and (max-height:610px) and (orientation:portrait){\n  .board:not(.resolving){--foot-space:48px}\n}\n@media(max-height:590px) and (orientation:landscape){\n  .board:not(.resolving){--foot-space:37px}\n  .board .unit:has(.debuffs,.arrow-pin) .unit-foot{display:grid;grid-template-columns:1fr auto;gap:0 4px}\n  .board .unit:has(.debuffs,.arrow-pin) .unit-foot .hp{grid-column:1/-1;justify-self:center}\n  .board .unit:has(.debuffs,.arrow-pin) .unit-foot .statusbar{gap:3px}\n  .board .unit:has(.debuffs,.arrow-pin) .unit-foot .badges:empty{display:none}\n  .board .unit:has(.debuffs,.arrow-pin) .unit-foot .badges{position:static;min-height:0}\n  .board.multi .unit .meters .split:has(>:nth-child(3)){gap:1px}\n  .board.multi .unit .meters .split:has(>:nth-child(3)) .route-mark{font-size:10px;padding-inline:2px}\n  .board.multi .unit .meters .split:has(>:nth-child(3)) .seat-pin{font-size:8px}\n}\n@media(max-height:365px) and (orientation:landscape){\n  .board{--card:clamp(72px,calc(50dvh - 84px),90px)}\n  .board .forecast .after{display:none}\n  .playzone .hand{padding-block:5px}\n  .playzone .energy{width:40px}\n  .playzone .actions .end{min-height:30px}\n  .board .unit-foot .statusbar{font-size:9px;line-height:14px}\n}\n@media(max-width:540px) and (orientation:portrait){\n  .board .unit{padding-top:5px}\n  .board .unit .model{min-height:0;container-type:size}\n  .board .model .pawn{width:min(100cqw,100cqh);height:auto}\n}\n@media(max-width:540px) and (max-height:610px) and (orientation:portrait){\n  .board.multi{--top:40%}\n}\n\n/* Fit an ordinary hand in two rows on tall phones. Keep the same space\n   after a play, so the battlefield and end-turn button stay put. */\n@media(max-width:600px) and (min-width:350px) and (min-height:735px) and (orientation:portrait){\n  .board:not(.resolving) .scenery{grid-area:1/1/3/2;height:197%}\n  .board .playzone .hand{--third:calc((100% - 18px)/3);height:clamp(268px,33dvh,316px);gap:9px;padding:10px 10px 12px}\n  .hand:not(.split-hand):has(>:nth-child(3)) .card{width:min(var(--third),var(--card))}\n  .hand.split-hand{justify-self:center;max-width:506px;flex-wrap:wrap;align-content:center;overflow:visible}\n  .hand.split-hand .card{height:calc((100% - 9px)/2);width:var(--third);aspect-ratio:auto}\n  .hand.split-hand:not(:has(>:nth-child(5))){max-width:365px}\n  .hand.split-hand:not(:has(>:nth-child(5))) .card{width:46%}\n  .board .playzone .hand.packed{--minimum:105px;display:grid;grid-template-columns:repeat(var(--columns),minmax(var(--minimum),1fr));\n    grid-template-rows:repeat(2,minmax(0,1fr));column-gap:6px;max-width:none;overflow:auto hidden}\n  .board .playzone .hand.packed.short-faces{--minimum:84px}\n  .hand.split-hand.packed .card{height:100%;width:100%}\n  .split-hand .card-ink{inset:2px;display:grid;grid-template-rows:22px minmax(0,1fr) auto auto;padding:0 3px;justify-items:center}\n  .split-hand .card-ink>strong{height:100%;font-size:clamp(11px,10.7cqw,15px);padding-left:14%}\n  .split-hand .card-ink>.small-name{font-size:10px;padding-left:20%}\n  .split-hand .card-ink .illustration{height:100%}\n  .split-hand .card-type{font-size:10px;letter-spacing:0;transform:translateY(-48%);margin-bottom:-7px}\n  .split-hand .card .desc{font-size:11px;line-height:1.18;min-height:25px;padding:0 0 2px;overflow-wrap:anywhere}\n  .split-hand .card .desc.long,.split-hand .card .desc.very-long{font-size:10px;line-height:1.15;text-wrap:wrap}\n  .hand.split-hand .card .card-label{font-size:10px;top:-4px;right:-4px;line-height:14px;min-width:14px}\n  .split-hand .card-ink .star-price{top:22px}\n  .split-hand .card-ink .cost{width:min(26%,29px);font-size:min(16cqw,18px);left:-6px;top:-5px}\n  /* Give long rule text and replay badges a full-size face. */\n  .board .playzone .hand.split-hand:has(.very-long,.gem-replay){display:flex;flex-wrap:nowrap;max-width:none;overflow:auto hidden}\n  .hand.split-hand:has(.very-long,.gem-replay) .card{width:clamp(140px,18dvh,180px);height:auto;aspect-ratio:1/1.46}\n}\n\n.dialog.pile-dialog{height:min(86dvh,800px);width:min(920px,100%)}\n.pile-dialog .dialog-scroll{padding-top:0}\n.pile-tools{position:sticky;top:0;background:#1c2c46;padding:14px 0 8px;z-index:3;border-bottom:1px solid #526581}\n.pile-tools nav{display:flex;gap:6px;margin-bottom:10px}\n.pile-tools button{flex:1;border-radius:7px;gap:6px;min-height:38px;font-weight:bold;background:#152339;border:1px solid #53617c}\n.pile-tools button[aria-pressed=true]{color:#ffe1a4;border-color:#e5ba78;background:#573f2d}\n.pile-tools button[aria-pressed=true] small{color:inherit}\n.pile-query{display:flex;gap:8px}\n.pile-query input{min-width:0}\n.pile-query button[data-act]{flex:none;padding-inline:12px;font-size:14px}\n.pile-tools input,#choice-search{border:1px solid #617696;border-radius:8px;background:#101c30;color:#fff4de;width:100%;min-height:40px;padding:6px 11px;font-size:16px}\n.pile-tools>small{display:block;margin-top:6px;font-size:13px}\n.hand-result{display:grid;align-items:center;grid-template-columns:44px minmax(0,1fr) auto;gap:15px;padding:13px 0;border-bottom:1px solid #394e69;line-height:1.5}\n.hand-result .art{width:100%;border-radius:6px}\n.hand-result p{font-size:14px;color:#d0def3;overflow-wrap:anywhere}\n.hand-result b{color:#a2dfff;font-size:14px}\n.hand-result small{margin-left:6px;color:#f0b2a7}\n.hand-result .can-cast{color:#8aeac9}\n.hand-result [data-act=\"locate\"]{border:1px solid #bba475;background:#2a3548;border-radius:7px;padding:7px 14px;color:#ffdb92}\n.choices [hidden]{display:none}\n#choice-search{margin-bottom:10px}\n@media(max-width:600px){\n  .pile-dialog .dialog-scroll{padding-inline:12px}\n  .pile-tools nav{gap:3px}\n  .pile-tools button{font-size:12px;flex-direction:column;gap:1px;padding:4px 0}\n  .hand-result{grid-template-columns:30px minmax(0,1fr) auto;gap:7px}\n  .hand-result [data-act=\"locate\"]{font-size:13px;padding:9px}\n  .hand-result small{margin-left:2px}\n}\n\n/* Rotating free-for-alls use the existing prompt and empty hand space. */\n.watching .prompt>.instruction{max-width:65%;min-width:0}\n.initiative,.initiative-seat,.relay-wait strong,.relay-watch small,.relay-watch strong,.relay-effects,.relay-effects>span{\n  display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:0}\n.initiative{max-width:100%;gap:clamp(3px,.75vw,12px);color:#dee8f6;font-size:clamp(12px,1.03vw,16px)}\n.initiative>i{font:600 1.3em/1 var(--font);color:#889cb7}\n.initiative-seat{gap:.33em;white-space:nowrap}\n.initiative-seat>span,.relay-watch small>span,.relay-effects span>span,.relay-wait strong>span{\n  display:inline-block;max-width:6em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.initiative-seat.finished{color:#aebcd2}\n.initiative-seat.finished .ico{color:#8fdaba}\n.initiative-seat.current{flex-shrink:.4;padding:3px 8px 3px 4px;border-radius:18px;color:#fff1ca;\n  background:#503a25;box-shadow:inset 0 0 0 1px #e8be71,0 0 12px #ffbf5c18}\n.initiative-seat b{color:#ffe09a;font-size:.9em;font-weight:600}\n.initiative-seat .seat-pin{font-size:.84em}\n.relay-wait,.relay-watch{min-width:0;color:#f1e7d4;max-width:100%;--cue:460ms}\n.relay-wait{display:grid;gap:10px;text-align:center}\n.relay-wait strong{font-size:clamp(17px,1.55vw,23px);color:#ffdc94;gap:8px}\n.relay-wait strong i{width:5px;height:5px;background:currentColor;border-radius:50%;\n  box-shadow:9px 0 currentColor,18px 0 currentColor;margin-right:18px;animation:relay-thinking 1.15s ease-in-out infinite alternate}\n.relay-wait>span{color:#adbed7;font-size:14px;min-height:1.5em}\n.relay-watch{display:flex;align-items:center;gap:clamp(10px,1.4vw,22px);font-size:clamp(14px,1.12vw,18px)}\n.relay-face{width:clamp(64px,min(11vh,9vw),108px);aspect-ratio:4/5;flex:none;border:2px solid #e5c486;\n  border-radius:9px;display:grid;place-items:center;padding:4px;box-shadow:0 5px 11px #0006;background:#423831}\n.relay-face .art{width:100%;aspect-ratio:1;border-radius:5px}\n.relay-watch>div{display:grid;gap:.45em;justify-items:start;min-width:0}\n.relay-watch small{font-size:.94em;color:#c0d2ea}\n.relay-watch strong{font-size:1.55em;color:#ffdc96;line-height:1.14}\n.relay-watch .relay-timing{color:#becde1;font-size:.9em}\n.relay-effects{gap:.5em;justify-content:flex-start;flex-wrap:wrap;max-width:100%}\n.relay-effects>b,.relay-effects>span{font-weight:600;background:#163c58;color:#9be6ff;border-radius:6px;padding:.2em .48em}\n.relay-effects .target-danger{background:#6d2834;color:#ffc2ad}\n.relay-effects .target-strike{background:#443426;color:#ffdf9f}\n.relay-effects .seat-pin{font-size:.74em}\n.relay-effects b{white-space:nowrap}\n.rotating .unit.acting .unit-name{color:#fff1b7;text-shadow:0 2px 3px #191220,0 0 7px #572e0c}\n.rotating .unit.acting .model i{background:#ffce638c;box-shadow:0 0 12px #ffe18a85}\n.watching .relay-thinking{color:#ffedbb;font-size:12px;white-space:nowrap;gap:3px;padding-inline:5px;\n  background:#19233ddd;border:1px solid #ecce90b3}\n.relay-thinking .ico{animation:turn-card 1.6s ease-in-out infinite}\n.watching .unit:has(.relay-thinking) .model i{animation:turn-ring 1.3s ease-in-out infinite alternate}\n@keyframes turn-card{0%,100%{rotate:-10deg}50%{rotate:10deg;translate:0 -2px}}\n@keyframes turn-ring{from{opacity:.68;scale:.89}to{opacity:1;scale:1.04}}\n.rotating .field{--cue:460ms}\n.accelerated .rotating :is(.field,.relay-watch){--cue:153ms}\n.rotating .relay-spark{stroke:#fff4cc;stroke-width:5;stroke-dasharray:.11 1;stroke-dashoffset:.12;opacity:0;\n  animation:relay-bolt var(--cue) ease-in both}\n.rotating .relay-cast b{animation:relay-label var(--cue) ease-out both}\n.relay-call{position:absolute;display:flex;align-items:center;gap:9px;left:50%;transform:translate(-50%,-50%);\n  width:max-content;max-width:98%;font-size:13px;line-height:1.2;padding:4px 12px;white-space:nowrap;\n  background:#101e33f7;color:#c3d3e7;border:1px solid #d6ad65;border-radius:7px;box-shadow:0 2px 5px #0a0f1c55}\n.relay-call strong{color:#ffdf9c;font-size:1.13em;min-width:0}\n.relay-call span,.relay-call strong{overflow:hidden;text-overflow:ellipsis}\n.relay-call span{max-width:6em}\n.rotating .tracing .casts:has(.trace-step) .cast-caption{top:50%;transform:translate(-50%,-50%);\n  max-width:calc(24vw - 4px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n  text-align:center;line-height:1.18;padding:2px 5px}\n.rotating .field:has(.relay-call) .tracing .casts .cast-caption,\n.rotating:has(.relay-watch) .acting.tracing .casts .cast-caption,\n.rotating:has(.relay-watch) .field:has(.acting.tracing) .relay-call{display:none}\n.rotating .actions .relay-skip{background:#1d3049;color:#c8e1fa;border:1px solid #4a6581;font-size:15px}\n.rotating .actions .relay-skip:hover{background:#284366;color:#fff5ce}\n.rotating .field:has(.relay-cast) .tracing .model .pawn{animation:relay-stride var(--cue) ease-in-out}\n.rotating .field:has(.self-cast) .tracing .model .pawn{filter:brightness(1.12) drop-shadow(0 0 9px #73dcff)}\n.rotating:has(.relay-cast) .relay-face{animation:relay-deal var(--cue) ease-out}\n@keyframes relay-thinking{from{opacity:.36}to{opacity:1}}\n@keyframes relay-bolt{0%{stroke-dashoffset:.12;opacity:0}16%,80%{opacity:1}100%{stroke-dashoffset:-1;opacity:0}}\n@keyframes relay-label{0%{opacity:.25;translate:0 6px}62%{opacity:1;translate:0 -3px}100%{translate:0 0}}\n@keyframes relay-stride{0%,100%{translate:0 0}38%{translate:var(--cast-shift) -4px}}\n@keyframes relay-deal{from{translate:-8px 5px;rotate:-4deg}to{translate:0 0;rotate:0deg}}\n@media(max-width:900px),(max-height:535px){\n  .initiative{gap:4px}\n  .initiative-seat:not(.current)>span{max-width:3em}\n  .initiative-seat.current>span{max-width:4.5em}\n  .initiative-seat.current{padding:2px 6px 2px 3px}\n  .relay-effects span>span{max-width:3em}\n}\n@media(max-width:690px){\n  .watching .relay-thinking{font-size:11px;padding-inline:3px}\n  .watching.four .relay-thinking .ico{display:none}\n  .board.watching .prompt{justify-content:center}\n  .board.watching .prompt>.instruction{max-width:100%}\n  .board.watching .prompt>:is(.owned,.attack-receipt){display:none}\n  .initiative-seat:not(.current)>span{max-width:2.7em}\n  .belt .initiative-seat:not(.current)>span,.belt .initiative-seat .ico{display:none}\n  .relay-effects{gap:4px}\n  .relay-effects>span{gap:3px;padding:3px 5px}\n  .relay-watch{gap:8px;font-size:13px}\n  .relay-watch strong{font-size:1.35em}\n  .relay-call{font-size:12px;gap:7px;padding:4px 8px}\n  .rotating .tracing .casts:has(.trace-step) .cast-caption{font-size:11px;padding:1px 2px}\n}\n@media(max-height:510px){\n  .initiative-seat.current{padding-block:0}\n  .initiative .seat-pin{font-size:10px}\n  .relay-watch{font-size:13px}\n  .relay-watch>div{gap:3px}\n  .relay-watch strong{font-size:1.35em}\n}\n\n/* Advisory marks are separate from selection, keyboard focus and drag targets. */\nbutton[data-assist]{--hint:#ffdc78;--halo:#ffb83273;--symbol:\"✦\";--badge:#392614}\nbutton[data-assist=\"remove\"]{--hint:#ff906c;--halo:#ff503f80;--symbol:\"−\";--badge:#5e211f}\n#app button[data-assist]:not(.dragging),#layers button[data-assist]{\n  box-shadow:inset 0 0 0 2px var(--hint),0 0 0 2px #372518,0 0 14px var(--halo)\n}\n#app .card[data-assist]:not(.dragging){\n  border-color:var(--hint);box-shadow:0 0 0 1px #30201b,0 0 0 3px var(--hint),0 2px 14px 3px var(--halo)\n}\n#app .card[data-assist=\"next\"]:not(.dragging){\n  border-color:#edc675;box-shadow:0 0 0 1px #513715,0 0 6px #ffca5870\n}\n#app .card[data-assist]:not([data-assist=\"next\"],.dragging)::before{\n  content:var(--symbol);position:absolute;right:2%;top:20%;z-index:3;\n  display:grid;place-items:center;width:clamp(16px,19%,26px);aspect-ratio:1;\n  background:var(--badge);color:var(--hint);border:1px solid;border-radius:50%;\n  font:bold clamp(12px,1.2vw,18px)/1 var(--font);pointer-events:none\n}\n#app .card.held[data-assist]::before{top:41%}\n#app .road-option:has(.road-pick[data-assist]){border-color:#ffd979;box-shadow:0 0 12px #ffbf394d}\n#app .road-option:has(.road-pick[data-assist=\"remove\"]){border-color:#ff906c;box-shadow:0 0 12px #ff503f50}\n#app .road-option button.road-pick[data-assist]{border-radius:9px;box-shadow:inset 0 0 0 1px var(--hint)}\n#app .road-pick[data-assist] i:empty::before,#app .road-target[data-assist]::after{\n  content:var(--symbol);font:bold 18px/1 var(--font);color:var(--hint);margin-left:auto\n}\n#app .primary[data-assist],#app .secondary[data-assist],#layers .secondary[data-assist]{position:relative}\n#app :is(.primary,.secondary)[data-assist]::after,#layers .secondary[data-assist]::after{\n  content:var(--symbol);position:absolute;right:-4px;top:-5px;width:17px;height:17px;\n  border-radius:50%;border:1px solid;color:var(--hint);background:var(--badge);\n  font:bold 14px/17px var(--font);text-align:center;pointer-events:none\n}\n#app:not(:has(.dragging)) .unit[data-assist-aim] .model i{\n  background:#ffbd4b55;filter:none;border:2px solid #ffe29b;box-shadow:0 0 12px #ffb033ad\n}\n#app:not(:has(.dragging)) .unit[data-assist-aim]:not(:hover) .model .pawn{\n  filter:drop-shadow(0 0 5px #ffcd67) drop-shadow(0 0 8px #ffcc6288)\n}\n#app .board:not(:has(.assist-arrow,.dragging)) .unit[data-assist-aim] .model::after{\n  content:\"✦\";position:absolute;z-index:3;right:6%;bottom:8%;\n  display:grid;place-items:center;width:clamp(20px,2.2vw,30px);aspect-ratio:1;\n  color:#301f0c;background:#ffe089;border:2px solid #563106;border-radius:50%;\n  box-shadow:0 0 10px #ffba33;font-size:clamp(16px,1.7vw,23px);line-height:1\n}\n.board .assist-arrow,.assist-arrow svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.assist-arrow svg{z-index:1;color:#ffda65;fill:none;stroke:#241826;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}\n.assist-arrow svg:last-child{z-index:4}\n.assist-arrow .guide-edge,.assist-arrow .guide-line{stroke-dasharray:7 9}\n.assist-arrow .guide-edge{stroke-width:6}\n.assist-arrow .guide-line{stroke:currentColor}\n.assist-arrow .guide-head{fill:currentColor;stroke-width:3;filter:drop-shadow(0 0 3px #ffbc27b3)}\n.board:has(.assist-arrow) .prompt :is(.instruction,.play-outlook){\n  background:#0e182b;box-shadow:0 0 4px 2px #0e182b;border-radius:6px\n}\n.board:has(.assist-arrow) .unit .statusbar>:is(i,strong):not(:empty){\n  text-shadow:0 0 2px #0b162d,0 0 3px #0b162d,0 0 5px #0b162d,0 0 5px #0b162d\n}\n.board:has(.trace-layer,.hover-target.eligible:not([data-assist-aim])) .assist-arrow{visibility:hidden}\n#app .assist-locate{border:1px solid #b48a4a;border-radius:8px;background:#45321f;color:#ffdf91;\n  padding:7px 10px;min-height:34px;gap:4px;font-size:14px;white-space:nowrap}\n@media(max-width:540px){\n  #app .assist-locate span{display:none}\n  #app .assist-locate{min-width:32px;padding:4px;font-size:17px}\n  #app .draft-controls:has(.assist-locate){gap:5px;flex-wrap:wrap}\n}\n@media(max-width:590px),(max-height:510px) and (orientation:landscape){\n  #app .round-offer .card[data-assist]:not([data-assist=\"next\"],.dragging)::before{top:auto;bottom:4px;left:39px;width:16px}\n}\n@media(max-width:590px) and (max-height:630px){\n  #app .round-offer .card[data-assist]:not([data-assist=\"next\"],.dragging)::before{left:32px}\n}\n@media(max-height:510px) and (orientation:landscape){\n  #app .round-offer .card[data-assist]:not([data-assist=\"next\"],.dragging)::before{top:3px;left:32px}\n}\n\n/* Keep the search field under the pointer when only one round matches. */\n.dialog:has(.record-search){height:min(86dvh,800px)}\n.dialog-scroll:has(.record-search){padding-top:0}\n.record-search{\n  position:sticky;top:0;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) auto;\n  align-items:center;gap:6px 10px;padding:14px 1px 9px;margin-bottom:12px;\n  background:#1d2d47;border-bottom:1px solid #526581\n}\n.record-search:has(select){grid-template-columns:minmax(0,1fr) minmax(95px,36%) auto}\n.record-search input,.record-search select{\n  min-width:0;width:100%;height:39px;border:1px solid #607694;border-radius:7px;\n  background:#101b31;color:var(--paper);padding:5px 10px;font:inherit\n}\n.record-search input::placeholder{color:#aebcd2}\n.record-search select:focus-visible{outline:3px solid #ffe797;outline-offset:2px}\n.record-reset,.record-meta .text-btn{color:var(--pale);font-size:14px}\n.record-reset{height:39px;padding:0 7px}\n.record-meta{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:3px 10px;color:#bed0e6;font-size:13px}\n.record-meta small,.record-meta .text-btn{margin-left:auto}\n.record-meta .text-btn{padding:2px 0}\n.dialog-scroll .record-empty{margin-top:28px;font-size:16px;color:var(--paper);text-align:center}\n.record-search [hidden],[data-record][hidden],.record-bout,\n.record-search:not(.filtering)~.record-older,\n.record-search.filtering~:is(.logs,.round-detail,.power-line,.gear-history,h4){display:none}\n.record-search.filtering~.past-hand .record-bout{display:inline}\n.record-count,.settled .record-hits,.past-hand .record-hits{color:#98edde;font-weight:600}\n.record-hits:not(:empty){margin-left:9px;font-size:13px}\n.brief-play .record-match,.order-title .record-match{\n  color:#102338;background:#ffdd93;box-shadow:0 0 0 2px #ffdd93;border-radius:2px\n}\n@media(max-width:500px){\n  .record-search{gap:5px 6px;padding-top:9px}\n  .record-search input,.record-search select{font-size:16px;padding-inline:6px}\n  .record-reset{padding:0 3px}\n  .record-meta{font-size:12px}\n}\n\n/* Landscape phones. Use the visible viewport while the address bar opens\n   and closes. Keep the stage, forecast and hand in separate rows. */\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px){\n  html:has(.screen.board){overscroll-behavior-x:none}\n  .screen{\n    --safe-x:max(env(safe-area-inset-left),env(safe-area-inset-right));\n    --visible:calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom))\n  }\n  .screen.board{\n    --head:clamp(36px,calc(var(--visible)*.11),46px);\n    padding:env(safe-area-inset-top) var(--safe-x) env(safe-area-inset-bottom);\n    font-variant-numeric:tabular-nums\n  }\n  .board:not(.resolving){\n    --tray:clamp(112px,calc(var(--visible)*.32 + 29px),184px);\n    --forecast:clamp(29px,calc(var(--visible)*.085),38px);\n    --foot-space:0px;\n    grid-template-rows:var(--head) minmax(0,1fr) auto\n  }\n  .board .hud{padding-inline:8px;min-height:0;gap:6px}\n  .board .hud>div{gap:7px}\n  .board .hud .tool{width:34px;height:34px}\n  .board .hud .text-btn{min-height:34px;font-size:13px}\n  .board .hud .round-title{font-size:16px}\n  .board .scenery{grid-area:1/1/3/2;height:187%;background-size:100% 100%,100% 100%;background-position:top}\n  .board .field{width:100%;container:arena / size}\n  .board .versus{display:none}\n  .board .field .unit-face{bottom:0}\n  .board .field .hp{height:21px;max-width:215px;flex:none}\n  .board .field .hp b{font-size:14px;line-height:1.1}\n  .board .field .unit-name{font-size:14px;line-height:1.25;letter-spacing:0}\n  .board .field .unit-foot .statusbar{font-size:12px;line-height:17px;gap:5px}\n  .board .field .unit-foot .statusbar i{min-width:0;overflow:hidden;text-overflow:ellipsis}\n  .board .field .unit-foot .statusbar strong{flex:none}\n  .board .field .unit .model{container-type:size;min-height:0;margin:0}\n  .board .field .unit .model .pawn{width:min(100cqw,100cqh);height:auto;flex-shrink:0}\n  .board .field .unit .model i{width:min(90cqh,90cqw)}\n\n  /* In duels the fighters face each other across the middle. Each side\n     owns a single hit target, including the space under its stat panel. */\n  .board:not(.multi) .field .unit{\n    --figure:min(44%,155px);--tile:clamp(17px,13cqh,24px);\n    width:100%;max-width:none;justify-content:center;gap:clamp(1px,2cqh,5px);\n    padding:0 calc(var(--figure) + 4px) 0 10px;border-radius:0\n  }\n  .board:not(.multi) .field .right .unit{padding-inline:calc(var(--figure) + 4px) 10px}\n  .board:not(.multi) .field .unit::before{\n    content:\"\";position:absolute;z-index:-1;left:6px;top:50%;translate:0 -50%;\n    width:calc(100% - var(--figure) - 6px);height:min(94%,146px);\n    border-radius:11px;background:linear-gradient(120deg,#0c1b31ed,#101c31d6);\n    box-shadow:inset 0 0 0 1px #bad9ff4d;pointer-events:none\n  }\n  .board:not(.multi) .field .right .unit::before{left:auto;right:6px}\n  .board:not(.multi) .field .eligible::before{box-shadow:inset 0 0 0 2px var(--gold)}\n  .board:not(.multi) .field .unit .model{\n    position:absolute;right:0;bottom:5%;width:var(--figure);height:90%\n  }\n  .board:not(.multi) .field .right .model{left:0;right:auto}\n  .board:not(.multi) .field .unit .unit-top{gap:3px}\n  .board:not(.multi) .field .unit .meters{gap:5px;min-height:0}\n  .board:not(.multi) .field .unit .meters b{font-size:14px;padding:3px 6px;gap:3px}\n  .board:not(.multi) .field .unit .meters .ico{width:14px;height:14px}\n  .board:not(.multi) .field .unit .unit-foot{\n    position:static;display:flex;width:95%;gap:2px;container-type:normal\n  }\n  .board:not(.multi) .field .unit .casts{order:1;max-width:95%}\n  .board:not(.multi) .field .unit .empty-casts{visibility:hidden}\n  .board:not(.multi) .field .unit .cast-caption{top:auto;bottom:calc(100% + 2px)}\n  .board:not(.multi) .field .unit .unit-foot .debuffs,\n  .board:not(.multi) .field .unit .unit-foot .badges{\n    position:absolute;right:0;left:auto;top:auto;bottom:3px;width:var(--figure);max-height:none;\n    align-items:center;justify-content:center;flex-direction:row;flex-wrap:wrap;font-size:12px\n  }\n  .board:not(.multi) .field .unit .unit-foot .badges{top:3px;bottom:auto}\n  .board:not(.multi) .field .right .unit .unit-foot :is(.debuffs,.badges){left:0;right:auto}\n  .board:not(.multi) .field .unit .unit-foot .badges b{font-size:12px;line-height:16px}\n  .board:not(.multi) .field .unit .model .arrow-pin{left:2px;top:15%;right:auto}\n  .board:not(.multi) .field .right .unit .model .arrow-pin{right:2px;left:auto}\n  .board:not(.multi) .field .model .pet{right:2px;bottom:18%;left:auto}\n  .board .field .exchange{display:none}\n  .board .field:has(.exchange)+.dashboard .forecast-base{display:inline-flex}\n  @container arena (min-width:780px) and (min-height:125px){\n    .board .field .exchange{\n      display:block;flex:none;position:static;transform:none;align-self:center;\n      width:clamp(177px,22.5cqw,212px);padding:5px 9px 9px\n    }\n    .board .exchange .time-label{font-size:12px;margin-bottom:2px}\n    .board .exchange .peek-current{font-size:12px;min-height:26px}\n    .board .exchange-grid{gap:4px 2px}\n    .board .exchange-grid :is(small,span){font-size:12px;padding-bottom:1px}\n    .board .exchange-grid b{font-size:16px}\n    .board .exchange-grid b.pending{font-size:13px}\n  }\n  @container arena (max-height:127px){\n    .board:not(.multi) .field .unit{gap:1px;--tile:16px}\n    .board:not(.multi) .field .unit .unit-top{gap:1px}\n    .board:not(.multi) .field .unit .meters b{font-size:13px;padding:2px 4px}\n    .board:not(.multi) .field .unit .unit-name{font-size:13px;padding-block:0}\n    .board:not(.multi) .field .unit .unit-foot{gap:0}\n  }\n}\n\n/* Let the artwork yield space to card text. Variable card widths preserve\n   useful type sizes for long effects without changing the row height. */\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px){\n  .board .dashboard{padding:0;background:#0b1528}\n  .board .prompt{\n    min-height:var(--forecast);margin:0;padding:0 7px;gap:6px;background:#14243b;\n    border-block:1px solid #8ba4be52;font-size:14px;line-height:1.2\n  }\n  .board .prompt>.instruction{font-size:14px;max-width:none;gap:5px;line-height:1.25;overflow-wrap:anywhere}\n  .board .prompt .forecast{font-size:14px;gap:4px 13px}\n  .board .prompt>.attack-receipt{min-height:calc(var(--forecast) - 5px);font-size:12px;padding-inline:8px;max-width:30%}\n  .board .play-outlook{font-size:13px;inset-inline:1% 31%}\n  .board .dashboard .playzone{\n    height:var(--tray);padding:0 4px;gap:3px;--rail:clamp(84px,11vw,104px)\n  }\n  .board .playzone :is(.resources,.actions){width:var(--rail);padding:0;gap:clamp(2px,1.4dvh,7px);max-height:100%}\n  .board .playzone .energy{width:clamp(40px,12dvh,52px);font-size:22px}\n  .board .playzone .hand-lookup{padding:3px 6px;gap:1px 4px;font-size:13px}\n  .board .playzone .hand-lookup .can-count{font-size:12px}\n  .board .playzone :is(.pile-btn,.undo,.reserve-btn){font-size:13px;min-height:30px;gap:4px}\n  .board .playzone .actions.reservable{gap:clamp(1px,1dvh,5px)}\n  .board .playzone .actions .end{width:100%;min-height:clamp(38px,11.3dvh,49px);font-size:15px;gap:3px;padding:4px 2px}\n  .board .playzone .hand{\n    height:100%;box-sizing:border-box;gap:7px;padding:9px 10px;overflow:auto hidden;\n    scroll-padding-inline:10px;scroll-snap-type:x proximity;overscroll-behavior-x:contain;\n    --slots:5;container:fan / inline-size;scrollbar-width:none\n  }\n  .board .playzone .hand:has(>:nth-child(6)){padding-inline:17px;scroll-padding-inline:17px}\n  .board .playzone .hand::-webkit-scrollbar{display:none}\n  .board .playzone .hand .card{\n    --face:calc((100% + 7px)/var(--slots) - 7px);\n    width:clamp(104px,var(--face),144px);height:100%;margin:0;aspect-ratio:auto;\n    scroll-snap-align:start;scroll-snap-stop:normal\n  }\n  @container fan (max-width:555px){.board .hand .card{--slots:4}}\n  @container fan (max-width:440px){.board .hand .card{--slots:3}}\n  @container fan (max-width:340px){.board .hand .card{--slots:2}}\n  .board .hand .card:has(.small-name){min-width:132px}\n  .board .hand .card:has(.desc.long){min-width:154px}\n  .board .hand .card:has(.desc.very-long){min-width:187px}\n  .board .hand .card-ink{\n    inset:2px;display:grid;grid-template-rows:23px minmax(0,1fr) auto auto;\n    justify-items:center;padding:0 4px\n  }\n  .board .hand .card-ink>strong{height:100%;font-size:14px;padding-left:15px;line-height:1.1;letter-spacing:0}\n  .board .hand .card-ink>strong.small-name{font-size:12px;padding-left:18px;white-space:nowrap}\n  .board .hand .card .cost{z-index:3;left:-7px;top:-6px;width:27px;font-size:18px;border-width:2px;box-shadow:inset 0 0 0 1px #bcf3f3,0 2px #17163345}\n  .board .hand .card .star-price{font-size:12px;top:22px;left:-4px;padding:1px 3px;border-width:1px}\n  .board .hand .card-ink .illustration{height:100%;width:100%;min-height:0;border-width:1px}\n  .board .hand .card-ink .art{flex:none}\n  .board .hand .card-ink .card-type{font-size:11px;line-height:1.2;letter-spacing:0;transform:translateY(-44%);margin-bottom:-5px;padding:1px 6px}\n  .board .hand .card-ink .card-type.live{font-size:12px}\n  .board .hand .card .desc{\n    width:100%;min-height:29px;font-size:clamp(12px,11.5cqw,13px);padding:0 0 3px;line-height:1.2;\n    overflow-wrap:anywhere;text-wrap:wrap;word-break:normal\n  }\n  .board .hand .card .desc:is(.long,.very-long){font-size:12px;line-height:1.2}\n  .board .hand .card .desc b{color:#8b291a;font-weight:900}\n  .board .hand .card.chosen{transform:translateY(-3px);box-shadow:0 0 0 3px var(--gold),0 0 14px #ffbf5559}\n  .board .hand .card.unavailable{filter:saturate(.45) brightness(.82)}\n  .board .hand-edge{width:25px;height:54px;font-size:13px}\n  .board .hand-edge.backward{margin-left:-3px}\n  .board .hand-edge.forward{margin-left:3px}\n}\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:350px){\n  .board .playzone :is(.pile-btn,.undo,.reserve-btn){min-height:25px;font-size:12px}\n  .board .playzone .actions.reservable{gap:1px}\n  .board .playzone .actions.reservable .end{min-height:36px}\n  .board .playzone .hand{padding-block:7px}\n  .board .hand .card-ink{grid-template-rows:20px minmax(0,1fr) auto auto}\n  .board .hand .card-ink>strong{font-size:13px}\n  .board .hand .card .desc{font-size:12px;line-height:1.2;min-height:21px;padding-bottom:2px}\n  .board .hand .card-ink .card-type{margin-bottom:-7px}\n  .board .hand .card .cost{width:24px;font-size:16px}\n  .board .hand .card:has(.desc.long){min-width:169px}\n  .board .hand .card:has(.desc.very-long){min-width:201px}\n  .board .hand .card-ink:has(.long,.very-long){\n    grid-template-columns:40px minmax(0,1fr);grid-template-rows:1fr 1fr auto;\n    gap:0 3px;align-items:center;padding-top:2px\n  }\n  .board .hand .card-ink:has(.long,.very-long) .illustration{grid-area:1/1/3/2;max-height:40px;margin-left:8px}\n  .board .hand .card-ink:has(.long,.very-long)>strong{grid-area:1/2;padding:0;align-self:end;height:auto}\n  .board .hand .card-ink:has(.long,.very-long) .card-type{grid-area:2/2;transform:none;margin:0;font-size:11px}\n  .board .hand .card-ink :is(.long,.very-long){grid-area:3/1/4/-1;padding-top:2px}\n}\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:315px){\n  .board .playzone .hand .card{min-width:128px}\n  .board .playzone .hand .card:has(.small-name){min-width:132px}\n  .board .playzone .hand .card:has(.desc.long){min-width:169px}\n  .board .playzone .hand .card:has(.desc.very-long){min-width:201px}\n}\n\n/* Multiplayer keeps equal columns so a seat, its arrows and its HP stay\n   together. Place the last cards beside the fighter in the middle row. */\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px){\n  .board.multi .field{padding-inline:4px;gap:4px}\n  .board.multi .field .side{gap:4px}\n  .board.multi .field .unit{\n    --tile:19px;display:grid;width:100%;max-width:100%;min-width:0;flex:1;\n    grid-template-columns:minmax(0,46fr) minmax(0,54fr);\n    grid-template-rows:auto minmax(0,1fr) auto;\n    gap:1px;justify-items:center;padding:3px 2px 2px;\n    background:linear-gradient(#101d33c4,transparent 50%,#0c192ae8 88%);border-radius:6px\n  }\n  .board.multi .field .unit.eligible{box-shadow:inset 0 0 0 2px #ffd275}\n  .board.multi .field .unit .unit-top{grid-area:1/1/2/-1;gap:2px}\n  .board.multi .field .unit-name{font-size:13px;padding:1px 3px;gap:4px}\n  .board.multi .field .unit-name .seat-pin{font-size:11px}\n  .board.multi .field .unit .meters{\n    flex-direction:row;height:auto;min-height:21px;justify-content:center;align-items:center;gap:3px\n  }\n  .board.multi .field .unit .meters b{font-size:13px;line-height:1.05;padding:2px 4px}\n  .board.multi .field .unit .meters .shield{padding:3px 4px}\n  .board.multi .field .unit .route-mark .route-name{display:none}\n  .board.multi .field .unit .meters .split .route-mark{padding:2px 3px;gap:1px}\n  .board.multi .field .unit .model{\n    grid-area:2/1/3/2;width:100%;height:100%;max-width:105px;max-height:106px\n  }\n  .board.multi .field .unit .casts{\n    grid-area:2/2;max-width:100%;min-width:0;justify-self:center;align-self:start;\n    padding:2px 3px;gap:2px;margin-top:3px\n  }\n  .board.multi .field .unit .casts>.ico{display:none}\n  .board.multi .field .unit .ally-last{max-width:44%;font-size:11px}\n  .board.multi .field .unit .cast-caption{max-width:155%;overflow:hidden;text-overflow:ellipsis}\n  .board.multi .field .unit .unit-foot{\n    display:flex;position:relative;top:auto;grid-area:3/1/4/-1;width:100%;min-width:0;gap:0\n  }\n  .board.multi .field .unit .unit-foot .hp{height:20px;max-width:230px}\n  .board.multi .field .unit .unit-foot .hp b{font-size:13px}\n  .board.multi .field .unit .unit-foot .badges{\n    position:absolute;top:auto;bottom:calc(100% + 4px);left:auto;right:1px;\n    max-width:55%;min-height:0;max-height:34px;justify-content:end;flex-wrap:wrap\n  }\n  .board.multi .field .unit .unit-foot .debuffs{left:0;width:100%;bottom:calc(100% + 3px);font-size:11px}\n  .board.multi .field .unit:has(.debuffs) .unit-foot .badges{bottom:calc(100% + 24px)}\n  .board.multi .field .unit .unit-foot .badges b{font-size:11px;line-height:14px}\n  .board.multi .field .unit .model .pet{right:0;left:auto;bottom:0}\n  .board.multi .field .unit .model .arrow-pin{left:0;right:auto;top:0}\n  .board.multi .field .unit .unit-foot .statusbar{max-width:100%;white-space:nowrap}\n  .board.multi .field .unit .unit-foot .target-delta{max-width:100%;padding-inline:3px;overflow:hidden;text-overflow:ellipsis}\n  .board.multi .field .unit:has(.split>:nth-child(3)) .meters{flex-direction:column;gap:1px}\n  .board.multi .field .unit:has(.split>:nth-child(3)) .meters .split{flex-wrap:nowrap}\n  .board.multi .field .unit:has(.split>:nth-child(3)) .meters .shield{position:absolute;right:3px;top:3px;padding:2px 3px}\n  .board.multi .field .unit:has(.split>:nth-child(3)) .unit-name{max-width:calc(100% - 39px);align-self:flex-start}\n  @container arena (max-height:133px){\n    .board.multi .field .unit{--tile:16px;gap:0;padding-block:1px}\n    .board.multi .field .unit .unit-top{gap:0}\n    .board.multi .field .unit-name{font-size:12px;padding-block:0}\n    .board.multi .field .unit .meters b{font-size:12px;padding-block:1px}\n    .board.multi .field .unit .meters .shield{padding-block:2px}\n    .board.multi .field .unit .unit-foot .hp{height:18px}\n    .board.multi .field .unit .unit-foot .statusbar{line-height:15px;font-size:11px}\n    .board.multi .field .unit .casts{margin-top:1px}\n    .board.multi .field .unit .unit-foot .badges{max-height:16px;bottom:calc(100% + 1px)}\n  }\n}\n\n/* Settlement keeps the same seats and a persistent action beside the\n   report. Only the list of moves scrolls for unusually long rounds. */\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px){\n  .board.resolving{--top:51%;grid-template-rows:var(--head) calc(var(--top) - var(--head)) minmax(0,1fr)}\n  .board.resolving.relay.multi{--top:46%}\n  .board.resolving .field .unit-name{min-height:0;padding-block:1px}\n  .board.resolving .impact-tally{gap:4px}\n  .board.resolving .impact-tally>*{font-size:14px;padding:4px 6px}\n  .board.resolving.multi .unit-name{grid-area:1/1/2/-1}\n  .board.resolving.multi .impact-tally{grid-area:2/2;flex-direction:column;flex-wrap:nowrap}\n  .board.resolving.multi .impact-tally>*{font-size:13px;padding:3px 4px;white-space:nowrap}\n  .board.resolving .resolve-content{\n    padding:8px 10px;display:grid;grid-template-columns:minmax(0,1fr) auto;\n    grid-template-rows:auto minmax(0,1fr);gap:6px 12px;background:#0c172a\n  }\n  .board.resolving .resolve-actions{grid-area:1/2/-1/3}\n  .board.resolving .resolve-actions button{font-size:15px;min-height:46px;min-width:110px;padding:6px 10px}\n  .board.resolving .impact-summary{\n    grid-area:1/1;justify-self:stretch;width:100%;max-height:100%;min-height:36px;\n    padding:6px 12px;justify-content:space-between;font-size:14px;gap:7px\n  }\n  .board.resolving .impact-summary>b{font-size:14px}\n  .board.resolving .resolve-moves{\n    grid-area:2/1;width:100%;max-width:none;max-height:100%;justify-self:stretch;\n    font-size:14px;gap:5px;padding:4px 10px;align-self:center\n  }\n  .board.resolving .resolve-moves p{gap:12px;grid-template-columns:5.5em minmax(0,1fr);align-items:baseline}\n  .board.resolving .resolve-moves small{text-align:left;font-size:13px}\n  .board.resolving.multi .resolve-moves p{grid-template-columns:auto minmax(0,1fr);gap:6px}\n  .board.resolving.relay .resolve-content{grid-template-rows:minmax(0,1fr);padding:6px 9px;gap:8px}\n  .board.resolving .relay-report{font-size:14px;max-height:100%}\n  .board.resolving .relay-report small{font-size:12px}\n  .board.resolving .relay-heading .text-btn{min-height:28px}\n  .board.resolving .relay-report :is(th,td){padding-block:2px}\n  .board.resolving .relay-pending{padding-block:4px}\n}\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:360px){\n  .board.resolving.relay.multi{--top:43%}\n  .board.resolving .resolve-actions button{min-width:98px;font-size:14px;padding-inline:6px}\n  .board.resolving .relay-report{font-size:13px;line-height:1.25}\n  .board.resolving .relay-report :is(th,td){padding-block:1px}\n  .board.resolving .relay-heading .text-btn{min-height:24px}\n  .board.resolving .impact-summary{font-size:13px}\n  .board.resolving .relay-pending{padding-block:3px}\n}\n\n/* Long-press comparison and hand search share the short viewport. */\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px){\n  .overlay{padding:max(6px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(6px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left))}\n  .dialog{max-height:calc(100dvh - 14px - env(safe-area-inset-top) - env(safe-area-inset-bottom))}\n  .dialog>header{padding:5px 12px}\n  .dialog>header h2{font-size:17px}\n  .dialog .dialog-scroll{padding:10px 14px}\n  dialog.card-detail{\n    width:min(780px,calc(100vw - 22px - env(safe-area-inset-left) - env(safe-area-inset-right)));\n    max-height:calc(100dvh - 16px - 2 * max(env(safe-area-inset-top),env(safe-area-inset-bottom)))\n  }\n  .card-detail .hand-insight{\n    display:flex;align-items:baseline;gap:2px 12px;flex-wrap:wrap;margin-bottom:6px;padding:6px 9px\n  }\n  .card-detail .hand-insight p{margin:0}\n  .card-detail p{font-size:14px;line-height:1.4;margin-bottom:7px}\n  .card-detail .card-meta{font-size:13px}\n  .card-detail .compare{gap:10px;margin-bottom:10px}\n  .card-detail .compare>div{max-width:none;min-width:0;gap:4px}\n  .card-detail .compare h3{font-size:15px}\n  .card-detail .compare h3 small{display:inline;margin-left:5px}\n  .card-detail .compare .card{\n    width:100%;aspect-ratio:auto;height:auto;padding:3px;align-self:stretch\n  }\n  .card-detail .compare .card-ink{\n    position:relative;inset:auto;display:grid;grid-template-columns:54px minmax(0,1fr) auto;\n    grid-template-rows:auto auto;gap:4px 8px;text-align:left;padding:7px\n  }\n  .card-detail .compare .card-ink>strong{height:auto;padding:0;justify-content:start;font-size:16px;white-space:normal}\n  .card-detail .compare .illustration{grid-area:1/1/3/2;height:54px;width:54px;border-width:2px}\n  .card-detail .compare .cost{z-index:3;top:-6px;left:-6px;width:26px;font-size:16px;border-width:1px;box-shadow:inset 0 0 0 1px #bcf3f3}\n  .card-detail .compare .star-price{top:40px;left:-4px;padding:2px;font-size:12px;border-width:1px}\n  .card-detail .compare .card-type{transform:none;margin:0;font-size:12px;padding:1px 5px;letter-spacing:0}\n  .card-detail .compare .desc{grid-area:2/2/3/-1;font-size:15px;line-height:1.35;padding:0;overflow-wrap:anywhere}\n  .card-detail .compare p{font-size:14px;text-align:left}\n  .dialog.pile-dialog{height:100%}\n  .pile-dialog .dialog-scroll{padding:0 12px 8px}\n  .pile-dialog .pile-tools{padding:6px 0}\n  .pile-tools nav{margin-bottom:6px}\n  .pile-tools button{min-height:34px;font-size:14px}\n  .pile-tools input{min-height:36px;padding:4px 9px}\n  .pile-tools>small{margin-top:2px;line-height:1.25;font-size:12px}\n  .pile-results:has(.hand-result){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}\n  .pile-results .hand-result{padding:7px 0;gap:8px;grid-template-columns:38px minmax(0,1fr) auto}\n  .pile-results .hand-result [data-act=\"locate\"]{padding:8px 10px}\n  .pile-results .hand-result small{display:inline;font-size:12px}\n}\n@media (orientation:landscape) and (min-width:541px) and (max-width:660px) and (max-height:510px){\n  .pile-tools nav button{flex-direction:row}\n  .pile-results .hand-result{gap:6px;grid-template-columns:31px minmax(0,1fr) auto}\n  .pile-results .hand-result [data-act=\"locate\"]{font-size:13px;padding:9px 6px}\n  .card-detail .compare .card-ink{column-gap:4px;grid-template-columns:43px minmax(0,1fr) auto}\n  .card-detail .compare .illustration{width:43px;height:43px}\n}\n\n/* A browser toolbar and a bottom gesture inset can leave under 280px.\n   Spend the extra width on the cards and keep all combat targets tappable. */\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:295px){\n  .board:not(.resolving){\n    --head:34px;--forecast:26px;--tray:clamp(98px,calc(var(--visible)*.4),111px)\n  }\n  .board .hud .tool{width:32px;height:32px}\n  .board .hud .gold-balance{padding-block:3px}\n  .board .playzone .actions.reservable .end{min-height:30px;font-size:14px}\n  .board .playzone .actions .reserve-btn{min-height:22px}\n  .board .playzone .actions :is(.pile-btn,.undo){min-height:21px}\n  .board .playzone .energy{width:32px;font-size:18px;border-width:2px}\n  .board .playzone .resources{gap:2px}\n  .board .playzone .hand{padding-block:6px}\n  .board .playzone .hand .card{min-width:137px}\n  .board .playzone .hand .card:has(.desc.long){min-width:191px}\n  .board .playzone .hand .card:has(.desc.very-long){min-width:216px}\n  .board .playzone .hand .card-ink .desc{line-height:1.12;padding-block:1px}\n  .board .prompt .forecast,.board .prompt>.instruction{font-size:13px}\n  .board .field .unit .unit-foot .debuffs{font-size:10px}\n}\n@media (orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px){\n  @container arena (max-height:104px){\n    .board:not(.multi) .field .unit .casts{\n      position:absolute;top:2px;right:1%;max-width:calc(var(--figure) - 8px);\n      --tile:15px;height:21px;padding:2px\n    }\n    .board:not(.multi) .field .right .unit .casts{right:auto;left:1%}\n    .board:not(.multi) .field .unit .unit-foot .hp{height:18px}\n    .board:not(.multi) .field .unit .unit-foot .statusbar{line-height:14px;font-size:11px}\n    .board:not(.multi) .field .unit:has(.casts:not(.empty-casts)) .unit-foot .badges{top:24px;justify-content:end}\n    .board:not(.multi) .field .right .unit:has(.casts:not(.empty-casts)) .unit-foot .badges{justify-content:start}\n    .board:not(.multi) .field .unit .cast-caption{top:100%;bottom:auto}\n    .board.multi:not(.resolving) .field .unit{\n      grid-template-columns:minmax(0,1fr) minmax(86px,62%);\n      grid-template-rows:18px 21px minmax(0,1fr) 19px\n    }\n    .board.multi:not(.resolving) .field .unit .unit-top{display:contents}\n    .board.multi:not(.resolving) .unit-name{grid-area:1/1/2/-1}\n    .board.multi:not(.resolving) .field .unit .meters{grid-area:2/2;flex-direction:row;gap:1px}\n    .board.multi:not(.resolving) .field .unit .model{grid-area:2/1/4/2}\n    .board.multi:not(.resolving) .field .unit .casts{grid-area:3/2;align-self:center;margin:0;height:19px;--tile:14px}\n    .board.multi:not(.resolving) .field .unit .unit-foot{\n      grid-area:4/1/5/-1;display:flex;flex-direction:row;gap:3px\n    }\n    .board.multi:not(.resolving) .field .unit .unit-foot .hp{flex:1;min-width:0}\n    .board.multi:not(.resolving) .field .unit .statusbar{width:auto;flex:none;max-width:42%}\n    .board.multi:not(.resolving) .field .unit .unit-foot .statusbar:has(strong) i{display:none}\n    .board.multi:not(.resolving) .field .unit .unit-foot .badges{right:auto;left:0;bottom:100%}\n    .board.multi:not(.resolving) .field .unit .unit-foot .debuffs{justify-content:start;bottom:100%}\n    .board.multi:not(.resolving) .field .unit:has(.debuffs) .unit-foot .badges{bottom:calc(100% + 16px)}\n    .board.multi:not(.resolving) .field .unit .meters:has(.split){grid-area:2/1/3/-1}\n    .board.multi:not(.resolving) .field .unit:has(.split) .model{grid-row:3/4}\n  }\n}\n";document.head.append(s)}
'use strict';
;
// core/data
// Stable keys are used in saves and by both the browser and the room server.
let schools = [
  { name:'烬刃', color:'#f17e67', style:'燃血 · 猛攻', perk:'每轮首次打出燃血牌，返还 1 能量。', tip:'先用燃血牌补足能量，再连出重击。生命越低，斩击越强。' },
  { name:'翠影', color:'#94ce7e', style:'中毒 · 连击', perk:'每轮打出第 3 张牌时抽 1 张牌。', tip:'毒会在命中当轮开始发作。用低费牌触发连击，逼对方持续防守。' },
  { name:'霆核', color:'#80bef9', style:'蓄电 · 爆发', perk:'每轮开始获得 1 电荷，上限 6。', tip:'积存电荷或将它转成护盾。电荷跨轮保留，放电会消耗全部电荷。' },
  { name:'魂灯', color:'#cca0fa', style:'招魂 · 收割', perk:'每轮开始获得 1 魂火，上限 6。', tip:'用魂火强化收割和治疗。带有消耗的牌离开本场牌组，释放时机很重要。' },
  { name:'狮盾', color:'#f5c56a', style:'格挡 · 反震', perk:'每轮最多保留 5 点剩余格挡。', tip:'先格挡再用盾击。反震能对每个命中你的对手造成一次直接反伤。' },
  { name:'星弦', color:'#f5a2cb', style:'预备 · 速射', perk:'每轮开始时多抽 1 张牌。', tip:'先出低费牌和抽牌技能，再打受出牌数加成的射击。用漏刻为下轮预备能量。' }
]
const formats = {
  duel:{label:'单挑', short:'1v1', teams:[0,1]},
  duo:{label:'组队', short:'2v2', teams:[0,0,1,1]},
  trio:{label:'三人混战', short:'3 人', teams:[0,1,2]},
  chaos:{label:'四人混战', short:'4 人', teams:[0,1,2,3]},
  siege:{label:'以一敌二', short:'1v2', teams:[0,1,1]},
  raid:{label:'以一敌三', short:'1v3', teams:[0,1,1,1]}
}
const modes = {
  echo:{label:'隔轮回响', icon:'echo', text:'上轮出招，本轮防守。首轮无来袭，剩余格挡可保留。', brief:'上轮攻击 · 本轮格挡'},
  clash:{label:'同步交锋', icon:'swords', text:'AI 先亮出本轮攻击和格挡，你再出牌应对。真人同时出牌，行动实时可见。攻防在本轮结算。',brief:'本轮攻防一起结算 · 点角色查看意图'},
  relay:{label:'轮流应战', icon:'cycle', text:'依次行动，在自己回合末承伤。先手首轮少 1 能量。',brief:'轮流出牌，在自己回合末承伤'}
}
// Free-for-all relay matches show each bot action in turn.
function relayBrawl(g){
  return g.rules.mode==='relay'&&(g.rules.format==='trio'||g.rules.format==='chaos')
}
const builds = {
  quick:{label:'原始起始牌组',text:'每位玩家使用所选角色的整套起始牌组，直接开战。'},
  draft:{label:'十轮三选一',text:'每轮选 1 张或跳过，跳过的轮次不补牌。十轮全跳时使用角色起始牌组。'},
  sealed:{label:'30 选 10',text:'从一次展示的 30 张候选牌里自由选择 10 张。'},
  open:{label:'自由组牌',text:'从角色和通用牌里挑 10 张。每种最多 2 张，牌池太小时放宽限制。'}
}
const levels=['轻松','标准','困难']
const paceRules={
  classic:{lifeScale:100,cap:0},
  long:{lifeScale:160,cap:0},
  safe:{lifeScale:130,cap:25}
}
const defaultRules={format:'duel',mode:'echo',scoreGoal:0,build:'quick',keepStarter:false,hp:64,useHp:true,bossScale:100,energy:3,draw:5,limit:10,clock:0,...paceRules.classic,focusGuard:false,reserve:false,boons:true,growth:false,upgraded:false,curses:0,journey:0,autoRoad:false,opportunities:false,sandbox:false}
const ruleValues = {
  focusGuard:[false,true],reserve:[false,true],
  format:Object.keys(formats),mode:Object.keys(modes),scoreGoal:[0,3,5],build:Object.keys(builds),keepStarter:[false,true],journey:[0,2,1],autoRoad:[true,false],opportunities:[false,true],sandbox:[false,true],
  hp:[48,64,80,100],useHp:[true,'arena',false],lifeScale:[100,130,160,200],bossScale:[85,100,115],energy:[3,4,5],draw:[4,5,6],limit:[6,10,15],clock:[0,30,60,90],cap:[0,25,40],boons:[true,false],growth:[false,true],upgraded:[true,false],curses:[0,1,2,3]
}
function normalizeRules(input={}) {
  return Object.fromEntries(Object.entries(ruleValues).map(([k,ok])=>[k,ok.includes(input?.[k])?input[k]:defaultRules[k]]))
}
const relics={
  whet:{name:'磨刀石',art:0,desc:'每轮打出的第一张攻击牌伤害 +4。'},
  heart:{name:'赤珀',art:5,desc:'立即提升 16 点生命上限，并回复 16 点。'},
  shroud:{name:'夜行衣',art:11,desc:'每轮开始获得 4 格挡。'},
  bell:{name:'蓄能环',art:14,desc:'每轮未用完的能量最多保留 1 点。'},
  lens:{name:'观星镜',art:33,desc:'每轮多抽 1 张牌。若本轮打出第 4 张，回复 3 点生命。'},
  briar:{name:'荆棘冠',art:27,desc:'每轮获得 3 反震。'},
  wing:{name:'疾风羽',art:9,desc:'每轮打出第 3 张牌时获得 1 能量。'},
  core:{name:'回生灯',art:18,desc:'每轮开始回复 3 点生命，已有中毒减少 2。'},
  tower:{name:'烽火台',art:26,desc:'每轮保留至多 8 点剩余格挡，和狮盾叠加。'}
}
const glossary=[
  ['意图','箭头指向目标，盾牌是本轮格挡。多人回响中，头顶「上轮」看本轮来袭，自己和队友的箭头看本轮出牌。'],
  ['格挡','每点格挡抵消 1 点攻击或滞留伤害，不能抵消毒伤。默认承伤后清空。'],
  ['中毒','命中当轮按层数造成毒伤，无视格挡。结算后减少 2 层，最多 24 层。'],
  ['虚弱','立即削弱目标尚未结算的攻击，每段减 25%，向下取整。叠层只延长时间。'],
  ['易伤','你随后打向同一目标的攻击每段增加 50%，向下取整。施加易伤的这一击不享受新增层数。'],
  ['脆弱','卡牌产生的自身格挡减少 25%，向下取整。每轮减少 1 层。'],
  ['敏捷','每点敏捷使每张产生自身格挡的牌多获得 1 格挡，最多额外叠 6 点。'],
  ['保留','在手中留到下一轮，占用手牌上限。固有牌优先放在开局抽牌堆顶部。虚无牌轮末仍在手中则移至消耗区。'],
  ['反震','本轮被正数攻击命中时，对每名攻击者各造成一次等量直接伤害。挡住攻击也可触发。'],
  ['力量','每点力量增加每段攻击 1 点伤害。降力立即削弱来袭，临时降力在回合结束时恢复。'],
  ['电荷 / 魂火','流派资源，可跨轮保留，各最多 6 点。放电或收割会用掉当前所有对应资源。'],
  ['援护','给其他存活队友格挡。没有其他存活队友时自动给自己。轮流应战中在受援者行动时结算。'],
  ['消耗','打出后移出本场循环。手牌上限 10 张，轮末弃置手牌，抽空时洗回弃牌。'],
  ['燃血','直接支付生命，不能以此让自己倒下。只触发烬刃每轮第一次燃血返能。'],
  ['疲劳','第 10 轮起，轮末全员直接失去 2、4、6…点生命，逐轮递增。反震、疲劳和燃血均不受承伤上限限制。']
]
let cards={}
function add(key,name,cost,art,props,note) {
  const target=props.aid?'ally':props.all?'all':(props.hit||props.venom||props.weak)?'enemy':'self'
  const type=props.hit?'攻击':props.power?'能力':props.aid?'援护':'技巧'
  const desc=note??[
    props.pay&&('燃血 '+props.pay), props.hit&&('造成 '+props.hit+' 伤害'),
    props.guard&&('获得 '+props.guard+' 格挡'),props.venom&&('施加 '+props.venom+' 中毒'),
    props.weak&&'施加虚弱',props.thorns&&('获得 '+props.thorns+' 反震'),
    props.heal&&('回复 '+props.heal+' 生命'),props.draw&&('抽 '+props.draw+' 张牌'),
    props.power&&('获得 '+props.power+' 力量'),props.energy&&('获得 '+props.energy+' 能量'),
    props.next&&('下轮能量 +'+props.next),props.exile&&'消耗'
  ].filter(Boolean).join('，')+'。'
  cards[key]={id:key,name,cost,art,target,type,desc,soloHit:props.all?3:0,...props}
}
// A school uses its first eight designs in the default deck, with two copies of its first two cards.
add('a0','斜焰',1,0,{hit:9})
add('a1','淬火',1,1,{guard:10})
add('a2','灼刃',1,2,{hit:10,pay:2})
add('a3','破门',2,3,{hit:16,weak:true})
add('a4','陨铁',2,4,{hit:18})
add('a5','沸血',1,5,{pay:2,guard:8,draw:1})
add('a6','余烬斩',1,0,{hit:6,mod:'rage'},'造成 6 伤害。每损失 12 点生命，伤害 +2。')
add('a7','烈风',1,2,{hit:5,all:true},'对所有敌人造成 5 伤害。只有一名敌人时再加 3。')
add('a8','锻骨',1,5,{power:2,pay:3,exile:true})
add('a9','火山口',3,4,{hit:21,pay:4,all:true},'燃血 4。对所有敌人造成 21 伤害，单敌再加 3。')
add('b0','青切',1,6,{hit:7,venom:1})
add('b1','叶隙',1,9,{guard:7,draw:1})
add('b2','蛇涎',1,7,{venom:4})
add('b3','噬痕',1,8,{hit:7,mod:'toxic'},'造成 7 伤害。若目标已中毒或本轮已被你施毒，追加 5。')
add('b4','飞针',0,10,{hit:4})
add('b5','匿迹',1,11,{guard:10})
add('b6','刃雨',2,10,{hit:12,mod:'chain'},'造成 12 伤害。此前每打出一张牌，伤害 +3。')
add('b7','青雾',1,9,{hit:4,weak:true,venom:2})
add('b8','连环毒',2,7,{hit:5,venom:4,all:true},'对所有敌人造成 5 伤害并施加 4 中毒，单敌伤害 +3。')
add('b9','蛇蜕',0,11,{guard:4,draw:2,exile:true})
add('c0','电芒',1,12,{hit:8,charge:1},'造成 8 伤害，获得 1 电荷。')
add('c1','磁障',1,15,{guard:8,charge:1},'获得 8 格挡和 1 电荷。')
add('c2','电容',0,13,{charge:2,guard:3},'获得 2 电荷和 3 格挡。')
add('c3','极光束',2,16,{hit:12,mod:'zap'},'放电。造成 12 伤害，每点电荷追加 3。')
add('c4','线圈',1,14,{guard:5,draw:1,charge:2},'获得 5 格挡、2 电荷，抽 1 张牌。')
add('c5','导流拳',1,17,{hit:7,mod:'field'},'造成 7 伤害，每点电荷追加 1。保留电荷。')
add('c6','雷幕',2,12,{hit:10,all:true,charge:2},'对所有敌人造成 10 伤害，获得 2 电荷。单敌伤害 +3。')
add('c7','偏转',1,15,{guard:7,mod:'flux'},'获得 7 格挡，每点电荷再加 1。保留电荷。')
add('c8','过载',0,14,{draw:1,mod:'recycle',exile:true},'放电。每 2 电荷获得 1 能量，抽 1 张牌。消耗。')
add('c9','脉冲',1,13,{hit:4,mod:'zap',draw:1},'放电。造成 4 伤害，每点电荷追加 3。抽 1 张牌。')
add('d0','鬼焰',1,18,{hit:7,soul:1},'造成 7 伤害，获得 1 魂火。')
add('d1','骨罩',1,19,{guard:8,soul:1},'获得 8 格挡和 1 魂火。')
add('d2','收割',2,20,{hit:13,mod:'reap'},'用尽魂火。造成 13 伤害，每点魂火追加 2 并回复 1 生命。')
add('d3','招魂',0,18,{soul:2,guard:2},'获得 2 魂火和 2 格挡。')
add('d4','夜袭',1,21,{hit:5,heal:4})
add('d5','缚魂',1,22,{hit:5,weak:true,soul:1},'造成 5 伤害并施加虚弱，获得 1 魂火。')
add('d6','幽典',1,23,{guard:7,draw:2})
add('d7','寒镰',1,20,{hit:6,mod:'spirit'},'造成 6 伤害，每点魂火追加 1。保留魂火。')
add('d8','夜宴',2,21,{hit:10,all:true,heal:4},'回复 4 生命。对所有敌人造成 10 伤害，单敌伤害 +3。')
add('d9','还愿',1,23,{guard:10,heal:7,exile:true})
add('e0','槌击',1,25,{hit:7,guard:1})
add('e1','狮卫',1,24,{guard:10})
add('e2','城墙',2,26,{guard:16,thorns:4})
add('e3','棘甲',1,27,{guard:5,thorns:4})
add('e4','盾震',1,24,{hit:5,mod:'bash'},'造成 5 伤害，再加当前自身格挡的一半，最多追加 10。')
add('e5','雄狮吼',1,29,{hit:6,weak:true})
add('e6','日耀',2,28,{hit:12,guard:6})
add('e7','并肩',1,26,{guard:4,aid:6},'自身获得 4 格挡，援护 6 格挡。')
add('e8','金钟',0,28,{guard:7,exile:true})
add('e9','攻城锤',3,25,{hit:21,weak:true,guard:5})
add('f0','弦月',1,30,{hit:7,draw:1})
add('f1','晶幕',1,33,{guard:8})
add('f2','坠星',1,31,{hit:6,mod:'chain',growth:2},'造成 6 伤害。此前每打出一张牌，伤害 +2。')
add('f3','漏刻',1,32,{guard:4,next:1})
add('f4','随风箭',0,34,{hit:3})
add('f5','星涡',0,35,{draw:2,exile:true})
add('f6','穿云',2,34,{hit:15,draw:1})
add('f7','星轨',1,35,{guard:6,mod:'dance',growth:2},'获得 6 格挡。此前每打出一张牌，格挡 +2。')
add('f8','繁星',2,31,{hit:9,all:true,mod:'chain'},'对所有敌人造成 9 伤害，每张已出牌再加 3，单敌再加 3。')
add('f9','月蚀',2,30,{hit:12,weak:true,draw:2})

add('n0','重劈',2,0,{hit:17})
add('n1','步步为营',1,1,{guard:8,next:1,exile:true})
add('n2','拔刀',1,2,{hit:8,draw:1})
add('n3','护送',1,24,{aid:10,draw:1},'援护 10 格挡。抽 1 张牌。')
add('n4','雨露',1,9,{clean:true,guard:8},'移除自身现有中毒与虚弱，获得 8 格挡。')
add('n5','尖刺',0,27,{thorns:4})
add('n6','战地包扎',1,5,{guard:4,heal:7,exile:true})
add('n7','碎岩',2,3,{hit:15,weak:true})
add('n8','引线',0,12,{energy:1,exile:true})
add('n9','飓风',2,35,{hit:13,all:true},'对所有敌人造成 13 伤害。只有一名敌人时再加 3。')
add('na','鼓舞',1,29,{power:2,exile:true})
add('nb','寸劲',0,17,{hit:3,guard:2})
const suits='abcdefn'
const sampleKeys=i=>Object.keys(cards).filter(k=>k[0]===suits[i])
const traits=['blood','combo','charge','soul','retain','draw']
for(const [i,s] of schools.entries()){
  const keys=sampleKeys(i)
  s.pool=keys
  s.trait=traits[i]
  s.deck=[...keys.slice(0,8),...keys.slice(0,2)]
  s.art=i
}
const demo={name:'原创示例',schools,cards,neutral:sampleKeys(6),sample:true}
// Only the presentation selects a global catalog. The game engine always reads
// its own, so concurrent rooms can use different card sets safely.
let activePack=demo
function displayPack(pack){
  activePack=pack
  schools=pack.schools
  cards=pack.cards
}
function family(i,pack=activePack){return i===pack.schools.length?pack.neutral:pack.schools[i]?.pool||[]}
function starter(i,pack=activePack){return pack.schools[i].deck.slice()}
function startingDeck(r,pack,i){
  const deck=starter(i,pack)
  return r.upgraded&&pack.handbook?deck.map(id=>pack.cards[id].upgrade):deck
}
function keepsStarter(r,pack){
  return r.build==='quick'||!!(r.keepStarter&&pack.handbook)
}
// The review screen and referee use the same list before starting curses.
function draftDeck(r,pack,p){
  if(r.build==='quick')return p.deck
  const skippedAll=r.build==='draft'&&p.picks.length===10&&!p.deck.length
  return skippedAll||keepsStarter(r,pack)?startingDeck(r,pack,p.school).concat(p.deck):p.deck
}
function gamePack(g){return g.catalog||demo}
// Optional PvP handicap. Explicitly limited to duels with starter decks.
// Skill costs, decks and card values are always taken from the same catalog.
const arenaHealth={
  echo:{iron:79,silent:83,regent:65,necro:83,defect:68,fool:70},
  clash:{iron:77,silent:84,regent:65,necro:86,defect:68,fool:69},
  relay:{iron:79,silent:83,regent:64,necro:84,defect:68,fool:70}
}
function arenaAvailable(r,pack){
  return !!pack.handbook&&r.format==='duel'&&r.build==='quick'
}
function baseHp(r,pack,school){
  // Scale the chosen health source once, before the 1vN seat bonus.
  return Math.round(unscaledHp(r,pack,school)*(r.lifeScale??100)/100)
}
function unscaledHp(r,pack,school){
  if(!r.useHp)return r.hp
  if(r.useHp==='arena'&&arenaAvailable(r,pack))return arenaHealth[r.mode]?.[pack.schools[school]?.role]||r.hp
  if(pack.sample&&r.format==='duel'&&r.build==='quick'){
    const delta={echo:[2,4,-2,2,-4,-1],clash:[-9,-1,-4,1,11,3],relay:[-3,0,0,4,-1,-1]}
    return r.hp+(delta[r.mode][school]||0)
  }
  return pack.schools[school]?.hp||r.hp
}
// [solo life multiplier, starting strength]. A solo player's role matters
// because strength scales repeated attacks but does not amplify orb pulses.
const soloStarters={
  echo:[
    {iron:[1.86,3],silent:[2.10,4],regent:[1.93,2],necro:[1.88,7],defect:[1.97,6],fool:[2.04,3]},
    {iron:[2.90,4],silent:[3.03,7],regent:[3.14,3],necro:[3.14,10],defect:[3.25,9],fool:[3.10,5]}],
  clash:[
    {iron:[1.96,1],silent:[1.82,4],regent:[1.80,1],necro:[1.85,6],defect:[1.84,5],fool:[1.73,2]},
    {iron:[2.64,2],silent:[2.89,6],regent:[2.54,2],necro:[2.86,9],defect:[2.73,9],fool:[2.69,4]}],
  relay:[
    {iron:[2.65,1],silent:[2.71,3],regent:[2.56,1],necro:[2.59,5],defect:[2.57,4],fool:[2.44,2]},
    {iron:[3.35,3],silent:[3.54,7],regent:[3.42,3],necro:[3.72,9],defect:[3.57,9],fool:[3.44,5]}]
}
function soloBonus(r,pack,school){
  if(!['siege','raid'].includes(r.format))return null
  const i=Number(r.format==='raid')
  const role=pack?.handbook&&r.build==='quick'&&r.useHp&&pack.schools[school]?.role
  const [factor,power]=soloStarters[r.mode][i][role]||[
    {echo:[1.58,2.39],clash:[1.8,2.42],relay:[2.08,2.80]}[r.mode][i],(r.mode==='echo'?4:3)+2*i]
  return {mult:Math.round(factor*(r.bossScale??100))/100,energy:1+i,power,dex:2+i}
}
function secondGuard(r,pack,boss=false,position=1){
  if(pack.handbook&&r.build==='quick'){
    if(r.format==='duel')return r.useHp==='arena'?8:7
    if(r.format==='duo')return position===2?15:25
    if(r.format==='trio'||r.format==='chaos')return 16
  }
  if(r.format==='duel')return pack.sample?17:11
  if(r.format==='siege')return boss?10:22
  if(r.format==='raid')return boss?8:24
  return r.format==='duo'?18:22
}
const defaultSeats=[0,1,2,4]
function seatName(i){return ['赤羽','青松','远山','白昼'][i]}

;
// core/heroes
// Mechanics from the supplied character handbook. Run-scoped resources are
// local to a single PvP match. Game snapshots contain data, never functions.
const heroProfiles=[
  ['iron','铁甲战士',80,'#ed7664',0,'燃烧之血','战斗结束时，若仍存活，回复 6 生命。','先出痛击再打击，同一轮后续攻击就能享受易伤。'],
  ['silent','静默猎手',70,'#94ce7e',1,'蛇之戒指','首轮额外抽 2 张牌。','用生存者挡伤害，丢掉不需要的牌。主动弃牌能触发奇巧。'],
  ['regent','储君',75,'#ffbd5b',2,'天赋君权','开战获得 3 辉星，辉星可跨轮保留。','星形费用消耗辉星。陨星不花普通能量，崇拜可补充辉星。'],
  ['necro','亡灵契约师',66,'#d5a2ff',3,'缚魂命匣','每轮开始召唤 1 点奥斯提。','奥斯提替你承受穿透格挡的攻击。先用护卫增加其生命，再用出击。'],
  ['defect','故障机器人',75,'#80bef9',4,'破损核心','开战生成 1 颗闪电球，初始有 3 个球位。','球位满时自动激发最早的球。闪电轮末打 3，激发打 8。'],
  ['fool','愚者',77,'#efa6cc',5,'歌曲之弓','测试分支 · 开战获得 6 瞄准和 1 支箭。','瞄准强化下支箭。射中后再命中该敌人 3 次或击倒他，就能取回箭。']
].map(([role,name,hp,color,art,relic,passive,tip])=>({role,name,hp,color,art,relic,perk:relic+' · '+passive,tip,trait:'none',style:role==='fool'?'测试分支':'主分支'}))

const orbNames={lightning:'闪电',frost:'冰霜',dark:'黑暗',plasma:'等离子',glass:'玻璃'}
const newOrb=type=>({type,value:type==='dark'?6:type==='glass'?4:0})
function heroState(role,seed){
  return {role,stars:role==='regent'?3:0,forge:0,osty:0,ostyMax:0,doom:0,
    slots:role==='defect'?3:0,orbs:role==='defect'?[newOrb('lightning')]:[],focus:0,
    arrows:role==='fool'?1:0,aim:role==='fool'?6:0,stuck:[],melody:'',stretch:0,
    powers:{},counters:{},round:{},next:{},requests:[],gold:99,plated:0,vigor:0,buffer:0,intangible:0,amplify:0,noBlock:0,rng:(seed^0xad30f712)>>>0}
}
function copyKit(k){
  return {...k,orbs:k.orbs.map(o=>({...o})),stuck:k.stuck.map(a=>({...a})),
    powers:{...k.powers},counters:{...k.counters},round:{...k.round},next:{...k.next},requests:k.requests.slice()}
}
function summon(k,n){
  if(n>0){
    if(!k.osty)k.ostyMax=0
    k.osty+=n;k.ostyMax+=n
  }
}
function prepareKit(p,round){
  const k=p.kit
  const previous=k.round
  k.round={};k.melody=''
  for(const id of p.hand){
    const key='snecko'+id
    if(previous[key]!=null)k.round[key]=previous[key]
  }
  if(k.role==='necro')summon(k,1)
  for(const o of k.orbs)if(o.type==='plasma')p.energy++
  const extra=(round===1&&k.role==='silent'?2:0)+(k.next.draw||0)
  return extra
}
function kitReason(p,c){
  const k=p.kit
  if(!k)return ''
  if((c.starCost||0)>k.stars)return '辉星不足'
  if(c.osty&&!k.osty)return '先召唤奥斯提'
  if(c.shoot&&!k.arrows&&!k.powers.火力掩护)return '目前没有箭，命中插着箭的对手可取回'
  if((c.evoke||c.evokeX)&&!k.orbs.length&&!c.channel)return '球位为空，先生成充能球'
  if(c.retrieve&&!k.stuck.length)return '没有可取回的箭'
  return ''
}
function kitDiscount(p,c){
  if(!p.kit)return c.cost
  if(p.kit.powers.腐化&&c.type==='技能')return 0
  const cost=p.kit.round['snecko'+c.id]??c.cost
  if(c.finale)return Math.max(0,cost-p.kit.melody.length*2)
  return c.xCost?p.energy:cost
}
function kitHit(p,c){
  const k=p.kit
  if(!k)return 0
  return (c.osty==='current'?k.osty:c.osty==='max'?k.ostyMax:0)+(c.shoot?k.aim*(c.aimMult||1):0)+
    (c.sword?k.forge:0)+(c.shiv?k.powers.精准||0:0)+(c.grow?k.counters[c.code]||0:0)
}
function orderBonus(p,to){
  return !!p.kit&&p.moves.some(m=>m.to===to&&m.vulnerable)
}
function dislodge(k,id,hits,order=Infinity){
  for(const a of k.stuck)if(a.to===id&&(a.after==null||order>a.after))a.left-=hits
  if(k.stuck.some(a=>a.left<=0)){
    k.arrows+=k.stuck.filter(a=>a.left<=0).length
    k.stuck=k.stuck.filter(a=>a.left>0)
  }
}
function revealedFoe(g,t){
  return g.rules.mode==='echo'?g.undo?.[t.id]?.[0]||t:t
}
function chooseFoe(g,p,weakest=false){
  const list=g.players.filter(t=>p.team!==t.team&&t.hp>0).map(t=>revealedFoe(g,t))
  if(!list.length)return null
  if(weakest)return list.reduce((a,b)=>a.hp<=b.hp?a:b)
  // Target rolls are independent of hidden draws and restorable on undo.
  p.kit.rng=(Math.imul(p.kit.rng,1664525)+1013904223)>>>0
  return list[Math.floor(p.kit.rng/4294967296*list.length)]
}
function spell(g,p,n,kind='lightning'){
  if(n<=0||p.moves.length>=192)return
  const victims=kind==='glass'?g.players.filter(t=>p.team!==t.team&&t.hp>0):[chooseFoe(g,p,kind==='dark')]
  for(const t of victims)if(t){
    p.moves.push({from:p.id,to:t.id,dmg:n,times:1,pure:true,orb:kind})
  }
}
function orbValue(k,o,evoked=false){
  switch(o.type){
    case 'lightning':return Math.max(0,(evoked?8:3)+k.focus)
    case 'frost':return Math.max(0,(evoked?5:2)+k.focus)
    case 'plasma':return evoked?2:1
    case 'dark':return evoked?o.value:Math.max(0,6+k.focus)
    case 'glass':return Math.max(0,o.value+k.focus)*(evoked?2:1)
  }
  return 0
}
function pulse(g,p,o,evoked=false,onFrost){
  const n=orbValue(p.kit,o,evoked)
  if(o.type==='plasma'){if(evoked)p.energy+=n}
  else if(o.type==='frost'){
    if(onFrost)onFrost(n)
    else p.guard+=n
  }
  else if(o.type==='dark'&&!evoked)o.value+=n
  else{
    if(evoked&&o.type==='lightning'&&p.kit.powers.雷霆){
      const target=chooseFoe(g,p)
      if(target&&p.moves.length<191){
        for(const amount of [n,p.kit.powers.雷霆])if(amount>0)
          p.moves.push({from:p.id,to:target.id,dmg:amount,times:1,pure:true,orb:'lightning'})
      }
    }else spell(g,p,n,o.type)
    if(o.type==='glass'&&!evoked)o.value=Math.max(0,o.value-1)
  }
}
function evoke(g,p,times=1,onFrost){
  const o=p.kit.orbs.shift()
  if(o)for(let i=0;i<times;i++)pulse(g,p,o,true,onFrost)
}
function channel(g,p,type,n=1,onFrost){
  const k=p.kit
  if(k.slots<1)return
  for(let i=0;i<n;i++){
    if(k.orbs.length>=k.slots)evoke(g,p,1,onFrost)
    k.orbs.push(newOrb(type))
    k.round.channels=(k.round.channels||0)+1
    k.counters[type]=(k.counters[type]||0)+1
  }
}
function frostAtEnd(k,gain){
  let total=0
  for(const [i,o] of k.orbs.entries())if(o.type==='frost'){
    total+=gain(orbValue(k,o))
    if(k.orbs.length-i<=(k.powers.吞噬暗影||0))total+=gain(orbValue(k,o,true))
  }
  return total
}
function passiveGuard(p){
  if(!p.kit||p.lock)return 0
  return frostAtEnd(p.kit,n=>n)
}
function pendingFrostAid(p){
  const k=p.kit
  if(!k||p.lock||!p.hp||(!k.round.shareFrost&&!k.powers.希望灯塔))return 0
  const share=value=>(k.round.shareFrost?value:0)+(k.powers.希望灯塔?Math.floor(value/2):0)
  return frostAtEnd(k,n=>share(n*(k.round.doubleGuard?2:1)))
}
function guardPet(p,damage,guard){
  return Math.min(p.kit?.osty||0,Math.max(0,damage-guard))
}
function finishKit(g,p,onFrost){
  for(const orb of p.kit.orbs)pulse(g,p,orb,false,onFrost)
}
function kitBadges(k){
  if(!k)return []
  const labels=[]
  if(k.wuppy)labels.push('瓦皮 '+k.wuppy)
  if(k.role==='regent'||k.stars)labels.push('★ '+k.stars)
  if(k.forge)labels.push('铸 '+k.forge)
  if(k.role==='necro'||k.osty)labels.push('奥斯提 '+k.osty)
  if(k.doom)labels.push('灾厄 '+k.doom)
  if(k.role==='defect'&&!k.slots)labels.push('无球位')
  if(k.focus)labels.push('集中 '+k.focus)
  if(k.role==='fool'||k.arrows||k.stuck.length)labels.push('箭 '+k.arrows+(k.aim?' · 瞄 '+k.aim:''))
  if(k.melody)labels.push(k.melody)
  if(k.stretch)labels.push('拉伸 '+k.stretch)
  if(k.vigor)labels.push('活力 '+k.vigor)
  if(k.intangible)labels.push('无实体 '+k.intangible)
  if(k.buffer)labels.push('缓冲 '+k.buffer)
  if(k.plated)labels.push('覆甲 '+k.plated)
  if(k.noBlock)labels.push('禁挡 '+k.noBlock)
  return labels
}

;
// core/encounters
// Source IDs match the supplied public beta v0.115.0 events and ancients.
// This is a data-only menu. The match referee expands targets, rolls rewards
// and verifies each choice. Nothing here uses a local random stream.
const oldCards=[
  'CALTROPS','CLASH','DISTRACTION','DUAL_WIELD','ENTRENCH',
  'HELLO_WORLD','OUTMANEUVER','REBOUND','RIP_AND_TEAR','STACK'
]

// Indexed in the same order as roster.schools. The tooth inherits upgrades,
// while the tome always grants the upgraded power without taking a card.
const toothCards=[
  ['BASH','BREAK'],['NEUTRALIZE','SUPPRESS'],['FALLING_STAR','METEOR_SHOWER'],
  ['UNLEASH','PROTECTOR'],['DUALCAST','QUADCAST'],['FOOLISH_SHOT','DIVINE_SHOT']
]
const tomeCards=[
  'CORRUPTION+','WRAITH_FORM+','THE_SEALED_THRONE+',
  'FORBIDDEN_GRIMOIRE+','BIASED_COGNITION+','LOST_LUTE+'
]

// All of these are excluded from the regular shop. Only the nine priced
// counterfeits can be offered for sale, and only by the fake merchant.
const eventGood=(name,art,text,props)=>({name,art,text:'对战改编 · '+text,event:true,...props})
const imitation=(name,art,price,text,props)=>eventGood(name,art,text,{fake:true,price,...props})
const encounterGoods={
  WUPPY:eventGood('瓦皮',29,'用自己的生命替你承受攻击伤害。救助方式决定初始生命为 60 或 30。'),
  BING_BONG:eventGood('宾邦',33,'每当一张牌永久加入牌组，额外加入一张同名牌。额外的牌不会再次触发。'),
  MR_STRUGGLES:eventGood('抱抱先生',3,'每轮开始时，对每名敌人造成等同于当前轮数的伤害。'),
  DAUGHTER_OF_THE_WIND:eventGood('风的女儿',9,'每打出一张攻击牌，获得 1 格挡。'),
  THUMBSCREW:eventGood('拇指夹',14,'多段攻击牌额外命中一次。'),
  TORMENTOUS_COLLAR:eventGood('苦痛项圈',27,'取得后的下一轮开始时，给予所有敌人 2 层虚弱。'),
  OBSIDIAN_VICE:eventGood('黑曜石钳子',22,'回合末每剩一张手牌，对一名随机敌人造成 1 点伤害。'),
  FORGOTTEN_SOUL:eventGood('遗忘之魂',18,'每消耗一张牌，对一名随机敌人造成 1 点伤害。'),
  CHOSEN_CHEESE:eventGood('天选芝士',28,'每轮结束时，生命上限增加 1。'),
  FOUL_POTION:eventGood('污浊药水',7,'战斗中使敌我全体各受 12 点伤害。投向普通商人获得 100 金币，投向假商人发起挑战。',{potion:true,foul:true}),
  FAKE_MERCHANTS_RUG:eventGood('商人的地毯？？？',23,'击败假商人的纪念品，没有战斗效果。'),
  FAKE_VENERABLE_TEA_SET:imitation('古茶具套装？？？',4,55,'到访火堆后，下一轮多 1 能量。'),
  FAKE_ORICHALCUM:imitation('奥利哈钢？？？',15,65,'回合末若格挡为 0，获得 3 格挡。'),
  FAKE_BLOOD_VIAL:imitation('小血瓶？？？',5,10,'取得后的下一轮开始时，回复 1 生命。'),
  FAKE_HAPPY_FLOWER:imitation('开心小花？？？',9,60,'取得后每 5 轮多 1 能量。'),
  FAKE_SNECKO_EYE:imitation('异蛇之眼？？？',8,20,'取得后的下一轮开始时陷入混乱。'),
  FAKE_STRIKE_DUMMY:imitation('打击木偶？？？',0,75,'名称含有「打击」的牌伤害增加 1。'),
  FAKE_LEES_WAFFLE:imitation('李家华夫饼？？？',28,45,'立即回复生命上限的 10%。',{healRatio:0.1}),
  FAKE_MANGO:imitation('芒果？？？',30,55,'生命上限和当前生命各增加 3。',{max:3}),
  FAKE_ANCHOR:imitation('锚？？？',1,20,'取得后的下一轮开始时，获得 4 格挡。',{guard:4})
}

const encounters=[
  // The eight ancient encounters keep the identity and cost of each card
  // blessing. Run-long alternatives are abbreviated for a single duel.
  {id:'NEOW',name:'涅奥',act:1,ancient:true,
    text:'复生之母摊开手掌。金色的珍珠旁，一把小尺正指向远处的问号房。',
    options:[
      {label:'涅奥的苦痛',text:'获得一张涅奥之怒。',add:['NEOWS_FURY']},
      {label:'寻龙尺',text:'获得任务牌探寻。此后进入 4 间问号房，探寻变为富足。',add:['DOWSING']},
      {label:'金色珍珠',text:'获得 150 金币。',gold:150}
    ]},
  {id:'OROBAS',name:'欧洛巴斯',act:2,ancient:true,
    text:'虹光掠过你的牌组，一张熟悉的牌映出了另一种模样。',
    options:[
      {label:'古老牙齿',text:'用指定初始牌换取本角色的先古牌，保留升级。',special:'tooth'},
      {label:'沙堡',text:'对战改编 · 自选至多 2 张牌升级。',special:'upgrade',limit:2},
      {label:'棱彩宝石',text:'对战改编 · 获得 1 张随机无色牌，下轮多 1 能量。',special:'colorless',energy:1}
    ]},
  {id:'PAEL',name:'佩尔',act:2,ancient:true,
    text:'融化的巨龙抖了抖翅膀，龙角落在脚边，爪尖划过你的盾牌。',
    options:[
      {label:'佩尔之角',text:'获得两张放松。',add:['RELAX','RELAX']},
      {label:'佩尔之血',text:'对战改编 · 下轮多抽 2 张牌。',draw:2},
      {label:'佩尔之爪',text:'对战改编 · 本场获得 1 敏捷。',dex:1}
    ]},
  {id:'TEZCATARA',name:'特兹卡塔拉',act:2,ancient:true,
    text:'炉边飘来可可的香气。翻开故事书，书页里藏着一团跳动的火。',
    options:[
      {label:'故事书',text:'获得一张至亮之焰。每次使用都会失去 2 点生命上限。',add:['BRIGHTEST_FLAME']},
      {label:'烫嘴可可',text:'对战改编 · 下轮多 2 能量。',energy:2},
      {label:'玩具盒',text:'对战改编 · 获得 1 件随机遗物。',special:'relic'}
    ]},
  {id:'DARV',name:'达弗',act:2,acts:[2,3],ancient:true,
    text:'对战改编 · 囤积者每次都会带上尘封魔典，连同另外两件宝物一起供你挑选。',
    options:[
      {label:'尘封魔典',text:'获得本角色的先古能力牌，已升级。',special:'tome'},
      {label:'空鸟笼',text:'自选移除至多 2 张牌。',special:'remove',limit:2},
      {label:'召唤铃铛',text:'对战改编 · 获得 1 件随机遗物，加入无法移除的「铃铛的诅咒」。',special:'relic',add:['CURSE_OF_THE_BELL']}
    ]},
  {id:'NONUPEIPE',name:'诺奴佩普',act:3,ancient:true,
    text:'头冠与果实悬在半空，珠宝盒里却只放了一张牌。',
    options:[
      {label:'珠宝盒',text:'获得一张神化。',add:['APOTHEOSIS']},
      {label:'钻石头冠',text:'对战改编 · 下轮额外获得 20 格挡。',guard:20},
      {label:'布质果实',text:'对战改编 · 生命上限和当前生命各增加 16。',max:16}
    ]},
  {id:'TANX',name:'坦克斯',act:3,ancient:true,
    text:'嵌合兽之王把利爪按上牌堆，又朝你晃了晃手里的哨子。',
    options:[
      {label:'利爪',text:'选择至多 6 张非永恒牌，变为撕咬并保留升级。',special:'maul'},
      {label:'坦克斯的哨子',text:'获得一张吹哨。',add:['WHISTLE']},
      {label:'钗',text:'对战改编 · 下轮额外获得 14 格挡。',guard:14}
    ]},
  {id:'VAKUU',name:'瓦库',act:3,ancient:true,
    text:'对战改编 · 恶魔这次同时带来斗篷和原初之爪。仔细听清它索要的代价。',
    options:[
      {label:'卓越斗篷',text:'获得 3 张灵体，另加入 2 张随机诅咒。',add:['APPARITION','APPARITION','APPARITION'],special:'curses'},
      {label:'原初之爪',text:'失去 9 点生命上限，获得 3 张许愿。',max:-9,add:['WISH','WISH','WISH']},
      {label:'小提琴',text:'对战改编 · 下轮多抽 2 张牌。',draw:2}
    ]},

  // These ten routes account for the 23 non-ancient event cards. The two
  // bird attacks are created in the rest-site chain, never in the nest.
  {id:'BYRDONIS_NEST',name:'多尼斯异鸟巢',act:1,featured:true,
    text:'枝叶间躺着一颗温热的蛋。你听到蛋壳里传来细小的啄击声。',
    options:[
      {label:'带走这颗蛋',text:'获得多尼斯异鸟蛋。到火堆孵化成异鸟扑击，累计打出 6 次后再到火堆进化。',add:['BYRDONIS_EGG']},
      {label:'吃掉这颗蛋',text:'生命上限和当前生命各增加 7，放弃孵化。',max:7}
    ]},
  {id:'WOOD_CARVINGS',name:'木雕',act:1,featured:true,
    text:'木匠请你给他一张初始牌。你指向桌上的哪件木雕，他就照着刻。',
    options:[
      {label:'鸟',text:'把 1 张自选初始牌变为啄击。',special:'carve',into:'PECK'},
      {label:'圆环',text:'把 1 张自选初始牌变为坚韧之环。',special:'carve',into:'TORIC_TOUGHNESS'}
    ]},
  {id:'ENDLESS_CONVEYOR',name:'无尽传送带',act:1,minGold:120,featured:true,
    text:'对战改编 · 五道菜打包结算。第五份才有海洋混混沙拉，套餐中一份金色异鱼免费，还赠 75 金币。',
    options:[
      {label:'吃到第五份',text:'四份餐费合计 160，抵扣赠金后付 85 金币。获得疯狂进食。',gold:-85,add:['FEEDING_FRENZY']},
      {label:'炸鳗鱼',text:'付 40 金币，获得 1 张随机无色牌。',gold:-40,special:'colorless'},
      {label:'蚌肉卷',text:'付 40 金币，回复 10 生命。',gold:-40,heal:10}
    ]},
  {id:'TRASH_HEAP',name:'垃圾堆',act:1,featured:true,
    text:'污泥下闪着旧时代的金属光泽。几张旧牌夹在散落的硬币之间。',
    options:[
      {label:'随便拿点垃圾',text:'获得 100 金币，并从 10 张旧日牌中随机取得 1 张。',gold:100,special:'trash'},
      {label:'扎进垃圾堆',text:'对战改编 · 失去 8 生命，获得 1 件随机对战遗物。',hp:-8,special:'relic'}
    ]},
  {id:'WATERFALL_OF_OBVIOUS_SECRETS',name:'明显有秘密的瀑布',act:1,featured:true,
    text:'穿过水帘，一名看守紧紧抱着怀里的匕首。它有些生锈，刃口还能再磨。',
    options:[
      {label:'温柔以待',text:'获得黯淡匕首，可在火堆反复升级。',add:['DINGY_DAGGER']},
      {label:'交涉',text:'付 70 金币，获得 1 张随机稀有牌。',gold:-70,special:'rare'},
      {label:'揍他一顿',text:'获得 1 件随机遗物，加入 2 张愧疚。',special:'relic',add:['GUILTY','GUILTY']}
    ]},
  {id:'BUGSLAYER',name:'害虫杀手',act:2,featured:true,
    text:'猎手把甲虫壳放上石台。他可以教你连续刺击，也可以教你一击压碎硬壳。',
    options:[
      {label:'学习杀灭的技巧',text:'获得一张杀灭。',add:['EXTERMINATE']},
      {label:'学习压扁的技巧',text:'获得一张压扁。',add:['SQUASH']}
    ]},
  {id:'SPIRIT_GRAFTER',name:'灵魂嫁接者',act:2,featured:true,
    text:'一条发光的丝线伸向你的伤口。接上它，陌生的记忆也会随之涌入。',
    options:[
      {label:'接纳',text:'回复 25 生命，获得一张羽化。',heal:25,add:['METAMORPHOSIS']},
      {label:'拒绝',text:'失去 10 生命，升级 1 张自选牌。',hp:-10,special:'upgrade'}
    ]},
  {id:'ZEN_WEAVER',name:'修禅织网者',act:2,minGold:125,featured:true,
    text:'蛛丝轻轻颤动。织网者教你调整呼吸，也能替你剪断一线烦恼。',
    options:[
      {label:'呼吸技法',text:'付 25 金币，获得一张开悟。',gold:-25,add:['ENLIGHTENMENT']},
      {label:'情绪觉察',text:'付 125 金币，移除 1 张自选牌。',gold:-125,special:'remove'},
      {label:'蜘蛛针灸',text:'付 250 金币，移除至多 2 张自选牌。',gold:-250,special:'remove',limit:2}
    ]},
  {id:'SHRINE_OF_THE_WARLORD',name:'战将神龛',act:3,featured:true,
    text:'战将的石像一手持刃，一手举盾。石翼在它身后展开，你只能带走其中一件。',
    options:[
      {label:'拿走武器',text:'获得一张强悍武器。',add:['MIGHTY_WEAPON']},
      {label:'拿走盾牌',text:'获得一张强悍护盾。',add:['MIGHTY_SHIELD']},
      {label:'拿走翅膀',text:'对战改编 · 获得遗物疾风羽，加入诅咒「笨拙」。',relic:'wing',add:['CLUMSY']}
    ]},
  {id:'TINKER_TIME',name:'打造时间',act:3,featured:true,
    text:'一排零件正在自行组装。武器、护具和装置各有三种组装方案。',
    options:[
      {label:'接受',text:'对战改编 · 获得疯狂科学，打出时再从九种组合中选一种。',add:['MAD_SCIENCE']}
    ]},

  // Quest rewards are earned in a later room. Combat here means attacking
  // the existing opponents over the next two rounds, before block.
  {id:'THE_LEGENDS_WERE_TRUE',name:'传说是真的',act:1,minHp:10,
    text:'桌上摊着一张藏宝图，藏宝处恰好就在商人要经过的路上。',
    options:[
      {label:'顺走地图',text:'对战改编 · 得到藏宝图，到下一幕的商店自动换取 600 金币。',special:'treasure',add:['SPOILS_MAP']},
      {label:'耐心寻找出口',text:'对战改编 · 失去 8 生命，获得一瓶能量药水。',hp:-8,item:'energy'}
    ]},
  {id:'THE_LANTERN_KEY',name:'灯火钥匙',act:2,
    text:'神秘骑士拦住了去路。只有带着这把钥匙，才能在第三幕帮战史学家付袭脱困。',
    options:[
      {label:'留下钥匙',text:'对战挑战 · 两轮内累计 20 点攻击（格挡前），击败神秘骑士取得灯火钥匙。',
        challenge:{name:'神秘骑士',goal:20,reward:{special:'key',add:['LANTERN_KEY']}}},
      {label:'交还钥匙',text:'获得 100 金币，放弃钥匙。',gold:100}
    ]},
  {id:'WAR_HISTORIAN_REPY',name:'战史学家 付袭',act:3,
    text:'笼中人叫出你的名字。灯火钥匙能开笼子，也能开箱子，一次只能开一把锁。',
    options:[
      {label:'打开笼子',text:'对战改编 · 交出灯火钥匙，听一堂历史课。下轮多抽 2 张牌，多 1 能量。',remove:['LANTERN_KEY'],draw:2,energy:1},
      {label:'打开宝箱',text:'对战改编 · 交出灯火钥匙，获得 1 件随机遗物并回复 12 生命。',remove:['LANTERN_KEY'],special:'relic',heal:12}
    ]},
  {id:'AMALGAMATOR',name:'熔合者',act:2,
    text:'熔炉里腾起一道白光。把两张同名的基础牌放进去，换取一张无色牌。',
    options:[
      {label:'融合打击',text:'移除两张打击，获得一张究极打击。',special:'fuseStrike'},
      {label:'融合防御',text:'移除两张防御，获得一张究极防御。',special:'fuseDefend'}
    ]},
  {id:'PUNCH_OFF',name:'重拳出击',act:1,
    text:'两个拳手在台上扭打，台边的奖品无人看管。',
    options:[
      {label:'顺走',text:'取得 1 件随机遗物，加入 1 张受伤。',special:'relic',add:['INJURY']},
      {label:'我能打两个',text:'对战挑战 · 两轮内累计 24 点攻击（格挡前），赢得磨刀石和 35 金币。',
        challenge:{name:'两名拳手',goal:24,reward:{relic:'whet',gold:35}}}
    ]},
  {id:'SUNKEN_STATUE',name:'沉没雕像',act:1,
    text:'水中巨像紧握石剑。剑身的刻字说，击败强敌，便能让石中之玉重现光泽。',
    options:[
      {label:'拿起石剑',text:'对战挑战 · 两轮内累计 30 点攻击（格挡前），石之剑变为玉之剑，本场获得 3 力量。',
        challenge:{name:'石之剑',goal:30,reward:{power:3}}},
      {label:'潜水',text:'失去 7 生命，获得 111 金币。',hp:-7,gold:111}
    ]},
  {id:'BATTLEWORN_DUMMY',name:'战痕累累的训练假人',act:3,
    text:'对战挑战 · 选择一个档位。接下来两轮，向对手打出的攻击按格挡前的数值累计。',
    options:[
      {label:'第一档',text:'累计 12 点攻击，回复 8 生命。',challenge:{name:'训练假人',goal:12,reward:{heal:8}}},
      {label:'第二档',text:'累计 24 点攻击，获得 1 力量和 1 敏捷。',challenge:{name:'训练假人',goal:24,reward:{power:1,dex:1}}},
      {label:'第三档',text:'累计 36 点攻击，获得遗物疾风羽。',challenge:{name:'训练假人',goal:36,reward:{relic:'wing'}}}
    ]},

  // Optional detours. Gold ranges use a fixed amount from the supplied
  // range, so every seat sees the same price and proceeds.
  {id:'AROMA_OF_CHAOS',name:'混沌芳香',act:1,
    text:'一缕甜香飘来。牌上的字开始扭动，仿佛想要排成另一行。',
    options:[
      {label:'放任自流',text:'自选 1 张牌，随机变为另一张牌。',special:'transform'},
      {label:'维持理智',text:'升级 1 张自选牌。',special:'upgrade'}
    ]},
  {id:'DENSE_VEGETATION',name:'茂密的植被',act:1,
    text:'对战改编 · 荆棘间闪过一抹金光。远处传来脚步声，留给你休整的时间不多了。',
    options:[
      {label:'坚持跋涉',text:'失去 8 生命，获得 80 金币。',hp:-8,gold:80},
      {label:'休息',text:'按生命上限的 30% 回复，随后继续对战。保留本幕的火堆休息次数。',healRatio:0.3}
    ]},
  {id:'JUNGLE_MAZE_ADVENTURE',name:'丛林迷宫奇遇',act:1,
    text:'探险者们在岔路口等你。独自穿越荆棘小径可以先一步找到宝藏。',
    options:[
      {label:'独自挑战',text:'失去 18 生命，获得 150 金币。',hp:-18,gold:150},
      {label:'结伴同行',text:'分到 50 金币。',gold:50}
    ]},
  {id:'LUMINOUS_CHOIR',name:'冷光合唱团',act:1,
    text:'发光的菌群齐声歌唱。熟悉的旋律在你脑中反复回荡，渐渐挤走别的念头。',
    options:[
      {label:'探入菌肉',text:'移除至多 2 张自选牌，加入诅咒「孢子心灵」。',special:'remove',limit:2,add:['SPORE_MIND']},
      {label:'供奉',text:'付 120 金币，获得 1 件随机遗物。',gold:-120,special:'relic'}
    ]},
  {id:'MORPHIC_GROVE',name:'变形灵林谷',act:1,minGold:100,
    text:'整群变形灵追随着你钱袋的叮当声。只有一只落了单，好奇地在你指尖蹦跳。',
    options:[
      {label:'大群变形灵',text:'交出全部金币，自选至多 2 张牌进行变化。',allGold:true,special:'transform',limit:2},
      {label:'落单变形灵',text:'生命上限和当前生命各增加 5。',max:5}
    ]},
  {id:'SAPPHIRE_SEED',name:'蓝宝石种子',act:1,
    text:'手心的蓝色种子有了温度。脚下的湿土里，一寸嫩芽刚冒出头。',
    options:[
      {label:'吃下',text:'回复 9 生命，升级 1 张自选牌。',heal:9,special:'upgrade'},
      {label:'种植培育',text:'对战改编 · 下轮多 1 能量。',energy:1}
    ]},
  {id:'TABLET_OF_TRUTH',name:'真理石板',act:1,
    text:'石板上的第一行文字逐渐变得清晰。读完它的代价是你的一部分生命。',
    options:[
      {label:'解读第一行',text:'对战改编 · 失去 3 点生命上限，升级 1 张自选牌。',max:-3,special:'upgrade'},
      {label:'解读两行',text:'对战改编 · 共失去 9 点生命上限，升级至多 2 张自选牌。',max:-9,special:'upgrade',limit:2},
      {label:'砸碎',text:'回复 20 生命。',heal:20}
    ]},
  {id:'UNREST_SITE',name:'无休之处',act:1,maxRatio:0.7,
    text:'火堆旁那棵树似乎一直在看你。连闭上眼睛，你也能感到它的注视。',
    options:[
      {label:'就这样休息',text:'回满生命，加入诅咒「睡眠不佳」。',healRatio:1,add:['POOR_SLEEP']},
      {label:'杀死树木',text:'失去 8 点生命上限，获得 1 件随机遗物。',max:-8,special:'relic'}
    ]},
  {id:'WELLSPRING',name:'泉水',act:1,
    text:'一股清泉从岩石缝隙流出，水中带着淡淡果香。',
    options:[
      {label:'装瓶',text:'对战改编 · 获得一瓶果汁，可在战斗中饮用。',item:'fruit'},
      {label:'沐浴',text:'移除 1 张自选牌，加入 1 张愧疚。',special:'remove',add:['GUILTY']}
    ]},
  {id:'WHISPERING_HOLLOW',name:'低语空谷',act:1,minGold:44,
    text:'树洞深处传来低语，几瓶药水就挂在离你最近的枝头。',
    options:[
      {label:'交换金币',text:'对战改编 · 付 35 金币，获得一瓶格挡药水。',gold:-35,item:'block'},
      {label:'拥抱树木',text:'失去 9 生命，自选 1 张牌进行变化。',hp:-9,special:'transform'}
    ]},
  {id:'ABYSSAL_BATHS',name:'深渊浴场',act:1,
    text:'池水不停冒泡，靠近水面的手指微微刺痛。你要泡多久？',
    options:[
      {label:'投身其中',text:'生命上限和当前生命各增加 2，随后失去 3 生命。',max:2,hp:-3},
      {label:'连泡三次',text:'生命上限和当前生命各增加 6，随后失去 12 生命。',max:6,hp:-12},
      {label:'敬而远之',text:'回复 10 生命。',heal:10}
    ]},
  {id:'DROWNING_BEACON',name:'淹水灯塔',act:1,
    text:'对战改编 · 塔基已没入水中。要取下塔顶的透镜，就得徒手爬上高塔。',
    options:[
      {label:'装瓶',text:'获得一瓶迅捷药水。',item:'swift'},
      {label:'攀爬',text:'失去 13 点生命上限，本场获得 2 敏捷。',max:-13,dex:2}
    ]},
  {id:'DOORS_OF_LIGHT_AND_DARK',name:'光与暗的门扉',act:1,
    text:'两扇门相对而立。一扇照亮你的牌，另一扇把影子整个吞下。',
    options:[
      {label:'光之门',text:'升级 1 张自选牌。',special:'upgrade'},
      {label:'暗之门',text:'移除 1 张自选牌。',special:'remove'}
    ]},
  {id:'SUNKEN_TREASURY',name:'淹水金库',act:1,
    text:'水位正在上涨。近处的箱子轻巧，远处那只大箱子上却缠着黑雾。',
    options:[
      {label:'第一个箱子',text:'获得 60 金币。',gold:60},
      {label:'第二个箱子',text:'获得 333 金币，同时加入诅咒「贪婪」。',gold:333,add:['GREED']}
    ]},
  {id:'COLOSSAL_FLOWER',name:'巨大花卉',act:2,minHp:19,
    text:'花瓣一层层张开。深处的花蜜更浓，每向前一步也会被尖刺划伤。',
    options:[
      {label:'采集外层花蜜',text:'获得 35 金币。',gold:35},
      {label:'深入一层',text:'失去 5 生命，获得 75 金币。',hp:-5,gold:75},
      {label:'深入两层',text:'失去 11 生命，获得 135 金币。',hp:-11,gold:135}
    ]},
  {id:'INFESTED_AUTOMATON',name:'被寄生的自动机械',act:2,
    text:'对战改编 · 藤蔓缠住了齿轮，核心还在运转。读出控制程序，或直接引出剩余能量？',
    options:[
      {label:'学习',text:'获得能力牌「自动化」。',add:['AUTOMATION']},
      {label:'触碰核心',text:'获得零费技能牌「生产制造」。',add:['PRODUCTION']}
    ]},
  {id:'LOST_WISP',name:'迷失鬼火',act:2,
    text:'一团无主的鬼火在你掌间跳动。火光照出了角落里的钱袋。',
    options:[
      {label:'抓住这团鬼火',text:'对战改编 · 本场获得 2 力量，加入诅咒「腐朽」。',power:2,add:['DECAY']},
      {label:'搜索附近的区域',text:'获得 60 金币。',gold:60}
    ]},
  {id:'WELCOME_TO_WONGOS',name:'欢迎来到旺购百货',act:2,minGold:100,
    text:'对战改编 · 一边是包裹严实的打折货物，一边是柜台里摆好的特选商品。',
    options:[
      {label:'旺购的打折货物',text:'付 100 金币，获得 1 件随机遗物。',gold:-100,special:'relic'},
      {label:'旺购的特选商品',text:'付 200 金币，获得遗物蓄能环。',gold:-200,relic:'bell'}
    ]},
  {id:'FIELD_OF_MAN_SIZED_HOLES',name:'人形洞穴之地',act:2,
    text:'地上有个洞，轮廓与你完全吻合。你想躺进去试试吗？',
    options:[
      {label:'抵抗诱惑',text:'移除至多 2 张自选牌，加入诅咒「凡庸」。',special:'remove',limit:2,add:['NORMALITY']},
      {label:'进入你的洞',text:'对战改编 · 下轮多抽 2 张牌。',draw:2}
    ]},
  {id:'TRIAL',name:'审判',act:3,
    text:'对战改编 · 贵族案开庭。被告把一个沉甸甸的钱袋推向你，等你宣判。',
    options:[
      {label:'贵族有罪',text:'回复 10 生命。',heal:10},
      {label:'贵族无罪',text:'获得 300 金币，加入诅咒「悔恨」。',gold:300,add:['REGRET']}
    ]},
  {id:'HUNGRY_FOR_MUSHROOMS',name:'蘑菇饥渴',act:3,
    text:'对战改编 · 巨大的菌盖下还长着一簇小蘑菇，香气让人难以集中精神。',
    options:[
      {label:'大蘑菇',text:'生命上限和当前生命各增加 20，下轮少抽 2 张牌。',max:20,draw:-2},
      {label:'芳香蘑菇',text:'失去 15 生命，升级至多 2 张自选牌。',hp:-15,special:'upgrade',limit:2}
    ]},
  {id:'ROUND_TEA_PARTY',name:'圆桌茶会',act:3,minHp:12,
    text:'茶香浓郁，银勺却在茶水里慢慢变黑。圆桌旁的客人们都在等你先喝。',
    options:[
      {label:'喝杯好茶',text:'对战改编 · 王室猛毒使生命上限降低 4 点，随后回满生命。',max:-4,healRatio:1},
      {label:'挑事斗殴',text:'失去 11 生命，获得 1 件随机遗物。',hp:-11,special:'relic'}
    ]},
  {id:'THERMAE_NONUPEIPE',name:'诺奴佩普的浴场',act:3,maxRatio:0.75,
    text:'对战改编 · 热气裹着宝石的微光升起。浴巾和浴袍的疗效在这里立即生效。',
    options:[
      {label:'地热浴池',text:'付 88 金币，裹上浴巾回复 8 生命。',gold:-88,heal:8},
      {label:'私享绿洲',text:'交出全部金币，穿上浴袍回满生命。',allGold:true,healRatio:1},
      {label:'喝浴池里的水',text:'失去 31 生命，加入 3 张愧疚，获得 1 件随机遗物。',hp:-31,add:['GUILTY','GUILTY','GUILTY'],special:'relic'}
    ]},
  {id:'BRAIN_LEECH',name:'脑蛭',act:1,acts:[1,2],
    text:'一只脑蛭攀上你的额头。它似乎很乐意把别人的记忆交给你。',
    options:[
      {label:'分享知识',text:'对战改编 · 下轮多抽 2 张牌。',draw:2},
      {label:'把它扯下来',text:'失去 5 生命，获得 1 张随机无色牌。',hp:-5,special:'colorless'}
    ]},
  {id:'TEA_MASTER',name:'茶艺大师',act:1,acts:[1,2],minGold:150,
    text:'对战改编 · 茶艺大师把茶盏依次摆好。一杯清透见底，一杯还燃着火星。',
    options:[
      {label:'骨茶',text:'付 50 金币，升级至多 2 张自选牌。',gold:-50,special:'upgrade',limit:2},
      {label:'余烬茶',text:'付 150 金币，本场获得 2 力量。',gold:-150,power:2}
    ]},
  {id:'SYMBIOTE',name:'共生体',act:2,acts:[2,3],
    text:'一团黑色的共生体在火光照不到的地方蠕动，悄悄伸出触须。',
    options:[
      {label:'靠近',text:'对战改编 · 失去 2 生命，本场获得 2 力量。',hp:-2,power:2},
      {label:'用火烧杀',text:'自选 1 张牌进行变化。',special:'transform'}
    ]},
  {id:'SELF_HELP_BOOK',name:'自助指南',act:0,
    text:'对战改编 · 旧书上有三处折角，分别讲解如何进攻、防守和寻找机会。',
    options:[
      {label:'读下封底',text:'本场获得 1 力量。',power:1},
      {label:'随便读个一段',text:'本场获得 1 敏捷。',dex:1},
      {label:'读完整本书',text:'下轮多抽 2 张牌。',draw:2}
    ]},
  {id:'THIS_OR_THAT',name:'这个还是那个？',act:0,
    text:'摊主把两只布袋往你面前一放。左边传来硬币的响声，右边似乎有件遗物。',
    options:[
      {label:'这个',text:'失去 6 生命，获得 55 金币。',hp:-6,gold:55},
      {label:'那个',text:'获得 1 件随机遗物，加入诅咒「笨拙」。',add:['CLUMSY'],special:'relic'}
    ]},

  // Interactive encounters. The atlas uses the complete choices below.
  // The referee narrows them to the cards, colors, trades or stock available
  // to this player and resolves all random draws at the table.
  {id:'SPIRALING_WHIRLPOOL',name:'螺旋漩涡',act:1,
    text:'水流绕着你打转。水中的倒影比你慢了一拍，又把刚才的动作重复了一遍。',
    options:[
      {label:'观察',text:'给 1 张基础打击或防御附上「涡旋」，打出时重放 1 次。',special:'enchant',enchant:'涡旋',limit:1},
      {label:'饮用',text:'回复生命上限的 33%。',special:'drink',healRatio:0.33}
    ]},
  {id:'WATERLOGGED_SCRIPTORIUM',name:'水漫缮写室',act:1,minGold:55,
    text:'齐腰深的积水中，缮写员举起一支还在蠕动的笔。经他之手，牌上的字就再也洗不掉了。',
    options:[
      {label:'血液墨水',text:'生命上限和当前生命各增加 6。',special:'ink',max:6},
      {label:'触手羽毛笔',text:'付 55 金币，给 1 张牌附上「稳定」，使其获得保留。',special:'enchant',gold:-55,enchant:'稳定',limit:1},
      {label:'扎手海绵',text:'付 120 金币，给 2 张牌附上「稳定」，使它们获得保留。',special:'enchant',gold:-120,enchant:'稳定',limit:2}
    ]},
  {id:'WUPPY_IN_TROUBLE',name:'落难瓦皮',act:1,
    text:'瓦皮被困在一堆碎石下面。它听到你的脚步声，使劲摇了摇尾巴。',
    options:[
      {label:'立即救助',text:'获得 60 生命的瓦皮替你承受攻击伤害。牌组加入 1 张受伤。',special:'rescue',item:'WUPPY',pet:60,add:['INJURY']},
      {label:'谨慎行事',text:'失去当前生命的 5%（向下取整），获得 30 生命的瓦皮替你承受攻击伤害。',special:'careful',item:'WUPPY',pet:30},
      {label:'无视',text:'获得 1 瓶随机药水。',special:'potion'}
    ]},
  {id:'COLORFUL_PHILOSOPHERS',name:'色彩哲学家',act:2,
    text:'哲学家们正为哪种颜色最接近真理争论不休。你可以听取至多三位其他角色的见解，从中选一种颜色。',
    options:[
      {label:'红色',text:'获得铁甲战士的普通、罕见、稀有牌奖励各 1 次。',special:'color',school:0},
      {label:'绿色',text:'获得静默猎手的普通、罕见、稀有牌奖励各 1 次。',special:'color',school:1},
      {label:'橙色',text:'获得储君的普通、罕见、稀有牌奖励各 1 次。',special:'color',school:2},
      {label:'粉色',text:'获得亡灵契约师的普通、罕见、稀有牌奖励各 1 次。',special:'color',school:3},
      {label:'蓝色',text:'获得故障机器人的普通、罕见、稀有牌奖励各 1 次。',special:'color',school:4},
      {label:'黄色',text:'获得愚者的普通、罕见、稀有牌奖励各 1 次。',special:'color',school:5}
    ]},
  {id:'DOLL_ROOM',name:'玩偶室',act:2,
    text:'宾邦、风的女儿和抱抱先生挤在架子上。你每走近一步，地上的碎瓷片就扎得更深。',
    options:[
      {label:'随机拿走一尊',text:'随机获得 1 尊玩偶。',special:'doll',choices:1},
      {label:'花点时间慢慢来',text:'失去 5 生命，从 2 尊玩偶中挑选 1 尊。',special:'doll',hp:-5,choices:2},
      {label:'仔细检查然后挑选最好的那个',text:'失去 15 生命，从全部 3 尊玩偶中挑选 1 尊。',special:'doll',hp:-15,choices:3}
    ]},
  {id:'MUSEUM_OF_TORTURE',name:'酷刑博物馆',act:2,
    text:'展柜自动滑开。玻璃上刻着一行小字，带走刑具的人也要带走它的诅咒。',
    options:[
      {label:'继续参观并拿走展品',text:'从黑曜石钳子、拇指夹、苦痛项圈中随机展示 1 件。拿走它会加入 1 张随机诅咒。',special:'torture'},
      {label:'逃出',text:'失去 10 点生命上限。',special:'escape',max:-10}
    ]},
  {id:'STONE_OF_ALL_TIME',name:'永恒之石',act:2,
    text:'巨石横在路中。石面上留着深深的掌印，有人曾把它从这里抬起过。',
    options:[
      {label:'喝药抬起',text:'随机失去 1 瓶药水，生命上限和当前生命各增加 10。',special:'lift',max:10},
      {label:'用力去推',text:'失去 6 生命，给 1 张攻击牌附上「活力 8」，首次打出时伤害增加 8。',special:'enchant',hp:-6,enchant:'活力',amount:8,limit:1}
    ]},
  {id:'GRAVE_OF_THE_FORGOTTEN',name:'遗忘之墓',act:3,
    text:'墓碑上的名字早已磨平。一个声音从脚下传来，问你是否还记得它。',
    options:[
      {label:'让它直面真相',text:'给 1 张带消耗的牌附上「灵魂之力」，去掉消耗。牌组加入 1 张腐朽。',special:'enchant',enchant:'灵魂之力',limit:1,add:['DECAY']},
      {label:'接受这颗遗忘之魂',text:'获得遗忘之魂。每消耗 1 张牌，对一名随机敌人造成 1 点伤害。',special:'soul',item:'FORGOTTEN_SOUL'}
    ]},
  {id:'REFLECTIONS',name:'镜中倒影 影倒中镜',act:3,
    text:'镜中的你翻开一副牌。第一张与你手中的一模一样，第二张、第三张也是。',
    options:[
      {label:'触碰镜子',text:'随机降级 2 张牌，随后随机升级 4 张牌。',special:'reflect'},
      {label:'打碎',text:'复制整副牌组，再加入 1 张诅咒「霉运」。',special:'shatter',add:['BAD_LUCK']}
    ]},
  {id:'ROOM_FULL_OF_CHEESE',name:'满屋芝士',act:1,acts:[1,2],
    text:'架子上摆了整整一屋子的芝士。最深处那一块散发着金光，但脚下已经无处落脚。',
    options:[
      {label:'大快朵颐',text:'从随机展示的 8 张普通牌中选 2 张加入牌组。',special:'cheese',limit:2},
      {label:'仔细翻找',text:'对战改编 · 失去 14 生命，取得天选芝士，每轮结束时生命上限增加 1。',special:'chosen',hp:-14,item:'CHOSEN_CHEESE'}
    ]},
  {id:'CRYSTAL_SPHERE',name:'水晶球',act:2,acts:[2,3],minGold:100,
    text:'球里浮现许多碎片。完整揭开一个图案才能领取金币、药水、遗物或卡牌，翻出疑虑却会立即入组。',
    options:[
      {label:'揭幕未来',text:'付 51 至 99 金币，获得 3 次翻格机会。完整图案给奖励，翻出「疑虑」则立即入组。',special:'divine',flips:3},
      {label:'分期付款',text:'加入 1 张债务，获得 6 次翻格机会。完整图案给奖励，翻出「疑虑」则立即入组。',special:'divine',flips:6,add:['DEBT']}
    ]},
  {id:'FAKE_MERCHANT',name:'商人？？？',act:2,acts:[2,3],
    text:'对战改编 · 有 100 金币或携带污浊药水便能光顾。商人满脸堆笑，货签上却都多了三个问号。',
    options:[
      {label:'购买仿品',text:'9 种仿品中随机上架 6 件，按标价购买。仿品名称均以「？？？」结尾。',special:'fake'},
      {label:'向假商人投掷污浊药水',text:'对战改编 · 交出 1 瓶污浊药水发起挑战。获胜后得到商人的地毯？？？、300 金币和在售仿品。',special:'throw'}
    ]},
  {id:'POTION_COURIER',name:'药水快递员',act:2,acts:[2,3],
    text:'快递员把一只木箱往你怀里一塞。三瓶浑浊的药水在箱中咕嘟作响。',
    options:[
      {label:'拿走这批药水',text:'获得 3 瓶污浊药水。留一瓶投向假商人可发起挑战，投向普通商人可得 100 金币。',special:'courier',item:'FOUL_POTION',count:3},
      {label:'洗劫',text:'获得 1 瓶随机罕见药水。',special:'loot'}
    ]},
  {id:'RANWID_THE_ELDER',name:'长者兰伟德',act:2,acts:[2,3],
    text:'兰伟德打量着你的药水，指了指他摊开的旅行袋。他愿意用遗物换点研究材料。',
    options:[
      {label:'给他药水',text:'交出指定的 1 瓶药水，获得 1 件随机遗物。',special:'offerpotion'},
      {label:'给他 100 金币',text:'付 100 金币，获得 1 件随机遗物。',special:'offergold',gold:-100},
      {label:'给他遗物',text:'交出指定的 1 件遗物，获得 2 件随机遗物。',special:'offerrelic'}
    ]},
  {id:'RELIC_TRADER',name:'遗物交换商',act:2,acts:[2,3],
    text:'交换商在三层货架前停下脚步。每件货物旁边都画着一件他想从你这里换走的遗物。',
    options:[
      {label:'拿上面那件',text:'交出上层标示的自有遗物，换取上层的新遗物。',special:'trade',slot:0},
      {label:'拿中间这件',text:'交出中层标示的自有遗物，换取中层的新遗物。',special:'trade',slot:1},
      {label:'拿下面那件',text:'交出下层标示的自有遗物，换取下层的新遗物。',special:'trade',slot:2}
    ]},
  {id:'SLIPPERY_BRIDGE',name:'滑脚木桥',act:1,acts:[1,2,3],
    text:'湿滑的桥板突然倾斜，一张牌从你的指缝里滑出去。再用力抓一把，也许能救回它。',
    options:[
      {label:'跨越',text:'移除本次随机指定的 1 张牌。',special:'cross'},
      {label:'再撑一会',text:'重新随机指定待移除的牌。第一次失去 3 生命，此后每次比上一次多失去 1 生命。',special:'hold'}
    ]},
  {id:'THE_FUTURE_OF_POTIONS',name:'药水的未来？',act:1,acts:[1,2,3],
    text:'机器一侧有个放药瓶的凹槽，另一侧则开了三个出牌口。你打算投入哪一瓶？',
    options:[
      {label:'放入普通或衍生药水',text:'交出 1 瓶，从 3 张已升级的普通牌中选 1 张。牌型为攻击或技能。',special:'brew',rarity:'普通'},
      {label:'放入罕见药水',text:'交出 1 瓶，从 3 张已升级的罕见牌中选 1 张。牌型为攻击、技能或能力。',special:'brew',rarity:'罕见'},
      {label:'放入稀有或事件药水',text:'交出 1 瓶，从 3 张已升级的稀有牌中选 1 张。牌型为攻击、技能或能力。',special:'brew',rarity:'稀有'}
    ]}
]

;
// core/recipes
// Positional fields reference the numerals in each supplied base or upgraded
// description. Conditional and triggered effects run in combat.mjs. No text
// from a card sheet is executed as code.
const ironMap={
  打击:'hit',防御:'guard',痛击:'hit vulnerable',愤怒:'hit',全身撞击:{slam:true},
  突破:'pay hit',余烬:'hit randomExhaust',头槌:'hit topBin',铁斩波:'guard hit',
  熔融之拳:'hit',完美打击:'hit strikeCount',剑柄打击:'hit draw',预备打击:'hit tempPower',
  飞剑回旋镖:'hit times',闪电霹雳:'hit vulnerable',双重打击:'hit times',武装:'guard',血墙:'pay guard',
  破灭:{topPlay:1,topExile:true},耸肩无视:'guard draw',挑衅:'guard vulnerable',战栗:'vulnerable',
  坚毅:'guard',灰烬打击:'hit perSpent',重锤:'hit',欺凌:'hit perVulnerable',拆卸:'hit exposedTimes',
  '与我一战！':'hit times power giftStrength',御血术:'pay hit',彼岸咆哮:'hit',群情激愤:'hit',
  劫掠:'hit',暴走:'hit grow',怨恨:'hit hurtTimes',踩踏:'hit',无情猛攻:'hit',
  上勾拳:([hit,weak])=>({hit,weak,vulnerable:weak}),旋风斩:'hit',战斗专注:'draw',
  炽焰:'friendPower',放血:'pay energy',燃烧契约:'exhaustOne drawAfter',巨像:'guard',
  恶魔护盾:'pay',战鼓:'draw onExileEnergy',邪眼:'guard',跃跃欲试:'guard modifier',
  火焰屏障:'guard barrier',被遗忘的仪式:'ritual',地狱之刃:{randomFree:'攻击'},狂怒:'_ rageGuard',
  重振精神:'exhaustBlock',残酷:'aura',无惧疼痛:'_ aura',狱火:'_ aura',燃烧:'power',杂耍:{aura:1},
  撕裂:'aura',惊逃:'aura',岩石铠甲:'plated',凶恶:'aura',焚烧:'hit times',
  狂宴:'hit feast',恶魔之焰:'_ hit',凌虐:'hit sap',午夜:'hit',契约终结:'needExhaust hit',
  扯碎:'hit',痛殴:'hit times',烙印:'pay exhaustOne power',倾泻:{playX:true},
  主宰:'vulnerable',岿然不动:'guard',时候未到:'heal',祭品:'pay energy draw',连环拳:'repeatAttack',
  原始力量:{},添柴:{},好勇斗狠:'aura',壁垒:{aura:1},绯红披风:'_ aura',黑暗之拥:'_ aura',
  恶魔形态:'aura',地狱狂徒:{aura:1},势不可当:'_ aura',薪火之源:'aura',肉盾:{aura:1},
  坚定不移:{aura:1},破击:'hit vulnerable',腐化:{aura:1}
}
const silentMap={
  中和:'hit weak',生存者:'guard discard',匕首雨:'hit times',投掷匕首:'hit draw discard',翻越撑击:'hit',
  先制打击:'hit shivs',带毒刺击:'hit venom',猎杀者:'hit drawNext',连续反弹:'times _ hit',切割:'hit',
  突然一拳:'hit weak',预判:'tempDex',后空翻:'guard draw',刀刃之舞:'shivs',斗篷与匕首:'guard shivs',
  致命毒药:'venom',偏折:'guard',闪躲翻滚:([guard])=>({guard,guardNext:guard}),尖啸:'sap',
  早有准备:'draw discard',蛇咬:'venom',触不可及:'guard',背刺:'hit',冲刺:'guard hit',回响斩击:'hit',
  终结技:'_ _ hit',飞镖:'_ _ hit',铭记死亡:(n,u,beta)=>beta?{hit:n[0],weakest:true}:{hit:n[0],perDiscard:n[1]},
  精密瞄准:'hit',猛扑:'hit',精确切击:'hit _ perOther',串刺:'hit',紧勒:'hit _ strangle',杂技:'draw discard',
  刀刃交响曲:'teamShivs',残影:'guard',弹跳药瓶:'bounces _ venom',咕嘟冒泡:'extraPoison',计算下注:{},
  调制:'_ friendPoison',逃脱计划:'draw escape',独门技术:'draw',暴露:'vulnerable',消影:'_ friendDex',
  手上技法:'guard',迷雾:'venom weak',隐秘匕首:'discard shivsAfter',扫腿:'weak guard',蜃景:{},
  本能反应:'draw',侧步:'next',战术大师:'energy',袖里乾坤:'shivs costDrop',触媒:'aura',精准:'aura',
  灵动步法:'dex',无尽刀刃:'aura',毒雾:'aura',幻影之刃:'aura',速行者:'_ aura',
  刺杀:'hit vulnerable',华丽收场:'hit',谋杀:'hit',狩猎:'hit',肾上腺素:'energy draw',墨之刃:'shivs',
  子弹时间:{},爆发:'repeatSkill',腐蚀波:'_ wave',夹击:{},刀刃陷阱:{},萎靡:{},夜魇:'_ copiesNext',
  毒性爆发:'venom',暗影步:{},融入暗影:{},钢铁风暴:{},磨蚀:'dex thornAura',余像:'_ aura',
  涂毒:'aura',刀扇:'shivs',谋划专家:{aura:1},群蛇形态:'_ _ aura',鬼祟:'aura',必备工具:'aura',
  跟踪:'aura',计划妥当:{aura:1},压制:'hit weak',幽魂形态:'intangible aura'
}

const regentMap={
  陨星:'hit weak vulnerable',崇拜:'stars',星界脉冲:'hit times',天穹之力:'hit times',碰撞轨迹:'hit debris',
  新月长矛:'hit _ perStarCard',下砸:'hit sap',引导之星:'hit drawNext',光子切割:'hit draw topHand',太阳打击:'hit stars',
  战火铸就:'hit forge','下去！':{minionStrike:1},群星斗篷:'guard',宇宙冷漠:'guard topBin',收集光辉:'guard stars',
  流光溢彩:'guard guardNext',辉光:'stars draw drawNext',隐秘藏品:'stars starsNext',何人僭越:'weak vulnerable',
  星星点点:'guard vigor',淬炼刀刃:'forge next',战利品:'forge draw',葬送:'hit',伽马爆破:'hit weak vulnerable',
  霸权:'hit next',王者之踢:'hit',王者之拳:'hit _ drawnPower',决胜一击:'hit killStar',月面射击:'_ _ hit',辐射:'_ _ hit',
  明耀打击:'hit stars',星尘:'_ hit',超质量体:'hit _ perCreated',星位序列:'energy',铸墙:'guard forge',
  '冲锋！！':'minionDive',征服者:'forge',群星荟萃:'_ friendDraw friendEnergy aid',汇流:'next starsNext',
  微光:'draw topHand',慷慨捐助:'_ friendCard',君权自授:'guard colorless',独白:'_ monologue',粒子墙:'guard',
  筹划:'teamDraw',预言:'draw',类星体:'discover',倒映:'guard',共鸣:'power strDown',胜券在王:'stars',
  征召上前:'forge',地形改造:'vigor',黑洞:'aura',群星之子:'_ aura',熔炉:'aura',环绕轨道:'threshold aura',
  暗淡蓝点:'threshold aura',招架:'aura',创世之柱:'_ aura',光谱偏移:'aura',锻打成型:'hit forge _ forgeCombo',
  轰击:'hit',彗星:'hit weak vulnerable',迫降:'hit',星灭:'hit sap',天际钻头:'hit threshold',传承之锤:'hit',
  如此甚好:'hit',七星:'hit times',大爆炸:'draw energy stars forge',新生之喜:'colorless',
  '抉择，抉择':'draw _ playSkill',既定事项:'pickNext','护驾！！！':{},所向无敌:'guard',铸剑者:'forge',
  指导:{friendSearch:1},武器库:'_ aura',创世纪:'aura',锤子时间:{aura:1},王之凝视:'_ aura',中子护盾:'plated',
  王国资产:'gold',追踪之刃:'forge',剑圣:'aura',暴政:'aura',虚空形态:'aura',流星雨:'hit weak vulnerable',封印王座:'_ aura'
}
const necroMap={
  出击:'hit',护卫:'summon',荒疫打击:'hit',玷污:'hit',能量汲取:'hit upgradeBin',重压:'hit',坟冢爆射:'hit recover',
  戳击:'hit',收割:'hit',剥夺:'hit souls',雕琢打击:'hit turnEthereal',响指:'hit keepOne',播种:'hit',来生:'summon',
  违逆:'guard weak',恐惧:(n,u,beta)=>beta?{vulnerable:n[0]}:{hit:n[0],vulnerable:n[1]},
  守墓人:'guard souls',唤起:'summonNext next',负能量脉冲:'guard doom',吸引仇恨:'summon guard',鞭打:'doom draw',
  鬼火:'energy',碎骨:'hit guard',埋葬:'hit',死亡行军:'hit perDraw',摧残:'hit amplify',取回:'hit firstDraw',
  击掌:'hit vulnerable',亡魂牵引:'_ _ hit',猛晃:'hit',得力助手:'hit',切断:'hit souls',紧追不放:'hit _ hunt',
  刺破帷幕:'hit',预借时间:'energy tax',捕捉灵魂:'direct souls',洁净:'summon exhaustPile',死亡之门:'guard extraBlock',
  死亡使者:'doom weak',拖延:'guard next',挽歌:'summonX',清淤:'recover',弱化之触:'sap',
  骸骨军团:'teamSummon',忧郁:'guard',无处可逃:'doom threshold doomBonus',领会:'draw',腐败:'weak vulnerable',
  增生:'summon healPet',幽冥之界:{},钙化:'aura',倒数计时:'_ aura',死亡之舞:'_ _ aura',友谊:'losePower aura',
  纠缠:'_ _ aura',致死性:'aura',书页风暴:'_ aura',厄运之衣:'aura',血肉戏法:'aura',灵魂绑定:{aura:1},
  女妖之嚎:'hit',根除:'hit',吊杀:'hit',苦难:'hit',灵魂风暴:'hit perSoul',榨取:'hit perOsty',
  巨镰:'hit grow',大限已至:{doomHit:true},幻景:{},末日降临:'doom',彼岸一瞥:'teamSouls',湮灭:'_ oblivion',
  死者苏生:'summon',牺牲:'sacrifice',降灵:{},命运同担:'losePower strDown',重构:{},不死:'guard',
  不谐合曲:'threshold _ aura',虚空之唤:'aura',领域:'aura',吞噬生命:'_ aura',亡灵精通:'summon',
  精神过载:'energy draw aura',死神形态:{aura:1},哨卫模式:'aura',灰烬之灵:'_ aura',守护者:'hit',禁忌魔典:{}
}

const defectMap={
  双重释放:'evoke',电击:'lightning',球状闪电:'hit lightning',弹幕齐射:'_ _ hit',光束射线:'hit vulnerable',
  爪击:'hit grow',寒流:'hit frost',编译冲击:'hit orbDraw',集中打击:'hit tempFocus',眼部攻击:'hit intentWeak',
  污秽攻击:'times hit slime',趁势打击:'hit',扫荡射线:'hit draw',骚动:'times hit pileAttack',
  高速脱离:'guard daze',充电:'guard next',冷静头脑:'frost draw',全息影像:'guard recover',热修复:'tempFocus',
  飞跃:'guard',引雷针:'guard rod',内核加速:'energy void',超越光速:'hit threshold earlyDraw',空值:'hit weak dark',
  折射:'times hit glass',火箭飞拳:'hit draw',刮削:'hit draw',分离:'hit killEnergy',人工合成:'hit',
  特斯拉线圈:'hit tesla',启动流程:'guard',混沌:'randomOrb',冰寒:{},压缩:'guard',漆黑:'dark triggerDark',
  双倍能量:{},能量涌动:'teamEnergy',强撑:'guard wound',聚变:'plasma',冰川:'guard frost',玻璃工艺:'guard glass',
  休眠:'frost',引火:'_ friendPlasma',超频:'draw burn',内存清理:'exhaustOne next',暗影之盾:'guard dark',快速检索:'draw',
  同步:'_ focusEach',暴风雨:{lightningX:true},白噪声:{randomFree:'能力'},暴涨:'loseSlots power dex',扩容:'slots',
  野性:{aura:1},冰雹风暴:'aura',迭代:'aura',循环:'aura',烟囱:'_ aura',雷暴:'_ aura',子程序:'_ aura',
  雷霆:'aura',适应打击:'hit',万物一心:'hit',散射炮:'_ _ hit',螺旋钻击:'_ _ hit',超能光束:'hit focusDrop',
  冰之长枪:'hit frost',陨石打击:'hit plasma',打碎:'hit evokeAll',遗传算法:'guard _ growBlock',模仿学习:'_ mimic',
  模组改造:'slots draw',多重释放:{evokeX:true},彩虹:{lightning:1,frost:1,dark:1},重启:'redraw',
  信号增强:'repeatPower',超临界态:'energy',电流相生:{},缓冲:'buffer',吞噬暗影:'dark',冷却剂:'_ aura',
  创造性AI:'aura',碎片整理:'focus',回响形态:'aura',机器学习:'aura',一心化万:'_ aura',
  旋转工艺:(n,u)=>({glass:u?1:0,aura:1}),化废为宝:'_ aura',四重释放:'evoke',偏差认知:'focus aura'
}
const foolMap={
  愚蠢射击:'shoot hit',箭矢戳击:'hit aim',持弓猛击:'hit piercedEnergy','叽 跳跃':'hit piercedDraw',
  '叽 长鞭':'hit next',悲痛一击:'hit',快速射击:'shoot hit',散雨射击:'shoot hit',哀伤打击:'hit sadness',
  双重射击:'shoot times hit','哇 战锤':'hit','哇 横扫':'hit','哇 触碰':'hit vulnerable','啾 尖刺':'guard barrier',
  '啾 坚定':'guard','啾 就绪':'guard aim',深度拉伸:'stretch draw',说笑:'guard sadness','叽 唱诵':'peek',
  搭箭:'aim',召回:{retrieve:1},苦闷:'hit _ perSad',绽放射击:'shoot hit',不喜欢你:'hit markShot',
  取箭神技:'hit releaseEnergy',沉重射击:'shoot hit aimMult',
  蹒跚射击:([shoot,hit,weak])=>({shoot,hit,weak,vulnerable:weak}),喜悦之拳:'hit joy',节奏打击:'hit',
  大树将倾:'hit killBlast',花样射击:'shoot hit draw','哇 爆破':'hit melodyTimes','哇 啾':'guard hit',
  '哇 叽':'times hit topBin',遮天蔽日:{randomFree:'发射'},绷紧:'aimX','啾 叽':'guard','啾 四肢':'blocks guard',
  欣喜若狂:'_ friendVigor friendStretch',生长:'guard',和声之盾:'guard','叽 休止符':'next',凝神:{findShot:1},
  翻找:'draw sadness',平稳韵律:{},连根拔起:([vulnerable])=>({retrieve:1,vulnerable}),刻薄:'weak sadness',
  呼哨箭矢:'guard',拧下:([draw])=>({retrieve:1,draw}),瑜伽:'teamStretch',万事无忧:'_ aura',堆肥:'aura',
  爆炸箭矢:'aura',潜伏根系:'aura',箭袋:'arrows',锯齿箭矢:'aura',歌之道:'aura',调音:'aura',
  暴力和弦:'_ aura',终曲:'hit _ finale',旋律射击:'shoot hit',钉住:([hit,weak])=>({hit,weak,vulnerable:weak}),
  重复射击:'shoot hit',天空射击:'shoot hit','哇 啾 叽':'hit guard draw','哇 交响乐':'hit _ perMelody',
  弹跳:'stretch',活跃气氛:'sadness joys','啾 副歌':'guard',安可:'energy draw remaining',大合唱:'choir',怒放:{},
  '叽 诗句':'repeatSong',乐观:'_ joyDraw',寂灭:'nextShot',自贬:'sadness friendJoys',炫技:'aim aimBonus',
  箭术:'aura',火力掩护:'aura',狂喜:'aura',倦怠:'_ aura',磨砺:{aura:1},摇篮曲:'aura',曲中意:'aura',
  神话形态:'aura',傻瓜:'aura','呀！':'aura',神力射击:'shoot hit',失落鲁特琴:'aura'
}

const otherMap={
  闪亮登场:'hit',拳斗:'hit',亮剑:'hit draw',群起攻之:'hit _ perTeamHit',心灵震慑:{},万向斩:'hit',箭雨:'hit',
  探寻打击:'hit peekPile',双打组合:'hit',魔球:'hit grow',无休手斧:'hit',究极打击:'hit',连射:'_ hit',
  相信着你:'_ friendEnergy',横祸:'randomPile',协同配合:'_ friendTempPower',黑暗镣铐:'sap',发现:'discover',
  均衡:'guard',妙计:'guard draw',抱团:'teamDraw',急躁:'ifNoAttack',拦截:'guard',花样百出:'colorless',
  托举:'_ aid',应急按钮:'guard noBlock',生产制造:'energy',延伸:{},净化:'exhaustAny',
  心神不宁:'emptyDraw emptyEnergy',震荡波:'weak vulnerable',炸弹:'delay blast',深谋远虑:'draw topHand',
  究极防御:'guard',自动化:'threshold aura',勒紧:'aura',神气制胜:'threshold aura',准备时间:'aura',
  非凡技艺:'power dex',计策:'aura',流星锤:'hit',金斧:{},贪婪之手:'hit killGold',大奖:'hit zeroCards',
  击倒:'hit teamMult',我的小钱钱:'hit threshold',撕碎:'hit _ perDebuff',炼制药水:{},天选:{},
  狠揍:'binAttack',未掘宝石:'_ replayPile',战略大师:'draw',拟态:{},集结:'teamGuard',潦草急就:{},
  秘密技法:{findType:'技能'},秘密武器:{findType:'攻击'},飞溅:'discover',孤注一掷:'guard',
  希望灯塔:{aura:1},劫难:'_ aura',熵:'aura',永恒铠甲:'plated',乱战:'aura',怀旧:{aura:1},滚石:'aura growAura',
  撕咬:'hit times grow',涅奥之怒:'hit recover',吹哨:'hit',富足:'discover',神化:{},灵体:'intangible',
  至亮之焰:'energy draw loseMax',放松:'guard drawNext next',许愿:{findType:'全部'},异鸟扑击:'hit',
  交锋:'hit',黯淡匕首:'hit',杀灭:'hit times',疯狂科学:'_ _ labHit labGuard',强悍武器:'hit dazePile',
  啄击:'hit times',弹回:'hit',狂乱撕扯:'times hit',压扁:'hit vulnerable',声东击西:{randomFree:'技能'},
  双持:'_ duplicate',开悟:{},巩固:'doubleBlock',疯狂进食:'tempPower',异鸟猛击:'blastNext',羽化:'freePile',
  强悍护盾:'guard dazePile',抢占先机:'next',堆栈:{},坚韧之环:'ring guard',铁蒺藜:'thornAura',
  你好世界:'aura',多尼斯异鸟蛋:{},探寻:{},灯火钥匙:{},藏宝图:{},
  进阶之灾:{},霉运:'lifeLoss',笨拙:{},铃铛的诅咒:{},债务:'debt',腐朽:'burden',疑虑:'selfWeak',执迷:{},
  愚行:{},贪婪:{},愧疚:{},受伤:{},凡庸:{},睡眠不佳:{},悔恨:{},羞耻:'selfFrail',孢子心灵:{},苦恼:{},
  呼唤:'lifeLoss',灼伤:'burden',晕眩:{},碎屑:{},狂乱逃离:{},感染:'burden',悲伤:{},黏液:'draw',
  煤灰:{},毒素:'burden',虚空:{},凋萎:'burden',伤口:{},失忆:{},瓦解:'burden',心灵腐化:{},懒惰:{},衰朽:{},
  巨石:'hit',正义:'hit',仆从俯冲:'hit',仆从打击:'hit draw',小刀:'hit',君王之剑:'hit',扫荡凝视:'_ hit',
  战车:'hit',全力射击:'shoot hit',高塔:'floorHit',死神:'doom',燃料:'energy',喜悦:'energy draw',审判:'execute',
  冷光:'energy',仆从捐躯:'guard',灵魂:'draw',力量:'power',节制:'guard',恶魔:{},皇帝:'energy',
  女皇:([weak])=>({weak,vulnerable:weak}),愚者:'handPlay',倒吊人:'pay extraTurn',隐者:'discard afterDiscardDraw',
  教皇:'colorless',女祭司:'draw',恋人:{},魔术师:'slots randomOrb',月亮:{},星星:'next drawNext',
  太阳:'draw energy ash',世界:'randomRecover',命运之轮:'wheel'
}
const recipeMap={...ironMap,...silentMap,...regentMap,...necroMap,...defectMap,...foolMap,...otherMap}
function recipe(name,text,up,beta){
  const vals=(text.match(/[0-9]+/g)||[]).map(Number)
  const action=recipeMap[name]
  if(!action)return {unmapped:true}
  if(typeof action==='function')return action(vals,up,beta)
  if(typeof action!=='string')return {...action}
  const fields={}
  for(const [i,key] of action.split(' ').entries()){
    if(key==='_')continue
    if(vals[i]==null)throw Error('卡牌参数未匹配 '+name+' '+text+' → '+key)
    fields[key]=vals[i]
  }
  return fields
}

;
// core/sheets
// Generated by tools/catalog.mjs from the supplied UTF-8 data. Edit the rules, not this file.
const betaSheet={"file":"公开测试-v0.115.0.json","version":"v0.115.0","branch":"公开测试","count":717,"sha256":"779c456342638a65d30454c41afd2c7938fba294bc9543bd4d78bcfc5bf23716","heroes":[{"id":"IRONCLAD","name":"铁甲战士","hp":80,"gold":99,"energy":3,"orb_slots":null,"arrow_slots":null,"starter_relic":"燃烧之血","starter_relic_id":"BURNING_BLOOD","deck":{"STRIKE_IRONCLAD":5,"DEFEND_IRONCLAD":4,"BASH":1},"upgraded_relic_id":"BLACK_BLOOD"},{"id":"SILENT","name":"静默猎手","hp":70,"gold":99,"energy":3,"orb_slots":null,"arrow_slots":null,"starter_relic":"蛇之戒指","starter_relic_id":"RING_OF_THE_SNAKE","deck":{"STRIKE_SILENT":5,"DEFEND_SILENT":5,"NEUTRALIZE":1,"SURVIVOR":1},"upgraded_relic_id":"RING_OF_THE_DRAKE"},{"id":"REGENT","name":"储君","hp":75,"gold":99,"energy":3,"orb_slots":null,"arrow_slots":null,"starter_relic":"天赋君权","starter_relic_id":"DIVINE_RIGHT","deck":{"STRIKE_REGENT":4,"DEFEND_REGENT":4,"FALLING_STAR":1,"VENERATE":1},"upgraded_relic_id":"DIVINE_DESTINY"},{"id":"NECROBINDER","name":"亡灵契约师","hp":66,"gold":99,"energy":3,"orb_slots":null,"arrow_slots":null,"starter_relic":"缚魂命匣","starter_relic_id":"BOUND_PHYLACTERY","deck":{"STRIKE_NECROBINDER":4,"DEFEND_NECROBINDER":4,"BODYGUARD":1,"UNLEASH":1},"upgraded_relic_id":"PHYLACTERY_UNBOUND"},{"id":"DEFECT","name":"故障机器人","hp":75,"gold":99,"energy":3,"orb_slots":3,"arrow_slots":null,"starter_relic":"破损核心","starter_relic_id":"CRACKED_CORE","deck":{"STRIKE_DEFECT":4,"DEFEND_DEFECT":4,"ZAP":1,"DUALCAST":1},"upgraded_relic_id":"INFUSED_CORE"},{"id":"FOOL","name":"愚者","hp":77,"gold":99,"energy":3,"orb_slots":null,"arrow_slots":1,"starter_relic":"歌曲之弓","starter_relic_id":"SONG_BOW","deck":{"STRIKE_FOOL":5,"DEFEND_FOOL":4,"FOOLISH_SHOT":1},"upgraded_relic_id":"STORYTELLER"}],"timingLabels":{"turn":"仅本回合","combat":"本场战斗","pending":"跨回合待触发","count":"本回合计数","mixed":"分阶段生效","battle_count":"本场战斗计数","next_turn":"下回合生效","run":"本局跨战斗保留"}}
const betaHints=["铁甲战士初始牌组 × 1","铁甲战士初始牌组 × 5。涅奥「巨大扭蛋」也会各添 1 张打击和防御","铁甲战士初始牌组 × 4。涅奥「巨大扭蛋」也会各添 1 张打击和防御","铁甲战士的普通牌池 · 常规选牌奖励、商人或同类随机奖励","铁甲战士的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 铁甲战士的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","铁甲战士的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 铁甲战士的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","第二幕 · 欧洛巴斯「古老牙齿」替换「痛击」","第二或第三幕 · 达弗「尘封魔典」，获得时已升级","静默猎手初始牌组 × 1","静默猎手初始牌组 × 5。涅奥「巨大扭蛋」也会各添 1 张打击和防御","静默猎手的普通牌池 · 常规选牌奖励、商人或同类随机奖励","静默猎手的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 静默猎手的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","静默猎手的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 静默猎手的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","第二幕 · 欧洛巴斯「古老牙齿」替换「中和」","储君初始牌组 × 1","储君初始牌组 × 4。涅奥「巨大扭蛋」也会各添 1 张打击和防御","储君的普通牌池 · 常规选牌奖励、商人或同类随机奖励","储君的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 储君的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","储君的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 储君的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","第二幕 · 欧洛巴斯「古老牙齿」替换「陨星」","亡灵契约师初始牌组 × 4。涅奥「巨大扭蛋」也会各添 1 张打击和防御","亡灵契约师初始牌组 × 1","亡灵契约师的普通牌池 · 常规选牌奖励、商人或同类随机奖励","亡灵契约师的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 亡灵契约师的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","亡灵契约师的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 亡灵契约师的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","第二幕 · 欧洛巴斯「古老牙齿」替换「出击」","故障机器人初始牌组 × 4。涅奥「巨大扭蛋」也会各添 1 张打击和防御","故障机器人初始牌组 × 1","故障机器人的普通牌池 · 常规选牌奖励、商人或同类随机奖励","故障机器人的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 故障机器人的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","故障机器人的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 故障机器人的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","第二幕 · 欧洛巴斯「古老牙齿」替换「双重释放」","愚者初始牌组 × 1","愚者初始牌组 × 5。涅奥「巨大扭蛋」也会各添 1 张打击和防御","愚者初始牌组 × 4。涅奥「巨大扭蛋」也会各添 1 张打击和防御","愚者的普通牌池 · 常规选牌奖励、商人或同类随机奖励","愚者的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 愚者的罕见牌池 · 常规选牌奖励、商人或同类随机奖励","愚者的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","仅多人 · 愚者的稀有牌池 · 常规选牌奖励、商人或同类随机奖励","第二幕 · 欧洛巴斯「古老牙齿」替换「愚蠢射击」","无色牌奖励或商人的无色栏。可遇到「脑蛭」选「把它扯下来」，或在「无尽传送带」买炸鳗鱼，均为随机结果","仅多人 · 无色牌奖励或商人的无色栏。可遇到「脑蛭」选「把它扯下来」，或在「无尽传送带」买炸鳗鱼，均为随机结果","无色奖励或商人。另可在第二幕 · 巢穴 · 熔合者选「融合打击」，移除 2 张打击换 1 张究极打击","无色奖励或商人。另可在第二幕 · 巢穴 · 熔合者选「融合防御」，移除 2 张防御换 1 张究极防御","第三幕 · 坦克斯「利爪」，转化至多6张牌","第一幕 · 涅奥「涅奥的苦痛」","第三幕 · 坦克斯「坦克斯的哨子」","第一幕 · 涅奥「寻龙尺」→ 任务牌「探寻」→ 再进入 4 间问号房，变为「富足」","第三幕 · 诺奴佩普「珠宝盒」","第三幕 · 瓦库「卓越斗篷」，获得3张，同时加入2张随机诅咒","第二幕 · 特兹卡塔拉「故事书」","第二幕 · 佩尔「佩尔之角」，获得2张","第三幕 · 瓦库「原初之爪」，用9点生命上限换3张","第一幕 · 密林 · 多尼斯异鸟巢 → 带走这颗蛋 → 休息处孵化。获得「异鸟宝宝」，蛋变为「异鸟扑击」","第一幕 · 暗港 · 垃圾堆 → 随便拿点垃圾。获得 100 金币，从 10 种旧日牌中随机拿 1 张","第一幕 · 暗港 · 明显有秘密的瀑布 → 进入瀑布 → 温柔以待。获得可反复升级的「黯淡匕首」","第二幕 · 巢穴 · 害虫杀手 → 学习杀灭的技巧。加入 1 张「杀灭」","第三幕 · 荣耀 · 打造时间 → 接受。先从 2 种牌型中选 1 种，再选 1 个附加效果，共 9 种组合","第三幕 · 荣耀 · 战将神龛 → 拿走武器。加入 1 张「强悍武器」","第一幕 · 密林 · 木雕 → 鸟。将 1 张自选初始牌变为「啄击」","第二幕 · 巢穴 · 害虫杀手 → 学习压扁的技巧。加入 1 张「压扁」","第二幕 · 巢穴 · 修禅织网者 → 呼吸技法。付 25 金币，加入 1 张「开悟」","第一幕 · 暗港 · 无尽传送带 → 每第 5 次取餐时选择「海洋混混沙拉」，这份花 40 金币。若前 4 份都付费，首次共花 200 金币","第一幕 · 密林 · 多尼斯异鸟巢 → 带走这颗蛋 → 休息处孵化 → 累计打出 6 次「异鸟扑击」 → 在休息处进化为「小异鸟」，扑击变为猛击","第二幕 · 巢穴 · 灵魂嫁接者 → 接纳。回复 25 生命，并加入 1 张「羽化」","第三幕 · 荣耀 · 战将神龛 → 拿走盾牌。加入 1 张「强悍护盾」","第一幕 · 密林 · 木雕 → 圆环。将 1 张自选初始牌变为「坚韧之环」","第一幕 · 密林 · 多尼斯异鸟巢 → 带走这颗蛋。到休息处选择孵化，可变为「异鸟扑击」","第一幕 · 涅奥「寻龙尺」给 1 张「探寻」。之后再进入 4 间问号房，探寻变为富足","第二幕 · 巢穴 · 灯火钥匙 → 选「留下钥匙」，击败神秘骑士。第三幕在「战史学家 付袭」用钥匙开笼拿「历史课」，或开宝箱拿 2 瓶药水和 2 件遗物","第一幕 · 密林或暗港 · 传说是真的 → 顺走地图。加入任务牌「藏宝图」，下一幕前往地图标记处可额外拿 600 金币","进阶 5 起随初始牌组加入，属于难度规则","第三幕 · 荣耀 · 镜中倒影 影倒中镜 → 打碎。复制整副牌组，再加入「霉运」","「这个还是那个？」选「那个」时另拿 1 件随机遗物。第三幕「战将神龛」选「拿走翅膀」时也会随强悍翅膀加入","第二或第三幕 · 达弗「召唤铃铛」同时给 3 件遗物和这张诅咒","第二或第三幕 · 水晶球 → 分期付款，加入「债务」换 6 次占卜","第二幕「迷失鬼火」选「抓住这团鬼火」，或第三幕「遗忘之墓」选「让它直面真相」","第三幕 · 审判 → 平凡女子案判有罪或无罪都会拿到。也可能在「水晶球」占卜时翻出","第三幕 · 瓦库「血染玫瑰」加入 1 张，每回合开始多 1 能量","第三幕 · 瓦库「腌制活雾」移除 3 张牌并加入「愚行」","第一幕 · 涅奥「诅咒珍珠」给 333 金币和贪婪。暗港「淹水金库」选第二个箱子也会得到贪婪及 303–363 金币","第一幕 · 涅奥「涅奥的牺牲」得 1 张和龙涎香。泉水「沐浴」加 1 张，明显有秘密的瀑布「揍他一顿」加 2 张，诺奴佩普的浴场「喝浴池里的水」加 3 张","第一幕 · 涅奥「沉重石板」同时从 3 张稀有牌中选 1 张。暗港的「重拳出击」选顺走，或「落难瓦皮」选立即救助，也各加 1 张","第二幕 · 巢穴 · 人形洞穴之地 → 抵抗诱惑。移除 2 张牌，同时加入 1 张「凡庸」","第一幕 · 密林 · 无休之处 → 就这样休息。回满生命，加入「睡眠不佳」","第三幕 · 荣耀 · 审判 → 商人案判有罪（另得 2 件随机遗物）或贵族案判无罪（另得 300 金币）","第三幕 · 荣耀 · 审判 → 商人案 · 无罪。加入「羞耻」，升级 2 张牌","第一幕 · 密林 · 冷光合唱团 → 探入菌肉。移除 2 张牌，同时加入「孢子心灵」","随机诅咒候选，例如涅奥「涅奥骨骰」或瓦库「卓越斗篷」。未找到固定给出「苦恼」的事件选项","敌人「灵魂异鱼」在战斗中施加","相关敌人举例 · 实验体、机甲骑士","诺奴佩普「赐福鹿角」、茶艺大师「无礼之茶」或「强悍武器」「强悍护盾」「高速脱离」等效果生成，也有敌人会施加","储君「碰撞轨迹」「迫降」等在战斗中加入手牌","首领「无厌沙虫」的沙坑机制将其混入抽牌堆和弃牌堆","相关敌人举例 · 异蛙寄生虫、扭动虫","愚者「哀伤打击」「活跃气氛」等生成。遗物「奇怪的灯」和药水「幸福结晶」也可生成","相关敌人举例 · 史莱姆狂战士、树叶史莱姆（中）、树叶史莱姆（小）、树枝史莱姆（中）","第二幕 · 特兹卡塔拉「大～抱抱」每次重洗抽牌堆时加入 1 张","相关敌人举例 · 异螨","故障机器人「内核加速」会将它放进弃牌堆","永世沙漏的战斗机制","故障机器人「强撑」或墨影幻灵等敌人会加入「伤口」。与诅咒「受伤」分开计数","知识恶魔相关的战斗状态，见恐惧模式的对应机制","首领「知识恶魔」的「知识的诅咒」选项，选中时立即结算对应负面效果","铁甲战士「原始力量」把手里的攻击牌变成巨石","愚者「神话形态」每回合开始时从 22 张塔罗牌里随机生成 1 张","储君「冲锋！！」把抽牌堆中选定的牌变化为仆从俯冲","储君「下去！」将 1 张手牌变化为仆从打击","静默猎手「刀刃之舞」「斗篷与匕首」等生成。遗物「忍术卷轴」开战给 3 张，药水「狡诈药水」给 3 张升级版","本场首次铸造时入手。储君的铸造牌、遗物「击剑指南」和药水「王之勇气」均可触发","亡灵契约师「哨卫模式」在回合开始时生成","愚者「怒放」把选中的 1 张手牌变成全力射击","故障机器人「压缩」把手中的状态牌变为燃料","愚者「活跃气氛」生成，「喜悦之拳」可把悲伤转为喜悦。遗物「奇怪的灯」和药水「幸福结晶」也可生成","第二幕 · 欧洛巴斯「发光珍珠」，每场开战生成 1 张放入手中","储君「护驾！！！」把选定的手牌变成仆从捐躯","亡灵契约师「捕捉灵魂」等牌生成。遗物「葬礼面具」开战给 3 张，药水「尸鬼瓮」给 2 张"]
const betaRows=[
["BASH","痛击","Bash","铁甲战士","攻击","基础","指定敌人",0,[],[2,null,[],"先造成8点伤害，再施加2层易伤。本次攻击不享受新施加的易伤"],[2,null,[],"先造成10点伤害，再施加3层易伤。本次攻击不享受新施加的易伤"],0,"",[]],
["STRIKE_IRONCLAD","打击","Strike","铁甲战士","攻击","基础","指定敌人",0,["打击"],[1,null,[],"伤害6。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"伤害9。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],1,"",[]],
["DEFEND_IRONCLAD","防御","Defend","铁甲战士","技能","基础","自身",0,["防御"],[1,null,[],"格挡5。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"格挡8。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],2,"",[]],
["ANGER","愤怒","Anger","铁甲战士","攻击","普通","指定敌人",0,[],[0,null,[],"伤害6，复制本牌1张放入弃牌堆"],[0,null,[],"伤害8，复制本牌1张放入弃牌堆"],3,"",[]],
["BODY_SLAM","全身撞击","Body Slam","铁甲战士","攻击","普通","指定敌人",0,[],[1,null,[],"伤害等于自己的当前格挡值"],[0,null,[],"伤害等于自己的当前格挡值"],3,"",[]],
["BREAKTHROUGH","突破","Breakthrough","铁甲战士","攻击","普通","全体敌人",0,[],[1,null,[],"失去1生命，对全体敌人各打9伤害"],[1,null,[],"失去1生命，对全体敌人各打13伤害"],3,"",[]],
["CINDER","余烬","Cinder","铁甲战士","攻击","普通","指定敌人",0,[],[2,null,[],"先造成18点伤害，再从剩余手牌中随机消耗1张牌"],[2,null,[],"先造成24点伤害，再从剩余手牌中随机消耗1张牌"],3,"",[]],
["HEADBUTT","头槌","Headbutt","铁甲战士","攻击","普通","指定敌人",0,[],[1,null,[],"伤害9，从弃牌堆选1张放回抽牌堆顶"],[1,null,[],"伤害12，从弃牌堆选1张放回抽牌堆顶"],3,"",[]],
["IRON_WAVE","铁斩波","Iron Wave","铁甲战士","攻击","普通","指定敌人",0,[],[1,null,[],"格挡5，伤害5"],[1,null,[],"格挡7，伤害7"],3,"",[]],
["MOLTEN_FIST","熔融之拳","Molten Fist","铁甲战士","攻击","普通","指定敌人",0,[],[1,null,["消耗"],"伤害10，再使目标已有的易伤翻倍"],[1,null,["消耗"],"伤害14，再使目标已有的易伤翻倍"],3,"",[]],
["PERFECTED_STRIKE","完美打击","Perfected Strike","铁甲战士","攻击","普通","指定敌人",0,["打击"],[2,null,[],"伤害为6＋2×你所有带「打击」标签的牌数，含本牌、战斗中生成的牌和消耗堆里的牌"],[2,null,[],"伤害为6＋3×你所有带「打击」标签的牌数，含本牌、战斗中生成的牌和消耗堆里的牌"],3,"",[]],
["POMMEL_STRIKE","剑柄打击","Pommel Strike","铁甲战士","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害9，抽1张"],[1,null,[],"伤害10，抽2张"],3,"",[]],
["SETUP_STRIKE","预备打击","Setup Strike","铁甲战士","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害7，本回合临时增加3力量，回合结束时撤销这部分加成","turn"],[1,null,[],"伤害9，本回合临时增加4力量，回合结束时撤销这部分加成","turn"],3,"",[]],
["SWORD_BOOMERANG","飞剑回旋镖","Sword Boomerang","铁甲战士","攻击","普通","随机敌人",0,[],[1,null,[],"每击随机选择敌人，伤害3×3"],[1,null,[],"每击随机选择敌人，伤害3×4"],3,"",[]],
["THUNDERCLAP","闪电霹雳","Thunderclap","铁甲战士","攻击","普通","全体敌人",0,[],[1,null,[],"先对全体敌人各造成4点伤害，再对存活的敌人各施加1层易伤"],[1,null,[],"先对全体敌人各造成7点伤害，再对存活的敌人各施加1层易伤"],3,"",[]],
["TWIN_STRIKE","双重打击","Twin Strike","铁甲战士","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害5×2"],[1,null,[],"伤害7×2"],3,"",[]],
["ARMAMENTS","武装","Armaments","铁甲战士","技能","普通","自身",0,[],[1,null,[],"格挡5，升级1张手牌，升级仅持续至本场战斗结束","combat"],[1,null,[],"格挡5，升级所有手牌，升级仅持续至本场战斗结束","combat"],3,"",[]],
["BLOOD_WALL","血墙","Blood Wall","铁甲战士","技能","普通","自身",0,[],[2,null,[],"失去2生命，获得16格挡"],[2,null,[],"失去2生命，获得20格挡"],3,"",[]],
["HAVOC","破灭","Havoc","铁甲战士","技能","普通","自身",0,[],[1,null,[],"打出抽牌堆顶的1张牌，随后消耗它"],[0,null,[],"打出抽牌堆顶的1张牌，随后消耗它"],3,"",[]],
["SHRUG_IT_OFF","耸肩无视","Shrug It Off","铁甲战士","技能","普通","自身",0,[],[1,null,[],"格挡8，抽1张"],[1,null,[],"格挡11，抽1张"],3,"",[]],
["TAUNT","挑衅","Taunt","铁甲战士","技能","普通","指定敌人",0,[],[1,null,[],"格挡6，施加1层易伤"],[1,null,[],"格挡7，施加2层易伤"],3,"",[]],
["TREMBLE","战栗","Tremble","铁甲战士","技能","普通","指定敌人",0,[],[1,null,["消耗"],"施加3层易伤"],[1,null,["消耗"],"施加4层易伤"],3,"",[]],
["TRUE_GRIT","坚毅","True Grit","铁甲战士","技能","普通","自身",0,[],[1,null,[],"格挡7，随机消耗1张牌"],[1,null,[],"格挡9，自选消耗1张牌"],3,"",[]],
["ASHEN_STRIKE","灰烬打击","Ashen Strike","铁甲战士","攻击","罕见","指定敌人",0,["打击"],[1,null,[],"伤害为6＋3×消耗牌堆张数"],[1,null,[],"伤害为6＋4×消耗牌堆张数"],4,"",[]],
["BLUDGEON","重锤","Bludgeon","铁甲战士","攻击","罕见","指定敌人",0,[],[3,null,[],"伤害32"],[3,null,[],"伤害42"],4,"",[]],
["BULLY","欺凌","Bully","铁甲战士","攻击","罕见","指定敌人",0,[],[0,null,[],"伤害为4＋2×目标易伤层数"],[0,null,[],"伤害为4＋3×目标易伤层数"],4,"",[]],
["DISMANTLE","拆卸","Dismantle","铁甲战士","攻击","罕见","指定敌人",0,[],[1,null,[],"每击伤害8，对易伤目标改为打2次"],[1,null,[],"每击伤害10，对易伤目标改为打2次"],4,"",[]],
["FIGHT_ME","与我一战！","Fight Me!","铁甲战士","攻击","罕见","指定敌人",0,[],[2,null,[],"先造成5×2伤害，再给自己3点力量、目标1点力量。双方加成都持续至本场战斗结束","combat"],[2,null,[],"先造成6×2伤害，再给自己4点力量、目标1点力量。双方加成都持续至本场战斗结束","combat"],4,"",[]],
["HEMOKINESIS","御血术","Hemokinesis","铁甲战士","攻击","罕见","指定敌人",0,[],[1,null,[],"失去2生命，打出15伤害"],[1,null,[],"失去2生命，打出20伤害"],4,"",[]],
["HOWL_FROM_BEYOND","彼岸咆哮","Howl from Beyond","铁甲战士","攻击","罕见","全体敌人",0,[],[3,null,[],"全体伤害18，己方回合结束时若本牌在消耗牌堆则自动打出"],[3,null,[],"全体伤害24，己方回合结束时若本牌在消耗牌堆则自动打出"],4,"",[]],
["OUTRAGE","群情激愤","Outrage","铁甲战士","攻击","罕见","指定敌人",1,[],[0,null,[],"造成9点伤害。你和每名队友的弃牌堆各加入1张本牌的复制品"],[0,null,[],"造成13点伤害。你和每名队友的弃牌堆各加入1张本牌的复制品"],5,"",[],null,{"actor":"自己","recipient":"目标敌人及全队"}],
["PILLAGE","劫掠","Pillage","铁甲战士","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害6，持续抽牌至抽到首张非攻击牌"],[1,null,[],"伤害9，持续抽牌至抽到首张非攻击牌"],4,"",[]],
["RAMPAGE","暴走","Rampage","铁甲战士","攻击","罕见","指定敌人",0,[],[1,null,[],"先按当前伤害攻击，初始为10点。结算后这张暴走的伤害增加5点，从下次打出起生效，本场战斗可叠加","combat"],[1,null,[],"先按当前伤害攻击，初始为10点。结算后这张暴走的伤害增加10点，从下次打出起生效，本场战斗可叠加","combat"],4,"",[]],
["SPITE","怨恨","Spite","铁甲战士","攻击","罕见","指定敌人",0,[],[0,null,[],"每击伤害5。若你本回合此前失去过生命，改为攻击2次。伤害被完全格挡不满足条件","count"],[0,null,[],"每击伤害5。若你本回合此前失去过生命，改为攻击3次。伤害被完全格挡不满足条件","count"],4,"",[]],
["STOMP","踩踏","Stomp","铁甲战士","攻击","罕见","全体敌人",0,[],[3,null,[],"全体伤害12。本回合你此前每打出1张攻击牌，本牌减1费，回合结束时重置","count"],[3,null,[],"全体伤害15。本回合你此前每打出1张攻击牌，本牌减1费，回合结束时重置","count"],4,"",[]],
["UNRELENTING","无情猛攻","Unrelenting","铁甲战士","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害14，下一张攻击牌变为0费，可跨回合保留至打出符合条件的牌","pending"],[2,null,[],"伤害20，下一张攻击牌变为0费，可跨回合保留至打出符合条件的牌","pending"],4,"",[]],
["UPPERCUT","上勾拳","Uppercut","铁甲战士","攻击","罕见","指定敌人",0,[],[2,null,[],"先造成13点伤害，再依次施加虚弱和易伤各1层。本次攻击不享受新增易伤"],[2,null,[],"先造成13点伤害，再依次施加虚弱和易伤各2层。本次攻击不享受新增易伤"],4,"",[]],
["WHIRLWIND","旋风斩","Whirlwind","铁甲战士","攻击","罕见","全体敌人",0,[],["X",null,[],"全体敌人各受5伤害，共打X次"],["X",null,[],"全体敌人各受8伤害，共打X次"],4,"",[]],
["BATTLE_TRANCE","战斗专注","Battle Trance","铁甲战士","技能","罕见","自身",0,[],[0,null,[],"抽3张，本回合后续无法抽牌","turn"],[0,null,[],"抽4张，本回合后续无法抽牌","turn"],4,"",[]],
["BLAZE","炽焰","Blaze","铁甲战士","技能","罕见","指定队友",1,[],[2,null,[],"选一名队友，使其力量增加5点，持续至本场战斗结束","combat"],[2,null,[],"选一名队友，使其力量增加7点，持续至本场战斗结束","combat"],5,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["BLOODLETTING","放血","Bloodletting","铁甲战士","技能","罕见","自身",0,[],[0,null,[],"失去3生命，能量增加2"],[0,null,[],"失去3生命，能量增加3"],4,"",[]],
["BURNING_PACT","燃烧契约","Burning Pact","铁甲战士","技能","罕见","自身",0,[],[1,null,[],"消耗1张牌后抽2张"],[1,null,[],"消耗1张牌后抽3张"],4,"",[]],
["COLOSSUS","巨像","Colossus","铁甲战士","技能","罕见","自身",0,[],[1,null,[],"格挡4，本回合来自易伤敌人的伤害减半","turn"],[1,null,[],"格挡7，本回合来自易伤敌人的伤害减半","turn"],4,"",[]],
["DEMONIC_SHIELD","恶魔护盾","Demonic Shield","铁甲战士","技能","罕见","指定队友",1,[],[0,null,["消耗"],"你失去1点生命，选一名队友，使其获得等同于你当前格挡值的格挡"],[0,null,[],"你失去1点生命，选一名队友，使其获得等同于你当前格挡值的格挡"],5,"",[],null,{"actor":"自己","recipient":"选定的队友","detail":"以你的格挡为准，你原有的格挡保留。"}],
["DRUM_OF_BATTLE","战鼓","Drum of Battle","铁甲战士","技能","罕见","自身",0,[],[1,null,[],"打出时抽2张，本牌被消耗时获得2能量"],[1,null,[],"打出时抽2张，本牌被消耗时获得3能量"],4,"",[]],
["EVIL_EYE","邪眼","Evil Eye","铁甲战士","技能","罕见","自身",0,[],[1,null,[],"格挡8，本回合已消耗过牌则再获得一次同量格挡","count"],[1,null,[],"格挡11，本回合已消耗过牌则再获得一次同量格挡","count"],4,"",[]],
["EXPECT_A_FIGHT","跃跃欲试","Expect a Fight","铁甲战士","技能","罕见","自身",0,[],[3,null,[],"格挡15，当前手中的攻击牌各减1费直至打出，可跨回合保留","pending"],[3,null,[],"格挡20，当前手中的攻击牌各减1费直至打出，可跨回合保留","pending"],4,"",[]],
["FLAME_BARRIER","火焰屏障","Flame Barrier","铁甲战士","技能","罕见","自身",0,[],[2,null,[],"获得12点格挡。本回合每次受到攻击命中，反击该攻击者4点伤害。完全格挡也反击，多段分别触发","turn"],[2,null,[],"获得16点格挡。本回合每次受到攻击命中，反击该攻击者6点伤害。完全格挡也反击，多段分别触发","turn"],4,"",[]],
["FORGOTTEN_RITUAL","被遗忘的仪式","Forgotten Ritual","铁甲战士","技能","罕见","自身",0,[],[1,null,["消耗"],"本回合已消耗过牌时，获得3能量","count"],[1,null,["消耗"],"本回合已消耗过牌时，获得4能量","count"],4,"",[]],
["INFERNAL_BLADE","地狱之刃","Infernal Blade","铁甲战士","技能","罕见","自身",0,[],[1,null,["消耗"],"随机得到1张攻击牌，本回合可免费打出该牌","turn"],[0,null,["消耗"],"随机得到1张攻击牌，本回合可免费打出该牌","turn"],4,"",[]],
["RAGE","狂怒","Rage","铁甲战士","技能","罕见","自身",0,[],[0,null,[],"本回合此后每出1张攻击牌就增加3格挡","turn"],[0,null,[],"本回合此后每出1张攻击牌就增加5格挡","turn"],4,"",[]],
["SECOND_WIND","重振精神","Second Wind","铁甲战士","技能","罕见","自身",0,[],[1,null,[],"消耗手中全部非攻击牌，每张换取5格挡"],[1,null,[],"消耗手中全部非攻击牌，每张换取7格挡"],4,"",[]],
["CRUELTY","残酷","Cruelty","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，你攻击易伤敌人时，易伤的额外增伤再提高25个百分点。队友的攻击不受影响","combat"],[1,null,[],"本场战斗中，你攻击易伤敌人时，易伤的额外增伤再提高50个百分点。队友的攻击不受影响","combat"],4,"通常易伤使攻击伤害变为原来的 1.5 倍。仅有一份残酷时，基础版变为 1.75 倍，升级版变为 2 倍。",[]],
["FEEL_NO_PAIN","无惧疼痛","Feel No Pain","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，你每消耗1张牌就增加3格挡","combat"],[1,null,[],"本场战斗中，你每消耗1张牌就增加4格挡","combat"],4,"",[]],
["INFERNO","狱火","Inferno","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"自己回合开始时失去1生命，己方回合每次失去生命都对全敌造成6伤害"],[1,null,[],"自己回合开始时失去1生命，己方回合每次失去生命都对全敌造成9伤害"],4,"",[]],
["INFLAME","燃烧","Inflame","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"力量增加2，持续至本场战斗结束","combat"],[1,null,[],"力量增加3，持续至本场战斗结束","combat"],4,"",[]],
["JUGGLING","杂耍","Juggling","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"每回合打出的第3张攻击牌会复制1张到手中"],[1,null,["固有"],"每回合打出的第3张攻击牌会复制1张到手中"],4,"",[]],
["RUPTURE","撕裂","Rupture","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，自己回合内每次失去生命都增加1力量，所得力量跨回合累积","combat"],[1,null,[],"本场战斗中，自己回合内每次失去生命都增加2力量，所得力量跨回合累积","combat"],4,"",[]],
["STAMPEDE","惊逃","Stampede","铁甲战士","能力","罕见","自身",0,[],[2,null,[],"回合末从手中随机打出1张攻击牌，随机选择敌人"],[1,null,[],"回合末从手中随机打出1张攻击牌，随机选择敌人"],4,"",[]],
["STONE_ARMOR","岩石铠甲","Stone Armor","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"覆甲增加4层"],[1,null,[],"覆甲增加6层"],4,"",[]],
["VICIOUS","凶恶","Vicious","铁甲战士","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，你每成功施加一次易伤就抽1张牌。单次多层只算一次，多个目标分别计算","combat"],[1,null,[],"本场战斗中，你每成功施加一次易伤就抽2张牌。单次多层只算一次，多个目标分别计算","combat"],4,"",[]],
["CONFLAGRATION","焚烧","Conflagration","铁甲战士","攻击","稀有","全体敌人",0,[],[1,null,[],"全体敌人各受2伤害，共打4次"],[1,null,[],"全体敌人各受2伤害，共打5次"],6,"",[]],
["FEED","狂宴","Feed","铁甲战士","攻击","稀有","指定敌人",0,[],[1,null,["消耗"],"先造成10点伤害。若本牌斩杀非爪牙敌人，生命上限永久增加3点","run"],[1,null,["消耗"],"先造成12点伤害。若本牌斩杀非爪牙敌人，生命上限永久增加4点","run"],6,"",[]],
["FIEND_FIRE","恶魔之焰","Fiend Fire","铁甲战士","攻击","稀有","指定敌人",0,[],[2,null,["消耗"],"消耗全部手牌，每消耗1张打7伤害"],[2,null,["消耗"],"消耗全部手牌，每消耗1张打10伤害"],6,"",[]],
["MANGLE","凌虐","Mangle","铁甲战士","攻击","稀有","指定敌人",0,[],[3,null,[],"伤害20，本回合目标力量降低10，回合结束时撤销这部分变化","turn"],[3,null,[],"伤害26，本回合目标力量降低15，回合结束时撤销这部分变化","turn"],6,"",[]],
["MIDNIGHT","午夜","Midnight","铁甲战士","攻击","稀有","指定敌人",1,[],[12,null,[],"造成60点伤害。本场战斗中，你和队友合计每消耗1张牌，本牌少耗1点能量","battle_count"],[12,null,[],"造成72点伤害。本场战斗中，你和队友合计每消耗1张牌，本牌少耗1点能量","battle_count"],7,"",[],null,{"actor":"全队（含自己）","recipient":"本牌费用及目标敌人","detail":"计算全队消耗牌的次数，弃牌不计。 已消耗的牌之后离开消耗堆，也不会撤销这次减费。"}],
["PACTS_END","契约终结","Pact's End","铁甲战士","攻击","稀有","全体敌人",0,[],[0,null,[],"消耗牌堆至少有3张时，对全体敌人造成18伤害"],[0,null,[],"消耗牌堆至少有3张时，对全体敌人造成24伤害"],6,"",[]],
["TEAR_ASUNDER","扯碎","Tear Asunder","铁甲战士","攻击","稀有","指定敌人",0,[],[2,null,[],"每击伤害5，攻击次数为1＋本场战斗自己失去生命的次数","battle_count"],[2,null,[],"每击伤害7，攻击次数为1＋本场战斗自己失去生命的次数","battle_count"],6,"",[]],
["THRASH","痛殴","Thrash","铁甲战士","攻击","稀有","指定敌人",0,[],[1,null,[],"先造成4×2点伤害，再随机消耗手中1张攻击牌。将被消耗牌当时的单击伤害累加到这张痛殴的每一击，从下次打出起生效，持续至战斗结束","combat"],[1,null,[],"先造成6×2点伤害，再随机消耗手中1张攻击牌。将被消耗牌当时的单击伤害累加到这张痛殴的每一击，从下次打出起生效，持续至战斗结束","combat"],6,"本次两击都不享受这次消耗带来的加成。例：无其他修正时，基础版首次打出造成 4×2 点伤害，随后消耗一张伤害为 6 的打击。同一回合再打出这张痛殴就能造成 10×2 点伤害。手中没有攻击牌时，照常攻击，不新增伤害加成。 消耗一张每击 5 点、共打两次的攻击牌时，痛殴之后每击增加 5 点。",[]],
["BRAND","烙印","Brand","铁甲战士","技能","稀有","自身",0,[],[0,null,[],"失去1生命，消耗1张牌，力量增加1，力量持续至本场战斗结束","combat"],[0,null,[],"失去1生命，消耗1张牌，力量增加2，力量持续至本场战斗结束","combat"],6,"",[]],
["CASCADE","倾泻","Cascade","铁甲战士","技能","稀有","自身",0,[],["X",null,[],"从抽牌堆顶连续打出X张牌"],["X",null,[],"从抽牌堆顶连续打出X＋1张牌"],6,"",[]],
["DOMINATE","主宰","Dominate","铁甲战士","技能","稀有","指定敌人",0,[],[1,null,["消耗"],"先施加1层易伤，再按目标的易伤总层数增加等量力量，所得力量持续至本场战斗结束","combat"],[1,null,["消耗"],"先施加2层易伤，再按目标的易伤总层数增加等量力量，所得力量持续至本场战斗结束","combat"],6,"",[]],
["IMPERVIOUS","岿然不动","Impervious","铁甲战士","技能","稀有","自身",0,[],[2,null,["消耗"],"格挡30"],[2,null,["消耗"],"格挡40"],6,"",[]],
["NOT_YET","时候未到","Not Yet","铁甲战士","技能","稀有","自身",0,[],[2,null,["消耗"],"恢复10生命"],[2,null,["消耗"],"恢复13生命"],6,"",[]],
["OFFERING","祭品","Offering","铁甲战士","技能","稀有","自身",0,[],[0,null,["消耗"],"失去6生命，获得2能量并抽3张"],[0,null,["消耗"],"失去6生命，获得2能量并抽5张"],6,"",[]],
["ONE_TWO_PUNCH","连环拳","One-Two Punch","铁甲战士","技能","稀有","自身",0,[],[1,null,[],"本回合接下来的1张攻击牌各额外打出1次，未触发的效果回合结束时失效","turn"],[1,null,[],"本回合接下来的2张攻击牌各额外打出1次，未触发的效果回合结束时失效","turn"],6,"",[]],
["PRIMAL_FORCE","原始力量","Primal Force","铁甲战士","技能","稀有","自身",0,[],[0,null,[],"手牌中的攻击牌全部变成巨石"],[0,null,[],"手牌中的攻击牌全部变成巨石+"],6,"",["GIANT_ROCK"]],
["STOKE","添柴","Stoke","铁甲战士","技能","稀有","自身",0,[],[1,null,[],"消耗所有手牌，按消耗张数获得等量随机手牌"],[1,null,[],"消耗所有手牌，按消耗张数获得等量随机已升级手牌"],6,"",[]],
["AGGRESSION","好勇斗狠","Aggression","铁甲战士","能力","稀有","自身",0,[],[1,null,[],"本场战斗中，每回合开始时从自己的弃牌堆随机取回1张攻击牌到手中，并将其升级至战斗结束","combat"],[1,null,["固有"],"本场战斗中，每回合开始时从自己的弃牌堆随机取回1张攻击牌到手中，并将其升级至战斗结束","combat"],6,"",[]],
["BARRICADE","壁垒","Barricade","铁甲战士","能力","稀有","自身",0,[],[3,null,[],"自己回合开始时保有原来的格挡"],[2,null,[],"自己回合开始时保有原来的格挡"],6,"",[]],
["CRIMSON_MANTLE","绯红披风","Crimson Mantle","铁甲战士","能力","稀有","自身",0,[],[1,null,[],"每回合开始失去1生命，获得7格挡"],[1,null,[],"每回合开始失去1生命，获得10格挡"],6,"",[]],
["DARK_EMBRACE","黑暗之拥","Dark Embrace","铁甲战士","能力","稀有","自身",0,[],[2,null,[],"本场战斗中，你每消耗1张牌就抽1张","combat"],[1,null,[],"本场战斗中，你每消耗1张牌就抽1张","combat"],6,"",[]],
["DEMON_FORM","恶魔形态","Demon Form","铁甲战士","能力","稀有","自身",0,[],[3,null,[],"本场战斗中，每回合开始增加3力量，所得力量跨回合累积","combat"],[3,null,[],"本场战斗中，每回合开始增加4力量，所得力量跨回合累积","combat"],6,"",[]],
["HELLRAISER","地狱狂徒","Hellraiser","铁甲战士","能力","稀有","自身",0,[],[2,null,[],"抽到牌名含“打击”的牌时，自动对随机敌人打出它"],[1,null,[],"抽到牌名含“打击”的牌时，自动对随机敌人打出它"],6,"",[]],
["JUGGERNAUT","势不可当","Juggernaut","铁甲战士","能力","稀有","自身",0,[],[2,null,[],"每次获得格挡，随机对1名敌人打6伤害"],[2,null,[],"每次获得格挡，随机对1名敌人打8伤害"],6,"",[]],
["PYRE","薪火之源","Pyre","铁甲战士","能力","稀有","自身",0,[],[2,null,[],"每回合开始时能量增加1"],[2,null,[],"每回合开始时能量增加2"],6,"",[]],
["TANK","肉盾","Tank","铁甲战士","能力","稀有","自身",1,[],[1,null,[],"本场战斗中，你受到的敌方伤害增加50%，每名队友受到的敌方伤害减半","combat"],[0,null,[],"本场战斗中，你受到的敌方伤害增加50%，每名队友受到的敌方伤害减半","combat"],7,"",[],null,{"actor":"自己","recipient":"全队（含自己）"}],
["UNMOVABLE","坚定不移","Unmovable","铁甲战士","能力","稀有","自身",0,[],[2,null,[],"本场战斗每回合，你打出的首张直接提供格挡的牌所给的各段格挡翻倍。遗物、药水和能力触发的格挡不占次数","combat"],[1,null,[],"本场战斗每回合，你打出的首张直接提供格挡的牌所给的各段格挡翻倍。遗物、药水和能力触发的格挡不占次数","combat"],6,"",[]],
["BREAK","破击","Break","铁甲战士","攻击","先古","指定敌人",0,[],[1,null,[],"先造成20点伤害，再施加5层易伤。本次攻击不享受新施加的易伤。若由古老牙齿替换「痛击」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],[1,null,[],"先造成30点伤害，再施加7层易伤。本次攻击不享受新施加的易伤。若由古老牙齿替换「痛击」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],8,"",["BASH"]],
["CORRUPTION","腐化","Corruption","铁甲战士","能力","先古","自身",0,[],[3,null,[],"技能牌改为0费，打出即消耗。此能力牌不附魔，也不含同名「腐化」附魔的增伤或失血","combat"],[2,null,[],"技能牌改为0费，打出即消耗。此能力牌不附魔，也不含同名「腐化」附魔的增伤或失血","combat"],9,"",[]],
["NEUTRALIZE","中和","Neutralize","静默猎手","攻击","基础","指定敌人",0,[],[0,null,[],"伤害3，附加1层虚弱"],[0,null,[],"伤害4，附加2层虚弱"],10,"",[]],
["STRIKE_SILENT","打击","Strike","静默猎手","攻击","基础","指定敌人",0,["打击"],[1,null,[],"伤害6。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"伤害9。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],11,"",[]],
["DEFEND_SILENT","防御","Defend","静默猎手","技能","基础","自身",0,["防御"],[1,null,[],"格挡5。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"格挡8。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],11,"",[]],
["SURVIVOR","生存者","Survivor","静默猎手","技能","基础","自身",0,[],[1,null,[],"格挡8，再弃1张"],[1,null,[],"格挡11，再弃1张"],10,"",[]],
["DAGGER_SPRAY","匕首雨","Dagger Spray","静默猎手","攻击","普通","全体敌人",0,[],[1,null,[],"全体伤害4×2"],[1,null,[],"全体伤害6×2"],12,"",[]],
["DAGGER_THROW","投掷匕首","Dagger Throw","静默猎手","攻击","普通","指定敌人",0,[],[1,null,[],"伤害9，抽1张再弃1张"],[1,null,[],"伤害12，抽1张再弃1张"],12,"",[]],
["FLICK_FLACK","翻越撑击","Flick-Flack","静默猎手","攻击","普通","全体敌人",0,[],[1,null,["奇巧"],"全体伤害7"],[1,null,["奇巧"],"全体伤害9"],12,"",[]],
["LEADING_STRIKE","先制打击","Leading Strike","静默猎手","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害3，手牌中生成2张未附魔的小刀"],[1,null,[],"伤害6，手牌中生成2张未附魔的小刀"],12,"",["SHIV"]],
["POISONED_STAB","带毒刺击","Poisoned Stab","静默猎手","攻击","普通","指定敌人",0,[],[1,null,[],"伤害6，附加3层中毒"],[1,null,[],"伤害8，附加4层中毒"],12,"",[]],
["PREDATOR","猎杀者","Predator","静默猎手","攻击","普通","指定敌人",0,[],[2,null,[],"伤害15，下回合多抽2张","mixed"],[2,null,[],"伤害20，下回合多抽2张","mixed"],12,"",[]],
["RICOCHET","连续反弹","Ricochet","静默猎手","攻击","普通","随机敌人",0,[],[2,null,["奇巧"],"连击4次，每次随机选1名敌人造成3点伤害"],[2,null,["奇巧"],"连击5次，每次随机选1名敌人造成3点伤害"],12,"",[]],
["SLICE","切割","Slice","静默猎手","攻击","普通","指定敌人",0,[],[0,null,[],"伤害6"],[0,null,[],"伤害9"],12,"",[]],
["SUCKER_PUNCH","突然一拳","Sucker Punch","静默猎手","攻击","普通","指定敌人",0,[],[1,null,[],"伤害8，附加1层虚弱"],[1,null,[],"伤害10，附加2层虚弱"],12,"",[]],
["ANTICIPATE","预判","Anticipate","静默猎手","技能","普通","自身",0,[],[0,null,[],"敏捷＋2，持续到本回合结束","turn"],[0,null,[],"敏捷＋4，持续到本回合结束","turn"],12,"",[]],
["BACKFLIP","后空翻","Backflip","静默猎手","技能","普通","自身",0,[],[1,null,[],"格挡5，再抽2张"],[1,null,[],"格挡8，再抽2张"],12,"",[]],
["BLADE_DANCE","刀刃之舞","Blade Dance","静默猎手","技能","普通","自身",0,[],[1,null,["消耗"],"手牌中生成3张未附魔的小刀"],[1,null,["消耗"],"手牌中生成4张未附魔的小刀"],12,"",["SHIV"]],
["CLOAK_AND_DAGGER","斗篷与匕首","Cloak and Dagger","静默猎手","技能","普通","自身",0,[],[1,null,[],"格挡6，手牌中生成1张未附魔的小刀"],[1,null,[],"格挡6，手牌中生成2张未附魔的小刀"],12,"",["SHIV"]],
["DEADLY_POISON","致命毒药","Deadly Poison","静默猎手","技能","普通","指定敌人",0,[],[1,null,[],"给目标叠5层中毒"],[1,null,[],"给目标叠7层中毒"],12,"",[]],
["DEFLECT","偏折","Deflect","静默猎手","技能","普通","自身",0,[],[0,null,[],"格挡4"],[0,null,[],"格挡7"],12,"",[]],
["DODGE_AND_ROLL","闪躲翻滚","Dodge and Roll","静默猎手","技能","普通","自身",0,[],[1,null,[],"当前和下个回合各加4点格挡。若附有「灵巧 2」，本回合和下回合的两次格挡分别增加2点","mixed"],[1,null,[],"当前和下个回合各加6点格挡。若附有「灵巧 2」，本回合和下回合的两次格挡分别增加2点","mixed"],12,"",[]],
["PIERCING_WAIL","尖啸","Piercing Wail","静默猎手","技能","普通","全体敌人",0,[],[1,null,["消耗"],"全体敌人本回合力量降低6点，回合结束时撤销这部分变化","turn"],[1,null,["消耗"],"全体敌人本回合力量降低8点，回合结束时撤销这部分变化","turn"],12,"",[]],
["PREPARED","早有准备","Prepared","静默猎手","技能","普通","自身",0,[],[0,null,[],"先抽1张，再弃1张"],[0,null,[],"先抽2张，再弃2张"],12,"",[]],
["SNAKEBITE","蛇咬","Snakebite","静默猎手","技能","普通","指定敌人",0,[],[2,null,["保留"],"给目标叠7层中毒"],[2,null,["保留"],"给目标叠10层中毒"],12,"",[]],
["UNTOUCHABLE","触不可及","Untouchable","静默猎手","技能","普通","自身",0,[],[2,null,["奇巧"],"格挡6"],[2,null,["奇巧"],"格挡9"],12,"",[]],
["BACKSTAB","背刺","Backstab","静默猎手","攻击","罕见","指定敌人",0,[],[0,null,["消耗","固有"],"伤害11"],[0,null,["消耗","固有"],"伤害15"],13,"",[]],
["DASH","冲刺","Dash","静默猎手","攻击","罕见","指定敌人",0,[],[2,null,[],"先加10点格挡，再对单体造成10点伤害"],[2,null,[],"先加13点格挡，再对单体造成13点伤害"],13,"",[]],
["ECHOING_SLASH","回响斩击","Echoing Slash","静默猎手","攻击","罕见","全体敌人",0,[],[1,null,[],"全体伤害10。每击杀1名敌人，再对全体结算1次"],[1,null,[],"全体伤害13。每击杀1名敌人，再对全体结算1次"],13,"",[]],
["FINISHER","终结技","Finisher","静默猎手","攻击","罕见","指定敌人",0,[],[1,null,[],"本回合你此前每打出1张攻击牌，就对目标造成1次6点伤害","count"],[1,null,[],"本回合你此前每打出1张攻击牌，就对目标造成1次8点伤害","count"],13,"",[]],
["FLECHETTES","飞镖","Flechettes","静默猎手","攻击","罕见","指定敌人",0,[],[1,null,[],"手中每有1张技能牌，就对目标造成1次5点伤害"],[1,null,[],"手中每有1张技能牌，就对目标造成1次7点伤害"],13,"",[]],
["MEMENTO_MORI","铭记死亡","Memento Mori","静默猎手","攻击","罕见","随机敌人",0,[],[3,null,["奇巧"],"自动命中生命值最低的敌人，伤害19"],[3,null,["奇巧"],"自动命中生命值最低的敌人，伤害23"],13,"",[]],
["PINPOINT","精密瞄准","Pinpoint","静默猎手","攻击","罕见","指定敌人",0,[],[3,null,[],"伤害15。本回合你此前每打出1张技能牌，本牌少耗1点能量，回合结束时重置","count"],[3,null,[],"伤害19。本回合你此前每打出1张技能牌，本牌少耗1点能量，回合结束时重置","count"],13,"",[]],
["POUNCE","猛扑","Pounce","静默猎手","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害14，下张技能牌的能量费用降至0，可跨回合保留至打出符合条件的牌","pending"],[2,null,[],"伤害20，下张技能牌的能量费用降至0，可跨回合保留至打出符合条件的牌","pending"],13,"",[]],
["PRECISE_CUT","精确切击","Precise Cut","静默猎手","攻击","罕见","指定敌人",0,[],[0,null,[],"单体基础伤害13，手中每有1张其他牌减2点伤害"],[0,null,[],"单体基础伤害16，手中每有1张其他牌减2点伤害"],13,"",[]],
["SKEWER","串刺","Skewer","静默猎手","攻击","罕见","指定敌人",0,[],["X",null,[],"伤害8×X"],["X",null,[],"伤害11×X"],13,"",[]],
["STRANGLE","紧勒","Strangle","静默猎手","攻击","罕见","指定敌人",0,[],[1,null,[],"先造成8点伤害。本回合此后你每打出1张牌，目标失去2点生命，绕过格挡。本次出牌不触发新增效果","turn"],[1,null,[],"先造成10点伤害。本回合此后你每打出1张牌，目标失去3点生命，绕过格挡。本次出牌不触发新增效果","turn"],13,"",[]],
["ACROBATICS","杂技","Acrobatics","静默猎手","技能","罕见","自身",0,[],[1,null,[],"先抽3张，再弃1张"],[1,null,[],"先抽4张，再弃1张"],13,"",[]],
["BLADE_SYMPHONY","刀刃交响曲","Blade Symphony","静默猎手","技能","罕见","全队",1,[],[2,null,[],"你和每名队友的手牌中各加入2张未附魔的小刀"],[1,null,[],"你和每名队友的手牌中各加入2张未附魔的小刀"],14,"",["SHIV"],null,{"actor":"自己","recipient":"全队（含自己）"}],
["BLUR","残影","Blur","静默猎手","技能","罕见","自身",0,[],[1,null,[],"格挡5，下回合开始时保留格挡","mixed"],[1,null,[],"格挡8，下回合开始时保留格挡","mixed"],13,"",[]],
["BOUNCING_FLASK","弹跳药瓶","Bouncing Flask","静默猎手","技能","罕见","随机敌人",0,[],[2,null,[],"施毒3次，每次随机选1名敌人叠3层中毒"],[2,null,[],"施毒4次，每次随机选1名敌人叠3层中毒"],13,"",[]],
["BUBBLE_BUBBLE","咕嘟冒泡","Bubble Bubble","静默猎手","技能","罕见","指定敌人",0,[],[1,null,[],"目标已中毒时，再叠9层中毒"],[1,null,[],"目标已中毒时，再叠12层中毒"],13,"",[]],
["CALCULATED_GAMBLE","计算下注","Calculated Gamble","静默猎手","技能","罕见","自身",0,[],[0,null,["消耗"],"弃光手牌，按实际弃牌数补抽"],[0,null,["消耗","保留"],"弃光手牌，按实际弃牌数补抽"],13,"",[]],
["CONCOCT","调制","Concoct","静默猎手","技能","罕见","指定队友",1,[],[0,null,[],"选1名队友。本回合其攻击每次对敌人造成未被格挡的伤害，便对该敌人施加3层中毒","turn"],[0,null,[],"选1名队友。本回合其攻击每次对敌人造成未被格挡的伤害，便对该敌人施加4层中毒","turn"],14,"",[],null,{"actor":"选定的队友","recipient":"该队友攻击的敌人"}],
["ESCAPE_PLAN","逃脱计划","Escape Plan","静默猎手","技能","罕见","自身",0,[],[0,null,[],"抽1张，若为技能牌则格挡3"],[0,null,[],"抽1张，若为技能牌则格挡5"],13,"",[]],
["EXPERTISE","独门技术","Expertise","静默猎手","技能","罕见","自身",0,[],[1,null,[],"抽2张，本回合结束时保留整手牌","turn"],[1,null,[],"抽3张，本回合结束时保留整手牌","turn"],13,"",[]],
["EXPOSE","暴露","Expose","静默猎手","技能","罕见","指定敌人",0,[],[0,null,["消耗"],"清空目标的人工制品和格挡，再附加2层易伤"],[0,null,["消耗"],"清空目标的人工制品和格挡，再附加3层易伤"],13,"",[]],
["FADE","消影","Fade","静默猎手","技能","罕见","指定队友",1,[],[0,null,["保留"],"选1名队友，使其本回合敏捷增加6点，回合结束时撤销这部分加成","turn"],[0,null,["保留"],"选1名队友，使其本回合敏捷增加9点，回合结束时撤销这部分加成","turn"],14,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["HAND_TRICK","手上技法","Hand Trick","静默猎手","技能","罕见","自身",0,[],[1,null,[],"格挡7，手中1张技能牌本回合获得奇巧","turn"],[1,null,[],"格挡10，手中1张技能牌本回合获得奇巧","turn"],13,"",[]],
["HAZE","迷雾","Haze","静默猎手","技能","罕见","全体敌人",0,[],[2,null,[],"全体敌人各叠4层中毒和1层虚弱"],[2,null,[],"全体敌人各叠6层中毒和2层虚弱"],13,"",[]],
["HIDDEN_DAGGERS","隐秘匕首","Hidden Daggers","静默猎手","技能","罕见","自身",0,[],[0,null,[],"弃2张，手牌中生成2张未附魔的小刀"],[0,null,[],"弃2张，手牌中生成2张未附魔的小刀+"],13,"",["SHIV"]],
["LEG_SWEEP","扫腿","Leg Sweep","静默猎手","技能","罕见","指定敌人",0,[],[2,null,[],"给目标附加2层虚弱，自身格挡11"],[2,null,[],"给目标附加3层虚弱，自身格挡14"],13,"",[]],
["MIRAGE","蜃景","Mirage","静默猎手","技能","罕见","自身",0,[],[1,null,["消耗"],"将敌方全体的中毒层数相加，获得等量格挡"],[1,null,[],"将敌方全体的中毒层数相加，获得等量格挡"],13,"",[]],
["REFLEX","本能反应","Reflex","静默猎手","技能","罕见","自身",0,[],[3,null,["奇巧"],"补抽2张"],[3,null,["奇巧"],"补抽3张"],13,"",[]],
["SIDESTEP","侧步","Sidestep","静默猎手","技能","罕见","自身",0,[],[0,null,[],"下回合能量＋1","next_turn"],[0,null,[],"下回合能量＋2","next_turn"],13,"",[]],
["TACTICIAN","战术大师","Tactician","静默猎手","技能","罕见","自身",0,[],[3,null,["奇巧"],"能量＋1"],[3,null,["奇巧"],"能量＋2"],13,"",[]],
["UP_MY_SLEEVE","袖里乾坤","Up My Sleeve","静默猎手","技能","罕见","自身",0,[],[2,null,[],"先在手中生成3张未附魔的小刀，再使这张牌本场战斗后续的能量费用降低1点，可累计","combat"],[2,null,[],"先在手中生成4张未附魔的小刀，再使这张牌本场战斗后续的能量费用降低1点，可累计","combat"],13,"",["SHIV"]],
["ACCELERANT","触媒","Accelerant","静默猎手","能力","罕见","自身",0,[],[1,null,[],"中毒结算时多触发1次","combat"],[1,null,[],"中毒结算时多触发2次","combat"],13,"",[]],
["ACCURACY","精准","Accuracy","静默猎手","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，只有你的小刀伤害增加4点。普通小刀和墨影小刀都适用。仅墨影小刀打出时还会对目标施加1层虚弱","combat"],[1,null,[],"本场战斗中，只有你的小刀伤害增加6点。普通小刀和墨影小刀都适用。仅墨影小刀打出时还会对目标施加1层虚弱","combat"],13,"",["SHIV"]],
["FOOTWORK","灵动步法","Footwork","静默猎手","能力","罕见","自身",0,[],[1,null,[],"敏捷＋2，持续至本场战斗结束","combat"],[1,null,[],"敏捷＋3，持续至本场战斗结束","combat"],13,"",[]],
["INFINITE_BLADES","无尽刀刃","Infinite Blades","静默猎手","能力","罕见","自身",0,[],[1,null,[],"每回合开始，手牌中生成1张未附魔的小刀"],[1,null,["固有"],"每回合开始，手牌中生成1张未附魔的小刀"],13,"",["SHIV"]],
["NOXIOUS_FUMES","毒雾","Noxious Fumes","静默猎手","能力","罕见","自身",0,[],[1,null,[],"每回合开始，全体敌人各叠2层中毒"],[1,null,[],"每回合开始，全体敌人各叠3层中毒"],13,"",[]],
["PHANTOM_BLADES","幻影之刃","Phantom Blades","静默猎手","能力","罕见","自身",0,[],[1,null,[],"小刀获得保留。每回合打出的首张小刀伤害＋8。普通小刀和墨影小刀都适用。仅墨影小刀打出时还会对目标施加1层虚弱"],[1,null,[],"小刀获得保留。每回合打出的首张小刀伤害＋11。普通小刀和墨影小刀都适用。仅墨影小刀打出时还会对目标施加1层虚弱"],13,"",["SHIV"]],
["SPEEDSTER","速行者","Speedster","静默猎手","能力","罕见","自身",0,[],[2,null,[],"自己回合内每额外抽1张牌，全体伤害3，常规起手抽牌不计"],[2,null,["固有"],"自己回合内每额外抽1张牌，全体伤害3，常规起手抽牌不计"],13,"",[]],
["ASSASSINATE","刺杀","Assassinate","静默猎手","攻击","稀有","指定敌人",0,[],[0,null,["消耗","固有"],"先造成10点伤害，再施加1层易伤。本次攻击不享受新施加的易伤"],[0,null,["消耗","固有"],"先造成13点伤害，再施加2层易伤。本次攻击不享受新施加的易伤"],15,"",[]],
["GRAND_FINALE","华丽收场","Grand Finale","静默猎手","攻击","稀有","全体敌人",0,[],[0,null,[],"仅限抽牌堆为空时打出，全体伤害60"],[0,null,[],"仅限抽牌堆为空时打出，全体伤害75"],15,"",[]],
["MURDER","谋杀","Murder","静默猎手","攻击","稀有","指定敌人",0,[],[3,null,[],"单体基础伤害1，本场战斗你自己每实际抽到1张牌就再加1点，计入起手抽牌","battle_count"],[2,null,[],"单体基础伤害1，本场战斗你自己每实际抽到1张牌就再加1点，计入起手抽牌","battle_count"],15,"",[]],
["THE_HUNT","狩猎","The Hunt","静默猎手","攻击","稀有","指定敌人",0,[],[1,null,["消耗"],"造成10点伤害，若本牌斩杀非爪牙敌人，战后额外获得1次卡牌奖励"],[1,null,["消耗"],"造成15点伤害，若本牌斩杀非爪牙敌人，战后额外获得1次卡牌奖励"],15,"",[]],
["ADRENALINE","肾上腺素","Adrenaline","静默猎手","技能","稀有","自身",0,[],[0,null,["消耗"],"能量＋1，再抽2张"],[0,null,["消耗"],"能量＋2，再抽2张"],15,"",[]],
["BLADE_OF_INK","墨之刃","Blade of Ink","静默猎手","技能","稀有","自身",0,[],[1,null,[],"手牌中生成2张带「墨影」附魔的小刀。每张小刀0费，打出时造成4点伤害并对目标施加1层虚弱，随后消耗。墨之刃和墨影本身都不抽牌"],[1,null,[],"手牌中生成3张带「墨影」附魔的小刀。每张小刀0费，打出时造成4点伤害并对目标施加1层虚弱，随后消耗。墨之刃和墨影本身都不抽牌"],15,"升级仅增加小刀数量。生成时不施加虚弱，打出每一张墨影小刀时才对其目标结算。不要将来源数据中的 Cards 数值当成抽牌数。",["SHIV"]],
["BULLET_TIME","子弹时间","Bullet Time","静默猎手","技能","稀有","自身",0,[],[3,null,[],"本回合停止抽牌，当前手牌均可免费打出","turn"],[2,null,[],"本回合停止抽牌，当前手牌均可免费打出","turn"],15,"",[]],
["BURST","爆发","Burst","静默猎手","技能","稀有","自身",0,[],[1,null,[],"本回合接下来1张技能牌各额外打出1次，未触发的效果回合结束时失效","turn"],[1,null,[],"本回合接下来2张技能牌各额外打出1次，未触发的效果回合结束时失效","turn"],15,"",[]],
["CORROSIVE_WAVE","腐蚀波","Corrosive Wave","静默猎手","技能","稀有","自身",0,[],[1,null,[],"本回合此后每抽1张牌，全体敌人各叠2层中毒","turn"],[1,null,[],"本回合此后每抽1张牌，全体敌人各叠3层中毒","turn"],15,"",[]],
["FLANKING","夹击","Flanking","静默猎手","技能","稀有","指定敌人",1,[],[2,null,[],"选1名敌人。本回合该敌人受到的队友攻击伤害翻倍，你自己的攻击不享受加成","turn"],[1,null,[],"选1名敌人。本回合该敌人受到的队友攻击伤害翻倍，你自己的攻击不享受加成","turn"],16,"",[],null,{"actor":"所有队友（不含自己）","recipient":"目标敌人"}],
["KNIFE_TRAP","刀刃陷阱","Knife Trap","静默猎手","技能","稀有","指定敌人",0,["小刀"],[2,null,[],"将消耗牌堆里的小刀全部打向同一名敌人。其中每张带「墨影」的小刀仍对目标施加1层虚弱。升级保留墨影，普通小刀不会因此获得墨影"],[2,null,[],"先升级消耗牌堆里的全部小刀，再将它们打向同一名敌人。其中每张带「墨影」的小刀仍对目标施加1层虚弱。升级保留墨影，普通小刀不会因此获得墨影"],15,"",["SHIV"]],
["MALAISE","萎靡","Malaise","静默猎手","技能","稀有","指定敌人",0,[],["X",null,["消耗"],"目标力量降低X点（本场战斗），并获得X层虚弱","combat"],["X",null,["消耗"],"目标力量降低X＋1点（本场战斗），并获得X＋1层虚弱","combat"],15,"",[]],
["NIGHTMARE","夜魇","Nightmare","静默猎手","技能","稀有","自身",0,[],[3,null,["消耗"],"选1张牌，下回合将它的3张复制品放入手牌","mixed"],[2,null,["消耗"],"选1张牌，下回合将它的3张复制品放入手牌","mixed"],15,"",[]],
["OUTBREAK","毒性爆发","Outbreak","静默猎手","技能","稀有","全体敌人",0,[],[3,null,[],"全体敌人各叠9层中毒，随即结算中毒"],[3,null,[],"全体敌人各叠12层中毒，随即结算中毒"],15,"",[]],
["SHADOW_STEP","暗影步","Shadow Step","静默猎手","技能","稀有","自身",0,[],[1,null,[],"弃光手牌。仅在下回合，你自己的攻击伤害翻倍","next_turn"],[0,null,[],"弃光手牌。仅在下回合，你自己的攻击伤害翻倍","next_turn"],15,"",[]],
["SHADOWMELD","融入暗影","Shadowmeld","静默猎手","技能","稀有","自身",0,[],[1,null,[],"本回合此后每次新获得的格挡翻倍，已有格挡不变","turn"],[0,null,[],"本回合此后每次新获得的格挡翻倍，已有格挡不变","turn"],15,"",[]],
["STORM_OF_STEEL","钢铁风暴","Storm of Steel","静默猎手","技能","稀有","自身",0,[],[1,null,[],"弃光手牌，每弃1张就在手中生成1张未附魔的小刀"],[1,null,[],"弃光手牌，每弃1张就在手中生成1张未附魔的小刀+"],15,"",["SHIV"]],
["ABRASIVE","磨蚀","Abrasive","静默猎手","能力","稀有","自身",0,[],[3,null,["奇巧"],"敏捷＋1，荆棘＋4，持续至本场战斗结束","combat"],[3,null,["奇巧"],"敏捷＋1，荆棘＋6，持续至本场战斗结束","combat"],15,"",[]],
["AFTERIMAGE","余像","Afterimage","静默猎手","能力","稀有","自身",0,[],[1,null,[],"每出1张牌，格挡1"],[1,null,["固有"],"每出1张牌，格挡1"],15,"",[]],
["ENVENOM","涂毒","Envenom","静默猎手","能力","稀有","自身",0,[],[2,null,[],"攻击每次穿透格挡造成伤害，给受击者叠1层中毒"],[2,null,[],"攻击每次穿透格挡造成伤害，给受击者叠2层中毒"],15,"",[]],
["FAN_OF_KNIVES","刀扇","Fan of Knives","静默猎手","能力","稀有","自身",0,[],[2,null,[],"小刀改为攻击全体敌人，手牌中生成4张小刀。本牌生成的小刀不带附魔。已有的墨影小刀打出时，对每名被攻击的敌人各施加1层虚弱"],[2,null,[],"小刀改为攻击全体敌人，手牌中生成5张小刀。本牌生成的小刀不带附魔。已有的墨影小刀打出时，对每名被攻击的敌人各施加1层虚弱"],15,"",["SHIV"]],
["MASTER_PLANNER","谋划专家","Master Planner","静默猎手","能力","稀有","自身",0,[],[2,null,[],"每打出1张技能牌，这张技能牌就获得奇巧","combat"],[1,null,[],"每打出1张技能牌，这张技能牌就获得奇巧","combat"],15,"",[]],
["SERPENT_FORM","群蛇形态","Serpent Form","静默猎手","能力","稀有","自身",0,[],[3,null,[],"每出1张牌，随机1名敌人受到4点伤害"],[3,null,[],"每出1张牌，随机1名敌人受到6点伤害"],15,"",[]],
["SNEAKY","鬼祟","Sneaky","静默猎手","能力","稀有","自身",1,[],[2,null,["奇巧"],"本场战斗中，队友每用一张攻击牌攻击敌人，你获得1点格挡。多段攻击只触发一次","combat"],[2,null,["奇巧"],"本场战斗中，队友每用一张攻击牌攻击敌人，你获得2点格挡。多段攻击只触发一次","combat"],16,"",[],null,{"actor":"所有队友（不含自己）","recipient":"自己","detail":"自己攻击不触发。队友一次出牌连击三段，你只获得 1 点格挡，升级后为 2 点。 未命中任何敌人时能否触发，资料有分歧，待实测。"}],
["TOOLS_OF_THE_TRADE","必备工具","Tools of the Trade","静默猎手","能力","稀有","自身",0,[],[1,null,[],"每回合开始，先抽1张再弃1张"],[0,null,[],"每回合开始，先抽1张再弃1张"],15,"",[]],
["TRACKING","跟踪","Tracking","静默猎手","能力","稀有","自身",0,[],[2,null,[],"自己的攻击对虚弱敌人多造成50%伤害","combat"],[1,null,[],"自己的攻击对虚弱敌人多造成50%伤害","combat"],15,"加成只适用于自己的攻击。",[]],
["WELL_LAID_PLANS","计划妥当","Well-Laid Plans","静默猎手","能力","稀有","自身",0,[],[2,null,[],"之后每回合结束时，跳过自动弃掉手牌的步骤"],[1,null,[],"之后每回合结束时，跳过自动弃掉手牌的步骤"],15,"",[]],
["SUPPRESS","压制","Suppress","静默猎手","攻击","先古","指定敌人",0,[],[0,null,["固有"],"伤害11，附加3层虚弱。若由古老牙齿替换「中和」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],[0,null,["固有"],"伤害17，附加5层虚弱。若由古老牙齿替换「中和」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],17,"",["NEUTRALIZE"]],
["WRAITH_FORM","幽魂形态","Wraith Form","静默猎手","能力","先古","自身",0,[],[3,null,[],"无实体＋2层，本场战斗此后每回合开始时敏捷减1，敏捷损失累积","combat"],[3,null,[],"无实体＋3层，本场战斗此后每回合开始时敏捷减1，敏捷损失累积","combat"],9,"",[]],
["FALLING_STAR","陨星","Falling Star","储君","攻击","基础","指定敌人",0,[],[0,2,[],"先造成8点伤害，再依次施加1层虚弱和1层易伤。本次攻击不享受新增易伤"],[0,2,[],"先造成12点伤害，再依次施加1层虚弱和1层易伤。本次攻击不享受新增易伤"],18,"",[]],
["STRIKE_REGENT","打击","Strike","储君","攻击","基础","指定敌人",0,["打击"],[1,null,[],"伤害6。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"伤害9。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],19,"",[]],
["DEFEND_REGENT","防御","Defend","储君","技能","基础","自身",0,["防御"],[1,null,[],"格挡5。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"格挡8。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],19,"",[]],
["VENERATE","崇拜","Venerate","储君","技能","基础","自身",0,[],[1,null,[],"辉星＋2"],[1,null,[],"辉星＋3"],18,"",[]],
["ASTRAL_PULSE","星界脉冲","Astral Pulse","储君","攻击","普通","全体敌人",0,[],[0,3,[],"全体伤害6×2"],[0,3,[],"全体伤害8×2"],20,"",[]],
["CELESTIAL_MIGHT","天穹之力","Celestial Might","储君","攻击","普通","指定敌人",0,[],[2,null,[],"伤害6×3"],[2,null,[],"伤害6×4"],20,"",[]],
["COLLISION_COURSE","碰撞轨迹","Collision Course","储君","攻击","普通","指定敌人",0,[],[0,null,[],"伤害10，手牌中生成1张碎屑"],[0,null,[],"伤害14，手牌中生成1张碎屑"],20,"",["DEBRIS"]],
["CRESCENT_SPEAR","新月长矛","Crescent Spear","储君","攻击","普通","指定敌人",0,[],[1,1,[],"基础伤害8，你所有区域内每有1张耗辉星牌再加2点，包括本牌和消耗堆里的牌"],[1,1,[],"基础伤害8，你所有区域内每有1张耗辉星牌再加3点，包括本牌和消耗堆里的牌"],20,"",[]],
["CRUSH_UNDER","下砸","Crush Under","储君","攻击","普通","全体敌人",0,[],[1,null,[],"全体伤害8，全体敌人本回合力量降低1点，回合结束时撤销这部分变化","turn"],[1,null,[],"全体伤害9，全体敌人本回合力量降低2点，回合结束时撤销这部分变化","turn"],20,"",[]],
["GUIDING_STAR","引导之星","Guiding Star","储君","攻击","普通","指定敌人",0,[],[1,1,[],"伤害12，下回合多抽2张","mixed"],[1,1,[],"伤害13，下回合多抽3张","mixed"],20,"",[]],
["PHOTON_CUT","光子切割","Photon Cut","储君","攻击","普通","指定敌人",0,[],[1,null,[],"伤害10，抽1张，再选1张手牌放到抽牌堆顶"],[1,null,[],"伤害13，抽2张，再选1张手牌放到抽牌堆顶"],20,"",[]],
["SOLAR_STRIKE","太阳打击","Solar Strike","储君","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害9，辉星＋1"],[1,null,[],"伤害10，辉星＋2"],20,"",[]],
["WROUGHT_IN_WAR","战火铸就","Wrought in War","储君","攻击","普通","指定敌人",0,[],[1,null,[],"伤害7，铸造7"],[1,null,[],"伤害9，铸造9"],20,"",["SOVEREIGN_BLADE"]],
["BEGONE","下去！","BEGONE!","储君","技能","普通","自身",0,[],[1,null,[],"指定1张手牌，变为仆从打击"],[1,null,[],"指定1张手牌，变为仆从打击+"],20,"",["MINION_STRIKE"]],
["CLOAK_OF_STARS","群星斗篷","Cloak of Stars","储君","技能","普通","自身",0,[],[0,1,[],"格挡7"],[0,1,[],"格挡10"],20,"",[]],
["COSMIC_INDIFFERENCE","宇宙冷漠","Cosmic Indifference","储君","技能","普通","自身",0,[],[1,null,[],"格挡6，从弃牌堆选1张牌放到抽牌堆顶"],[1,null,[],"格挡9，从弃牌堆选1张牌放到抽牌堆顶"],20,"",[]],
["GATHER_LIGHT","收集光辉","Gather Light","储君","技能","普通","自身",0,[],[1,null,[],"格挡8，辉星＋1"],[1,null,[],"格挡11，辉星＋1"],20,"",[]],
["GLITTERSTREAM","流光溢彩","Glitterstream","储君","技能","普通","自身",0,[],[2,null,[],"本回合格挡11，下回合格挡5。若附有「灵巧 2」，本回合和下回合的两次格挡分别增加2点","mixed"],[2,null,[],"本回合格挡13，下回合格挡7。若附有「灵巧 2」，本回合和下回合的两次格挡分别增加2点","mixed"],20,"",[]],
["GLOW","辉光","Glow","储君","技能","普通","自身",0,[],[1,null,[],"辉星＋1，立即抽1张，下回合再多抽1张","mixed"],[1,null,[],"辉星＋2，立即抽1张，下回合再多抽1张","mixed"],20,"",[]],
["HIDDEN_CACHE","隐秘藏品","Hidden Cache","储君","技能","普通","自身",0,[],[1,null,[],"立即获得1颗辉星，下回合再得3颗辉星","mixed"],[1,null,[],"立即获得1颗辉星，下回合再得4颗辉星","mixed"],20,"",[]],
["KNOW_THY_PLACE","何人僭越","Know Thy Place","储君","技能","普通","指定敌人",0,[],[0,null,["消耗"],"给目标附加1层虚弱和1层易伤"],[0,null,[],"给目标附加1层虚弱和1层易伤"],20,"",[]],
["PATTER","星星点点","Patter","储君","技能","普通","自身",0,[],[1,null,[],"格挡8，活力＋2。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],[1,null,[],"格挡10，活力＋3。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],20,"",[]],
["REFINE_BLADE","淬炼刀刃","Refine Blade","储君","技能","普通","自身",0,[],[1,null,[],"铸造8，下回合能量＋1","mixed"],[1,null,[],"铸造12，下回合能量＋1","mixed"],20,"",["SOVEREIGN_BLADE"]],
["SPOILS_OF_BATTLE","战利品","Spoils of Battle","储君","技能","普通","自身",0,[],[1,null,[],"铸造6，再抽2张"],[1,null,[],"铸造9，再抽2张"],20,"",["SOVEREIGN_BLADE"]],
["DEVASTATE","葬送","Devastate","储君","攻击","罕见","指定敌人",0,[],[1,4,[],"伤害35"],[1,4,[],"伤害45"],21,"",[]],
["GAMMA_BLAST","伽马爆破","Gamma Blast","储君","攻击","罕见","指定敌人",0,[],[0,3,[],"先造成13点伤害，再依次施加2层虚弱和2层易伤。本次攻击不享受新增易伤"],[0,3,[],"先造成18点伤害，再依次施加2层虚弱和2层易伤。本次攻击不享受新增易伤"],21,"",[]],
["HEGEMONY","霸权","Hegemony","储君","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害15，下回合能量＋2","mixed"],[2,null,[],"伤害18，下回合能量＋3","mixed"],21,"",[]],
["KINGLY_KICK","王者之踢","Kingly Kick","储君","攻击","罕见","指定敌人",0,[],[4,null,[],"造成27点伤害。本场战斗每抽到这张牌1次，它就立即减1费。首次抽到即生效，直接取入手牌不计","combat"],[4,null,[],"造成35点伤害。本场战斗每抽到这张牌1次，它就立即减1费。首次抽到即生效，直接取入手牌不计","combat"],21,"",[]],
["KINGLY_PUNCH","王者之拳","Kingly Punch","储君","攻击","罕见","指定敌人",0,[],[1,null,[],"初始伤害8。本场战斗每抽到这张牌1次，它的伤害就立即增加4点。首次抽到即生效，直接取入手牌不计","combat"],[1,null,[],"初始伤害10。本场战斗每抽到这张牌1次，它的伤害就立即增加6点。首次抽到即生效，直接取入手牌不计","combat"],21,"",[]],
["KNOCKOUT_BLOW","决胜一击","Knockout Blow","储君","攻击","罕见","指定敌人",0,[],[3,null,[],"伤害30，若此牌击杀目标则辉星＋5"],[3,null,[],"伤害38，若此牌击杀目标则辉星＋5"],21,"",[]],
["LUNAR_BLAST","月面射击","Lunar Blast","储君","攻击","罕见","指定敌人",0,[],[0,null,[],"本回合你此前每打出1张技能牌，就对目标造成1次4点伤害","count"],[0,null,[],"本回合你此前每打出1张技能牌，就对目标造成1次5点伤害","count"],21,"",[]],
["RADIATE","辐射","Radiate","储君","攻击","罕见","全体敌人",0,[],[0,null,[],"本回合你每获得过1颗辉星，就对全体敌人造成1次3点伤害。已经花掉的辉星也计入","count"],[0,null,[],"本回合你每获得过1颗辉星，就对全体敌人造成1次4点伤害。已经花掉的辉星也计入","count"],21,"",[]],
["SHINING_STRIKE","明耀打击","Shining Strike","储君","攻击","罕见","指定敌人",0,["打击"],[1,null,[],"伤害8，辉星＋2，随后此牌回到抽牌堆顶"],[1,null,[],"伤害11，辉星＋2，随后此牌回到抽牌堆顶"],21,"",[]],
["STARDUST","星尘","Stardust","储君","攻击","罕见","随机敌人",0,[],[0,"X",[],"以花掉的辉星数为X，连击X次，每次随机选1名敌人造成5点伤害，不消耗普通能量"],[0,"X",[],"以花掉的辉星数为X，连击X次，每次随机选1名敌人造成7点伤害，不消耗普通能量"],21,"X 读取辉星，不花普通能量。",["VENERATE"]],
["SUPERMASSIVE","超质量体","Supermassive","储君","攻击","罕见","指定敌人",0,[],[1,null,[],"基础伤害5，本场你每生成过1张牌再加3点伤害","battle_count"],[1,null,[],"基础伤害5，本场你每生成过1张牌再加4点伤害","battle_count"],21,"",[]],
["ALIGNMENT","星位序列","Alignment","储君","技能","罕见","自身",0,[],[0,2,[],"能量＋2"],[0,2,[],"能量＋3"],21,"",[]],
["BULWARK","铸墙","Bulwark","储君","技能","罕见","自身",0,[],[2,null,[],"格挡12，铸造10"],[2,null,[],"格挡15，铸造13"],21,"",["SOVEREIGN_BLADE"]],
["CHARGE","冲锋！！","CHARGE!!","储君","技能","罕见","自身",0,[],[1,null,[],"从抽牌堆选2张牌，分别变为仆从俯冲"],[1,null,[],"从抽牌堆选2张牌，分别变为仆从俯冲+"],21,"",["MINION_DIVE_BOMB"]],
["CONQUEROR","征服者","Conqueror","储君","技能","罕见","指定敌人",0,[],[1,null,[],"铸造3。本回合君王之剑对指定目标的伤害翻倍","turn"],[1,null,[],"铸造5。本回合君王之剑对指定目标的伤害翻倍","turn"],21,"",["SOVEREIGN_BLADE"]],
["CONSTELLATION","群星荟萃","Constellation","储君","技能","罕见","指定队友",1,[],[0,2,[],"选1名队友，使其立即抽1张牌、获得1点能量和9点格挡"],[0,2,[],"选1名队友，使其立即抽1张牌、获得1点能量和12点格挡"],22,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["CONVERGENCE","汇流","Convergence","储君","技能","罕见","自身",0,[],[1,null,[],"本回合结束时保留整手牌，下回合能量＋1、辉星＋1","mixed"],[1,null,[],"本回合结束时保留整手牌，下回合能量＋1、辉星＋2","mixed"],21,"",[]],
["GLIMMER","微光","Glimmer","储君","技能","罕见","自身",0,[],[1,null,[],"抽3张，再选1张手牌放到抽牌堆顶"],[1,null,[],"抽4张，再选1张手牌放到抽牌堆顶"],21,"",[]],
["LARGESSE","慷慨捐助","Largesse","储君","技能","罕见","指定队友",1,[],[0,null,[],"选1名队友，在其手中生成1张随机无色牌"],[0,null,[],"选1名队友，在其手中生成1张随机已升级的无色牌"],22,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["MANIFEST_AUTHORITY","君权自授","Manifest Authority","储君","技能","罕见","自身",0,[],[1,null,[],"格挡7，手牌中生成1张随机无色牌"],[1,null,[],"格挡8，手牌中生成1张随机已升级的无色牌"],21,"",[]],
["MONOLOGUE","独白","Monologue","储君","技能","罕见","自身",0,[],[0,null,[],"本回合此后你每打出1张牌，临时力量＋1。本次独白不触发自身新增效果，回合结束时撤销累计加成","turn"],[0,null,["保留"],"本回合此后你每打出1张牌，临时力量＋1。本次独白不触发自身新增效果，回合结束时撤销累计加成","turn"],21,"",[]],
["PARTICLE_WALL","粒子墙","Particle Wall","储君","技能","罕见","自身",0,[],[0,2,[],"格挡9，结算后此牌回到手中"],[0,2,[],"格挡12，结算后此牌回到手中"],21,"",[]],
["PLOT","筹划","Plot","储君","技能","罕见","全队",1,[],[1,null,[],"下回合，你和每名队友各额外抽2张牌","next_turn"],[1,null,[],"下回合，你和每名队友各额外抽3张牌","next_turn"],22,"",[],null,{"actor":"自己","recipient":"全队（含自己）"}],
["PROPHESIZE","预言","Prophesize","储君","技能","罕见","自身",0,[],[2,null,[],"抽6张"],[2,null,[],"抽9张"],21,"",[]],
["QUASAR","类星体","Quasar","储君","技能","罕见","自身",0,[],[0,2,[],"随机给出3张无色牌，选1张入手"],[0,2,[],"随机给出3张已升级的无色牌，选1张入手"],21,"",[]],
["REFLECT","倒映","Reflect","储君","技能","罕见","自身",0,[],[1,3,[],"格挡15，本回合将格挡抵消的攻击伤害等量反弹给攻击者","turn"],[1,3,[],"格挡20，本回合将格挡抵消的攻击伤害等量反弹给攻击者","turn"],21,"",[]],
["RESONANCE","共鸣","Resonance","储君","技能","罕见","全体敌人",0,[],[1,2,[],"你获得1点力量，全体敌人各失去1点力量，双方变化都持续至本场战斗结束","combat"],[1,2,[],"你获得2点力量，全体敌人各失去1点力量，双方变化都持续至本场战斗结束","combat"],21,"",[]],
["ROYAL_GAMBLE","胜券在王","Royal Gamble","储君","技能","罕见","自身",0,[],[0,5,["消耗"],"一次获得9颗辉星"],[0,5,["消耗","保留"],"一次获得9颗辉星"],21,"",[]],
["SUMMON_FORTH","征召上前","Summon Forth","储君","技能","罕见","自身",0,[],[1,null,[],"从任意位置取回君王之剑到手中，再铸造8"],[1,null,[],"从任意位置取回君王之剑到手中，再铸造11"],21,"",["SOVEREIGN_BLADE"]],
["TERRAFORMING","地形改造","Terraforming","储君","技能","罕见","自身",0,[],[1,null,[],"活力＋7。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],[1,null,[],"活力＋10。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],21,"",[]],
["BLACK_HOLE","黑洞","Black Hole","储君","能力","罕见","自身",0,[],[1,null,[],"每次获得或花费辉星，全体伤害3，一次变动多颗只触发1次"],[1,null,[],"每次获得或花费辉星，全体伤害4，一次变动多颗只触发1次"],21,"",[]],
["CHILD_OF_THE_STARS","群星之子","Child of the Stars","储君","能力","罕见","自身",0,[],[1,null,[],"每花费1颗辉星，格挡2"],[1,null,[],"每花费1颗辉星，格挡3"],21,"",[]],
["FURNACE","熔炉","Furnace","储君","能力","罕见","自身",0,[],[1,null,[],"每回合开始时铸造5"],[1,null,[],"每回合开始时铸造7"],21,"",["SOVEREIGN_BLADE"]],
["ORBIT","环绕轨道","Orbit","储君","能力","罕见","自身",0,[],[2,null,[],"累计每花费4点能量，返还1点能量"],[1,null,[],"累计每花费4点能量，返还1点能量"],21,"",[]],
["PALE_BLUE_DOT","暗淡蓝点","Pale Blue Dot","储君","能力","罕见","自身",0,[],[1,null,[],"单回合出牌达到5张，下回合开始时多抽1张","mixed"],[1,null,[],"单回合出牌达到5张，下回合开始时多抽2张","mixed"],21,"",[]],
["PARRY","招架","Parry","储君","能力","罕见","自身",0,[],[1,null,[],"此后打出君王之剑时，额外获得10点格挡"],[1,null,[],"此后打出君王之剑时，额外获得14点格挡"],21,"",["SOVEREIGN_BLADE"]],
["PILLAR_OF_CREATION","创世之柱","Pillar of Creation","储君","能力","罕见","自身",0,[],[1,null,[],"每生成1张牌，格挡2"],[1,null,[],"每生成1张牌，格挡3"],21,"",[]],
["SPECTRUM_SHIFT","光谱偏移","Spectrum Shift","储君","能力","罕见","自身",0,[],[2,null,[],"每回合开始，手牌中生成1张随机无色牌"],[1,null,[],"每回合开始，手牌中生成1张随机无色牌"],21,"",[]],
["BEAT_INTO_SHAPE","锻打成型","Beat into Shape","储君","攻击","稀有","指定敌人",0,[],[1,null,[],"造成5点伤害，铸造5。本回合你此前对同一目标每命中1次，额外铸造5，本次命中不计","count"],[1,null,[],"造成7点伤害，铸造7。本回合你此前对同一目标每命中1次，额外铸造7，本次命中不计","count"],23,"",["SOVEREIGN_BLADE"]],
["BOMBARDMENT","轰击","Bombardment","储君","攻击","稀有","指定敌人",0,[],[3,null,["消耗"],"伤害18。每回合开始时，若此牌在消耗牌堆，自动打出它"],[3,null,["消耗"],"伤害24。每回合开始时，若此牌在消耗牌堆，自动打出它"],23,"",[]],
["COMET","彗星","Comet","储君","攻击","稀有","指定敌人",0,[],[0,5,[],"先造成33点伤害，再依次施加3层虚弱和3层易伤。本次攻击不享受新增易伤"],[0,5,[],"先造成44点伤害，再依次施加3层虚弱和3层易伤。本次攻击不享受新增易伤"],23,"",[]],
["CRASH_LANDING","迫降","Crash Landing","储君","攻击","稀有","全体敌人",0,[],[1,null,[],"全体伤害21，手中剩余空位全部塞入碎屑"],[1,null,[],"全体伤害26，手中剩余空位全部塞入碎屑"],23,"",["DEBRIS"]],
["DYING_STAR","星灭","Dying Star","储君","攻击","稀有","全体敌人",0,[],[1,3,["虚无"],"全体伤害9，全体敌人本回合力量降低9点，回合结束时撤销这部分变化","turn"],[1,3,["虚无"],"全体伤害11，全体敌人本回合力量降低11点，回合结束时撤销这部分变化","turn"],23,"",[]],
["HEAVENLY_DRILL","天际钻头","Heavenly Drill","储君","攻击","稀有","指定敌人",0,[],["X",null,[],"伤害8×X，若最终X≥4则攻击次数翻倍"],["X",null,[],"伤害10×X，若最终X≥4则攻击次数翻倍"],23,"",[]],
["HEIRLOOM_HAMMER","传承之锤","Heirloom Hammer","储君","攻击","稀有","指定敌人",0,[],[2,null,[],"伤害20，选择手中1张无色牌，复制1张到手中"],[2,null,[],"伤害25，选择手中1张无色牌，复制1张到手中"],23,"",[]],
["MAKE_IT_SO","如此甚好","Make It So","储君","攻击","稀有","指定敌人",0,[],[0,null,[],"伤害6。同一回合内每打出3张技能牌，此牌就回到手中"],[0,null,[],"伤害9。同一回合内每打出3张技能牌，此牌就回到手中"],23,"",[]],
["SEVEN_STARS","七星","Seven Stars","储君","攻击","稀有","全体敌人",0,[],[2,7,[],"全体伤害7×7"],[1,7,[],"全体伤害7×7"],23,"",[]],
["BIG_BANG","大爆炸","Big Bang","储君","技能","稀有","自身",0,[],[0,null,["消耗"],"抽1张，能量＋1，辉星＋1，铸造5"],[0,null,["消耗","固有"],"抽1张，能量＋1，辉星＋1，铸造5"],23,"",["SOVEREIGN_BLADE"]],
["BUNDLE_OF_JOY","新生之喜","Bundle of Joy","储君","技能","稀有","自身",0,[],[1,null,["消耗"],"手牌中生成3张随机无色牌"],[1,null,["消耗"],"手牌中生成4张随机无色牌"],23,"",[]],
["DECISIONS_DECISIONS","抉择，抉择","Decisions, Decisions","储君","技能","稀有","自身",0,[],[0,6,["消耗"],"抽3张，再从手中指定1张技能牌连续打出3次"],[0,6,["消耗"],"抽5张，再从手中指定1张技能牌连续打出3次"],23,"",[]],
["FOREGONE_CONCLUSION","既定事项","Foregone Conclusion","储君","技能","稀有","自身",0,[],[1,null,[],"下回合从抽牌堆自选2张牌直接入手","next_turn"],[1,null,[],"下回合从抽牌堆自选3张牌直接入手","next_turn"],23,"",[]],
["GUARDS","护驾！！！","GUARDS!!!","储君","技能","稀有","自身",0,[],[2,null,["消耗"],"自选任意数量的手牌，分别变为仆从捐躯"],[2,null,["消耗"],"自选任意数量的手牌，分别变为仆从捐躯+"],23,"",["MINION_SACRIFICE"]],
["I_AM_INVINCIBLE","所向无敌","I Am Invincible","储君","技能","稀有","自身",0,[],[1,null,[],"格挡10。自己回合结束时，若此牌在抽牌堆顶，自动打出它"],[1,null,[],"格挡13。自己回合结束时，若此牌在抽牌堆顶，自动打出它"],23,"",[]],
["THE_SMITH","铸剑者","The Smith","储君","技能","稀有","自身",0,[],[1,4,[],"铸造30"],[1,4,[],"铸造40"],23,"",["SOVEREIGN_BLADE"]],
["TUTOR","指导","Tutor","储君","技能","稀有","指定队友",1,[],[1,null,[],"指定1名队友，由该队友从自己的抽牌堆中选择1张牌放入自己的手牌"],[0,null,[],"指定1名队友，由该队友从自己的抽牌堆中选择1张牌放入自己的手牌"],24,"",[],null,{"actor":"选定的队友","recipient":"选定的队友"}],
["ARSENAL","武器库","Arsenal","储君","能力","稀有","自身",0,[],[1,null,[],"本场战斗中，每生成1张牌，力量＋1，所得力量跨回合累积","combat"],[1,null,["固有"],"本场战斗中，每生成1张牌，力量＋1，所得力量跨回合累积","combat"],23,"",[]],
["GENESIS","创世纪","Genesis","储君","能力","稀有","自身",0,[],[2,null,[],"每回合开始时，辉星＋2"],[2,null,[],"每回合开始时，辉星＋3"],23,"",[]],
["HAMMER_TIME","锤子时间","Hammer Time","储君","能力","稀有","自身",1,[],[2,null,[],"本场战斗中，你每次铸造时，每名队友也各铸造相同数值","combat"],[1,null,[],"本场战斗中，你每次铸造时，每名队友也各铸造相同数值","combat"],24,"",["SOVEREIGN_BLADE"],null,{"actor":"自己","recipient":"所有队友（不含自己）","detail":"由队友的「锤子时间」带来的铸造不会再触发你的「锤子时间」。"}],
["MONARCHS_GAZE","王之凝视","Monarch's Gaze","储君","能力","稀有","自身",0,[],[2,null,[],"本场战斗每攻击1名敌人，该目标本回合力量减1，回合结束时撤销本次减益","mixed"],[1,null,[],"本场战斗每攻击1名敌人，该目标本回合力量减1，回合结束时撤销本次减益","mixed"],23,"",[]],
["NEUTRON_AEGIS","中子护盾","Neutron Aegis","储君","能力","稀有","自身",0,[],[1,5,[],"覆甲＋8层"],[1,5,[],"覆甲＋11层"],23,"",[]],
["ROYALTIES","王国资产","Royalties","储君","能力","稀有","自身",0,[],[1,null,[],"本场战斗结束后金币＋30"],[1,null,[],"本场战斗结束后金币＋40"],23,"",[]],
["SEEKING_EDGE","追踪之刃","Seeking Edge","储君","能力","稀有","自身",0,[],[1,null,[],"铸造7，君王之剑改为攻击全体敌人","combat"],[1,null,[],"铸造11，君王之剑改为攻击全体敌人","combat"],23,"",["SOVEREIGN_BLADE"]],
["SWORD_SAGE","剑圣","Sword Sage","储君","能力","稀有","自身",0,[],[2,null,[],"本场战斗中，君王之剑获得1层重放，后续每次使用时额外打出一次","combat"],[1,null,[],"本场战斗中，君王之剑获得1层重放，后续每次使用时额外打出一次","combat"],23,"",["SOVEREIGN_BLADE"]],
["TYRANNY","暴政","Tyranny","储君","能力","稀有","自身",0,[],[1,null,[],"每回合开始时抽1张，再消耗1张手牌"],[1,null,["固有"],"每回合开始时抽1张，再消耗1张手牌"],23,"消耗的是选定的手牌。暴政自身为能力牌。",[]],
["VOID_FORM","虚空形态","Void Form","储君","能力","稀有","自身",0,[],[3,null,["虚无"],"立即结束本回合，之后每回合前2张出牌免费","mixed"],[3,null,[],"立即结束本回合，之后每回合前2张出牌免费","mixed"],23,"",[]],
["METEOR_SHOWER","流星雨","Meteor Shower","储君","攻击","先古","全体敌人",0,[],[0,2,[],"先对全体敌人各造成14点伤害，再对存活的敌人各施加2层虚弱和2层易伤。若由古老牙齿替换「陨星」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],[0,2,[],"先对全体敌人各造成21点伤害，再对存活的敌人各施加2层虚弱和2层易伤。若由古老牙齿替换「陨星」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],25,"",["FALLING_STAR"]],
["THE_SEALED_THRONE","封印王座","The Sealed Throne","储君","能力","先古","自身",0,[],[1,3,[],"每出1张牌，辉星＋1"],[0,3,[],"每出1张牌，辉星＋1"],9,"",[]],
["STRIKE_NECROBINDER","打击","Strike","亡灵契约师","攻击","基础","指定敌人",0,["打击"],[1,null,[],"伤害6。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"伤害9。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],26,"",[]],
["UNLEASH","出击","Unleash","亡灵契约师","攻击","基础","指定敌人",0,["奥斯提攻击"],[1,null,[],"奥斯提伤害为6＋他的当前生命值"],[1,null,[],"奥斯提伤害为9＋他的当前生命值"],27,"",[]],
["BODYGUARD","护卫","Bodyguard","亡灵契约师","技能","基础","自身",0,[],[1,null,[],"召唤5"],[1,null,[],"召唤7"],27,"",[]],
["DEFEND_NECROBINDER","防御","Defend","亡灵契约师","技能","基础","自身",0,["防御"],[1,null,[],"格挡5。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"格挡8。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],26,"",[]],
["BLIGHT_STRIKE","荒疫打击","Blight Strike","亡灵契约师","攻击","普通","指定敌人",0,["打击"],[1,null,[],"造成9点伤害，按此击结算的伤害施加等量灾厄，包括被格挡的部分"],[1,null,[],"造成11点伤害，按此击结算的伤害施加等量灾厄，包括被格挡的部分"],28,"",[]],
["DEFILE","玷污","Defile","亡灵契约师","攻击","普通","指定敌人",0,[],[1,null,["虚无"],"伤害13"],[1,null,["虚无"],"伤害17"],28,"",[]],
["DRAIN_POWER","能量汲取","Drain Power","亡灵契约师","攻击","普通","指定敌人",0,[],[1,null,[],"先造成10点伤害，再随机升级弃牌堆中的2张牌，升级仅持续至本场战斗结束","combat"],[1,null,[],"先造成12点伤害，再随机升级弃牌堆中的3张牌，升级仅持续至本场战斗结束","combat"],28,"",[]],
["FLATTEN","重压","Flatten","亡灵契约师","攻击","普通","指定敌人",0,["奥斯提攻击"],[2,null,[],"奥斯提伤害12，他本回合已攻击过则本牌为0费","count"],[2,null,[],"奥斯提伤害16，他本回合已攻击过则本牌为0费","count"],28,"",[]],
["GRAVEBLAST","坟冢爆射","Graveblast","亡灵契约师","攻击","普通","指定敌人",0,[],[1,null,["消耗"],"伤害4，从弃牌堆取回1张到手中"],[1,null,[],"伤害6，从弃牌堆取回1张到手中"],28,"",[]],
["POKE","戳击","Poke","亡灵契约师","攻击","普通","指定敌人",0,["奥斯提攻击"],[0,null,[],"奥斯提伤害6"],[0,null,[],"奥斯提伤害9"],28,"",[]],
["REAP","收割","Reap","亡灵契约师","攻击","普通","指定敌人",0,[],[3,null,["保留"],"伤害27"],[3,null,["保留"],"伤害33"],28,"",[]],
["REAVE","剥夺","Reave","亡灵契约师","攻击","普通","指定敌人",0,[],[1,null,[],"伤害10，往抽牌堆加入1张灵魂"],[1,null,[],"伤害13，往抽牌堆加入1张灵魂+"],28,"",["SOUL"]],
["SCULPTING_STRIKE","雕琢打击","Sculpting Strike","亡灵契约师","攻击","普通","指定敌人",0,["打击"],[1,null,[],"造成9点伤害，再让1张手牌在本场战斗中获得虚无","combat"],[1,null,[],"造成12点伤害，再让2张手牌在本场战斗中获得虚无","combat"],28,"",[]],
["SNAP","响指","Snap","亡灵契约师","攻击","普通","指定敌人",0,["奥斯提攻击"],[1,null,[],"奥斯提造成7点伤害，再让1张手牌在本场战斗中获得保留","combat"],[1,null,[],"奥斯提造成10点伤害，再让1张手牌在本场战斗中获得保留","combat"],28,"",[]],
["SOW","播种","Sow","亡灵契约师","攻击","普通","全体敌人",0,[],[2,null,["保留"],"全体伤害12"],[2,null,["保留"],"全体伤害16"],28,"",[]],
["AFTERLIFE","来生","Afterlife","亡灵契约师","技能","普通","自身",0,[],[1,null,["消耗"],"召唤6"],[1,null,["消耗"],"召唤9"],28,"",[]],
["DEFY","违逆","Defy","亡灵契约师","技能","普通","指定敌人",0,[],[1,null,["虚无"],"格挡6，施加1层虚弱"],[1,null,["虚无"],"格挡9，施加1层虚弱"],28,"",[]],
["FEAR","恐惧","Fear","亡灵契约师","技能","普通","指定敌人",0,[],[1,null,["虚无"],"施加2层易伤"],[1,null,["虚无"],"施加3层易伤"],28,"",[]],
["GRAVE_WARDEN","守墓人","Grave Warden","亡灵契约师","技能","普通","自身",0,[],[1,null,[],"格挡8，往抽牌堆加入1张灵魂"],[1,null,[],"格挡11，往抽牌堆加入1张灵魂"],28,"",["SOUL"]],
["INVOKE","唤起","Invoke","亡灵契约师","技能","普通","自身",0,[],[1,null,[],"下回合召唤2，并获得2能量","next_turn"],[1,null,[],"下回合召唤3，并获得3能量","next_turn"],28,"",[]],
["NEGATIVE_PULSE","负能量脉冲","Negative Pulse","亡灵契约师","技能","普通","全体敌人",0,[],[1,null,[],"格挡5，全体敌人各受7层灾厄"],[1,null,[],"格挡6，全体敌人各受11层灾厄"],28,"",[]],
["PULL_AGGRO","吸引仇恨","Pull Aggro","亡灵契约师","技能","普通","自身",0,[],[2,null,[],"召唤4，格挡7"],[2,null,[],"召唤5，格挡9"],28,"",[]],
["SCOURGE","鞭打","Scourge","亡灵契约师","技能","普通","指定敌人",0,[],[1,null,[],"施加13层灾厄，抽1张"],[1,null,[],"施加16层灾厄，抽2张"],28,"",[]],
["WISP","鬼火","Wisp","亡灵契约师","技能","普通","自身",0,[],[0,null,["消耗"],"能量＋1"],[0,null,["消耗","保留"],"能量＋1"],28,"",[]],
["BONE_SHARDS","碎骨","Bone Shards","亡灵契约师","攻击","罕见","全体敌人",0,["奥斯提攻击"],[1,null,[],"奥斯提存活时，由他对全体造成9伤害，自己获得9格挡，随后奥斯提死亡"],[1,null,[],"奥斯提存活时，由他对全体造成12伤害，自己获得12格挡，随后奥斯提死亡"],29,"",[]],
["BURY","埋葬","Bury","亡灵契约师","攻击","罕见","指定敌人",0,[],[4,null,[],"伤害52"],[4,null,[],"伤害63"],29,"",[]],
["DEATH_MARCH","死亡行军","Death March","亡灵契约师","攻击","罕见","指定敌人",0,[],[0,null,[],"伤害为4＋4×你本回合行动期间抽到的牌数。回合开始时的常规抽牌和额外起手抽牌均不计","count"],[0,null,[],"伤害为6＋6×你本回合行动期间抽到的牌数。回合开始时的常规抽牌和额外起手抽牌均不计","count"],29,"",[]],
["DEBILITATE","摧残","Debilitate","亡灵契约师","攻击","罕见","指定敌人",0,[],[1,null,[],"先造成10点伤害。使目标身上的易伤和虚弱效果在接下来2回合内翻倍，不会额外施加这两种状态或翻倍其层数","mixed"],[1,null,[],"先造成12点伤害。使目标身上的易伤和虚弱效果在接下来3回合内翻倍，不会额外施加这两种状态或翻倍其层数","mixed"],29,"",[]],
["FETCH","取回","Fetch","亡灵契约师","攻击","罕见","指定敌人",0,["奥斯提攻击"],[0,null,[],"奥斯提伤害3，本牌本回合首次打出时抽1张","count"],[0,null,[],"奥斯提伤害6，本牌本回合首次打出时抽1张","count"],29,"",[]],
["HIGH_FIVE","击掌","High Five","亡灵契约师","攻击","罕见","全体敌人",0,["奥斯提攻击"],[2,null,[],"奥斯提先对全体敌人各造成11点伤害，再各施加2层易伤"],[2,null,[],"奥斯提先对全体敌人各造成13点伤害，再各施加3层易伤"],29,"",[]],
["PULL_FROM_BELOW","亡魂牵引","Pull from Below","亡灵契约师","攻击","罕见","指定敌人",0,[],[1,null,[],"本场战斗你每打出过1张虚无牌，便命中1次，每次伤害5。仅因回合结束而消耗的牌不计","battle_count"],[1,null,[],"本场战斗你每打出过1张虚无牌，便命中1次，每次伤害7。仅因回合结束而消耗的牌不计","battle_count"],29,"",[]],
["RATTLE","猛晃","Rattle","亡灵契约师","攻击","罕见","指定敌人",0,["奥斯提攻击"],[1,null,[],"奥斯提每击伤害7。本回合此前他每实际发动1次攻击，本牌多命中1次。多段算一次，死亡时未发动的攻击不计","count"],[1,null,[],"奥斯提每击伤害9。本回合此前他每实际发动1次攻击，本牌多命中1次。多段算一次，死亡时未发动的攻击不计","count"],29,"",[]],
["RIGHT_HAND_HAND","得力助手","Right Hand Hand","亡灵契约师","攻击","罕见","指定敌人",0,["奥斯提攻击"],[0,null,[],"奥斯提伤害4，每打出1张能量费用至少为2的牌，便从弃牌堆取回本牌"],[0,null,[],"奥斯提伤害6，每打出1张能量费用至少为2的牌，便从弃牌堆取回本牌"],29,"",[]],
["SEVERANCE","切断","Severance","亡灵契约师","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害13，往抽牌堆、手中和弃牌堆各加入1张灵魂"],[2,null,[],"伤害18，往抽牌堆、手中和弃牌堆各加入1张灵魂"],29,"",["SOUL"]],
["SIC_EM","紧追不放","Sic 'Em","亡灵契约师","攻击","罕见","指定敌人",0,["奥斯提攻击"],[1,null,[],"奥斯提伤害5，本回合他随后每命中该目标1次，便召唤3","turn"],[1,null,[],"奥斯提伤害6，本回合他随后每命中该目标1次，便召唤4","turn"],29,"",[]],
["VEILPIERCER","刺破帷幕","Veilpiercer","亡灵契约师","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害10，下一张打出的虚无牌为0费，可跨回合保留至打出符合条件的牌","pending"],[1,null,[],"伤害13，下一张打出的虚无牌为0费，可跨回合保留至打出符合条件的牌","pending"],29,"",[]],
["BORROWED_TIME","预借时间","Borrowed Time","亡灵契约师","技能","罕见","自身",0,[],[1,null,[],"能量＋4，本回合所有牌的能量费用＋1","turn"],[1,null,[],"能量＋6，本回合所有牌的能量费用＋1","turn"],29,"",[]],
["CAPTURE_SPIRIT","捕捉灵魂","Capture Spirit","亡灵契约师","技能","罕见","指定敌人",0,[],[1,null,[],"目标失去3生命，往抽牌堆加入3张灵魂"],[1,null,[],"目标失去4生命，往抽牌堆加入4张灵魂"],29,"",["SOUL"]],
["CLEANSE","洁净","Cleanse","亡灵契约师","技能","罕见","自身",0,[],[1,null,[],"召唤3，从抽牌堆选1张消耗"],[1,null,[],"召唤5，从抽牌堆选1张消耗"],29,"",[]],
["DEATHS_DOOR","死亡之门","Death's Door","亡灵契约师","技能","罕见","自身",0,[],[1,null,[],"格挡6，若本回合已施加过灾厄，额外获得2次同量格挡","count"],[1,null,[],"格挡7，若本回合已施加过灾厄，额外获得2次同量格挡","count"],29,"",[]],
["DEATHBRINGER","死亡使者","Deathbringer","亡灵契约师","技能","罕见","全体敌人",0,[],[2,null,[],"全体敌人各受21层灾厄和1层虚弱"],[2,null,[],"全体敌人各受26层灾厄和1层虚弱"],29,"",[]],
["DELAY","拖延","Delay","亡灵契约师","技能","罕见","自身",0,[],[2,null,[],"格挡11，下回合能量＋1","mixed"],[2,null,[],"格挡13，下回合能量＋2","mixed"],29,"",[]],
["DIRGE","挽歌","Dirge","亡灵契约师","技能","罕见","自身",0,[],["X",null,["消耗"],"执行X次召唤，每次召唤3，再往抽牌堆加入X张灵魂"],["X",null,["消耗"],"执行X次召唤，每次召唤4，再往抽牌堆加入X张灵魂+"],29,"",["SOUL"]],
["DREDGE","清淤","Dredge","亡灵契约师","技能","罕见","自身",0,[],[1,null,["消耗"],"从弃牌堆取回3张到手中"],[1,null,["消耗","保留"],"从弃牌堆取回3张到手中"],29,"",[]],
["ENFEEBLING_TOUCH","弱化之触","Enfeebling Touch","亡灵契约师","技能","罕见","指定敌人",0,[],[1,null,["虚无"],"本回合目标力量－8，回合结束时撤销这部分变化","turn"],[1,null,["虚无"],"本回合目标力量－11，回合结束时撤销这部分变化","turn"],29,"",[]],
["LEGION_OF_BONE","骸骨军团","Legion of Bone","亡灵契约师","技能","罕见","全队",1,[],[2,null,[],"你和每名队友各自召唤6，分别作用于各自的奥斯提"],[2,null,[],"你和每名队友各自召唤8，分别作用于各自的奥斯提"],30,"",[],null,{"actor":"自己","recipient":"全队（含自己）"}],
["MELANCHOLY","忧郁","Melancholy","亡灵契约师","技能","罕见","自身",0,[],[3,null,[],"获得13点格挡。本场战斗任意单位每死亡1次，这张牌就减1费，含敌人、队友和双方召唤物","battle_count"],[3,null,[],"获得17点格挡。本场战斗任意单位每死亡1次，这张牌就减1费，含敌人、队友和双方召唤物","battle_count"],29,"",[]],
["NO_ESCAPE","无处可逃","No Escape","亡灵契约师","技能","罕见","指定敌人",0,[],[1,null,[],"先读取目标原有的灾厄，再施加10层灾厄，原有灾厄每满10层额外施加5层。本次新增层数不参与计算"],[1,null,[],"先读取目标原有的灾厄，再施加15层灾厄，原有灾厄每满10层额外施加5层。本次新增层数不参与计算"],29,"",[]],
["PARSE","领会","Parse","亡灵契约师","技能","罕见","自身",0,[],[1,null,["虚无"],"抽3张"],[1,null,["虚无"],"抽4张"],29,"",[]],
["PUTREFY","腐败","Putrefy","亡灵契约师","技能","罕见","指定敌人",0,[],[1,null,["消耗"],"施加2层虚弱和2层易伤"],[1,null,["消耗"],"施加3层虚弱和3层易伤"],29,"",[]],
["SPUR","增生","Spur","亡灵契约师","技能","罕见","自身",0,[],[1,null,["保留"],"召唤3，为奥斯提恢复5生命"],[1,null,["保留"],"召唤5，为奥斯提恢复7生命"],29,"",[]],
["UNDERWORLD","幽冥之界","Underworld","亡灵契约师","技能","罕见","自身",1,[],[2,null,["消耗"],"本回合，队友每次造成攻击伤害，受击敌人就获得等量灾厄。被格挡的部分也计入","turn"],[2,null,[],"本回合，队友每次造成攻击伤害，受击敌人就获得等量灾厄。被格挡的部分也计入","turn"],30,"",[],null,{"actor":"所有队友（不含自己）","recipient":"队友攻击的敌人","detail":"队友的奥斯提攻击也计算。你和你自己的奥斯提攻击均不触发。"}],
["CALCIFY","钙化","Calcify","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"奥斯提每次攻击的伤害＋4"],[1,null,[],"奥斯提每次攻击的伤害＋6"],29,"",[]],
["COUNTDOWN","倒数计时","Countdown","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"回合开始时，随机给1名敌人施加6层灾厄"],[1,null,[],"回合开始时，随机给1名敌人施加9层灾厄"],29,"",[]],
["DANSE_MACABRE","死亡之舞","Danse Macabre","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"每打出1张能量费用至少为2的牌，格挡4"],[1,null,[],"每打出1张能量费用至少为2的牌，格挡6"],29,"",[]],
["FRIENDSHIP","友谊","Friendship","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，力量－2，此后每回合开始时能量＋1","combat"],[1,null,[],"本场战斗中，力量－1，此后每回合开始时能量＋1","combat"],29,"",[]],
["HAUNT","纠缠","Haunt","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"每打出1张灵魂，随机使1名敌人失去7生命"],[1,null,[],"每打出1张灵魂，随机使1名敌人失去9生命"],29,"",["SOUL"]],
["LETHALITY","致死性","Lethality","亡灵契约师","能力","罕见","自身",0,[],[1,null,["虚无"],"本场战斗中，你每回合的首张攻击牌多造成50%伤害，队友的攻击不占次数","combat"],[1,null,["虚无"],"本场战斗中，你每回合的首张攻击牌多造成75%伤害，队友的攻击不占次数","combat"],29,"",[]],
["PAGESTORM","书页风暴","Pagestorm","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"每抽到1张带虚无的牌，额外抽1张"],[0,null,[],"每抽到1张带虚无的牌，额外抽1张"],29,"",[]],
["SHROUD","厄运之衣","Shroud","亡灵契约师","能力","罕见","自身",0,[],[1,null,[],"本场战斗中，你每成功施加一次灾厄就获得3点格挡。单次多层只算一次，多个目标分别计算","combat"],[1,null,[],"本场战斗中，你每成功施加一次灾厄就获得4点格挡。单次多层只算一次，多个目标分别计算","combat"],29,"",[]],
["SLEIGHT_OF_FLESH","血肉戏法","Sleight of Flesh","亡灵契约师","能力","罕见","自身",0,[],[2,null,[],"每次给敌人施加负面状态，该敌人受到9伤害"],[2,null,[],"每次给敌人施加负面状态，该敌人受到13伤害"],29,"",[]],
["SOULBOUND","灵魂绑定","Soulbound","亡灵契约师","能力","罕见","指定队友",1,[],[1,null,[],"选1名队友。本场战斗中，你每生成1张灵魂，就在该队友的抽牌堆加入1张基础版灵魂","combat"],[1,null,["固有"],"选1名队友。本场战斗中，你每生成1张灵魂，就在该队友的抽牌堆加入1张基础版灵魂","combat"],30,"",["SOUL"],null,{"actor":"自己","recipient":"选定的队友","detail":"即使你生成升级版灵魂，队友获得的仍是基础版。一次生成多张时按张数计算。"}],
["BANSHEES_CRY","女妖之嚎","Banshee's Cry","亡灵契约师","攻击","稀有","全体敌人",0,[],[9,null,[],"全体伤害33。本场战斗你每打出过1张虚无牌，本牌减2费。仅因回合结束而消耗的牌不计","battle_count"],[7,null,[],"全体伤害33。本场战斗你每打出过1张虚无牌，本牌减2费。仅因回合结束而消耗的牌不计","battle_count"],31,"",[]],
["ERADICATE","根除","Eradicate","亡灵契约师","攻击","稀有","指定敌人",0,[],["X",null,["保留"],"连击X次，每次伤害11"],["X",null,["保留"],"连击X次，每次伤害14"],31,"",[]],
["HANG","吊杀","Hang","亡灵契约师","攻击","稀有","指定敌人",0,[],[1,null,[],"先对目标造成伤害，初始为10点。随后本场战斗所有吊杀对该目标的伤害翻倍，可反复叠乘。不同敌人分别计算","combat"],[1,null,[],"先对目标造成伤害，初始为13点。随后本场战斗所有吊杀对该目标的伤害翻倍，可反复叠乘。不同敌人分别计算","combat"],31,"",[]],
["MISERY","苦难","Misery","亡灵契约师","攻击","稀有","指定敌人",0,[],[0,null,[],"伤害7，将目标身上的全部负面效果也施加给其余敌人"],[0,null,["保留"],"伤害9，将目标身上的全部负面效果也施加给其余敌人"],31,"",[]],
["SOUL_STORM","灵魂风暴","Soul Storm","亡灵契约师","攻击","稀有","指定敌人",0,[],[1,null,[],"伤害为9＋4×自己消耗牌堆中的灵魂张数"],[1,null,[],"伤害为9＋6×自己消耗牌堆中的灵魂张数"],31,"",["SOUL"]],
["SQUEEZE","榨取","Squeeze","亡灵契约师","攻击","稀有","指定敌人",0,["奥斯提攻击"],[3,null,[],"奥斯提伤害为25＋5×你所有区域里的其他奥斯提攻击牌数。消耗堆与其他榨取计入，本牌除外"],[3,null,[],"奥斯提伤害为30＋6×你所有区域里的其他奥斯提攻击牌数。消耗堆与其他榨取计入，本牌除外"],31,"",[]],
["THE_SCYTHE","巨镰","The Scythe","亡灵契约师","攻击","稀有","指定敌人",0,[],[2,null,["消耗"],"先按当前伤害攻击，初始为13点。随后这张巨镰的伤害永久增加5点，从下次打出起生效，本局跨战斗保留","run"],[2,null,["消耗"],"先按当前伤害攻击，初始为13点。随后这张巨镰的伤害永久增加7点，从下次打出起生效，本局跨战斗保留","run"],31,"",[]],
["TIMES_UP","大限已至","Time's Up","亡灵契约师","攻击","稀有","指定敌人",0,[],[2,null,[],"伤害等于目标的灾厄层数"],[2,null,["保留"],"伤害等于目标的灾厄层数"],31,"",[]],
["EIDOLON","幻景","Eidolon","亡灵契约师","技能","稀有","自身",0,[],[2,null,["消耗"],"将消耗牌堆里带虚无的牌全部打出"],[1,null,["消耗"],"将消耗牌堆里带虚无的牌全部打出"],31,"",[]],
["END_OF_DAYS","末日降临","End of Days","亡灵契约师","技能","稀有","全体敌人",0,[],[3,null,[],"全体敌人各受29层灾厄，随即击杀灾厄层数达到当前生命值的所有敌人"],[3,null,[],"全体敌人各受37层灾厄，随即击杀灾厄层数达到当前生命值的所有敌人"],31,"",[]],
["GLIMPSE_BEYOND","彼岸一瞥","Glimpse Beyond","亡灵契约师","技能","稀有","全队",1,[],[1,null,["消耗"],"你和每名队友的抽牌堆各加入3张灵魂"],[1,null,["消耗"],"你和每名队友的抽牌堆各加入4张灵魂"],32,"",["SOUL"],null,{"actor":"自己","recipient":"全队（含自己）"}],
["OBLIVION","湮灭","Oblivion","亡灵契约师","技能","稀有","指定敌人",0,[],[0,null,[],"此后至本回合结束，每打出1张牌便向目标施加3层灾厄","turn"],[0,null,[],"此后至本回合结束，每打出1张牌便向目标施加4层灾厄","turn"],31,"",[]],
["REANIMATE","死者苏生","Reanimate","亡灵契约师","技能","稀有","自身",0,[],[3,null,["消耗"],"召唤20"],[3,null,["消耗"],"召唤25"],31,"",[]],
["SACRIFICE","牺牲","Sacrifice","亡灵契约师","技能","稀有","自身",0,[],[1,null,["保留"],"奥斯提存活时，牺牲他并获得其生命上限3倍的格挡"],[0,null,["保留"],"奥斯提存活时，牺牲他并获得其生命上限3倍的格挡"],31,"",[]],
["SEANCE","降灵","Seance","亡灵契约师","技能","稀有","自身",0,[],[1,null,["虚无"],"把抽牌堆中1张牌变成灵魂"],[0,null,["虚无"],"把抽牌堆中1张牌变成灵魂"],31,"",["SOUL"]],
["SHARED_FATE","命运同担","Shared Fate","亡灵契约师","技能","稀有","指定敌人",0,[],[0,null,["消耗"],"自己力量－2，目标力量－2，持续至本场战斗结束","combat"],[0,null,["消耗"],"自己力量－2，目标力量－3，持续至本场战斗结束","combat"],31,"",[]],
["TRANSFIGURE","重构","Transfigure","亡灵契约师","技能","稀有","自身",0,[],[1,null,["消耗"],"选1张手牌，赋予重放并让其能量费用增加1点，两项改变均持续至本场战斗结束","combat"],[1,null,[],"选1张手牌，赋予重放并让其能量费用增加1点，两项改变均持续至本场战斗结束","combat"],31,"",[]],
["UNDEATH","不死","Undeath","亡灵契约师","技能","稀有","自身",0,[],[0,null,[],"格挡7，复制本牌1张放入弃牌堆"],[0,null,[],"格挡9，复制本牌1张放入弃牌堆"],31,"",[]],
["CACOPHONY","不谐合曲","Cacophony","亡灵契约师","能力","稀有","自身",1,[],[2,null,[],"能力生效后，全队实际抽牌数每累计到33张牌，就对随机1名敌人造成66点伤害。计数跨回合保留","battle_count"],[2,null,[],"能力生效后，全队实际抽牌数每累计到33张牌，就对随机1名敌人造成99点伤害。计数跨回合保留","battle_count"],32,"",[],null,{"actor":"全队（含自己）","recipient":"随机一名敌人","detail":"你和队友共用计数。回合开始时的抽牌计入，因手牌已满而跳过的抽牌不计。"}],
["CALL_OF_THE_VOID","虚空之唤","Call of the Void","亡灵契约师","能力","稀有","自身",0,[],[1,null,[],"回合开始时，获得1张带虚无的随机手牌"],[1,null,["固有"],"回合开始时，获得1张带虚无的随机手牌"],31,"",[]],
["DEMESNE","领域","Demesne","亡灵契约师","能力","稀有","自身",0,[],[3,null,["虚无"],"回合开始时，能量＋1且多抽1张"],[2,null,["虚无"],"回合开始时，能量＋1且多抽1张"],31,"",[]],
["DEVOUR_LIFE","吞噬生命","Devour Life","亡灵契约师","能力","稀有","自身",0,[],[1,null,[],"每打出1张灵魂，召唤1"],[1,null,[],"每打出1张灵魂，召唤2"],31,"",["SOUL"]],
["NECRO_MASTERY","亡灵精通","Necro Mastery","亡灵契约师","能力","稀有","自身",0,[],[2,null,[],"召唤5，此后奥斯提每次损失生命，所有敌人各损失同等生命"],[2,null,[],"召唤8，此后奥斯提每次损失生命，所有敌人各损失同等生命"],31,"",[]],
["NEUROSURGE","精神过载","Neurosurge","亡灵契约师","能力","稀有","自身",0,[],[0,null,[],"能量＋3，抽2张，此后每回合开始时自身增加3层灾厄"],[0,null,[],"能量＋4，抽2张，此后每回合开始时自身增加3层灾厄"],31,"",[]],
["REAPER_FORM","死神形态","Reaper Form","亡灵契约师","能力","稀有","自身",0,[],[3,null,[],"本场战斗中，你和你的奥斯提每次造成攻击伤害，给受击敌人施加等量灾厄。被格挡部分计入，队友的攻击不计","combat"],[3,null,["保留"],"本场战斗中，你和你的奥斯提每次造成攻击伤害，给受击敌人施加等量灾厄。被格挡部分计入，队友的攻击不计","combat"],31,"",[]],
["SENTRY_MODE","哨卫模式","Sentry Mode","亡灵契约师","能力","稀有","自身",0,[],[2,null,[],"回合开始时，手中加入1张扫荡凝视"],[1,null,[],"回合开始时，手中加入1张扫荡凝视"],31,"",["SWEEPING_GAZE"]],
["SPIRIT_OF_ASH","灰烬之灵","Spirit of Ash","亡灵契约师","能力","稀有","自身",0,[],[1,null,[],"每打出1张虚无牌，格挡4"],[1,null,[],"每打出1张虚无牌，格挡5"],31,"",[]],
["PROTECTOR","守护者","Protector","亡灵契约师","攻击","先古","指定敌人",0,["奥斯提攻击"],[1,null,[],"奥斯提伤害为10＋他的生命上限。若由古老牙齿替换「出击」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],[0,null,[],"奥斯提伤害为15＋他的生命上限。若由古老牙齿替换「出击」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],33,"按奥斯提的生命上限计算，与出击使用当前生命值的算法不同。",["UNLEASH"]],
["FORBIDDEN_GRIMOIRE","禁忌魔典","Forbidden Grimoire","亡灵契约师","能力","先古","自身",0,[],[2,null,["永恒"],"战斗结束时，可从牌组中移除自选的1张牌"],[1,null,["永恒"],"战斗结束时，可从牌组中移除自选的1张牌"],9,"",[]],
["STRIKE_DEFECT","打击","Strike","故障机器人","攻击","基础","指定敌人",0,["打击"],[1,null,[],"伤害6。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"伤害9。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],34,"",[]],
["DEFEND_DEFECT","防御","Defend","故障机器人","技能","基础","自身",0,["防御"],[1,null,[],"格挡5。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"格挡8。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],34,"",[]],
["DUALCAST","双重释放","Dualcast","故障机器人","技能","基础","自身",0,[],[1,null,[],"最右侧的充能球连续激发2次"],[0,null,[],"最右侧的充能球连续激发2次"],35,"",[]],
["ZAP","电击","Zap","故障机器人","技能","基础","自身",0,[],[1,null,[],"生成1个闪电球"],[0,null,[],"生成1个闪电球"],35,"",[]],
["BALL_LIGHTNING","球状闪电","Ball Lightning","故障机器人","攻击","普通","指定敌人",0,[],[1,null,[],"伤害7，生成1个闪电球"],[1,null,[],"伤害10，生成1个闪电球"],36,"",[]],
["BARRAGE","弹幕齐射","Barrage","故障机器人","攻击","普通","指定敌人",0,[],[1,null,[],"按你当前持有的充能球个数，每有1个就命中1次，每次伤害5。空栏和已经移走的球不计"],[1,null,[],"按你当前持有的充能球个数，每有1个就命中1次，每次伤害7。空栏和已经移走的球不计"],36,"",[]],
["BEAM_CELL","光束射线","Beam Cell","故障机器人","攻击","普通","指定敌人",0,[],[0,null,[],"先造成3点伤害，再施加1层易伤。本次攻击不享受新施加的易伤"],[0,null,[],"先造成4点伤害，再施加2层易伤。本次攻击不享受新施加的易伤"],36,"",[]],
["CLAW","爪击","Claw","故障机器人","攻击","普通","指定敌人",0,[],[0,null,[],"先按当前伤害攻击，初始为3点。随后你所有爪击的伤害增加2点，本场战斗后续打出时生效","combat"],[0,null,[],"先按当前伤害攻击，初始为4点。随后你所有爪击的伤害增加3点，本场战斗后续打出时生效","combat"],36,"",[]],
["COLD_SNAP","寒流","Cold Snap","故障机器人","攻击","普通","指定敌人",0,[],[1,null,[],"伤害6，生成1个冰霜球"],[1,null,[],"伤害9，生成1个冰霜球"],36,"",[]],
["COMPILE_DRIVER","编译冲击","Compile Driver","故障机器人","攻击","普通","指定敌人",0,[],[1,null,[],"造成7点伤害，按你当前充能球的种类数抽牌，每种抽1张，同类球只计一次"],[1,null,[],"造成10点伤害，按你当前充能球的种类数抽牌，每种抽1张，同类球只计一次"],36,"",[]],
["FOCUSED_STRIKE","集中打击","Focused Strike","故障机器人","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害9，本回合集中＋1，回合结束时撤销这部分变化","turn"],[1,null,[],"伤害11，本回合集中＋2，回合结束时撤销这部分变化","turn"],36,"",[]],
["GO_FOR_THE_EYES","眼部攻击","Go for the Eyes","故障机器人","攻击","普通","指定敌人",0,[],[0,null,[],"伤害3，若目标正打算攻击，施加1层虚弱"],[0,null,[],"伤害4，若目标正打算攻击，施加2层虚弱"],36,"",[]],
["GUNK_UP","污秽攻击","Gunk Up","故障机器人","攻击","普通","指定敌人",0,[],[1,null,[],"连击3次，每次伤害4，往弃牌堆加入1张黏液"],[1,null,[],"连击3次，每次伤害5，往弃牌堆加入1张黏液"],36,"",["SLIMED"]],
["MOMENTUM_STRIKE","趁势打击","Momentum Strike","故障机器人","攻击","普通","指定敌人",0,["打击"],[1,null,[],"先造成11点伤害，之后只有这张牌在本场战斗中的费用降至0，本次不退费","combat"],[1,null,[],"先造成15点伤害，之后只有这张牌在本场战斗中的费用降至0，本次不退费","combat"],36,"",[]],
["SWEEPING_BEAM","扫荡射线","Sweeping Beam","故障机器人","攻击","普通","全体敌人",0,[],[1,null,[],"全体伤害6，抽1张"],[1,null,[],"全体伤害9，抽1张"],36,"",[]],
["UPROAR","骚动","Uproar","故障机器人","攻击","普通","指定敌人",0,[],[2,null,[],"连击2次，每次伤害6，再从抽牌堆随机打出1张攻击牌"],[2,null,[],"连击2次，每次伤害8，再从抽牌堆随机打出1张攻击牌"],36,"",[]],
["BOOST_AWAY","高速脱离","Boost Away","故障机器人","技能","普通","自身",0,[],[0,null,[],"格挡6，往弃牌堆加入1张晕眩"],[0,null,[],"格挡9，往弃牌堆加入1张晕眩"],36,"",["DAZED"]],
["CHARGE_BATTERY","充电","Charge Battery","故障机器人","技能","普通","自身",0,[],[1,null,[],"格挡7，下回合能量＋1","mixed"],[1,null,[],"格挡10，下回合能量＋1","mixed"],36,"",[]],
["COOLHEADED","冷静头脑","Coolheaded","故障机器人","技能","普通","自身",0,[],[1,null,[],"生成1个冰霜球，抽1张"],[1,null,[],"生成1个冰霜球，抽2张"],36,"",[]],
["HOLOGRAM","全息影像","Hologram","故障机器人","技能","普通","自身",0,[],[1,null,["消耗"],"格挡3，从弃牌堆取回1张到手中"],[1,null,[],"格挡5，从弃牌堆取回1张到手中"],36,"",[]],
["HOTFIX","热修复","Hotfix","故障机器人","技能","普通","自身",0,[],[0,null,["消耗"],"本回合集中＋2，回合结束时撤销这部分变化","turn"],[0,null,[],"本回合集中＋2，回合结束时撤销这部分变化","turn"],36,"",[]],
["LEAP","飞跃","Leap","故障机器人","技能","普通","自身",0,[],[1,null,[],"格挡9"],[1,null,[],"格挡12"],36,"",[]],
["LIGHTNING_ROD","引雷针","Lightning Rod","故障机器人","技能","普通","自身",0,[],[1,null,[],"先获得4点格挡。从下回合起，连续2个回合开始时各生成1个闪电球","mixed"],[1,null,[],"先获得7点格挡。从下回合起，连续2个回合开始时各生成1个闪电球","mixed"],36,"",[]],
["TURBO","内核加速","TURBO","故障机器人","技能","普通","自身",0,[],[0,null,[],"能量＋2，往弃牌堆加入1张虚空"],[0,null,[],"能量＋3，往弃牌堆加入1张虚空"],36,"",["VOID"]],
["FTL","超越光速","FTL","故障机器人","攻击","罕见","指定敌人",0,[],[0,null,[],"先造成5点伤害。若本回合你在这张牌之前打出的牌少于3张，再抽1张","count"],[0,null,[],"先造成6点伤害。若本回合你在这张牌之前打出的牌少于4张，再抽1张","count"],37,"",[]],
["NULL","空值","Null","故障机器人","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害10，施加1层虚弱，生成1个黑暗球"],[2,null,[],"伤害13，施加2层虚弱，生成1个黑暗球"],37,"",[]],
["REFRACT","折射","Refract","故障机器人","攻击","罕见","指定敌人",0,[],[3,null,[],"连击2次，每次伤害10，生成2个玻璃球"],[3,null,[],"连击2次，每次伤害13，生成2个玻璃球"],37,"",[]],
["ROCKET_PUNCH","火箭飞拳","Rocket Punch","故障机器人","攻击","罕见","指定敌人",0,[],[2,null,[],"造成13点伤害，抽1张牌。你每生成1张状态牌，这张牌减1费，减费可跨回合保留，打出后重置","pending"],[2,null,[],"造成14点伤害，抽2张牌。你每生成1张状态牌，这张牌减1费，减费可跨回合保留，打出后重置","pending"],37,"",[]],
["SCRAPE","刮削","Scrape","故障机器人","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害7，抽4张，再丢弃其中所有非0费牌"],[1,null,[],"伤害10，抽5张，再丢弃其中所有非0费牌"],37,"",[]],
["SUNDER","分离","Sunder","故障机器人","攻击","罕见","指定敌人",0,[],[3,null,[],"伤害26，若本牌击杀目标，能量＋3"],[3,null,[],"伤害34，若本牌击杀目标，能量＋3"],37,"",[]],
["SYNTHESIS","人工合成","Synthesis","故障机器人","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害14，下一张打出的能力牌为0费，可跨回合保留至打出符合条件的牌","pending"],[2,null,[],"伤害20，下一张打出的能力牌为0费，可跨回合保留至打出符合条件的牌","pending"],37,"",[]],
["TESLA_COIL","特斯拉线圈","Tesla Coil","故障机器人","攻击","罕见","指定敌人",0,[],[0,null,[],"伤害3，所有闪电球对该目标各触发1次被动"],[0,null,[],"伤害4，所有闪电球对该目标各触发2次被动"],37,"",[]],
["BOOT_SEQUENCE","启动流程","Boot Sequence","故障机器人","技能","罕见","自身",0,[],[0,null,["消耗","固有"],"格挡10"],[0,null,["消耗","固有"],"格挡13"],37,"",[]],
["CHAOS","混沌","Chaos","故障机器人","技能","罕见","自身",0,[],[1,null,[],"随机生成1个充能球"],[1,null,[],"随机生成2个充能球"],37,"",[]],
["CHILL","冰寒","Chill","故障机器人","技能","罕见","自身",0,[],[0,null,["消耗"],"按场上敌人数生成冰霜球，每名敌人对应1个"],[0,null,[],"按场上敌人数生成冰霜球，每名敌人对应1个"],37,"",[]],
["COMPACT","压缩","Compact","故障机器人","技能","罕见","自身",0,[],[1,null,[],"格挡6，手中状态牌全部变为燃料"],[1,null,[],"格挡7，手中状态牌全部变为燃料+"],37,"",["FUEL"]],
["DARKNESS","漆黑","Darkness","故障机器人","技能","罕见","自身",0,[],[1,null,[],"先生成1个黑暗球，再让场上自己的所有黑暗球各触发1次被动，包括新生成的球"],[1,null,[],"先生成1个黑暗球，再让场上自己的所有黑暗球各触发2次被动，包括新生成的球"],37,"",[]],
["DOUBLE_ENERGY","双倍能量","Double Energy","故障机器人","技能","罕见","自身",0,[],[1,null,["消耗"],"先支付本牌费用，再将你剩余的能量翻倍"],[0,null,["消耗"],"先支付本牌费用，再将你剩余的能量翻倍"],37,"",[]],
["ENERGY_SURGE","能量涌动","Energy Surge","故障机器人","技能","罕见","全队",1,[],[1,null,["消耗"],"你和每名队友各立即获得2点能量。出牌费用由你支付"],[1,null,["消耗"],"你和每名队友各立即获得3点能量。出牌费用由你支付"],38,"",[],null,{"actor":"自己","recipient":"全队（含自己）","detail":"按原价支付 1 点能量时，你净增 1 点，队友各增 2 点。升级后你净增 2 点，队友各增 3 点。"}],
["FIGHT_THROUGH","强撑","Fight Through","故障机器人","技能","罕见","自身",0,[],[1,null,[],"格挡13，往弃牌堆加入2张伤口"],[1,null,[],"格挡17，往弃牌堆加入2张伤口"],37,"",["WOUND"]],
["FUSION","聚变","Fusion","故障机器人","技能","罕见","自身",0,[],[1,null,["消耗"],"生成1个等离子球"],[1,null,[],"生成1个等离子球"],37,"",[]],
["GLACIER","冰川","Glacier","故障机器人","技能","罕见","自身",0,[],[2,null,[],"格挡6，生成2个冰霜球"],[2,null,[],"格挡9，生成2个冰霜球"],37,"",[]],
["GLASSWORK","玻璃工艺","Glasswork","故障机器人","技能","罕见","自身",0,[],[1,null,[],"格挡5，生成1个玻璃球"],[1,null,[],"格挡8，生成1个玻璃球"],37,"",[]],
["HIBERNATE","休眠","Hibernate","故障机器人","技能","罕见","自身",1,[],[2,null,[],"本回合你的冰霜球每次提供格挡时，你和每名队友都获得这份格挡。生成2个冰霜球","turn"],[2,null,[],"本回合你的冰霜球每次提供格挡时，你和每名队友都获得这份格挡。生成3个冰霜球","turn"],38,"",[],null,{"actor":"自己","recipient":"全队（含自己）","detail":"只共享你的冰霜球提供的格挡，包括激发和回合结束时的被动效果。"}],
["IGNITION","引火","Ignition","故障机器人","技能","罕见","指定队友",1,[],[1,null,["消耗"],"选1名队友，使其生成1个等离子球"],[1,null,[],"选1名队友，使其生成1个等离子球"],38,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["OVERCLOCK","超频","Overclock","故障机器人","技能","罕见","自身",0,[],[0,null,[],"抽2张，往弃牌堆加入1张灼伤"],[0,null,[],"抽3张，往弃牌堆加入1张灼伤"],37,"",["BURN"]],
["SCAVENGE","内存清理","Scavenge","故障机器人","技能","罕见","自身",0,[],[1,null,[],"消耗1张牌，下回合能量＋2","mixed"],[1,null,[],"消耗1张牌，下回合能量＋3","mixed"],37,"",[]],
["SHADOW_SHIELD","暗影之盾","Shadow Shield","故障机器人","技能","罕见","自身",0,[],[2,null,[],"格挡11，生成1个黑暗球"],[2,null,[],"格挡15，生成1个黑暗球"],37,"",[]],
["SKIM","快速检索","Skim","故障机器人","技能","罕见","自身",0,[],[1,null,[],"抽3张"],[1,null,[],"抽4张"],37,"",[]],
["SYNCHRONIZE","同步","Synchronize","故障机器人","技能","罕见","自身",0,[],[1,null,[],"每有1种不同的充能球，本回合集中＋1，回合结束时撤销这部分变化","turn"],[1,null,[],"每有1种不同的充能球，本回合集中＋2，回合结束时撤销这部分变化","turn"],37,"",[]],
["TEMPEST","暴风雨","Tempest","故障机器人","技能","罕见","自身",0,[],["X",null,[],"生成X个闪电球"],["X",null,[],"生成X＋1个闪电球"],37,"",[]],
["WHITE_NOISE","白噪声","White Noise","故障机器人","技能","罕见","自身",0,[],[1,null,["消耗"],"手中加入1张随机能力牌，本回合可免费打出该牌","turn"],[0,null,["消耗"],"手中加入1张随机能力牌，本回合可免费打出该牌","turn"],37,"",[]],
["BULK_UP","暴涨","Bulk Up","故障机器人","能力","罕见","自身",0,[],[2,null,[],"减少1个充能球栏位，力量＋2，敏捷＋2，持续至本场战斗结束","combat"],[2,null,[],"减少1个充能球栏位，力量＋3，敏捷＋3，持续至本场战斗结束","combat"],37,"",[]],
["CAPACITOR","扩容","Capacitor","故障机器人","能力","罕见","自身",0,[],[1,null,[],"增加2个充能球栏位"],[1,null,[],"增加3个充能球栏位"],37,"",[]],
["FERAL","野性","Feral","故障机器人","能力","罕见","自身",0,[],[2,null,[],"每回合首张打出的0费攻击牌返回手中"],[1,null,[],"每回合首张打出的0费攻击牌返回手中"],37,"",[]],
["HAILSTORM","冰雹风暴","Hailstorm","故障机器人","能力","罕见","自身",0,[],[1,null,[],"己方回合结束时，若有冰霜球，对全体造成6伤害"],[1,null,[],"己方回合结束时，若有冰霜球，对全体造成8伤害"],37,"",[]],
["ITERATION","迭代","Iteration","故障机器人","能力","罕见","自身",0,[],[1,null,[],"每回合首次抽到状态牌时，多抽2张"],[1,null,[],"每回合首次抽到状态牌时，多抽3张"],37,"",[]],
["LOOP","循环","Loop","故障机器人","能力","罕见","自身",0,[],[1,null,[],"回合开始时，最右侧的充能球触发1次被动"],[1,null,[],"回合开始时，最右侧的充能球触发2次被动"],37,"",[]],
["SMOKESTACK","烟囱","Smokestack","故障机器人","能力","罕见","自身",0,[],[1,null,[],"每生成1张状态牌，对全体造成5伤害"],[1,null,[],"每生成1张状态牌，对全体造成7伤害"],37,"",[]],
["STORM","雷暴","Storm","故障机器人","能力","罕见","自身",0,[],[1,null,[],"每打出1张能力牌，生成1个闪电球"],[1,null,[],"每打出1张能力牌，生成2个闪电球"],37,"",[]],
["SUBROUTINE","子程序","Subroutine","故障机器人","能力","罕见","自身",0,[],[1,null,[],"每打出1张能力牌，能量＋1"],[0,null,[],"每打出1张能力牌，能量＋1"],37,"",[]],
["THUNDER","雷霆","Thunder","故障机器人","能力","罕见","自身",0,[],[1,null,[],"每次激发闪电球，给被命中的敌人追加8伤害"],[1,null,[],"每次激发闪电球，给被命中的敌人追加11伤害"],37,"",[]],
["ADAPTIVE_STRIKE","适应打击","Adaptive Strike","故障机器人","攻击","稀有","指定敌人",0,["打击"],[2,null,[],"伤害18，往弃牌堆加入本牌的1张0费复制品"],[2,null,[],"伤害23，往弃牌堆加入本牌的1张0费复制品"],39,"",[]],
["ALL_FOR_ONE","万物一心","All for One","故障机器人","攻击","稀有","指定敌人",0,[],[2,null,[],"伤害10，取回弃牌堆内的全部0费牌到手中"],[2,null,[],"伤害14，取回弃牌堆内的全部0费牌到手中"],39,"",[]],
["FLAK_CANNON","散射炮","Flak Cannon","故障机器人","攻击","稀有","随机敌人",0,[],[2,null,[],"消耗自己手牌、抽牌堆和弃牌堆中的全部状态牌，每消耗1张就随机对1名敌人造成8点伤害"],[2,null,[],"消耗自己手牌、抽牌堆和弃牌堆中的全部状态牌，每消耗1张就随机对1名敌人造成11点伤害"],39,"",[]],
["HELIX_DRILL","螺旋钻击","Helix Drill","故障机器人","攻击","稀有","指定敌人",0,[],[0,null,[],"本回合你在其他牌上每花费1点能量，便命中1次，每次伤害3。本次出牌费用不计","count"],[0,null,[],"本回合你在其他牌上每花费1点能量，便命中1次，每次伤害5。本次出牌费用不计","count"],39,"",[]],
["HYPERBEAM","超能光束","Hyperbeam","故障机器人","攻击","稀有","全体敌人",0,[],[2,null,[],"全体伤害24，本回合集中－3，回合结束时撤销这部分变化","turn"],[2,null,[],"全体伤害30，本回合集中－3，回合结束时撤销这部分变化","turn"],39,"",[]],
["ICE_LANCE","冰之长枪","Ice Lance","故障机器人","攻击","稀有","指定敌人",0,[],[3,null,[],"伤害19，生成3个冰霜球"],[3,null,[],"伤害24，生成3个冰霜球"],39,"",[]],
["METEOR_STRIKE","陨石打击","Meteor Strike","故障机器人","攻击","稀有","指定敌人",0,["打击"],[5,null,[],"伤害24，生成3个等离子球"],[5,null,[],"伤害30，生成3个等离子球"],39,"",[]],
["SHATTER","打碎","Shatter","故障机器人","攻击","稀有","全体敌人",0,[],[1,null,["消耗"],"全体伤害7，自己的全部充能球各激发2次"],[1,null,["消耗"],"全体伤害11，自己的全部充能球各激发2次"],39,"",[]],
["GENETIC_ALGORITHM","遗传算法","Genetic Algorithm","故障机器人","技能","稀有","自身",0,[],[1,null,["消耗"],"先获得本牌当前的格挡，初始为1点。每打出1次，这张牌后续提供的格挡永久增加3点，本局跨战斗保留","run"],[1,null,["消耗"],"先获得本牌当前的格挡，初始为1点。每打出1次，这张牌后续提供的格挡永久增加4点，本局跨战斗保留","run"],39,"",[]],
["IMITATION_LEARNING","模仿学习","Imitation Learning","故障机器人","技能","稀有","指定队友",1,[],[1,null,["消耗"],"选1名队友。该队友接下来打出的2张能力牌，你分别打出1张对应的复制品。剩余次数可跨回合保留","pending"],[1,null,["消耗"],"选1名队友。该队友接下来打出的3张能力牌，你分别打出1张对应的复制品。剩余次数可跨回合保留","pending"],40,"",[],null,{"actor":"选定的队友","recipient":"自己"}],
["MODDED","模组改造","Modded","故障机器人","技能","稀有","自身",0,[],[0,null,[],"增加1个充能球栏位，抽1张牌。随后这张牌本场战斗后续的费用增加1点，可累计","combat"],[0,null,[],"增加1个充能球栏位，抽2张牌。随后这张牌本场战斗后续的费用增加1点，可累计","combat"],39,"",[]],
["MULTI_CAST","多重释放","Multi-Cast","故障机器人","技能","稀有","自身",0,[],["X",null,[],"最右侧的充能球连续激发X次"],["X",null,[],"最右侧的充能球连续激发X＋1次"],39,"",[]],
["RAINBOW","彩虹","Rainbow","故障机器人","技能","稀有","自身",0,[],[2,null,["消耗"],"依次生成闪电球、冰霜球、黑暗球各1个"],[2,null,[],"依次生成闪电球、冰霜球、黑暗球各1个"],39,"",[]],
["REBOOT","重启","Reboot","故障机器人","技能","稀有","自身",0,[],[0,null,["消耗"],"将自己的手牌、抽牌堆和弃牌堆合并洗入抽牌堆，再抽4张。消耗堆不参与"],[0,null,["消耗"],"将自己的手牌、抽牌堆和弃牌堆合并洗入抽牌堆，再抽6张。消耗堆不参与"],39,"",[]],
["SIGNAL_BOOST","信号增强","Signal Boost","故障机器人","技能","稀有","自身",0,[],[1,null,["消耗"],"下一张能力牌额外打出1次，未触发可跨回合保留","pending"],[0,null,["消耗"],"下一张能力牌额外打出1次，未触发可跨回合保留","pending"],39,"",[]],
["SUPERCRITICAL","超临界态","Supercritical","故障机器人","技能","稀有","自身",0,[],[0,null,["消耗"],"能量＋4"],[0,null,["消耗"],"能量＋6"],39,"",[]],
["VOLTAIC","电流相生","Voltaic","故障机器人","技能","稀有","自身",0,[],[3,null,["消耗"],"统计你本场战斗在本次结算前生成过的闪电球总数，再生成等量闪电球，已激发的球也计入","battle_count"],[3,null,[],"统计你本场战斗在本次结算前生成过的闪电球总数，再生成等量闪电球，已激发的球也计入","battle_count"],39,"",[]],
["BUFFER","缓冲","Buffer","故障机器人","能力","稀有","自身",0,[],[2,null,[],"免去接下来1次生命损失，剩余次数可跨回合保留","pending"],[2,null,[],"免去接下来2次生命损失，剩余次数可跨回合保留","pending"],39,"",[]],
["CONSUMING_SHADOW","吞噬暗影","Consuming Shadow","故障机器人","能力","稀有","自身",0,[],[2,null,[],"生成2个黑暗球，己方回合结束时激发最左侧的球"],[2,null,[],"生成3个黑暗球，己方回合结束时激发最左侧的球"],39,"",[]],
["COOLANT","冷却剂","Coolant","故障机器人","能力","稀有","自身",0,[],[1,null,[],"回合开始时，每有1种不同的充能球，格挡2"],[1,null,[],"回合开始时，每有1种不同的充能球，格挡3"],39,"",[]],
["CREATIVE_AI","创造性AI","Creative AI","故障机器人","能力","稀有","自身",0,[],[3,null,[],"回合开始时，手中加入1张随机能力牌"],[2,null,[],"回合开始时，手中加入1张随机能力牌"],39,"",[]],
["DEFRAGMENT","碎片整理","Defragment","故障机器人","能力","稀有","自身",0,[],[1,null,[],"集中＋1，持续至本场战斗结束","combat"],[1,null,[],"集中＋2，持续至本场战斗结束","combat"],39,"",[]],
["ECHO_FORM","回响形态","Echo Form","故障机器人","能力","稀有","自身",0,[],[3,null,["虚无"],"每回合首张打出的牌额外打出1次"],[3,null,[],"每回合首张打出的牌额外打出1次"],39,"",[]],
["MACHINE_LEARNING","机器学习","Machine Learning","故障机器人","能力","稀有","自身",0,[],[1,null,[],"回合开始时，多抽1张"],[1,null,["固有"],"回合开始时，多抽1张"],39,"",[]],
["ONE_FOR_ALL","一心化万","One for All","故障机器人","能力","稀有","全队",1,[],[1,null,[],"本场战斗中，你和每名队友的0费攻击牌每段伤害增加3点","combat"],[1,null,[],"本场战斗中，你和每名队友的0费攻击牌每段伤害增加4点","combat"],40,"",[],null,{"actor":"全队（含自己）","recipient":"全队（含自己）","detail":"按实际花费的能量判断，临时免费的攻击也可享受加成，X 费攻击除外。"}],
["SPINNER","旋转工艺","Spinner","故障机器人","能力","稀有","自身",0,[],[1,null,[],"每回合开始时生成1个玻璃球"],[1,null,[],"立刻生成1个玻璃球，每回合开始时生成1个玻璃球"],39,"",[]],
["TRASH_TO_TREASURE","化废为宝","Trash to Treasure","故障机器人","能力","稀有","自身",0,[],[1,null,[],"每生成1张状态牌，随机生成1个充能球"],[0,null,[],"每生成1张状态牌，随机生成1个充能球"],39,"",[]],
["QUADCAST","四重释放","Quadcast","故障机器人","技能","先古","自身",0,[],[1,null,[],"最右侧的充能球连续激发4次。若由古老牙齿替换「双重释放」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],[0,null,[],"最右侧的充能球连续激发4次。若由古老牙齿替换「双重释放」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],41,"",["DUALCAST"]],
["BIASED_COGNITION","偏差认知","Biased Cognition","故障机器人","能力","先古","自身",0,[],[1,null,[],"本场战斗中，集中＋5，此后每回合开始时集中－1","combat"],[1,null,[],"本场战斗中，集中＋6，此后每回合开始时集中－1","combat"],9,"",[]],
["FOOLISH_SHOT","愚蠢射击","Foolish Shot","愚者","攻击","基础","指定敌人",0,["发射"],[1,null,[],"有箭时发射1箭，伤害15。无箭时本牌的射击和附带效果均无效"],[1,null,[],"有箭时发射1箭，伤害20。无箭时本牌的射击和附带效果均无效"],42,"",[]],
["STRIKE_FOOL","打击","Strike","愚者","攻击","基础","指定敌人",0,["打击"],[1,null,[],"伤害6。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"伤害9。若带有「特兹卡塔拉的余烬」，则改为0费、伤害＋3并获得永恒。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],43,"",[]],
["DEFEND_FOOL","防御","Defend","愚者","技能","基础","自身",0,["防御"],[1,null,[],"格挡5。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],[1,null,[],"格挡8。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留。若带有「涡旋」，每次使用自动额外打出1次。两种附魔不能共存"],44,"",[]],
["ARROW_STAB","箭矢戳击","Arrow Stab","愚者","攻击","普通","指定敌人",0,[],[2,null,[],"伤害14，瞄准＋6"],[2,null,[],"伤害17，瞄准＋8"],45,"",[]],
["BOW_SMACK","持弓猛击","Bow Smack","愚者","攻击","普通","指定敌人",0,[],[1,null,[],"伤害8，若目标已被扎穿，能量＋1。队友的箭也能满足扎穿条件"],[1,null,[],"伤害11，若目标已被扎穿，能量＋1。队友的箭也能满足扎穿条件"],45,"",[]],
["KI_HOP","叽 跳跃","Ki Hop","愚者","攻击","普通","指定敌人",0,["叽"],[1,null,[],"伤害7，若目标已被扎穿，抽2张。队友的箭也能满足扎穿条件"],[1,null,[],"伤害8，若目标已被扎穿，抽3张。队友的箭也能满足扎穿条件"],45,"",[]],
["KI_WHIP","叽 长鞭","Ki Whip","愚者","攻击","普通","指定敌人",0,["叽"],[1,null,[],"伤害5，下回合能量＋2","mixed"],[1,null,[],"伤害6，下回合能量＋3","mixed"],45,"",[]],
["MOURNING_BLOW","悲痛一击","Mourning Blow","愚者","攻击","普通","指定敌人",0,[],[0,null,[],"伤害10，此牌变为悲伤后回手"],[0,null,[],"伤害15，此牌变为悲伤后回手"],45,"",["SADNESS"]],
["QUICK_SHOT","快速射击","Quick Shot","愚者","攻击","普通","指定敌人",0,["发射"],[0,null,[],"有箭时发射1箭，伤害10。无箭时本牌的射击和附带效果均无效"],[0,null,[],"有箭时发射1箭，伤害13。无箭时本牌的射击和附带效果均无效"],45,"",[]],
["RAIN_SHOT","散雨射击","Rain Shot","愚者","攻击","普通","指定敌人",0,["发射"],[1,null,[],"有箭时发射1箭，对主目标造成12点伤害。其余敌人各受与主目标结算值相同的伤害，只有主目标被扎穿。无箭时射击无效"],[1,null,[],"有箭时发射1箭，对主目标造成15点伤害。其余敌人各受与主目标结算值相同的伤害，只有主目标被扎穿。无箭时射击无效"],45,"",[]],
["SORROWFUL_STRIKE","哀伤打击","Sorrowful Strike","愚者","攻击","普通","指定敌人",0,["打击"],[1,null,[],"伤害13，手中加入1张悲伤"],[1,null,[],"伤害17，手中加入1张悲伤"],45,"",["SADNESS"]],
["TWIN_SHOT","双重射击","Twin Shot","愚者","攻击","普通","指定敌人",0,["发射"],[1,null,[],"有箭时发射1箭，命中2次，每次伤害8。无箭时本牌的射击和附带效果均无效"],[1,null,[],"有箭时发射1箭，命中2次，每次伤害11。无箭时本牌的射击和附带效果均无效"],45,"",[]],
["WAH_HAMMER","哇 战锤","Wah Hammer","愚者","攻击","普通","指定敌人",0,["哇"],[1,null,[],"伤害9，目标已被扎穿时伤害翻倍。队友的箭也能满足扎穿条件"],[1,null,[],"伤害11，目标已被扎穿时伤害翻倍。队友的箭也能满足扎穿条件"],45,"",[]],
["WAH_SWEEP","哇 横扫","Wah Sweep","愚者","攻击","普通","全体敌人",0,["哇"],[1,null,[],"全体敌人各受8伤害"],[1,null,[],"全体敌人各受11伤害"],45,"",[]],
["WAH_TOUCH","哇 触碰","Wah Touch","愚者","攻击","普通","指定敌人",0,["哇"],[1,null,[],"伤害6，附加1层易伤"],[1,null,[],"伤害8，附加2层易伤"],45,"",[]],
["CHO_BARBS","啾 尖刺","Cho Barbs","愚者","技能","普通","自身",0,["啾"],[1,null,[],"格挡8，本回合荆棘＋2","turn"],[1,null,[],"格挡10，本回合荆棘＋3","turn"],45,"",[]],
["CHO_FIRM","啾 坚定","Cho Firm","愚者","技能","普通","自身",0,["啾"],[1,null,[],"格挡5，有箭矢时再获得一次"],[1,null,[],"格挡7，有箭矢时再获得一次"],45,"",[]],
["CHO_READY","啾 就绪","Cho Ready","愚者","技能","普通","自身",0,["啾"],[1,null,[],"格挡7，瞄准＋3"],[1,null,[],"格挡9，瞄准＋4"],45,"",[]],
["DEEP_STRETCH","深度拉伸","Deep Stretch","愚者","技能","普通","自身",0,[],[1,null,[],"拉伸＋7，抽1张"],[1,null,[],"拉伸＋10，抽1张"],45,"",[]],
["JEST","说笑","Jest","愚者","技能","普通","自身",0,[],[2,null,[],"格挡15，手中加入1张悲伤"],[2,null,[],"格挡19，手中加入1张悲伤"],45,"",["SADNESS"]],
["KI_CHANT","叽 唱诵","Ki Chant","愚者","技能","普通","自身",0,["叽"],[1,null,[],"查看抽牌堆顶3张，选1张入手，其余丢弃"],[1,null,[],"查看抽牌堆顶4张，选1张入手，其余丢弃"],45,"",[]],
["NOCK","搭箭","Nock","愚者","技能","普通","自身",0,[],[0,null,[],"瞄准＋5"],[0,null,[],"瞄准＋7"],45,"",[]],
["RECALL","召回","Recall","愚者","技能","普通","指定敌人",0,[],[0,null,["消耗","保留"],"若目标身上有你射出的箭，使自己的箭松脱"],[0,null,["保留"],"若目标身上有你射出的箭，使自己的箭松脱"],45,"",[]],
["ANGUISH","苦闷","Anguish","愚者","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害6，本场你每生成过1张悲伤，伤害再加6","battle_count"],[1,null,[],"伤害8，本场你每生成过1张悲伤，伤害再加8","battle_count"],46,"",["SADNESS"]],
["BLOSSOM_SHOT","绽放射击","Blossom Shot","愚者","攻击","罕见","指定敌人",0,["发射"],[2,null,[],"有箭时发射1箭，伤害14，按实际伤害获得等量拉伸。无箭时本牌的射击和附带效果均无效"],[2,null,[],"有箭时发射1箭，伤害18，按实际伤害获得等量拉伸。无箭时本牌的射击和附带效果均无效"],46,"",[]],
["DISLIKE_YOU","不喜欢你","Dislike You","愚者","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害8，目标下次受到射击时额外承受50%伤害，可跨回合保留","pending"],[1,null,[],"伤害9，目标下次受到射击时额外承受75%伤害，可跨回合保留","pending"],46,"",[]],
["EPIC_RETRIEVAL","取箭神技","Epic Retrieval","愚者","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害16，若此牌让箭矢松脱，能量＋3"],[2,null,[],"伤害21，若此牌让箭矢松脱，能量＋4"],46,"",[]],
["HEAVY_SHOT","沉重射击","Heavy Shot","愚者","攻击","罕见","指定敌人",0,["发射"],[2,null,[],"有箭时发射1箭，伤害16，瞄准加成按3倍计算。无箭时本牌的射击和附带效果均无效"],[2,null,[],"有箭时发射1箭，伤害17，瞄准加成按4倍计算。无箭时本牌的射击和附带效果均无效"],46,"",[]],
["HOBBLING_SHOT","蹒跚射击","Hobbling Shot","愚者","攻击","罕见","指定敌人",0,["发射"],[1,null,[],"有箭时发射1箭，伤害12，附加虚弱和易伤各1层。无箭时本牌的射击和附带效果均无效"],[1,null,[],"有箭时发射1箭，伤害14，附加虚弱和易伤各2层。无箭时本牌的射击和附带效果均无效"],46,"",[]],
["PUNCH_OF_JOY","喜悦之拳","Punch of Joy","愚者","攻击","罕见","指定敌人",0,[],[2,null,[],"伤害14，随机将手中1张悲伤变为喜悦"],[2,null,[],"伤害16，随机将手中2张悲伤变为喜悦"],46,"",["JOY","SADNESS"]],
["RHYTHM_STRIKE","节奏打击","Rhythm Strike","愚者","攻击","罕见","指定敌人",0,["打击"],[0,null,[],"每击伤害4，每有1种旋律多命中1次"],[0,null,[],"每击伤害5，每有1种旋律多命中1次"],46,"",[]],
["TIMBER","大树将倾","Timber","愚者","攻击","罕见","指定敌人",0,[],[3,null,[],"伤害22。若此击杀死敌人，再对全体敌人各造成30伤害"],[3,null,[],"伤害27。若此击杀死敌人，再对全体敌人各造成35伤害"],46,"",[]],
["TRICK_SHOT","花样射击","Trick Shot","愚者","攻击","罕见","指定敌人",0,["发射"],[1,null,[],"有箭时发射1箭，伤害13，抽2张。无箭时本牌的射击和附带效果均无效"],[1,null,[],"有箭时发射1箭，伤害15，抽3张。无箭时本牌的射击和附带效果均无效"],46,"",[]],
["WAH_BLAST","哇 爆破","Wah Blast","愚者","攻击","罕见","全体敌人",0,["哇"],[2,null,[],"对全体敌人各造成14伤害，有“啾”或“叽”旋律时改为命中2次"],[2,null,[],"对全体敌人各造成18伤害，有“啾”或“叽”旋律时改为命中2次"],46,"",[]],
["WAH_CHO","哇 啾","Wah Cho","愚者","攻击","罕见","指定敌人",0,["哇","啾"],[0,null,[],"格挡3，伤害3"],[0,null,[],"格挡5，伤害5"],46,"",[]],
["WAH_KI","哇 叽","Wah Ki","愚者","攻击","罕见","指定敌人",0,["哇","叽"],[1,null,[],"命中2次，每次伤害3。从弃牌堆选1张放到抽牌堆顶"],[1,null,[],"命中2次，每次伤害4。从弃牌堆选1张放到抽牌堆顶"],46,"",[]],
["BLOT_OUT_THE_SKY","遮天蔽日","Blot out the Sky","愚者","技能","罕见","自身",0,[],[1,null,["消耗"],"随机获得1张能发射的牌，放入手牌，本回合免费","turn"],[0,null,["消耗"],"随机获得1张能发射的牌，放入手牌，本回合免费","turn"],46,"",[]],
["BRACE","绷紧","Brace","愚者","技能","罕见","自身",0,[],["X",null,[],"连续获得X次瞄准，每次＋8"],["X",null,[],"连续获得X次瞄准，每次＋11"],46,"",[]],
["CHO_KI","啾 叽","Cho Ki","愚者","技能","罕见","自身",0,["啾","叽"],[1,null,[],"先获得8点格挡，再返还本次获得格挡所花掉的拉伸"],[1,null,[],"先获得11点格挡，再返还本次获得格挡所花掉的拉伸"],46,"",[]],
["CHO_LIMBS","啾 四肢","Cho Limbs","愚者","技能","罕见","自身",0,["啾"],[2,null,[],"连续获得2次格挡，每次＋5。有“哇”或“叽”旋律时少花2能量"],[2,null,[],"连续获得2次格挡，每次＋7。有“哇”或“叽”旋律时少花2能量"],46,"",[]],
["ENRAPTURE","欣喜若狂","Enrapture","愚者","技能","罕见","指定队友",1,[],[1,null,[],"选1名队友，使其同时获得6点活力和6点拉伸。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],[1,null,[],"选1名队友，使其同时获得9点活力和9点拉伸。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],47,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["GROWTH","生长","Growth","愚者","技能","罕见","自身",0,[],[1,null,[],"格挡9，随机把手中1张悲伤变为此牌的复制品"],[1,null,[],"格挡12，随机把手中1张悲伤变为此牌的复制品"],46,"",["SADNESS"]],
["HARMONIC_SHIELD","和声之盾","Harmonic Shield","愚者","技能","罕见","自身",0,[],[1,null,[],"格挡5，每有1种旋律再获得一次"],[1,null,[],"格挡7，每有1种旋律再获得一次"],46,"",[]],
["KI_REST","叽 休止符","Ki Rest","愚者","技能","罕见","自身",0,["叽"],[2,null,[],"下回合能量＋4。若有“哇”或“啾”旋律，本回合保留全部手牌","mixed"],[2,null,[],"下回合能量＋5。若有“哇”或“啾”旋律，本回合保留全部手牌","mixed"],46,"",[]],
["LOCKED_IN","凝神","Locked In","愚者","技能","罕见","自身",0,[],[0,null,["消耗"],"从抽牌堆取1张能发射的牌入手"],[0,null,[],"从抽牌堆取1张能发射的牌入手"],46,"",[]],
["RUMMAGE","翻找","Rummage","愚者","技能","罕见","自身",0,[],[1,null,[],"抽3张，手中加入1张悲伤"],[1,null,[],"抽4张，手中加入1张悲伤"],46,"",["SADNESS"]],
["STEADY_CADENCE","平稳韵律","Steady Cadence","愚者","技能","罕见","自身",0,[],[0,null,["消耗"],"每有1种旋律抽1张，然后失去全部旋律"],[0,null,[],"每有1种旋律抽1张，然后失去全部旋律"],46,"",[]],
["UPROOT","连根拔起","Uproot","愚者","技能","罕见","指定敌人",0,[],[0,null,[],"若目标身上有你射出的箭，使自己的箭松脱并施加3层易伤"],[0,null,[],"若目标身上有你射出的箭，使自己的箭松脱并施加4层易伤"],46,"",[]],
["VITRIOL","刻薄","Vitriol","愚者","技能","罕见","指定敌人",0,[],[0,null,[],"目标获得2层虚弱，你手中加入2张悲伤"],[0,null,[],"目标获得3层虚弱，你手中加入2张悲伤"],46,"",["SADNESS"]],
["WHISTLING_ARROWS","呼哨箭矢","Whistling Arrows","愚者","技能","罕见","自身",0,[],[0,null,[],"格挡3，每当你发射箭矢，此牌从弃牌堆回手"],[0,null,[],"格挡4，每当你发射箭矢，此牌从弃牌堆回手"],46,"",[]],
["WREST","拧下","Wrest","愚者","技能","罕见","指定敌人",0,[],[0,null,[],"若目标身上有你射出的箭，使自己的箭松脱并抽2张"],[0,null,[],"若目标身上有你射出的箭，使自己的箭松脱并抽3张"],46,"",[]],
["YOGA","瑜伽","Yoga","愚者","技能","罕见","全队",1,[],[1,null,[],"你和每名队友各获得6点拉伸"],[1,null,[],"你和每名队友各获得8点拉伸"],47,"",[],null,{"actor":"自己","recipient":"全队（含自己）"}],
["ALL_IS_WELL","万事无忧","All Is Well","愚者","能力","罕见","自身",0,[],[1,null,[],"每生成1张悲伤，格挡4"],[1,null,[],"每生成1张悲伤，格挡6"],46,"",["SADNESS"]],
["COMPOST","堆肥","Compost","愚者","能力","罕见","自身",1,[],[0,null,[],"本场战斗中，每有一个单位死亡，你和每名队友各获得1点能量","combat"],[0,null,[],"本场战斗中，每有一个单位死亡，你和每名队友各获得2点能量","combat"],47,"中文数据的效果栏仍为英文，按英文规则译写。",[],null,{"actor":"任意单位死亡","recipient":"全队（含自己）"}],
["EXPLOSIVE_ARROWS","爆炸箭矢","Explosive Arrows","愚者","能力","罕见","自身",0,[],[1,null,[],"每当你扎穿一个目标，全体敌人各受8伤害"],[1,null,[],"每当你扎穿一个目标，全体敌人各受11伤害"],46,"",[]],
["HIDDEN_ROOTS","潜伏根系","Hidden Roots","愚者","能力","罕见","自身",0,[],[1,null,[],"每回合开始时，拉伸＋3"],[1,null,[],"每回合开始时，拉伸＋4"],46,"",[]],
["QUIVER","箭袋","Quiver","愚者","能力","罕见","自身",0,[],[1,null,[],"本场战斗可用的箭矢增加1支","combat"],[1,null,["固有"],"本场战斗可用的箭矢增加1支","combat"],46,"",[]],
["SERRATED_ARROWS","锯齿箭矢","Serrated Arrows","愚者","能力","罕见","自身",0,[],[1,null,[],"对已被扎穿的敌人，你的攻击伤害提高50%。队友的箭也能满足扎穿条件","combat"],[1,null,[],"对已被扎穿的敌人，你的攻击伤害提高75%。队友的箭也能满足扎穿条件","combat"],46,"",[]],
["SONG_PATH","歌之道","Song Path","愚者","能力","罕见","自身",0,[],[1,null,[],"每获得一次“啾”旋律，格挡4"],[1,null,[],"每获得一次“啾”旋律，格挡6"],46,"",[]],
["TUNE","调音","Tune","愚者","能力","罕见","自身",0,[],[2,null,[],"每获得一次“叽”旋律，瞄准＋8"],[2,null,[],"每获得一次“叽”旋律，瞄准＋11"],46,"",[]],
["VIOLENT_CHORD","暴力和弦","Violent Chord","愚者","能力","罕见","自身",0,[],[0,null,[],"每获得一次“哇”旋律，随机1名敌人受到7伤害"],[0,null,[],"每获得一次“哇”旋律，随机1名敌人受到9伤害"],46,"",[]],
["CODA","终曲","Coda","愚者","攻击","稀有","指定敌人",0,[],[6,null,[],"伤害45，每有1种旋律，此牌少花2能量"],[6,null,[],"伤害60，每有1种旋律，此牌少花2能量"],48,"",[]],
["MELODIC_SHOT","旋律射击","Melodic Shot","愚者","攻击","稀有","指定敌人",0,["发射"],[1,null,[],"有箭时发射1箭，每击伤害12，每有1种旋律多命中1次。无箭时本牌的射击和附带效果均无效"],[1,null,[],"有箭时发射1箭，每击伤害14，每有1种旋律多命中1次。无箭时本牌的射击和附带效果均无效"],48,"",[]],
["NAIL","钉住","Nail","愚者","攻击","稀有","指定敌人",0,[],[2,null,[],"仅对已被扎穿的目标生效，伤害25，附加虚弱和易伤各2层。队友的箭也能满足扎穿条件"],[2,null,[],"仅对已被扎穿的目标生效，伤害30，附加虚弱和易伤各3层。队友的箭也能满足扎穿条件"],48,"",[]],
["REPEAT_SHOT","重复射击","Repeat Shot","愚者","攻击","稀有","指定敌人",0,["发射"],["X",null,[],"有箭时发射1箭，命中X次，每次伤害13。无箭时本牌的射击和附带效果均无效"],["X",null,[],"有箭时发射1箭，命中X次，每次伤害16。无箭时本牌的射击和附带效果均无效"],48,"",[]],
["SKY_SHOT","天空射击","Sky Shot","愚者","攻击","稀有","指定敌人",0,["发射"],[1,null,["消耗","固有"],"有箭时发射1箭，伤害30。无箭时本牌的射击和附带效果均无效"],[1,null,["消耗","固有"],"有箭时发射1箭，伤害40。无箭时本牌的射击和附带效果均无效"],48,"",[]],
["WAH_CHO_KI","哇 啾 叽","Wah Cho Ki","愚者","攻击","稀有","指定敌人",0,["哇","啾","叽"],[2,null,[],"伤害8，格挡8，抽1张"],[2,null,[],"伤害10，格挡10，抽2张"],48,"",[]],
["WAH_SYMPHONY","哇 交响乐","Wah Symphony","愚者","攻击","稀有","全体敌人",0,["哇"],[2,null,[],"全体伤害6。你所有区域中每有1张“啾”或“叽”牌再加4点。消耗堆也计入，同一张兼具两种标签只计一次"],[2,null,[],"全体伤害6。你所有区域中每有1张“啾”或“叽”牌再加6点。消耗堆也计入，同一张兼具两种标签只计一次"],48,"",[]],
["BOUNCE","弹跳","Bounce","愚者","技能","稀有","自身",0,[],[1,null,[],"拉伸＋8，下回合开始时此牌回手","mixed"],[1,null,[],"拉伸＋11，下回合开始时此牌回手","mixed"],48,"",[]],
["BRIGHTEN_UP","活跃气氛","Brighten Up","愚者","技能","稀有","自身",0,[],[1,null,["消耗"],"先将2张悲伤加入手牌，再加入2张喜悦"],[1,null,["消耗"],"先将2张悲伤加入手牌，再加入3张喜悦"],48,"",["JOY","SADNESS"]],
["CHO_CHORUS","啾 副歌","Cho Chorus","愚者","技能","稀有","自身",0,["啾"],[2,null,[],"格挡10，随后打出手中所有“哇”牌和“叽”牌"],[2,null,[],"格挡14，随后打出手中所有“哇”牌和“叽”牌"],48,"",[]],
["ENCORE","安可","Encore","愚者","技能","稀有","自身",0,[],[0,null,[],"能量＋1，抽2张。本回合最多再打1张牌","turn"],[0,null,[],"能量＋1，抽3张。本回合最多再打1张牌","turn"],48,"",[]],
["ENSEMBLE","大合唱","Ensemble","愚者","技能","稀有","自身",1,[],[3,null,["消耗"],"队友接下来打出的4张牌能量费用为0，你打出的牌不受影响。剩余次数可跨回合保留","pending"],[3,null,["消耗"],"队友接下来打出的5张牌能量费用为0，你打出的牌不受影响。剩余次数可跨回合保留","pending"],49,"",[],null,{"actor":"所有队友（不含自己）","recipient":"所有队友（不含自己）","detail":"重放不会让同一张牌重复扣减次数。三人以上时，牌面没有明确每名队友是否分别计数。"}],
["FLORESCENCE","怒放","Florescence","愚者","技能","稀有","自身",0,[],[1,null,[],"选1张手牌，将其变为“全力射击”"],[1,null,[],"选1张手牌，将其变为“全力射击+”"],48,"",["THE_SHOT"]],
["KI_VERSE","叽 诗句","Ki Verse","愚者","技能","稀有","自身",0,["叽"],[1,null,[],"接下来1张「哇」或「啾」牌各额外打出1次，剩余次数可跨回合保留","pending"],[1,null,[],"接下来2张「哇」或「啾」牌各额外打出1次，剩余次数可跨回合保留","pending"],48,"",[]],
["OPTIMISM","乐观","Optimism","愚者","技能","稀有","自身",0,[],[1,null,[],"消耗手中所有悲伤，每消耗1张就抽1张"],[1,null,[],"消耗手中所有悲伤，每消耗1张就抽2张"],48,"",["SADNESS"]],
["QUIETUS","寂灭","Quietus","愚者","技能","稀有","自身",0,[],[1,null,["消耗"],"本回合你的下一次射击造成2倍伤害，未触发的效果回合结束时失效","turn"],[1,null,["消耗"],"本回合你的下一次射击造成3倍伤害，未触发的效果回合结束时失效","turn"],48,"",[]],
["SELF_DEPRECATE","自贬","Self Deprecate","愚者","技能","稀有","全队",1,[],[1,null,[],"你的手牌加入1张悲伤，每名队友的手牌各加入1张喜悦"],[1,null,[],"你的手牌加入1张悲伤，每名队友的手牌各加入2张喜悦"],49,"",["JOY","SADNESS"],null,{"actor":"自己","recipient":"全队（含自己）"}],
["SHOW_OFF","炫技","Show Off","愚者","技能","稀有","自身",0,[],[0,null,["消耗"],"先获得5点瞄准。仅检查你的下一次射击，若击杀敌人，这张牌今后提供的瞄准永久增加3点，本局跨战斗保留","run"],[0,null,["消耗"],"先获得5点瞄准。仅检查你的下一次射击，若击杀敌人，这张牌今后提供的瞄准永久增加4点，本局跨战斗保留","run"],48,"",[]],
["ARCHERY","箭术","Archery","愚者","能力","稀有","自身",0,[],[1,null,[],"每回合开始时，瞄准＋6"],[1,null,[],"每回合开始时，瞄准＋8"],48,"",[]],
["COVERING_FIRE","火力掩护","Covering Fire","愚者","能力","稀有","自身",1,[],[1,null,[],"本场战斗中，你每次发射时，每名队友各获得8点格挡，你自己不获得","combat"],[1,null,[],"本场战斗中，你每次发射时，每名队友各获得11点格挡，你自己不获得","combat"],49,"",[],null,{"actor":"自己","recipient":"所有队友（不含自己）","detail":"按发射动作触发，即使没有箭也生效。"}],
["ECSTASY","狂喜","Ecstasy","愚者","能力","稀有","自身",0,[],[2,null,[],"每回合开始时，随机将手中1张悲伤变为喜悦"],[1,null,[],"每回合开始时，随机将手中1张悲伤变为喜悦"],48,"",["JOY","SADNESS"]],
["ENNUI","倦怠","Ennui","愚者","能力","稀有","自身",0,[],[1,null,[],"每回合开始时，手中加入1张悲伤，再额外抽2张"],[1,null,[],"每回合开始时，手中加入1张悲伤，再额外抽3张"],48,"",["SADNESS"]],
["HONING","磨砺","Honing","愚者","能力","稀有","自身",0,[],[3,null,[],"箭矢伤害翻倍"],[2,null,[],"箭矢伤害翻倍"],48,"",[]],
["LULLABY","摇篮曲","Lullaby","愚者","能力","稀有","自身",0,[],[1,null,[],"每次集齐全部旋律，格挡16"],[1,null,[],"每次集齐全部旋律，格挡20"],48,"",[]],
["MOTIF","曲中意","Motif","愚者","能力","稀有","自身",0,[],[2,null,[],"每获得一次旋律，抽1张"],[1,null,[],"每获得一次旋律，抽1张"],48,"",[]],
["MYTHIC_FORM","神话形态","Mythic Form","愚者","能力","稀有","自身",0,[],[3,null,["虚无"],"每回合开始时，手中加入1张随机塔罗牌"],[3,null,[],"每回合开始时，手中加入1张随机塔罗牌"],48,"",["DEATH","JUDGEMENT","JUSTICE","STRENGTH","TEMPERANCE","THE_CHARIOT","THE_DEVIL","THE_EMPEROR","THE_EMPRESS","THE_FOOL","THE_HANGED_MAN","THE_HERMIT","THE_HIEROPHANT","THE_HIGH_PRIESTESS","THE_LOVERS","THE_MAGICIAN","THE_MOON","THE_STAR","THE_SUN","THE_TOWER","THE_WORLD","WHEEL_OF_FORTUNE"]],
["SIMPLETON","傻瓜","Simpleton","愚者","能力","稀有","自身",0,[],[1,null,[],"每回合结束时，打出手中耗能最低的1张牌"],[1,null,[],"每回合结束时，打出手中耗能最低的2张牌"],48,"",[]],
["YAH","呀！","Yah!","愚者","能力","稀有","自身",0,[],[1,null,[],"你每让箭矢松脱一次，能量＋1"],[0,null,[],"你每让箭矢松脱一次，能量＋1"],48,"",[]],
["DIVINE_SHOT","神力射击","Divine Shot","愚者","攻击","先古","指定敌人",0,["发射"],[0,null,["保留"],"有箭时发射1箭，伤害40。无箭时本牌的射击和附带效果均无效。若由古老牙齿替换「愚蠢射击」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],[0,null,["保留"],"有箭时发射1箭，伤害50。无箭时本牌的射击和附带效果均无效。若由古老牙齿替换「愚蠢射击」获得，继承原牌升级与兼容附魔，不会自动附上新效果"],50,"",["FOOLISH_SHOT"]],
["LOST_LUTE","失落鲁特琴","Lost Lute","愚者","能力","先古","自身",0,[],[3,null,[],"每获得一次旋律，打出抽牌堆顶的1张牌"],[2,null,[],"每获得一次旋律，打出抽牌堆顶的1张牌"],9,"",[]],
["DRAMATIC_ENTRANCE","闪亮登场","Dramatic Entrance","无色","攻击","罕见","全体敌人",0,[],[0,null,["消耗","固有"],"全体敌人各受11伤害"],[0,null,["消耗","固有"],"全体敌人各受15伤害"],51,"",[]],
["FISTICUFFS","拳斗","Fisticuffs","无色","攻击","罕见","指定敌人",0,[],[1,null,[],"造成7点伤害，再以此击伤害为基础获得格挡。被敌人格挡的部分也计入，所得格挡仍受敏捷和脆弱影响"],[1,null,[],"造成9点伤害，再以此击伤害为基础获得格挡。被敌人格挡的部分也计入，所得格挡仍受敏捷和脆弱影响"],51,"",[]],
["FLASH_OF_STEEL","亮剑","Flash of Steel","无色","攻击","罕见","指定敌人",0,[],[0,null,[],"伤害5，抽1张"],[0,null,[],"伤害8，抽1张"],51,"",[]],
["GANG_UP","群起攻之","Gang Up","无色","攻击","罕见","指定敌人",1,[],[1,null,[],"基础伤害5。本回合此前，队友对该目标的攻击每命中1次，伤害再加5点。多段分开计，完全被格挡也计入","count"],[1,null,[],"基础伤害5。本回合此前，队友对该目标的攻击每命中1次，伤害再加7点。多段分开计，完全被格挡也计入","count"],52,"",[],null,{"actor":"所有队友（不含自己）","recipient":"目标敌人","detail":"同一队友对同一目标打出三段，基础版共造成 20 点基础伤害，升级后为 26 点。自己的普通攻击和对其他目标的命中不计。"}],
["MIND_BLAST","心灵震慑","Mind Blast","无色","攻击","罕见","指定敌人",0,[],[1,null,["固有"],"结算时你的抽牌堆还剩多少张牌，就造成多少点基础伤害，手牌和弃牌堆均不计"],[0,null,["固有"],"结算时你的抽牌堆还剩多少张牌，就造成多少点基础伤害，手牌和弃牌堆均不计"],51,"",[]],
["OMNISLICE","万向斩","Omnislice","无色","攻击","罕见","指定敌人",0,[],[0,null,[],"先对目标造成8点伤害。其余敌人各受等同于主目标结算值的攻击伤害，不重复计算力量、虚弱或易伤"],[0,null,[],"先对目标造成11点伤害。其余敌人各受等同于主目标结算值的攻击伤害，不重复计算力量、虚弱或易伤"],51,"",[]],
["SALVO","箭雨","Salvo","无色","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害10，本回合保留全部手牌","turn"],[1,null,[],"伤害14，本回合保留全部手牌","turn"],51,"",[]],
["SEEKER_STRIKE","探寻打击","Seeker Strike","无色","攻击","罕见","指定敌人",0,["打击"],[1,null,[],"伤害9，从抽牌堆随机展示的3张牌里选1张入手"],[1,null,[],"伤害12，从抽牌堆随机展示的3张牌里选1张入手"],51,"",[]],
["TAG_TEAM","双打组合","Tag Team","无色","攻击","罕见","指定敌人",1,[],[2,null,[],"先造成11点伤害。之后首位对该目标打出攻击牌的队友，将该牌额外打出1次。未触发可跨回合保留","pending"],[2,null,[],"先造成15点伤害。之后首位对该目标打出攻击牌的队友，将该牌额外打出1次。未触发可跨回合保留","pending"],52,"",[],null,{"actor":"所有队友（不含自己）","recipient":"目标敌人及首张符合条件的队友攻击牌","detail":"所有队友共用这次机会。你的攻击不会消耗这次机会。"}],
["THE_BALL","魔球","The Ball","无色","攻击","罕见","指定敌人",1,[],[1,null,[],"先造成10点伤害，再使本牌本场伤害增加10点，随后随机选1名队友，将原牌插入其抽牌堆","combat"],[1,null,[],"先造成10点伤害，再使本牌本场伤害增加15点，随后随机选1名队友，将原牌插入其抽牌堆","combat"],52,"",[],null,{"actor":"自己","recipient":"目标敌人及一名随机队友","detail":"插入位置随机，加成跟随原牌保留。若无存活队友，本牌进入自己的弃牌堆。"}],
["THRUMMING_HATCHET","无休手斧","Thrumming Hatchet","无色","攻击","罕见","指定敌人",0,[],[1,null,[],"伤害11，下回合开始时此牌回手","mixed"],[1,null,[],"伤害14，下回合开始时此牌回手","mixed"],51,"",[]],
["ULTIMATE_STRIKE","究极打击","Ultimate Strike","无色","攻击","罕见","指定敌人",0,["打击"],[1,null,[],"伤害14。不属于营养汤或螺旋漩涡指定的基础打击，不会通过它们获得余烬或涡旋"],[1,null,[],"伤害20。不属于营养汤或螺旋漩涡指定的基础打击，不会通过它们获得余烬或涡旋"],53,"在这一场事件里可以明确换到该牌。它本身也属于常规无色池。",[]],
["VOLLEY","连射","Volley","无色","攻击","罕见","随机敌人",0,[],["X",null,[],"随机攻击X次，每次对1名敌人造成10伤害"],["X",null,[],"随机攻击X次，每次对1名敌人造成14伤害"],51,"",[]],
["BELIEVE_IN_YOU","相信着你","Believe in You","无色","技能","罕见","指定队友",1,[],[0,null,[],"选1名队友，仅该队友立即获得2点能量"],[0,null,[],"选1名队友，仅该队友立即获得3点能量"],52,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["CATASTROPHE","横祸","Catastrophe","无色","技能","罕见","自身",0,[],[2,null,[],"从抽牌堆随机打出2张牌"],[2,null,[],"从抽牌堆随机打出3张牌"],51,"",[]],
["COORDINATE","协同配合","Coordinate","无色","技能","罕见","指定队友",1,[],[1,null,[],"选1名队友，使其本回合力量增加5点，回合结束时撤销这部分加成","turn"],[1,null,[],"选1名队友，使其本回合力量增加8点，回合结束时撤销这部分加成","turn"],52,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["DARK_SHACKLES","黑暗镣铐","Dark Shackles","无色","技能","罕见","指定敌人",0,[],[0,null,["消耗"],"目标本回合力量减少9，回合结束时撤销这部分变化","turn"],[0,null,["消耗"],"目标本回合力量减少15，回合结束时撤销这部分变化","turn"],51,"",[]],
["DISCOVERY","发现","Discovery","无色","技能","罕见","自身",0,[],[1,null,["消耗"],"从随机的3张牌里选1张入手，本回合免费","turn"],[1,null,[],"从随机的3张牌里选1张入手，本回合免费","turn"],51,"",[]],
["EQUILIBRIUM","均衡","Equilibrium","无色","技能","罕见","自身",0,[],[2,null,[],"格挡13，本回合保留全部手牌","turn"],[2,null,[],"格挡16，本回合保留全部手牌","turn"],51,"",[]],
["FINESSE","妙计","Finesse","无色","技能","罕见","自身",0,[],[0,null,[],"格挡4，抽1张"],[0,null,[],"格挡7，抽1张"],51,"",[]],
["HUDDLE_UP","抱团","Huddle Up","无色","技能","罕见","全队",1,[],[1,null,["消耗"],"你和每名队友各立即抽2张牌"],[1,null,["消耗"],"你和每名队友各立即抽3张牌"],52,"",[],null,{"actor":"自己","recipient":"全队（含自己）"}],
["IMPATIENCE","急躁","Impatience","无色","技能","罕见","自身",0,[],[0,null,[],"手中没有攻击牌时，抽2张"],[0,null,[],"手中没有攻击牌时，抽3张"],51,"",[]],
["INTERCEPT","拦截","Intercept","无色","技能","罕见","指定队友",1,[],[1,null,[],"你获得9点格挡。选1名队友，本回合原本攻向该队友的所有攻击都转向你","turn"],[1,null,[],"你获得13点格挡。选1名队友，本回合原本攻向该队友的所有攻击都转向你","turn"],52,"",[],null,{"actor":"原本攻向选定队友的攻击","recipient":"自己"}],
["JACK_OF_ALL_TRADES","花样百出","Jack of All Trades","无色","技能","罕见","自身",0,[],[0,null,["消耗"],"手中加入1张随机无色牌"],[0,null,["消耗"],"手中加入2张随机无色牌"],51,"",[]],
["LIFT","托举","Lift","无色","技能","罕见","指定队友",1,[],[1,null,[],"选1名队友，使其获得11点格挡"],[1,null,[],"选1名队友，使其获得16点格挡"],52,"",[],null,{"actor":"自己","recipient":"选定的队友"}],
["PANIC_BUTTON","应急按钮","Panic Button","无色","技能","罕见","自身",0,[],[0,null,["消耗"],"格挡30，从本回合起2回合内无法再靠出牌获得格挡","mixed"],[0,null,["消耗"],"格挡40，从本回合起2回合内无法再靠出牌获得格挡","mixed"],51,"",[]],
["PRODUCTION","生产制造","Production","无色","技能","罕见","自身",0,[],[0,null,["消耗"],"能量＋2"],[0,null,["消耗"],"能量＋3"],51,"",[]],
["PROLONG","延伸","Prolong","无色","技能","罕见","自身",0,[],[0,null,["消耗"],"记下当前格挡，下回合获得同等数值的格挡","next_turn"],[0,null,[],"记下当前格挡，下回合获得同等数值的格挡","next_turn"],51,"",[]],
["PURITY","净化","Purity","无色","技能","罕见","自身",0,[],[0,null,["消耗","保留"],"自选至多3张手牌消耗"],[0,null,["消耗","保留"],"自选至多5张手牌消耗"],51,"",[]],
["RESTLESSNESS","心神不宁","Restlessness","无色","技能","罕见","自身",0,[],[0,null,["保留"],"手牌为空时，抽2张并获得2能量"],[0,null,["保留"],"手牌为空时，抽3张并获得3能量"],51,"",[]],
["SHOCKWAVE","震荡波","Shockwave","无色","技能","罕见","全体敌人",0,[],[2,null,["消耗"],"全体敌人各获3层虚弱和3层易伤"],[2,null,["消耗"],"全体敌人各获5层虚弱和5层易伤"],51,"",[]],
["THE_BOMB","炸弹","The Bomb","无色","技能","罕见","自身",0,[],[2,null,[],"从打出当回合的回合末开始计数，第3次回合结束时对全体敌人造成40点伤害。多枚炸弹独立倒计时","mixed"],[2,null,[],"从打出当回合的回合末开始计数，第3次回合结束时对全体敌人造成50点伤害。多枚炸弹独立倒计时","mixed"],51,"",[]],
["THINKING_AHEAD","深谋远虑","Thinking Ahead","无色","技能","罕见","自身",0,[],[0,null,["消耗"],"抽2张，再选1张手牌放到抽牌堆顶"],[0,null,[],"抽2张，再选1张手牌放到抽牌堆顶"],51,"",[]],
["ULTIMATE_DEFEND","究极防御","Ultimate Defend","无色","技能","罕见","自身",0,["防御"],[1,null,[],"格挡11。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留"],[1,null,[],"格挡15。若带有「黏糊」，本牌获得消耗。仅在带有该附魔时，每次打出后，本牌后续提供的格挡永久＋1，跨战斗保留"],54,"在这一场事件里可以明确换到该牌。它本身也属于常规无色池。",[]],
["AUTOMATION","自动化","Automation","无色","能力","罕见","自身",0,[],[1,null,[],"每累计抽10张牌，能量＋1"],[0,null,[],"每累计抽10张牌，能量＋1"],51,"",[]],
["FASTEN","勒紧","Fasten","无色","能力","罕见","自身",0,["防御"],[1,null,[],"“防御”牌额外提供4格挡","combat"],[1,null,[],"“防御”牌额外提供6格挡","combat"],51,"",[]],
["PANACHE","神气制胜","Panache","无色","能力","罕见","自身",0,[],[0,null,[],"同一回合内每打满5张牌，全体敌人各受10伤害"],[0,null,[],"同一回合内每打满5张牌，全体敌人各受14伤害"],51,"",[]],
["PREP_TIME","准备时间","Prep Time","无色","能力","罕见","自身",0,[],[1,null,[],"每回合开始时，活力＋4。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],[1,null,[],"每回合开始时，活力＋6。这里的活力只强化受益者的下一张攻击牌，与「永恒之石」给单张牌的活力附魔无关"],51,"",[]],
["PROWESS","非凡技艺","Prowess","无色","能力","罕见","自身",0,[],[1,null,[],"力量＋1，敏捷＋1，持续至本场战斗结束","combat"],[1,null,[],"力量＋2，敏捷＋2，持续至本场战斗结束","combat"],51,"",[]],
["STRATAGEM","计策","Stratagem","无色","能力","罕见","自身",0,[],[1,null,[],"每次洗牌，从洗好的抽牌堆选1张入手"],[0,null,[],"每次洗牌，从洗好的抽牌堆选1张入手"],51,"",[]],
["BOLAS","流星锤","Bolas","无色","攻击","稀有","指定敌人",0,[],[0,null,[],"伤害3，下回合开始时此牌回手","mixed"],[0,null,[],"伤害4，下回合开始时此牌回手","mixed"],51,"",[]],
["GOLD_AXE","金斧","Gold Axe","无色","攻击","稀有","指定敌人",0,[],[1,null,[],"基础伤害等于本场战斗中全队此前打出的牌数之和。单人只算自己，本次金斧不计入","battle_count"],[1,null,["保留"],"基础伤害等于本场战斗中全队此前打出的牌数之和。单人只算自己，本次金斧不计入","battle_count"],51,"",[],null,{"actor":"全队（含自己）","recipient":"目标敌人","detail":"跨回合累计。若你此前出了 4 张，队友出了 6 张，本次基础伤害为 10。若立即重放，第二次为 11。升级只增加保留。"}],
["HAND_OF_GREED","贪婪之手","Hand of Greed","无色","攻击","稀有","指定敌人",0,[],[2,null,[],"造成20点伤害，若本牌斩杀非爪牙敌人，获得20金币"],[2,null,[],"造成25点伤害，若本牌斩杀非爪牙敌人，获得25金币"],51,"",[]],
["JACKPOT","大奖","Jackpot","无色","攻击","稀有","指定敌人",0,[],[3,null,[],"伤害25，手中加入3张随机的0费牌"],[3,null,[],"伤害30，手中加入3张随机的已升级0费牌"],51,"",[]],
["KNOCKDOWN","击倒","Knockdown","无色","攻击","稀有","指定敌人",1,[],[3,null,[],"先造成10点伤害。本回合该目标受到的队友伤害变为2倍。你的直接攻击不享受加成","turn"],[3,null,[],"先造成14点伤害。本回合该目标受到的队友伤害变为3倍。你的直接攻击不享受加成","turn"],52,"",[],null,{"actor":"所有队友（不含自己）","recipient":"目标敌人","detail":"测试版牌面写作「伤害」。机制资料将增幅限定为攻击牌伤害，并将奥斯提视作独立攻击者。非攻击伤害的适用范围待当前版本实测。"}],
["MY_SHINIES","我的小钱钱","My Shinies","无色","攻击","稀有","指定敌人",0,[],[1,null,[],"每击伤害2，每持有25金币多命中1次"],[1,null,[],"每击伤害3，每持有25金币多命中1次"],51,"",[]],
["REND","撕碎","Rend","无色","攻击","稀有","指定敌人",0,[],[1,null,[],"基础伤害10，目标每有1种负面效果，伤害再加5点。同种效果叠多层只算一种"],[1,null,[],"基础伤害12，目标每有1种负面效果，伤害再加8点。同种效果叠多层只算一种"],51,"",[]],
["ALCHEMIZE","炼制药水","Alchemize","无色","技能","稀有","自身",0,[],[1,null,["消耗"],"随机获得1瓶药水"],[0,null,["消耗"],"随机获得1瓶药水"],51,"",[]],
["ANOINTED","天选","Anointed","无色","技能","稀有","自身",0,[],[1,null,["消耗"],"抽牌堆里的稀有牌全部入手"],[1,null,["消耗","保留"],"抽牌堆里的稀有牌全部入手"],51,"",[]],
["BEAT_DOWN","狠揍","Beat Down","无色","技能","稀有","随机敌人",0,[],[3,null,[],"从弃牌堆随机打出3张攻击牌"],[3,null,[],"从弃牌堆随机打出4张攻击牌"],51,"",[]],
["HIDDEN_GEM","未掘宝石","Hidden Gem","无色","技能","稀有","自身",0,[],[1,null,[],"从你的抽牌堆随机选1张没有重放的牌，赋予2层重放，本场战斗后续每次打出时生效","combat"],[1,null,[],"从你的抽牌堆随机选1张没有重放的牌，赋予3层重放，本场战斗后续每次打出时生效","combat"],51,"",[]],
["MASTER_OF_STRATEGY","战略大师","Master of Strategy","无色","技能","稀有","自身",0,[],[0,null,["消耗"],"抽3张"],[0,null,["消耗"],"抽4张"],51,"",[]],
["MIMIC","拟态","Mimic","无色","技能","稀有","指定队友",1,[],[1,null,["消耗"],"选1名队友，你获得等同于该队友当前格挡值的格挡"],[1,null,[],"选1名队友，你获得等同于该队友当前格挡值的格挡"],52,"",[],null,{"actor":"选定的队友","recipient":"自己","detail":"队友的格挡保持不变。与「恶魔护盾」的传递方向相反。"}],
["RALLY","集结","Rally","无色","技能","稀有","全队",1,[],[2,null,[],"你和每名队友各获得12点格挡"],[2,null,[],"你和每名队友各获得17点格挡"],52,"",[],null,{"actor":"自己","recipient":"全队（含自己）"}],
["SCRAWL","潦草急就","Scrawl","无色","技能","稀有","自身",0,[],[1,null,["消耗"],"持续抽牌直至手牌已满"],[1,null,["消耗","保留"],"持续抽牌直至手牌已满"],51,"",[]],
["SECRET_TECHNIQUE","秘密技法","Secret Technique","无色","技能","稀有","自身",0,[],[0,null,["消耗"],"从抽牌堆选1张技能牌入手"],[0,null,[],"从抽牌堆选1张技能牌入手"],51,"",[]],
["SECRET_WEAPON","秘密武器","Secret Weapon","无色","技能","稀有","自身",0,[],[0,null,["消耗"],"从抽牌堆选1张攻击牌入手"],[0,null,[],"从抽牌堆选1张攻击牌入手"],51,"",[]],
["SPLASH","飞溅","Splash","无色","技能","稀有","自身",0,[],[1,null,[],"从其他角色的3张随机攻击牌里选1张入手，本回合免费","turn"],[1,null,[],"从其他角色的3张随机已升级攻击牌里选1张入手，本回合免费","turn"],51,"",[]],
["THE_GAMBIT","孤注一掷","The Gambit","无色","技能","稀有","自身",0,[],[0,null,[],"获得50点格挡。本场战斗此后若你受到敌人未被格挡的攻击伤害，立即死亡。荆棘、状态牌和直接失去生命不触发","combat"],[0,null,[],"获得75点格挡。本场战斗此后若你受到敌人未被格挡的攻击伤害，立即死亡。荆棘、状态牌和直接失去生命不触发","combat"],51,"",[]],
["BEACON_OF_HOPE","希望灯塔","Beacon of Hope","无色","能力","稀有","自身",1,[],[2,null,[],"本场战斗中，仅在你的回合，每次你获得格挡，每名队友各获得该次格挡的一半，向下取整","combat"],[2,null,["固有"],"本场战斗中，仅在你的回合，每次你获得格挡，每名队友各获得该次格挡的一半，向下取整","combat"],52,"",[],null,{"actor":"自己","recipient":"所有队友（不含自己）","detail":"逐次计算。你分两次各获得 5 点格挡，每名队友共得 4 点。你一次获得 10 点，每名队友各得 5 点。 灯塔转赠的格挡不会在队友的灯塔之间循环。"}],
["CALAMITY","劫难","Calamity","无色","能力","稀有","自身",0,[],[3,null,[],"每打出1张攻击牌，手中加入1张随机攻击牌"],[2,null,[],"每打出1张攻击牌，手中加入1张随机攻击牌"],51,"",[]],
["ENTROPY","熵","Entropy","无色","能力","稀有","自身",0,[],[1,null,[],"每回合开始时，变化1张手牌"],[1,null,["固有"],"每回合开始时，变化1张手牌"],51,"",[]],
["ETERNAL_ARMOR","永恒铠甲","Eternal Armor","无色","能力","稀有","自身",0,[],[3,null,[],"覆甲＋9层"],[3,null,[],"覆甲＋12层"],51,"",[]],
["MAYHEM","乱战","Mayhem","无色","能力","稀有","自身",0,[],[2,null,[],"每回合开始时，打出抽牌堆顶的1张牌"],[1,null,[],"每回合开始时，打出抽牌堆顶的1张牌"],51,"",[]],
["NOSTALGIA","怀旧","Nostalgia","无色","能力","稀有","自身",0,[],[1,null,[],"每回合打出的第一张攻击牌或技能牌放回抽牌堆顶"],[0,null,[],"每回合打出的第一张攻击牌或技能牌放回抽牌堆顶"],51,"",[]],
["ROLLING_BOULDER","滚石","Rolling Boulder","无色","能力","稀有","自身",0,[],[3,null,[],"从你下个回合开始，每回合开始时对全体敌人造成伤害，初始为5点。每次结算后，后续伤害再提高5点","combat"],[3,null,[],"从你下个回合开始，每回合开始时对全体敌人造成伤害，初始为10点。每次结算后，后续伤害再提高5点","combat"],51,"",[]],
["MAUL","撕咬","Maul","事件","攻击","先古","指定敌人",0,[],[1,null,[],"先按当前伤害攻击两次，初始为5×2点。两击结束后，你所有撕咬的每击伤害增加2点，本场战斗后续打出时生效。由利爪转化时保留原牌升级和兼容附魔。涡旋、灵巧等不兼容的附魔会移除","combat"],[1,null,[],"先按当前伤害攻击两次，初始为6×2点。两击结束后，你所有撕咬的每击伤害增加3点，本场战斗后续打出时生效。由利爪转化时保留原牌升级和兼容附魔。涡旋、灵巧等不兼容的附魔会移除","combat"],55,"",[]],
["NEOWS_FURY","涅奥之怒","Neow's Fury","事件","攻击","先古","指定敌人",0,[],[1,null,["消耗"],"造成10点伤害，再从弃牌堆选至多2张牌加入手牌"],[1,null,["消耗"],"造成14点伤害，再从弃牌堆选至多3张牌加入手牌"],56,"",[]],
["WHISTLE","吹哨","Whistle","事件","攻击","先古","指定敌人",0,[],[2,null,["消耗"],"伤害33，并击晕目标"],[2,null,["消耗"],"伤害44，并击晕目标"],57,"",[]],
["ABUNDANCE","富足","Abundance","事件","技能","先古","自身",0,[],[1,null,["消耗"],"从3张已升级的能力牌中挑1张入手，本回合可免费使用它","turn"],[0,null,["消耗"],"从3张已升级的能力牌中挑1张入手，本回合可免费使用它","turn"],58,"",[]],
["APOTHEOSIS","神化","Apotheosis","事件","技能","先古","自身",0,[],[2,null,["消耗","固有"],"本场战斗使自己的所有牌升级","combat"],[1,null,["消耗","固有"],"本场战斗使自己的所有牌升级","combat"],59,"",[]],
["APPARITION","灵体","Apparition","事件","技能","先古","自身",0,[],[1,null,["消耗","虚无"],"无实体增加1层"],[1,null,["消耗"],"无实体增加1层"],60,"",[]],
["BRIGHTEST_FLAME","至亮之焰","Brightest Flame","事件","技能","先古","自身",0,[],[0,null,[],"先获得2点能量，再抽2张牌，最后永久失去2点生命上限，本局跨战斗保留","run"],[0,null,[],"先获得3点能量，再抽3张牌，最后永久失去2点生命上限，本局跨战斗保留","run"],61,"",[]],
["RELAX","放松","Relax","事件","技能","先古","自身",0,[],[3,null,["消耗"],"格挡16，下回合多抽2张并获得2能量","mixed"],[3,null,["消耗"],"格挡18，下回合多抽3张并获得3能量","mixed"],62,"",[]],
["WISH","许愿","Wish","事件","技能","先古","自身",0,[],[0,null,["消耗"],"从抽牌堆选1张加入手中"],[0,null,["消耗","保留"],"从抽牌堆选1张加入手中"],63,"",[]],
["BYRD_SWOOP","异鸟扑击","Byrd Swoop","事件","攻击","事件","指定敌人",0,[],[0,null,[],"伤害14"],[0,null,[],"伤害18"],64,"",["GOD_BYRD"]],
["CLASH","交锋","Clash","事件","攻击","事件","指定敌人",0,[],[0,null,[],"手牌全是攻击牌时才能使用，伤害14"],[0,null,[],"手牌全是攻击牌时才能使用，伤害18"],65,"",[]],
["DINGY_DAGGER","黯淡匕首","Dingy Dagger","事件","攻击","事件","指定敌人",0,[],[0,null,[],"伤害7，可反复升级"],[0,null,[],"伤害11，可反复升级"],66,"可无限升级。升到第 n 级的伤害为 7＋n×(n＋7)÷2。第3级更名「精致匕首」（Fine Dagger，22伤害），第6级更名「无瑕匕首」（Pristine Dagger，46伤害）。",[]],
["EXTERMINATE","杀灭","Exterminate","事件","攻击","事件","全体敌人",0,[],[1,null,[],"全体敌人各受3伤害，共打4次"],[1,null,[],"全体敌人各受4伤害，共打4次"],67,"",[]],
["MAD_SCIENCE","疯狂科学","Mad Science","事件","攻击 / 技能 / 能力","事件","随形态变化",0,[],[1,null,[],"从9种组合中定制1种。攻击型打12伤害，技能型给8格挡，能力型只结算所选效果"],[1,null,["固有"],"从9种组合中定制1种。攻击型打12伤害，技能型给8格挡，能力型只结算所选效果"],68,"九种形态共用一个编号，升级后均获得固有。",[],[{"type":"攻击","name":"削弱","effect":"伤害12，附加2层虚弱和2层易伤"},{"type":"攻击","name":"暴力","effect":"伤害12×3"},{"type":"攻击","name":"扼杀","effect":"伤害12，本回合后续每出1张牌，目标失去6生命","timing":"turn"},{"type":"技能","name":"充能","effect":"格挡8，获得2能量"},{"type":"技能","name":"智慧","effect":"格挡8，抽3张"},{"type":"技能","name":"混沌","effect":"格挡8，随机获得1张本回合可免费打出的牌","timing":"turn"},{"type":"能力","name":"专长","effect":"力量、敏捷各增加2，持续至本场战斗结束","timing":"combat"},{"type":"能力","name":"好奇","effect":"能力牌费用降低1，持续至本场战斗结束","timing":"combat"},{"type":"能力","name":"精进","effect":"战后随机升级牌组中的1张牌"}]],
["MIGHTY_WEAPON","强悍武器","Mighty Weapon","事件","攻击","事件","全体敌人",0,[],[1,null,[],"全体伤害25，另往抽牌堆加2张晕眩"],[1,null,[],"全体伤害30，另往抽牌堆加2张晕眩"],69,"",["DAZED"]],
["PECK","啄击","Peck","事件","攻击","事件","指定敌人",0,[],[1,null,[],"伤害2×3"],[1,null,[],"伤害2×4"],70,"",[]],
["REBOUND","弹回","Rebound","事件","攻击","事件","指定敌人",0,[],[1,null,[],"伤害9，本回合下一张打出的牌回到抽牌堆顶，未触发的效果回合结束时失效","turn"],[1,null,[],"伤害12，本回合下一张打出的牌回到抽牌堆顶，未触发的效果回合结束时失效","turn"],65,"",[]],
["RIP_AND_TEAR","狂乱撕扯","Rip and Tear","事件","攻击","事件","随机敌人",0,[],[1,null,[],"随机攻击2次，每次伤害7"],[1,null,[],"随机攻击2次，每次伤害9"],65,"",[]],
["SQUASH","压扁","Squash","事件","攻击","事件","指定敌人",0,[],[1,null,[],"先造成10点伤害，再施加2层易伤。本次攻击不享受新施加的易伤"],[1,null,[],"先造成12点伤害，再施加3层易伤。本次攻击不享受新施加的易伤"],71,"",[]],
["DISTRACTION","声东击西","Distraction","事件","技能","事件","自身",0,[],[1,null,["消耗"],"获得1张随机技能牌，本回合可免费打出它","turn"],[0,null,["消耗"],"获得1张随机技能牌，本回合可免费打出它","turn"],65,"",[]],
["DUAL_WIELD","双持","Dual Wield","事件","技能","事件","自身",0,[],[1,null,[],"选1张攻击或能力牌，复制1张到手中"],[1,null,[],"选1张攻击或能力牌，复制2张到手中"],65,"",[]],
["ENLIGHTENMENT","开悟","Enlightenment","事件","技能","事件","自身",0,[],[0,null,[],"当前手牌中高于1费的牌降至1费，持续至本回合结束","turn"],[0,null,[],"当前手牌中高于1费的牌降至1费，持续至本场战斗结束","combat"],72,"",[]],
["ENTRENCH","巩固","Entrench","事件","技能","事件","自身",0,[],[2,null,[],"将此刻已有的格挡乘2，之后新获得的格挡不会因此翻倍"],[1,null,[],"将此刻已有的格挡乘2，之后新获得的格挡不会因此翻倍"],65,"",[]],
["FEEDING_FRENZY","疯狂进食","Feeding Frenzy","事件","技能","事件","自身",0,[],[0,null,[],"本回合临时增加5力量，回合结束时撤销这部分加成","turn"],[0,null,[],"本回合临时增加7力量，回合结束时撤销这部分加成","turn"],73,"",[]],
["GOD_BYRD","异鸟猛击","God Byrd","事件","技能","事件","无需选择",0,[],[0,null,[],"下回合开始时对全体敌人造成30伤害","next_turn"],[0,null,[],"下回合开始时对全体敌人造成40伤害","next_turn"],74,"若原来的异鸟扑击已升级，进化后仍为升级版。",[]],
["METAMORPHOSIS","羽化","Metamorphosis","事件","技能","事件","自身",0,[],[2,null,["消耗"],"抽牌堆加入3张随机攻击牌，本场战斗免费使用这些牌","combat"],[2,null,["消耗"],"抽牌堆加入5张随机攻击牌，本场战斗免费使用这些牌","combat"],75,"",[]],
["MIGHTY_SHIELD","强悍护盾","Mighty Shield","事件","技能","事件","自身",0,[],[1,null,[],"格挡20，另往抽牌堆加3张晕眩"],[1,null,[],"格挡25，另往抽牌堆加3张晕眩"],76,"",["DAZED"]],
["OUTMANEUVER","抢占先机","Outmaneuver","事件","技能","事件","自身",0,[],[1,null,[],"下一回合能量增加2","next_turn"],[1,null,[],"下一回合能量增加3","next_turn"],65,"",[]],
["STACK","堆栈","Stack","事件","技能","事件","自身",0,[],[1,null,[],"格挡等于弃牌堆张数"],[1,null,[],"格挡等于弃牌堆张数＋3"],65,"",[]],
["TORIC_TOUGHNESS","坚韧之环","Toric Toughness","事件","技能","事件","自身",0,[],[2,null,[],"先获得格挡，随后2个回合开始时各再获得一次，每次5点","mixed"],[2,null,[],"先获得格挡，随后2个回合开始时各再获得一次，每次7点","mixed"],77,"",[]],
["CALTROPS","铁蒺藜","Caltrops","事件","能力","事件","自身",0,[],[1,null,[],"本场战斗中，每次受到攻击命中就反击攻击者3点伤害。完全格挡也反击，多段分别触发","combat"],[1,null,[],"本场战斗中，每次受到攻击命中就反击攻击者5点伤害。完全格挡也反击，多段分别触发","combat"],65,"",[]],
["HELLO_WORLD","你好世界","Hello World","事件","能力","事件","自身",0,[],[1,null,[],"每回合开始时随机获得1张普通牌"],[1,null,["固有"],"每回合开始时随机获得1张普通牌"],65,"",[]],
["BYRDONIS_EGG","多尼斯异鸟蛋","Byrdonis Egg","任务","任务","任务","无需选择",0,[],[null,null,["不能被打出"],"在休息处选择孵化异鸟蛋"],null,78,"",["BYRD_SWOOP"]],
["DOWSING","探寻","Dowsing","任务","任务","任务","无需选择",0,[],[null,null,["不能被打出"],"再进入4个问号房后变为富足"],null,79,"进入带问号的房间就计数，进度完成后本牌变成富足。",["ABUNDANCE"]],
["LANTERN_KEY","灯火钥匙","Lantern Key","任务","任务","任务","自身",0,[],[null,null,["不能被打出"],"下一阶段可以触发专属事件"],null,80,"单人若有多把钥匙，可以两项都拿。多人模式没有重复钥匙的额外奖励。",[]],
["SPOILS_MAP","藏宝图","Spoils Map","任务","任务","任务","自身",0,[],[null,null,["不能被打出"],"下一阶段地图上会标出额外藏有600金币的地点"],null,81,"",[]],
["ASCENDERS_BANE","进阶之灾","Ascender's Bane","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["虚无","不能被打出","永恒"],"占用一次抽牌，留在手中到回合末会被消耗，不能从牌组移除或变化"],null,82,"虚无使它在回合末离开手牌，永恒使它继续留在局外牌组中。",[]],
["BAD_LUCK","霉运","Bad Luck","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出","永恒"],"回合末仍在手中时失去13生命，格挡无法抵消"],null,83,"",[]],
["CLUMSY","笨拙","Clumsy","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["虚无","不能被打出"],"无法使用，留到回合末会被消耗"],null,84,"",[]],
["CURSE_OF_THE_BELL","铃铛的诅咒","Curse of the Bell","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出","永恒"],"占用抽牌，不能从牌组移除或变化"],null,85,"",[]],
["DEBT","债务","Debt","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时扣10金币"],null,86,"",[]],
["DECAY","腐朽","Decay","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时自己受到2伤害，可被格挡抵消"],null,87,"",[]],
["DOUBT","疑虑","Doubt","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时自己获得1层虚弱"],null,88,"",[]],
["ENTHRALLED","执迷","Enthralled","诅咒","诅咒","诅咒","无需选择",0,[],[2,null,["永恒"],"在手中时必须先出此牌，才能打其他牌"],null,89,"",[]],
["FOLLY","愚行","Folly","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["固有","虚无","不能被打出","永恒"],"起手必有，回合末仍在手中会被消耗，不能从牌组移除或变化"],null,90,"",[]],
["GREED","贪婪","Greed","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出","永恒"],"占用抽牌，不能从牌组移除或变化"],null,91,"",[]],
["GUILTY","愧疚","Guilty","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"经历5场战斗后自动离开牌组"],null,92,"",[]],
["INJURY","受伤","Injury","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"占用抽牌，无法打出，无其他效果"],null,93,"另可能被随机诅咒效果抽到。「受伤」是诅咒，「伤口」是状态。",[]],
["NORMALITY","凡庸","Normality","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"在手中时，本回合累计打满3张后就无法继续主动出牌","count"],null,94,"",[]],
["POOR_SLEEP","睡眠不佳","Poor Sleep","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["保留","不能被打出"],"无法打出，跨回合留在手中"],null,95,"",[]],
["REGRET","悔恨","Regret","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时，按手牌总张数失去等量生命，计入这张悔恨"],null,96,"",[]],
["SHAME","羞耻","Shame","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时自己获得1层脆弱"],null,97,"",[]],
["SPORE_MIND","孢子心灵","Spore Mind","诅咒","诅咒","诅咒","无需选择",0,[],[1,null,["消耗"],"可花费能量将本牌消耗，无额外效果"],null,98,"",[]],
["WRITHE","苦恼","Writhe","诅咒","诅咒","诅咒","无需选择",0,[],[null,null,["固有","不能被打出"],"占用起手的1个位置，无法打出"],null,99,"",[]],
["BECKON","呼唤","Beckon","状态","状态","状态","无需选择",0,[],[1,null,[],"回合末仍在手中时失去6生命，格挡无法抵消"],null,100,"",[]],
["BURN","灼伤","Burn","状态","状态","状态","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时自己受到2伤害，可被格挡抵消"],null,101,"",[]],
["DAZED","晕眩","Dazed","状态","状态","状态","无需选择",0,[],[null,null,["虚无","不能被打出"],"无法打出，留到回合末会被消耗"],null,102,"",[]],
["DEBRIS","碎屑","Debris","状态","状态","状态","无需选择",0,[],[1,null,["消耗"],"打出后被消耗，无额外收益"],null,103,"",[]],
["FRANTIC_ESCAPE","狂乱逃离","Frantic Escape","状态","状态","状态","自身",0,[],[1,null,[],"远离沙坑，沙坑计数和此牌费用各增加1"],null,104,"",[]],
["INFECTION","感染","Infection","状态","状态","状态","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时自己受到3伤害，可被格挡抵消"],null,105,"",[]],
["SADNESS","悲伤","Sadness","状态","状态","状态","无需选择",0,[],[null,null,["保留","不能被打出"],"不能打出，保留在手中，可用其他牌将其转化"],null,106,"",[]],
["SLIMED","黏液","Slimed","状态","状态","状态","无需选择",0,[],[1,null,["消耗"],"抽1张"],null,107,"",[]],
["SOOT","煤灰","Soot","状态","状态","状态","无需选择",0,[],[null,null,["不能被打出"],"占用抽牌，无法打出"],null,108,"",[]],
["TOXIC","毒素","Toxic","状态","状态","状态","无需选择",0,[],[1,null,["消耗"],"回合末仍在手中时自己受到5伤害，可被格挡抵消"],null,109,"",[]],
["VOID","虚空","Void","状态","状态","状态","无需选择",0,[],[null,null,["虚无","不能被打出"],"抽中此牌时损失1能量"],null,110,"",[]],
["WITHER","凋萎","Wither","状态","状态","状态","无需选择",0,[],[null,null,["不能被打出"],"回合末仍在手中时自己受到3伤害，可继续升级，可被格挡抵消"],[null,null,["不能被打出"],"回合末仍在手中时自己受到6伤害，可继续升级，可被格挡抵消"],111,"特殊状态，可由永世沙漏反复强化，每级伤害再加3。升级栏示第1级。",[]],
["WOUND","伤口","Wound","状态","状态","状态","无需选择",0,[],[null,null,["不能被打出"],"占用抽牌，无法打出"],null,112,"",[]],
["AMNESIA","失忆","Amnesia","衍生","状态","状态","无需选择",0,[],[null,null,[],"本回合抽牌数减少2，能量减少1","turn"],null,113,"",[]],
["DISINTEGRATION","瓦解","Disintegration","衍生","状态","状态","无需选择",0,[],[null,null,[],"自己回合结束时受到6伤害"],null,114,"",[]],
["MIND_ROT","心灵腐化","Mind Rot","衍生","状态","状态","无需选择",0,[],[null,null,[],"每回合抽牌数减少1"],null,114,"",[]],
["SLOTH","懒惰","Sloth","衍生","状态","状态","无需选择",0,[],[null,null,[],"每回合最多出3张牌"],null,114,"",[]],
["WASTE_AWAY","衰朽","Waste Away","衍生","状态","状态","无需选择",0,[],[null,null,[],"本场战斗每回合开始时少获得1点能量","combat"],null,114,"",[]],
["GIANT_ROCK","巨石","Giant Rock","衍生","攻击","衍生","指定敌人",0,[],[1,null,[],"伤害20"],[1,null,[],"伤害24"],115,"",[]],
["JUSTICE","正义","Justice","衍生","攻击","衍生","指定敌人",0,["塔罗"],[0,null,["消耗"],"伤害30"],[0,null,["消耗"],"伤害35"],116,"",[]],
["MINION_DIVE_BOMB","仆从俯冲","Minion Dive Bomb","衍生","攻击","衍生","指定敌人",0,["仆从"],[0,null,["消耗"],"伤害11"],[0,null,["消耗"],"伤害13"],117,"",[]],
["MINION_STRIKE","仆从打击","Minion Strike","衍生","攻击","衍生","指定敌人",0,["打击","仆从"],[0,null,["消耗"],"伤害6，抽1张"],[0,null,["消耗"],"伤害9，抽1张"],118,"",[]],
["SHIV","小刀","Shiv","衍生","攻击","衍生","指定敌人",0,["小刀"],[0,null,["消耗"],"造成4点伤害。仅带「墨影」附魔时，打出还会对目标施加1层虚弱。普通小刀没有此效果，墨影不抽牌、不增伤"],[0,null,["消耗"],"造成6点伤害。仅带「墨影」附魔时，打出还会对目标施加1层虚弱。普通小刀没有此效果，墨影不抽牌、不增伤"],119,"",[]],
["SOVEREIGN_BLADE","君王之剑","Sovereign Blade","衍生","攻击","衍生","指定敌人",0,[],[2,null,["保留"],"基础伤害10，可通过铸造提高"],[1,null,["保留"],"基础伤害10，可通过铸造提高"],120,"",["SOVEREIGN_BLADE"]],
["SWEEPING_GAZE","扫荡凝视","Sweeping Gaze","衍生","攻击","衍生","随机敌人",0,["奥斯提攻击"],[0,null,["消耗","虚无"],"奥斯提随机攻击1名敌人，伤害10"],[0,null,["消耗","虚无"],"奥斯提随机攻击1名敌人，伤害15"],121,"",[]],
["THE_CHARIOT","战车","The Chariot","衍生","攻击","衍生","全体敌人",0,["塔罗"],[0,null,["消耗"],"全体伤害25"],[0,null,["消耗"],"全体伤害30"],116,"",[]],
["THE_SHOT","全力射击","The Shot","衍生","攻击","衍生","指定敌人",0,["发射"],[0,null,["消耗"],"有箭时发射1支箭矢，伤害20。无箭时本牌的射击和附带效果均无效"],[0,null,["消耗"],"有箭时发射1支箭矢，伤害25。无箭时本牌的射击和附带效果均无效"],122,"",[]],
["THE_TOWER","高塔","The Tower","衍生","攻击","衍生","指定敌人",0,["塔罗"],[0,null,["消耗"],"伤害为界面显示的本局当前总楼层数×1，包含当前楼层"],[0,null,["消耗"],"伤害为界面显示的本局当前总楼层数×2，包含当前楼层"],116,"",[]],
["DEATH","死神","Death","衍生","技能","衍生","指定敌人",0,["塔罗"],[0,null,["消耗"],"对目标施加66层灾厄"],[0,null,["消耗"],"对目标施加81层灾厄"],116,"",[]],
["FUEL","燃料","Fuel","衍生","技能","衍生","自身",0,[],[0,null,["消耗"],"能量增加1"],[0,null,["消耗"],"能量增加2"],123,"",[]],
["JOY","喜悦","Joy","衍生","技能","衍生","自身",0,[],[0,null,["消耗"],"能量增加1，抽1张"],[0,null,["消耗"],"能量增加2，抽1张"],124,"",[]],
["JUDGEMENT","审判","Judgement","衍生","技能","衍生","指定敌人",0,["塔罗"],[0,null,["消耗"],"目标生命不高于30时，使其生命归零"],[0,null,["消耗"],"目标生命不高于40时，使其生命归零"],116,"",[]],
["LUMINESCE","冷光","Luminesce","衍生","技能","衍生","自身",0,[],[0,null,["消耗","保留"],"能量增加2"],[0,null,["消耗","保留"],"能量增加3"],125,"",[]],
["MINION_SACRIFICE","仆从捐躯","Minion Sacrifice","衍生","技能","衍生","自身",0,["仆从"],[0,null,["消耗"],"格挡7"],[0,null,["消耗"],"格挡10"],126,"",[]],
["SOUL","灵魂","Soul","衍生","技能","衍生","自身",0,[],[0,null,["消耗"],"抽2张"],[0,null,["消耗"],"抽3张"],127,"",[]],
["STRENGTH","力量","Strength","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"力量增加4，持续至本场战斗结束","combat"],[0,null,["消耗"],"力量增加5，持续至本场战斗结束","combat"],116,"",[]],
["TEMPERANCE","节制","Temperance","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"格挡20"],[0,null,["消耗"],"格挡25"],116,"",[]],
["THE_DEVIL","恶魔","The Devil","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"消耗全部手牌，每消耗1张就打出抽牌堆顶的1张牌"],[0,null,["消耗"],"消耗全部手牌，每消耗1张就升级并打出抽牌堆顶的1张牌"],116,"",[]],
["THE_EMPEROR","皇帝","The Emperor","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"能量增加3"],[0,null,["消耗"],"能量增加4"],116,"",[]],
["THE_EMPRESS","女皇","The Empress","衍生","技能","衍生","指定敌人",0,["塔罗"],[0,null,["消耗"],"目标虚弱和易伤各增加3层"],[0,null,["消耗"],"目标虚弱和易伤各增加4层"],116,"",[]],
["THE_FOOL","愚者","The Fool","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"随机打出2张手牌"],[0,null,["消耗"],"随机打出3张手牌"],116,"",[]],
["THE_HANGED_MAN","倒吊人","The Hanged Man","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"失去6生命，本回合之后立刻再行动1个回合","mixed"],[0,null,["消耗"],"失去3生命，本回合之后立刻再行动1个回合","mixed"],116,"",[]],
["THE_HERMIT","隐者","The Hermit","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"选1张手牌丢弃。若选中诅咒，改为直接消耗，不触发弃牌效果。随后抽3张，即使没有其他手牌也照抽"],[0,null,["消耗"],"选1张手牌丢弃。若选中诅咒，改为直接消耗，不触发弃牌效果。随后抽4张，即使没有其他手牌也照抽"],116,"",[]],
["THE_HIEROPHANT","教皇","The Hierophant","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"将3张随机无色牌加入手牌"],[0,null,["消耗"],"将4张随机无色牌加入手牌"],116,"",[]],
["THE_HIGH_PRIESTESS","女祭司","The High Priestess","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗","保留"],"抽4张"],[0,null,["消耗","保留"],"抽5张"],116,"",[]],
["THE_LOVERS","恋人","The Lovers","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"用其他角色的随机卡牌补满手牌"],[0,null,["消耗"],"用其他角色的随机已升级卡牌补满手牌"],116,"",[]],
["THE_MAGICIAN","魔术师","The Magician","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"增加3个球位，生成3个随机充能球"],[0,null,["消耗"],"增加4个球位，生成4个随机充能球"],116,"",[]],
["THE_MOON","月亮","The Moon","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"用未附魔的小刀补满手牌"],[0,null,["消耗"],"用未附魔的小刀+补满手牌"],116,"",["SHIV"]],
["THE_STAR","星星","The Star","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"下回合获得3点能量并额外抽3张牌","next_turn"],[0,null,["消耗"],"下回合获得4点能量并额外抽4张牌","next_turn"],116,"",[]],
["THE_SUN","太阳","The Sun","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"抽2张，获得2能量，抽牌堆加入2张煤灰"],[0,null,["消耗"],"抽3张，获得3能量，抽牌堆加入2张煤灰"],116,"",["SOOT"]],
["THE_WORLD","世界","The World","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"从弃牌堆随机取回5张到手中"],[0,null,["消耗"],"从弃牌堆随机取回7张到手中"],116,"",[]],
["WHEEL_OF_FORTUNE","命运之轮","Wheel of Fortune","衍生","技能","衍生","自身",0,["塔罗"],[0,null,["消耗"],"弃掉所有手牌，再抽7张"],[0,null,["消耗"],"弃掉所有手牌，再抽9张"],116,"",[]]
]
for(const row of betaRows)row[11]=betaHints[row[11]]

;
// core/roster




const rosterKey='@beta'
const changedRules={
  狂乱逃离:'对战中没有无厌沙虫。保留沙坑计数，每次打出仅本张牌的后续费用增加 1。',
  狩猎:'斩杀时随机奖励 1 张本职业牌，加入下一轮手牌。',
  禁忌魔典:'打出时可将手中 1 张牌移出本场战斗。',
  王国资产:'金币在当前对局内立即到账，可强化按金币计算的牌。',
  炼制药水:'随机获得一瓶可在行囊使用的药水。药水栏上限为两瓶。',
  吹哨:'击晕让对手下次行动少 2 点能量，至少剩 1 点。',
  高塔:'楼层按当前轮数计算。',
  倒吊人:'立即追加一次抽牌和能量补给，继续行动。本轮总出牌上限仍有效。',
  疯狂科学:'打出时从九个方案里选一个，战后升级在本局战斗结束时生效。',
  失忆:'抽到时本轮少抽 2 张，失去 1 能量。',瓦解:'在手中时轮末承受 6 伤害。',
  心灵腐化:'抽到后每轮少抽 1 张。',懒惰:'抽到后每轮最多出 3 张。',衰朽:'抽到后每轮少 1 能量。',
  友谊:'战斗内的属性变化作用于当前角色。',
  幽冥之界:'隔轮回响中，灾厄随队友的攻击一起生效。',
  调制:'只为队友本轮打出且尚未结算的攻击附毒。隔轮回响中，附毒随原攻击一起生效。',
  模仿学习:'复制指定队友之后打出的能力牌。若你已结束行动，复制品在下一轮开始时自动打出。',
  大合唱:'按在场队友人数平分免费次数，余数按座位顺序分配。未用次数保留到本场战斗结束。',
  不谐合曲:'从打出本牌起计入己方全队抽牌数，每满 33 张在己方结算时触发。',
  堆肥:'角色或奥斯提倒下都算。你主动牺牲奥斯提时立即为自己补能，其余奖励计入己方下轮能量。',
  拦截:'承接本次结算对队友的攻击。轮流模式仅承接已排队的攻击。'
}
const symbolFor=(name,c,type,all)=>{
  const main={打击:0,防御:15,痛击:3,中和:8,生存者:11,陨星:31,崇拜:28,护卫:22,出击:20,
    电击:12,双重释放:13,愚蠢射击:34,君王之剑:0,小刀:6,灵魂:18,全身撞击:1,应急按钮:1,
    战斗专注:29,残酷:25,死亡之门:19,跟踪:11,虚空:35,灼伤:4,伤口:5,晕眩:32,黏液:7}
  if(main[name]!=null)return main[name]
  if(c.shoot||c.aim||c.arrows||c.retrieve||/箭|弓|射击/.test(name))return 34
  if(c.shivs||/匕首|小刀|飞镖/.test(name))return c.shivs>1||c.times?10:6
  if(c.doom||c.summon||c.souls)return c.doom?19:c.summon?22:18
  if(c.venom||/毒/.test(name))return c.hit?8:7
  if(c.stars||c.forge||/辉星|星光|铸剑/.test(name))return c.forge?0:31
  if(c.lightning||c.evoke||c.focus||c.frost||c.plasma||c.dark)return c.frost||c.evoke?13:c.dark?30:c.focus?14:12
  if(c.heal||c.pay)return 5
  if(c.aid||c.teamGuard)return 24
  if(/火|燃烧|焚|炎/.test(name))return 4
  if(/雷|闪电/.test(name))return 12
  if(/鬼|魂/.test(name))return 18
  if(/之书|魔典|仪式/.test(name))return 23
  if(/剑|斩|刀/.test(name))return all||c.times?2:0
  if(/拳|掌/.test(name))return 3
  if(/护|铠|盾/.test(name))return 1
  if(/藤|刺|荆棘/.test(name))return 27
  if(/月|夜/.test(name))return 30
  if(/光|日/.test(name))return 28
  if(/镰|死神/.test(name))return 20
  if(/星/.test(name))return 31
  if(/魔法|法术/.test(name))return 33
  if(/哇|啾|叽/.test(name))return 35
  if(/诅咒|状态/.test(type))return c.lifeLoss?19:21
  const n=[...name].reduce((s,x)=>s+x.codePointAt(0),0)
  const series=all&&c.hit?[35,10,16]:c.times?[2,6,10]:c.guard?[1,24,26,17,15]:type==='攻击'?[0,2,3,6,16,20,25]:type==='能力'?[13,23,29,30,33]:c.draw?[9,23,32]:[9,11,14,17,28,32,33,35]
  return series[n%series.length]
}
function describe(keywords,text,plated){
  const desc=[...keywords,text].join('。')
  return plated?desc.replace(/。$/,'')+'。回合末每层获1格挡，下回合开始减1层。':desc
}
function supply(meta,rows,beta){
  const schools=meta.heroes.map(h=>{
    const profile=heroProfiles.find(s=>s.name===h.name)
    if(!profile)throw Error('没有此角色的规则 '+h.name)
    return {...profile,hp:h.hp,relic:h.starter_relic,gold:h.gold,style:meta.version,
      deck:Object.entries(h.deck).flatMap(([key,n])=>Array(n).fill(key)),pool:[],library:[]}
  })
  const pack={handbook:true,beta,name:'尖塔 2 · '+meta.branch,version:meta.version,count:meta.count,schools,cards:{},neutral:[],sandboxNeutral:[],byName:{},sections:[],curses:[],tarot:[]}
  pack.colorless=pack.neutral
  const sectionMap=new Map()
  for(const row of rows){
    const [base,original,english,pool,type,rarity,direction,multi,tags,normal,plus,sourceHint,note,related,variants,teamInfo]=row
    const hero=schools.find(s=>s.name===pool)
    if(!sectionMap.has(pool))sectionMap.set(pool,[])
    sectionMap.get(pool).push(base)
    // The catalog retains every ID. Drafts and card generators draw only
    // from normal pools. A second event source for a colorless card (e.g.
    // Ultimate Defend) doesn't remove it from the ordinary colorless pool.
    const buildable=(!!hero||pool==='无色')&&rarity!=='先古'
    for(const up of [false,true]){
      if(up&&!plus)continue
      const id=base+(up?'+':'')
      const [price,stars,keywords,text,timing]=up?plus:normal
      const rules=recipe(original,text,up,beta)
      if(rules.unmapped)throw Error('未识别的卡牌规则 '+original)
      const isAll=direction==='全体敌人',random=direction==='随机敌人',friendly=direction==='指定队友'
      const target=friendly?'ally':isAll||random?'all':direction==='指定敌人'?'enemy':'self'
      const c={id,base,code:original,english,up,name:original+(up?'+':''),pool,rarity,type,tags,
        multi:!!multi,sourceHint,note,related,text,direction,keywords,beta,variants,teamInfo,
        timing,timingLabel:meta.timingLabels?.[timing]||'',
        cost:Number.isInteger(price)?price:0,xCost:price==='X',starCost:Number.isInteger(stars)?stars:0,xStars:stars==='X',
        unplayable:price===null||keywords.includes('不能被打出'),exile:keywords.includes('消耗'),innate:keywords.includes('固有'),
        keep:keywords.includes('保留'),ethereal:keywords.includes('虚无'),sly:keywords.includes('奇巧'),eternal:keywords.includes('永恒'),
        target,all:isAll,random,team:direction==='全队',token:pool==='衍生',ability:type==='能力',
        upgrade:plus?base+'+':base,buildable,art:symbolFor(original,rules,type,isAll),color:hero?.color||'#e4cfa4',
        desc:describe(keywords,text,rules.plated),adapt:changedRules[original]||'',...rules}
      if(tags.includes('奥斯提攻击'))c.osty=original==='出击'?'current':original==='守护者'?'max':'attack'
      if(original==='牺牲')c.osty='need'
      if(original==='小刀')c.shiv=true
      if(original==='墨之刃')c.desc=c.desc.replace('施加1层虚弱','施加 1 层虚弱')
      if(original==='君王之剑')c.sword=true
      if(original==='切断')c.soulSplit=true
      pack.cards[id]=c
    }
    if(variants){
      pack.lab=variants.map(({name,type,effect},i)=>{
        const id=base+'_'+i
        pack.cards[id]={...pack.cards[base],name,type,desc:effect,id,text:effect,cost:0,art:[9,3,6,14,23,16,5,30,35][i]}
        return id
      })
    }
    if(original==='黯淡匕首'){
      const first=pack.cards[base+'+']
      let previous=first
      for(let level=2;level<=99;level++){
        const hit=7+level*(level+7)/2,id=base+'+'+level
        previous.upgrade=id
        const name=(level>=6?'无瑕匕首':level>=3?'精致匕首':'黯淡匕首')+'+'+level
        previous=pack.cards[id]={...first,id,hit,name,upgrade:id,text:'伤害'+hit,desc:'造成 '+hit+' 伤害，可继续升级。'}
      }
    }
    pack.byName[original]=base
    if(hero){
      hero.library.push(base)
      if(buildable)hero.pool.push(base)
    }else if(pool==='无色'||pool==='事件'){
      pack.sandboxNeutral.push(base)
      if(buildable)pack.neutral.push(base)
    }
    if(pool==='诅咒')pack.curses.push(base)
    if(tags.includes('塔罗'))pack.tarot.push(base)
  }
  pack.sections=[...sectionMap.entries()].map(([name,keys])=>({name,keys}))
  return pack
}
const roster=supply(betaSheet,betaRows,true)

// A deck and every physical zone hold the same small, deterministic IDs.
// Define these faces lazily on every client so a save or network snapshot
// can be read without rebuilding a match-specific registry. They are never
// enumerated as cards in the catalog, random pools or deck code signatures.
const enchantEffects={
  墨影:'打出时施加 1 层虚弱。',
  涡旋:'免费重放 1 次。',
  稳定:'保留。',
  灵魂之力:'去掉消耗。',
  活力:'本场首次打出时每段伤害 +8。'
}
function canEnchant(c,kind){
  if(!c||c.enchant||c.unplayable||c.token||['任务','诅咒','状态'].includes(c.pool))return false
  switch(kind){
    case '涡旋':return c.rarity==='基础'&&(c.code==='打击'||c.code==='防御')
    case '稳定':return !c.keep&&!c.ethereal
    case '灵魂之力':return c.exile
    case '活力':return c.type==='攻击'
    default:return false
  }
}
function enchantKey(key,kind){
  const c=typeof key==='string'&&roster.cards[key]
  if(!c?.base||!canEnchant(c,kind))return null
  const id=gemKey((c.gemOriginal||key).replace(/((?:@M\d{2,3})?(?:@[ST])?)$/,'~'+kind+'$1'),c.gemReplay)
  return roster.cards[id]?.id===id?id:null
}
function enchantFace(c,kind,used=false){
  const {cards}=roster,suffix='~'+kind+(used?'0':''),id=c.id+suffix
  Object.defineProperty(cards,id,{configurable:true,get(){
    const keep=kind==='稳定'||c.keep,exile=kind!=='灵魂之力'&&c.exile
    const keywords=c.keywords.filter(k=>k!=='消耗'||exile)
    if(keep&&!keywords.includes('保留'))keywords.push('保留')
    const label=kind+(used?'·已触发':'')
    const text=c.text.replace(/。$/,'')+'。'+kind+' · '+(used?'增伤已触发。':enchantEffects[kind])
    const desc=describe(keywords.filter(k=>kind!=='稳定'||k!=='保留'),text,c.plated)
    const face={...c,id,keep,exile,keywords,text,desc,
      name:c.name+'〔'+label+'〕',buildable:false,enchant:kind,unenchant:c.id,
      enchantBase:c.base+suffix,upgrade:c.upgrade+suffix}
    if(kind==='墨影')face.weak=(c.weak||0)+1
    if(kind==='活力'&&!used)face.afterCast=id+'0'
    Object.defineProperty(cards,id,{value:face})
    return face
  }})
}
for(const c of Object.values(roster.cards)){
  if(!c.up&&c.id!==c.base)continue
  // Generated only by Blade of Ink. Other shivs in hand keep their own
  // identity and enchantKey still excludes tokens from event enchantments.
  if(c.shiv)enchantFace(c,'墨影')
  for(const kind of Object.keys(enchantEffects)){
    // Upgrades and mirror downgrades preserve enchantments even if the
    // resulting card cannot purchase that enchantment from an event.
    if(!canEnchant(c,kind)&&!canEnchant(roster.cards[c.base],kind)&&!canEnchant(roster.cards[c.upgrade],kind))continue
    enchantFace(c,kind)
    if(kind==='活力')enchantFace(c,kind,true)
  }
}

// Hidden Gem travels with a single card in the combat zones. The permanent
// deck keeps the original key. Saves and peers can resolve the same faces.
function gemKey(key,n){return n?key+'!'+n:key}
function withoutGem(key){return key.replace(/![23]$/,'').replace(/@[ST]$/,'').replace(/@M\d{2,3}$/,'').replace(/^(THE_BALL|(?:FREE:)?THRASH|RAMPAGE|UP_MY_SLEEVE|KINGLY_KICK|KINGLY_PUNCH|MOMENTUM_STRIKE|MODDED|FRANTIC_ESCAPE|ROCKET_PUNCH)@\d+/,'$1')}
for(const key of Object.getOwnPropertyNames(roster.cards)){
  for(const gemReplay of [2,3]){
    const id=gemKey(key,gemReplay)
    Object.defineProperty(roster.cards,id,{configurable:true,get(){
      const c=roster.cards[key]
      const face={...c,id,gemReplay,gemOriginal:key,upgrade:gemKey(c.upgrade,gemReplay),
        gemBase:gemKey(c.enchantBase||c.base,gemReplay)}
      if(c.afterCast)face.afterCast=gemKey(c.afterCast,gemReplay)
      Object.defineProperty(roster.cards,id,{value:face})
      return face
    }})
  }
}

// The generated copy keeps its own zero price even after being discarded,
// reshuffled or upgraded. Resolve enchanted and replay variants on demand.
function freeStrikeId(key){return key.startsWith('FREE:')?key:'FREE:'+key}
function freeStrikeFace(key,suffix){
  if(!suffix||suffix.startsWith('FREE:'))return
  const c=roster.cards[suffix]
  if(c?.type!=='攻击')return
  const face={...c,id:key,cost:0,freeForFight:true,buildable:false}
  for(const field of ['base','upgrade','afterCast','gemBase','gemOriginal','enchantBase','unenchant']){
    if(face[field])face[field]=freeStrikeId(face[field])
  }
  Object.defineProperty(roster.cards,key,{value:face})
  return face
}

// Sly follows a single skill through upgrades, piles and hidden-gem replays.
// T expires at turn end, S at battle end. Neither changes the permanent deck.
function slyKey(key,temporary=false){
  return key.replace(/(?:@[ST])?(![23])?$/,temporary?'@T$1':'@S$1')
}
function slyFace(key,temporary){
  const original=key.replace(/@[ST](?=![23]$|$)/,'')
  if(/@[ST]/.test(original))return
  const c=roster.cards[original]
  if(c?.type!=='技能'||c.sly)return
  const label=temporary?'本轮奇巧':'奇巧'
  const face={...c,id:key,sly:true,turnSly:temporary,buildable:false,name:c.name+'〔'+label+'〕',
    keywords:[...c.keywords,'奇巧'],desc:label+'。'+c.desc}
  for(const field of ['base','upgrade','afterCast','gemBase','gemOriginal','enchantBase','unenchant']){
    if(face[field])face[field]=slyKey(face[field],temporary)
  }
  Object.defineProperty(roster.cards,key,{value:face})
  return face
}
// One bounded suffix holds all three selected modifiers for this fight.
// Keep it before Sly and Hidden Gem so those tags can expire independently.
const copyMarks=/(?:@M([0-3])(\d{1,2}))?((?:@[ST])?(?:![23])?)$/
function markedKey(id,flags,replays){
  return id.replace(copyMarks,'@M'+flags+replays+'$3')
}
function modifyCopy(id,op){
  const [,bits,n]=copyMarks.exec(id)
  const flags=Number(bits||0)|(op==='keep'?1:op==='ghost'?2:0)
  return markedKey(id,flags,Math.min(99,Number(n||0)+Number(op==='replay')))
}
function markedFace(key,original,flags,replays){
  if(!original||original.includes('@M')||(!flags&&!replays))return
  const c=roster.cards[original]
  if(!c)return
  const face={...c,id:key,buildable:false,keywords:c.keywords.slice(),transReplay:replays}
  const labels=[]
  if(flags&1&&!c.keep){face.keep=true;labels.push('保留')}
  if(flags&2&&!c.ethereal){face.ethereal=true;labels.push('虚无')}
  if(replays){
    if(!c.xCost&&!c.freeForFight)face.cost+=replays
    labels.push('重放'+(replays>1?' ×'+replays:''))
  }
  face.keywords.push(...labels)
  if(labels.length)face.desc=labels.join('、')+'。'+c.desc
  for(const field of ['base','upgrade','afterCast','gemBase','gemOriginal','enchantBase','unenchant']){
    if(face[field])face[field]=markedKey(face[field],flags,replays)
  }
  Object.defineProperty(roster.cards,key,{value:face})
  return face
}
// Growth on play or draw changes only the affected physical card.
// Keep the numeric suffix ahead of the upgrade, enchantment and replay tag.
function grownHandFace(key,kind,rawGain,suffix){
  const base=roster.cards[kind+suffix],gain=Number(rawGain)
  if(!base)return
  if(gain>9990)return
  const risingCost=kind==='MODDED'||kind==='FRANTIC_ESCAPE'
  if(kind==='RAMPAGE'?gain%5:kind==='KINGLY_PUNCH'?gain%2||gain<4:
    kind==='GENETIC_ALGORITHM'||kind==='SHOW_OFF'?gain<3:kind==='THE_SCYTHE'?gain<5:kind!=='THRASH'&&!risingCost&&gain>base.cost)return
  const face={...base,id:key,buildable:false}
  const stat=kind==='THRASH'||kind==='RAMPAGE'||kind==='KINGLY_PUNCH'||kind==='THE_SCYTHE'?'hit':
    kind==='SHOW_OFF'?'aim':kind==='GENETIC_ALGORITHM'?'guard':null
  if(stat){
    face[stat]+=gain
    // The first amount is the current value. Keep the later increment and
    // the number of hits intact, including on enchanted and upgraded faces.
    for(const field of ['text','desc'])face[field]=base[field]
      .replace('初始为','现为').replace('初始伤害','当前伤害').replace(/\d+/,String(face[stat]))
  }else face.cost+=risingCost?gain:-gain
  for(const field of ['base','upgrade','afterCast','gemBase','gemOriginal','enchantBase','unenchant']){
    if(face[field])face[field]=face[field].replace(kind,kind+'@'+gain)
  }
  Object.defineProperty(roster.cards,key,{value:face})
  return face
}
// Ball growth belongs to a physical card, not to its current player. The
// temporary ID retains upgrades, enchantments and Hidden Gem across a pass.
function raisedBall(key,amount){
  return key.replace(/^THE_BALL(?:@(\d+))?/,(_,n)=>'THE_BALL@'+Math.min(9990,Number(n||0)+amount))
}
// Resolve previously unseen faces on a peer, including after a reload.
// Only missing keys use the fallback, leaving ordinary card lookup and
// enumeration (draft pools, deck signatures) untouched.
Object.setPrototypeOf(roster.cards,new Proxy({},{
  get(target,key){
    if(typeof key==='string'&&/@[ST](?:![23])?$/.test(key))return slyFace(key,/@T(?:![23])?$/.test(key))
    const marks=typeof key==='string'&&/^(.+)@M([0-3])(\d{1,2})(![23])?$/.exec(key)
    if(marks)return markedFace(key,marks[1]+(marks[4]||''),Number(marks[2]),Number(marks[3]))
    if(typeof key==='string'&&key.startsWith('FREE:'))return freeStrikeFace(key,key.slice(5))
    const grown=typeof key==='string'&&/^(THRASH|RAMPAGE|UP_MY_SLEEVE|KINGLY_KICK|KINGLY_PUNCH|MOMENTUM_STRIKE|MODDED|GENETIC_ALGORITHM|FRANTIC_ESCAPE|ROCKET_PUNCH|THE_SCYTHE|SHOW_OFF)@([1-9]\d{0,3})(\+?(?:~[^!@]+)?(?:![23])?)$/.exec(key)
    if(grown)return grownHandFace(...grown)
    const match=typeof key==='string'&&/^THE_BALL@([1-9]\d{0,3})(\+?(?:~[^!@]+)?(?:![23])?)$/.exec(key)
    if(!match)return target[key]
    const gain=Number(match[1]),base=roster.cards['THE_BALL'+match[2]]
    if(!base||gain%5||gain>9990)return
    const hit=base.hit+gain
    const update=text=>text.replace(/造成\d+点伤害/,'造成'+hit+'点伤害')
    const face={...base,id:key,hit,text:update(base.text),desc:update(base.desc),buildable:false}
    for(const field of ['base','upgrade','afterCast','gemBase','gemOriginal','enchantBase','unenchant']){
      if(face[field])face[field]=raisedBall(face[field],gain)
    }
    Object.defineProperty(roster.cards,key,{value:face})
    return face
  }
}))

;
// core/activities



// Separate from both draw streams. Changing a selection never rerolls stock,
// hidden tiles, or the next hand. Unrevealed content never enters viewOf.
function roadRoll(g,salt,seat=0){
  let seed=(g.seed^Math.imul(g.stop?.number||0,0x9e3779b9)^Math.imul(salt,0x85ebca6b)^Math.imul(seat,0xc2b2ae35))>>>0
  return n=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    seed^=seed>>>15
    return Math.floor((seed>>>0)/4294967296*n)
  }
}
function roadSample(list,count,roll){
  const copy=list.slice(),result=[]
  while(copy.length&&result.length<count)result.push(copy.splice(roll(copy.length),1)[0])
  return result
}
const dollIds=['BING_BONG','MR_STRUGGLES','DAUGHTER_OF_THE_WIND']
const instruments=['THUMBSCREW','TORMENTOUS_COLLAR','OBSIDIAN_VICE']
const vialIds=p=>p.trip.foul?[...p.trip.potions,'FOUL_POTION']:p.trip.potions
function withoutVial(p,index){
  return index===p.trip.potions.length?{...p.trip,foul:p.trip.foul-1}:
    {...p.trip,potions:p.trip.potions.filter((_,i)=>i!==index)}
}
const bottlesForTrade=p=>[...p.trip.potions,...Array(p.trip.foul||0).fill('FOUL_POTION')].slice(0,3)
const tradeInventory=p=>p.relics.concat(p.trip.items.filter(id=>id!=='WUPPY'))
const saleKeys=(goods,p)=>Object.keys(goods).filter(id=>goods[id].fake&&!p.trip.items.includes(id))
function eligibleEncounter(g,p,e,active){
  const items=p.trip.items,n=bottlesForTrade(p).length
  if(p.kit.gold<(e.minGold||0)||p.hp<(e.minHp||0)||p.hp>p.max*(e.maxRatio??1))return false
  switch(e.id){
    case 'SPIRALING_WHIRLPOOL':return active.some(k=>enchantKey(k,'涡旋'))
    case 'WUPPY_IN_TROUBLE':return p.hp>.05*p.max&&!items.includes('WUPPY')&&!active.some(k=>['BYRDONIS_EGG','BYRD_SWOOP','GOD_BYRD'].includes(g.catalog.cards[k].base))
    case 'STONE_OF_ALL_TIME':case 'RANWID_THE_ELDER':return n>0
    case 'RELIC_TRADER':return tradeInventory(p).length>=5
    case 'THE_FUTURE_OF_POTIONS':return n>=2
    case 'SLIPPERY_BRIDGE':return g.round>=7&&p.deck.length>1&&active.some(k=>removable(g.catalog.cards[k]))
    case 'FAKE_MERCHANT':return p.kit.gold>=100||p.trip.foul>0
    case 'DOLL_ROOM':return dollIds.some(id=>!items.includes(id))
    case 'MUSEUM_OF_TORTURE':return instruments.some(id=>!items.includes(id))
    default:return true
  }
}
function removable(c){return !c.eternal&&c.pool!=='任务'}
function gearText(id,goods){
  const item=goods[id]||relics[id]
  return item.name+' · '+(item.text||item.desc)
}
function bridgeCard(g,p,active,step,old){
  const valid=active.filter(k=>removable(g.catalog.cards[k]))
  const other=valid.filter(k=>k!==old)
  const pool=other.length?other:valid
  return pool[roadRoll(g,491+step,p.id+1)(pool.length)]
}
function expandEvent(g,p,event,active,goods,tier){
  const ops=event.options,items=p.trip.items,cards=g.catalog.cards
  const roll=roadRoll(g,190,p.id+1),sample=(a,n)=>roadSample(a,n,roll)
  const bottles=bottlesForTrade(p),stock=tradeInventory(p)
  const other=Object.keys(relics).concat(Object.keys(goods).filter(id=>!goods[id].event&&!goods[id].potion))
    .filter(id=>!stock.includes(id))
  const owned=sample(stock,3)
  const grab=key=>ops.find(o=>o.special===key)
  const tradeIn=(o,id)=>({...o,trade:id,text:'交出「'+(goods[id]||relics[id]).name+'」，换取 2 件随机遗物。'})
  switch(event.id){
    case 'WUPPY_IN_TROUBLE':
      return ops.map(o=>o.special==='careful'?{...o,hp:-Math.floor(p.hp*.05),text:o.text+'（支付 '+Math.floor(p.hp*.05)+' 生命）'}:
        o.special==='potion'?{...o,randomBottle:'任意'}:o)
    case 'COLORFUL_PHILOSOPHERS':
      return sample(ops.filter(o=>o.school!==p.school),3).map(o=>{
        const pool=['普通','罕见','稀有'].map(kind=>sample(tier({...p,school:o.school},kind),3))
        return {...o,targets:pool.flat(),limit:3,need:3,grouped:true,text:o.text+' 每档三选一。'}
      })
    case 'DOLL_ROOM':
      return ops.map(o=>({...o,choices:Math.min(o.choices,dollIds.filter(id=>!items.includes(id)).length)}))
    case 'MUSEUM_OF_TORTURE':{
      const id=sample(instruments.filter(k=>!items.includes(k)),1)[0]
      return ops.map(o=>o.special==='torture'?{...o,item:id,label:'拿走「'+goods[id].name+'」',text:goods[id].text+' 加入 1 张随机诅咒。'}:o)
    }
    case 'REFLECTIONS':return ops.map(o=>o.special==='shatter'&&p.deck.length>100?{...o,disabled:'牌组过大，无法再复制'}:o)
    case 'ROOM_FULL_OF_CHEESE':
      return ops.map(o=>o.special==='cheese'?{...o,targets:sample(tier(p,'普通'),8),need:2}:o)
    case 'CRYSTAL_SPHERE':{
      const fee=51+roadRoll(g,155)(49)
      return ops.map(o=>o.flips===3?{...o,gold:-fee,text:'付 '+fee+' 金币，翻开 3 格。'}:o)
    }
    case 'FAKE_MERCHANT':{
      const sale=roadSample(saleKeys(goods,p),6,roadRoll(g,630))
      return [...sale.map(id=>({special:'fake',label:goods[id].name,kind:'仿品',item:id,price:goods[id].price,text:goods[id].text})),
        {...grab('throw'),payBottle:'FOUL_POTION',disabled:!p.trip.foul?'需要污浊药水':undefined,
          text:'投掷 1 瓶污浊药水。随后两轮命中 24 点，获得 300 金币、地毯和所有在售仿品。',
          challenge:{name:'假商人',goal:24,reward:{gold:300,items:['FAKE_MERCHANTS_RUG',...sale]}}}]
    }
    case 'POTION_COURIER':return ops.map(o=>o.special==='loot'?{...o,randomBottle:'罕见'}:o)
    case 'RANWID_THE_ELDER':{
      const id=sample(bottles,1)[0]
      return [{...grab('offerpotion'),payBottle:id,text:'交出「'+goods[id].name+'」，换取 1 件随机遗物。'},
        grab('offergold'),...(owned.length?[tradeIn(grab('offerrelic'),owned[0])]:[])]
    }
    case 'RELIC_TRADER':{
      const offers=sample(other,3)
      return offers.map((id,i)=>({...ops[i],trade:owned[i],receive:id,label:'换取「'+(goods[id]||relics[id]).name+'」',
        text:'交出「'+(goods[owned[i]]||relics[owned[i]]).name+'」。获得 '+gearText(id,goods)}))
    }
    case 'THE_FUTURE_OF_POTIONS':return bottles.map((id,i)=>{
      const kind=id==='FOUL_POTION'?'稀有':goods[id].rarity||'普通'
      const list=tier(p,kind).filter(k=>cards[k].upgrade!==k)
      const types=(kind==='普通'?['攻击','技能']:['攻击','技能','能力']).filter(t=>list.filter(k=>cards[k].type===t).length>=3)
      const type=types[roll(types.length)],pool=type?list.filter(k=>cards[k].type===type):list
      return {label:'放入「'+goods[id].name+'」',kind:'第 '+(i+1)+' 瓶',special:'brew',payBottle:id,
        text:kind+(type||'')+'牌三选一，均已升级。',targets:sample(pool,3).map(k=>cards[k].upgrade),limit:1}
    })
    case 'SLIPPERY_BRIDGE':{
      const key=bridgeCard(g,p,active,0)
      return [{...grab('cross'),remove:[key],text:'移除「'+cards[key].name+'」。可在下方支付生命重新抽取。'}]
    }
    default:return ops
  }
}

// Only already uncovered cells are persisted. A pair's second half is
// adjacent, and its position is public once either half is turned over.
function crystalTile(g,p,index,goods,tier){
  const roll=roadRoll(g,757,p.id+1)
  const prizes=roadSample(['普通','罕见','稀有','药水','遗物','金币'],6,roll)
  prizes.splice(5+roll(2),0,'疑虑')
  const pairs=[]
  for(const a of [0,2,8]){
    const b=a===8?[8,9,10,11]:[a,a+1,a+4,a+5]
    if(roll(2)&&a!==8)[b[1],b[2]]=[b[2],b[1]]
    pairs.push([b[0],b[1]],[b[2],b[3]])
  }
  const singles=pairs.splice(roll(6),1)[0]
  pairs.push([singles[0]],[singles[1]])
  const slot=pairs.findIndex(pair=>pair.includes(index))
  const kind=prizes[slot],mate=pairs[slot].find(i=>i!==index)
  const prize=kind==='金币'?{gold:90}:kind==='疑虑'?{add:['DOUBT']}:kind==='遗物'?{special:'relic'}:
    kind==='药水'?{randomBottle:'任意'}:{add:roadSample(tier(p,kind),1,roll)}
  return {index,kind,mate,prize}
}

;
// core/journey





const travelGoods={
  flower:{name:'开心小花',text:'从购入起每 3 轮多 1 能量',price:165,art:21},
  vajra:{name:'金刚杵',text:'本场力量 +1',price:165,power:1,art:5},
  berry:{name:'草莓',text:'生命上限 +7，并回复 7 生命',price:149,max:7,art:30},
  pear:{name:'梨子',text:'生命上限 +10，并回复 10 生命',price:195,max:10,art:31},
  mango:{name:'芒果',text:'生命上限 +14，并回复 14 生命',price:240,max:14,art:32},
  pass:{name:'会员卡',text:'后续到站时，商店所有商品及删牌服务半价',price:175,art:23},
  strength:{name:'力量药水',text:'本场力量 +2',potion:true,price:90,power:2,art:5},
  dexterity:{name:'敏捷药水',text:'本场敏捷 +2',potion:true,price:90,dex:2,art:10},
  block:{name:'格挡药水',text:'本轮获得 12 格挡',potion:true,price:50,guard:12,art:1},
  energy:{name:'能量药水',text:'本轮获得 2 能量',potion:true,price:65,energy:2,art:32},
  swift:{name:'迅捷药水',text:'抽 3 张牌，手牌上限 10',potion:true,price:50,draw:3,art:9},
  ...encounterGoods,
  FYSH_OIL:{name:'异鱼之油',rarity:'罕见',text:'本场力量和敏捷各 +1',potion:true,price:90,power:1,dex:1,art:24},
  CURE_ALL:{name:'痊愈药水',rarity:'罕见',text:'获得 1 能量，抽 2 张牌',potion:true,price:80,energy:1,draw:2,art:10},
  fruit:{rarity:'稀有',name:'果汁',text:'生命上限 +5，并回复 5 生命',potion:true,price:80,max:5,art:27}
}
const roadNames={event:'问号事件',fire:'火堆',shop:'商店',ancient:'先古赐福'}
// Public per-stop bonuses use their own shuffle. They cannot perturb hands,
// merchandise, encounter rolls or hidden rewards when toggled on or off.
const roadBonuses={
  market:{name:'集市日',path:'shop',text:'商店商品及删牌八折，可叠加会员卡。'},
  shelter:{name:'隐蔽小径',path:'event',text:'完成问号事件，下轮额外获得 6 格挡。',guard:6},
  hearth:{name:'炉火正旺',path:'fire',text:'在火堆完成任一行动，下轮额外抽 1 张牌。',draw:1},
  spring:{name:'林间清泉',text:'离站时每位存活玩家回复 4 生命，略过据点也生效。',heal:4}
}
function upcomingBonus(g){
  const {journey,opportunities}=g.rules
  if(!journey||!opportunities||g.rules.autoRoad||!g.round||g.phase==='done'||g.phase==='break')return
  const within=Math.ceil(g.round/journey)
  if(within*journey>=30)return
  const number=(g.journeyCount||0)+within
  const keys=Object.keys(roadBonuses),n=keys.length
  const cycle=Math.floor((number-1)/n)
  const batch=i=>roadSample(keys,n,roadRoll({seed:g.seed,stop:{number:i+1}},832))
  const bag=batch(cycle)
  if(cycle&&bag[0]===batch(cycle-1).at(-1)){
    const first=bag[0];bag[0]=bag[1];bag[1]=first
  }
  return bag[(number-1)%n]
}
const travelEvents=new Map(encounters.map(e=>[e.id,e]))
const roadItems=Object.keys(travelGoods).filter(k=>!travelGoods[k].event)
const journeyCheck=(ok,msg)=>{if(!ok)throw Error(msg)}
function startJourney(p){
  p.trip={items:[],potions:[],purged:0,swings:0,rooms:0,blessed:0,rested:0}
}
function travelOpening(g,p){
  const t=p.trip
  if(t.flower!=null&&(g.round-t.flower)%3===0)p.energy++
  if(t.imitationFlower!=null&&(g.round-t.imitationFlower)%5===0)p.energy++
  if(t.vial===g.round)roadHeal(p,1)
}
function journeyTier(g,p,kind){
  const catalog=g.catalog
  const team=g.players.some(t=>t.id!==p.id&&t.team===p.team&&t.hp)
  const base=kind==='无色'?catalog.neutral:catalog.schools[p.school].pool
  return base.filter(id=>{
    const c=catalog.cards[id]
    return c.buildable&&!c.unplayable&&(!c.multi||team)&&(kind==='无色'||kind==='普通池'&&c.rarity!=='基础'||kind===c.rarity)
  })
}
function travelDraw(g,p,kind,roll){
  const list=journeyTier(g,p,kind)
  return list[roll(list.length)]
}
function roadEvent(g,ancient,seat){
  const {act}=g.stop
  const roll=roadRoll(g,ancient?27:23,seat?seat.id+1:0)
  const living=(seat?[seat]:g.players.filter(p=>p.hp)).map(p=>[p,travelActive(p)])
  const pool=encounters.filter(e=>!!e.ancient===ancient&&e.id!=='WAR_HISTORIAN_REPY'&&
    living.some(([p,active])=>eligibleEncounter(g,p,e,active))&&
    (e.act===0||e.act===act||e.acts?.includes(act)))
  let choices=pool.filter(e=>!g.visited.includes(e.id))
  if(!choices.length)choices=pool.filter(e=>e.id!==g.visited.at(-2))
  if(!choices.length)choices=pool
  const featured=choices.filter(e=>e.featured)
  if(featured.length&&roll(3)!==0)choices=featured
  return choices[roll(choices.length)]
}
function travelActive(p){
  // Persistent changes only apply to copies still in this combat. A spent
  // power is not secretly resurrected by the campfire or removal service.
  const present=[...p.hand,...p.pile,...p.bin]
  const originals=present.map(withoutGem)
  const available=[]
  for(const id of p.deck){
    const at=originals.indexOf(id)
    if(at<0)continue
    available.push(present[at])
    originals[at]=null
  }
  return available
}
function roadSwap(p,old,id,top=false){
  const at=p.deck.indexOf(withoutGem(old))
  journeyCheck(at>=0,'原牌不在牌组中')
  const zone=[p.hand,p.pile,p.bin].find(list=>list.includes(old))
  journeyCheck(zone,'原牌本场已消耗')
  const j=zone.indexOf(old)
  // The first matching physical copy is also the first matching deck entry.
  // Drop its own counter rather than transferring it to a later acquisition.
  if(p.deck[at]==='GUILTY'&&id!=='GUILTY'&&p.guiltyAges)p.guiltyAges=p.guiltyAges.slice(1)
  if(p.deck[at]==='DOWSING'&&id!=='DOWSING'&&p.trip?.dowsing)p.trip.dowsing=p.trip.dowsing.slice(1)
  if(id){
    p.deck[at]=withoutGem(id)
    if(top){zone.splice(j,1);p.pile.push(id)}
    else zone[j]=id
  }else{p.deck.splice(at,1);zone.splice(j,1)}
}
function roadAdd(p,key){
  const copies=p.trip?.items.includes('BING_BONG')?2:1
  for(let i=0;i<copies;i++){p.deck.push(key);p.pile.push(key)}
  return copies
}
function roadHeal(p,amount){
  const delta=Math.min(p.max-p.hp,amount)
  p.hp+=delta
  p.stats.healed+=delta
  return delta
}
function roadUpgrade(pack,id){return pack.cards[id].upgrade}

// Route, supplies and card offers use separate streams from combat and draws.
const automaticGifts={
  gold:{title:'遗落的钱袋',text:'每人获得 35 金币。',gold:35},
  heal:{title:'林间清泉',text:'回复 6 生命。生命已满时改为下轮获得 6 格挡。',heal:6},
  guard:{title:'临时掩体',text:'下轮额外获得 6 格挡。',guard:6},
  draw:{title:'顺风小径',text:'下轮多抽 1 张牌。',draw:1},
  potion:{title:'药水补给',text:'获得 1 瓶格挡药水。药水栏已满时改为获得 25 金币。',item:'block'}
}
const automaticChoices={
  draft:{title:'旅途选牌',text:'三选一加入牌组，可跳过。'},
  remove:{title:'精简牌组',text:'移除 1 张牌，可跳过。'},
  upgrade:{title:'火堆',text:'休息回复生命上限的 30%，或永久升级 1 张牌。'},
  enchant:{title:'水漫缮写室',text:'为 1 张牌附上「稳定」以获得保留，可跳过。',enchant:'稳定'}
}
// Three drafts per eight stops, spaced 2 or 3 apart. Ending on a gift keeps
// the boundary between plans from creating three consecutive decisions.
const roadPlans=[
  ['draft','gift','draft','remove','gift','draft','improve','gift'],
  ['draft','gift','remove','draft','gift','draft','improve','gift'],
  ['draft','remove','gift','draft','gift','draft','improve','gift'],
  ['draft','gift','remove','draft','gift','improve','draft','gift'],
  ['draft','remove','gift','draft','gift','improve','draft','gift'],
  ['draft','remove','gift','draft','improve','gift','draft','gift']
]
function autoStop(g,number){
  const size=roadPlans[0].length,group=Math.floor((number-1)/size),offset=(number-1)%size
  const choose=roadRoll({seed:g.seed,stop:{number:group+1}},951)
  const plan=roadPlans[choose(roadPlans.length)]
  let kind=plan[offset]
  if(kind==='gift'){
    const ids=Object.keys(automaticGifts),index=group*3+plan.slice(0,offset).filter(k=>k==='gift').length
    const batch=Math.floor(index/ids.length)+1
    const roll=roadRoll({seed:g.seed,stop:{number:batch}},947)
    kind=roadSample(ids,ids.length,roll)[index%ids.length]
  }else if(kind==='improve')kind=roadRoll({seed:g.seed,stop:{number}},948)(2)?'upgrade':'enchant'
  const {title,text}=automaticGifts[kind]||automaticChoices[kind]
  return {auto:true,kind,title,text}
}
const draftRefreshPrice=75
function draftTargets(g,p,prior=[]){
  const cards=g.catalog.cards,roll=roadRoll(g,prior.length?950:949)
  const shown=new Set(prior.map(id=>cards[id].base))
  const picks=[]
  for(const tier of ['普通','罕见','稀有']){
    const pool=journeyTier(g,p,tier)
    const unseen=pool.filter(id=>!shown.has(cards[id].base))
    const options=unseen.length?unseen:pool
    if(!options.length)continue
    const id=options[roll(options.length)]
    picks.push(g.rules.upgraded?cards[id].upgrade:id)
  }
  return picks
}
function automaticOption(g,p){
  const {kind,title,text}=g.stop
  const option={special:kind,label:title,text}
  if(automaticGifts[kind]){
    if(kind==='heal'&&p.hp===p.max)return {...option,guard:6}
    if(kind==='potion'&&p.trip.potions.length>=2)return {...option,gold:25}
    return {...option,...automaticGifts[kind]}
  }
  option.limit=1
  if(kind==='enchant')option.enchant=automaticChoices[kind].enchant
  if(kind==='draft')option.targets=draftTargets(g,p)
  return option
}
function travelOptions(g,p){
  const pack=g.catalog,cards=pack.cards,trip=p.trip,available=travelActive(p)
  const options=[]
  const add=(path,op)=>{
    const o={...op,path},special=o.special
    if(o.allGold){o.gold=-p.kit.gold;o.text+='（当前 '+p.kit.gold+' 金币）'}
    if(o.healRatio){o.heal=Math.ceil(p.max*o.healRatio);o.text+='（最多 '+o.heal+' 点）'}
    const block=reason=>o.disabled??=reason
    if(o.hp<0&&p.hp<=-o.hp)block('生命不足')
    if(o.max<0&&p.max<=-o.max)block('生命上限不足')
    if(o.gold<0&&p.kit.gold< -o.gold)block('金币不足')
    if(o.remove)o.remove=o.remove.map(key=>available.includes(key)?key:available.find(k=>withoutGem(k)===key)||key)
    if(o.remove?.some(key=>!available.includes(key)))block('缺少所需卡牌')
    if(o.relic&&p.relics.includes(o.relic))block('已经拥有')
    if(path==='ancient'&&trip.blessed===g.stop.act)block('本幕已领赐福')
    if(o.challenge&&trip.challenge)block('尚有挑战进行中')
    if((o.randomBottle||o.item&&travelGoods[o.item].potion&&o.item!=='FOUL_POTION')&&trip.potions.length>=2)block('药水栏已满')
    if(o.item&&trip.items.includes(o.item))block('已经拥有')
    if(o.payBottle&&!bottlesForTrade(p).includes(o.payBottle))block('缺少所需药水')
    if(special==='enchant'){
      o.targets=available.filter(id=>enchantKey(id,o.enchant))
      o.need=o.limit||1
      if(o.targets.length<o.need)block('需要 '+o.need+' 张可附魔的牌')
    }
    if(o.targets&&o.targets.length<(o.need||1))block('没有足够的候选牌')
    if(special==='tooth'){
      const [base,to]=toothCards[p.school]
      const original=available.find(id=>cards[id].base===base)
      if(!original)block('需要保留「'+cards[base].name+'」')
      const result=cards[original]?.up?roadUpgrade(pack,to):to
      o.replace=[original||base,result]
      o.text=cards[original||base].name+' → '+cards[result].name+'，保留升级'
    }
    if(special==='tome'){
      const id=tomeCards[p.school]
      o.add=[id];o.text='获得已升级的「'+cards[id].name+'」'
    }
    if(special==='fuseStrike'||special==='fuseDefend'){
      const isHit=special==='fuseStrike'
      o.remove=available.filter(k=>cards[k].code===(isHit?'打击':'防御')).sort((a,b)=>+cards[a].up- +cards[b].up).slice(0,2)
      if(o.remove.length<2)block('需要两张'+(isHit?'打击':'防御'))
      o.add=[isHit?'ULTIMATE_STRIKE':'ULTIMATE_DEFEND']
    }
    if(['upgrade','remove','transform','carve','maul'].includes(special)){
      const start=pack.schools[p.school].deck
      o.targets=available.filter(k=>{
        const c=cards[k]
        if(special==='upgrade')return c.upgrade&&c.upgrade!==k
        if(c.eternal||c.pool==='任务')return false
        if(special==='carve')return start.includes(c.base)
        if(special==='maul')return c.base!=='MAUL'
        return true
      })
      if(!o.targets.length||special==='remove'&&p.deck.length<=1)block('没有合适的牌')
      o.limit=special==='maul'?Math.min(6,o.targets.length):Math.min(o.limit||1,o.targets.length,special==='remove'?p.deck.length-1:Infinity)
    }
    options.push(o)
  }
  if(g.stop.auto&&g.stop.kind!=='upgrade'){
    add('event',automaticOption(g,p))
    return options
  }
  if(!g.stop.auto){
    const event=travelEvents.get(p.visit.event)
    const tier=(owner,kind)=>journeyTier(g,owner,kind)
    for(const op of expandEvent(g,p,event,available,travelGoods,tier))add('event',op)
  }
  // A random camp is a single opportunity. Only the freely revisitable
  // camp on the manual route has a once-per-act rest allowance.
  const rest=Math.ceil(p.max*.3),gain=Math.min(p.max-p.hp,rest)
  const recovery=gain?'回复 '+gain+' 生命 · '+p.hp+' → '+(p.hp+gain):'回复生命上限的 30%'
  add('fire',{label:'休息',text:recovery+(g.stop.auto?'':'（每幕一次）'),heal:rest,special:'rest',
    disabled:!g.stop.auto&&trip.rested===g.stop.act?'本幕已休息':p.hp===p.max?'生命已满':undefined})
  add('fire',{label:'锻造',text:'永久升级 1 张牌，位置不变',special:'upgrade'})
  if(g.stop.auto)return options
  const egg=available.find(k=>withoutGem(k)==='BYRDONIS_EGG')
  if(egg)add('fire',{label:'孵化异鸟蛋',text:'获得异鸟宝宝，蛋变为异鸟扑击',replace:[egg,'BYRD_SWOOP'],special:'hatch'})
  const bird=available.find(k=>cards[k].base==='BYRD_SWOOP')
  if(bird)add('fire',{label:'进化小异鸟',text:'异鸟扑击 → 异鸟猛击',replace:[bird,cards[bird].up?'GOD_BYRD+':'GOD_BYRD'],disabled:trip.swings<6?'已打出 '+trip.swings+' / 6 次异鸟扑击':undefined})
  const roll=roadRoll(g,88)
  const shop=o=>{
    const price=o.price*(g.stop.bonus==='market'?4:5)/(trip.items.includes('pass')?10:5)
    add('shop',{...o,price:Math.ceil(price)})
  }
  for(const [kind,price] of [['普通',45],['罕见',75],['稀有',125],['无色',85]]){
    const key=travelDraw(g,p,kind,roll)
    if(key)shop({label:cards[key].name,text:cards[key].desc,add:[key],kind:kind+'牌',price})
  }
  const stock=roadRoll(g,89)
  const merchandise=roadSample(roadItems.filter(k=>!travelGoods[k].potion&&!trip.items.includes(k)),2,stock)
  const drinks=roadSample(roadItems.filter(k=>travelGoods[k].potion),2,roadRoll(g,90))
  for(const id of [...merchandise,...drinks]){
    const item=travelGoods[id]
    shop({label:item.name,kind:item.potion?'药水':'遗物',item:id,price:item.price,text:item.text,disabled:item.potion&&trip.potions.length>=2?'药水栏已满':undefined})
  }
  shop({label:'移除一张牌',text:'从牌组和牌堆移除。下次原价 +25 金币',price:75+25*trip.purged,special:'remove',kind:'服务'})
  if(trip.foul>0)shop({label:'向商人投掷污浊药水',text:'消耗 1 瓶污浊药水，获得 100 金币，可在本次购物使用。',price:0,kind:'交换',gold:100,special:'cash',payBottle:'FOUL_POTION'})
  for(const op of travelEvents.get(g.stop.ancient).options)add('ancient',op)
  return options
}

function openRandomCamp(g,p,previous){
  const options=travelOptions(g,p)
  const available=options.filter(o=>!o.disabled)
  const forge=options.find(o=>o.special==='upgrade')
  const oldKey=previous?.options[0].targets[previous.targets[0]]
  const target=forge.targets.indexOf(oldKey)
  const selected=target>=0?forge:available.length===1?available[0]:null
  p.visit={auto:true,path:'fire',options,basket:selected?[options.indexOf(selected)]:[],
    targets:target>=0?[target]:[],treasure:0}
  p.lock=!available.length
}

// Older single-player saves stored an upgrade-only event. Preserve already
// confirmed choices, and carry any pending card across by its actual key.
function restoreRandomCamp(g){
  if(g.phase!=='journey'||!g.stop?.auto||g.stop.kind!=='upgrade')return
  Object.assign(g.stop,automaticChoices.upgrade)
  for(const p of g.players){
    const v=p.visit
    if(v?.auto&&v.path==='event'&&v.options[0]?.special==='upgrade'&&(!p.lock||v.options[0].disabled)){
      openRandomCamp(g,p,v)
    }
  }
}

function openJourney(g){
  const number=(g.journeyCount||0)+g.round/g.rules.journey
  g.stop={number,act:Math.min(3,Math.ceil(number/2))}
  g.epoch++;g.phase='journey';g.active=null
  const practice=number===1&&travelEvents.get(g.practice)
  if(g.rules.autoRoad&&!practice){
    Object.assign(g.stop,autoStop(g,number))
    for(const p of g.players){
      if(!p.hp)continue
      if(g.stop.kind==='upgrade'){openRandomCamp(g,p);continue}
      const options=travelOptions(g,p),o=options[0]
      p.visit={auto:true,path:'event',options,basket:o.disabled?[]:[0],targets:[],treasure:0}
      p.lock=!!o.disabled||!o.targets
    }
    return
  }
  const bonus=upcomingBonus(g)
  if(bonus)g.stop.bonus=bonus
  g.visited??=[]
  const event=practice||roadEvent(g,false),ancient=roadEvent(g,true)
  g.stop.event=event.id;g.stop.ancient=ancient.id
  g.visited.push(event.id,ancient.id)
  for(const p of g.players){
    if(!p.hp)continue
    p.lock=false
    if(practice)practiceSupplies(g,p,practice)
    const available=travelActive(p)
    const key=g.stop.act===3&&available.some(k=>withoutGem(k)==='LANTERN_KEY')
    const personal=practice||eligibleEncounter(g,p,event,available)?event:roadEvent(g,false,p)
    p.visit={event:key?'WAR_HISTORIAN_REPY':personal.id,path:'event',basket:[],targets:[],
      treasure:g.stop.act>1&&available.some(k=>withoutGem(k)==='SPOILS_MAP')?600:0}
    p.visit.options=travelOptions(g,p)
    if(p.visit.options.every(o=>o.path!=='event'||o.disabled))p.visit.path='fire'
  }
}
// Solo-only rehearsal. Apply requirements at the first stop so a bot cannot
// use up a required potion before the event, or affect a normal room.
function practiceSupplies(g,p,event){
  const id=event.id,t=p.trip
  p.kit.gold=Math.max(p.kit.gold,event.minGold||0)
  if(['STONE_OF_ALL_TIME','RANWID_THE_ELDER','THE_FUTURE_OF_POTIONS'].includes(id)){
    const count=id==='THE_FUTURE_OF_POTIONS'?2:1
    if(!bottlesForTrade(p).length)t.potions.push('block')
    if(bottlesForTrade(p).length<count)t.potions.push('fruit')
  }
  if(id==='RANWID_THE_ELDER'&&!p.relics.length&&!t.items.length)p.relics.push('shroud')
  if(id==='RELIC_TRADER')for(const key of Object.keys(relics)){
    if(p.relics.length+t.items.length>=5)break
    if(!p.relics.includes(key))p.relics.push(key)
  }
  if(id==='FAKE_MERCHANT'&&g.rehearsal&&!t.foul)t.foul=1
  if(id==='WAR_HISTORIAN_REPY'&&!travelActive(p).some(k=>withoutGem(k)==='LANTERN_KEY'))roadAdd(p,'LANTERN_KEY')
  if(g.rehearsal){
    p.kit.gold=Math.max(250,p.kit.gold)
    if(id==='GRAVE_OF_THE_FORGOTTEN'&&!travelActive(p).some(k=>enchantKey(k,'灵魂之力')))roadAdd(p,'APOTHEOSIS')
    if(id==='SPIRALING_WHIRLPOOL'&&!travelActive(p).some(k=>enchantKey(k,'涡旋')))roadAdd(p,g.catalog.schools[p.school].deck.find(k=>enchantKey(k,'涡旋')))
    if(id==='REFLECTIONS')for(const k of travelActive(p).filter(k=>!g.catalog.cards[k].up&&g.catalog.cards[k].upgrade!==k).slice(0,2))
      roadSwap(p,k,g.catalog.cards[k].upgrade)
  }
}
function journeyPrice(v){return v.basket.reduce((n,i)=>n+(v.options[i].price||0),0)}
function journeyFunds(p,v=p.visit){
  return p.kit.gold+(v.path==='shop'?v.treasure+(v.basket.some(i=>v.options[i].special==='cash')?100:0):0)
}
function journeyTarget(v){return v.basket.map(i=>v.options[i]).find(o=>o.targets)}
function validateBasket(p,v){
  const list=v.basket.map(i=>v.options[i])
  if(list.some(o=>!o||o.path!==v.path||o.disabled))return '该选项无法使用'
  if(journeyPrice(v)>journeyFunds(p,v))return '金币不足'
  if(p.trip.potions.length+list.filter(o=>o.item!=='FOUL_POTION'&&travelGoods[o.item]?.potion).length>2)return '最多携带两瓶药水'
  return ''
}
function journeyReason(p,v=p.visit){
  if(!v.basket.length)return '请先选择一项'
  const invalid=validateBasket(p,v)
  if(invalid)return invalid
  const main=v.options[v.basket[0]]
  if(main.flips&&(!v.tiles||v.tiles.length<main.flips))return '还需翻开 '+(main.flips-(v.tiles?.length||0))+' 格'
  if(main.special==='doll'&&main.choices>1&&!main.targets)return '请先揭晓玩偶'
  const o=journeyTarget(v)
  const remaining=o&&(o.need||1)-v.targets.length-(v.passed?.length||0)
  if(remaining>0)return o.need>1?'还需选择 '+remaining+' 张牌':o.dolls?'请选择玩偶':'还需选择一张牌'
  return ''
}
function relinquish(g,p,id,details){
  const list=travelGoods[id]?p.trip.items:p.relics
  const index=list.indexOf(id)
  journeyCheck(index>=0,'缺少交换的遗物')
  list.splice(index,1)
  const item=travelGoods[id]||relics[id]
  // Trigger-on-acquisition rewards (healing, max HP, etc.) have already
  // resolved. Continuous effects stop when the relic leaves the inventory.
  if(id==='flower')delete p.trip.flower
  if(id==='FAKE_HAPPY_FLOWER')delete p.trip.imitationFlower
  if(id==='vajra'){
    p.power--
    if(g.series)p.trip.power=(p.trip.power||0)-1
  }
  details.push('交出「'+item.name+'」')
}
function tradeVial(p,id,details){
  if(id==='FOUL_POTION'){journeyCheck(p.trip.foul>0,'没有污浊药水');p.trip.foul--}
  else{
    const at=p.trip.potions.indexOf(id)
    journeyCheck(at>=0,'没有这瓶药水')
    p.trip.potions.splice(at,1)
  }
  details.push('交出「'+travelGoods[id].name+'」')
}
function roadGrant(g,p,o,targets=[],salt=0){
  const {cards}=g.catalog,t=p.trip,s=o.special,details=[]
  const roll=roadRoll(g,31+salt+g.round,p.id+1)
  const give=id=>{const n=roadAdd(p,id);details.push('获得「'+cards[id].name+'」'+(n===2?' ×2（宾邦）':''))}
  const replace=(old,id,top=true)=>{
    roadSwap(p,old,id,top)
    details.push(cards[old].name+' → '+cards[id].name)
  }
  const sign=n=>n>0?'+'+n:String(n)
  if(o.payBottle)tradeVial(p,o.payBottle,details)
  if(s==='lift'){
    const bottles=bottlesForTrade(p)
    tradeVial(p,bottles[roll(bottles.length)],details)
  }
  if(o.trade)relinquish(g,p,o.trade,details)
  if(s==='shatter'){
    const copy=p.deck.slice()
    for(const id of copy)roadAdd(p,id)
    details.push('复制 '+copy.length+' 张牌'+(t.items.includes('BING_BONG')?'（宾邦额外复制一套）':''))
  }
  if(s==='reflect'){
    const lower=travelActive(p).filter(k=>cards[k].up)
    const n=roadSample(lower,2,roll)
    for(const k of n){
      const c=cards[k],level=Number(k.match(/^DINGY_DAGGER\+(\d+)/)?.[1]||1)
      const down=level>1?(level===2?'DINGY_DAGGER+':'DINGY_DAGGER+'+(level-1))+(c.enchant?k.slice(k.indexOf('~')):''):c.enchantBase||c.base
      replace(k,gemKey(withoutGem(down),c.gemReplay),false)
    }
    const upper=travelActive(p).filter(k=>cards[k].upgrade!==k)
    for(const k of roadSample(upper,4,roll))replace(k,cards[k].upgrade,false)
  }
  if(o.max){
    p.max+=o.max
    p.hp=Math.min(p.max,p.hp+Math.max(0,o.max))
    details.push('生命上限 '+sign(o.max))
  }
  if(o.hp){p.hp+=o.hp;details.push('生命 '+sign(o.hp))}
  if(o.heal||o.healRatio)details.push('回复 '+roadHeal(p,o.heal||Math.ceil(p.max*o.healRatio)))
  if(o.gold){p.kit.gold+=o.gold;details.push('金币 '+sign(o.gold))}
  for(const [field,label] of [['dex','敏捷'],['power','力量'],['energy','下轮能量'],['draw','下轮抽牌'],['guard','下轮格挡']]){
    const n=o[field]
    if(!n)continue
    if(field==='energy')p.next+=n
    else if(field==='draw'||field==='guard')p.kit.next[field]=(p.kit.next[field]||0)+n
    else{
      p[field]+=n
      if(g.series)t[field]=(t[field]||0)+n
    }
    details.push(label+' '+sign(n))
  }
  if(o.randomBottle){
    if(t.potions.length>=2)details.push('药水已满，折算 25 金币'),p.kit.gold+=25
    else{
      const stock=roadItems.filter(k=>travelGoods[k].potion&&(o.randomBottle==='任意'||travelGoods[k].rarity===o.randomBottle))
      details.push(...roadGrant(g,p,{item:stock[roll(stock.length)]}))
    }
  }
  if(o.items)for(const id of o.items)if(!t.items.includes(id))details.push(...roadGrant(g,p,{item:id}))
  if(o.item){
    const item=travelGoods[o.item]
    if(o.item==='FOUL_POTION'){t.foul=(t.foul||0)+o.count;details.push('污浊药水 ×'+o.count)}
    else if(item.potion){
      if(t.potions.length>=2){p.kit.gold+=25;details.push('药水已满，折算 25 金币')}
      else{t.potions.push(o.item);if(o.path!=='shop')details.push('收下「'+item.name+'」')}
    }
    else{
      t.items.push(o.item)
      if(o.item==='flower')t.flower=g.round
      if(o.item==='WUPPY')p.kit.wuppy=o.pet
      if(o.item==='TORMENTOUS_COLLAR')t.collar=g.round+1
      if(o.item==='FAKE_HAPPY_FLOWER')t.imitationFlower=g.round
      if(o.item==='FAKE_BLOOD_VIAL')t.vial=g.round+1
      if(!o.path||o.item==='WUPPY')details.push('获得「'+item.name+'」'+(o.pet?' '+o.pet+' 生命':''))
      details.push(...roadGrant(g,p,item))
    }
  }
  if(s==='doll'){
    const id=o.dolls?o.targets[targets[0]]:roadSample(dollIds.filter(k=>!t.items.includes(k)),1,roll)[0]
    details.push(...roadGrant(g,p,{item:id}))
  }
  if(s==='torture')give(roadSample(g.catalog.curses.filter(k=>!cards[k].eternal),1,roll)[0])
  if(o.challenge){
    t.challenge={...o.challenge,progress:0,until:g.round+2}
    details.push('接受挑战「'+o.challenge.name+'」，两轮内命中 '+o.challenge.goal+' 点')
  }
  for(const key of o.remove||[]){roadSwap(p,key);details.push('移除「'+cards[key].name+'」')}
  if(o.replace)replace(...o.replace)
  for(const id of o.add||[])give(id)
  if(s==='rest'&&!g.stop.auto)t.rested=g.stop.act
  if(s==='trash')give(oldCards[roll(oldCards.length)])
  if(s==='curses')for(const id of roadSample(g.catalog.curses.filter(id=>!cards[id].eternal),2,roll))give(id)
  if(s==='rare'||s==='colorless')give(travelDraw(g,p,s==='rare'?'稀有':'无色',roll))
  const count=s==='offerrelic'?2:['offerpotion','offergold','trade','relic'].includes(s)||o.relic?1:0
  for(let i=0;i<count;i++){
    const pool=Object.keys(relics).filter(id=>!p.relics.includes(id)&&id!==o.trade)
    const id=o.receive||(o.relic&&!p.relics.includes(o.relic)?o.relic:pool[roll(pool.length)])
    if(travelGoods[id])details.push(...roadGrant(g,p,{item:id}))
    else if(id){
      p.relics.push(id)
      if(id==='heart'){p.max+=16;roadHeal(p,16)}
      details.push('遗物「'+relics[id].name+'」')
    }else{p.kit.gold+=50;details.push('遗物已集齐，改得 50 金币')}
  }
  for(const idx of targets){
    const old=o.targets[idx]
    if(['color','cheese','brew','draft'].includes(s))give(old)
    if(s==='enchant')replace(old,enchantKey(old,o.enchant),false)
    if(s==='upgrade')replace(old,roadUpgrade(g.catalog,old),false)
    if(s==='carve')replace(old,o.into)
    if(s==='maul')replace(old,cards[old].up?'MAUL+':'MAUL')
    if(s==='transform')replace(old,travelDraw(g,p,'普通池',roll))
    if(s==='remove'){
      roadSwap(p,old);details.push('移除「'+cards[old].name+'」')
      if(o.path==='shop')t.purged++
    }
  }
  return details
}
function roadFinish(g,p){
  const v=p.visit
  if(v.auto&&v.path!=='fire'){
    const o=v.options[0]
    const result=v.basket.length?roadGrant(g,p,o,v.targets):[o.disabled||'已跳过']
    if(v.rerolls)result.unshift('刷新候选花费 '+draftRefreshPrice+' 金币')
    return [g.stop.title,...result].join(' · ')
  }
  if(!v.basket.length){
    if(!v.auto)return '略过据点'
    return '火堆 · '+(v.options.every(o=>o.disabled)?'生命已满，无可升级的牌':'已跳过')
  }
  const path=v.path,t=p.trip
  const title=path==='event'?travelEvents.get(v.event).name:path==='ancient'?travelEvents.get(g.stop.ancient).name:roadNames[path]
  const summary=[title]
  if(path==='ancient')t.blessed=g.stop.act
  if(path==='fire'&&t.items.includes('FAKE_VENERABLE_TEA_SET')){p.next++;summary.push('古茶具套装？？？ · 下轮能量 +1')}
  if(path==='shop'||v.basket.some(i=>v.options[i].special==='fake')){
    if(path==='shop'&&v.treasure){
      roadSwap(p,travelActive(p).find(k=>withoutGem(k)==='SPOILS_MAP'));p.kit.gold+=v.treasure
      summary.push('交付藏宝图 +600 金币')
    }
    const total=journeyPrice(v)
    p.kit.gold-=total;summary.push('花费 '+total+' 金币')
  }
  if(path==='event'&&p.deck.includes('DOWSING')){
    const count=p.deck.filter(k=>k==='DOWSING').length
    // Older saves tracked just one copy in rooms.
    t.dowsing=Array.from({length:count},(_,i)=>(t.dowsing?.[i]??(!t.dowsing&&!i?t.rooms:0))+1)
    t.rooms=t.dowsing[0]
    while(t.dowsing[0]>=4){
      const card=travelActive(p).find(k=>withoutGem(k)==='DOWSING')
      if(card)roadSwap(p,card,'ABUNDANCE',true)
      else{
        // Exhausting a quest does not cancel permanent progress or return it
        // to the draw pile early.
        p.deck[p.deck.indexOf('DOWSING')]='ABUNDANCE'
        const spent=p.spent.findIndex(k=>withoutGem(k)==='DOWSING')
        if(spent>=0)p.spent[spent]='ABUNDANCE'
        t.dowsing=t.dowsing.slice(1)
      }
      summary.push('探寻完成，获得富足')
    }
    if(t.dowsing.length)t.rooms=t.dowsing[0]
  }
  for(const i of v.basket){
    const o=v.options[i]
    const granted=roadGrant(g,p,o,o.targets?v.targets:[],i)
    if(path!=='shop'||o.item)summary.push(o.label)
    summary.push(...granted)
  }
  if(v.tiles){
    for(const tile of v.tiles){
      if(tile.mate!=null&&(tile.index>tile.mate||!v.tiles.some(t=>t.index===tile.mate)))continue
      summary.push('揭开'+tile.kind,...roadGrant(g,p,tile.prize,[],tile.index+70))
    }
  }
  return summary.join(' · ')
}
function finishVisit(g,note){
  const summary=[],recoveries=[],bonusGold={}
  for(const p of g.players){
    if(!p.visit)continue
    const hp=p.hp,gold=p.kit.gold
    let line=p.name+' · '+roadFinish(g,p)
    const bonus=roadBonuses[g.stop.bonus]
    if(bonus&&(!bonus.path||p.visit.basket.length&&bonus.path===p.visit.path)){
      const gain=roadGrant(g,p,bonus)
      if(gain.length)line+=' · '+bonus.name+' '+gain.join(' · ')
    }
    // Automatic gifts land in the same transition as combat. Keep their
    // actual capped healing distinct from combat and next-turn actions.
    if(g.stop.auto&&p.hp>hp)recoveries.push({id:p.id,heal:p.hp-hp,hp:p.hp})
    if(g.stop.auto&&p.kit.gold>gold)bonusGold[p.id]=p.kit.gold-gold
    note(g,line,g.last.seq);summary.push(line)
    delete p.visit
  }
  const record={...g.stop,summary}
  if(recoveries.length)record.recoveries=recoveries
  if(Object.keys(bonusGold).length)record.bonusGold=bonusGold
  g.last.stop=record
  g.history.at(-1).stop=record
  delete g.stop
}
function settleJourney(g,frame,endRound,note){
  if(!g.rules.journey)return
  for(const p of g.players){
    if(!p.hp)continue
    const t=p.trip,event=frame.events.find(e=>e.id===p.id)
    if(event)t.swings+=event.plays.filter(a=>g.catalog.cards[a.key].base==='BYRD_SWOOP').length
    const task=t.challenge
    if(task){
      for(const e of frame.events)for(const h of e.hits){
        if(h.id===p.id&&g.players[e.id].team!==p.team)task.progress+=h.value
      }
      if(endRound&&(task.progress>=task.goal||g.round>=task.until)){
        const success=task.progress>=task.goal
        const reward=success?roadGrant(g,p,task.reward):[]
        const line=p.name+' · '+task.name+' '+task.progress+' / '+task.goal+' · '+(success?'挑战成功，'+reward.join(' · '):'挑战结束，未达目标')
        note(g,line,frame.seq);(frame.tasks??=[]).push(line)
        delete t.challenge
      }
    }
    if(endRound){
      const income=25
      p.kit.gold+=income
      ;(frame.roundGold??={})[p.id]=income
      if(t.items.includes('CHOSEN_CHEESE'))p.max++
    }
  }
}
// A selection is private until every living seat has confirmed. All actions
// refer to the server's menu by index, never to arbitrary client prices/IDs.
function journeyAction(g,p,a){
  const v=p.visit,idx=a.index
  const main=v.options[v.basket[0]]
  if(a.type==='drop-vial'){
    journeyCheck(!v.committed&&!p.lock,'请先完成本次事件')
    journeyCheck(Number.isInteger(idx)&&vialIds(p)[idx],'请选择已有药水')
    const trip=withoutVial(p,idx),left=bottlesForTrade({trip})
    // Keep the original stock, choices and random rewards. Only recheck bottle requirements.
    const options=v.options.map(o=>{
      if(o.payBottle&&!left.includes(o.payBottle)||o.special==='lift'&&!left.length)return {...o,disabled:'缺少所需药水'}
      if(o.disabled==='药水栏已满'&&trip.potions.length<2)return {...o,disabled:undefined}
      return o
    })
    journeyCheck(!v.basket.some(i=>options[i].disabled),'请先取消需要这瓶药水的选项')
    p.trip=trip
    v.options=options
    return
  }
  if(v.auto){
    journeyCheck(!p.lock,'本次旅途已确认')
    if(a.type==='reroll'){
      journeyCheck(main?.special==='draft','当前不是选牌站')
      journeyCheck(!v.rerolls,'本站只能刷新一次')
      journeyCheck(!v.targets.length,'已选牌，请先取消选择')
      journeyCheck(p.kit.gold>=draftRefreshPrice,'金币不足')
      const next=draftTargets(g,p,main.targets)
      journeyCheck(next.some(id=>!main.targets.includes(id)),'没有其他候选牌')
      p.kit.gold-=draftRefreshPrice
      main.targets=next
      v.rerolls=1
      return
    }
    journeyCheck(['target','end','skip'].includes(a.type)||v.path==='fire'&&a.type==='pick','本次旅途不能这样操作')
  }
  if(v.committed)journeyCheck(['target','end','reveal','reroll'].includes(a.type),'已揭晓随机结果，请完成本次事件')
  if(a.type==='path'){
    journeyCheck(typeof a.path==='string'&&Object.hasOwn(roadNames,a.path),'未知路线')
    if(v.path!==a.path){v.path=a.path;v.basket=[];v.targets=[];delete v.passed}
  }else if(a.type==='pick'){
    const o=v.options[idx]
    journeyCheck(Number.isInteger(idx)&&o&&o.path===v.path,'请选择当前地点的选项')
    journeyCheck(!o.disabled,o.disabled)
    const selected=v.basket.includes(idx)
    if(v.auto&&selected)return
    const multi=v.path==='shop'||o.special==='fake'&&main?.special==='fake'
    const basket=selected?v.basket.filter(i=>i!==idx):multi?[...v.basket,idx]:[idx]
    const next={...v,basket,targets:v.path!=='shop'||o.targets?[]:v.targets}
    const msg=validateBasket(p,next)
    journeyCheck(!msg,msg)
    Object.assign(v,next);delete v.passed
  }else if(a.type==='pass-tier'){
    journeyCheck(main?.grouped&&Number.isInteger(idx)&&idx>=0&&idx<3,'请选择奖励档位')
    v.targets=v.targets.filter(i=>Math.floor(i/3)!==idx)
    const passed=v.passed||[]
    v.passed=passed.includes(idx)?passed.filter(i=>i!==idx):[...passed,idx]
  }else if(a.type==='reveal'){
    if(main?.special==='doll'&&main.choices>1&&!main.targets){
      const pool=dollIds.filter(k=>!p.trip.items.includes(k))
      main.targets=roadSample(pool,main.choices,roadRoll(g,761,p.id+1))
      main.dolls=true;main.limit=1
    }else{
      journeyCheck(main?.flips&&Number.isInteger(idx)&&idx>=0&&idx<12,'请选择水晶球中的格子')
      const tiles=v.tiles||[]
      journeyCheck(tiles.length<main.flips&&!tiles.some(t=>t.index===idx),'该格不可翻开')
      const tile=crystalTile(g,p,idx,travelGoods,(owner,kind)=>journeyTier(g,owner,kind))
      v.tiles=[...tiles,tile]
    }
    v.committed=true
  }else if(a.type==='reroll'){
    journeyCheck(main?.special==='cross','当前不能重抽')
    const n=v.rerolls||0,price=3+n
    journeyCheck(p.hp+(main.hp||0)>price,'生命不足')
    const old=main.remove[0],key=bridgeCard(g,p,travelActive(p),n+1,old)
    journeyCheck(key&&key!==old,'没有其他可移除的牌')
    main.remove=[key];main.hp=(main.hp||0)-price
    main.text='失去 '+(-main.hp)+' 生命，移除「'+g.catalog.cards[key].name+'」。'
    v.rerolls=n+1;v.committed=true
  }else if(a.type==='target'){
    const o=journeyTarget(v)
    journeyCheck(Number.isInteger(idx)&&o?.targets[idx],'请选择当前选项中的牌')
    if(v.targets.includes(idx))v.targets=v.targets.filter(i=>i!==idx)
    else if(o.grouped){
      v.passed=v.passed?.filter(i=>i!==Math.floor(idx/3))
      v.targets=[...v.targets.filter(i=>Math.floor(i/3)!==Math.floor(idx/3)),idx]
    }
    else if(o.limit===1)v.targets=[idx]
    else{journeyCheck(v.targets.length<o.limit,'最多选择 '+o.limit+' 张牌');v.targets.push(idx)}
  }else if(a.type==='skip'){
    v.basket=[];v.targets=[];p.lock=true
  }else{
    journeyCheck(a.type==='end','未知据点操作')
    journeyCheck(!journeyReason(p),journeyReason(p))
    p.lock=true
  }
}



;
// core/series
// One score per opposing knockout. Simultaneous casualties are all counted
// before deciding the match, independently of iteration and network order.
function beginSeries(g){
  const n=new Set(g.players.map(p=>p.team)).size
  g.series={bout:1,scores:Array(n).fill(0),rounds:0}
  g.journeyCount=0
}
function scoringFrame(g,frame){
  if(g.series)frame.bout=g.series.bout
  const alive=g.players.filter(p=>p.hp>0)
  const melee=['trio','chaos'].includes(g.rules.format)
  const startHp=g.players.map(p=>p.hp)
  const previous=alive.map(p=>({id:p.id,owner:p.poisoner,stacks:p.venom}))
  const pressure=new Map()
  function credit(source,target,n,capped=false){
    if(!source||!target||source.team===target.team||!(n>0))return
    let ledger=pressure.get(target.id)
    if(!ledger)pressure.set(target.id,ledger=new Map())
    const amounts=ledger.get(source.id)||{regular:0,other:0}
    if(capped)amounts.regular+=n
    else amounts.other+=n
    ledger.set(source.id,amounts)
  }
  function record(target,e){
    for(const hit of e.hits){
      credit(g.players[hit.id],target,hit.value-hit.blocked-(hit.pet||0)-(hit.wuppy||0)-(hit.buffered||0),true)
    }
    const otherBuffer=(e.buffered||0)-(e.bufferedDirect||0)-e.hits.reduce((n,h)=>n+(h.buffered||0),0)
    if(e.poison){
      // Split a shared poison stack by its sources. A one-point application
      // cannot steal the entire knockout from an earlier poisoner.
      const old=previous.find(p=>p.id===target.id)
      const ledger=g.venomShares??={}
      const shares=ledger[target.id]||g.players.map(p=>Number(p.id===old?.owner))
      const weight=shares.reduce((a,b)=>a+b,0)
      const sources=shares.map(n=>weight?n*(old?.stacks||0)/weight:0)
      for(const m of target.incoming)if(m.poison)sources[m.from]+=m.poison
      // Coated attacks add poison only for hits that penetrated defenses.
      for(const h of e.hits)if(h.coated)sources[h.id]+=h.coated
      const total=sources.reduce((a,b)=>a+b,0)
      const damage=Math.max(0,e.poison-otherBuffer)
      if(total)for(const p of g.players)credit(p,target,damage*sources[p.id]/total,true)
      ledger[target.id]=sources
    }
    for(const m of target.incoming){
      if(m.direct&&!e.bufferedDirect)credit(g.players[m.from],target,target.kit?.intangible?1:m.direct)
      if(e.executed&&(m.doom||m.immediateDoom||m.execute&&target.hp<=m.execute)){
        credit(g.players[m.from],target,m.doom||target.hp)
      }
    }
  }
  function finish(){
    const scores=g.series?.scores
    const kos=[],rewards=[]
    for(const victim of alive){
      if(victim.hp>0)continue
      // Compare each source against the same pre-settlement HP budget.
      // Spending that budget in packet order would favor the first seat.
      const event=frame.events.find(e=>e.id===victim.id)
      const limit=melee&&event?.capLimit||Infinity
      const hp=melee?startHp[victim.id]:Infinity
      const best=[...(pressure.get(victim.id)||[])].map(([id,{regular,other}])=>
        [id,Math.min(hp,Math.min(limit,regular)+other)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0])
      const leaders=best.filter(([,n])=>best[0][1]-n<=1e-8)
      const standing=leaders.filter(([id])=>g.players[id].hp>0)
      const tieBreak=melee&&leaders.length>1&&standing.length===1
      const winner=tieBreak?standing[0]:leaders.length===1?leaders[0]:null
      const killer=winner&&!(melee&&event?.fatigue)?g.players[winner[0]]:null
      if(melee&&(scores||killer)){
        const details=frame.koDetails??={}
        details[victim.id]={best,reason:event?.fatigue?'fatigue':tieBreak?'standing':leaders.length>1?'tie':''}
      }
      if(scores){
        const team=scores.length===2?1-victim.team:killer?.team??null
        if(team!=null)scores[team]++
        kos.push({victim:victim.id,team})
      }
      // Fatigue resolves after attacks. It can score a point, but has no killer.
      if(!killer||event?.fatigue)continue
      const wallet=killer.kit||killer
      const gold=25
      wallet.gold=(wallet.gold||0)+gold
      // Resolve all deaths first. A mutual knockout must never revive a player.
      const heal=killer.hp>0?Math.min(Math.ceil(killer.max/10),Math.max(0,killer.max-killer.hp)):0
      killer.hp+=heal
      killer.stats.healed+=heal
      const rec=frame.events.find(e=>e.id===killer.id)
      if(rec){
        rec.hp=killer.hp
        rec.killHeal=(rec.killHeal||0)+heal
      }
      rewards.push({id:killer.id,victim:victim.id,gold,heal})
    }
    if(rewards.length)frame.killRewards=rewards
    if(kos.length){
      // This point is independent of the knockouts and grants no loot.
      const remaining=alive.filter(p=>p.hp>0)
      if(melee&&alive.length>1&&remaining.length===1){
        frame.survivor=remaining[0].id
        scores[remaining[0].team]++
      }
      frame.kos=kos
      frame.scores=scores.slice()
    }
    return !!scores&&Math.max(...scores)>=g.rules.scoreGoal
  }
  return {credit,record,finish}
}
// The persistent deck can contain several identical curses of different ages.
// Keep a compact list in deck order. A card acquired during this bout starts
// at zero, including copies obtained through events or deck duplication.
function ageGuilty(p){
  const count=p.deck.filter(key=>key==='GUILTY').length
  if(!count){delete p.guiltyAges;return}
  const ages=Array.from({length:count},(_,i)=>(p.guiltyAges?.[i]||0)+1)
  p.guiltyAges=ages.filter(n=>n<5)
  if(count===p.guiltyAges.length)return
  let i=0,left=count-p.guiltyAges.length
  p.deck=p.deck.filter(key=>key!=='GUILTY'||ages[i++]<5)
  // Clear any remaining physical copies too, including exhausted ones. A
  // curse removed from this combat already can still expire in the deck.
  for(const zone of ['hand','pile','bin','spent']){
    if(!left)break
    p[zone]=p[zone].filter(key=>{
      if(!left||!/^GUILTY(?:![23])?$/.test(key))return true
      left--;return false
    })
  }
}
function endBout(g){
  if(g.catalog?.handbook)for(const p of g.players)ageGuilty(p)
  const s=g.series,top=Math.max(...s.scores)
  // Repeated scoreless stalemates must also terminate in unattended play.
  const blank=!g.history.some(f=>f.bout===s.bout&&(f.survivor!=null||f.kos?.some(k=>k.team!=null)))
  g.scoreless=blank?(g.scoreless||0)+1:0
  g.active=null;g.epoch++
  if(top>=g.rules.scoreGoal||g.scoreless>=3){
    const team=s.scores.indexOf(top)===s.scores.lastIndexOf(top)?s.scores.indexOf(top):null
    g.phase='done'
    g.result={team,scores:s.scores.slice(),stalled:g.scoreless>=3}
  }else{
    g.phase='break'
    for(const p of g.players)p.lock=false
  }
}
function carryFighter(fresh,old,rounds){
  // The persistent deck is separate from hand, temporary cards and spent
  // powers. Redraw it in full, including any upgrades and enchantments.
  Object.assign(fresh,{max:old.max,hp:old.max,rev:old.rev,relics:old.relics,deck:old.deck,stats:old.stats,offers:[]})
  fresh.boutStartPlays=old.stats.played
  if(old.guiltyAges?.length)fresh.guiltyAges=old.guiltyAges.slice()
  if(old.kit){
    fresh.kit.gold=old.kit.gold
    fresh.kit.wuppy=old.kit.wuppy||0
  }else if(old.gold)fresh.gold=old.gold
  if(old.trip){
    const t=fresh.trip=old.trip
    fresh.power+=t.power||0
    fresh.dex+=t.dex||0
    for(const key of ['flower','imitationFlower','collar','vial'])if(t[key]!=null)t[key]-=rounds
    if(t.challenge)t.challenge.until-=rounds
  }
  return fresh
}

;
// core/combat






// Only the acting seat is mutable during a decision. All effects on other
// seats, including gifts, travel in packets. A single snapshot undoes a chain.
const sourceOf=g=>g.catalog||activePack
const enemyList=(g,p)=>g.players.filter(t=>t.hp>0&&t.team!==p.team).map(t=>revealedFoe(g,t))
const teamList=(g,p)=>g.players.filter(t=>t.hp>0&&t.team===p.team&&t.id!==p.id)
const living=(g,id)=>g.players[id]?.hp>0
const hasGear=(p,key)=>!!p.trip?.items?.includes(key)
const identity=(pack,id)=>pack.cards[id]?.code
const attack=c=>c?.type==='攻击'
const skill=c=>c?.type==='技能'
const songs=s=>[...'哇啾叽'].filter(x=>s.includes(x))
const orbKinds=k=>new Set(k.orbs.map(o=>o.type)).size
const stick=(k,id)=>k.stuck.some(a=>a.to===id)
const occurrences=(xs,match)=>xs.reduce((n,x)=>n+Number(!!match(x)),0)
const addNum=(obj,key,n=1)=>obj[key]=(obj[key]||0)+n
const capInt=(n,max=9999)=>Math.max(0,Math.min(max,Math.floor(n||0)))
const statLimit=value=>Math.max(-50,Math.min(value,99))
function limitStat(p,r,key,temp,overflow){
  if(!r[temp]&&!r[overflow]){p[key]=statLimit(p[key]);return}
  // Only subtract the effective bonus on cleanup. If a later card lowers
  // the base, previously clipped temporary points can still take effect.
  const base=statLimit(p[key]-(r[temp]||0))
  const bonus=(r[temp]||0)+(r[overflow]||0)
  p[key]=statLimit(base+bonus)
  r[temp]=p[key]-base
  if(bonus!==r[temp])r[overflow]=bonus-r[temp]
  else delete r[overflow]
}
const hasStatus=(t,key,p)=>t[key]||p.moves.some(m=>m.to===t.id&&m[key])
const sumKey=(list,key)=>list.reduce((n,x)=>n+(x[key]||0),0)
// Only the caster's earlier, committed-to-this-target applications are
// available to combo cards. Do not reveal another seat's simultaneous moves.
const pendingDoom=(p,t)=>(t.kit?.doom||0)+sumKey(p.moves.filter(m=>m.to===t.id),'doom')
const attackHits=(moves,to)=>moves.reduce((n,m)=>n+(m.to===to&&m.dmg&&!m.pure?(m.times||1):0),0)
function possessions(p){return [...p.pile,...p.bin,...p.hand,...p.spent]}
function markCount(k,c,key){return (k.round[key+c.id]||0)+(k.counters[key+c.id]||0)}
// A pending effect survives the end of a turn, but never a new bout. Keep
// round-only effects in the short-lived store, even when they share a trigger.
function triggerStore(s,c){return c.timing==='pending'?s.o:s.r}
function spendTrigger(k,key){
  const store=k.round[key]?k.round:k.counters
  if(!store[key])return false
  if(store[key]>1)store[key]--
  else delete store[key]
  return true
}
// Each matching card in hand gets one discount. Keep the pending values
// separate from permanent price changes, and immutable across undo snapshots.
function discountAttacks(p,cards){
  const o=p.kit.counters
  for(const id of new Set(p.hand)){
    if(!attack(cards[id]))continue
    const key='untilPlayed'+id,amount=occurrences(p.hand,x=>x===id)
    const pending=(o[key]||[]).slice()
    for(let i=0;i<amount;i++)pending[i]=(pending[i]||0)+1
    o[key]=pending
  }
}
function cardExpense(p,c){
  if(!p.kit)return c.cost
  const k=p.kit,r=k.round,w=k.powers,o=k.counters
  if(c.xCost)return p.energy
  if(c.freeForFight)return 0
  if(r['free'+c.id]||o['free'+c.id]||o['discount'+c.id]||r['free'+c.type]||o['free'+c.type]||o.choir||
    (r.firstFree||0)>p.played.length||(c.ethereal||markCount(k,c,'ghost'))&&(r.freeGhost||o.freeGhost))return 0
  let value=kitDiscount(p,c)+(r.tax||0)+markCount(k,c,'price')-(c.ability?o.curiosity||0:0)
  value-=o['untilPlayed'+c.id]?.[0]||0
  switch(c.code){
    case '踩踏':value-=r.attacks||0;break
    case '精密瞄准':value-=r.skills||0;break
    case '午夜':value-=o.teamExhaust||0;break
    case '王者之踢':value-=o.kicks||0;break
    case '重压':if(r.osty)value=0;break
    case '忧郁':value-=o.deaths||0;break
    case '女妖之嚎':value-=(o.ghosts||0)*2;break
    case '趁势打击':if(o.step)value=0;break
    case '火箭飞拳':value-=o.rockets||0;break
    case '啾 四肢':if(/[哇叽]/.test(k.melody))value-=2;break
  }
  if(markCount(k,c,'one')&&value>1)value=1
  return Math.max(0,value)
}
function combatReason(g,p,c){
  const k=p.kit,r=k.round,o=k.counters,pack=sourceOf(g)
  if(k.requests.length)return '请先完成选牌'
  if(c.code==='炼制药水'&&p.trip?.potions.length>=2)return '药水栏已满，请先使用一瓶或在行囊丢弃'
  const base=kitReason(p,c)
  if(base)return base
  if(r.stop||r.remaining===0)return '本轮不能再主动出牌'
  if(c.xCost&&!p.energy||c.xStars&&!k.stars)return '没有可用于 X 的资源'
  if(c.code==='华丽收场'&&p.pile.length)return '抽牌堆为空时才能打出'
  if(c.code==='交锋'&&p.hand.some(id=>!attack(pack.cards[id])))return '手中还有非攻击牌'
  if(c.code==='钉住'&&!k.stuck.length)return '先用箭矢扎穿目标'
  if(c.code==='契约终结'&&p.spent.length<c.needExhaust)return '消耗牌堆至少需要 3 张牌'
  if(c.code==='被遗忘的仪式'&&c.beta&&!r.exhausted)return '本轮还没有消耗过牌'
  if(c.code==='急躁'&&p.hand.some(id=>attack(pack.cards[id])))return '手中还有攻击牌'
  if(c.code==='心神不宁'&&p.hand.length>1)return '这需要是最后一张手牌'
  if(c.code!=='执迷'&&p.hand.some(k=>pack.cards[k].code==='执迷'))return '必须先打出执迷'
  if((o.sloth||p.hand.some(k=>pack.cards[k].code==='凡庸'))&&p.played.length>=3)return '当前最多能主动出 3 张牌'
  return ''
}
function actualTargets(g,p,c){
  if(!p.kit)return null
  if(c.retrieve||c.code==='钉住')return enemyList(g,p).filter(t=>stick(p.kit,t.id))
  if(c.shiv&&p.kit.powers.刀扇||c.sword&&p.kit.powers.追踪之刃)return [p]
  return null
}
function combatEffect(g,p,c,t=p){
  const result=singleEffect(g,p,c,t)
  const tagged=attack(c)&&p.kit.counters.tags?.some(tag=>tag.target===t.id||c.all)
  if(c.random&&!c.gemReplay&&!c.transReplay)return result
  const {round,powers,counters}=p.kit
  if(!tagged&&!c.gemReplay&&!c.transReplay&&c.enchant!=='涡旋'&&!counters['replay'+c.id]&&!(powers.回响形态&&!p.played.length)&&
    !((round.repeatSong||counters.repeatSong)&&/[哇啾]/.test(c.code))&&
    !(attack(c)&&(round.repeatAttack||counters.repeatAttack||c.sword&&powers.剑圣))&&
    !(skill(c)&&(round.repeatSkill||counters.repeatSkill)))return result
  // A replay gets a separate packet. Run the same deterministic casts as
  // the bot preview: first-attack buffs and the first block apply only once.
  const actor=actorCopy(p),index=p.hand.indexOf(c.id)
  const trial=scene(g,actor,true)
  cast(trial,c,t,index<0?{}:{index})
  const replayHits=actor.moves.slice(p.moves.length).filter(m=>(c.random||m.to===t.id)&&m.dmg&&!m.pure&&
    (m.card===c.id||c.afterCast&&m.card===c.afterCast||
      (c.code==='魔球'||c.code==='暴走'||c.code==='痛殴'||c.code==='巨镰')&&sourceOf(g).cards[m.card]?.code===c.code))
  // A forecast uses the first candidate without advancing the player's RNG.
  // Never display that arbitrary choice as a guaranteed replay total.
  if(trial.randomReplay)result.randomReplay=true
  return {...result,replayHits,hit:sumKey(replayHits,'dmg'),times:sumKey(replayHits,'times')||1,
    guard:actor.guard-p.guard,energy:actor.energy-p.energy+result.cost}
}
// Echo attacks arrive after the current defense. Count the same layers as
// the damage multiplier, including already public packets from last round.
function landingVulnerability(g,t){
  if(g.rules.mode!=='echo')return t.vulnerable||0
  return g.projection?.[t.id]?.nextStatus?.vulnerable??
    Math.min(24,Math.max(0,(t.vulnerable||0)-1)+sumKey(t.incoming||[],'vulnerable'))
}
// In Echo a stack covers the wave being defended NOW. Only a stack
// that survives to the next defense also affects a newly played attack.
function weakAtLaunch(g,p){
  return p.weak>Number(g.rules.mode==='echo'&&g.round>1)
}
function singleEffect(g,p,c,t,repeatX,auto=false,copy=false){
  const pack=sourceOf(g),cards=pack.cards
  const k=p.kit,w=k.powers,r=k.round,o=k.counters
  const cost=cardExpense(p,c),starCost=c.xStars?k.stars:c.starCost||0
  const exposed=orderBonus(p,t.id),pierced=stick(k,t.id)
  const weak=hasStatus(t,'weak',p),vul=Math.min(24,landingVulnerability(g,t)+sumKey(p.moves.filter(m=>m.to===t.id),'vulnerable'))
  const x=repeatX??(c.xStars?starCost:cost)
  const other=p.hand.length-(p.hand.includes(c.id)?1:0)
  let unit=(c.hit||0)+kitHit(p,c),times=c.times||1,guard=c.guard||0,blocks=c.blocks||1
  let count=c.draw||0,heal=c.heal||0,energy=c.energy||0,venom=c.venom||0,doom=c.doom||0
  const owned=()=>{
    const list=possessions(p).map(id=>cards[id])
    // A physical auto-play has already left its source pile. Manual plays
    // are still in hand here, and a replay's original has already returned.
    if(auto&&!copy)list.push(c)
    return list
  }
  if(c.strikeCount)unit+=c.strikeCount*occurrences(owned(),v=>v.code.includes('打击'))
  if(c.perSpent)unit+=c.perSpent*p.spent.length
  if(c.perVulnerable)unit+=c.perVulnerable*vul
  if(c.exposedTimes&&vul)times=c.exposedTimes
  if(c.hurtTimes&&r.hurt)times=c.hurtTimes
  if(c.perDiscard)unit+=c.perDiscard*(r.discarded||0)
  if(c.perOther)unit-=c.perOther*other
  if(c.perStarCard)unit+=c.perStarCard*occurrences(owned(),v=>v.starCost||v.xStars)
  if(c.perCreated)unit+=c.perCreated*(o.created||0)
  if(c.perDraw)unit+=c.perDraw*(r.drawn||0)
  if(c.perSoul)unit+=c.perSoul*occurrences(p.spent,id=>identity(pack,id)==='灵魂')
  if(c.perOsty)unit+=c.perOsty*Math.max(0,occurrences(owned(),v=>v.osty&&attack(v))-1)
  if(c.perSad)unit+=c.perSad*(o.sadness||0)
  if(c.perMelody)unit+=c.perMelody*occurrences(owned(),v=>/[啾叽]/.test(v.code))
  if(c.perTeamHit){
    const pending=teamList(g,p).reduce((n,q)=>n+attackHits(q.moves,t.id),0)
    unit+=c.perTeamHit*(pending+(r['allyHits'+t.id]||0))
  }
  if(c.perDebuff){
    const pending=p.moves.filter(m=>m.to===t.id)
    unit+=c.perDebuff*occurrences([vul,weak,t.frail||sumKey(pending,'frail'),
      t.venom||sumKey(pending,'poison'),t.kit?.doom||sumKey(pending,'doom'),
      t.power-sumKey(pending,'strDown')-sumKey(pending,'sap')<0,t.kit?.amplify||sumKey(pending,'amplify')],Boolean)
  }
  if(c.floorHit)unit=g.round*c.floorHit
  if(c.drawnPower)unit+=c.drawnPower*(o.kingFist||0)
  if(c.growBlock)guard+=o.genetic||0
  if(c.piercedEnergy&&pierced)energy+=c.piercedEnergy
  if(c.piercedDraw&&pierced)count+=c.piercedDraw
  if(c.firstDraw&&!r.fetched)count+=c.firstDraw
  if(c.earlyDraw&&p.played.length<c.threshold)count+=c.earlyDraw
  if(c.orbDraw)count+=orbKinds(k)*c.orbDraw
  if(c.ritual&&(!c.beta||r.exhausted))energy+=c.ritual
  if(c.extraPoison&&(t.venom||p.moves.some(m=>m.to===t.id&&m.poison)))venom+=c.extraPoison
  if(c.doomBonus)doom+=Math.floor(pendingDoom(p,t)/c.threshold)*c.doomBonus
  if(c.ifNoAttack&&!p.hand.some(id=>attack(cards[id])))count+=c.ifNoAttack
  if(c.emptyDraw&&!other){count+=c.emptyDraw;energy+=c.emptyEnergy}
  if(c.aid&&t.id===p.id)guard+=c.aid
  if((c.xCost||c.xStars)&&attack(c))times=x
  switch(c.code){
    case '全身撞击':unit=p.guard;break
    case '跃跃欲试':if(!c.beta)guard+=p.power*c.modifier;break
    case '邪眼':if(r.exhausted)blocks++;break
    case '恶魔之焰':times=other;break
    case '扯碎':times=1+(o.hurt||0);break
    case '终结技':times=r.attacks||0;break
    case '飞镖':times=occurrences(p.hand,id=>skill(cards[id]));break
    case '蜃景':guard=enemyList(g,p).reduce((n,t)=>n+t.venom+sumKey(p.moves.filter(m=>m.to===t.id),'poison'),0);break
    case '谋杀':unit+=o.drawn||0;break
    case '月面射击':times=r.skills||0;break
    case '辐射':times=r.stars||0;break
    case '天际钻头':if(x>=c.threshold)times*=2;break
    case '死亡之门':if(r.doom)blocks+=c.extraBlock;break
    case '亡魂牵引':times=o.ghosts||0;break
    case '猛晃':times=1+(r.osty||0);break
    case '吊杀':unit*=2**Math.min(10,o['hang'+t.id]||0);break
    case '大限已至':unit=pendingDoom(p,t);break
    case '牺牲':guard=k.ostyMax*c.sacrifice;break
    case '弹幕齐射':times=k.orbs.length;break
    case '双倍能量':energy=Math.max(0,p.energy-cost);break
    case '散射炮':times=occurrences([...p.hand,...p.bin,...p.pile],id=>cards[id].type==='状态');break
    case '螺旋钻击':times=r.spent||0;break
    case '啾 坚定':if(k.arrows)blocks++;break
    case '节奏打击':case '旋律射击':times+=k.melody.length;break
    case '哇 爆破':if(/[啾叽]/.test(k.melody))times=c.melodyTimes;break
    case '和声之盾':blocks+=k.melody.length;break
    case '平稳韵律':count=k.melody.length;break
    case '心灵震慑':unit=p.pile.length;break
    case '金斧':
      // During a replay p already includes the previous cast, g.players may not.
      unit=p.stats.played-(p.boutStartPlays||0)
      for(const q of g.players)if(q.team===p.team&&q.id!==p.id)unit+=q.stats.played-(q.boutStartPlays||0)
      break
    case '我的小钱钱':times+=Math.floor(k.gold/c.threshold);break
    case '拟态':guard=t.guard;break
    case '堆栈':guard=p.bin.length+(c.up?3:0);break
    case '巩固':guard=p.guard;break
  }
  if(attack(c)&&times>1&&hasGear(p,'THUMBSCREW'))times++
  if(c.enchant==='活力'&&c.afterCast)unit+=8
  const scaled=attack(c)&&!['狠揍','刀刃陷阱'].includes(c.code)
  let perPower=1,powerBase,guardScale
  if(scaled){
    if(c.code.includes('打击')&&hasGear(p,'FAKE_STRIKE_DUMMY'))unit++
    unit+=p.power+k.vigor
    if(c.osty)unit+=w.钙化||0
    if(c.shiv&&!r.shivs)unit+=w.幻影之刃||0
    if((!cost||auto)&&!c.xCost)unit+=w.一心化万||0
    if(!p.struck&&p.relics.includes('whet'))unit+=4
    powerBase=unit
    if(c.code==='哇 战锤'&&pierced)perPower*=2
    if(c.shoot){
      if(w.磨砺)perPower*=2
      perPower*=r.nextShot||1
      perPower*=1+(o['markShot'+t.id]||0)/100
    }
    if(c.sword&&r['sword'+t.id])perPower*=2
    if(pierced)perPower*=1+(w.锯齿箭矢||0)/100
    if(weak)perPower*=1+(w.跟踪||0)/100
    if(!p.struck)perPower*=1+(w.致死性||0)/100
    if(r.doubleAttack)perPower*=2
    if(weakAtLaunch(g,p))perPower*=k.amplify?.5:.75
    unit=capInt(unit*perPower)
  }
  if(guard>0){
    if(!['巩固','拟态'].includes(c.code)){
      guard+=p.dex+(c.code==='防御'?w.勒紧||0:0)
      if(!k.noBlock&&g.players.length>2)guardScale=[guard,(p.frail?.75:1)*(w.坚定不移&&!r.firstGuard?2:1),blocks*(r.doubleGuard?2:1)]
    }
    if(p.frail)guard*=.75
    if(w.坚定不移&&!r.firstGuard)guard*=2
    guard=capInt(guard)*blocks+(c.code==='巩固'?0:k.stretch)
    if(r.doubleGuard)guard*=2
    if(k.noBlock)guard=0
  }
  const wind=Number(attack(c)&&!k.noBlock&&hasGear(p,'DAUGHTER_OF_THE_WIND'))
  if(p.played.length===2&&p.relics.includes('wing'))energy++
  if(p.played.length===3&&p.relics.includes('lens'))heal+=3
  // Covering Fire triggers on the attempt, without granting this arrow's
  // damage, draw or on-hit effects when the quiver is empty.
  if(c.shoot&&!k.arrows){unit=0;count=0}
  if(r.noDraw)count=0
  times=capInt(times,64)
  return {unit,hit:unit*times,times,guard:guard+wind,wind,blocks,count,heal,energy,cost,starCost,exposed,vul,venom,doom,x,
    powerBase,perPower,guardScale,strength:scaled?p.power:0,vigor:scaled?k.vigor:0,weakened:scaled&&weakAtLaunch(g,p)}
}

function actorCopy(p){
  return {...p,kit:copyKit(p.kit),hand:p.hand.slice(),bin:p.bin.slice(),pile:p.pile.slice(),spent:p.spent.slice(),
    moves:p.moves.slice(),played:p.played.slice(),stats:{...p.stats}}
}
function scene(g,p,forecast=false){
  const pack=sourceOf(g)
  const s={g,p,pack,cards:pack.cards,k:p.kit,w:p.kit.powers,r:p.kit.round,o:p.kit.counters,n:p.kit.next,
    forecast,foes:enemyList(g,p),team:teamList(g,p),steps:0,draws:0,creates:0,depth:0}
  // Resolve each pulse separately, including a full row's automatic evoke.
  s.onFrost=amount=>{
    block(s,amount,true)
    if(s.r.shareFrost&&amount>0)for(const t of s.team)support(s,t,{},amount*(s.r.doubleGuard?2:1))
  }
  return s
}
function roll(s,n){
  if(n<=1||s.forecast)return 0
  const k=s.k
  k.rng=(Math.imul(k.rng,1664525)+1013904223)>>>0
  return Math.floor(k.rng/4294967296*n)
}
function takeSome(s,keys,n){
  const pool=keys.slice(),result=[]
  while(pool.length&&result.length<n)result.push(pool.splice(roll(s,pool.length),1)[0])
  return result
}
function cardNamed(s,name,up=false){
  const id=s.pack.byName[name]
  return up?s.cards[id]?.upgrade:id
}
function pickRandom(s,kind,up=false,n=1,exclude=[]){
  const pool=s.pack.schools[s.p.school].pool
  let list=kind==='无色'?s.pack.neutral:
    kind==='塔罗'?s.pack.tarot:kind==='外援'||kind==='外援攻击'?s.pack.schools.flatMap((h,i)=>i===s.p.school?[]:h.pool):pool
  list=list.filter(id=>{
    const c=s.cards[id]
    if(exclude.includes(id)||c.multi&&!s.team.length)return false
    if(kind==='免费')return !c.cost&&!c.starCost&&!c.xStars&&!c.xCost
    if(kind==='发射')return c.shoot
    if(kind==='外援攻击')return attack(c)
    if(['普通','稀有'].includes(kind))return c.rarity===kind
    if(['攻击','能力','技能'].includes(kind))return c.type===kind
    return true
  })
  return takeSome(s,list,n).map(id=>up?s.cards[id].upgrade:id)
}
function emit(s,t,obj){
  if(!t||s.p.moves.length>=192)return
  s.p.moves.push({from:s.p.id,to:t.id,...obj})
}
function gearHit(s,gear,t=s.foes[roll(s,s.foes.length)],dmg=1){
  emit(s,t,{gear,dmg,pure:true,times:1,round:s.g.round})
}
function aoe(s,amount,direct=false){
  if(!amount)return
  for(const foe of s.foes)emit(s,foe,direct?{direct:amount}:{dmg:amount,pure:true,times:1})
}
function support(s,t,gift,aid=0){
  if(t.id===s.p.id){
    if(aid)block(s,aid)
    receiveSupport(s,gift,true)
  }else emit(s,t,{gift,aid})
}
function block(s,amount,passive=false,preScaled=false){
  amount=capInt(amount)
  if(amount<=0||!passive&&s.k.noBlock)return
  // Card-face block already includes Shadowmeld in singleEffect(). Triggers,
  // potions and passive block must receive the same bonus exactly once.
  if(!preScaled&&s.r.doubleGuard)amount*=2
  s.p.guard+=amount
  if(s.w.势不可当)spell(s.g,s.p,s.w.势不可当,'power')
  if(s.w.希望灯塔&&amount>1&&!s.p.lock&&(s.g.active==null||s.g.active===s.p.id)){
    for(const friend of s.team)support(s,friend,{beacon:true},Math.floor(amount/2))
  }
}
function vital(s,n){
  const v=Math.max(0,Math.min(n,s.p.max-s.p.hp))
  s.p.hp+=v;s.p.stats.healed+=v
}
function recordLifeLoss(p,duringTurn){
  if(!p.kit)return
  if(duringTurn)addNum(p.kit.round,'hurt')
  addNum(p.kit.counters,'hurt')
}
function hurt(s,n,nonlethal=false){
  if(!n||s.p.hp<=0)return
  if(s.k.buffer>0){s.k.buffer--;return}
  const loss=Math.min(s.p.hp-Number(nonlethal),s.k.intangible?1:n)
  if(loss<=0)return
  s.p.hp-=loss
  recordLifeLoss(s.p,true)
  s.p.power+=s.w.撕裂||0
  if(s.w.狱火)aoe(s,s.w.狱火)
}
function changeStars(s,n){
  if(!n)return
  s.k.stars=capInt(s.k.stars+n,99)
  if(n>0)addNum(s.r,'stars',n)
  else if(s.w.群星之子)block(s,-n*s.w.群星之子)
  if(s.w.黑洞)aoe(s,s.w.黑洞)
}
function discountRockets(s){
  // Only the copies already in the fight receive this discount.
  for(const zone of ['hand','pile','bin','spent']){
    const ids=s.p[zone]
    for(let i=0;i<ids.length;i++){
      const id=ids[i]
      if(!id.startsWith('ROCKET_PUNCH')||!s.cards[id]?.cost)continue
      ids[i]=id.replace(/^ROCKET_PUNCH(?:@(\d+))?/,(_,n)=>'ROCKET_PUNCH@'+(Number(n||0)+1))
    }
  }
}
function make(s,key,n=1,to='hand',fromBond=false){
  if(!key||!s.cards[key]||n<=0)return
  const {p,r,k,w,o,g,cards}=s,c=cards[key]
  for(let j=0;j<n&&s.creates++<60;j++){
    const dest=to==='hand'&&p.hand.length>=10?'bin':to
    if(p[dest].length>=240)break
    if(dest==='pile')p.pile.splice(roll(s,p.pile.length+1),0,key)
    else p[dest].push(key)
    addNum(o,'created')
    if(w.创世之柱)block(s,w.创世之柱)
    if(w.武器库)p.power+=w.武器库
    if(c.type==='状态'){
      discountRockets(s)
      if(w.烟囱)aoe(s,w.烟囱)
      if(w.化废为宝)channel(g,p,Object.keys(orbNames)[roll(s,5)],w.化废为宝,s.onFrost)
    }
    if(c.code==='悲伤'){
      addNum(o,'sadness')
      if(w.万事无忧)block(s,w.万事无忧)
    }
    if(c.code==='灵魂'&&!fromBond){
      // Each bond remembers the chosen ally, including two different
      // allies in a 1v3. Copies granted by a bond cannot feed the bond back.
      for(const friend of s.team){
        const amount=(o.bindings?.[friend.id]||0)+Number(o.bound===friend.id)
        if(amount)support(s,friend,{souls:amount,fromBond:true})
      }
    }
  }
}
function forge(s,n,recall=false,local=false){
  if(!n)return
  const {p,k,w}=s
  const key=cardNamed(s,'君王之剑')
  const exists=possessions(p).some(id=>s.cards[id].sword)
  k.forge+=n
  if(!exists)make(s,key)
  else if(recall&&p.hand.length<10)for(const zone of ['pile','bin','spent']){
    const at=p[zone].findIndex(id=>s.cards[id].sword)
    if(at>=0){p.hand.push(p[zone].splice(at,1)[0]);break}
  }
  if(w.锤子时间&&!local)for(const t of s.team)support(s,t,{forge:n*w.锤子时间})
}
function exileCard(s,id){
  if(!id)return
  const {o,r,w,p,cards}=s
  if(p.spent.length<300)p.spent.push(id)
  addNum(r,'exhausted');addNum(o,'teamExhaust')
  if(!s.cycling&&hasGear(p,'FORGOTTEN_SOUL'))gearHit(s,'遗忘之魂')
  if(w.无惧疼痛)block(s,w.无惧疼痛)
  if(cards[id].onExileEnergy)p.energy+=cards[id].onExileEnergy
  if(w.黑暗之拥)deal(s,w.黑暗之拥)
}
function discardCard(s,id,manual=true){
  if(!id)return
  const {p,cards,o,r}=s,c=cards[id]
  if(manual)addNum(r,'discarded')
  if(manual&&(c.sly||markCount(s.k,c,'sly'))&&!c.unplayable&&s.depth<5&&s.steps<32){
    autoCard(s,id)
  }else p.bin.push(id)
}
function restock(s){
  const {p,w}=s
  if(p.pile.length||!p.bin.length)return
  p.pile=p.bin;p.bin=[]
  for(let j=p.pile.length-1;j>0;j--){
    p.seed=(p.seed+0x6D2B79F5)>>>0
    let a=Math.imul(p.seed^(p.seed>>>15),p.seed|1)
    a^=a+Math.imul(a^(a>>>7),a|61)
    const i=Math.floor(((a^(a>>>14))>>>0)/4294967296*(j+1))
    ;[p.pile[i],p.pile[j]]=[p.pile[j],p.pile[i]]
  }
  if(w.计策)request(s,'pile','take',w.计策)
}
function deal(s,n,opening=false,flags={}){
  const {p,k,r,o,w,cards}=s
  if(s.forecast||r.noDraw||!n)return []
  const drawn=[]
  for(let j=0;j<n&&p.hand.length<10&&s.draws<40;j++){
    restock(s)
    if(!p.pile.length)break
    let key=p.pile.pop(),c=cards[key]
    if(c.code==='王者之踢'||c.code==='王者之拳'){
      const next=key.replace(/^(KINGLY_KICK|KINGLY_PUNCH)(?:@(\d+))?/,(_,kind,n)=>
        kind+'@'+Math.min(c.drawnPower?9990:4,Number(n||0)+(c.drawnPower||1)))
      if(next!==key&&cards[next]){
        for(const prefix of ['price','replay','retain','ghost','free','untilPlayed']){
          if(o[prefix+key]!==undefined)o[prefix+next]=o[prefix+key]
        }
        key=next;c=cards[key]
      }
    }
    // Prices, like other temporary costs, are keyed by card ID on this seat.
    // A duplicate draw must not reprice the copy already visible in hand.
    if(hasGear(p,'FAKE_SNECKO_EYE')&&!c.xCost&&!c.unplayable&&!p.hand.includes(key))r['snecko'+key]=roll(s,4)
    drawn.push(key);s.draws++;p.hand.push(key)
    addNum(o,'drawn')
    if(!opening){
      addNum(r,'drawn')
      if(w.速行者)aoe(s,w.速行者)
      if(r.wave)for(const t of s.foes)emit(s,t,{poison:r.wave})
    }
    if(flags.keep)r['retain'+key]=1
    if(c.code==='虚空')p.energy=Math.max(0,p.energy-1)
    if(c.code==='失忆'){j+=2;p.energy=Math.max(0,p.energy-1)}
    if(c.code==='心灵腐化')o.rot=1
    if(c.code==='懒惰')o.sloth=1
    if(c.code==='衰朽')o.waste=1
    if(w.自动化&&addNum(o,'machine')%10===0)p.energy+=w.自动化
    if(w.地狱狂徒&&c.code.includes('打击')&&attack(c)&&s.depth<5)autoCard(s,p.hand.pop())
    else if(flags.scrape&&!isZeroCard(p,c))discardCard(s,p.hand.pop())
    if((c.ethereal||markCount(k,c,'ghost'))&&w.书页风暴)n+=w.书页风暴
    if(c.type==='状态'&&w.迭代&&!r.iterated){r.iterated=true;n+=w.迭代}
    if(flags.stopOnSkill&&!attack(c))break
  }
  return drawn
}

const chooseLabels={
  top:'放回抽牌堆顶',take:'加入手牌',copy:'复制到手中',upgrade:'升级手牌',exhaust:'消耗卡牌',discard:'弃置手牌',
  free:'选择本轮免费牌',create:'选择一张牌',next:'下轮获取复制品',keep:'赋予保留',sly:'赋予奇巧',ghost:'赋予虚无',
  replay:'赋予重放',play:'选择要打出的牌',change:'变化卡牌',transform:'转化卡牌',lab:'选择疯狂科学形态',
  peek:'选入手牌，其余弃置',purge:'从本场牌组移除'
}
function hasChoice(p){return !!p.kit?.requests.length}
function request(s,zone,op,count=1,x={}){
  const {p,k,cards}=s
  if(s.forecast||s.steps>=32||k.requests.length>=12)return false
  const raw=x.options||(zone?p[zone]:[])
  const options=raw.filter(key=>!x.match||x.match(cards[key]))
  if(!options.length||!count)return false
  if(zone==='pile'&&!x.ordered)options.sort()
  const {match,...extra}=x
  k.requests.push({...extra,zone,op,label:x.label||chooseLabels[op],options,count:Math.min(count,options.length),optional:!!x.optional})
  return true
}
function refine(s,id){
  const c=s.cards[id]
  return c.code==='凋萎'?id:c.upgrade
}
function transmute(s,zone,index,id){
  if(id&&s.p[zone][index]&&!s.cards[s.p[zone][index]].eternal)s.p[zone][index]=id
}
function lab(s,id,source=id){
  const {k,p,pack,o}=s
  const {labHit,labGuard}=s.cards[source]
  const i=pack.lab.indexOf(id)
  if(i<3){
    const t=chooseFoe(s.g,p),times=i===1?3:1
    if(!t)return
    const face={...s.cards[id],hit:labHit,times,weak:i===0?2:0,vulnerable:i===0?2:0}
    const value=singleEffect(s.g,p,face,t)
    const first=p.moves.length
    hitOne(s,face,t,value)
    for(const m of p.moves.slice(first)){m.card=id;m.round=s.g.round;m.step=p.played.length-1}
    p.struck=true;k.vigor=0
    addNum(s.r,'attacks')
    if(i===2)s.r.strangles={...s.r.strangles,[t.id]:(s.r.strangles?.[t.id]||0)+6}
  }else if(i<6){
    block(s,Math.floor((labGuard+p.dex)*(p.frail?.75:1)))
    if(i===3)p.energy+=2
    if(i===4)deal(s,3)
    if(i===5)randomFree(s,'任意')
  }else if(i===6){p.power+=2;p.dex+=2}
  else if(i===7)addNum(o,'curiosity')
  else addNum(o,'labUpgrades')
}
function applySelection(s,i){
  const {p,k,cards,r,o,n}=s
  const task=k.requests.shift()
  if(!task||!Number.isInteger(i)||(!task.options[i]&&!(task.optional&&i===-1)))throw Error('请选择有效卡牌')
  const id=task.options[i],zone=task.zone,arr=p[zone]
  const index=zone==='hand'&&arr[i]===id?i:arr?.indexOf(id)??-1
  if(i!==-1&&zone&&index<0)throw Error('所选牌已离开牌堆')
  if(i!==-1){
    const take=()=>arr.splice(index,1)[0]
    switch(task.op){
      case 'lab':lab(s,id,task.source);break
      case 'top':p.pile.push(take());break
      case 'take':if(p.hand.length<10)p.hand.push(take());break
      case 'peek':
        if(p.hand.length<10)p.hand.push(id)
        else p.bin.push(id)
        for(const other of task.options.filter((_,j)=>j!==i))discardCard(s,other)
        break
      case 'copy':make(s,id,task.copies||1);break
      case 'upgrade':arr[index]=refine(s,id);break
      case 'exhaust':exileCard(s,take());break
      case 'discard':
        if(task.curse&&cards[id].type==='诅咒')exileCard(s,take())
        else discardCard(s,take())
        break
      case 'purge':take();break
      case 'create':case 'free':
        make(s,id)
        if(task.op==='free')addNum(r,'free'+id)
        break
      case 'keep':case 'ghost':case 'replay':{
        const key=modifyCopy(id,task.op)
        if(key===id)break
        arr[index]=key
        // Preserve temporary reductions on the chosen copy. A second
        // identical card must keep its own unused free play or discount.
        for(const store of [r,o]){
          for(const prefix of ['free','discount']){
            if(store[prefix+id]){store[prefix+id]--;addNum(store,prefix+key)}
          }
          for(const prefix of ['snecko','price','one','retain','ghost','replay']){
            if(store[prefix+id]!=null)store[prefix+key]=store[prefix+id]
          }
        }
        const pending=o['untilPlayed'+id]
        if(pending?.length){
          o['untilPlayed'+key]=[...o['untilPlayed'+key]||[],pending[0]]
          o['untilPlayed'+id]=pending.slice(1)
        }
        break
      }
      case 'sly':{
        if(cards[id].sly)break
        const key=arr[index]=slyKey(id,true)
        r.turnSly=true
        // A hand made free by Bullet Time must remain free after selection.
        if(r['free'+id]){r['free'+id]--;addNum(r,'free'+key)}
        if(r['snecko'+id]!=null)r['snecko'+key]=r['snecko'+id]
        break
      }
      case 'next':n.nightmares=[...(n.nightmares||[]),{id:expireTurnSly(id),count:task.copies}];break
      case 'change':transmute(s,zone,index,pickRandom(s,'任意')[0]);break
      case 'transform':transmute(s,zone,index,task.to);break
      case 'play':
        take()
        for(let j=0;j<task.times;j++)autoCard(s,j&&cards[id].afterCast||id,{copy:j>0})
        break
    }
  }
  if(i!==-1&&task.count>1){
    const options=task.options.filter((id,j)=>j!==i&&(!arr||arr.includes(id)))
    if(options.length)k.requests.unshift({...task,count:Math.min(task.count-1,options.length),options})
  }else{
    if(task.afterDraw)deal(s,task.afterDraw)
    if(task.shivs)make(s,cardNamed(s,'小刀',task.plusShivs),task.shivs)
  }
  normalizeRequests(s)
}
function normalizeRequests(s){
  const {p,k}=s
  while(k.requests.length){
    const task=k.requests[0]
    const options=task.options.filter(id=>!task.zone||p[task.zone].includes(id))
    if(options.length){
      k.requests[0]={...task,options,count:Math.min(task.count,options.length)}
      return
    }
    k.requests.shift()
    if(task.afterDraw)deal(s,task.afterDraw)
    if(task.shivs)make(s,cardNamed(s,'小刀',task.plusShivs),task.shivs)
  }
}
function chooseCombat(g,actor,i){
  const p=actorCopy(actor)
  applySelection(scene(g,p),i)
  return p
}
function autoChoice(g,p,preference){
  const q=p.kit.requests[0],pack=sourceOf(g)
  const remove=['exhaust','discard','purge','change','transform','top'].includes(q.op)
  if(q.op==='lab')return 1
  const scores=q.options.map(id=>{
    const c=pack.cards[id],cost=cardExpense(p,c)
    if(c.sly&&q.op==='discard')return 60
    const direct=((c.hit||0)+(c.afterCast?8:0))*(c.times||1)+(c.guard||0)
    const amount=direct*(c.enchant==='涡旋'?2:1)+(c.draw||0)*3+(c.energy||0)*4+
      (c.ability?8:0)+(c.venom||0)*2+(c.summon||0)+(c.shivs||0)*4+(c.stars||0)*2
    const value=c.unplayable?-30-c.burden||-30:(cost>p.energy?-3:0)+amount/(cost+.7)+(preference?.(c)||0)
    return (remove?-1:1)*value
  })
  if(remove&&q.optional&&Math.max(...scores)<0)return -1
  return scores.indexOf(Math.max(...scores))
}
function randomFree(s,kind){
  const id=pickRandom(s,kind)[0]
  if(id){make(s,id);addNum(s.r,'free'+id)}
}
function usePile(s,zone,amount,filter,opts={}){
  if(s.forecast)return
  // Draw-from-top effects operate in sequence. Use the current array after
  // every shuffle or cast, as both can replace the pile.
  if(opts.top){
    for(let j=0;j<amount&&s.steps<32;j++){
      if(zone==='pile')restock(s)
      const id=s.p[zone].pop()
      if(!id)break
      autoCard(s,opts.up?refine(s,id):id,opts)
    }
    return
  }
  // Reserve the physical cards before any of them can return to this pile.
  // Duplicate IDs still represent separate cards. A cast may itself cast more.
  const pile=s.p[zone]
  const indices=pile.flatMap((id,i)=>filter(s.cards[id])?[i]:[])
  const selected=takeSome(s,indices,Math.min(amount,32-s.steps))
  const ids=selected.map(i=>pile[i])
  for(const i of selected.sort((a,b)=>b-a))pile.splice(i,1)
  for(const id of ids){
    if(s.steps>=32)s.p[zone].push(id)
    else autoCard(s,opts.up?refine(s,id):id,opts)
  }
}
function isZeroCard(p,c){
  return !c.xCost&&!c.unplayable&&cardExpense(p,c)===0
}
function autoCard(s,id,opts={}){
  const {g,p,cards,k}=s,c=cards[id]
  if(!c||s.forecast&&!(opts.copy&&opts.to!=null))return
  const pinned=c.retrieve||c.code==='钉住'?s.foes.filter(t=>stick(k,t.id)):null
  if(s.depth>=6||s.steps>=32||c.unplayable||c.osty&&!k.osty||c.shoot&&!k.arrows&&!k.powers.火力掩护||p.hp<=(c.pay||0)||pinned&&!pinned.length){
    if(!opts.copy)(opts.exile?exileCard(s,id):p.bin.push(id))
    return
  }
  const t=pinned?pinned.find(x=>x.id===opts.to)||pinned[roll(s,pinned.length)]:
    opts.to!=null?opts.to===p.id?p:s.foes.find(x=>x.id===opts.to)||g.players[opts.to]:c.target==='enemy'?chooseFoe(g,p):c.target==='ally'?s.team[0]||p:p
  if(!t)return
  cast(s,c,t,{...opts,auto:true})
}

function aimPackets(s,c,t,v,effects){
  if(c.shoot){
    if(s.w.火力掩护)for(const friend of s.team)support(s,friend,{},s.w.火力掩护*c.shoot)
    if(!s.k.arrows)return
  }
  if(c.random){
    const min=c.weakest&&effects.length?effects.reduce((a,b)=>a[0].hp<=b[0].hp?a:b):null
    const n=c.weakest?1:c.bounces||v.times
    for(let j=0;j<n&&effects.length;j++){
      const [foe,val]=min||effects[roll(s,effects.length)]
      hitOne(s,c,foe,{...val,hit:val.unit,times:1})
    }
  }else if(effects){
    for(const [foe,val] of effects)hitOne(s,c,foe,val)
  }else if(c.target==='enemy')hitOne(s,c,t,v)
}
// An application can also come from a turn-start power or an on-play
// trigger. Such applications must grant Shroud and trigger Flesh Play.
function necroDebuff(s,t,m){
  if(m.doom){
    s.r.doom=true
    if(s.w.厄运之衣)block(s,s.w.厄运之衣)
  }
  if(s.w.血肉戏法){
    const debuffs=occurrences([m.vulnerable,m.weak,m.frail,m.poison,m.doom,m.strDown,m.sap,m.amplify,m.stun],Boolean)
    if(debuffs)emit(s,t,{pure:true,dmg:s.w.血肉戏法*debuffs,times:debuffs})
  }
}
function applyExtraDebuff(s,t,m){
  if(!t||t.hp<=0)return
  emit(s,t,m)
  necroDebuff(s,t,m)
}
function hitOne(s,c,t,v){
  const {p,k,w,o,r,g}=s
  const name=c.code
  let weak=c.weak||0,strDown=c.strDown||0
  if(c.intentWeak){
    const intended=g.players.some(q=>q.incoming.some(m=>m.from===t.id&&isAttackPacket(g,m)))||
      g.rules.mode==='clash'&&t.moves.some(m=>isAttackPacket(g,m))
    if(intended)weak+=c.intentWeak
  }
  if(name==='萎靡')weak=strDown=v.x+Number(c.up)
  if(c.shoot&&w.爆炸箭矢)aoe(s,w.爆炸箭矢)
  const exposed=v.exposed
  const m={dmg:v.hit,times:v.times||1,poison:v.venom,weak,vulnerable:c.vulnerable||0,
    doom:v.doom,direct:c.direct||0,strDown,sap:c.sap||0}
  // Effects triggered by the same play (orbs, gear, powers) are separate hits.
  if(attack(c))m.attack=true
  // A strength gain on this card only changes subsequent attacks. Keep the
  // modifiers from targeting, even when an echo lands several actions later.
  if(v.hit&&v.strength)m.strength=v.strength
  if(v.powerBase!=null&&v.hit){
    m.powerBase=v.powerBase
    if(v.perPower!==1)m.perPower=v.perPower
  }
  if(v.hit&&v.vigor)m.vigor=v.vigor
  if(v.hit&&v.weakened){m.weakened=true;if(k.amplify)m.weakFactor=.5}
  if(w.王之凝视&&attack(c))m.sap+=w.王之凝视
  if(exposed)m.exposed=true
  if(w.残酷)m.severity=w.残酷
  if(c.giftStrength)m.giftStrength=c.giftStrength
  if(c.amplify)m.amplify=c.amplify
  if(c.execute)m.execute=c.execute
  if(c.perVulnerable)m.vulStacks=v.vul
  if(name==='熔融之拳')m.vulnerable+=v.vul
  if(name==='暴露')m.strip=true
  if(name==='吹哨')m.stun=2
  if(name==='毒性爆发')m.burst=true
  if(name==='末日降临')m.immediateDoom=true
  if(attack(c)&&(name==='荒疫打击'||w.死神形态))m.doomOnHit=Number(name==='荒疫打击')+(w.死神形态||0)
  if(w.涂毒||r.coat)m.coat=(w.涂毒||0)+(r.coat||0)
  if(w.触媒)m.catalyst=w.触媒
  if(c.feast||c.killStar||c.killEnergy||c.killGold||c.killBlast||['狩猎','回响斩击'].includes(name)){
    m.kill={heal:c.feast,star:c.killStar,energy:c.killEnergy,coins:c.killGold,blast:c.killBlast||(name==='回响斩击'?v.hit:0),reward:name==='狩猎'}
  }
  if(c.shoot&&o.trickAim){
    // The next shot owns the pending bonuses, even if its damage will
    // arrive next round. Only saves made before per-copy growth lack IDs.
    const tricks=o.trickCards||[]
    m.kill={...m.kill,tricks,trick:o.trickAim-sumKey(tricks,'gain')}
    o.trickAim=0
    delete o.trickCards
  }
  if(name==='散雨射击'||name==='万向斩')m.splash=true
  if(name==='绽放射击')m.stretch=true
  if(name==='拳斗')m.lifeBlock=true
  if(name==='击倒'||name==='夹击')m.teamMult=c.teamMult||2
  if(name==='苦难'){
    const prior=p.moves.filter(move=>move.to===t.id)
    const temporary=sumKey(prior,'sap')
    const lost=Math.max(0,sumKey(prior,'strDown')+temporary-t.power)
    const sap=Math.min(lost,Math.max(0,temporary-(t.kit?.round?.tempPower||0)))
    const effects={weak:t.weak+sumKey(prior,'weak'),vulnerable:t.vulnerable+sumKey(prior,'vulnerable'),
      frail:t.frail+sumKey(prior,'frail'),poison:t.venom+sumKey(prior,'poison'),doom:pendingDoom(p,t),
      amplify:Math.max(t.kit?.amplify||0,...prior.map(m=>m.amplify||0)),
      stun:sumKey(prior,'stun'),strDown:lost-sap,sap}
    for(const other of s.foes)if(t.id!==other.id)applyExtraDebuff(s,other,{...effects})
  }
  const shotIndex=p.moves.length
  if(v.hit||m.weak||m.vulnerable||m.poison||m.doom||m.direct||m.strDown||m.sap||m.execute||m.strip||m.teamMult)emit(s,t,m)
  if(m.vulnerable&&w.凶恶)deal(s,w.凶恶)
  necroDebuff(s,t,m)
  const prior=k.arrows
  // The shooter's combo is a resource gained on play, even when damage
  // waits. Credit older arrows first so a shot never frees its own arrow.
  if(v.hit&&m.attack&&stick(k,t.id)&&p.moves[shotIndex]){
    dislodge(k,t.id,m.times)
    if(g.rules.mode!=='clash')p.moves[shotIndex].arrowCredited=true
  }
  if(c.retrieve)dislodge(k,t.id,Infinity)
  if(prior<k.arrows)p.energy+=(c.releaseEnergy||0)+(w['呀！']||0)*(k.arrows-prior)
  if(c.shoot){
    k.arrows=Math.max(0,k.arrows-1);k.aim=0;r.nextShot=0
    k.stuck.push({to:t.id,left:3,shotIndex})
    o['markShot'+t.id]=0
  }
  if(c.markShot)o['markShot'+t.id]=c.markShot
  if(c.osty&&r['hunt'+t.id])summon(k,r['hunt'+t.id]*v.times)
  if(c.hunt)addNum(r,'hunt'+t.id,c.hunt)
  if(name==='吊杀')addNum(o,'hang'+t.id)
  if(name==='征服者')r['sword'+t.id]=true
  if(name==='主宰')p.power+=Math.min(24,v.vul+m.vulnerable)
  if(c.tesla){
    for(const orb of k.orbs)if(orb.type==='lightning')
      emit(s,t,{dmg:orbValue(k,orb)*c.tesla,times:c.tesla,pure:true})
  }
}
function receiveSupport(s,gift,now=false){
  if(!gift)return
  const {p,k,r,n,o}=s
  const extra=now?r:n
  if(gift.power)p.power+=gift.power
  if(gift.tempPower){addNum(extra,'tempPower',gift.tempPower);if(now)p.power+=gift.tempPower}
  if(gift.dex){addNum(extra,'tempDex',gift.dex);if(now)p.dex+=gift.dex}
  if(gift.energy){if(now)p.energy+=gift.energy;else p.next+=gift.energy}
  if(gift.draw){if(now)deal(s,gift.draw);else addNum(n,'draw',gift.draw)}
  if(gift.shivs){
    if(now)make(s,cardNamed(s,'小刀'),gift.shivs)
    else addNum(n,'shivs',gift.shivs)
  }
  if(gift.souls)make(s,cardNamed(s,'灵魂'),gift.souls,'pile',gift.fromBond)
  if(gift.summon)summon(k,gift.summon)
  if(gift.vigor)k.vigor+=gift.vigor
  if(gift.stretch)k.stretch+=gift.stretch
  if(gift.plasma){k.slots=Math.max(1,k.slots);channel(s.g,p,'plasma',1,s.onFrost)}
  if(gift.forge)forge(s,gift.forge,false,true)
  if(now&&gift.poison)addNum(r,'coat',gift.poison)
  if(gift.joys){
    if(now)make(s,cardNamed(s,'喜悦'),gift.joys)
    else addNum(n,'joys',gift.joys)
  }
  if(gift.choir)addNum(o,'choir',gift.choir)
  if(gift.search){
    if(now)request(s,'pile','take',gift.search)
    else addNum(n,'search',gift.search)
  }
  if(gift.card){if(now)make(s,gift.card);else n.gifts=[...(n.gifts||[]),gift.card]}
  if(gift.ball)p.pile.splice(roll(s,p.pile.length+1),0,gift.ball)
  if(gift.tag)o.tags=[...(o.tags||[]),gift.tag]
  if(gift.spentTags&&o.tags)o.tags=o.tags.filter(tag=>!gift.spentTags.includes(tag.id))
  if(gift.zero)addNum(k.powers,'一心化万',gift.zero)
  if(gift.bin)make(s,gift.bin,1,'bin')
}
function deliverGift(g,p,gift,now=false){
  // These three modifiers are already accounted for by turnStats on packets.
  const {tempPower,dex,poison,...lasting}=gift
  const s=scene(g,p)
  receiveSupport(s,lasting,now)
  if(now)normalizeRequests(s)
}
function helpTeam(s,c,t,v){
  const {k,p,r,o}=s
  if(c.target==='ally'){
    const gift={power:c.friendPower,energy:c.friendEnergy,draw:c.friendDraw,dex:c.friendDex,
      tempPower:c.friendTempPower,plasma:c.friendPlasma,poison:c.friendPoison,search:c.friendSearch,
      vigor:c.friendVigor,stretch:c.friendStretch}
    if(c.friendCard)gift.card=pickRandom(s,'无色',c.up)[0]
    if(c.code==='拦截'&&t.id!==p.id)gift.intercept=true
    if(c.code==='灵魂绑定')o.bindings={...o.bindings,[t.id]:(o.bindings?.[t.id]||0)+1}
    if(c.mimic&&p.id!==t.id){
      o.mimic=(o.partner===t.id?o.mimic||0:0)+c.mimic
      o.partner=t.id
      o.mimicAfter=t.stats.played
    }
    const aid=c.code==='恶魔护盾'?p.guard:(c.aid||0)
    support(s,t,gift,t.id===p.id?0:aid)
  }
  if(c.team||c.choir){
    const data={shivs:c.teamShivs,energy:c.teamEnergy,draw:c.teamDraw,deferred:c.code==='筹划',souls:c.teamSouls,stretch:c.teamStretch,
      summon:c.teamSummon,joys:c.friendJoys,zero:c.code==='一心化万'?c.aura:0}
    // Simultaneous players must be able to plan and undo independently.
    // Distribute the shared budget once, irrespective of submission order.
    for(const [index,friend] of s.team.entries()){
      const choir=c.choir&&Math.floor((c.choir+s.team.length-1-index)/s.team.length)
      support(s,friend,choir?{...data,choir}:data,c.teamGuard)
    }
    if(c.code==='筹划')addNum(k.next,'draw',c.teamDraw)
    else if(!c.choir&&c.code!=='自贬'&&c.code!=='一心化万')support(s,p,data,c.teamGuard)
  }
}

function recoverNamed(s,code,one=false){
  const {p,cards}=s
  for(let j=p.bin.length-1;j>=0&&p.hand.length<10;j--){
    if(cards[p.bin[j]].code!==code)continue
    p.hand.push(p.bin.splice(j,1)[0])
    if(one)break
  }
}
function handTo(s,zone,match=()=>true){
  const {p,cards}=s
  const keys=p.hand.filter(id=>match(cards[id]))
  p.hand=p.hand.filter(id=>!match(cards[id]))
  for(const id of keys)zone==='spent'?exileCard(s,id):discardCard(s,id)
  return keys.length
}
function transformSad(s,n,into){
  const {p}=s
  for(let j=0;j<n;j++){
    const choices=p.hand.flatMap((id,index)=>identity(s.pack,id)==='悲伤'?[index]:[])
    if(!choices.length)break
    const at=choices[roll(s,choices.length)]
    p.hand[at]=into||cardNamed(s,'喜悦')
  }
}
function melody(s,c){
  const {g,p,k,o,r,w}=s
  for(const tone of songs(c.code)){
    if(k.melody.includes(tone))continue
    k.melody+=tone
    if(tone==='哇'&&w.暴力和弦)spell(g,p,w.暴力和弦,'song')
    if(tone==='啾'&&w.歌之道)block(s,w.歌之道)
    if(tone==='叽'&&w.调音)k.aim+=w.调音
    if(k.melody.length===3&&w.摇篮曲)block(s,w.摇篮曲)
    if(w.曲中意)deal(s,w.曲中意)
    if(w.失落鲁特琴)usePile(s,'pile',w.失落鲁特琴,()=>true,{top:true})
  }
}
function cardTools(s,c,t,v){
  const {g,p,k,w,r,o,n,cards,pack}=s
  const name=c.code
  if(c.discard){
    const opts={afterDraw:c.afterDiscardDraw,shivs:c.shivsAfter,plusShivs:c.up,curse:name==='隐者'}
    if(!request(s,'hand','discard',c.discard,opts)&&!s.forecast){
      if(c.afterDiscardDraw)deal(s,c.afterDiscardDraw)
      if(c.shivsAfter)make(s,cardNamed(s,'小刀',c.up),c.shivsAfter)
    }
  }
  if(c.exhaustOne&&!request(s,'hand','exhaust',1,{afterDraw:c.drawAfter})&&c.drawAfter)deal(s,c.drawAfter)
  if(c.exhaustAny)request(s,'hand','exhaust',c.exhaustAny,{optional:true})
  if(c.exhaustPile)request(s,'pile','exhaust',c.exhaustPile)
  if(c.randomExhaust&&p.hand.length&&!s.forecast)exileCard(s,p.hand.splice(roll(s,p.hand.length),1)[0])
  if(c.topBin)request(s,'bin','top',c.topBin)
  if(c.topHand)request(s,'hand','top',c.topHand)
  if(c.recover)request(s,'bin','take',c.recover,{optional:name==='涅奥之怒'})
  if(c.peekPile)request(s,'pile','take',1,{options:takeSome(s,p.pile,c.peekPile)})
  if(c.peek&&!s.forecast){
    const choices=[]
    for(let j=0;j<c.peek;j++){
      restock(s)
      if(!p.pile.length)break
      choices.push(p.pile.pop())
    }
    request(s,'','peek',1,{options:choices})
  }
  if(c.findShot)request(s,'pile','take',1,{match:x=>x.shoot})
  if(c.findType)request(s,'pile','take',1,{match:x=>c.findType==='全部'||x.type===c.findType})
  if(c.keepOne)request(s,'hand','keep',c.keepOne)
  if(c.turnEthereal)request(s,'hand','ghost',c.turnEthereal)
  if(c.duplicate)request(s,'hand','copy',1,{match:x=>x.ability||attack(x),copies:c.duplicate})
  if(c.copiesNext)request(s,'hand','next',1,{copies:c.copiesNext})
  if(c.randomFree)randomFree(s,c.randomFree)
  if(c.colorless)for(let j=0;j<c.colorless;j++)make(s,pickRandom(s,'无色',name==='君权自授'&&c.up)[0])
  if(c.zeroCards)for(const id of pickRandom(s,'免费',c.up,c.zeroCards))make(s,id)
  if(c.discover){
    const kind=name==='飞溅'?'外援攻击':name==='类星体'?'无色':name==='富足'?'能力':'任意'
    const plus=name==='富足'||c.up&&name!=='发现'
    request(s,'',name==='类星体'?'create':'free',1,{options:pickRandom(s,kind,plus,3)})
  }
  if(c.upgradeBin){
    const choices=p.bin.flatMap((id,i)=>id!==refine(s,id)?[i]:[])
    for(const i of takeSome(s,choices,c.upgradeBin))p.bin[i]=refine(s,p.bin[i])
  }
  if(c.minionDive)request(s,'pile','transform',c.minionDive,{to:cardNamed(s,'仆从俯冲',c.up),match:x=>!x.eternal})
  if(c.minionStrike)request(s,'hand','transform',1,{to:cardNamed(s,'仆从打击',c.up),match:x=>!x.eternal})
  if(c.playSkill)request(s,'hand','play',1,{match:skill,times:c.playSkill})
  if(c.topPlay||c.playX)usePile(s,'pile',c.topPlay||(v.x+Number(c.up)),()=>true,{top:true,exile:c.topExile})
  if(c.pileAttack)usePile(s,'pile',c.pileAttack,attack)
  if(c.handPlay)usePile(s,'hand',c.handPlay,()=>true)
  if(c.randomPile)usePile(s,'pile',c.randomPile,()=>true)
  if(c.binAttack)usePile(s,'bin',c.binAttack,attack)
  if(c.replayPile){
    const options=[]
    for(const [i,id] of p.pile.entries()){
      const target=cards[id]
      if(!target.gemReplay&&!target.transReplay&&target.enchant!=='涡旋'&&!o['replay'+id]&&!(target.sword&&w.剑圣))options.push(i)
    }
    if(options.length){
      const index=options[roll(s,options.length)]
      p.pile[index]=gemKey(p.pile[index],c.replayPile)
    }
  }
  if(c.freePile){
    const choices=pack.schools[p.school].pool.filter(id=>attack(cards[id])&&!cards[id].xCost&&!cards[id].unplayable&&(!cards[id].multi||s.team.length))
    for(const id of takeSome(s,choices,c.freePile))make(s,freeStrikeId(id),1,'pile')
  }
  if(c.randomRecover){
    for(const id of takeSome(s,p.bin,Math.min(c.randomRecover,10-p.hand.length))){
      p.bin.splice(p.bin.indexOf(id),1);p.hand.push(id)
    }
  }
  if(c.redraw){
    p.bin.push(...p.pile,...p.hand);p.pile=[];p.hand=[]
    deal(s,c.redraw)
  }
  if(c.wheel){handTo(s,'bin');deal(s,c.wheel)}
  if(c.exhaustBlock){
    const total=handTo(s,'spent',x=>!attack(x))
    for(let i=0;i<total;i++)block(s,c.exhaustBlock)
  }
  if(c.joyDraw)deal(s,handTo(s,'spent',x=>x.code==='悲伤')*c.joyDraw)
  if(c.joy)transformSad(s,c.joy)
  if(c.sadness)make(s,cardNamed(s,'悲伤'),c.sadness)
  if(c.joys)make(s,cardNamed(s,'喜悦'),c.joys)
  if(c.debris)make(s,cardNamed(s,'碎屑'),c.debris)
  if(c.shivs)make(s,cardNamed(s,'小刀')+(name==='墨之刃'?'~墨影':''),c.shivs)
  if(c.souls||c.summonX){
    const soul=cardNamed(s,'灵魂',c.up&&['剥夺','挽歌'].includes(name))
    make(s,soul,c.souls||v.x,'pile')
    if(c.soulSplit){make(s,soul);make(s,soul,1,'bin')}
  }
  if(c.slime||c.daze||c.void||c.burn||c.wound||c.dazePile||c.ash){
    for(const [id,n] of [['黏液',c.slime],['晕眩',c.daze],['虚空',c.void],['灼伤',c.burn],['伤口',c.wound],['晕眩',c.dazePile],['煤灰',c.ash]])
      if(n)make(s,cardNamed(s,id),n,c.dazePile||c.ash?'pile':'bin')
  }
}
function orbWork(s,c,v){
  const {p,g,k,r,w,o}=s
  if(c.slots)k.slots=Math.min(12,k.slots+c.slots)
  if(c.loseSlots){
    k.slots=Math.max(0,k.slots-c.loseSlots)
    while(k.orbs.length>k.slots)k.orbs.shift()
  }
  if(c.focus)k.focus+=c.focus
  const inc=(c.tempFocus||0)+(c.focusEach||0)*orbKinds(k)-(c.focusDrop||0)
  if(inc){k.focus+=inc;addNum(r,'tempFocus',inc)}
  if(c.code==='休眠')r.shareFrost=true
  if(c.evoke||c.evokeX)evoke(g,p,c.evoke||v.x+Number(c.up),s.onFrost)
  if(c.evokeAll)while(k.orbs.length)evoke(g,p,c.evokeAll,s.onFrost)
  for(const type of Object.keys(orbNames))if(c[type])channel(g,p,type,c[type],s.onFrost)
  if(c.randomOrb)for(let j=0;j<c.randomOrb;j++)channel(g,p,Object.keys(orbNames)[roll(s,5)],1,s.onFrost)
  if(c.lightningX)channel(g,p,'lightning',Math.min(40,v.x+Number(c.up)),s.onFrost)
  if(c.rod)o.rods=[...(o.rods||[]),c.rod]
  if(c.code==='冰寒')channel(g,p,'frost',s.foes.length,s.onFrost)
  if(c.code==='电流相生')channel(g,p,'lightning',Math.min(40,o.lightning||0),s.onFrost)
  if(c.triggerDark)for(const orb of k.orbs)if(orb.type==='dark')
    for(let i=0;i<c.triggerDark;i++)pulse(g,p,orb)
}

function special(s,c,t,v){
  const {p,k,r,o,n,w,g,pack,cards}=s
  switch(c.code){
    case '愤怒':case '不死':make(s,c.id,1,'bin');break
    case '武装':
      if(c.up)p.hand=p.hand.map(id=>refine(s,id))
      else request(s,'hand','upgrade',1,{match:x=>x.upgrade!==x.id&&x.code!=='凋萎'})
      break
    case '坚毅':
      if(c.up)request(s,'hand','exhaust')
      else if(p.hand.length)exileCard(s,p.hand.splice(roll(s,p.hand.length),1)[0])
      break
    case '群情激愤':
      make(s,c.id,1,'bin')
      for(const friend of s.team)support(s,friend,{bin:c.id})
      break
    case '劫掠':deal(s,10,false,{stopOnSkill:true});break
    case '无情猛攻':addNum(triggerStore(s,c),'free攻击');break
    case '猛扑':addNum(triggerStore(s,c),'free技能');break
    case '人工合成':addNum(triggerStore(s,c),'free能力');break
    case '战斗专注':r.noDraw=true;break
    case '巨像':r.colossus=true;break
    case '跃跃欲试':
      if(c.beta)discountAttacks(p,cards)
      break
    case '恶魔之焰':handTo(s,'spent');break
    case '原始力量':
      p.hand=p.hand.map(id=>attack(cards[id])&&!cards[id].eternal?cardNamed(s,'巨石',c.up):id)
      break
    case '添柴':{
      const count=handTo(s,'spent')
      for(const id of pickRandom(s,'任意',c.up,count))make(s,id)
      break
    }
    case '计算下注':deal(s,handTo(s,'bin'));break
    case '残影':r.holdGuard=true;break
    case '独门技术':if(c.beta)r.retain=true;break
    case '手上技法':request(s,'hand','sly',1,{match:skill});break
    case '子弹时间':
      r.noDraw=true
      for(const id of new Set(p.hand))r['free'+id]=Math.max(r['free'+id]||0,occurrences(p.hand,x=>x===id))
      break
    case '刀刃陷阱':usePile(s,'spent',p.spent.length,x=>x.shiv,{to:t.id,up:c.up});break
    case '暗影步':handTo(s,'bin');n.doubleAttack=true;break
    case '融入暗影':r.doubleGuard=true;break
    case '钢铁风暴':make(s,cardNamed(s,'小刀',c.up),handTo(s,'bin'));break
    case '汇流':case '箭雨':case '均衡':r.retain=true;break
    case '倒映':r.mirror=true;break
    case '粒子墙':r.bounce=c.id;break
    case '传承之锤':request(s,'hand','copy',1,{match:x=>x.pool==='无色'||x.pool==='事件'&&x.rarity==='先古'});break
    case '迫降':make(s,cardNamed(s,'碎屑'),10-p.hand.length);break
    case '护驾！！！':request(s,'hand','transform',10,{to:cardNamed(s,'仆从捐躯',c.up),optional:true,match:x=>!x.eternal});break
    case '虚空形态':r.stop=true;break
    case '碎骨':case '牺牲':
      if(w.亡灵精通)aoe(s,k.osty,true)
      k.osty=0;addNum(o,'deaths');addNum(r,'petDeaths')
      if(w.堆肥){p.energy+=w.堆肥;addNum(r,'petCompost',w.堆肥)}
      break
    case '取回':r.fetched=true;break
    case '刺破帷幕':addNum(triggerStore(s,c),'freeGhost');break
    case '幽冥之界':addNum(r,'nether');break
    case '幻景':usePile(s,'spent',p.spent.length,x=>x.ethereal||markCount(k,x,'ghost'));break
    case '降灵':request(s,'pile','transform',1,{to:cardNamed(s,'灵魂'),match:x=>!x.eternal});break
    case '重构':request(s,'hand','replay');break
    case '禁忌魔典':request(s,'hand','purge',1,{match:x=>!x.eternal,optional:true});break
    case '火箭飞拳':o.rockets=0;break
    case '压缩':p.hand=p.hand.map(id=>cards[id].type==='状态'?cardNamed(s,'燃料',c.up):id);break
    case '适应打击':make(s,freeStrikeId(c.afterCast||c.id),1,'bin');break
    case '万物一心':
      for(let i=p.bin.length-1;i>=0&&p.hand.length<10;i--)if(isZeroCard(p,cards[p.bin[i]]))p.hand.push(p.bin.splice(i,1)[0])
      break
    case '散射炮':
      for(const zone of ['hand','bin','pile']){
        const keys=p[zone].filter(id=>cards[id].type==='状态')
        p[zone]=p[zone].filter(id=>cards[id].type!=='状态')
        for(const id of keys)exileCard(s,id)
      }
      break
    case '狂乱逃离':addNum(o,'sandDistance');break
    case '悲痛一击':make(s,cardNamed(s,'悲伤'));break
    case '生长':transformSad(s,1,c.id);break
    case '叽 休止符':if(/[哇啾]/.test(k.melody))r.retain=true;break
    case '平稳韵律':k.melody='';break
    case '啾 副歌':usePile(s,'hand',10,x=>/[哇叽]/.test(x.code));break
    case '怒放':request(s,'hand','transform',1,{to:cardNamed(s,'全力射击',c.up),match:x=>!x.eternal});break
    case '灵魂':
      if(w.纠缠)emit(s,chooseFoe(g,p),{direct:w.纠缠})
      if(w.吞噬生命)summon(k,w.吞噬生命)
      break
    case '孤注一掷':o.suddenDeath=true;break
    case '延伸':addNum(n,'guard',p.guard);break
    case '天选':
      for(let i=p.pile.length-1;i>=0&&p.hand.length<10;i--)if(cards[p.pile[i]].rarity==='稀有')p.hand.push(p.pile.splice(i,1)[0])
      break
    case '炼制药水':{
      if(!p.trip)startJourney(p)
      if(p.trip.potions.length>=2)break
      const bottles=['strength','dexterity','block','energy','swift','fruit','FYSH_OIL','CURE_ALL']
      p.trip={...p.trip,potions:[...p.trip.potions,bottles[roll(s,bottles.length)]]}
      break
    }
    case '潦草急就':deal(s,10);break
    case '神化':
      for(const zone of ['hand','bin','pile','spent'])p[zone]=p[zone].map(id=>refine(s,id))
      break
    case '疯狂科学':request(s,'','lab',1,{options:pack.lab,source:c.id});break
    case '弹回':r.putTop=true;break
    case '开悟':for(const id of p.hand)(c.timing==='combat'?o:r)['one'+id]=true;break
    case '恶魔':usePile(s,'pile',handTo(s,'spent'),()=>true,{top:true,up:c.up});break
    case '恋人':for(const id of pickRandom(s,'外援',c.up,10-p.hand.length))make(s,id);break
    case '月亮':make(s,cardNamed(s,'小刀',c.up),10-p.hand.length);break
    case '执迷':break
  }
}

// A tag is one shared opportunity. The first matching attack spends it on
// every recipient, then replays the card (including its non-damage effects).
function takeTags(s,c,t,start){
  const {o,p}=s
  if(!attack(c)||!o.tags?.length)return 0
  const targets=new Set(p.moves.slice(start).filter(m=>!m.pure&&!m.gift).map(m=>m.to))
  if(c.target==='enemy')targets.add(t.id)
  if(c.all)for(const foe of s.foes)targets.add(foe.id)
  const spentTags=o.tags.filter(tag=>targets.has(tag.target)).map(tag=>tag.id)
  if(!spentTags.length)return 0
  o.tags=o.tags.filter(tag=>!spentTags.includes(tag.id))
  for(const ally of s.team)if(ally.kit.counters.tags?.some(tag=>spentTags.includes(tag.id))){
    support(s,ally,{spentTags})
  }
  return spentTags.length
}

// One cast may create more immediate casts. The cap is separate from the
// room's manual action limit and protects turn-end chains and replay loops.
function growHandCard(id,c,play){
  if(c.code==='火箭飞拳')return id.replace(/^ROCKET_PUNCH@\d+/,'ROCKET_PUNCH')
  if(c.code==='趁势打击')return id.replace(/^MOMENTUM_STRIKE(?!@)/,'MOMENTUM_STRIKE@1')
  if(c.code==='模组改造'||c.code==='狂乱逃离'||c.growBlock||c.code==='巨镰'){
    return id.replace(/^(MODDED|FRANTIC_ESCAPE|GENETIC_ALGORITHM|THE_SCYTHE)(?:@(\d+))?/,(_,kind,n)=>kind+'@'+Math.min(9990,Number(n||0)+(c.growBlock||c.grow||1)))
  }
  const gain=c.code==='痛殴'?play.thrashGain:c.code==='暴走'?c.grow:Math.min(c.cost,c.costDrop)
  if(!gain)return id
  return id.replace(/^((?:FREE:)?THRASH|RAMPAGE|UP_MY_SLEEVE)(?:@(\d+))?/,(_,kind,n)=>kind+'@'+Math.min(9990,Number(n||0)+gain))
}
function cast(s,c,t,opts={}){
  const {p,g,k,r,o,n,w,cards}=s
  if(++s.steps>32)return
  s.depth++
  const name=c.code,wasGhost=c.ethereal||markCount(k,c,'ghost')
  const v=singleEffect(g,p,c,t,opts.repeatX,opts.auto,opts.copy)
  // Resolve all per-target modifiers before spending X, consuming a card,
  // or removing aim. Every hit of a single play sees the same starting state.
  const many=c.random||c.all||c.shiv&&w.刀扇||c.sword&&w.追踪之刃
  const effects=many?s.foes.map(foe=>[foe,singleEffect(g,p,c,foe,opts.repeatX,opts.auto,opts.copy)]):null
  const energy=opts.auto?0:v.cost,stars=opts.auto?0:v.starCost
  const moveStart=p.moves.length
  const before={guard:p.guard,power:p.power,tempPower:r.tempPower||0,gain:p.energy,draw:s.draws,hp:p.hp,max:p.max}
  const forcedTop=r.putTop
  r.putTop=false
  if(opts.index!=null)p.hand.splice(opts.index,1)
  // Automatic plays use a physical card too. A replay does not consume
  // the discount on another copy of that card.
  if(!opts.copy){
    const key='untilPlayed'+c.id
    if(o[key]?.length>1)o[key]=o[key].slice(1)
    else if(o[key])delete o[key]
    // Older saves stored this attack discount as a negative permanent price.
    if(attack(c)&&o['price'+c.id]<0)delete o['price'+c.id]
    if(r['free'+c.id])r['free'+c.id]--
    if(o['discount'+c.id])o['discount'+c.id]--
    spendTrigger(k,'free'+c.type)
    if(wasGhost)spendTrigger(k,'freeGhost')
    if(o.choir)o.choir--
  }
  if(!opts.auto&&r.remaining)r.remaining--
  p.energy-=energy
  if(c.pay)hurt(s,c.pay,true)
  const fired=c.shoot&&k.arrows>0
  const beforeHits=c.forgeCombo?attackHits(p.moves,t.id):0
  if(stars)changeStars(s,-stars)
  // Legacy saves stored a count instead of an enchantment per shiv.
  if(c.shiv&&c.enchant!=='墨影'&&o.ink>0){
    o.ink--
    c={...c,weak:(c.weak||0)+1}
  }
  aimPackets(s,c,t,v,effects)
  const tagged=opts.copy?0:takeTags(s,c,t,moveStart)
  if(name==='双打组合'){
    const tag={id:g.round+':'+p.id+':'+p.stats.played,target:t.id}
    for(const ally of s.team)support(s,ally,{tag})
  }
  if(c.target==='ally'||c.team||c.choir)helpTeam(s,c,t,v)
  let copies=tagged
  if(!opts.copy){
    if(c.enchant==='涡旋')copies++
    if(w.回响形态&&!p.played.length)copies+=w.回响形态
    if(c.sword)copies+=w.剑圣||0
    copies+=(c.gemReplay||0)+(c.transReplay||0)+(o['replay'+c.id]||0)
    for(const [ok,key] of [[attack(c),'repeatAttack'],[skill(c),'repeatSkill'],[c.ability,'repeatPower'],[/[哇啾]/.test(name),'repeatSong']])
      if(ok&&spendTrigger(k,key))copies++
  }
  const useNostalgia=w.怀旧&&!r.nostalgia&&(attack(c)||skill(c))
  if(useNostalgia)r.nostalgia=true
  const bounceZero=attack(c)&&!v.cost&&!c.xCost&&w.野性&&!r.bounced
  if(bounceZero)r.bounced=true
  const step=p.played.length
  const play={key:c.id,to:t.id,cost:energy}
  if(c.perVulnerable)play.vulStacks=v.vul
  if(c.hurtTimes)play.hurtTrigger=!!r.hurt
  if(v.guardScale)play.guardScale=v.guardScale
  if(stars)play.stars=stars
  if(opts.auto)play.auto=true
  if(opts.copy)play.copy=true
  p.played.push(play)
  p.stats.played++
  addNum(r,'spent',energy)
  if(attack(c)){
    p.struck=true;k.vigor=0
    addNum(r,'attacks')
    if(name==='痛殴'){
      // The current two hits have spent first-attack bonuses. Read a single
      // hit in hand (including Strength and Weak) before any exhaust triggers.
      // No target mitigation, extra hits or replays get baked into the card.
      const candidates=p.hand.flatMap((id,j)=>attack(cards[id])?[j]:[])
      if(candidates.length){
        const at=candidates[roll(s,candidates.length)]
        const unitAt=i=>singleEffect(g,p,cards[p.hand[i]],t).unit
        play.thrashGain=unitAt(at)
        if(s.forecast&&copies&&(candidates.some(i=>i!==at&&unitAt(i)!==play.thrashGain)||
          copies>1&&(w.黑暗之拥||w.劫难)))s.randomReplay=true
        exileCard(s,p.hand.splice(at,1)[0])
      }else if(s.forecast&&copies>1&&w.劫难)s.randomReplay=true
    }
    if(c.osty)addNum(r,'osty')
    if(c.shiv)addNum(r,'shivs')
    if(fired)recoverNamed(s,'呼哨箭矢')
    if(r.rageGuard)block(s,r.rageGuard)
    if(c.sword&&w.招架)block(s,w.招架)
    if(w.劫难)make(s,pickRandom(s,'攻击')[0])
    if(w.杂耍&&r.attacks===3)make(s,c.id,w.杂耍)
  }
  if(skill(c)){
    if(addNum(r,'skills')%3===0)recoverNamed(s,'如此甚好')
  }
  if(wasGhost){
    addNum(o,'ghosts')
    if(w.灰烬之灵)block(s,w.灰烬之灵)
  }
  if(v.cost>=2){
    recoverNamed(s,'得力助手')
  }
  if(v.cost>=2&&w.死亡之舞)block(s,w.死亡之舞)
  if(w.环绕轨道){
    const total=addNum(o,'orbit',energy)
    p.energy+=Math.floor(total/4)*w.环绕轨道;o.orbit=total%4
  }
  if(w.暗淡蓝点&&p.played.length===5)addNum(n,'draw',w.暗淡蓝点)
  if(w.神气制胜&&p.played.length%5===0)aoe(s,w.神气制胜)
  if(w.余像)block(s,w.余像)
  if(w.群蛇形态)spell(g,p,w.群蛇形态,'power')
  if(w.封印王座)changeStars(s,w.封印王座)
  if(r.onPlayPower){p.power+=r.onPlayPower;addNum(r,'tempPower',r.onPlayPower)}
  if(r.strangle)emit(s,g.players[r.strangleTarget],{direct:r.strangle})
  for(const [id,amount] of Object.entries(r.strangles||{}))emit(s,g.players[id],{direct:amount})
  if(r.oblivion)applyExtraDebuff(s,g.players[r.oblivionTarget],{doom:r.oblivion}) // Older saves
  if(r.oblivions)for(const [id,doom] of Object.entries(r.oblivions))applyExtraDebuff(s,g.players[id],{doom})
  if(v.wind)block(s,v.wind)
  const cardGuard=v.guard-v.wind
  if(cardGuard){
    const each=Math.floor(cardGuard/v.blocks)
    for(let i=0;i<v.blocks;i++)block(s,each+(i===0?cardGuard%v.blocks:0),false,true)
    r.firstGuard=true
    if(name!=='啾 叽')k.stretch=0
  }
  if(v.heal)vital(s,v.heal)
  p.energy+=v.energy
  p.next+=c.next||0
  if(c.loseMax){p.max=Math.max(1,p.max-c.loseMax);p.hp=Math.min(p.hp,p.max)}
  if(c.drawNext)addNum(n,'draw',c.drawNext)
  if(c.guardNext)addNum(n,'guard',c.guardNext)
  if(c.starsNext){
    addNum(n,'stars',c.starsNext)
    n.starGains=[...(n.starGains||[]),c.starsNext]
  }
  if(c.summonNext)addNum(n,'summon',c.summonNext)
  if(c.pickNext)addNum(n,'search',c.pickNext)
  if(c.ability){
    if(w.雷暴)channel(g,p,'lightning',w.雷暴,s.onFrost)
    if(w.子程序)p.energy+=w.子程序
    if(name==='不谐合曲'&&!w[name]){
      o.chordRate=c.threshold
      o.chordStart=(o.drawn||0)+s.team.reduce((n,t)=>n+(t.kit.counters.drawn||0),0)
    }
    if(c.growAura)addNum(o,'stoneGrowth',c.growAura)
    addNum(w,name,c.aura||1)
    if(w.幽魂形态&&name==='幽魂形态')o.wraith=true
  }
  p.power+=(c.power||0)+(c.tempPower||0)-(c.losePower||0)
  p.dex+=(c.dex||0)+(c.tempDex||0)
  if(c.tempPower)addNum(r,'tempPower',c.tempPower)
  if(c.tempDex)addNum(r,'tempDex',c.tempDex)
  if(c.gold)k.gold+=c.gold
  if(c.plated)k.plated+=c.plated
  if(c.vigor)k.vigor+=c.vigor
  if(c.buffer)k.buffer+=c.buffer
  if(c.intangible)k.intangible+=c.intangible
  if(c.noBlock)k.noBlock=c.noBlock
  if(c.ring)o.rings=[...o.rings||[],{left:c.ring,amount:c.guard}]
  if(c.delay)o.bombs=[...o.bombs||[],{left:c.delay,amount:c.blast}]
  if(c.blastNext)addNum(n,'blast',c.blastNext)
  if(c.thornAura)addNum(o,'thornAura',c.thornAura)
  if(c.grow&&name!=='魔球'&&name!=='暴走'&&name!=='巨镰')addNum(o,c.code,c.grow)
  if(c.strangle)r.strangles={...r.strangles,[t.id]:(r.strangles?.[t.id]||0)+c.strangle}
  if(c.oblivion)r.oblivions={...r.oblivions,[t.id]:(r.oblivions?.[t.id]||0)+c.oblivion}
  if(c.monologue)addNum(r,'onPlayPower',c.monologue)
  for(const key of ['repeatSkill','repeatAttack','repeatPower','repeatSong'])
    if(c[key])addNum(triggerStore(s,c),key,c[key])
  for(const key of ['wave','tax','barrier','rageGuard','nextShot','remaining'])
    if(c[key])addNum(r,key,c[key])
  if(c.arrows)k.arrows+=c.arrows
  if(c.aim||c.aimX)k.aim+=(c.aim||0)+(c.aimX||0)*v.x
  if(c.aimBonus){
    k.aim+=o.trickBonus||0
    addNum(o,'trickAim',c.aimBonus)
    const list=(o.trickCards||[]).slice(),last=list.at(-1)
    if(opts.copy&&last?.id===c.id)list[list.length-1]={id:c.id,gain:last.gain+c.aimBonus}
    else list.push({id:c.id,gain:c.aimBonus})
    o.trickCards=list
  }
  if(c.stretch)k.stretch+=c.stretch
  if(c.stars)changeStars(s,c.stars)
  if(c.forge)forge(s,c.forge+(c.forgeCombo||0)*beforeHits,name==='征召上前')
  if(c.summon||c.summonX)summon(k,(c.summon||0)+(c.summonX||0)*v.x)
  if(c.healPet)k.osty=Math.min(k.ostyMax,k.osty+c.healPet)
  if(k.slots||c.slots||c.tempFocus||c.focus||c.focusDrop||c.rod)orbWork(s,c,v)
  const drawn=deal(s,v.count,false,{keep:name==='独门技术'&&!c.beta,scrape:name==='刮削'})
  if(c.escape&&drawn.length&&skill(cards[drawn[0]]))block(s,c.escape)
  if(c.extraTurn){p.energy+=g.rules.energy;deal(s,g.rules.draw)}
  cardTools(s,c,t,v)
  special(s,c,t,v)
  melody(s,c)
  // Consume vitality on this physical copy. Keep the charged key in its
  // play record, and the spent one in every subsequent zone and replay.
  const learned=skill(c)&&w.谋划专家&&(!c.sly||c.turnSly)
  const returned=learned?slyKey(c.id):c.afterCast||c.id
  if(c.afterCast){
    const index=p.deck.indexOf(withoutGem(c.id))
    if(index>=0){
      p.deck=p.deck.slice()
      p.deck[index]=withoutGem(returned)
    }
    if(opts.copy&&p.spent.includes(c.id))p.spent[p.spent.indexOf(c.id)]=returned
  }
  const individual=name==='痛殴'||name==='暴走'||name==='袖里乾坤'||name==='模组改造'||name==='趁势打击'||name==='火箭飞拳'||name==='狂乱逃离'||name==='巨镰'||c.growBlock
  function putBack(key){
    if(opts.exile||c.exile||skill(c)&&w.腐化)exileCard(s,key)
    else if(useNostalgia||forcedTop||name==='明耀打击')p.pile.push(key)
    else if((r.bounce===c.id||bounceZero)&&p.hand.length<10){p.hand.push(key);r.bounce=''}
    else p.bin.push(key)
  }
  if(!opts.copy&&['流星锤','弹跳','无休手斧'].includes(name))addNum(n,'return'+expireTurnSly(returned))
  if(!opts.copy&&!individual&&(!c.ability||opts.exile)&&name!=='悲痛一击'&&name!=='魔球')putBack(returned)
  // Each replay sees the previous cast's growth. Only the final face of
  // the one physical card goes back into a pile or changes hands.
  let replay=returned
  if(individual&&!opts.copy)replay=growHandCard(replay,c,play)
  if(name==='魔球'&&!opts.copy)replay=raisedBall(replay,c.grow)
  for(let j=0;j<Math.min(8,copies);j++){
    const before=p.played.length
    autoCard(s,replay,{copy:true,to:t.id,tagged:j<tagged,repeatX:c.xCost||c.xStars?v.x:undefined})
    if(name==='魔球'&&p.played.length>before)replay=raisedBall(replay,c.grow)
    if(individual&&p.played.length>before)replay=growHandCard(replay,cards[replay],p.played[before])
  }
  if(individual&&!opts.copy){
    putBack(replay)
    if(c.growBlock||name==='巨镰'){
      const index=p.deck.indexOf(withoutGem(returned))
      if(index>=0){
        p.deck=p.deck.slice()
        p.deck[index]=withoutGem(replay)
      }
    }
  }
  if(name==='魔球'&&!opts.copy){
    if(s.team.length)support(s,s.team[roll(s,s.team.length)],{ball:replay})
    else p.bin.push(replay)
  }
  p.energy=capInt(p.energy,99)
  limitStat(p,r,'power','tempPower','powerOverflow')
  limitStat(p,r,'dex','tempDex','dexOverflow')
  // A replay or an automatically cast card has its own row. Charge the
  // parent only for its own changes. Never modify a packet held by Undo.
  for(let i=moveStart;i<p.moves.length;i++){
    const m=p.moves[i]
    if(m.card==null&&!m.gear){m.card=c.id;m.step=step;m.round=g.round}
  }
  const delta={guard:p.guard,power:p.power,tempPower:r.tempPower||0,gain:p.energy+energy,draw:s.draws,hp:p.hp,max:p.max}
  for(let i=step+1;i<p.played.length;i++){
    const child=p.played[i]
    for(const key in delta)delta[key]-=child[key]||0
    delta.gain+=child.cost||0
  }
  for(const key in delta)if(delta[key]!==before[key])play[key]=delta[key]-before[key]
  s.depth--
}
function combatPlay(g,actor,index,target,forecast=false){
  const p=actorCopy(actor),s=scene(g,p,forecast)
  const held=reservedIndex(g,p)
  if(held>=0){
    if(index===held)delete p.kit.round.reserve
    else if(index<held)p.kit.round.reserve={id:p.hand[held],index:held-1}
  }
  cast(s,s.cards[p.hand[index]],target,{index})
  if(p.kit.round.reserve&&reservedIndex(g,p)<0)delete p.kit.round.reserve
  normalizeRequests(s)
  return p
}

function drinkBottle(g,actor,index,bottle){
  const p=actorCopy(actor),s=scene(g,p)
  p.trip=withoutVial(actor,index)
  if(bottle.foul){
    for(const target of g.players)if(target.hp>0)emit(s,target,{dmg:12,times:1,pure:true,foul:true,round:g.round})
  }
  if(bottle.max){p.max+=bottle.max;vital(s,bottle.max)}
  if(bottle.power)p.power+=bottle.power
  if(bottle.dex)p.dex+=bottle.dex
  if(bottle.energy)p.energy+=bottle.energy
  if(bottle.guard){
    block(s,bottle.guard)
    p.kit.round.potionGuard=(p.kit.round.potionGuard||0)+p.guard-actor.guard
  }
  if(bottle.draw)deal(s,bottle.draw)
  normalizeRequests(s)
  p.kit.round.drinks=[...(p.kit.round.drinks||[]),bottle.name]
  return p
}

function combatStart(g,p,base){
  const {kit:k}=p
  // Spend one layer at the next opening, after the previous round's full
  // block has resolved. Hits, health loss and other seats' turns do not spend it.
  if(k.plated>0)k.plated--
  const extra=prepareKit(p,g.round),n=k.next
  k.next={}
  const s=scene(g,p),{o,w,r,cards}=s
  if(n.guard)block(s,n.guard,true)
  for(const foe of s.foes)if(foe.trip?.collar===g.round)p.weak=Math.min(24,p.weak+2)
  if(hasGear(p,'MR_STRUGGLES'))for(const foe of s.foes)gearHit(s,'抱抱先生',foe,g.round)
  if(g.round===1&&k.role==='regent')r.stars=k.stars
  if(g.round===1&&k.role==='defect')o.lightning=1
  if(n.tempPower){p.power+=n.tempPower;r.tempPower=n.tempPower}
  if(n.tempDex){p.dex+=n.tempDex;r.tempDex=n.tempDex}
  if(n.doubleAttack)r.doubleAttack=true
  if(w.虚空形态)r.firstFree=w.虚空形态
  if(w.绯红披风||w.狱火){
    if(w.绯红披风){hurt(s,1,true);block(s,w.绯红披风)}
    if(w.狱火)hurt(s,1,true)
  }
  if(w.恶魔形态)p.power+=w.恶魔形态
  if(w.幽魂形态)p.dex-=w.幽魂形态
  if(w.偏差认知)k.focus-=w.偏差认知
  if(w.潜伏根系)k.stretch+=w.潜伏根系
  if(w.箭术)k.aim+=w.箭术
  if(w.精神过载)k.doom+=w.精神过载
  if(w.滚石){aoe(s,w.滚石);w.滚石+=o.stoneGrowth||5}
  if(w.准备时间)k.vigor+=w.准备时间
  if(w.毒雾)for(const t of s.foes)emit(s,t,{poison:w.毒雾,catalyst:w.触媒||0})
  if(w.倒数计时)applyExtraDebuff(s,chooseFoe(g,p),{doom:w.倒数计时})
  if(w.冷却剂)block(s,w.冷却剂*orbKinds(k),true)
  if(w.循环&&k.orbs.length)for(let j=0;j<w.循环;j++){
    const first=k.orbs[0]
    if(first.type==='plasma')p.energy+=orbValue(k,first)
    else pulse(g,p,first,false,s.onFrost)
  }
  if(w.旋转工艺)channel(g,p,'glass',w.旋转工艺,s.onFrost)
  if(o.rod){channel(g,p,'lightning',1,s.onFrost);o.rod--}
  if(o.rods?.length){
    channel(g,p,'lightning',o.rods.length,s.onFrost)
    o.rods=o.rods.map(n=>n-1).filter(n=>n>0)
  }
  if(o.ring){block(s,o.ringBlock);o.ring--}
  if(o.rings){
    for(const ring of o.rings)block(s,ring.amount)
    o.rings=o.rings.filter(item=>item.left>1).map(item=>({...item,left:item.left-1}))
  }
  if(n.summon)summon(k,n.summon)
  if(n.blast)aoe(s,n.blast)
  if(n.starGains)for(const amount of n.starGains)changeStars(s,amount)
  else if(n.stars)changeStars(s,n.stars)
  if(w.创世纪)changeStars(s,w.创世纪)
  p.energy=Math.max(0,p.energy+(w.薪火之源||0)+(w.友谊||0)+(w.领域||0)-(o.waste||0))
  if(n.stun)p.energy=Math.max(1,p.energy-n.stun)
  deal(s,Math.max(0,base+extra+(w.机器学习||0)+(w.领域||0)-(o.rot||0)-(n.reserved?1:0)),true)
  if(n.joys)make(s,cardNamed(s,'喜悦'),n.joys)
  if(n.shivs)make(s,cardNamed(s,'小刀'),n.shivs)
  if(n.gift)make(s,n.gift)
  for(const key of n.gifts||[])make(s,key)
  if(n.copyKey)make(s,n.copyKey,n.copyCount)
  for(const {id,count} of n.nightmares||[])make(s,id,count)
  if(n.search)request(s,'pile','take',n.search)
  if(w.熔炉)forge(s,w.熔炉)
  if(w.无尽刀刃)make(s,cardNamed(s,'小刀'),w.无尽刀刃)
  if(w.哨卫模式)make(s,cardNamed(s,'扫荡凝视'),w.哨卫模式)
  if(w.必备工具){deal(s,w.必备工具);request(s,'hand','discard',w.必备工具)}
  if(w.暴政){deal(s,w.暴政);request(s,'hand','exhaust',w.暴政)}
  if(w.熵)request(s,'hand','change',w.熵,{match:c=>!c.eternal})
  if(w.倦怠){make(s,cardNamed(s,'悲伤'));deal(s,w.倦怠)}
  if(w.狂喜)transformSad(s,w.狂喜)
  for(const [ability,kind] of [['光谱偏移','无色'],['创造性AI','能力'],['你好世界','普通'],['神话形态','塔罗'],['虚空之唤','任意']]){
    if(!w[ability])continue
    for(const id of pickRandom(s,kind,false,w[ability])){
      make(s,id)
      if(ability==='虚空之唤')r['ghost'+id]=1
    }
  }
  if(w.好勇斗狠){
    const ids=p.bin.filter(key=>attack(cards[key]))
    for(const key of takeSome(s,ids,w.好勇斗狠)){
      if(p.hand.length>=10)break
      p.bin.splice(p.bin.indexOf(key),1);p.hand.push(refine(s,key))
    }
  }
  for(const id of p.spent.filter(key=>cards[key].code==='轰击'))autoCard(s,id,{copy:true})
  for(const key of Object.keys(n)){
    if(!key.startsWith('return'))continue
    const id=key.slice(6)
    let amount=Number(n[key])
    for(const zone of ['bin','pile'])while(amount>0&&p.hand.length<10){
      const pos=p[zone].indexOf(id)
      if(pos<0)break
      p.hand.push(p[zone].splice(pos,1)[0]);amount--
    }
  }
  if(w.乱战)usePile(s,'pile',w.乱战,()=>true,{top:true})
  for(let i=0;i<(n.mimics||0);i++)autoCard(s,n['copyPower'+i],{copy:true})
  normalizeRequests(s)
}

// Collect by the attacker being countered. Changes stay speculative until
// commitment, so neither a hover nor an undo can rewrite another seat.
function turnStats(players){
  const stats=[]
  for(const p of players)for(const m of p.moves){
    if(!m.weak&&!m.strDown&&!m.sap&&!m.gift?.tempPower&&!m.gift?.dex&&!m.gift?.poison)continue
    const t=stats[m.to]??={power:0,dex:0,coat:0,weak:0,strDown:0,sap:0}
    t.power+=m.gift?.tempPower||0
    t.dex+=m.gift?.dex||0
    t.coat+=m.gift?.poison||0
    t.weak+=Number(m.weak||0)
    t.strDown+=m.strDown||0
    t.sap+=m.sap||0
  }
  return stats
}
function relayStats(p,delta){
  const r=p.kit.round
  if(delta.coat)addNum(r,'coat',delta.coat)
  for(const [key,temp] of [['power','tempPower'],['dex','tempDex']]){
    if(!delta[key])continue
    p[key]+=delta[key]
    addNum(r,temp,delta[key])
    limitStat(p,r,key,temp,key+'Overflow')
  }
}
function turnBlock(p,stats,commit=false){
  const dex=stats[p.id]?.dex
  if(!dex)return 0
  let extra=0
  for(const play of p.played){
    if(!play.guardScale)continue
    const [base,factor,n]=play.guardScale
    const gain=(capInt((base+dex)*factor)-capInt(base*factor))*n
    extra+=gain
    if(commit)play.guard=(play.guard||0)+gain
  }
  return extra
}
function isAttackPacket(g,m){
  if(m.pure||m.gift||m.aid||m.orb||m.gear||m.foul)return false
  if(m.attack!=null)return m.attack
  // Existing saves don't store the attack marker. Older attacks without a
  // linked card can only be identified by their non-passive damage.
  const card=m.card!=null&&sourceOf(g).cards[m.card]
  return card?attack(card):!!m.dmg
}
function canWeaken(g,m){
  if(!m.dmg||!isAttackPacket(g,m))return false
  // Fixed damage and secondary triggers never used the attacker's stats.
  if(m.powerBase!=null||m.card==null)return true
  const c=sourceOf(g).cards[m.card]
  return c?.code!=='狠揍'&&c?.code!=='刀刃陷阱'
}
function turnAttack(g,m,stats,sending=false){
  const delta=stats[m.from],source=g.players[m.from]
  const echo=g.rules.mode==='echo',due=echo&&!sending
  // An ally's bonuses follow this turn's attacks. A defensive response
  // follows the incoming wave, including an older unresolved Relay attack.
  const same=!due&&m.round===g.round
  const coat=same&&delta?.coat
  if(coat&&m.dmg&&isAttackPacket(g,m))m={...m,coat:(m.coat||0)+coat}
  const weaken=!sending&&!m.weakened&&(delta?.weak||due&&source?.weak)
  const sap=(!sending||g.round===1)?delta?.sap||0:0
  const diff=(same&&delta?.power||0)-sap-(delta?.strDown||0)
  if((!weaken&&!diff)||!canWeaken(g,m))return m
  const strength=m.strength||0
  const change=statLimit(strength+diff)-strength
  const n=m.times||1,scale=m.perPower||1
  const base=m.powerBase??m.dmg/n
  const extra=m.dmg/n-capInt(base*scale)
  const powerBase=base+change
  const factor=weaken?(source?.kit?.amplify?.5:.75):1
  const perPower=scale*factor
  const dmg=capInt(capInt(powerBase*perPower)+extra)*n
  const adjusted={...m,dmg,powerBase,perPower,strength:strength+change}
  if(weaken){adjusted.weakened=true;adjusted.weakFactor=factor}
  if(change<0||weaken)adjusted.beforeCounter=m.beforeCounter??m.dmg
  return adjusted
}
// An attack carries its team bonuses into the defense round. Reading the
// attacker's current powers later would retroactively change delayed damage.
function teamAttack(g,m){
  if(!m.dmg||g.players.length===2||m.round!==g.round||!isAttackPacket(g,m))return m
  const from=g.players[m.from]
  let nether=0
  for(const q of g.players){
    if(q.id===from.id||q.team!==from.team||q.hp<=0)continue
    nether+=Number(q.kit?.round.nether||0)
  }
  // Keep it separate from the attacker's own on-unblocked-hit effects.
  return nether>(m.nether||0)?{...m,nether}:m
}

// Sacrifice updates its owner immediately and everyone else at commitment.
// This keeps a partner's energy and costs reversible until the sacrifice locks.
function deathTriggers(g,actors,total){
  const sacrifices=actors.filter(p=>p.kit.round.petDeaths)
  const count=total+sacrifices.reduce((sum,p)=>sum+p.kit.round.petDeaths,0)
  if(!count)return
  for(const q of g.players){
    const n=count-(sacrifices.includes(q)?q.kit.round.petDeaths:0)
    if(n)addNum(q.kit.counters,'deaths',n)
    const payout=(q.kit.powers.堆肥||0)*n
    const delayed=sacrifices.includes(q)?q.kit.round.petCompost||0:0
    if(payout||delayed)for(const friend of g.players){
      if(friend.team===q.team&&friend.hp)friend.next+=payout+(friend===q?0:delayed)
    }
  }
}

// A partner may already have closed their turn. Queue only those copies;
// otherwise play the ability while its owner can still act this round.
function learnPower(g,p,key){
  const s=scene(g,p)
  if(p.lock){
    s.n['copyPower'+(s.n.mimics||0)]=key
    addNum(s.n,'mimics')
  }else{
    autoCard(s,key,{copy:true})
    normalizeRequests(s)
  }
}

function teamTriggers(g,actors){
  const cards=sourceOf(g).cards
  for(const p of g.players){
    if(!p.hp)continue
    const k=p.kit,o=k.counters,n=k.next
    if(o.mimic){
      const partner=actors.find(t=>t.id===o.partner)
      if(partner){
        const start=partner.stats.played-partner.played.length
        for(const [i,a] of partner.played.entries()){
          if(!o.mimic||start+i<o.mimicAfter||!cards[a.key].ability)continue
          n['copyPower'+(n.mimics||0)]=a.key
          addNum(n,'mimics')
          o.mimic--
        }
      }
    }
    if(k.powers.不谐合曲&&actors.includes(p)){
      const total=g.players.reduce((n,t)=>n+(t.team===p.team?t.kit.counters.drawn||0:0),0)
      const threshold=o.chordRate||33
      while(total-o.chordStart>=threshold){
        o.chordStart+=threshold
        spell(g,p,k.powers.不谐合曲,'chord')
      }
    }
  }
}
function closeRequests(s){
  let budget=120
  while(s.k.requests.length&&budget-->0)applySelection(s,autoChoice(s.g,s.p))
  s.k.requests=[]
}
function combatEnd(g,actor){
  const p=actorCopy(actor)
  const s=scene(g,p),{r,k,w,cards,o}=s
  if(w.惊逃)usePile(s,'hand',w.惊逃,attack)
  for(let j=0;j<(w.傻瓜||0)&&p.hand.length;j++){
    const playable=p.hand.filter(id=>{
      const c=cards[id]
      return !c.unplayable&&!kitReason(p,c)&&!(c.code==='钉住'&&!k.stuck.length)&&p.hp>(c.pay||0)
    })
    if(!playable.length)break
    const id=playable.sort((a,b)=>cardExpense(p,cards[a])-cardExpense(p,cards[b]))[0]
    p.hand.splice(p.hand.indexOf(id),1);autoCard(s,id)
  }
  for(const id of p.spent.filter(key=>cards[key].code==='彼岸咆哮'))autoCard(s,id,{copy:true})
  if(cards[p.pile.at(-1)]?.code==='所向无敌')autoCard(s,p.pile.pop())
  if(o.delay&&!--o.delay)aoe(s,o.blast)
  if(o.bombs){
    for(const bomb of o.bombs)if(bomb.left===1)aoe(s,bomb.amount)
    o.bombs=o.bombs.filter(item=>item.left>1).map(item=>({...item,left:item.left-1}))
  }
  if(w.冰雹风暴&&k.orbs.some(q=>q.type==='frost'))aoe(s,w.冰雹风暴)
  finishKit(g,p,s.onFrost)
  for(let j=0;j<(w.吞噬暗影||0)&&k.orbs.length;j++)pulse(g,p,k.orbs.pop(),true,s.onFrost)
  if(k.plated)block(s,k.plated,true)
  closeRequests(s)
  if(!p.guard&&hasGear(p,'FAKE_ORICHALCUM'))block(s,3,true)
  if(hasGear(p,'OBSIDIAN_VICE'))for(const id of p.hand)gearHit(s,'黑曜石钳子')
  // cycleHand moves ethereal cards after damage has settled and the move
  // queue has closed. Queue their exhaust effects before committing instead.
  if(hasGear(p,'FORGOTTEN_SOUL'))for(const id of p.hand){
    const c=cards[id]
    if(c.ethereal||markCount(k,c,'ghost'))gearHit(s,'遗忘之魂')
  }
  return p
}
function naturalKeep(k,c){
  return c.keep||k.round.retain||k.powers.计划妥当||c.shiv&&k.powers.幻影之刃||markCount(k,c,'retain')
}
function canReserve(g,p,index){
  if(!g.rules.reserve||!p.kit||!Number.isInteger(index)||!p.hand?.[index])return false
  const c=sourceOf(g).cards[p.hand[index]]
  return !!c&&['攻击','技能','能力'].includes(c.type)&&!c.unplayable&&!c.ethereal&&
    !markCount(p.kit,c,'ghost')&&!naturalKeep(p.kit,c)
}
// Target a single hand slot. If a discard shifts the hand, only a card
// with the identical key (including upgrades and enchantments) can qualify.
function reservedIndex(g,p){
  const held=p.kit?.round.reserve
  if(!held)return -1
  const i=p.hand[held.index]===held.id?held.index:p.hand.indexOf(held.id)
  return canReserve(g,p,i)?i:-1
}
function expireTurnSly(key){return key.replace(/@T(?=![23]$|$)/,'')}
function cycleHand(g,p,rec){
  const s=scene(g,p),{k,w,o,r,cards}=s
  s.cycling=true
  p.power-=r.tempPower||0
  p.dex-=r.tempDex||0
  k.focus-=r.tempFocus||0
  delete r.tempPower;delete r.tempDex;delete r.tempFocus
  delete r.powerOverflow;delete r.dexOverflow
  if(k.noBlock)k.noBlock--
  if(k.amplify)k.amplify--
  if(k.intangible)k.intangible--
  if(rec.lost)addNum(k.counters,'hurt',rec.lossInstances||1)
  const held=reservedIndex(g,p),keys=p.hand
  p.hand=[]
  for(const [index,id] of keys.entries()){
    const c=cards[id]
    if(c.selfWeak)p.weak+=c.selfWeak
    if(c.selfFrail)p.frail+=c.selfFrail
    if(c.debt)k.gold=Math.max(0,k.gold-c.debt)
    if(c.ethereal||markCount(k,c,'ghost'))exileCard(s,id)
    else if(naturalKeep(k,c))p.hand.push(id)
    else if(index===held&&p.hand.length<10){
      p.hand.push(id)
      k.next.reserved=true
    }
    else discardCard(s,id,false)
  }
  if(p.hand.length>10)p.bin.push(...p.hand.splice(10))
  closeRequests(s)
  if(r.turnSly)for(const zone of ['hand','bin','pile','spent'])p[zone]=p[zone].map(expireTurnSly)
  p.played=[]
  delete r.coat
}
function handLoss(g,p){
  if(!p.kit||!p.hand)return 0
  const cards=sourceOf(g).cards
  return p.hand.reduce((n,id)=>n+(cards[id].code==='悔恨'?p.hand.length:cards[id].lifeLoss||0),0)
}
function kitView(p,own=false){
  if(!p.kit)return undefined
  const {rng,requests,round,counters,next,...open}=p.kit
  open.stuck=open.stuck.map(({to,left})=>({to,left}))
  if(own)return {...open,round,counters,next,requests:requests.slice(0,1)}
  const {barrier,colossus,mirror,nether,potionGuard,drinks,tempPower,shareFrost}=round
  return {...open,round:{barrier,colossus,mirror,nether,potionGuard,drinks,tempPower,shareFrost},counters:{thornAura:counters.thornAura,suddenDeath:counters.suddenDeath},next:{},requests:[]}
}

;
// core/team


// Only real actions cross seat boundaries. AI candidates and hover previews
// keep their packets without ever touching another player's hand or RNG.
function applyTeamChange(g,prior,actor,undoable){
  if(!actor.kit||g.players.length<3)return
  const members=g.players.filter(q=>q.id!==actor.id&&q.team===actor.team&&q.hp>0)
  if(!members.length)return
  const snapshots=new Map()
  function edit(id){
    if(!snapshots.has(id)){
      const before=g.players[id]
      snapshots.set(id,{id,before,depth:g.undo[id].length})
      const copy=actorCopy(before)
      copy.rev++
      g.players[id]=copy
    }
    return g.players[id]
  }
  function creditGuard(t,amount,beacon=false){
    t.guard+=amount
    if(beacon||amount<2||!t.kit.powers.希望灯塔||t.lock||g.active!=null&&g.active!==t.id)return
    const shared=Math.floor(amount/2)
    for(const q of [actor,...members]){
      if(q.id===t.id)continue
      const other=q.id===actor.id?actor:edit(q.id)
      other.guard+=shared
      t.moves.push({from:t.id,to:q.id,round:g.round,gear:'希望灯塔',aid:shared,gift:{beacon:true},applied:true})
    }
  }
  const start=prior?.moves.length||0
  for(let i=start;i<actor.moves.length;i++){
    const m=actor.moves[i]
    if(m.applied||!m.gift||!members.some(t=>t.id===m.to))continue
    const {intercept,poison,tempPower,dex,deferred,...resources}=m.gift
    if(!m.aid&&!Object.values(resources).some(Boolean))continue
    const t=edit(m.to)
    const now=!deferred&&!t.lock
    if(m.aid)creditGuard(t,m.aid,m.gift.beacon)
    deliverGift(g,t,m.gift,now)
    // Preserve target, amount and timing for the public history. Never deliver
    // the same packet a second time when the round or turn is resolved.
    actor.moves[i]={...m,applied:true,delayed:!now}
  }
  const before=prior?.kit?.round
  const r=actor.kit.round
  const exhausted=(r.exhausted||0)-(before?.exhausted||0)
  const attacks=(r.attacks||0)-(before?.attacks||0)
  const played=actor.played.slice(prior?.played.length||0)
  for(const q of members){
    const guard=q.kit.powers.鬼祟||0
    const o=q.kit.counters
    const copies=o.mimic&&o.partner===actor.id?played.filter(a=>g.catalog.cards[a.key].ability).slice(0,o.mimic):[]
    if(!(guard&&attacks)&&!exhausted&&!copies.length)continue
    const t=edit(q.id)
    if(guard)for(let i=0;i<attacks;i++)creditGuard(t,guard)
    if(exhausted)t.kit.counters.teamExhaust=(t.kit.counters.teamExhaust||0)+exhausted
    for(const a of copies){
      t.kit.counters.mimic--
      t.kit.counters.mimicAfter=actor.stats.played
      learnPower(g,t,a.key)
    }
  }
  // A teammate's plays also affect these cards without sending a gift.
  for(const play of played){
    const c=g.catalog.cards[play.key]
    if(c.code==='金斧'||c.perTeamHit||c.code==='拟态'||c.mimic||c.code==='不谐合曲'){
      for(const t of members)if(!snapshots.has(t.id))snapshots.set(t.id,{id:t.id,depth:g.undo[t.id].length,lock:t.lock})
    }
  }
  if(snapshots.size){
    const links=g.assists??=[]
    links.push({owner:actor.id,depth:g.undo[actor.id].length,undoable,others:[...snapshots.values()]})
  }
}

// Seat order is not play order. Stamp committed packets only, including
// automatic plays within one action. Undo may leave harmless gaps.
function stampArrowHits(g,p,first=0){
  if(!p.kit||!g.players.some(q=>q.kit?.role==='fool'||q.kit?.stuck.length))return
  const base=(g.hitClock||0)-first
  for(let i=first;i<p.moves.length;i++){
    const m=p.moves[i]
    if(m.dmg&&!m.pure)m.hitOrder=base+i+1
  }
  for(const a of p.kit.stuck)if(a.shotIndex!=null){
    a.after=base+a.shotIndex+1
    delete a.shotIndex
  }
  g.hitClock=base+p.moves.length
}
function publishPlay(g,prior,actor,undoable=true){
  const id=actor.id
  stampArrowHits(g,actor,prior.moves.length)
  if(undoable||!g.undo[id].length)g.undo[id].push(prior)
  g.players[id]=actor
  applyTeamChange(g,prior,actor,undoable)
}

function startTeamRound(g){
  g.assists=[]
  for(const p of g.players)if(p.hp)stampArrowHits(g,p)
  if(!g.catalog?.handbook||g.players.length<3)return
  // Opening auto-casts happen after every player has received their base hand.
  for(const p of g.players)if(p.hp)applyTeamChange(g,null,p,false)
  g.assists=[]
}

// A receiver can undo their own later plays first, but cannot erase a
// teammate's gift or spend the gift and then roll back its sender.
function sharedStep(g,id){
  return g.assists?.findLast(step=>step.owner===id||step.others.some(t=>t.id===id))
}
function canRewind(g,id){
  const depth=g.undo[id].length
  if(!depth)return false
  const step=sharedStep(g,id)
  if(!step)return true
  if(step.owner!==id)return depth>step.others.find(t=>t.id===id).depth
  if(step.depth!==depth)return depth>step.depth
  return step.undoable&&step.others.every(t=>sharedStep(g,t.id)===step&&g.undo[t.id].length===t.depth&&
    g.players[t.id].lock===(t.before?.lock??t.lock))
}
function restoreAssists(g,id){
  const step=sharedStep(g,id)
  if(step?.owner!==id||step.depth!==g.undo[id].length)return
  for(const t of step.others){
    if(t.before)g.players[t.id]={...t.before,rev:g.players[t.id].rev+1}
  }
  g.assists.splice(g.assists.indexOf(step),1)
}

;
// core/impact




// pos links to an inbound packet for the live breakdown. Keep a small source
// label on settled hits too, so older rounds don't need the original queue.
function hitRecord(m,pos,value,blocked=0,pet=0,buffered=0,wuppy=0){
  const hit={id:m.from,pos,value,blocked}
  if(m.card!=null)hit.card=m.card
  if(m.round!=null)hit.round=m.round
  if(m.orb)hit.orb=m.orb
  if(m.gear)hit.gear=m.gear
  if(m.foul)hit.foul=true
  if(m.times>1)hit.times=m.times
  if(wuppy)hit.wuppy=wuppy
  if(pet)hit.pet=pet
  if(buffered)hit.buffered=buffered
  return hit
}

// Read-only resolution used for both the combat preview and the authoritative
// settlement. Effects of one simultaneous knockout cannot cancel another hit.
function impact(g,p,inbound,shield,penalty,packetDamage){
  const {kit:k}=p,r=k.round,w=k.powers,o=k.counters
  const stripped=inbound.some(m=>m.strip)
  // Ally aid arrives after combatEnd checks the owner's own remaining guard.
  const passive=passiveGuard(p)+(p.lock?0:k.plated)
  const extra=!p.lock&&!p.guard&&!passive&&p.trip?.items?.includes('FAKE_ORICHALCUM')?3:0
  shield=stripped?0:shield+(passive+extra)*(r.doubleGuard?2:1)
  const result={shield,penalty,damage:0,poison:0,lose:0,pet:0,wuppy:0,blocked:0,buffered:0,bufferedDirect:0,
    direct:p.passiveLoss??handLoss(g,p),blockedHits:0,stacks:p.venom,doom:k.doom,buffer:k.buffer,
    power:0,stun:0,amplify:0,hits:[],effects:[],sources:new Set()}
  let left=shield,pet=k.osty,wuppy=k.wuppy||0,poisonRate=k.counters.toxin||0,execute=null
  let burstDamage=0
  const cap=g.rules.cap?Math.ceil(p.max*g.rules.cap/100):Infinity
  const available=Math.min(p.hp,cap)
  result.lossInstances=0
  const catalyst=id=>g.players[id]?.kit?.powers?.触媒||0
  if(p.venom&&p.poisoner!=null)poisonRate=Math.max(poisonRate,catalyst(p.poisoner))
  const events=result.effects
  const protectedByAlly=g.players.some(q=>q.team===p.team&&q.hp>0&&q.id!==p.id&&q.kit?.powers?.肉盾)
  const groups=inbound.filter(m=>m.teamMult)
  // One block budget per opponent, never per hit or per card. Only the
  // original pool can carry forward or pay for end-of-turn status damage.
  const split=g.rules.focusGuard&&['trio','chaos'].includes(g.rules.format)&&shield>0?new Map():null
  const blockHit=(val,source)=>{
    const separate=split&&source!=null&&source!==p.id
    const budget=separate?split.get(source)??shield:left
    const absorbed=Math.min(budget,val)
    if(separate)split.set(source,budget-absorbed)
    left=Math.max(0,left-absorbed)
    result.blocked+=absorbed
    return val-absorbed
  }
  for(const [pos,m] of inbound.entries()){
    if(m.gift||m.aid)continue
    const from=g.players[m.from]
    if(m.poison)result.stacks+=m.poison
    if(m.doom)result.doom+=m.doom
    if(m.direct)result.direct+=k.intangible?1:m.direct
    if(m.poison)poisonRate=Math.max(poisonRate,m.catalyst||0,catalyst(m.from))
    // An immediate tick spends one stack before the next packet. The
    // ordinary end-of-round tick spends its own stack in receiveImpact.
    if(m.burst){
      const tick=Math.min(24,result.stacks)
      burstDamage+=tick
      result.stacks=Math.max(0,tick-1)
    }
    if(m.execute&&p.hp<=m.execute)execute??='execute'
    if(m.immediateDoom&&result.doom>=p.hp)execute??='doom'
    result.power+=(m.giftStrength||0)-(m.counterDone?0:m.strDown||0)
    result.stun+=m.stun||0
    result.amplify=Math.max(result.amplify,m.amplify||0)
    const n=m.times||1
    let per=packetDamage(p,m)/n
    if(!per)continue
    if(r.colossus&&from?.vulnerable)per*=.5
    if(protectedByAlly)per*=.5
    if(w.肉盾)per*=1.5
    if(groups.length&&isAttackPacket(g,m)){
      for(const mark of groups){
        // Relay can collect hits from two rounds in a single defense.
        if(mark.from===m.from||mark.round!==m.round||mark.to!==m.to||
          g.players[mark.from].team!==from.team)continue
        per*=mark.teamMult
      }
    }
    per=capDamage(k.intangible?1:per)
    if(!per)continue
    const value=per*n
    result.damage+=value
    const beforePet=pet,beforeWuppy=wuppy
    let dealt=0,blocked=0,coated=0
    for(let j=0;j<n;j++){
      const damage=blockHit(per,m.from)
      const intercepted=m.pure?0:Math.min(wuppy,damage)
      wuppy-=intercepted;result.wuppy+=intercepted
      const absorb=m.pure?0:Math.min(pet,damage-intercepted)
      pet-=absorb;result.pet+=absorb
      let net=damage-intercepted-absorb
      if(net&&result.buffer>0){result.buffer--;net=0}
      if(net&&result.lose+dealt<available)result.lossInstances++
      blocked+=per-damage
      if(net&&m.coat)coated+=m.coat
      if(net&&o.suddenDeath&&isAttackPacket(g,m))execute??='suddenDeath'
      dealt+=net
    }
    const byPet=beforePet-pet,byWuppy=beforeWuppy-wuppy
    const buffered=value-dealt-blocked-byPet-byWuppy
    result.buffered+=buffered
    const hit=hitRecord(m,pos,value,blocked,byPet,buffered,byWuppy)
    if(coated){
      result.stacks+=coated;hit.coated=coated
      poisonRate=Math.max(poisonRate,m.catalyst||0,catalyst(m.from))
    }
    result.hits.push(hit)
    // Overkill and damage prevented by the round cap never count as health
    // removed by this hit. A blocked attack cannot take another card's kill.
    const actual=Math.min(dealt,Math.max(0,available-result.lose))
    result.lose+=dealt
    if(!m.pure){
      result.sources.add(m.from)
      // 幽冥之界 counts the attack's damage before guard, even on full blocks.
      if(m.nether){hit.nether=value*m.nether;result.doom+=hit.nether}
      // The card and each Reaper Form apply their own Doom, all based on
      // actual lost HP. Boolean markers from older saves still count once.
      if(m.doomOnHit)result.doom+=actual*Number(m.doomOnHit)
      const returned=(r.mirror?blocked:0)+n*((r.barrier||0)+(o.thornAura||0))
      if(returned)events.push({kind:'reflect',id:m.from,n:returned})
    }
    if(m.kill&&actual&&Math.min(cap,result.lose)>=p.hp)events.push({kind:'onKill',id:m.from,data:m.kill})
    if(m.stretch&&actual)events.push({kind:'stretch',id:m.from,n:actual})
    if(m.lifeBlock&&actual)events.push({kind:'guard',id:m.from,n:actual})
    if(m.splash&&actual)events.push({kind:'burst',id:m.from,n:actual})
  }
  if(result.pet&&w.亡灵精通)events.push({kind:'retaliate',id:p.id,n:result.pet})
  result.stacks=Math.min(24,result.stacks)
  result.poison=result.stacks*Math.min(4,1+poisonRate)+burstDamage
  if(k.intangible&&result.poison)result.poison=1
  // Poison ticks bypass guard, including plated and allied guard. Burdens
  // still use the remaining guard. Both keep their buffer and cap rules.
  let residual=result.poison+blockHit(penalty)
  if(residual&&result.buffer){result.buffer--;result.buffered+=residual;residual=0}
  if(residual&&result.lose<available)result.lossInstances++
  // Record this stage before direct loss, execution and remaining HP can
  // change the final total. Later rounds can also change maximum health.
  result.capLimit=g.rules.cap?cap:0
  result.capSaved=Math.max(0,result.lose+residual-cap)
  result.credit=Math.min(cap,result.lose+(residual?result.poison:0))
  result.lose=Math.min(cap,result.lose+residual)
  if(result.direct&&result.buffer){
    result.buffer--
    result.bufferedDirect=result.direct
    result.buffered+=result.direct
    result.direct=0
  }
  if(result.direct&&result.lose<p.hp)result.lossInstances++
  result.lose=Math.min(p.hp,result.lose+result.direct)
  if(execute||result.doom>0&&result.doom>=p.hp-result.lose){
    result.executed=result.lose<p.hp
    // This is the remaining life removed by the trigger, not another hit.
    if(result.executed)result.execution={cause:execute||'doom',loss:p.hp-result.lose}
    result.lose=p.hp
  }
  result.extraBlocked=Math.max(0,result.blocked-shield)
  result.left=left
  result.toxin=poisonRate
  return result
}
function capDamage(n){return Math.min(9999,Math.max(0,Math.floor(n)))}
function receiveImpact(p,x){
  const k=p.kit
  k.osty-=x.pet
  if(x.wuppy)k.wuppy-=x.wuppy
  k.buffer=x.buffer
  k.doom=x.doom
  if(x.stun)k.next.stun=x.stun
  if(x.amplify)k.amplify=x.amplify+1
  p.power+=x.power
  p.venom=Math.max(0,x.stacks-1)
  k.counters.toxin=p.venom?x.toxin:0
}
function rewardShowOff(source,{id,gain}){
  // The card normally exhausts, but removing Exhaust and recovering spent
  // cards can both move it before the shot lands. Keep combat tags in play
  // and carry just the permanent growth to the next bout.
  const grow=key=>key.replace(/^SHOW_OFF(?:@(\d+))?/,(_,n)=>'SHOW_OFF@'+Math.min(9990,Number(n||0)+gain))
  const base=withoutGem(id)
  const deckIndex=source.deck.indexOf(base)
  if(deckIndex>=0){
    source.deck=source.deck.slice()
    source.deck[deckIndex]=grow(base)
  }
  const zones=[source.spent,source.bin,source.pile,source.hand]
  for(const match of [key=>key===id,key=>withoutGem(key)===base]){
    for(const zone of zones){
      const i=zone.findIndex(match)
      if(i>=0){zone[i]=grow(zone[i]);return}
    }
  }
}
function impactRewards(g,owner,x,reflect,points,scoring){
  const harmful=(source,target,n)=>{
    if(!target.hp||!n)return
    reflect.set(target.id,(reflect.get(target.id)||0)+n)
    scoring?.credit(source,target,n)
    source.stats.damage+=n
    points[source.team]+=n
  }
  for(const e of x.effects){
    const source=g.players[e.id],k=source.kit
    if(e.kind==='reflect')harmful(owner,source,e.n)
    if(e.kind==='stretch')k.stretch+=e.n
    if(e.kind==='guard')k.next.guard=(k.next.guard||0)+e.n
    if(e.kind==='retaliate')for(const q of g.players)if(q.team!==owner.team)harmful(owner,q,e.n)
    if(e.kind==='burst')for(const q of g.players)if(q.team===owner.team&&q.id!==owner.id||q.id!==owner.id&&q.team!==source.team&&q.team!==owner.team)harmful(source,q,e.n)
    if(e.kind==='onKill'&&owner.hp===0){
      const z=e.data
      if(z.heal&&source.hp){source.max+=z.heal;source.hp+=z.heal}
      if(z.star)k.stars+=z.star
      for(const entry of z.tricks||[])rewardShowOff(source,entry)
      if(z.trick)k.counters.trickBonus=(k.counters.trickBonus||0)+z.trick
      if(z.energy)source.next+=z.energy
      if(z.coins)k.gold+=z.coins
      if(z.reward){
        const hasPartner=g.players.some(p=>p.id!==source.id&&p.team===source.team&&p.hp>0)
        const pool=g.catalog.schools[source.school].pool.filter(id=>hasPartner||!g.catalog.cards[id].multi)
        if(pool.length)k.next.gift=pool[k.rng%pool.length]
      }
      if(z.blast)for(const q of g.players)if(q.team!==source.team&&q.id!==owner.id)harmful(source,q,z.blast)
    }
  }
}

;
// core/engine











// Each deck owns its random stream. Opponents' network timing cannot change a draw.
function random(r) {
  let a = r.seed = (r.seed + 0x6D2B79F5) >>> 0
  a = Math.imul(a ^ (a >>> 15), a | 1)
  a ^= a + Math.imul(a ^ (a >>> 7), a | 61)
  return ((a ^ (a >>> 14)) >>> 0) / 4294967296
}
function shuffled(list,r) {
  let copy=list.slice()
  for (let j=copy.length-1;j>0;j--) {
    const i=Math.floor(random(r)*(j+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
// A separate, reproducible draw for the whole match, including later bouts.
// It neither consumes a deck roll nor depends on who is human or connected.
function botStyle(g,p){
  return shuffled(['rush','counter','growth','control','attrition'],{seed:g.seed^0x7163ad59})[p.id]
}
function check(ok, msg) { if(!ok) throw new Error(msg) }
function note(game,text,seq) {
  game.log.push({round:game.round,text,...(seq?{seq}:{}),...(game.series?{bout:game.series.bout}:{})})
  if(game.log.length>100) game.log.shift()
}
function hpLoss(g) {return Math.max(0,2*(g.round-9))}
function enemies(g,p){return g.players.filter(t=>t.team!==p.team&&t.hp>0)}
function allies(g,p){return g.players.filter(t=>t.team===p.team&&t.id!==p.id&&t.hp>0)}
function isActive(g,p) {
  return !!p && g.phase!=='done' && !p.lock && (g.phase==='break'||p.hp>0) && (g.phase!=='play'||g.active===null||g.active===p.id)
}
function botStandingBy(g,p){
  return g.phase==='play'&&g.active===null&&p.bot&&isActive(g,p)&&
    p.rev!=null&&g.waitingBots?.[p.id]===p.rev&&
    (!g.duoWait?.[p.id]||g.duoWait[p.id].signal===duoSignal(g,p))
}
// Revisit held cards only after a visible change. Hidden enemy plays in Echo
// cannot wake a partner and an idle room does not poll the search every tick.
function duoSignal(g,p){
  if(!p.hand.length)return ''
  const mate=allies(g,p)[0]
  const signal=[mate?.rev,mate?.lock,g.focus?.[p.team]]
  if(g.rules.mode==='clash')for(const t of enemies(g,p))signal.push(t.played.length,t.guard,t.moves.length,t.lock)
  return signal.join('/')
}
function waitingForLead(g,p){
  const wait=g.duoWait?.[p.id]
  return !!wait?.lead&&isActive(g,p)&&wait.rev===p.rev&&wait.signal===duoSignal(g,p)
}
function targets(g,p,card) {
  const special=actualTargets(g,p,card)
  if(special)return special
  if(card.target==='enemy')return enemies(g,p)
  if(card.target==='ally') {
    const others=allies(g,p)
    if(others.length)return others
  }
  return [p]
}
function reason(g,p,c) {
  if(!isActive(g,p)||g.phase!=='play')return '现在不能出牌'
  if(!c)return '这张牌已经离手'
  if(p.owing)return '先选择需要弃掉的手牌'
  if(c.unplayable)return '此牌不能打出'
  if(p.kit){
    const error=combatReason(g,p,c)
    if(error)return error
  }
  if(p.played.length>=g.rules.limit)return '已到出牌上限'
  if(p.energy<cardExpense(p,c))return '能量不足'
  if(p.hp<=(c.pay||0))return '生命不足，不能燃血'
  return ''
}
function draw(p,n) {
  while(n-->0 && p.hand.length<10){
    if(!p.pile.length){
      if(!p.bin.length)break
      p.pile=shuffled(p.bin,p)
      p.bin=[]
    }
    p.hand.push(p.pile.pop())
  }
}
function makeDraft(p,build,pack,rules) {
  if(build==='quick')return []
  const cards=pack.cards
  const side=formats[rules.format].teams.filter(t=>t===p.team).length
  const available=list=>list.filter(id=>!cards[id].unplayable&&(!cards[id].multi||side>1))
    .map(id=>rules.upgraded&&pack.handbook?cards[id].upgrade:id)
  const full=pack.handbook&&rules.sandbox&&build==='open'
  const own=available(full?pack.schools[p.school].library:family(p.school,pack)),neutral=available(full?pack.sandboxNeutral:pack.neutral)
  if(build==='open')return own.concat(neutral)
  const choose=(list,n)=>{
    const choices=[]
    while(choices.length<n)choices.push(...shuffled(list.length?list:own,p))
    return choices.slice(0,n)
  }
  if(build==='sealed')return shuffled([...choose(own,neutral.length?20:30),...choose(neutral,neutral.length?10:0)],p)
  const groups=[]
  for(let j=0;j<10;j++){
    // Keep attack and defense in the offer even for an unlucky roll.
    const two=shuffled(own,p)
    const off=two.find(id=>cards[id].hit||cards[id].venom)??two[0]
    const def=two.find(id=>id!==off&&(cards[id].guard||cards[id].aid))??two.find(id=>id!==off)??off
    const third=shuffled(neutral,p)[0]??two.find(id=>id!==off&&id!==def)??off
    groups.push(shuffled([off,def,third],p))
  }
  return groups
}
function newFighter(rules,pack,c,id,school,seed){
  const {schools}=pack,teams=formats[rules.format].teams
  const boss=id===0&&['siege','raid'].includes(rules.format)
  const base=baseHp(rules,pack,school)
  const bonus=boss?soloBonus(rules,pack,school):null
  const max=bonus?Math.round(base*bonus.mult):base
  const p={id,name:c.name||seatName(id),team:teams[id],level:c.level??1,bot:!!c.bot,school,boss,
    seed:(seed+Math.imul(id+1,0x9E3779B9))>>>0,hp:max,max,guard:0,energy:0,
    venom:0,weak:0,vulnerable:0,frail:0,dex:bonus?.dex||0,thorns:0,power:bonus?.power||0,charge:0,soul:0,next:0,
    trait:schools[school].trait,owing:0,
    paid:false,struck:false,lock:rules.build==='quick',
    deck:rules.build==='quick'?startingDeck(rules,pack,school):[],pile:[],hand:[],bin:[],spent:[],
    played:[],moves:[],incoming:[],choices:[],relics:[],picks:[],rev:0,
    stats:{damage:0,blocked:0,healed:0,played:0}}
  if(pack.handbook){
    p.kit=heroState(schools[school].role,p.seed)
    if(rules.journey)startJourney(p)
  }
  return p
}
function newGame(config={}, seats=[], seed=Date.now(),pack=demo) {
  const rules=normalizeRules(config), teams=formats[rules.format].teams
  if(!pack.handbook){rules.journey=0;rules.reserve=false}
  if(!pack.handbook||rules.build!=='open')rules.sandbox=false
  const {schools}=pack
  const g={seed:seed>>>0,matchId:String(seed),rules,round:0,active:null,phase:'pick',epoch:0,
    players:[],order:[],log:[],result:null,undo:teams.map(()=>[]),history:[],last:null,focus:{}}
  if(pack!==demo)g.catalog=pack
  const rng={seed:g.seed}
  const pool=shuffled(schools.map((_,i)=>i),rng)
  const selected=seats.map(s=>s?.school)
  for(const id of teams.keys()){
    const c=seats[id]??{}
    const school=Number.isInteger(c.school)&&schools[c.school]?c.school:
      pool.find(s=>!selected.includes(s))??pool[Math.floor(random(rng)*pool.length)]
    selected[id]=school
    const p=newFighter(rules,pack,c,id,school,seed)
    p.offers=makeDraft(p,rules.build,pack,rules)
    g.players.push(p)
  }
  // Interleave the two teams in the alternating format.
  const order=teams.length===4&&rules.format==='duo'?[0,2,1,3]:teams.map((_,i)=>i)
  const first=Math.floor(random(rng)*teams.length)
  g.order=order.slice(first).concat(order.slice(0,first))
  // In a 1vN relay, split the larger team's turns around the solo player.
  // No team gets an entire opening volley before the other can respond.
  if(rules.mode==='relay'&&g.players[0].boss){
    g.order=shuffled(order.slice(1),rng)
    g.order.splice(1,0,0)
  }
  if(rules.scoreGoal)beginSeries(g)
  if(rules.build==='quick')start(g)
  return g
}
function nextBout(g){
  const s=g.series,pack=gamePack(g)
  g.journeyCount=g.history.findLast(f=>f.stop)?.stop.number||0
  s.rounds+=g.round
  s.bout++
  const seed=(g.seed^Math.imul(s.bout,0x9e3779b1))>>>0
  g.players=g.players.map(old=>carryFighter(newFighter(g.rules,pack,old,old.id,old.school,seed),old,g.round))
  // Free-for-all relay seats keep the same cycle for the whole match.
  if(!relayBrawl(g)){
    const fixed=g.rules.mode==='relay'&&g.players[0].boss
    if(fixed)g.order.splice(1,1)
    g.order.push(g.order.shift())
    if(fixed)g.order.splice(1,0,0)
  }
  g.round=0;g.last=null;g.focus={};g.undo=g.players.map(()=>[])
  delete g.practice;delete g.rehearsal;delete g.venomShares
  start(g)
}
function start(g){
  // Keep the same starting side and interleaving, including the boss's
  // second slot. In a mixed relay team the humans can support their bots
  // before the bots' turns, without reopening a turn that already resolved.
  if(g.rules.mode==='relay'){
    const sides=new Map()
    for(const id of g.order){
      const team=g.players[id].team
      if(!sides.has(team))sides.set(team,[])
      sides.get(team).push(id)
    }
    for(const ids of sides.values())ids.sort((a,b)=>Number(g.players[a].bot)-Number(g.players[b].bot))
    g.order=g.order.map(id=>sides.get(g.players[id].team).shift())
  }
  const curses=g.rules.curses&&g.catalog?.curses?shuffled(g.catalog.curses,{seed:g.seed}).slice(0,g.rules.curses):[]
  for(const p of g.players){
    const cards=gamePack(g).cards
    if(!(g.series?.bout>1)){
      p.deck=draftDeck(g.rules,gamePack(g),p)
      p.deck.push(...curses)
    }
    p.pile=shuffled(p.deck,p).sort((a,b)=>Number(!!cards[a].innate)-Number(!!cards[b].innate))
    p.offers=[];p.picks=[]
  }
  note(g,'牌组就绪，战斗开始。')
  beginRound(g)
}
function beginRound(g){
  g.round++;g.phase='play';g.epoch++
  delete g.waitingBots
  delete g.duoWait
  // Preserve the turn cycle, including in resumed games. Reordering at a
  // round boundary lets an opponent attack twice between two defenses.
  g.active=g.rules.mode==='relay'?g.order.find(id=>g.players[id].hp>0):null
  for(const p of g.players){
    if(p.hp<=0)continue
    const bonus=p.boss?(g.players.length-2):0
    p.lock=false;p.struck=false;p.paid=false;p.moves=[];p.played=[]
    p.carriedGuard=p.guard
    if(g.round===1&&g.active!==null&&p.id!==g.active)p.guard+=secondGuard(g.rules,gamePack(g),p.boss,g.order.indexOf(p.id))
    p.thorns=p.relics.includes('briar')?3:0
    if(p.relics.includes('shroud'))p.guard+=4
    if(p.relics.includes('core')){
      p.venom=Math.max(0,p.venom-2)
      heal(p,3)
    }
    p.energy=g.rules.energy+bonus+p.next-Number(g.round===1&&p.id===g.active)
    if(p.trip)travelOpening(g,p)
    p.next=0
    if(p.trait==='charge')p.charge=Math.min(6,p.charge+1)
    if(p.trait==='soul')p.soul=Math.min(6,p.soul+1)
    const base=g.rules.draw+bonus+Number(p.trait==='draw')+Number(p.relics.includes('lens'))
    if(p.kit)combatStart(g,p,base)
    else draw(p,base)
    p.startGuard=p.guard-p.carriedGuard-p.played.reduce((n,a)=>n+(a.guard||0),0)
  }
  startTeamRound(g)
}
function heal(p,n){
  const amount=Math.min(n,p.max-p.hp)
  p.hp+=amount
  p.stats.healed+=amount
}

// Compute a card on the live board. This is shared by the preview, AI and referee.
function effect(g,p,c,t=p) {
  if(p.kit)return combatEffect(g,p,c,t)
  let hit=c.hit||0, guard=c.guard||0, heal=c.heal||0, energy=c.energy||0
  switch(c.mod){
    case 'rage':hit+=2*Math.floor((p.max-p.hp)/12);break
    case 'toxic':if(t.venom||p.moves.some(a=>a.to===t.id&&a.poison))hit+=5;break
    case 'chain':hit+=(c.growth??3)*p.played.length;break
    case 'dance':guard+=(c.growth??3)*p.played.length;break
    case 'zap':hit+=3*p.charge;break
    case 'field':hit+=p.charge;break
    case 'flux':guard+=p.charge;break
    case 'recycle':energy+=Math.floor(p.charge/2);break
    case 'reap':hit+=2*p.soul;heal+=p.soul;break
    case 'spirit':hit+=p.soul;break
    case 'bash':hit+=Math.min(10,Math.floor(p.guard/2));break
  }
  if(c.hit){
    if(c.soloHit&&enemies(g,p).length===1)hit+=c.soloHit
    hit+=p.power
    if(p.relics.includes('whet')&&!p.struck)hit+=4
    if(weakAtLaunch(g,p))hit=Math.floor(hit*.75)
    hit*=c.times||1
  }
  if(guard){guard+=p.dex||0;if(p.frail)guard=Math.floor(guard*.75)}
  if(c.pay&&!p.paid&&p.trait==='blood')energy++
  if(p.played.length===2&&p.relics.includes('wing'))energy++
  if(p.played.length===3&&p.relics.includes('lens'))heal+=3
  const count=(c.draw||0)+Number(p.played.length===2&&p.trait==='combo')
  const exposed=!!c.hit&&p.moves.some(m=>m.to===t.id&&m.vulnerable)
  return {hit,guard,heal,energy,count,exposed}
}

// A move only replaces the acting player's record. Other players see no hidden
// draw order. Targeted effects are carried by packets until everyone commits.
function afterCard(g,player,index,target,noDraw=false) {
  if(player.kit)return combatPlay(g,player,index,target,noDraw)
  const key=player.hand[index], c=gamePack(g).cards[key]
  const p={...player,hand:player.hand.slice(),stats:{...player.stats},
    moves:player.moves.slice(),played:player.played.slice()}
  const v=effect(g,p,c,target)
  p.hand.splice(index,1)
  p.energy+=v.energy-c.cost
  if(c.pay){p.hp-=c.pay;p.paid=true}
  if(c.clean){p.venom=0;p.weak=0;p.frail=0;p.vulnerable=0}
  if(c.mod==='recycle'||c.mod==='zap')p.charge=0
  if(c.mod==='reap')p.soul=0
  p.charge=Math.min(6,p.charge+(c.charge||0))
  p.soul=Math.min(6,p.soul+(c.soul||0))
  const bonus=p.boss?soloBonus(g.rules):null
  p.power=Math.min(6+(bonus?.power||0),p.power+(c.power||0))
  p.dex=Math.min(6+(bonus?.dex||0),(p.dex||0)+(c.dex||0))
  p.guard+=v.guard
  p.next+=c.next||0
  p.thorns+=c.thorns||0
  heal(p,v.heal)
  if(c.hit)p.struck=true
  if(c.aid&&target.id===p.id)p.guard+=c.aid
  const source={from:p.id,card:key,step:p.played.length,round:g.round}
  if(c.target==='ally'&&target.id!==p.id)p.moves.push({...source,to:target.id,aid:c.aid})
  if(c.target==='enemy'||c.all){
    for(const t of c.all?enemies(g,p):[target]){
      const visible=g.rules.mode==='echo'?g.undo[t.id][0]||t:t
      const hit=c.all&&c.mod==='toxic'?effect(g,player,c,visible).hit:v.hit
      const m={...source,to:t.id,dmg:hit,times:c.times||1,poison:c.venom||0,
        weak:Number(c.weak||0),frail:c.frail||0,vulnerable:c.vulnerable||0}
      if(c.hit){
        m.attack=true
        if(weakAtLaunch(g,p))m.weakened=true
        if(player.moves.some(x=>x.to===t.id&&x.vulnerable))m.exposed=true
      }
      p.moves.push(m)
    }
  }
  const play={key,to:target.id,cost:c.cost}
  if(p.guard!==player.guard)play.guard=p.guard-player.guard
  if(p.power!==player.power)play.power=p.power-player.power
  if(v.energy)play.gain=v.energy
  p.played.push(play)
  p.stats.played++
  if(v.count&&!noDraw){
    p.pile=p.pile.slice()
    draw(p,v.count)
  }
  p.owing=Math.min(p.hand.length,c.discard||0)
  return p
}

function packetDamage(p,m) {
  const n=m.times||1
  if(!m.dmg)return 0
  if(m.pure||!(m.exposed||p.vulnerable))return m.dmg
  return Math.floor(m.dmg/n*((p.kit?.amplify?2:1.5)+(m.severity||0)/100))*n
}
// Only delayed attacks wait for the current defense step to age debuffs.
// No prediction of future cleanse cards or unrevealed plays is needed.
function plannedDamage(g,target,m) {
  if(g.rules.mode!=='echo')return packetDamage(target,m)
  const state=g.projection?.[target.id]?.nextStatus
  if(state)return packetDamage(state,m)
  return packetDamage({vulnerable:landingVulnerability(g,target),kit:target.kit},m)
}
function burden(g,p){
  const cards=gamePack(g).cards
  return p.hand.reduce((sum,key)=>sum+(cards[key].burden||0),0)
}
// Move each attack once, including effects attached to that attack. Standalone
// poison, curses, skills and passive damage stay with the original recipient.
function interceptHits(g,queues,m){
  const target=queues[m.to],defender=queues[m.from]
  if(target===defender)return
  target.incoming=target.incoming.filter(hit=>{
    if(hit.redirected!=null||!isAttackPacket(g,hit))return true
    defender.incoming.push({...hit,redirected:m.to,to:m.from})
    return false
  })
}
// Incoming hits, poison, reflection and fatigue are evaluated before checking
// teams. This prevents the first seat in an array winning simultaneous KOs.
// Only unresolved attacks and effects depend on a living source. Status
// already applied to a fighter keeps its own duration and attribution.
function livePackets(g,packets){
  return packets.filter(m=>g.players[m.from]?.hp!==0&&g.players[m.to]?.hp!==0)
}
function cancelFallen(g){
  if(!g.players.some(p=>!p.hp))return
  for(const p of g.players){
    p.incoming=livePackets(g,p.incoming)
    if(!p.hp){
      p.moves=[]
      if(p.kit)p.kit.stuck=[]
    }
  }
}
function preview(g,p,detailed=false) {
  const actors=g.active==null?g.players:[g.players[g.active]]
  const stats=turnStats(actors.filter(q=>q.hp))
  const queues=g.players.map(q=>({incoming:livePackets(g,q.incoming)})),intercepts=[],next=[]
  for(const q of g.players){
    if(!q.hp)continue
    // An unlocked ally has not emitted their passive orb packets yet.
    if(q.team===p.team&&q.id!==p.id&&(g.active==null||g.active===q.id)){
      const aid=pendingFrostAid(q)
      if(aid)queues[p.id].incoming.push({from:q.id,to:p.id,aid,gift:{},orb:'frost',round:g.round})
    }
    for(const m of q.moves){
      if(m.gift?.intercept)intercepts.push(m)
      if(m.aid||m.gift||g.rules.mode==='clash')queues[m.to].incoming.push(m)
      else if(m.to===p.id)next.push(teamAttack(g,turnAttack(g,m,stats,g.rules.mode==='echo')))
    }
  }
  for(const m of intercepts)interceptHits(g,queues,m)
  const inbound=queues[p.id].incoming.map(m=>teamAttack(g,turnAttack(g,m,stats)))
  const penalty=p.burden??(p.hand?burden(g,p):0)
  const shield=inbound.reduce((s,m)=>s+(m.applied?0:m.aid||0),p.guard+turnBlock(p,stats))
  if(p.kit){
    const a=impact(g,p,inbound,shield,penalty,packetDamage)
    if(detailed===true)return {...a,inbound,next}
    return {inbound,next,damage:a.damage+a.direct+penalty,poison:a.poison,shield:a.shield,hits:a.hits,blocked:a.blocked,
      capLimit:a.capLimit,capSaved:a.capSaved,extraBlocked:a.extraBlocked,buffered:a.buffered,bufferedDirect:a.bufferedDirect,
      lose:a.lose,penalty,pet:a.pet,wuppy:a.wuppy,direct:a.direct,doom:a.doom,executed:a.executed,execution:a.execution}
  }
  const poison=Math.min(24,inbound.reduce((s,m)=>s+(m.poison||0),p.venom))
  const damage=inbound.reduce((s,m)=>s+packetDamage(p,m),penalty)
  const limit=cap(g,p),blocked=Math.min(shield,damage),net=damage-blocked+poison
  const lose=Math.min(p.hp,net,limit)
  return {inbound,next,damage,poison,shield,blocked,lose,penalty,capLimit:g.rules.cap?limit:0,capSaved:Math.max(0,net-limit)}
}
function cap(g,p){
  return g.rules.cap?Math.ceil(p.max*g.rules.cap/100):Infinity
}
function claim(g,record,amount,points){
  const t=g.players[record.id]
  // A fully blocked hit must not take credit for another player's poison.
  const net=h=>h.value-h.blocked-(h.pet||0)-(h.wuppy||0)-(h.buffered||0)
  const dmg=record.hits.reduce((s,h)=>s+net(h),0)
  let count=Math.min(amount,dmg)
  for(let i=0,left=dmg;i<record.hits.length;i++){
    const {id}=record.hits[i],value=net(record.hits[i])
    const part=left?Math.round(count*value/left):0
    if(g.players[id].team!==t.team){
      g.players[id].stats.damage+=part
      points[g.players[id].team]+=part
    }
    count-=part;left-=value
  }
  if(amount>dmg&&t.poisoner!=null){
    const owner=g.players[t.poisoner]
    owner.stats.damage+=amount-dmg
    points[owner.team]+=amount-dmg
  }
}
function releaseAtSettlement(p,target,hits,order=Infinity,bonus=0){
  const k=p.kit,before=k.arrows
  dislodge(k,target,hits,order)
  if(before===k.arrows)return
  const energy=(k.arrows-before)*(k.powers['呀！']||0)+bonus
  if(!energy)return
  // In relay the archer may still have an action this round.
  if(p.lock)p.next+=energy
  else p.energy+=energy
}
// An immediate counter is scoped to its source. Retain the original card
// text for the battle log, but never deliver its stat loss a second time.
function committedPacket(m){
  return m.weak||m.strDown||m.sap?{...m,counterDone:true}:m
}
function remainingWeak(p,delta){
  // One layer covers the whole wave. With no attack, the new layers
  // start next time. Stacking on an existing layer extends the duration.
  return (delta?.weak||0)-Number(!!delta?.spentWeak&&!p.weak)
}
function resolve(g,actors,project=false) {
  const {cards}=gamePack(g)
  cancelFallen(g) // Also discard stale packets in saves from older clients.
  const contenders=[...new Set(g.players.filter(p=>p.hp>0).map(p=>p.team))]
  const frame={round:g.round,seq:g.history.length+1,events:[],by:actors.map(p=>p.id)}
  const scoring=scoringFrame(g,frame)
  const reflect=new Map()
  const points=g.players.map(()=>0)
  const mode=g.rules.mode
  if(g.catalog?.handbook)teamTriggers(g,actors)
  const stats=turnStats(actors)
  const current=m=>{
    const delta=stats[m.from]
    if((delta?.weak||delta?.sap)&&canWeaken(g,m)){
      if(delta.weak&&!m.weakened)delta.spentWeak=true
      if(delta.sap)delta.spentSap=true
    }
    return teamAttack(g,turnAttack(g,m,stats))
  }
  // Only the current defense sees temporary counters. Permanent strength
  // loss also updates attacks already chosen for the next Echo wave.
  for(const p of g.players)if(p.hp&&p.incoming.length)p.incoming=p.incoming.map(current)
  if(mode==='relay')for(const p of g.players){
    const delta=stats[p.id]
    if(!p.hp||!delta||actors.includes(p))continue
    p.weak=Math.min(24,p.weak+remainingWeak(p,delta))
    p.power=Math.max(-50,p.power-delta.strDown)
    // A temporary cut which has already met an older queued attack
    // cannot also weaken this player's next turn.
    if(!p.lock&&p.kit)relayStats(p,{...delta,power:delta.power-(delta.spentSap?0:delta.sap)})
  }
  for(const p of actors)p.guard+=turnBlock(p,stats,true)
  const packets=actors.flatMap(p=>p.moves.map(m=>committedPacket(
    mode==='echo'?teamAttack(g,turnAttack(g,m,stats,true)):current(m))))
  const awards=[]
  // A teammate's assistance arrives before that teammate's next defense check.
  for(const m of packets){
    const t=g.players[m.to]
    if(t.hp<=0)continue
    if(m.applied)continue
    if(m.gift){t.guard+=m.aid||0;deliverGift(g,t,m.gift)}
    else if(m.aid)t.guard+=m.aid
    else if(mode!=='echo')t.incoming.push(m)
  }
  for(const m of packets)if(m.gift?.intercept)interceptHits(g,g.players,m)
  // Relay clears the acting ally's moves before the next player acts.
  if(g.catalog?.handbook&&mode==='relay')for(const p of g.players){
    if(!p.hp||p.lock)continue
    for(const m of packets)if(m.dmg&&!m.pure&&m.from!==p.id&&g.players[m.from].team===p.team){
      const key='allyHits'+m.to
      p.kit.round[key]=(p.kit.round[key]||0)+(m.times||1)
    }
  }
  // Resolve the whole batch before changing anyone's HP or debuffs.
  // Colossus checks the attacker's vulnerability at the moment of impact.
  const impacts=actors.map(p=>{
    const penalty=burden(g,p)
    const x=p.kit?impact(g,p,p.incoming,p.guard,penalty,packetDamage):null
    return {p,penalty,x}
  })
  // Other players' hits count on landing, including fully blocked attacks.
  // Unmarked delayed packets from older saves still get their one credit.
  const archers=g.players.filter(p=>p.hp&&p.kit?.stuck.length)
  if(archers.length){
    const landed=impacts.flatMap(({p,x})=>x.hits.map(h=>p.incoming[h.pos]))
      .filter(m=>isAttackPacket(g,m)).sort((a,b)=>(a.hitOrder||0)-(b.hitOrder||0))
    for(const m of landed)for(const p of archers){
      if(m.from===p.id&&(mode==='clash'||m.arrowCredited))continue
      const bonus=m.from===p.id?cards[m.card]?.releaseEnergy:0
      releaseAtSettlement(p,m.to,m.times||1,m.hitOrder||0,bonus)
    }
  }
  for(const {p,penalty,x} of impacts){
    const hits=x?.hits||[], sources=x?.sources||new Set()
    let damage=0,weak=0,frail=0,vulnerable=0
    for(const [pos,m] of p.incoming.entries()){
      if(!x&&m.poison)p.venom=Math.min(24,p.venom+m.poison)
      if(m.poison||m.coat&&hits.some(h=>h.pos===pos&&h.coated))p.poisoner=m.from
      const value=packetDamage(p,m)
      if(!x&&value){
        hits.push(hitRecord(m,pos,value,Math.min(value,Math.max(0,p.guard-damage))))
        damage+=value;sources.add(m.from)
      }
      if(!m.counterDone)weak+=Number(m.weak||0)
      vulnerable+=m.vulnerable||0
      frail+=m.frail||0
    }
    weak+=remainingWeak(p,stats[p.id])
    for(const [key,applied] of Object.entries({weak,vulnerable,frail}))
      p[key]=Math.min(24,Math.max(0,(p[key]||0)-1)+applied)
    if(x)damage=x.damage
    const poison=x?.poison??p.venom
    const blocked=x?.blocked??Math.min(p.guard,damage+penalty)
    const lost=x?.lose??Math.min(p.hp,damage+poison+penalty-blocked,cap(g,p))
    const rec={id:p.id,hits,damage,poison,penalty,blocked,lost,reflect:0,fatigue:0,plays:p.played.slice(),hp:p.hp-lost}
    rec.shield=x?.shield??p.guard
    if(x?.extraBlocked)rec.extraBlocked=x.extraBlocked
    if(g.rules.cap){
      rec.capLimit=x?.capLimit??cap(g,p)
      rec.capSaved=x?.capSaved??Math.max(0,damage+poison+penalty-blocked-rec.capLimit)
    }
    if(x?.buffered)rec.buffered=x.buffered
    if(x?.bufferedDirect)rec.bufferedDirect=x.bufferedDirect
    if(x?.execution)rec.execution=x.execution
    if(p.kit?.round.drinks)rec.drinks=p.kit.round.drinks.slice()
    if(project)rec.inbound=p.incoming.concat(packets.filter(m=>m.to===p.id&&(m.gift||m.aid)))
    if(x){rec.pet=x.pet;rec.wuppy=x.wuppy;rec.doom=x.doom;rec.executed=!!x.executed;rec.direct=x.direct;awards.push([p,x])}
    frame.events.push(rec)
    scoring.record(p,rec)
    claim(g,rec,x?.credit??Math.min(Math.max(0,damage-blocked)+poison,cap(g,p)),points)
    if(p.thorns)for(const source of sources){
      reflect.set(source,(reflect.get(source)||0)+p.thorns)
      scoring.credit(p,g.players[source],p.thorns)
      p.stats.damage+=p.thorns;points[p.team]+=p.thorns
    }
    p.stats.blocked+=blocked
    p.hp-=lost
    if(x)receiveImpact(p,x)
    else p.venom=Math.max(0,poison-2)
    p.thorns=0
    const retain=(p.trait==='retain'?5:0)+(p.relics.includes('tower')?8:0)
    const hold=mode==='echo'&&g.round===1||p.kit?.powers.壁垒||p.kit?.round.holdGuard
    p.guard=Math.min(x?.left??(p.guard-blocked),hold?Infinity:retain)
    rec.carried=p.guard
    p.incoming=[]
    p.moves=[]
    if(p.relics.includes('bell')&&p.energy>0)p.next++
    if(p.kit){
      const before=p.kit.round.exhausted||0
      if(x?.lossInstances>1)rec.lossInstances=x.lossInstances
      cycleHand(g,p,rec)
      const expired=(p.kit.round.exhausted||0)-before
      if(expired)for(const t of allies(g,p))t.kit.counters.teamExhaust=(t.kit.counters.teamExhaust||0)+expired
    }
    else{
      const used=p.played.map(a=>a.key)
      p.spent=p.spent.concat(used.filter(id=>cards[id].exile),p.hand.filter(id=>cards[id].ethereal))
      p.bin=p.bin.concat(p.hand.filter(id=>!cards[id].keep&&!cards[id].ethereal),used.filter(id=>!cards[id].exile))
      p.played=[];p.hand=p.hand.filter(id=>cards[id].keep)
    }
    if(stats[p.id]?.strDown)p.power=Math.max(-50,p.power-stats[p.id].strDown)
    rec.powerAfter=p.power
    p.energy=0
    g.undo[p.id]=[]
  }
  for(const [p,x] of awards)impactRewards(g,p,x,reflect,points,scoring)
  const eventFor=id=>{
    let e=frame.events.find(x=>x.id===id)
    if(!e){e={id,lost:0,reflect:0,fatigue:0,blocked:0,hp:g.players[id].hp,plays:[],hits:[]};frame.events.push(e)}
    return e
  }
  for(const [id,n] of reflect){
    const p=g.players[id]
    if(!p.hp)continue
    const rec=eventFor(id)
    rec.reflect=Math.min(p.hp,n)
    p.hp-=rec.reflect;rec.hp=p.hp
    // In relay a pending player can already have lost HP to a counterattack.
    if(rec.reflect)recordLifeLoss(p,!p.lock)
  }
  const next=mode==='relay'?g.order.find(i=>isWaiting(g.players[i])):undefined
  if(next===undefined&&hpLoss(g)){
    for(const p of g.players){
      if(p.hp===0)continue
      const rec=eventFor(p.id)
      rec.fatigue=Math.min(p.hp,hpLoss(g))
      p.hp-=rec.fatigue;rec.hp=p.hp
      if(rec.fatigue)recordLifeLoss(p,false)
    }
  }
  const scoredOut=scoring.finish()
  // Resolve simultaneous damage, reflection and fatigue before committing
  // future attacks. Relay may have queued a packet on a non-acting player.
  cancelFallen(g)
  if(mode==='echo'){
    const sent=livePackets(g,packets).filter(m=>!m.aid&&!m.gift)
    for(const m of sent)g.players[m.to].incoming.push(m)
    if(project)frame.sent=sent
  }
  if(project){
    return frame
  }
  for(const e of frame.events){
    const route=e.plays.map((a,i)=>{
      const c=cards[a.key]
      const to=c.all?'全体敌人':c.random?'随机敌人':c.team||c.choir?'施放方全体':a.to===e.id?'自身':g.players[a.to].name
      return (i+1)+'. '+c.name+' → '+to
    })
    note(g,g.players[e.id].name+' · '+(route.join(' / ')||'休整')+
      ' · 挡下 '+e.blocked+(e.pet?' · 奥斯提承受 '+e.pet:'')+(e.executed?' · 灾厄或处决触发':'')+' · 失去 '+(e.lost+e.reflect+e.fatigue)+' 生命'+(e.reflect?'（反震 '+e.reflect+'）':'')+
      (e.fatigue?'（疲劳 '+e.fatigue+'）':'')+(e.hp?'':' · 倒下'),frame.seq)
  }
  g.history.push(frame);g.last=frame
  settleJourney(g,frame,next===undefined,note)
  if(g.catalog?.handbook){
    let deaths=awards.filter(([p,x])=>x.pet&&!p.kit.osty).length
    for(const e of frame.events)if(!e.hp){
      deaths++
      for(const q of g.players)releaseAtSettlement(q,e.id,Infinity)
    }
    deathTriggers(g,actors,deaths)
  }
  for(const [team,id] of Object.entries(g.focus||{}))if(!g.players[id].hp)delete g.focus[team]
  const teams=new Set(g.players.filter(p=>p.hp>0).map(p=>p.team))
  if(scoredOut||teams.size<=1||(next===undefined&&g.round>=30)){
    for(const fighter of g.players){
      const counter=fighter.kit?.counters
      if(!counter?.labUpgrades)continue
      for(let i=0;i<counter.labUpgrades;i++){
        const valid=fighter.deck.flatMap((id,j)=>cards[id].upgrade!==id&&cards[id].code!=='凋萎'?[j]:[])
        if(!valid.length)break
        const j=valid[Math.floor(random(fighter)*valid.length)]
        fighter.deck=fighter.deck.slice()
        fighter.deck[j]=cards[fighter.deck[j]].upgrade
        note(g,fighter.name+' · 疯狂科学升级了'+cards[fighter.deck[j]].name)
      }
      delete counter.labUpgrades
    }
    if(g.series)return endBout(g)
    g.phase='done';g.active=null;g.epoch++
    let winner=teams.size===1?[...teams][0]:null
    if(teams.size===0){
      const best=Math.max(...contenders.map(t=>points[t]))
      const candidates=contenders.filter(t=>points[t]===best)
      if(candidates.length===1&&points[candidates[0]]>0)winner=candidates[0]
    }
    g.result={team:winner,tiebreak:teams.size===0?points:null,contenders}
    for(const p of g.players)if(p.hp&&p.kit?.role==='iron'){
      const before=p.hp
      heal(p,6)
      if(p.hp!==before)note(g,p.name+' · 燃烧之血在战后回复 '+(p.hp-before)+' 生命')
    }
    return
  }
  if(next!==undefined){g.active=next;g.epoch++;return}
  if(g.rules.boons&&(g.round===3||g.round===6)){
    g.phase='boon';g.epoch++;g.active=null
    for(const p of g.players){
      if(p.hp<=0)continue
      p.choices=shuffled(Object.keys(relics).filter(k=>!p.relics.includes(k)),p).slice(0,3)
      p.lock=!p.choices.length
    }
    if(!g.players.some(isWaiting))rewardOrBegin(g)
  }else rewardOrBegin(g)
}
const rewardRarities={
  2:['普通','普通','罕见'],4:['普通','罕见','罕见'],
  6:['普通','罕见','稀有'],8:['罕见','罕见','稀有']
}
function upcomingAutoStop(g){
  const interval=g.rules.journey
  if(!interval||!g.rules.autoRoad||!g.round)return
  const within=Math.ceil(g.round/interval),number=(g.journeyCount||0)+within
  if(within*interval>=30||(g.practice&&number===1))return
  return autoStop(g,number)
}
function visitOrBegin(g){
  if(g.rules.journey&&g.round%g.rules.journey===0){
    openJourney(g)
    if(g.players.some(isWaiting))return
    finishVisit(g,note)
  }
  beginRound(g)
}
function rewardOrBegin(g){
  const tiers=rewardRarities[g.round],pack=gamePack(g)
  if(!tiers||!g.rules.growth||!pack.handbook)return visitOrBegin(g)
  // Keep the previewed offer and its refresh button when both drafts coincide.
  if(g.rules.journey&&g.round%g.rules.journey===0&&upcomingAutoStop(g)?.kind==='draft')return visitOrBegin(g)
  g.phase='reward';g.epoch++;g.active=null
  for(const p of g.players){
    if(!p.hp)continue
    p.lock=false;p.choices=[];p.picks=[]
    // Skipping all rewards preserves the ordinary starting deck's draw stream.
    const rng={seed:(g.seed^Math.imul(p.id+1,0x7f4a7c15)^Math.imul(g.round+(g.series?.rounds||0),0x85ebca6b))>>>0}
    const team=allies(g,p).length>0
    const available=family(p.school,pack).filter(id=>{
      const c=pack.cards[id]
      return !c.unplayable&&(!c.multi||team)
    })
    for(const tier of tiers){
      const options=available.filter(id=>pack.cards[id].rarity===tier)
      if(!options.length)continue
      const id=options[Math.floor(random(rng)*options.length)]
      available.splice(available.indexOf(id),1)
      p.choices.push(g.rules.upgraded?pack.cards[id].upgrade:id)
    }
  }
}
function isWaiting(p){return p.hp>0&&!p.lock}
function offer(g,p){
  if(g.phase==='boon'||g.phase==='reward')return p.choices
  if(g.phase==='pick')return g.rules.build==='draft'?p.offers[p.picks.length]||[]:p.offers
  return []
}
function copyLimit(list){return Math.max(2,Math.ceil(10/list.length))}
function selectReserve(g,p,index){
  check(g.rules.reserve&&p.kit,'本局未开启留牌')
  check(!p.owing&&!hasChoice(p),'请先完成选牌')
  check(index===-1||canReserve(g,p,index),'这张牌不能留到下轮')
  const round={...p.kit.round}
  if(index===-1)delete round.reserve
  else round.reserve={index,id:p.hand[index]}
  p.kit={...p.kit,round}
}
function commitCombatTurn(g,p){
  if(p.kit)publishPlay(g,p,combatEnd(g,p),false)
  g.players[p.id].lock=true
  if(g.rules.mode==='relay')resolve(g,[g.players[p.id]])
  else if(!g.players.some(isWaiting))resolve(g,g.players.filter(q=>q.hp>0))
}
function doAction(g,id,a){
  const p=g.players[id]
  check(a&&p,'玩家不存在')
  check(a.rev===undefined||p.rev===a.rev,'画面已更新，请重试')
  if(a.type==='focus'){
    check(g.phase==='play'&&p.hp>0&&allies(g,p).length,'当前无法指挥队伍')
    check(a.to===null||enemies(g,p).some(t=>t.id===a.to),'请选择存活的敌人')
    g.focus??={}
    if(a.to===null)delete g.focus[p.team]
    else g.focus[p.team]=a.to
    p.rev++
    return
  }
  check(isActive(g,p),'请等待其他玩家')
  if(g.phase==='break'){
    check(a.type==='end','请确认准备下一局')
    p.lock=true
    if(g.players.every(q=>q.lock))nextBout(g)
  }else if(g.phase==='journey'){
    journeyAction(g,p,a)
    if(!g.players.some(isWaiting)){finishVisit(g,note);beginRound(g)}
  }else if(g.phase==='pick'){
    const opts=offer(g,p),draft=g.rules.build==='draft'
    if(a.type==='load-deck'&&g.rules.build==='open'){
      check(Array.isArray(a.indices)&&a.indices.length===10,'牌组必须有 10 张牌')
      const limit=copyLimit(opts)
      for(const i of a.indices){
        check(Number.isInteger(i)&&opts[i],'牌组中有不可选的卡牌')
        check(a.indices.filter(n=>n===i).length<=limit,'已达同名牌上限')
      }
      p.picks=a.indices.slice()
      p.deck=p.picks.map(i=>opts[i])
    }else if(a.type==='remove'&&g.rules.build==='open'){
      const pos=p.picks.lastIndexOf(a.index)
      check(pos>=0,'还没有选择这张牌')
      p.picks.splice(pos,1);p.deck.splice(pos,1)
    }else if(a.type==='pick'){
      check(Number.isInteger(a.index)&&opts[a.index],'这张牌无法选择')
      if(g.rules.build==='sealed'&&p.picks.includes(a.index)){
        const i=p.picks.indexOf(a.index)
        p.picks.splice(i,1);p.deck.splice(i,1)
      }else{
        check(p.picks.length<10,'最多选 10 张牌')
        if(g.rules.build==='open')check(p.picks.filter(i=>i===a.index).length<copyLimit(opts),'已达同名牌上限')
        p.picks.push(a.index);p.deck.push(opts[a.index])
      }
    }else if(a.type==='skip'&&draft){
      // A skipped offer consumes one round, but not a card. Null survives a
      // save/restore and keeps the exact same three cards available on undo.
      check(p.picks.length<10,'十轮选牌已完成')
      p.picks.push(null)
    }else if(a.type==='undo'&&p.picks.length){
      if(p.picks.pop()!==null)p.deck.pop()
    }else if(a.type==='end'&&(draft?p.picks.length:p.deck.length)===10){
      p.lock=true
      if(g.players.every(q=>q.lock))start(g)
    }else throw new Error(draft?'每轮可选一张或跳过，请先完成十轮选牌':'请先选满 10 张牌')
  }else if(g.phase==='boon'){
    const key=p.choices[a.index]
    check(a.type==='pick'&&Number.isInteger(a.index)&&key,'请选择一件遗物')
    p.relics.push(key)
    if(key==='heart'){p.max+=16;heal(p,16)}
    p.choices=[];p.lock=true
    note(g,p.name+' 获得了「'+relics[key].name+'」')
    if(!g.players.some(isWaiting))rewardOrBegin(g)
  }else if(g.phase==='reward'){
    if(a.type==='pick'){
      check(Number.isInteger(a.index)&&p.choices[a.index],'请选择本轮提供的牌')
      p.picks=p.picks[0]===a.index?[]:[a.index]
    }else if(a.type==='undo'){
      p.picks=[]
    }else{
      check(a.type==='end'||a.type==='skip','请选择一张牌或跳过')
      const key=a.type==='end'&&p.choices[p.picks[0]]
      if(key)roadAdd(p,key)
      p.picks=[];p.choices=[];p.lock=true
      if(!g.players.some(isWaiting))visitOrBegin(g)
    }
  }else if(a.type==='reserve'){
    selectReserve(g,p,a.index)
  }else if(a.type==='drop-vial'){
    check(g.phase==='play'&&p.trip&&Number.isInteger(a.index)&&vialIds(p)[a.index],'请选择已有药水')
    check(!p.owing&&!hasChoice(p),'请先完成选牌')
    publishPlay(g,p,{...p,trip:withoutVial(p,a.index)})
  }else if(a.type==='drink'){
    check(p.trip&&Number.isInteger(a.index)&&vialIds(p)[a.index],'请选择已有药水')
    check(!p.owing&&!hasChoice(p),'请先完成选牌')
    const bottle=travelGoods[vialIds(p)[a.index]]
    check(!bottle.guard||!p.kit.noBlock,'当前无法获得格挡')
    const next=drinkBottle(g,p,a.index,bottle)
    publishPlay(g,p,next)
  }else if(a.type==='select'){
    check(hasChoice(p),'当前无需选牌')
    const next=chooseCombat(g,p,a.index)
    publishPlay(g,p,next)
  }else if(a.type==='play'){
    const c=gamePack(g).cards[p.hand[a.index]]
    check(Number.isInteger(a.index)&&c,'请选择手牌')
    const error=reason(g,p,c)
    check(!error,error)
    const target=targets(g,p,c).find(t=>t.id===a.to)
    check(target,'目标不可用')
    const visible=g.rules.mode==='echo'&&target.team!==p.team?g.undo[target.id][0]||target:target
    const next=afterCard(g,p,a.index,visible)
    publishPlay(g,p,next)
  }else if(a.type==='discard'){
    check(p.owing&&Number.isInteger(a.index)&&p.hand[a.index],'请从手中选择要弃掉的牌')
    const hand=p.hand.slice()
    const bin=p.bin.concat(hand.splice(a.index,1))
    g.undo[id].push(p)
    g.players[id]={...p,hand,bin,owing:p.owing-1}
  }else if(a.type==='undo'){
    check(g.undo[id].length,'没有可以撤回的牌')
    check(canRewind(g,id),'队友已经行动，不能撤回这次协作')
    restoreAssists(g,id)
    const prev=g.undo[id].pop()
    g.players[id]={...prev,rev:p.rev}
  }else if(a.type==='end'){
    check(!p.owing,'请先完成弃牌')
    check(!hasChoice(p),'请先完成选牌')
    if(a.reserveIndex!==undefined)selectReserve(g,p,a.reserveIndex)
    commitCombatTurn(g,p)
  }else throw new Error('未知操作')
  g.players[id].rev++
  // Void Form may be played directly, auto-cast, or copied by a teammate.
  // Finish pending choices first, then use the same path as the End button.
  while(g.phase==='play'){
    const actor=g.players.find(q=>q.kit?.round.stop&&isActive(g,q)&&!q.owing&&!hasChoice(q))
    if(!actor)break
    commitCombatTurn(g,actor)
    if(actor.id!==id)g.players[actor.id].rev++
  }
}

// Internal sequence numbers could reveal another seat's hidden actions.
function publicPackets(packets){
  return packets.map(m=>{
    if(m.hitOrder==null&&!m.arrowCredited)return m
    const {hitOrder,arrowCredited,...visible}=m
    return visible
  })
}
// Project an immediate end-of-turn with the same referee as a real exchange.
// Never simulate another human's hidden hand. Mixed rooms use only public
// packets, and an incomplete card choice waits for the player's selection.
function projectOutcome(g,viewer){
  const me=g.players[viewer]
  if(g.phase!=='play'||!isActive(g,me)||me.owing||hasChoice(me))return
  if(g.players.some(p=>p.id!==viewer&&p.hp&&(!p.bot||g.active===null&&!p.lock&&!botStandingBy(g,p))))return
  const players=structuredClone(g.players)
  // The preview resolves knockouts too. Keep its score and poison ledger private.
  const sim={...g,players,undo:players.map(()=>[]),assists:[],venomShares:{...g.venomShares},
    series:g.series&&{...g.series,scores:g.series.scores.slice()}}
  for(const id of [viewer,...g.order.filter(i=>botStandingBy(g,g.players[i]))]){
    const current=players[id]
    if(current.kit)publishPlay(sim,current,combatEnd(sim,current),false)
    players[id].lock=true
  }
  const actors=g.active===null?players.filter(p=>p.hp):[players[viewer]]
  const frame=resolve(sim,actors,true)
  const byId={}
  for(const e of frame.events){
    if(e.shield==null)continue
    byId[e.id]={attack:e.damage||0,shield:e.shield,poison:e.poison||0,direct:e.direct||0,
      capLimit:e.capLimit||0,capSaved:e.capSaved||0,extraBlocked:e.extraBlocked||0,buffered:e.buffered||0,bufferedDirect:e.bufferedDirect||0,
      penalty:e.penalty||0,blocked:e.blocked||0,pet:e.pet||0,wuppy:e.wuppy||0,executed:!!e.executed,
      reflect:e.reflect,fatigue:e.fatigue,lose:e.lost+e.reflect+e.fatigue,hp:e.hp,killHeal:e.killHeal||0,
      inbound:publicPackets(e.inbound),hits:e.hits,carried:e.carried}
    if(e.execution)Object.assign(byId[e.id],{execution:e.execution,doom:e.doom})
    if(frame.sent){
      byId[e.id].next=publicPackets(frame.sent.filter(m=>m.to===e.id))
      const t=players[e.id]
      byId[e.id].nextStatus={vulnerable:t.vulnerable,kit:{amplify:t.kit?.amplify||0}}
    }
  }
  return byId
}

// Only these two picks are public during the draft. Wait for the slowest
// seat, including humans facing AI seats that have already locked all ten.
// Derive the rows on read so undo, reconnect and old saves need no new state.
const publicPickRounds=[3,6]
function sharedPicks(g){
  if(g.phase!=='pick'||g.rules.build!=='draft')return
  return publicPickRounds.filter(n=>g.players.every(p=>p.picks.length>=n)).map(n=>({
    round:n,keys:g.players.map(p=>{
      const choice=p.picks[n-1]
      return choice===null?null:p.offers[n-1][choice]
    })
  }))
}
// Public lists are permanent deck counts. Do not transmit draft order,
// combat-only copies, locations or which card was reserved for next turn.
function concealedPlays(g,viewer,p){
  // A bot never undoes a cast. A disconnected human on automatic control
  // still owns a reversible hand and follows the normal privacy rule.
  if(p.bot&&g.active===p.id&&relayBrawl(g))return false
  return viewer.team!==p.team&&g.rules.mode!=='clash'&&g.phase==='play'&&
    !(p.bot&&p.lock&&g.rules.mode==='echo')
}
function publicDeckOf(g,viewer,p){
  if(!g.round||g.phase==='pick')return
  const {deck}=concealedPlays(g,viewer,p)?g.undo[p.id][0]||p:p
  const counts=new Map()
  for(const key of deck)counts.set(key,(counts.get(key)||0)+1)
  return Array.from(counts).sort(([a],[b])=>a<b?-1:a>b?1:0)
}

// Spectators and opponents never receive a private draw order, other hands,
// undo stacks, future draft offers or RNG states.
function viewOf(g,viewer){
  const me=g.players[viewer],team=me.team
  const players=g.players.map(p=>{
    const {seed,offers,choices,picks,pile,hand,bin,spent,deck,...out}=p
    out.incoming=publicPackets(livePackets(g,p.incoming))
    out.moves=p.hp?publicPackets(p.moves):[]
    if(p.id===viewer){
      Object.assign(out,{hand,pile:pile.slice().sort(),bin,spent,deck,
        picks,offer:offer(g,p),undo:!p.lock&&(g.phase==='pick'||g.phase==='reward'?picks.length>0:canRewind(g,p.id)),burden:burden(g,p)})
      if(p.kit){out.kit=kitView(p,true);out.passiveLoss=handLoss(g,p)}
    }else{
      delete out.rev
      if(p.team===team&&p.bot&&g.phase==='play'&&p.hp){
        out.standby=botStandingBy(g,p)
        if(waitingForLead(g,p))out.waitingForLead=true
        out.handCount=hand.length
      }
      delete out.visit
      if(g.rules.mode==='relay'&&g.phase==='play'){
        const last=g.history.findLast(f=>f.bout===g.series?.bout&&f.by.includes(p.id))
        const event=last?.events.find(e=>e.id===p.id)
        if(event)out.recent={round:last.round,plays:event.plays,shield:event.shield}
      }
      if(p.kit)out.kit=kitView(p)
      if(concealedPlays(g,me,p)){
        const first=g.undo[p.id][0]||p
        if(p.kit)out.kit=kitView(first)
        if(p.trip)out.trip=first.trip
        for(const prop of ['hp','max','power','charge','soul','guard','paid','thorns','struck','weak','venom','stats','energy','next','dex','frail','vulnerable','owing'])out[prop]=first[prop]
        out.moves=[];out.played=[]
      }
    }
    if(g.round>0&&g.phase!=='pick'){
      out.publicDeck=publicDeckOf(g,me,p)
      if(p.bot)out.botStyle=botStyle(g,p)
    }
    return out
  })
  const nextStop=g.phase==='play'?upcomingAutoStop(g):undefined
  return {matchId:g.matchId,epoch:g.epoch,rules:g.rules,round:g.round,active:g.active,series:g.series,nextStop,
    phase:g.phase,players,order:g.order,log:g.log.slice(-36).filter(e=>e.bout===g.series?.bout),last:g.last,result:g.result,me:viewer,stop:g.stop,
    draftReveals:sharedPicks(g),projection:projectOutcome(g,viewer),opportunity:upcomingBonus(g),
    prior:g.history.slice(g.phase==='break'?0:-5,-1).filter(f=>f.bout===g.series?.bout),
    focus:g.focus?.[team]??null,
    history:g.phase==='done'?g.history:undefined}
}
// Historical actions are fetched on demand, never as part of ordinary
// per-card network traffic. In-progress moves and hands stay private.
function settledPlays(g,id){
  check(Number.isInteger(id)&&g.players[id],'玩家不存在')
  const rows=[]
  for(let i=g.history.length-1;i>=0;i--){
    const f=g.history[i]
    if(!f.by.includes(id))continue
    const e=f.events.find(e=>e.id===id)
    if(e)rows.push({bout:f.bout,round:f.round,plays:e.plays,drinks:e.drinks,powerAfter:e.powerAfter})
  }
  return rows
}

;
// ui


const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const glyphs={
  search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5L21 21',
  swords:'M4 3l3 1 12 13-2 2L4 7z M20 3l-3 1-5 5m8-6-1 4-5 5M9 12l-5 5 2 2 5-5m-8 0 6 6M14 20l6-6m-2 4 3 3M5 18l-3 3',
  people:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M16 4a4 4 0 0 1 0 7m2 4q4 1 4 6',
  plus:'M5 12h14M12 5v14',
  enter:'M14 3h6v18h-6M3 12h12m-5-5 5 5-5 5',
  book:'M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1Zm0 0v14',
  deck:'M8 4l10 1-1 16-11-1ZM3 6l-1 12m20-12-1 13M10 12l2-3 2 3-2 3Z',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.15',
  sound:'M3 9h4l5-5v16l-5-5H3Zm13-1a6 6 0 0 1 0 8m3-11q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6',
  gear:'M10 2h4l.7 3 2.1.9 2.6-1.4 2.1 3-2.1 2.3v3.8l2.1 2.5-2.1 3.1-2.8-1.1-2 .9-.6 3h-4l-.8-3-2-.9-2.7 1.1-2.1-3.1 2.1-2.5V10L2.5 7.5l2.1-3 2.6 1.4L9.3 5ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  back:'M20 12H4m6-6-6 6 6 6',
  close:'m5 5 14 14M5 19 19 5',
  edit:'m15 5 4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',
  check:'m4 12 5 5L21 5',
  echo:'M3 4l8 8-8 8m10-16 8 8-8 8',
  cycle:'M21 6v6h-6m6 0a9 9 0 0 0-16-6M3 18v-6h6m-6 0a9 9 0 0 0 16 6',
  config:'M3 6h5m4 0h9M3 18h10m4 0h4M3 12h11m4 0h3M8 4h4v4H8Zm6 6h4v4h-4Zm-1 6h4v4h-4Z',
  lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
  undo:'M4 4v7h7M4 11q3-5 9-5a8 8 0 1 1-6 14',
  flame:'M12 2c0 6-5 7-4 12-2-1-3-3-3-4-6 13 12 17 15 6 1-6-4-10-8-14Z',
  bolt:'M13 2 4 14h7l-1 8 10-13h-7Z',
  sword:'M7 14 18 3l3 .1-.1 3L10 17m-6-5 8 8m-5-3-4 4',
  shield:'m3 5 9-3 9 3v6q0 6-9 11-9-5-9-11Z',
  heart:'M12 21C-6 9 6-2 12 7c6-9 18 2 0 14Z',
  note:'M5 4h14v17H5Zm4 4h6m-6 4h6m-6 4h4',
  copy:'M4 15V3h12M8 7h12v14H8Z',
  trophy:'M7 3h10v6c0 10-10 10-10 0zM7 5H2q0 7 6 7m9-7h5q0 7-6 7M12 17v4m-5 0h10',
  timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 8v4l3 1',
  bot:'M3 7h18v13H3ZM12 3v4m-4 5v2m8-2v2m-6 3h4',
  play:'M6 3v18l14-9Z',
  flag:'M5 22V4q3-3 8-1t7 0v11q-3 2-7 0t-8 0',
  down:'m6 9 6 6 6-6',
  swap:'M3 7h17l-4-4m5 14H4l4 4',
  dice:'M6 3h12l3 3v12l-3 3H6l-3-3V6ZM8 8h.15M12 12h.15M16 16h.15',
  home:'m3 11 9-8 9 8v10h-6v-7H9v7H3Z',
  chat:'M3 4h18v13H9l-6 4ZM7 10h.1M12 10h.1M17 10h.1',
}
function icon(name,size=20){
  return `<svg aria-hidden="true" class="ico i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[name]||glyphs.flame}"/></svg>`
}
const btn=(act,html,cls='',extra='')=>`<button type="button" class="${cls}" data-act="${act}" ${extra}>${html}</button>`
const tool=(act,name,title,cls='')=>btn(act,icon(name),`tool ${cls}`,`title="${title}" aria-label="${title}"`)
function goldBalance(player,previous){
  const amount=p=>p.kit?.gold??p.gold??0
  const gold=amount(player),change=previous?gold-amount(previous):0
  const delta=change?(change>0?'+':'')+change:''
  return `<span class="gold-balance" role="status" aria-label="我的金币 ${gold}${delta?'，本次变化 '+delta:''}">
    <i class="gold-coin" aria-hidden="true"></i><small>金币</small><strong>${gold}</strong>${delta?'<em>'+delta+'</em>':''}</span>`
}
function pawn(id,seat=0,overlay=''){
  const s=schools[id]
  if(!s)return `<span class="pawn unknown">${icon('dice',46)}</span>`
  if(s.image)return `<span class="pawn custom-image"><img alt="" src="${s.image}">${overlay}</span>`
  if(s.art==null)return `<span class="pawn emblem" style="--seal:${s.color}" aria-hidden="true">${activePack.practice?icon(['swords','shield','bolt','flame'][seat%4],48):esc(Array.from(s.name)[0])}${overlay}</span>`
  return `<span aria-hidden="true" class="pawn${activePack.handbook?' hero-piece':''}" style="--x:${s.art%3*50}%;--y:${Math.floor(s.art/3)*100}%">${overlay}</span>`
}
const art=(id)=>`<span aria-hidden="true" class="art" style="--x:${(id%6)*20}%;--y:${Math.floor(id/6)*20}%"></span>`
const suit=id=>esc(schools[id]?.name||'随机角色')
function catalogCount(){return activePack.count||Object.keys(cards).length}
// The catalog also describes optional enchantments. During play show the
// effect on this particular copy, including any actual enchantment suffix.
function briefEffect(c){
  if(!c.beta)return c.desc
  const at=c.enchant?c.desc.lastIndexOf('。'+c.enchant+' · '):-1
  const base=at<0?c.desc:c.desc.slice(0,at)
  const tail=at<0?'':c.desc.slice(at)
  const brief=base.replace(/。(?:若带有「|若附有「灵巧|若由古老牙齿|此能力牌不附魔|普通小刀和墨影小刀|其中每张带「墨影」|本牌生成的小刀不带附魔|这里的活力只强化|不属于营养汤|由利爪转化时保留|仅带「墨影」附魔时).*$/,'')
  if(c.code==='墨之刃')return brief.replace(/。每张小刀(\d+)费，打出时造成(\d+)点伤害并对目标施加 (\d+) 层虚弱，随后消耗。墨之刃和墨影本身都不抽牌/,'。每张$1费，伤害$2，施加$3层虚弱后消耗')+tail
  return brief+tail
}
// The full card text stays in the inspector and in the accessible label.
function faceText(c){
  if(c.code==='痛殴')return c.desc.replace(/先造成\d+×2点伤害[^。]*。[^。]*/,
    c.hit+'×2。再随机消耗手中1张攻击牌。下次起每击累加其单击伤害，本场有效')
  if(c.code==='痛击'||c.code==='陨星')return c.desc.replace(
    /先造成(\d+)点伤害，再(?:依次)?施加([^。]+)。本次攻击不享受新(?:施加的|增)易伤/,'伤害$1，再施加$2')
  if(c.code==='愚蠢射击')return c.desc.replace(
    /有箭时发射1箭，伤害(\d+)。无箭时本牌的射击和附带效果均无效/,'发射1箭，伤害$1。无箭则整张牌无效')
  return briefEffect(c)
}
function card(key,act='',extra='',cls='',label='',live='',expense=null){
  const c=cards[key],color=c.color||schools[Math.floor(c.art/6)].color
  const glyph=c.unplayable?'lock':c.all?'swords':c.hit?'sword':c.guard||c.aid?'shield':c.heal?'heart':c.energy?'bolt':c.draw?'deck':'flame'
  const face=c.image?`<img class="card-image" alt="" src="${c.image}">`:c.art!=null?art(c.art):`<span class="paint paint-${glyph}">${icon(glyph)}</span>`
  const price=c.unplayable?'–':c.xCost?'X':expense??c.cost
  const stars=c.xStars?'X':c.starCost||''
  const brief=faceText(c)
  // Inline simple damage and guard changes. Conditional, multi-hit and
  // area previews need their own badge and the complete effect text.
  const stat=/^(伤害|格挡) (\d+)$/.exec(live)
  const base=stat&&(stat[1]==='伤害'?c.hit:c.guard)
  const printed=stat&&stat[1]+base
  const changed=stat&&Number(stat[2])!==base&&!c.all&&!c.random&&!(c.times>1)&&
    (brief===printed||brief.length<=22&&brief.startsWith(printed+'，'))
  const badge=changed?'':live
  const numbers=text=>esc(text).replace(/\d+/g,n=>'<b>'+n+'</b>')
  const body=changed?numbers(printed)+' → <strong>'+stat[2]+'</strong>'+numbers(brief.slice(printed.length)):numbers(brief)
  const title=esc(c.name)
  const replay=c.gemReplay?'重放 ×'+c.gemReplay:''
  const starCost=stars?`<b class="star-price">★${stars}</b>`:''
  const content=`<div class="card-ink ${c.up?'upgraded':''}"><b class="cost ${price!==c.cost&&expense!=null?'altered':''}">${price}</b>${starCost}<strong class="${c.name.length>6?'small-name':''}">${title}</strong>
    <div class="illustration">${face}${replay?'<span class="gem-replay">'+replay+'</span>':''}</div><span class="card-type${badge?' live':''}">${badge||c.type+(c.all?' · 群体':'')}</span>
    <div class="desc${brief.length>39?' very-long':brief.length>26?' long':''}">${body}</div>
    ${label?`<small class="card-label">${label}</small>`:''}</div>`
  const attrs=`style="--accent:${color}" data-ref="${esc(key)}" aria-label="${title}，${price}能量${stars?'，'+stars+'辉星':''}，${esc(c.desc)}${replay?'，'+replay:''}${live?' 当前'+esc(live):''}" ${extra}`
  if(!act&&c.base)act='inspect'
  return act?btn(act,content,'card '+cls,attrs):`<div class="card ${cls}" ${attrs}>${content}</div>`
}
const topTools=pref=>`<div class="tools">${tool('sound',pref.muted?'mute':'sound',pref.muted?'打开音效':'关闭音效')}${tool('settings','gear','设置')}${tool('full','expand','切换全屏','fullscreen')}</div>`
// Draw the title with the same cut serifs on every platform.
function coverTitle(){
  const letters={
    C:'M50 0V22L39 10H22L14 18V52L22 60H39L50 48V64L43 70H15L0 55V15L15 0Z',
    I:'M0 0H26L20 7V63L26 70H0L6 63V7Z',
    N:'M0 0H18L45 46V7L39 0H61L55 7V73L46 70L16 20V63L22 70H0L6 63V7Z',
    D:'M0 0H40L56 16V54L40 70H0L6 63V7ZM20 10V60H34L42 52V18L34 10Z',
    E:'M0 0H49V19L40 10H20V29H36L43 23V45L36 39H20V60H41L52 49L49 70H0L6 63V7Z',
    R:'M0 0H43L55 12V31L42 43H37L61 76L43 69L24 43H20V63L26 70H0L6 63V7ZM20 10V33H35L41 27V16L35 10Z',
    G:'M52 0V22L41 10H22L14 18V52L22 60H39V42L30 33H58L52 40V72L43 68L37 70H15L0 55V15L15 0Z'
  }
  const word=(text,offsets)=>[...text].map((c,i)=>`<path transform="translate(${offsets[i]} 0)" d="${letters[c]}"/>`).join('')
  return `<h1 aria-label="CINDER RING"><svg aria-hidden="true" viewBox="-3 -3 579 83" fill-rule="evenodd">
    <defs><linearGradient id="cover-gold" x2="0" y2="1"><stop stop-color="#ffdf88"/><stop offset="1" stop-color="#ff9146"/></linearGradient></defs>
    <g fill="#fff1ce">${word('CINDER',[0,57,89,156,218,277])}</g>
    <g fill="url(#cover-gold)">${word('RING',[365,429,461,516])}</g>
  </svg></h1><div class="latin" aria-hidden="true"><i></i>${icon('flame',24)}<i></i></div>`
}
function home(pref,saved,online,invitationOnly=false){
  return `<section class="home screen">
    <div class="motes">${Array.from({length:15},(_,i)=>`<i style="--i:${i};left:${(i*41+10)%99}%;animation-delay:-${i*1.37}s"></i>`).join('')}</div>
    <header>${btn('profile',pawn(pref.school)+`<span>${esc(pref.name)}</span>`+icon('edit',15),'profile')}${topTools(pref)}</header>
    <div class="titlemenu">
      ${coverTitle()}
      ${btn('packs',icon('deck',17)+'<span>'+esc(activePack.name)+'</span>'+icon('swap',14)+'载入卡包','pack-toggle')}
      <nav class="mainnav">
        ${saved?`<div class="saved-match">${menuItem('continue','play','继续对战',true)}${btn('abandon','放弃本局','abandon','aria-haspopup="dialog"')}</div>`:''}
        ${menuItem('solo','swords','人机对战',!saved)}
        ${online?(invitationOnly?'':menuItem('host','people','创建房间'))+menuItem('join','enter','加入房间'):menuItem('offline','people','好友联机')}
      </nav>
      <div class="subnav">${btn('codex',icon('deck')+'卡牌图鉴') }<i></i>${btn('guide',icon('book')+'玩法指南')}</div>
    </div>
    <footer>${btn('history',icon('note',16)+'我的战绩')}<small>${online?'':'离线模式　'}V 1.1</small></footer>
  </section>`
}
function menuItem(act,ic,label,gold){
  return btn(act,icon(ic,26)+`<span>${label}</span>`+icon('arrow',20),'menu-btn '+(gold?'gold':''))
}
function heading(title,pref,act='home'){
  return `<header class="topline"><div>${tool(act,'back','返回')}<h2>${title}</h2></div>${topTools(pref)}</header>`
}
function pills(name,list,value){
  return `<div class="pills">${list.map(([k,label])=>btn('choose',label,k===value?'active':'',`data-field="${name}" data-value="${k}" aria-pressed="${value===k}"`)).join('')}</div>`
}
const levelOptions=levels.map((v,i)=>[i,v])
const paceLabels={classic:'经典',long:'延长战局',safe:'防爆发',focus:'防集火'}
function canSplitGuard(r){return activePack.handbook&&['trio','chaos'].includes(r.format)}
const scoreLabel=goal=>goal?'抢 '+goal+' 分':'单局'
const scoreText='击倒得 1 分，队伍共享。小局结束后回满生命，保留牌组和旅途收获。'
const routeLabel=auto=>auto?'随机遭遇':'自选路线'
const autoRoadText='首轮结束后三选一，之后每 2～3 轮选牌。补给自动领取。'
const capExplanation='每次结算，未挡下的攻击和负担加上毒伤，合计受承伤上限限制。上限按当前生命上限的比例向上取整。直伤、处决、灾厄、反伤、自损和疲劳不受限。'
function paceOf(r){
  if(r.focusGuard&&canSplitGuard(r))return r.lifeScale===130&&r.cap===25&&r.reserve?'focus':undefined
  if(r.reserve&&activePack.handbook)return undefined
  return Object.keys(paceRules).find(id=>paceRules[id].lifeScale===(r.lifeScale??100)&&paceRules[id].cap===(r.cap??0))
}
function paceSummary(r){
  return '全员生命 '+(r.lifeScale??100)+'% · 承伤上限 '+(r.cap?r.cap+'%':'不限')+(r.focusGuard&&canSplitGuard(r)?' · 分别格挡':'')+
    (r.reserve&&activePack.handbook?' · 留 1 张，下轮少抽 1 张':'')
}
function matchSettings(r){
  const current=paceOf(r)
  const suggest=(r.build!=='quick'||r.format!=='duel')&&current&&current!=='safe'&&current!=='focus'
  return `<div class="pace-picker" role="group" aria-label="对战节奏">
    <h4>对战节奏${suggest?'<small>推荐'+(canSplitGuard(r)?'防集火':'防爆发')+'</small>':''}</h4>
    ${pills('pace',Object.entries(paceLabels).filter(([id])=>id!=='focus'||canSplitGuard(r)),current)}
    <p aria-live="polite">${current?'':'<b>自定义</b> · '}${paceSummary(r)}</p>
  </div>
  <div class="pace-picker" role="group" aria-label="胜负规则">
    <h4>胜负规则</h4>
    ${pills('scoreGoal',ruleValues.scoreGoal.map(n=>[n,scoreLabel(n)]),r.scoreGoal??0)}
    ${r.scoreGoal?'<p>'+(['trio','chaos'].includes(r.format)?'击倒 +1 分，最后存活再得 1 分。局间回满血，保留构筑。':scoreText)+'</p>':''}
  </div>`
}
function starterSummary(i,r={}){
  if(!schools[i]||!activePack.handbook)return ''
  const deck=startingDeck(r,activePack,i)
  const rows=[...new Set(deck)].map(id=>esc(cards[id].name)+'×'+deck.filter(key=>key===id).length)
  const main=rows.slice(0,2).join('、'),signature=rows.slice(2).join('、')
  const prefix=r.build&&!keepsStarter(r,activePack)?'原始牌组参考':'初始牌组'
  return `<p class="starter-summary"><b>${prefix}</b>　${main}、<strong>${signature}</strong></p>`
}
function deckOption(field,label,on){
  return btn('choose','<i>'+icon('check',13)+'</i>'+label,'deck-option',
    `data-field="${field}" data-value="${!on}" role="checkbox" aria-checked="${!!on}"`)
}
function rulesForm(r,online,level=1,locked=false){
  const relay=soloBonus(r)?
    ' 多人方随机一人先手，单人方第二。单人方开局格挡 '+secondGuard(r,activePack,true)+'，其余后手 '+secondGuard(r,activePack)+'。':
    activePack.handbook&&r.format==='duo'&&r.build==='quick'?' 后手三人依次补偿 25、15、25 格挡。':
    ' 随机先手，其他人开局获得 '+secondGuard(r,activePack)+' 格挡。'+
    (['trio','chaos'].includes(r.format)?' 整场顺序固定，跳过出局者。':'')
  const modeHint=r.mode==='clash'?
    (online?'真人同步出牌，行动可见。AI 先亮牌，本轮结算。':'AI 先亮出攻防，你再出牌。本轮一起结算。'):
    modes[r.mode].text+(r.mode==='relay'?relay:'')
  const deckHint=[
    r.build==='draft'?'可跳过，不补选。十轮全跳则用起始牌组。':r.build==='open'?'自选 10 张，同名最多 2 张，牌池不足时放宽。':'',
    activePack.handbook&&r.growth?'第 2、4、6、8 轮后选牌，与旅途选牌合并。':'',
    arenaAvailable(r,activePack)&&r.useHp==='arena'?'已启用均衡生命。':''
  ].join('')
  const lineup=locked?'':`<div class="lineup-rules">
    <h4>对战人数</h4>
    <div class="formats" role="group" aria-label="对战人数">${Object.entries(formats).map(([key,f])=>btn('choose',`<b>${f.short}</b><small>${f.label.endsWith('混战')?'混战':f.label}</small>`,r.format===key?'active':'',`data-field="format" data-value="${key}" aria-pressed="${r.format===key}"`)).join('')}</div>
    <h4>${online?'AI 默认难度':'AI 难度'}</h4>${pills('level',levelOptions,level)}
    <div class="pack-access">${btn('packs',icon('swap',16)+'切换卡包','text-btn')}${btn('codex',icon('book',15)+'卡牌图鉴','text-btn')}</div>
  </div>`
  return lineup+`<div class="rule-form">
    <div class="section-title"><h3>${locked?'战斗方式':'对局规则'}</h3>${btn('advanced',icon('config',16)+'详细设置','text-btn')}</div>
    ${locked?'':'<h4>战斗方式</h4>'}
    ${pills('mode',Object.entries(modes).map(([key,m])=>[key,m.label]),r.mode)}
    <p class="rule-text">${modeHint}</p>
    <h4>牌组构筑</h4>
    ${pills('build',Object.entries(builds).map(([key,b])=>[key,key==='quick'?'<span title="'+b.label+'">起始牌组</span>':b.label]),r.build)}
    ${activePack.handbook&&r.build!=='quick'?'<div class="keep-options">'+deckOption('keepStarter','保留起始牌组',r.keepStarter)+
      (r.build==='open'?deckOption('sandbox','加入事件牌和先古牌',r.sandbox):'')+'</div>':''}
    ${deckHint?'<p class="rule-text">'+deckHint+'</p>':''}
    ${activePack.handbook?`<h4 class="road-switch">旅途据点${locked?'':btn('roadbook',icon('book',14)+'旅途图鉴'+(online?'':' · 首站练习'),'text-btn')}</h4>
    ${pills('route',[['auto',routeLabel(true)],['manual',routeLabel(false)],['off','仅对战']],!r.journey?'off':r.autoRoad?'auto':'manual')}
    <p class="rule-text">${!r.journey?'跳过旅途据点。':r.autoRoad?autoRoadText:'每站可选问号事件、火堆、商店或先古赐福。'+(r.opportunities?'提前预告本站随机优惠或奖励。':'详细设置可开沿途机遇。')}</p>`:''}
    ${matchSettings(r)}
  </div>`
}
const randomSchoolHint='开局时揭晓，优先从本局没人选的角色中抽取。'
function schoolGrid(picked,preview=false){
  const many=schools.length>1,random=picked===-1,s=schools[picked]
  return `<div class="section-title school-heading">
    <h3>${many?'选择角色':esc(activePack.name)}</h3>
    ${many?btn('school',icon(random?'check':'dice',17)+'随机角色','random-school'+(random?' active':''),`data-i="-1" aria-pressed="${random}"`):''}
    ${preview&&s?btn('starter',icon('deck',16)+'起始牌组 · '+s.deck.length+' 张','text-btn'):''}
  </div>
  <div class="school-grid ${!many?'only-one':schools.length>6?'many-roles':''}">${schools.map((role,i)=>
    btn('school',pawn(i)+`<span>${suit(i)}</span>`+(i===picked?icon('check',18):''),picked===i?'active':'',`data-i="${i}" aria-pressed="${picked===i}" style="--accent:${role.color}"`)).join('')}</div>`
}
function seatLabel(s,i,me){
  return s.bot?'AI · '+levels[s.level]:i===me?'自己':s.name?esc(s.name):'空位'
}
function seatStrip(rules,slots,me,network=false){
  const fmt=formats[rules.format],teams=fmt.teams
  return `<div class="seat-strip">${slots.map((s,i)=>{
    const open=!s.bot&&!s.name&&i!==me
    return (i&&teams[i]!==teams[i-1]?`<em>VS</em>`:'')+btn('seat',`${open?icon('plus',26):pawn(s.school,i)}
      <span><b>${open?'等待好友':suit(s.school)}</b><small>${i===me?'我':s.bot?'AI · '+levels[s.level]:network?'开放席位':esc(s.name)}</small></span>${icon('edit',13)}`,
      teams[i]===teams[me]?'friend':'rival',`data-i="${i}"`)
  }).join('')}</div>`
}
function bonusLabel(r,school){
  const bonus=soloBonus(r,activePack,school)
  if(!bonus)return ''
  if(school<0&&activePack.handbook&&r.build==='quick'&&r.useHp)return '1 号位的生命和力量补偿随随机角色确定'
  return `1 号位生命 ×${bonus.mult}，力量 +${bonus.power}，敏捷 +${bonus.dex}，能量与抽牌各 +${bonus.energy}`
}
function setup(pref,form,network,web=false){
  const seat=form.me??0,me=form.seats[seat].school,s=schools[me],r=form.rules
  const bonus=soloBonus(r,activePack,form.seats[0].school)
  return `<section class="screen interior prematch">${heading(network?'创建房间':'人机对战',pref)}
    <div class="workbench">
    <div class="setup panel"><div class="picker">
      ${schoolGrid(me,true)}
      ${s?`<div class="ability" style="--accent:${s.color}"><h3>${esc(s.name)}<small>${s.hp?'':s.style+' · '}${Math.round(baseHp(r,activePack,me)*(seat===0&&bonus?bonus.mult:1))} 生命${activePack.handbook?' · 首轮抽 '+(r.draw+(s.role==='silent'?2:0)+(seat===0&&bonus?bonus.energy:0))+' 张':''}</small></h3><p>${s.perk}</p>${starterSummary(me,r)}</div>`:
        `<div class="ability" style="--accent:var(--gold)"><h3>${icon('dice',20)}随机角色</h3><p>${randomSchoolHint}</p></div>`}
      ${bonus?'<p class="bonus-label">'+bonusLabel(r,form.seats[0].school)+'</p>':''}
      ${!network&&form.exercise&&r.journey?`<p class="road-task">首站练习 · ${esc(form.exercise.name)}　${btn('practice-event','取消练习','text-btn')}</p><p class="rule-text">双方到站时补足本事件所需的物品，并至少有 250 金币。仅适用于人机练习。</p>`:''}
      ${network&&web?'<p class="desc-text">'+(activePack.custom?'网页联机仅支持内置卡包，请先切换。':'浏览器直连 · 开房后请保持此页面开启，仅邀请熟人。')+'</p>':network&&activePack.custom?'<p class="desc-text">创建后会将角色和卡表文字分享给同房玩家，个人插图留在本机。</p>':''}
    </div>${rulesForm(r,network,form.level)}</div>
    <div class="lineup panel"><div class="seating"><h4>${network?'点席位换角色、加 AI 或留空':'点席位换角色或调难度'}</h4>${seatStrip(r,form.seats,form.me??0,network)}</div>
    ${btn('start',`${network?'创建房间':'开始对战'}${icon('arrow')}`,'primary')}</div>
    </div></section>`
}

function lobby(pref,room,invite,addresses=[],addr=0,sharing=null,web=false){
  const {slots,rules:r,me,host,code}=room
  const control=host===me,open=slots.filter(s=>!s.bot&&!s.human).length
  const teams=formats[r.format].teams
  const away=slots.some(s=>s.away)
  const pending=slots.some(s=>s.loading&&s.away)?'请替换离线席位':slots.some(s=>s.loading)?'等待玩家加载':open?'填满空位后开战':''
  const localHost=control&&sharing!=null
  const localLabel=addresses.length?'局域网邀请':'本站邀请'
  let outside=''
  if(localHost){
    const {state,url,error}=sharing
    const notice='通过 localhost.run 临时转发本房间，关闭游戏服务窗口后失效。'
    const ready=state==='ready'&&url
    const busy=state==='busy',starting=state==='starting',stopping=state==='stopping'
    const title=busy?'本机另一个房间正在分享':state==='error'?'外网邀请生成失败':stopping?'正在停止分享…':'跨网络联机'
    const hint=busy?'请回到另一个房间停止分享，再来这里生成邀请。':notice
    outside=`<section class="room-forward" aria-label="外网邀请" aria-live="polite" aria-busy="${starting||stopping}">
      ${ready?`<div class="forward-ready">
        <label for="public-invite">外网邀请</label>
        <input readonly id="public-invite" dir="ltr" value="${esc(url)}">
        ${btn('share-copy',icon('copy',17)+'复制外网邀请','secondary forward-action')}
        ${btn('share-stop','停止分享','secondary')}
      </div><small>${notice}</small>`:`<div class="forward-start">
        <div><h4>${title}</h4><small>${hint}</small></div>
        ${busy||stopping?'':btn('share-start',starting?'正在生成…':state==='error'?'重新生成':'生成外网邀请','secondary forward-action',starting?'disabled':'')}
      </div>${error?'<p class="danger-text">'+esc(error)+'</p>':''}`}
    </section>`
  }
  return `<section class="screen interior">${heading('好友房间',pref,'quit')}
    <div class="lobby workbench">
    <div class="panel invitation${localHost?' share-enabled':''}">
      <div><h4>房间号</h4>${btn('copy-code',code+icon('copy',18),'code')}</div>
      ${outside}
      <div class="share"><small>${web?(control?'发链接或房间号给好友 · 房主请勿刷新或关页':'网页直连 · 房主离开后房间关闭'):localHost?localLabel:addresses.length?'同一网络的朋友可直接打开链接':'朋友打开邀请链接，或在同一网站输入房间号'}</small>
      ${addresses.length>1?`<select id="address" aria-label="选择邀请网络">${addresses.map((a,i)=>`<option value="${i}" ${addr===i?'selected':''}>${esc(a.name)}</option>`).join('')}</select>`:''}
      <div><input aria-label="${localHost?localLabel:'邀请链接'}" readonly value="${esc(invite)}" id="invite">${btn('invite',icon('copy',17)+'复制'+(localHost?localLabel:'邀请'),'secondary')}</div></div>
    </div>
    <div class="panel room-slots">
    ${slots.map((s,i)=>{
      const own=me===i,empty=!s.human&&!s.bot
      return `<div class="room-seat ${teams[me]===teams[i]?'friend':'rival'}">
      <div class="seat-head"><span>${i+1} 号 · ${['trio','chaos'].includes(r.format)?'混战':teams[i]===teams[me]?'我方':'对方'}</span>
      <span>${s.away?'离线':s.loading?'加载中':host===i?'房主':own?'我':s.bot?'AI':empty?'空位':'在线'}</span></div>
      ${empty?`<div class="empty-pawn">${icon('people',72)}</div>`:pawn(s.school,i)}
      <h3>${empty?'等待加入':esc(s.name)+(own?'（我）':'')}</h3>
      <p>${empty?'开放席位':suit(s.school)+(s.bot?' · '+levels[s.level]:'')+(s.away?' · 暂离':'')}</p>
      <div class="seat-action">${own||control&&(!s.human||s.away)?btn('seat',icon('edit',15)+(own?'换角色':s.away?'替换离线席位':'配置席位'),'secondary',`data-i="${i}"`):''}
        ${control&&!own?tool('swap','swap','与我的席位对调','swap-slot').replace('data-act="swap"','data-act="swap" data-i="'+i+'"'):''}</div>
      </div>`
    }).join('')}</div>
    <div class="panel lineup">
      <div><h3>${formats[r.format].short}　${modes[r.mode].label}　${scoreLabel(r.scoreGoal)}　${r.build==='open'&&r.sandbox?'全卡自由组牌':builds[r.build].label}${r.journey?' · '+routeLabel(r.autoRoad):activePack.handbook?' · 仅对战':''}${activePack.handbook&&r.growth?' · 战中选牌':''}${activePack.handbook&&r.build!=='quick'&&r.keepStarter?' · 保留起始牌组':''}</h3>
      ${slots[me].school===-1?`<p class="desc-text">${randomSchoolHint}</p>`:keepsStarter(r,activePack)?starterSummary(slots[me].school,r):''}
      ${soloBonus(r)?'<p class="desc-text">'+bonusLabel(r,slots[0].school)+'</p>':''}
      ${btn('codex',icon('deck',16)+esc(activePack.name)+' · '+catalogCount()+' 张','text-btn')}
      <p class="desc-text">${paceLabels[paceOf(r)]||'自定义'} · ${paceSummary(r)}${activePack.handbook&&r.journey&&!r.autoRoad?' · 沿途机遇'+(r.opportunities?'开启':'关闭'):''}</p>
      <p class="desc-text">${arenaAvailable(r,activePack)&&r.useHp==='arena'?'均衡生命':r.useHp&&(schools.some(s=>s.hp)||activePack.sample&&r.format==='duel'&&r.build==='quick')?'角色生命':r.hp+' 基础生命'} · ${r.energy} 能量 · 抽 ${r.draw} 张 · ${r.clock?r.clock+' 秒':'不限时'}　${btn(control?'lobby-rules':'guide',control?'更改规则':'规则说明','text-btn')}</p></div>
      ${control?btn('launch',pending||(away?'含掉线席位 · 开战':'开始对战'),'primary',pending?'disabled':''):'<p>等待房主开始对战…</p>'}
    </div>
    </div></section>`
}
function popup(title,content,cls='',{heading='',footer=''}={}){
  return `<div class="overlay"><section aria-label="${esc(title)}" role="dialog" aria-modal="true" class="dialog ${cls}">
    <header>${heading||'<h2>'+title+'</h2>'}${tool('close','close','关闭')}</header>
    <div class="dialog-scroll">${content}</div>${footer?'<footer>'+footer+'</footer>':''}
  </section></div>`
}
function advancedLabel(key,v){
  switch(key){
    case 'lifeScale':case 'bossScale':return v+'%'
    case 'upgraded':return v?'全部升级':'基础形态'
    case 'curses':return v?v+' 张':'关闭'
    case 'useHp':return v==='arena'?'均衡生命':v?'按角色':'统一数值'
    case 'growth':return v?'第 2、4、6、8 轮':'关闭'
    case 'reserve':return v?'可留 1 张':'关闭'
    case 'focusGuard':return v?'按对手计算':'合并计算'
    case 'opportunities':return v?'开启':'关闭'
    case 'boons':return v?'第 3、6 轮':'关闭'
    case 'clock':return v?v+' 秒':'不限'
    case 'cap':return v?v+'%':'不限'
    default:return v
  }
}
function advanceForm(r){
  const adjusted=activePack.sample&&r.format==='duel'&&r.build==='quick'
  const arena=arenaAvailable(r,activePack)
  const hpMode=!arena&&r.useHp==='arena'?true:r.useHp
  const preview=arena&&hpMode==='arena'?schools.map((s,i)=>esc(s.name)+' '+baseHp(r,activePack,i)).join(' · '):''
  const list={...(schools.some(s=>s.hp)||adjusted?{useHp:'角色生命'}:{}),...(hpMode&&schools.length&&schools.every(s=>s.hp)?{}:{hp:'基础生命'}),
    lifeScale:'生命倍率',cap:'承伤上限',...(soloBonus(r)?{bossScale:'单人方生命'}:{}),
    ...(canSplitGuard(r)?{focusGuard:'混战格挡'}:{}),
    ...(activePack.handbook?{reserve:'每轮留牌'}:{}),
    energy:'基础能量',draw:'每轮抽牌',limit:'出牌上限',clock:'每轮读秒',
    ...(activePack.handbook?{upgraded:'开局卡牌',curses:'同组诅咒',growth:'战中选牌',opportunities:'沿途机遇'}:{}),boons:'遗物奖励'}
  const values={lifeScale:100,opportunities:false,focusGuard:false,reserve:false,...r,useHp:hpMode}
  return `<div class="advanced">${Object.entries(list).map(([key,label])=>`<div class="rule-row" role="group" aria-label="${label}"><b>${label}${key==='opportunities'?'<small>仅自选路线</small>':''}</b>
    ${pills(key,ruleValues[key].filter(v=>v!=='arena'||arena).map(v=>[v,advancedLabel(key,v)]),values[key])}</div>`).join('')}
    ${preview?'<p class="desc-text">均衡生命　'+preview+'</p>':''}
    <details class="rule-help"><summary>规则说明与计算方式</summary>
      ${arena?'<p class="desc-text">均衡生命仅用于 1v1 起始牌组，按标准 AI 对战结果调整生命，保留原牌组、牌值和遗物。</p>':''}
      <p class="desc-text">生命倍率适用于全员，四舍五入后再算单人方加成。${adjusted?'示例单挑预组按角色调整初始生命，选统一数值可关闭。':''}${schools.some(s=>s.hp)&&schools.some(s=>!s.hp)?'按角色时，未设生命的角色使用基础生命。':''}</p>
      <p class="desc-text">${capExplanation}</p>
      ${canSplitGuard(r)?'<p class="desc-text">混战格挡按对手计算时，10 点格挡可分别挡下每名对手的 10 点攻击。合并计算时，合计只能挡下 10 点。</p>':''}
      ${activePack.handbook?'<p class="desc-text">留 1 张手牌到下轮，下轮少抽 1 张。</p>':''}
      <p class="desc-text">开启读秒后，每轮和奖励选择都计时，开局构筑至少 90 秒。${activePack.handbook?'战中选牌可跳过。':''}</p>
    </details></div>`
}
function seatForm(s,i,net,own,canSwap=false,r={}){
  return `<div class="seat-form">
    ${s.away?'<p class="desc-text">确定后，原玩家将无法用旧页面返回此席位。</p>':''}
    ${net&&!own?pills('kind',[[false,'开放给好友'],[true,'AI 补位']],s.bot):''}
    ${s.bot||own?schoolGrid(s.school):''}
    ${s.bot?'<h4>AI 难度</h4>'+pills('seatLevel',levelOptions,s.level):''}
    ${s.bot||own?`<p class="desc-text">${schools[s.school]?.perk||randomSchoolHint}</p>`:'<p class="desc-text">朋友可以用房间号或邀请链接加入这个位置。</p>'}
    ${s.bot||own?starterSummary(s.school,r):''}
    ${btn('confirm-seat','确定','primary wide')}
    ${canSwap?btn('swap-local',icon('swap',16)+'我坐这个位置','secondary wide'):''}
  </div>`
}
function gallery(keys,empty='暂无卡牌'){
  return keys.length?`<div class="gallery">${keys.map(k=>card(k)).join('')}</div>`:`<p class="empty">${empty}</p>`
}
function guide(web=false){
  const handbook=activePack.handbook
  return `<div class="guide">
    <div class="guide-find">${icon('search',17)}<input id="guide-search" type="search" autocomplete="off" placeholder="搜玩法，例如格挡、回放、金币" aria-label="查找玩法"></div>
    <section class="guide-start">
      <p><b>出牌</b>点牌选目标，或直接拖过去。回合内可撤回。</p>
      <p><b>查牌</b>点「手牌」筛选。「定位」只会高亮。</p>
      <p><b>结算</b>手牌上方看预计掉血，点「最近结算」核对。</p>
    </section>
    <details><summary>出牌、回放与快捷键</summary>
      <p><b>费用</b>牌面左上角是费用，剩余能量在手牌旁。点出牌提示看目标、连击和格挡。</p>
      <p><b>查找</b>按 H 打开手牌，可搜牌名、效果和费用，或点「只看可出」。战报可按牌名和出牌人查找。</p>
      <p><b>预览</b>鼠标移到手牌上看效果。右键或长按手牌看本轮预览、升级和对战调整。</p>
      <p><b>回放</b>点角色看状态，点角色上方的小牌可逐张回放。</p>
      <p><b>单机结算</b>点角色查明细。看完点金色按钮，或按空格、回车继续。读结算不计时。</p>
      <p><b>速度</b>在「游戏设置」选动画节奏或开启「3 倍加速」。联机倒计时不变。</p>
      <p><b>键盘</b>1 至 9 出牌，左右键选目标，空格或回车确认。Z 撤回，Esc 取消或关闭。</p>
      <p><b>空格</b>确认已选奖励、火堆、商店或下一局。出牌时确认指向的目标，未选牌时结束回合，回放中暂停或继续。</p>
      <p><b>充能球</b>金圈标出下一颗激发的球，虚线圈是空位。数字显示被动值，黑暗球显示已蓄伤害。点球看明细。</p>
      <p><b>复查</b>T 看我的出牌，R 看最近结算。</p>
    </details>
    <details><summary>攻防与结算顺序</summary>
      ${Object.values(modes).map(m=>`<p><b>${m.label}</b>${m.text}</p>`).join('')}
      <p><b>预览</b>红色箭头指向你，蓝盾表示格挡。问号表示尚未公开。来袭和命中按格挡前计算。</p>
      <p><b>回响单挑</b>自己头顶看下轮攻击，对手头顶看本轮来袭。格挡和预计掉血都算本轮。</p>
      <p><b>多人回响</b>头顶「上轮」是现在要结算的攻击。指向自己或队友看本轮打给谁，点「本轮」逐张回放。蓝盾是当前格挡。</p>
      <p><b>轮流应战</b>黄圈标出行动者。箭头指向目标，攻击在目标结束行动时结算。目标这轮已行动，就等下轮。点角色头上的牌可回放。</p>
      <p>混战中，AI 逐张亮牌，真人提交后亮牌。「待防守」是你要应对的攻击，「待命中」是你打出的攻击。</p>
      <p>混战开局随机决定先手，整场顺序固定，跳过出局者。计分赛下一小局仍沿用原顺序。</p>
      <p><b>虚弱与降力</b>立即削弱目标尚未结算的来袭。每段先减力量，再算虚弱。20 点受虚弱后变成 15 点。</p>
      <p><b>易伤</b>「+」表示你的后续攻击已能受益。「待」表示仍待结算。先痛击再打击可造成 8＋9＝17 点伤害。</p>
      ${handbook?`<p>隔轮回响首轮没有来袭，临时降力作用于首批攻击。之后只影响当轮来袭。队友能量和抽牌可在行动结束前使用。</p>
      <p><b>中毒</b>无视格挡，最多 24 层，每轮减少 1 层。灾厄达到剩余生命时直接出局。</p>`:''}
    </details>
    ${handbook?`<details><summary>旅途、金币与商店</summary>
      <p><b>金币</b>余额在左上角。旅途开局 99 金币，每轮结束时存活可得 25 金币。</p>
      <p><b>行囊</b>预告下一站，战斗中可用药水，最多带 2 瓶。到站保留在途攻击，抢分局延续旅途进度。</p>
      <p><b>随机遭遇</b>${autoRoadText}人机对战可在「旅途图鉴」指定首站练习。</p>
      <p><b>自选路线</b>每两轮到站，确认前可改选。存活玩家全部确认后结算，战报可查选择。每两站进一幕，最多三幕。「沿途机遇」预告优惠和奖励。</p>
      <p><b>问号事件</b>可获得专属卡牌、任务和挑战。战斗挑战累计随后两轮的命中。</p>
      <p><b>火堆</b>休息回复生命上限的 30%，或锻造 1 张未消耗的牌。随机遇到火堆时每次都能选。自选路线还能孵化异鸟蛋，休息和先古赐福每幕各限一次。</p>
      <p><b>商店</b>可一次买多件，新牌放入抽牌堆顶。每次移除 1 张牌，下次原价增加 25 金币。</p>
    </details>`:''}
    <details><summary>胜负、计分与击杀奖励</summary>
      <p><b>胜负</b>单局最后存活的一方获胜。抢分局先得 3 分或 5 分获胜。${scoreText}</p>
      <p><b>同时倒下</b>最后几方同时倒下时，比本次净伤害，含溢出、毒伤和反震。相同则平局。</p>
      <p><b>混战</b>小局最后独自存活再得 1 分。全员倒下无生存分。疲劳致死不算混战击倒。</p>
      <p><b>击倒归属</b>本次结算有效伤害最高者得分。并列时仅有一人存活则归他，否则无人得分。混战中每人最多计到目标剩余生命，攻击与毒伤合计受承伤上限限制。</p>
      <p><b>击杀奖励</b>击杀者得 25 金币，存活时回复生命上限的 10%（向上取整）。无归属、疲劳致死或仅获生存分时不发奖。</p>
    </details>
    <details><summary>组队、混战与对战节奏</summary>
      <p><b>目标</b>蓝方为队友，红方为敌人。各自行动和计血，群攻只打敌人。倒下可观战，队友仍能赢。混战各自为战。</p>
      <p><b>队友出牌</b>队友每出一张牌或撤回，牌条都会更新。点「全场出牌」看顺序、目标和效果。未打出的手牌保密。</p>
      <p><b>集火</b>2v2 显示「等你先手」时，点敌人标记集火或直接出牌。队友优先跟打，也会救人、补刀。标记仅队内可见，可取消。</p>
      <p><b>待援</b>AI 队友尚未结束行动。点它看剩余手牌数，补能量或抽牌后它会重新选牌。轮流应战中，混编队伍由真人先行动。</p>
      <p><b>以一敌多</b>1 号位增加生命、力量和敏捷，每轮多 1 或 2 点能量并多抽同等张数。起始牌组的生命与力量补偿随角色和模式调整，详见席位上方。详细设置可调单人方生命。人机对战点 AI 席位可换位。</p>
      <p><b>对战节奏</b>经典用原生命，延长战局用 160% 生命，防爆发用 130% 生命及 25% 承伤上限。详细设置可单独调整。</p>
      <p><b>承伤上限</b>${capExplanation}</p>
      ${handbook?`<p><b>防集火</b>三人和四人混战可选。沿用防爆发数值，对不同攻击者分别格挡。你有 5 格挡，两人各打 8，共掉 6 血。同一人的连击共用一份格挡。</p>
      <p><b>留牌</b>点「留牌」再选高亮手牌，下轮少抽 1 张。不耗能，可取消。虚无、状态、诅咒、任务和自带保留的牌不能选。防集火默认开启，也可在详细设置打开。</p>`:''}
      <p><b>AI 打法</b>开战后点角色看打法，点「全场牌组」找应对。轻松更随性，标准会打组合，困难更看重配合和反制。发牌规则相同。</p>
    </details>
    <details><summary>角色、牌组与选牌</summary>
      ${handbook?`<p><b>${esc(activePack.name)} · ${esc(activePack.version)}</b></p>
      <p><b>起始牌组</b>使用角色的生命、遗物和全部起始牌。静默猎手 12 张，其他角色 10 张。</p>
      <p>储君金色星标单独扣辉星。亡灵契约师的奥斯提先承受格挡后的攻击。故障机器人按生成顺序激发充能球。</p>
      ${activePack.beta?'<p><b>愚者</b>起手 1 箭。射出后再打同一目标 3 次取回。自己的攻击出牌即计，多段逐击算，拔完可立即再射。其他人的攻击命中时计入。</p>':''}
      <p><b>牌池</b>任务、诅咒、状态和衍生牌不直接参与构筑。仅多人牌需要队友。详细设置可给所有人相同的随机诅咒。</p>`:''}
      <p><b>十轮三选一</b>每轮选 1 张或跳过。跳过不补选，全跳用起始牌组。确认前可撤回，AI 代选和超时只处理剩余轮次。</p>
      <p><b>亮牌</b>第 3、6 选全员完成后公开，跳过也显示。AI 会根据亮牌继续选。你撤回后，AI 已选的牌不变。开战后公开完整构筑，手牌和抽牌顺序隐藏。</p>
      <p><b>自由组牌</b>自选 10 张，可搜角色和通用牌。同名最多 2 张，牌池不足时放宽。${handbook?'勾选「加入事件牌和先古牌」可试用限定牌。牌组库提供流派示例，支持保存和复制牌码到联机房间。':''}</p>
      <p><b>30 选 10</b>从 30 张牌中选 10 张。${handbook?'构筑时勾选「保留起始牌组」会额外保留角色的整套起始牌。':''}</p>
      <p><b>抽弃牌</b>抽牌堆空时重洗弃牌堆。需要弃牌时，点要丢掉的手牌。</p>
      ${handbook?'<p><b>战中选牌</b>开启后在第 2、4、6、8 轮结束时三选一，放到抽牌堆顶，可跳过。越晚越易遇到稀有牌。与旅途选牌同轮时合并，可花金币刷新。</p>':''}
      <p><b>遗物奖励</b>开启后第 3、6 轮各选一件。永久效果持续至本场结束。</p>
    </details>
    <details><summary>战斗词条</summary>
      ${glossary.filter(([name])=>!handbook||!['中毒','力量','敏捷','燃血','电荷 / 魂火'].includes(name)).map(([k,v])=>`<p><b>${k}</b>${v}</p>`).join('')}
    </details>
    <details><summary>好友联机</summary>${web?`<p>创建房间并给好友留空位。复制邀请，或让好友点「加入房间」输入 6 位房间号。席位就绪后，房主点「开始对战」。</p>
      <p>房主刷新或关页会结束房间。PeerJS 协助直连，同房玩家可能看到网络地址，请只邀请熟人。直连受限时可换网络，或请电脑端房主发外网邀请。</p>`:`<p>房主双击「启动游戏.cmd」，创建房间并给好友留空位。同一网络复制局域网邀请。异地联机点「生成外网邀请」，复制网址给好友。打开链接输入昵称即可加入。</p>
      <p>失联约 25 秒后 AI 接管，原页面重连后交还操作。关闭服务窗口会结束所有房间。</p>`}</details>
    <p class="guide-empty" role="status" hidden>没找到相关规则，试试更短的关键词。</p>
  </div>`
}
function codex(page,filter){
  if(activePack.handbook){
    const groups=activePack.sections
    const tabs=[[-1,'全部'],...groups.map((s,i)=>[i,s.name])]
    const description=schools[page]?schools[page].perk+' '+schools[page].tip:'点击卡牌查看升级效果、来源和对战规则。'
    return `<div class="codex-tabs source-tabs">${pills('page',tabs,page)}</div><p class="desc-text">${esc(description)}</p>${searchCards(indexKeys(page),filter)}`
  }
  const count=schools.length
  const tabs=schools.map((s,i)=>[i,esc(s.name)])
  if(activePack.neutral.length)tabs.push([count,'通用'])
  tabs.push([count+1,'遗物'])
  return `<div class="codex-tabs">${pills('page',tabs,page)}</div>
  ${page===count+1?`<div class="relic-library">${Object.keys(relics).map(id=>relicCard(id)).join('')}</div>`:
    `<p class="desc-text">${schools[page]?schools[page].perk+' '+schools[page].tip:'所有角色在构筑模式中均可能获得这些卡牌。'}</p>${searchCards(indexKeys(page),filter)}`}`
}
function relicCard(id,act='',i=0){
  const r=relics[id]
  const inner=art(r.art)+`<div><h3>${r.name}</h3><p>${r.desc}</p></div>`
  return act?btn(act,inner,'relic',`data-i="${i}"`):`<div class="relic">${inner}</div>`
}
function settings(pref){
  const pace=pref.slow?'slow':'steady'
  const tabs=[['steady','舒适'],['slow','从容']].map(([id,label])=>
    btn('tempo',label,'',`data-value="${id}" aria-pressed="${pace===id}"`)).join('')
  const acceleration=btn('speed',pref.fast?'已开启':'已关闭',pref.fast?'on':'',`aria-label="3 倍加速" aria-pressed="${!!pref.fast}"`)
  return `<section class="tempo"><header><b>动画节奏</b><small>单机结算手动继续</small></header><div role="group" aria-label="动画节奏">${tabs}</div>
    <section class="option"><b>${icon('echo',18)} 3 倍加速</b>${acceleration}</section>
    <p>影响过场、出牌、回放和单机 AI。联机仅调整本机动画。</p></section>`+
    `<div class="option"><b>智能辅助</b>${btn('toggle',pref.assist?'已开启':'已关闭',pref.assist?'on':'',`data-field="assist" aria-label="智能辅助" aria-pressed="${!!pref.assist}"`)}</div>
    <p class="desc-text">金色 ✦ 推荐下一步，虚线箭头指向建议目标。橙红色 − 提示移除或弃牌。由你手动操作。</p>`+
    ['muted','motion','keys'].map((key,i)=>`<div class="option"><b>${['静音','减少动态效果','显示键位'][i]}</b>${btn('toggle',pref[key]?'已开启':'已关闭',pref[key]?'on':'',`data-field="${key}" aria-pressed="${!!pref[key]}"`)}</div>`).join('')+
    '<p class="desc-text">设置和单机进度保存在本浏览器。</p>'
}

function packsForm(hasCustom){
  return `<div class="pack-form">
    <div class="pack-now">${icon('deck',26)}<div><b>${esc(activePack.name)}</b>
      <small>${activePack.practice?'无人物的规则练习':schools.length+' 个角色'} · ${catalogCount()} 种牌</small></div></div>
    ${!activePack.handbook?btn('beta-pack',icon('deck')+' 尖塔 2 · '+roster.version+' · '+roster.count+' 种牌','primary wide'):'<small>Public Beta '+roster.version+' · 使用本地资料</small>'}
    <h4>导入自定义卡表</h4>
    <p>选择一个完整的 JSON、CSV 或 TSV 文件，也可以直接粘贴表格。支持一张表内多个角色，初始张数为 0 的牌只参加构筑。</p>
    <div class="file-row">
      <label class="secondary" for="packfile">${icon('enter',17)} 选择卡表文件</label>
      <input type="file" id="packfile" accept=".json,.csv,.tsv,.txt,application/json,text/csv" hidden>
      ${btn('download-sheet',icon('down',17)+'表格模板','text-btn')}
      ${btn('example-sheet','填入示例','text-btn')}
    </div>
    <textarea id="sheet" aria-label="角色与卡牌数据" placeholder="粘贴 JSON 或带有表头的表格，支持复制电子表格中的多行多列。" spellcheck="false"></textarea>
    <p id="check-pack" role="status">载入前可先校验。未通过的卡表不会覆盖当前进度。</p>
    <div class="pack-actions">${btn('check-pack','校验卡表','secondary')+btn('use-pack','载入整套卡牌','primary')}</div>
    <div class="select-pack"><h4>其他卡包</h4>
    ${hasCustom&&!activePack.custom?btn('stored-pack',icon('deck',16)+'上次导入','secondary'):''}
    ${!activePack.practice?btn('practice-pack','基础练习','secondary'):''}
    ${!activePack.sample?btn('sample-pack','原创示例 · 6 个流派','secondary'):''}</div>
    <small>单机数据保存在当前浏览器。房主创建联机房间时会分享卡表文字和规则，内嵌插图仅用于本机。详细字段见项目的卡包说明。</small>
  </div>`
}

function indexKeys(i){
  if(activePack.handbook)return activePack.sections[i]?.keys||activePack.sections.flatMap(s=>s.keys)
  return schools[i]?.library||family(i)
}
function newFilter(){return {term:'',page:0,picked:false}}
function matchesCard(c,term,cost=c.cost,catalog=false){
  const needle=term.trim().toLowerCase()
  if(!needle)return true
  const fields=[c.name,c.english,c.id,c.pool,c.desc,c.type,c.rarity,c.direction,c.tags,c.multi?'仅多人':'',c.starCost||c.xStars?'辉星':'',c.all?'群体':'',c.timingLabel]
  // Acquisition notes can name unrelated cards (e.g. both Strike and Defend).
  if(catalog)fields.push(c.sourceHint,c.note,c.adapt,cards[c.upgrade]?.timingLabel,c.teamInfo?.actor,c.teamInfo?.recipient,c.teamInfo?.detail)
  const haystack=fields.join(' ').toLowerCase()
  return needle.split(/\s+/).every(part=>/^(\d+|x)费$/.test(part)?!c.unplayable&&(c.xCost?'x':cost)+'费'===part:haystack.includes(part))
}
function cardIndex(keys,filter,p,limit){
  const list=keys.map((key,index)=>({key,index})).filter(({key,index})=>
    (!p||!filter.picked||p.picks.includes(index))&&matchesCard(cards[key],filter.term,cards[key].cost,true))
  const pageSize=30,max=Math.max(1,Math.ceil(list.length/pageSize))
  const page=filter.page=Math.max(0,Math.min(filter.page,max-1))
  const visible=list.slice(page*pageSize,(page+1)*pageSize)
  const html=visible.map(({key,index})=>{
    if(!p)return card(key)
    const amount=p.picks.filter(i=>i===index).length
    const full=amount>=limit||p.deck.length>=10
    const attrs=`data-i="${index}" ${p.lock||full?'disabled':''}`
    const remove=btn('remove','− 移除','remove-card',`data-i="${index}" ${p.lock?'disabled':''} aria-label="移除 ${esc(cards[key].name)}"`)
    return `<div class="index-tile">${card(key,'pick',attrs,amount?'in-deck':'')}
      <div>${amount?remove:'点击添加'}<b>${amount} / ${limit}</b></div></div>`
  }).join('')
  return `<div class="index-nav">
      <small>${list.length} 种</small>
      ${p?btn('selected-only',filter.picked?'看全部':'看已选','text-btn'):''}
      ${max>1?btn('index-prev',icon('back',16),'text-btn','aria-label="上一页" '+(page===0?'disabled':''))+
        `<span>${page+1}/${max}</span>`+btn('index-next',icon('arrow',16),'text-btn','aria-label="下一页" '+(page===max-1?'disabled':'')):''}
    </div>
    <div class="${p?'offer many':'gallery'}">${html||'<p class="empty index-empty">没有匹配的牌</p>'}</div>`
}
function searchCards(keys,filter=newFilter(),p=null,limit=0){
  return `<section class="card-index ${p?'deckbuilder':''}">
      <input aria-label="搜索卡牌" id="card-search" type="search" autocomplete="off" placeholder="搜牌名、费用、稀有度、时效或效果" value="${esc(filter.term)}">
      <div id="card-results">${cardIndex(keys,filter,p,limit)}</div>
    </section>`
}

function detailBody(key){
  const c=cards[key],base=cards[c.gemBase||c.enchantBase||c.base]||c,up=cards[c.upgrade]
  const variants=[base,...(up&&up.id!==base.id?[up]:[])]
  const explain=variants.some(item=>item.desc.length>22||faceText(item)!==item.desc)
  const tags=[c.pool,c.rarity,c.direction,c.multi?'仅多人':''].filter(Boolean)
  const links=c.related?.filter(id=>cards[id])||[]
  const label=c.enchant?'已附魔 · '+c.enchant:c.rarity==='先古'?'先古赐福限定':c.pool==='事件'?'事件途径限定':!c.buildable?'不参与常规构筑':c.multi?'需要有队友的席位':'可参与构筑'
  return `<header><h2>${esc(base.name)} <small>${esc(base.english)}</small></h2>${tool('dismiss-detail','close','关闭详情')}</header>
    <section class="dialog-scroll">
    <p class="card-meta">${tags.map(esc).join(' · ')}　${label}</p>
    ${c.gemReplay?'<p class="change-note"><b>未掘宝石 · 重放 ×'+c.gemReplay+'</b>　本场战斗中，每次打出这张牌后，免费再打出 '+c.gemReplay+' 次，共 '+(1+c.gemReplay)+' 次。</p>':''}
    <div class="compare">${variants.map((item,i)=>`<div><h3>${i?'升级效果':'基础效果'}${item.timingLabel?'<small>'+esc(item.timingLabel)+'</small>':''}</h3>${card(item.id,'show-face','tabindex="-1"')}${explain?'<p>'+esc(item.desc)+'</p>':''}</div>`).join('')}</div>
    ${c.teamInfo?'<p class="change-note"><b>触发或计数</b>　'+esc(c.teamInfo.actor)+'<br><b>作用对象</b>　'+esc(c.teamInfo.recipient)+(c.teamInfo.detail?'<br>'+esc(c.teamInfo.detail):'')+'</p>':''}
    ${c.adapt?'<p class="change-note"><b>对战调整</b>　'+esc(c.adapt)+'</p>':''}
    ${c.variants?'<div class="variants">'+c.variants.map(v=>'<p><b>'+esc(v.name)+'</b>　'+esc(v.effect)+'</p>').join('')+'</div>':''}
    ${c.note?'<p>'+esc(c.note)+'</p>':''}
    ${c.sourceHint?'<p><b>获取途径</b>　'+esc(c.sourceHint)+'</p>':''}
    ${links.length?'<div class="relations">相关牌 '+links.map(id=>btn('inspect',esc(cards[id].name),'secondary',`data-ref="${esc(id)}"`)).join('')+'</div>':''}
    <small>${activePack.version} · ${esc(base.id)}</small>
    </section>`
}

;
// orders





// A packet belongs to the play which created it. Its arrival, its source
// round and the round in which the defender gains block need not coincide.
function playsOf(g,p,previous=false){
  if(g.rules.mode==='relay')return g.active===p.id?p.played:p.recent?.plays||p.played
  if(previous)return g.round>1&&g.last?.round===g.round-1&&g.last.bout===g.series?.bout?
    g.last.events.find(e=>e.id===p.id)?.plays||[]:[]
  return p.played
}
function packetSource(g,m,future,queue){
  if(m.card!=null||m.orb||m.pure||!m.dmg)return m
  // Old saves have ordered plays but no packet links. Only match an entire
  // series of simple, directed attacks, with identical targets and hit counts.
  const previous=g.rules.mode==='echo'&&!future
  const plays=playsOf(g,g.players[m.from],previous)
  const candidates=[]
  for(const [step,play] of plays.entries()){
    const c=cards[play.key]
    if(!c||c.random)return m
    if(c.hit&&(c.all||play.to===m.to))candidates.push({c,step})
  }
  const strikes=queue.filter(x=>x.from===m.from&&x.to===m.to&&x.dmg&&!x.pure&&!x.orb)
  if(strikes.length!==candidates.length||strikes.some((x,i)=>{
    const c=candidates[i].c
    return (c.times||1)!==(x.times||1)||(c.vulnerable||0)!==(x.vulnerable||0)||x.card&&x.card!==c.id
  }))return m
  const match=candidates[strikes.indexOf(m)]
  return match?{...m,card:match.c.id,step:match.step,legacy:true}:m
}
function orderBook(g,forecasts){
  const now=[],next=[]
  for(const t of g.players){
    const x=forecasts[t.id]
    const hits=new Map((x.hits||[]).filter(h=>h.pos!=null).map(h=>[h.pos,h]))
    // Echo shares actual casts within the team, never a rival's queued
    // attacks or passive effects projected for the end of the round.
    for(const future of g.rules.mode==='clash'?[false]:[false,true]){
      const queue=future?x.next:x.inbound
      for(const [pos,original] of queue.entries()){
        if(original.gift?.spentTags)continue
        if(future&&g.rules.mode==='echo'){
          const actor=g.players[original.from]
          if(actor?.team!==g.players[g.me].team||original.step==null||
            !original.card||actor.played[original.step]?.key!==original.card)continue
        }
        const m=packetSource(g,original,future,queue)
        const raw=future?plannedDamage(g,t,m):packetDamage(t,m)
        const hit=future?null:hits.get(pos)
        const attack=hit?.value??(!future&&x.hits&&!Array.isArray(x.hits[0])?0:raw)
        const direct=m.direct||0
        const sent=m.round??(g.rules.mode==='echo'&&!future&&!m.aid&&!m.gift?g.round-1:g.round)
        const item={m,from:m.from,to:m.to,sent,future,raw,hit,attack,direct,amount:attack+direct}
        ;(future?next:now).push(item)
      }
    }
  }
  return {now,next}
}
function castPlan(round,plays,rows){
  const steps=plays.map((play,index)=>({play,rows:rows.filter(a=>a.sent===round&&a.m.step===index&&a.m.card===play.key)}))
  return {round,plays,rows,steps}
}
// The public replay and settlement details belong to the incoming hits.
// In Echo current aid is immediate, so it mustn't attach to an older card
// which happens to share its name and play index.
function fieldPlan(g,p,orders){
  const echo=g.rules.mode==='echo',relay=g.rules.mode==='relay'
  const rows=orders.now.filter(a=>a.from===p.id)
  if(relay)rows.push(...orders.next.filter(a=>a.from===p.id))
  const recent=relay&&g.active!==p.id?(p.recent||[g.last,...(g.prior||[]).slice().reverse()]
    .find(f=>f?.bout===g.series?.bout&&f?.by.includes(p.id))):null
  const round=echo?g.round-1:recent?.round??g.round
  const plays=recent?.events?.find(e=>e.id===p.id)?.plays||playsOf(g,p,echo)
  return castPlan(round,plays,rows)
}
const orbLabel=kind=>orbNames[kind]?orbNames[kind]+'球':({power:'能力触发',song:'旋律',chord:'和弦'})[kind]
function originLabel(m,recorded){
  if(m.foul)return '污浊药水'
  if(m.gear)return esc(m.gear)
  const label=recorded?.[m.card]||cards[m.card]?.name
  const spell=orbLabel(m.orb)
  return label?esc(label)+(spell?' · '+spell:''):spell||'其他效果'
}
const orderSeatLabel=(g,id)=>id===g.me?'你':esc(g.players[id].name)
const signed=n=>n>0?'+'+n:String(n)
function orderEffects(m){
  const gift=m.gift||{}
  const when=m.delayed||gift.deferred?'下轮':''
  const instant=m.counterDone?'出牌时':''
  const aid=[m.aid&&'队友格挡 +'+m.aid,gift.intercept&&'替队友承受攻击',
    gift.energy&&'队友'+when+'能量 +'+gift.energy,gift.draw&&'队友'+when+'抽 '+gift.draw+' 张',
    gift.ball&&'传球 · 基础伤害 '+cards[gift.ball].hit,gift.tag&&'队友下次攻击该目标时重放',
    gift.shivs&&when+'小刀 +'+gift.shivs,gift.joys&&when+'喜悦 +'+gift.joys,
    gift.souls&&'抽牌堆加入灵魂 ×'+gift.souls,gift.summon&&'召唤 '+gift.summon,
    gift.forge&&'铸造 '+gift.forge,gift.zero&&'零费攻击每段 +'+gift.zero,
    gift.plasma&&'等离子 +'+gift.plasma,gift.search&&when+'检索 '+gift.search+' 张',
    gift.bin&&'弃牌堆加入复制品',gift.card&&when+'获得随机无色牌',
    gift.power&&'队友力量 +'+gift.power+'（本场战斗）',gift.dex&&'队友临时敏捷 +'+gift.dex,
    gift.choir&&'队友免费出牌 '+gift.choir+' 次',
    gift.tempPower&&'队友临时力量 +'+gift.tempPower,gift.poison&&'队友攻击附毒 '+gift.poison,
    gift.vigor&&'队友活力 +'+gift.vigor,gift.stretch&&'队友拉伸 +'+gift.stretch].filter(Boolean)
  return [...aid,m.gift&&!aid.length&&'支援队友',m.doom&&'灾厄 '+m.doom,
    m.poison&&'中毒 '+m.poison,m.weak&&instant+'虚弱 '+m.weak,m.frail&&'脆弱 '+m.frail,
    m.vulnerable&&'易伤 '+m.vulnerable,m.giftStrength&&'目标力量 +'+m.giftStrength,
    m.strDown&&instant+'目标力量 −'+m.strDown,m.sap&&instant+'暂时减力量 '+m.sap,
    m.strip&&'清除格挡',m.execute&&'处决阈值 '+m.execute,m.teamMult&&'队友攻击 ×'+m.teamMult]
    .filter(Boolean).join(' · ')
}
function attackFormula(g,row){
  const {m,raw,attack,to,future}=row
  if(!m.dmg)return m.beforeCounter?m.beforeCounter+' → 削弱后 0':''
  const n=m.times||1,unit=m.dmg/n
  const c=cards[m.card],t=g.players[to]
  const state=future&&g.rules.mode==='echo'?g.projection?.[to]?.nextStatus||t:t
  const bonus=(m.strength||0)+(m.vigor||0)
  const parts=[String(c?.hit||0)]
  if(c?.perVulnerable&&m.vulStacks)parts.push(' + '+c.perVulnerable+' × '+m.vulStacks+' 层')
  if(m.strength)parts.push((m.strength>0?' + ':' − ')+'力量 '+Math.abs(m.strength))
  if(m.vigor)parts.push(' + 活力 '+m.vigor)
  const base=c?.hit+bonus+(c?.perVulnerable||0)*(m.vulStacks||0)
  let expr=c?.hit&&unit===base&&parts.length>1?'（'+parts.join('')+'）':String(unit)
  const weak=m.weakFactor||.75
  if(m.weakened){
    if(base>0&&Math.floor(base*weak)===unit)expr='向下取整（（'+parts.join('')+'）× 虚弱 '+weak+'）'
    else expr='虚弱后 '+unit
  }
  const multiplier=Number(((state.kit?.amplify?2:1.5)+(m.severity||0)/100).toFixed(4))
  if(raw!==m.dmg){
    if(Math.floor(unit*multiplier)===raw/n){
      expr+=' × 易伤 '+multiplier
      if(!Number.isInteger(unit*multiplier))expr='向下取整（'+expr+'）'
    }else expr+=' → 易伤后 '+raw/n
  }
  if(n>1)expr+=' × '+n+' 段'
  if(expr!==String(raw))expr+=' = '+raw
  if(attack!==raw)expr+=' → 减伤或增幅后 '+attack
  if(m.beforeCounter&&m.beforeCounter!==m.dmg&&!m.weakened&&expr===String(raw))
    expr=m.beforeCounter+' → 降力后 '+raw
  return expr
}
function damageSum(rows){
  const hits=rows.filter(a=>a.amount).map(a=>a.amount)
  const total=hits.reduce((a,b)=>a+b,0)
  return hits.length>1?hits.join(' + ')+' = '+total:String(total)
}
function packetLine(g,row){
  const {m,from,to,attack,direct,hit}=row
  const extra=[orderEffects(m),m.redirected!=null?'替'+orderSeatLabel(g,m.redirected)+'承受':'',hit?.nether&&'幽冥之界 · 灾厄 +'+hit.nether].filter(Boolean).join(' · ')
  const impact=[m.dmg&&'伤害 '+attack,direct&&'直接失血 '+direct,extra,hit?.blocked&&'挡下 '+hit.blocked,hit?.wuppy&&'瓦皮挡 '+hit.wuppy,hit?.pet&&'奥斯提挡 '+hit.pet,hit?.buffered&&'缓冲 '+hit.buffered,hit?.coated&&'附毒 '+hit.coated].filter(Boolean).join(' · ')
  const formula=attackFormula(g,row)
  return `<p class="packet-line"><b>${originLabel(m)}</b>　${orderSeatLabel(g,from)} → ${orderSeatLabel(g,to)}　${impact}${formula&&formula!==String(attack)?'<small>'+formula+'</small>':''}</p>`
}
function hitReview(hits,recorded,names){
  return (hits||[]).filter(h=>h.value).map(h=>{
    const label=h.card||h.orb||h.gear||h.foul?originLabel(h,recorded):'攻击'
    const actor=names?esc(names[h.id])+' · ':''
    return actor+label+' '+(h.times>1?h.value/h.times+'×'+h.times+'＝':'')+h.value+(h.blocked?'（挡下 '+h.blocked+'）':'')+(h.wuppy?'（瓦皮挡 '+h.wuppy+'）':'')+(h.coated?'（附毒 '+h.coated+'）':'')+(h.nether?'（幽冥之界 · 灾厄 +'+h.nether+'）':'')
  }).join('、')
}

function orderTarget(g,p,play,c,rows){
  const label=id=>id===p.id?'自身':id===g.me?'你':(g.players[id].team===g.players[g.me].team?'队友·':'对手·')+orderSeatLabel(g,id)
  const affected=[...new Set(rows.map(a=>a.m.redirected??a.to))]
  const intercept=rows.find(a=>a.m.redirected!=null)
  if(intercept&&!c.all)return label(intercept.m.redirected)+'（'+label(intercept.to)+'拦截）'
  if(c.all||play.all)return '全体敌人'+(affected.length?'（'+affected.map(label).join('、')+'）':'')
  if(c.random)return '随机目标'+(affected.length?' · '+affected.map(label).join('、'):'')
  if(c.team||c.choir)return '施放方全体'
  return label(play.to)
}
function playChanges(play){
  const changes=[]
  if(play.guard)changes.push('自身格挡 '+signed(play.guard))
  const c=cards[play.key]
  if(play.vulStacks!=null)changes.push('易伤 '+play.vulStacks+' 层')
  if(play.hurtTrigger!=null)changes.push(play.hurtTrigger?'已失血 · 连击触发':'未失血 · 单次攻击')
  if(play.thrashGain)changes.push('此牌下次起每击 '+signed(play.thrashGain)+'（本场战斗）')
  const temporary=play.tempPower??(c?.tempPower?play.power||0:0)
  const lasting=(play.power||0)-temporary
  if(lasting)changes.push('自身力量 '+signed(lasting)+'（本场战斗）')
  if(temporary)changes.push('自身力量 '+signed(temporary)+'（仅本回合）')
  if(c?.giftStrength)changes.push('攻击结算后目标力量 '+signed(c.giftStrength)+'（本场战斗）')
  if(play.gain)changes.push('能量 '+signed(play.gain))
  if(play.draw)changes.push('抽 '+play.draw+' 张')
  if(play.max)changes.push('生命上限 '+signed(play.max))
  if(play.hp)changes.push('生命 '+signed(play.hp))
  return changes.join(' · ')
}
function rowEffect(g,row,showTarget){
  const {attack,direct,hit,m}=row
  const title=showTarget?(m.redirected!=null?orderSeatLabel(g,m.redirected)+' → '+orderSeatLabel(g,row.to)+'拦截':orderSeatLabel(g,row.to))+'　':''
  const damage=attackFormula(g,row)
  const extra=[orderEffects(m),hit?.wuppy&&'瓦皮挡 '+hit.wuppy,direct&&'直接失血 '+direct,hit?.blocked&&'挡下 '+hit.blocked,hit?.pet&&'奥斯提挡 '+hit.pet,hit?.buffered&&'缓冲 '+hit.buffered].filter(Boolean)
  if(hit?.nether)extra.push('幽冥之界 · 灾厄 +'+hit.nether)
  if(hit?.blocked&&hit.value>hit.blocked+(hit.wuppy||0)+(hit.pet||0)+(hit.buffered||0))
    extra.push('穿透 '+(hit.value-hit.blocked-(hit.wuppy||0)-(hit.pet||0)-(hit.buffered||0)))
  return `<span class="order-effect">${title}${damage?'<strong>'+(damage===String(attack)?'伤害 ':'')+damage+'</strong>':''}${extra.map(x=>'<span>'+x+'</span>').join('')}</span>`
}
function playRows(g,p,plays,rows){
  const visible=rows.filter(a=>a.from===p.id)
  const orphans=visible.filter(a=>a.m.step==null||plays[a.m.step]?.key!==a.m.card)
  const linked=visible.filter(a=>!orphans.includes(a))
  const html=plays.map((play,i)=>{
    const c=cards[play.key]
    if(!c)return ''
    const matches=linked.filter(a=>a.m.step===i)
    const targets=new Set(matches.map(a=>a.to))
    const role=orderTarget(g,p,play,c,matches)
    const cost=play.copy?'复打':play.auto?'自动':(play.cost==null?'牌面 ':'')+(play.cost??c.cost)+' 费'+(play.stars?' · '+play.stars+' 星':'')
    const change=playChanges(play)
    const hint=!matches.length&&!change?esc(c.desc||c.text):''
    const thumbnail=c.art!=null?art(c.art):icon('deck',22)
    const timing=c.timingLabel&&!change.includes('（'+c.timingLabel+'）')?'<small>'+esc(c.timingLabel)+'</small>':''
    const content=`<span class="order-no">${i+1}</span>${thumbnail}<span class="order-body"><span class="order-title"><b>${esc(c.name)}</b><small>${cost}</small><span>→ ${role}</span>${timing}</span>
      ${matches.map(a=>rowEffect(g,a,targets.size>1||c.all&&matches.length>1)).join('')}
      ${change?'<span class="order-change">'+change+'</span>':''}
      ${hint?'<span class="order-hint">'+hint+'</span>':''}</span>`
    return c.base?btn('inspect',content,'order-card',`data-ref="${esc(c.id)}" title="查看${esc(c.name)}"`):'<div class="order-card">'+content+'</div>'
  }).join('')
  return '<div class="order-rows">'+html+orphans.map(a=>packetLine(g,a)).join('')+'</div>'
}
function playSequence(g,p,plays,rows=[]){
  return plays.map((a,i)=>{
    const c=cards[a.key]
    if(!c)return ''
    const change=playChanges(a)
    const cost=a.auto?a.copy?'复打':'自动':a.cost==null?'':a.cost+' 费'+(a.stars?' · '+a.stars+' 星':'')
    const detail=[cost,change].filter(Boolean).join(' · ')
    const matches=rows.filter(r=>r.m.step===i&&r.m.card===a.key)
    return `<span class="brief-play"><i>${i+1}</i><b>${esc(c.name)}</b> → ${orderTarget(g,p,a,c,matches)}${detail?'<small>'+detail+'</small>':''}</span>`
  }).join('')
}

;
// records


// Search the names on the actual play rows. Hit descriptions, status text and
// the live forecast can repeat a name without anyone playing another card.
function recordSearch(names,scope,me,historyLink=false){
  const players=names.map((name,id)=>`<option value="${id}">${id+1} · ${esc(name)}${id===me?'（我）':''}</option>`).join('')
  return `<div class="record-search" role="search" aria-label="查找出牌">
    <input type="search" aria-label="按牌名查找出牌" placeholder="查找牌名" autocomplete="off" spellcheck="false">
    ${players?'<select aria-label="出牌玩家"><option value="">所有玩家</option>'+players+'</select>':''}
    <button type="button" class="record-reset" disabled>重置</button>
    <div class="record-meta">
      <span>${esc(scope)}</span><span class="record-count" role="status"></span>
      ${historyLink?'<small>选择玩家可查历轮</small>'+btn('player-record','该玩家历轮出牌 ›','text-btn','hidden'):''}
    </div>
  </div>
  <p class="record-empty" hidden>没有匹配的出牌<br><small>可以只输入牌名的一部分，或重置筛选。</small></p>`
}

function recordTerm(name){
  return name.normalize('NFKC').replace(/\s/g,'').toLowerCase()
}
function filterRecords(bar,loadOlder){
  const area=bar.closest('.dialog-scroll'),seat=bar.querySelector('select')?.value||''
  const term=recordTerm(bar.querySelector('input').value)
  const active=!!(term||seat),wasActive=bar.classList.contains('filtering')
  bar.classList.toggle('filtering',active)
  bar.querySelector('.record-reset').disabled=!active
  const link=bar.querySelector('[data-act="player-record"]')
  if(link){
    link.hidden=!seat
    link.dataset.i=seat
    bar.querySelector('small').hidden=!!seat
  }
  // Solo games retain older rounds locally. Build them once per dialog and
  // only on demand, leaving the network snapshot and normal log unchanged.
  const older=area.querySelector('.record-older')
  if(active&&older&&!older.firstElementChild)older.innerHTML=loadOlder()
  let total=0
  for(const entry of area.querySelectorAll('[data-record]')){
    let hits=0
    for(const name of entry.querySelectorAll('.brief-play>b,.order-title>b')){
      const match=active&&(!seat||name.closest('[data-actor]').dataset.actor===seat)
        &&recordTerm(name.textContent).includes(term)
      name.classList.toggle('record-match',match)
      if(match)hits++
    }
    entry.hidden=active&&!hits
    if(entry.tagName==='DETAILS'){
      if(active&&!wasActive)entry.dataset.expanded=String(entry.open)
      if(active)entry.open=!!hits&&!total
      else if(wasActive)entry.open=entry.dataset.expanded==='true'
      entry.querySelector('.record-hits').textContent=hits?'匹配 '+hits+' 张':''
    }
    total+=hits
  }
  bar.querySelector('.record-count').textContent=active?'匹配 '+total+' 张':''
  area.querySelector('.record-empty').hidden=!active||!!total
  area.scrollTop=0
}

function bindRecordSearch(layers,loadOlder){
  layers.addEventListener?.('input',e=>{
    const bar=e.target.closest('.record-search')
    if(bar)filterRecords(bar,loadOlder)
  })
  layers.addEventListener?.('click',e=>{
    if(!e.target.matches('.record-reset'))return
    const bar=e.target.closest('.record-search'),select=bar.querySelector('select')
    if(select)select.value=''
    bar.querySelector('input').value=''
    filterRecords(bar,loadOlder)
  })
}

;
// opponent






function equipment(p){
  const s=schools[p.school],items=[...p.relics,...(p.trip?.items||[])]
  const rows=items.map(id=>{
    const gear=relics[id]||travelGoods[id]
    if(!gear)return ''
    const hp=id==='WUPPY'?' · 剩余 '+(p.kit?.wuppy||0)+' 生命':''
    return '<div>'+art(gear.art)+'<p><b>'+esc(gear.name)+hp+'</b><br>'+esc(gear.desc||gear.text)+'</p></div>'
  }).join('')
  return `<section class="gear-history"><h4>持有遗物 · ${items.length+Number(!!s.relic)}</h4>
    ${s.relic?'<div>'+icon('trophy',24)+'<p><b>'+esc(s.relic)+' · 起始</b><br>'+esc(s.perk.replace(s.relic+' · ',''))+'</p></div>':''}
    ${rows||(!s.relic?'<p>还没有遗物。</p>':'')}</section>`
}
function powerLine(p){
  const temp=p.kit?.round?.tempPower||0
  return `<p class="power-line"><b>当前力量 ${p.power}</b>${temp?'　其中 '+temp+' 点仅本回合':''}　普通力量持续到本场战斗结束。</p>`
}
function opponentHistory(g,p){
  const n=p.relics.length+(p.trip?.items.length||0)+Number(!!schools[p.school].relic)
  return powerLine(p)+btn('player-record',icon('note',17)+'查看遗物（'+n+'）与历轮出牌','secondary wide',`data-i="${p.id}"`)
}
function playerRecord(g,p,rows){
  let previous
  const search=rows?.length?recordSearch([],'历轮出牌 · 新到旧'):''
  return search+powerLine(p)+equipment(p)+'<h4>已结算出牌 · 新到旧</h4>'+
    (rows==null?'<p>正在读取战报…</p>':rows.length?rows.map((e,i)=>{
      const fresh=e.bout&&e.bout!==previous
      previous=e.bout
      const names=e.plays.map(a=>cards[a.key]?.name).filter(Boolean)
      const power=e.powerAfter==null?'':' · 结算后力量 '+e.powerAfter
      const chain=names.join(' → ')||'未出牌'
      return `${fresh?'<h4 class="past-bout">第 '+e.bout+' 小局</h4>':''}<details class="past-hand" data-record ${i===0?'open':''}>
        <summary>${e.bout?'<b class="record-bout">第 '+e.bout+' 局 · </b>':''}<b>第 ${e.round} 轮</b> · ${names.length} 张${power}<b class="record-hits"></b><span>${esc(chain)}</span></summary>
        ${e.drinks?.length?'<p>药水 · '+e.drinks.map(esc).join('、')+'</p>':''}
        ${playRows(g,p,e.plays,[])}
      </details>`
    }).join(''):'<p>还没有结算过的回合。点「'+(g.players.length>2?'全场出牌':'对手出牌')+'」查看当前已公开的行动。</p>')
}

;
// core/strategy



// The style is a preference, not an order. Survival, actual damage, allied
// rescues and finishing blows are evaluated separately by the combat planner.
const botStyles={
  rush:{name:'速攻',ally:'偏爱低费连击。先标记集火目标，有余力可帮它补牌。',tip:'偏爱低费连击。先挡第一波，多段攻击怕减力量。',attack:1.115,block:.89,setup:.78,status:.92,dot:.87},
  counter:{name:'反击',ally:'偏爱格挡和反伤。留意敌方目标，集中火力补刀。',tip:'偏爱格挡和反伤。遇上厚盾可先强化，或用中毒绕过。',attack:.985,block:1.135,setup:.97,status:1,dot:.97},
  growth:{name:'成长',ally:'偏爱先强化。前几轮可帮它挡伤或补能。',tip:'愿意先花能量强化。趁它准备时抢攻。',attack:.93,block:.97,setup:1.42,status:.94,dot:1},
  control:{name:'控制',ally:'偏爱削弱敌人。看清易伤生效轮次，再集中进攻。',tip:'偏爱减力量和施加负面效果。留意虚弱，别把输出全押在连击上。',attack:.95,block:1.02,setup:.97,status:1.46,dot:1.04},
  attrition:{name:'消耗战',ally:'偏爱持续伤害和续航。注意敌方预计掉血，避免重复补刀。',tip:'偏爱持续伤害和续航。先看毒与灾厄，别只顾叠盾。',attack:.97,block:1.065,setup:1.09,status:1,dot:1.42}
}

// Start with a legal character template. Some styles swap one flex slot
// from the actual offer. Never consult another player's private selection.
const templateFor={
  iron:   {rush:[1],counter:[0],growth:[1,'双重打击','非凡技艺'],control:[0,'耸肩无视','黑暗镣铐'],attrition:[2,'灰烬打击','炸弹']},
  silent: {rush:[0],counter:[2,'生存者','扫腿'],growth:[0,'斗篷与匕首','非凡技艺'],control:[2,'生存者','尖啸'],attrition:[1]},
  regent: {rush:[0],counter:[1],growth:[1,'战火铸就','剑圣'],control:[2,'君权自授','震荡波'],attrition:[2,'君权自授','炸弹']},
  necro:  {rush:[0],counter:[0,'护卫','违逆'],growth:[2],control:[2,'守墓人','弱化之触'],attrition:[1]},
  defect: {rush:[0],counter:[1],growth:[2],control:[0,'球状闪电','光束射线'],attrition:[1,'寒流','滚石']},
  fool:   {rush:[0],counter:[1],growth:[2],control:[0,'持弓猛击','蹒跚射击'],attrition:[2,'苦闷','滚石']}
}
function botTemplate(p,plan,ideas,cards){
  const [base,from,to]=templateFor[p.kit.role]?.[plan.style]||[0]
  const indices=(ideas[base]||ideas[0]).indices.slice()
  if(from){
    const slot=indices.findIndex(i=>cards[p.offers[i]].code===from)
    const swap=p.offers.findIndex(k=>cards[k].code===to)
    if(slot>=0&&swap>=0&&!indices.includes(swap))indices[slot]=swap
  }
  return indices
}

const chainCard=c=>c.times>1||c.shivs||c.bounces||c.xCost&&c.hit||c.shivsAfter
const repeatDamage=c=>c.venom||c.doom||c.delay||c.blastNext||c.code==='毒雾'||c.code==='滚石'
const scalingCard=c=>c.ability||c.power||c.dex||c.focus||c.grow||c.growBlock||c.ritual||c.forge||c.plated
const directHit=c=>c.hit||c.shivs||c.lightning||c.direct||c.shoot||c.slam||c.osty||c.type==='攻击'
const disruption=c=>c.sap||c.weak||c.strDown||c.vulnerable||c.frail||c.stun
const retaliate=c=>c.barrier||c.thorns||c.thornAura
const supportBlock=c=>c.guard||c.aid||c.frost||c.summon||c.plated||c.teamGuard
const threatLevel=x=>Math.max(0,Math.min(1,x))

// During the draft these are *only* the shared rows. In combat the same
// aggregated permanent deck that a player can inspect replaces the rows.
// Normalize per enemy, so a long deck and a four-seat table don't cause a
// larger response just by exposing more cards. A pass conveys no evidence.
function readThreat(pairs,cards,draft){
  let n=0,chain=0,burst=0,wall=0,grow=0,slow=0,strikes=0
  for(const [key,count] of pairs){
    const c=cards[key]
    if(!c)continue
    n+=count
    if(c.type==='攻击'||c.hit||c.shivs||c.shoot)strikes+=count
    if(chainCard(c))chain+=count
    if((c.hit||0)*(c.times||1)>=12||c.shivs>=2||c.slam||c.xCost&&c.hit)burst+=count
    if((c.guard||0)*(c.blocks||1)>=9||c.plated||c.frost||c.slam||retaliate(c))wall+=count
    if(scalingCard(c))grow+=count
    if(repeatDamage(c)||c.direct)slow+=count
  }
  const density=draft?.72:3/Math.max(4,n)
  return {physical:draft||!n?1:threatLevel(2.2*strikes/n),
    chain:threatLevel(chain*density),burst:threatLevel(burst*density),wall:threatLevel(wall*density),
    grow:threatLevel(grow*density),slow:threatLevel(slow*density)}
}

// Public build only. Price a possible attack, not the exact draw. Even a
// passive deck can create attacks, and a high-pressure deck can draw blanks.
function expectedPressure(g,t,plan){
  if(t.lock||!t.energy)return 0
  const read=plan.reads[t.id],base=plan.level===2?4.4:5.4
  const mix=.43*read.burst+.17*read.chain-.75*(1-read.physical)
  const amount=(base+Math.min(4,Math.max(0,t.power))*.7)*(t.weak?.75:1)
  const rivals=g.players.filter(q=>q.hp&&q.team!==t.team).length
  return t.energy*amount*(1+plan.adapt*mix)/Math.max(1,rivals)
}
function botPlan(g,p,level,scout=true){
  const style=botStyle(g,p),base=botStyles[style],{cards}=gamePack(g)
  const draft=g.phase==='pick',rows=g.draftReveals??sharedPicks(g)??[]
  const reads=[],threat={chain:0,burst:0,wall:0,grow:0,slow:0}
  let enemies=0
  for(const t of scout?g.players:[]){
    if(!t.hp||t.team===p.team)continue
    const pairs=draft?rows.filter(r=>r.keys[t.id]!=null).map(r=>[r.keys[t.id],1]):t.publicDeck??publicDeckOf(g,p,t)??[]
    const read=reads[t.id]=readThreat(pairs,cards,draft)
    for(const key in threat)threat[key]+=read[key]
    enemies++
  }
  for(const key in threat)threat[key]/=Math.max(1,enemies)
  const adapt=[.32,.75,1][level]
  const {chain,burst,wall,grow,slow}=threat
  return {style,level,adapt,threat,reads,
    attack:base.attack+adapt*(.09*grow+.1*slow-.07*wall),
    block:base.block+adapt*(.08*burst+.06*chain-.13*slow),
    setup:base.setup+adapt*(.1*wall-.1*burst),
    status:base.status+adapt*.11*burst,dot:base.dot+adapt*.21*wall}
}

// Build on our own cards, including retained starters. Each bonus is bounded:
// after finding an answer, a second copy is usually less urgent than a threat.
function buildPreferences(plan,used){
  const has=fn=>used.some(fn)
  const count=fn=>used.filter(fn).length
  const offense=count(c=>directHit(c)||repeatDamage(c)),guard=count(supportBlock)
  const chains=count(chainCard),sap=count(c=>c.sap||retaliate(c)),dots=count(repeatDamage)
  const armor=has(c=>c.slam||c.code==='势不可当'),power=has(c=>c.power||c.tempPower)
  const channels=has(c=>c.lightning||c.frost||c.dark||c.plasma)
  const shoot=has(c=>c.shoot),ammo=has(c=>c.arrows||c.aim),summon=has(c=>c.summon)
  const stars=has(c=>c.stars||c.starsNext),spend=has(c=>c.starCost||c.xStars)
  const forge=has(c=>c.forge),toxin=has(c=>c.venom||c.code==='毒雾')
  const {style,adapt,level,threat:t}=plan
  function bonus(c){
    const hit=directHit(c),def=supportBlock(c),chain=chainCard(c),scale=scalingCard(c)
    const dot=repeatDamage(c),control=disruption(c),thorn=retaliate(c)
    const cheap=c.cost<=1&&!c.starCost&&!c.xStars&&!c.xCost
    let bias=0,combo=0,answer=0
    if(style==='rush')bias=hit?(cheap?3.8:1.55)+(chain?1:0):c.energy||c.draw?2:0
    if(style==='counter')bias=thorn||c.slam?5:def&&!c.noBlock?(guard>=3&&!hit?1.25:3.35):c.dex?2.5:0
    if(style==='growth')bias=scale?5.25:c.draw||c.findType||c.energy||c.stars||c.arrows?2.45:0
    if(style==='control')bias=control?4.6:c.draw||c.findType||thorn?2.05:0
    if(style==='attrition')bias=dot||c.direct?5:c.heal||c.plated||c.guardNext||c.frost?3:def||scale?1.2:0
    if(chain&&power||chains&&(c.power||c.tempPower))combo+=2.8
    if(level===2&&used.length>=6&&offense<3&&hit)combo+=2.6
    if(level===2&&used.length>=6&&guard<2&&def)combo+=2.2
    if(c.slam)combo+=Math.min(5,guard*1.6)
    if(armor&&c.guard)combo+=Math.min(3,c.guard*.24)
    if(c.code==='势不可当'&&guard>=3||c.dex&&guard>=3)combo+=2.4
    if(c.code==='触媒')combo+=toxin?6:-4
    if(c.venom&&has(x=>x.code==='触媒'))combo+=4
    if(c.focus&&channels||(c.lightning||c.frost)&&has(x=>x.focus))combo+=2.8
    if(c.osty&&summon||c.summon&&has(x=>x.osty))combo+=2.4
    if(c.shoot&&ammo||shoot&&(c.arrows||c.aim||c.retrieve))combo+=2
    if(c.stars&&spend||stars&&c.starCost||c.forge&&forge)combo+=2
    if(c.draw&&has(x=>x.energy)||c.energy&&has(x=>x.draw))combo+=1.5
    if(c.sap||thorn)answer+=(t.chain*7+t.burst*1.6)/(1+sap)
    if(c.weak||c.strDown)answer+=t.chain*2.8+t.burst*1.6
    if(def&&!c.noBlock)answer+=t.burst*2.9/(1+guard*.28)-t.slow*1.8
    if(dot||c.direct)answer+=t.wall*5.8/(1+dots*.65)
    if(c.frail||c.strip)answer+=t.wall*3
    if(hit&&cheap)answer+=t.grow*3+t.slow*2.3
    if(scale)answer+=t.wall*1.4-t.burst
    if(c.clean)answer+=t.slow*5
    const duplicate=used.some(x=>(x.base||x.id)===(c.base||c.id))
    const need=offense<3&&used.length>=5&&!hit&&!dot||guard<2&&used.length>=6&&!def
    return (duplicate?.64:1)*(need?.56:1)*(bias+[.42,.78,1][level]*Math.min(5,combo)+
      adapt*Math.min(6,answer))
  }
  return {bonus,offense,guard,channels,stars,ammo}
}

;
// deck-view





// A public draft row contains just one confirmed choice per seat. It is
// intentionally independent of the viewer’s own offer and editable deck.
function publicPickBar(g,p){
  if(!g.draftReveals)return ''
  const shown=g.draftReveals,next=publicPickRounds[shown.length]
  const n=p.picks.length
  const status=!next?'已亮牌':n>=next?'等其他玩家选完第 '+next+' 轮':
    n===next-1?'本轮选完亮牌':shown.length?'第 '+next+' 选再亮牌':'第 '+publicPickRounds.join('、')+' 选亮牌'
  const label=`<strong>${icon('book',16)}${status}</strong>`
  const hint=g.players.some(q=>q.bot)?'全员选完后公开，AI 会参考亮牌':'全员选完后同时公开该轮选择'
  if(!shown.length)return `<div class="reveal-bar notice${n===next-1?' active':''}" aria-live="polite">${label}<span>${hint}</span></div>`
  const cells=g.players.map(q=>{
    const items=shown.map(row=>{
      const key=row.keys[q.id],c=cards[key],tag='<i>'+row.round+'</i>'
      if(!c)return '<span>'+tag+'跳过</span>'
      const name=tag+'<b>'+esc(c.name)+'</b>'
      const tip='第 '+row.round+' 选 · '+c.name+'　'+c.desc
      return c.base?btn('inspect',name,'',`data-ref="${esc(key)}" title="${esc(tip)}" aria-label="${esc(q.name)}第${row.round}选，${esc(c.name)}"`):
        `<span title="${esc(tip)}">${name}</span>`
    }).join('')
    return `<div class="reveal-seat"><small>${q.id+1} · ${q.id===g.me?'我':esc(q.name)}</small>${items}</div>`
  }).join('')
  return `<section class="reveal-bar${n===next-1?' active':''}" aria-live="polite" aria-label="全场亮牌">${label}<div class="reveal-grid" style="--seats:${g.players.length}">${cells}</div></section>`
}

// Every entry point opens the same seat switcher. Default to the first
// opposing seat, even when the next seat in a 2v2 is a teammate.
function publicDeckLink(g,player){
  const p=player||g.players.find(q=>q.team!==g.players[g.me].team)
  if(!p?.publicDeck||g.phase==='pick')return ''
  const label=player?'查看牌组 · '+p.publicDeck.reduce((n,[,k])=>n+k,0)+' 张':'全场牌组'
  const content=player?icon('deck',17)+label:icon('book',16)+'<span>全场</span>牌组'
  const title=player?'查看'+p.name+'的牌组':label
  return btn('player-deck',content,player?'secondary deck-person':'table-decks',
    `data-i="${p.id}" title="${esc(title)}" aria-label="${esc(title)}"`)
}

function deckRow([key,n]){
  const c=cards[key]
  const energy=c.unplayable?'–':c.xCost?'X':c.cost
  const stars=c.xStars?'X':c.starCost
  const price=`<i>${energy}</i>${stars?'<small>★'+stars+'</small>':''}`
  const face=(c.art!=null?art(c.art):icon('deck',22))+price+
    `<b class="${c.up?'deck-up':''}">${esc(c.name)}</b><strong>×${n}</strong>`
  if(!c.base)return `<div class="deck-row">${face}<p>${esc(c.desc)}</p></div>`
  return btn('inspect',face,'deck-row',`data-ref="${esc(key)}" title="${esc(c.desc)}" aria-label="${esc(c.name)}，${n} 张，查看卡牌详情"`)
}

function publicDeckPanel(g,id){
  const p=g.players[id]
  if(!p?.publicDeck||g.phase==='pick')return '<p class="empty">开战后可查看牌组。</p>'
  const tabs=g.players.map(q=>{
    const role=q.id===g.me?'我':q.team===g.players[g.me].team?'队友':'对手'
    const name=`<b>${q.id+1} · ${esc(q.name)}</b><small>${role} · ${suit(q.school)}</small>`
    return btn('player-deck',pawn(q.school,q.id)+'<span>'+name+'</span>','deck-seat',
      `data-i="${q.id}" aria-pressed="${id===q.id}" title="${esc(q.name)}"`)
  }).join('')
  const list=p.publicDeck.filter(([key])=>cards[key])
  const total=list.reduce((sum,[,n])=>sum+n,0)
  const blocks=new Map(['攻击','技能','能力','其他'].map(v=>[v,[]]))
  for(const pair of list){
    const c=cards[pair[0]]
    const type=c.type||(c.hit?'攻击':c.ability?'能力':'技能')
    const block=blocks.get(type)||blocks.get('其他')
    block.push(pair)
  }
  const price=key=>cards[key].unplayable?100:cards[key].xCost?99:cards[key].cost
  const sections=Array.from(blocks,([title,entries])=>{
    if(!entries.length)return ''
    const amount=entries.reduce((n,[,copies])=>n+copies,0)
    entries.sort(([a],[b])=>price(a)-price(b)||cards[a].name.localeCompare(cards[b].name,'zh-CN'))
    const glyph={攻击:'sword',技能:'shield',能力:'flame'}[title]||'deck'
    return `<section class="deck-column"><h3>${icon(glyph,16)}${title}<b>${amount}</b></h3>${entries.map(deckRow).join('')}</section>`
  }).join('')
  return `<nav class="deck-seats" aria-label="切换玩家" style="--seats:${g.players.length}">${tabs}</nav>
    <div class="deck-caption"><strong>${esc(p.name)}${botStyles[p.botStyle]?' · '+botStyles[p.botStyle].name:''} · ${total} 张</strong><small>手牌和抽牌顺序隐藏 · 不含临时牌</small></div>
    <div class="deck-groups">${sections||'<p class="empty">牌组为空</p>'}</div>`
}

;
// tempo
// Only presentation and local bot waits use this clock. Never scale the
// turn deadline, pointer gestures, network retries or room simulation.
const steady={scene:390,impact:270,cast:1350,replay:1850,float:1500,notice:3200,bot:1.45}
const slow={scene:540,impact:440,cast:1950,replay:2800,float:2000,notice:4600,bot:2}
const accelerated=base=>Object.fromEntries(Object.entries(base).map(([k,v])=>[k,v/3]))
const quick=accelerated(steady),quickSlow=accelerated(slow)
function playTempo(pref){
  return pref.slow?(pref.fast?quickSlow:slow):(pref.fast?quick:steady)
}

// Retime only the remaining portion of a cast, replay or notice.
const cues=new Set()
function afterCue(ms,done){
  let timer,until
  function cancel(){
    clearTimeout(timer)
    cues.delete(retime)
  }
  function start(remaining){
    until=performance.now()+remaining
    timer=setTimeout(()=>{cancel();done()},remaining)
  }
  function retime(factor){
    clearTimeout(timer)
    start(Math.max(0,until-performance.now())*factor)
  }
  cues.add(retime)
  start(ms)
  return cancel
}
function retimeCues(factor){
  for(const change of cues)change(factor)
}

;
// sight





function seatPin(id){
  return `<i class="seat-pin pin-${id}">${id+1}</i>`
}
const seatText=(g,id)=>id===g.me?'我':g.players[id].name
// Keep the short route badges unchanged. The current Echo arrow has room
// for a few lines, including debuffs on attacks and benefits on aid cards.
function castEffects(t,m){
  const add=(label,n)=>{if(n)t[label]=(t[label]||0)+n}
  add('虚弱',m.weak)
  add('易伤',m.vulnerable)
  add('脆弱',m.frail)
  add('力量−',m.strDown)
  add('暂减力',m.sap)
  const gift=m.gift
  if(!gift)return
  const when=m.delayed||gift.deferred?'下轮':''
  add(when+'能量+',gift.energy)
  add(when+'抽',gift.draw)
  add('力量+',gift.power)
  add('临时力+',gift.tempPower)
  add('敏捷+',gift.dex)
  add('附毒',gift.poison)
}
// Group by receiver and effect, never add aid or next-round damage to a hit.
function routesOf(g,rows,live=false){
  const groups=new Map()
  for(const {to,m,attack,direct,hit} of rows){
    const aid=!!(m.gift||m.aid),key=to+'-'+aid
    if(!groups.has(key))groups.set(key,{id:to,aid,hit:0,loss:0,block:0,poison:0,doom:0,extra:[]})
    const t=groups.get(key)
    if(live)castEffects(t.effects??={},m)
    t.hit+=attack||0;t.loss+=direct||0;t.block+=m.aid||0
    if(g.rules.mode==='clash'&&hit?.blocked)t.stopped=(t.stopped||0)+hit.blocked
    t.poison+=m.poison||0;t.doom+=m.doom||0
    if(m.redirected!=null)t.extra.push('替'+seatText(g,m.redirected)+'承受')
    // Poison and doom are stacks. Summarize them before deduplicating
    // labels, so two packets of poison 3 also read as poison 6 on hover.
    const effect=orderEffects((m.poison||m.doom)?{...m,poison:0,doom:0}:m)
    if(effect)t.extra.push(effect)
  }
  return [...groups.values()].map(t=>{
    const {id,aid,hit,loss,block,poison,doom}=t
    const lines=(aid?[block&&(live?'盾+':'+')+block]:[hit,loss&&'失'+loss,poison&&'毒'+poison,doom&&'灾'+doom]).filter(Boolean)
    if(live)for(const [label,n] of Object.entries(t.effects))lines.push(label+n)
    if(live&&lines.length>3)lines.splice(2,lines.length-2,'…')
    const value=lines.join(' ')||(aid?'援':t.extra[0]?.split(' ')[0]||'0')
    const text=[(aid?'援护':'→ ')+seatText(g,id),hit&&'伤害 '+hit,loss&&'失血 '+loss,poison&&'中毒 '+poison,doom&&'灾厄 '+doom,...new Set(t.extra)].filter(Boolean).join(' · ')
    return {id,kind:aid?'aid':id===g.me?'danger':'strike',value,text,stopped:t.stopped}
  }).sort((a,b)=>Number(b.id===g.me)-Number(a.id===g.me))
}
const traceData=routes=>esc(JSON.stringify(routes.map(({id,kind,value,stopped})=>({id,kind,value,stopped}))))
function routeMarks(g,routes,empty='',sent=null){
  if(!routes.length)return empty?'<b class="route-idle">'+empty+'</b>':''
  const compact=routes.length>1
  return `<span class="routes${compact?' split':''}">${routes.map(t=>{
    const name=seatText(g,t.id)
    const when=sent==null?'':'第 '+sent+' 轮打出 · 第 '+g.round+' 轮命中　'
    return `<b class="route-mark ${t.kind}" data-to="${t.id}" title="${when}${esc(t.text)}">
      ${icon(t.kind==='aid'?'shield':'sword',14)}<strong>${esc(t.value)}</strong><span class="go">→</span>${seatPin(t.id)}<span class="route-name">${esc(name)}</span></b>`
  }).join('')}</span>`
}
function traceStep(g,p,step,index,live){
  const {play,rows}=step,c=cards[play.key]
  const routes=routesOf(g,rows,live)
  // Resolved relay hits may no longer be queued. Draw a direction only for
  // a recorded, explicit target. An AoE's placeholder is often the caster.
  if(!routes.length&&!c?.all&&!play.all&&!c?.random&&play.to!==p.id&&g.players[play.to]){
    const aid=g.players[play.to].team===p.team
    routes.push({id:play.to,kind:aid?'aid':play.to===g.me?'danger':'strike',value:'',text:'→ '+seatText(g,play.to)})
  }
  const detail=[play.guard&&'格挡 +'+play.guard,play.power&&'力量 '+(play.power>0?'+':'')+play.power,play.draw&&'抽 '+play.draw,
    play.hp&&'生命 '+(play.hp>0?'+':'')+play.hp].find(Boolean)
  const label=(c?.name||'卡牌')+(detail?' · '+detail:'')
  const text=[index+1+' '+label,...routes.map(t=>t.text)].join(' ')
  return {label,routes,text,thumb:c?.art!=null?art(c.art):icon('deck',15)}
}
function castStrip(g,p,plan){
  if(!plan.steps.length)return '<span class="casts empty-casts"></span>'
  const ally=p.id!==g.me&&p.team===g.players[g.me].team&&plan.round===g.round
  const live=g.rules.mode==='echo'&&g.players.length>2&&(ally||p.id===g.me)&&plan.round===g.round
  const steps=plan.steps.map((step,i)=>traceStep(g,p,step,i,live))
  const label='回放'+seatText(g,p.id)+'第 '+plan.round+' 轮出牌'
  const pieces=steps.map((step,i)=>`<span class="cast" data-step="${i}" data-ref="${esc(plan.steps[i].play.key)}" data-label="${esc(step.label)}" data-paths="${traceData(step.routes)}">${step.thumb}</span>`).join('')
  const latest=ally?'<span class="ally-last">'+esc(cards[plan.plays.at(-1).key].name)+'</span>':''
  return btn('trace',(live?'<span class="echo-live">本轮</span>':'')+icon('play',14)+'<span class="cast-cards">'+pieces+'</span>'+latest+'<span class="cast-caption"></span>',
    'casts'+(steps.length>5?' many':''),`data-i="${p.id}" data-round="${plan.round}" aria-label="${esc(label+'，'+steps.map(s=>s.text).join('，'))}"`)
}
function routeData(routes){
  return 'data-paths="'+traceData(routes)+'"'
}

// One transient overlay for the whole table. It never delays a turn or
// submits actions. Position from the rendered models, not team membership.
let traceClock=null,traceOwner=null,review=null,relayTail=[]
function clearPaths(root){
  traceClock?.()
  traceClock=null;traceOwner=null
  const layer=root.querySelector('.trace-layer')
  if(!layer)return
  layer.remove()
  for(const el of root.querySelectorAll('.tracing,.trace-step,.trace-target,.trace-help')){
    el.classList.remove('tracing','trace-step','trace-target','trace-help')
  }
}
function clearTrace(root){
  clearPaths(root)
  relayTail=[]
  review?.bar.remove()
  review=null
}
function plotTrace(root,unit,step=null,only=null,queued=null){
  clearPaths(root)
  const field=unit.closest('.field')
  if(!field||field.classList.contains('aiming'))return
  const routes=JSON.parse((queued||step||unit).dataset.paths).filter(t=>only==null||t.id===only)
  if(!routes.length&&!step)return
  const frame=field.getBoundingClientRect()
  const layer=document.createElement('div')
  const relay=!!field.closest('.rotating')
  layer.className='trace-layer'+(relay&&step?' relay-cast':'')
  layer.setAttribute('aria-hidden','true')
  const center=el=>{
    const box=el.querySelector('.model').getBoundingClientRect()
    return {x:box.left+box.width/2-frame.left,y:box.top+box.height*.58-frame.top,r:Math.min(box.width,box.height)*.3}
  }
  const from=center(unit),paths=[],labels=[],duel=field.querySelector('.exchange')
  const castRound=unit.dataset.echoCast
  if(castRound&&routes.length&&!step){
    labels.push(`<b class="echo-source" style="left:${from.x}px;top:${from.y}px">第 ${Number(castRound)} 轮打出</b>`)
  }
  unit.classList.add('tracing')
  if(step){
    step.classList.add('trace-step')
    const strip=step.closest('.casts')
    const source=field.closest('.echo')?'第 '+strip.dataset.round+' 轮 · ':''
    const count=1+Number(step.dataset.step)
    const position=relay&&unit.classList.contains('acting')?'第 '+count+' 张':count+'/'+strip.querySelectorAll('.cast').length
    strip.querySelector('.cast-caption').textContent=source+position+'　'+step.dataset.label
    if(relay){
      // Portrait layouts often leave sky above the names. Use it when
      // available, otherwise put the caption in the existing card strip.
      const ceiling=Math.max(0,(root.querySelector('.timer')?.getBoundingClientRect().bottom||0)-frame.top)
      const names=Array.from(field.querySelectorAll('.unit-top'),el=>el.getBoundingClientRect().top-frame.top)
      const space=Math.min(...names)-ceiling
      if(space>=32&&!review){
        const top=ceiling+space*.5
        const who=unit.querySelector('.unit-name>span')?.textContent||''
        labels.push(`<span class="relay-call" style="top:${top}px"><span>${esc(who)}</span>${esc(position)}<strong>${esc(step.dataset.label)}</strong></span>`)
      }
      const target=field.querySelector('.unit[data-i="'+routes[0]?.id+'"]')
      const dir=target?Math.sign(center(target).x-from.x):0
      unit.style.setProperty('--cast-shift',dir*Math.min(13,from.r*.26)+'px')
      layer.classList.toggle('self-cast',!dir)
    }
  }
  for(const {id,value,kind,stopped} of routes){
    const dest=field.querySelector('.unit[data-i="'+id+'"]')
    if(!dest||dest===unit)continue
    const to=center(dest),dir=Math.sign(to.x-from.x)
    const x=from.x+dir*from.r,y=to.x-dir*to.r
    const bend=Math.min(Math.abs(y-x)*.18,from.r*1.34)
    const d=`M${x},${from.y} Q${(x+y)/2},${Math.min(from.y,to.y)-bend} ${y},${to.y}`
    const color=kind==='aid'?'#79edff':kind==='danger'?'#ff8071':'#ffda80'
    const spark=relay&&step?`<path class="relay-spark" pathLength="1" d="${d}"/>`:''
    if(!duel)paths.push(`<g stroke="${color}"><path class="edge" d="${d}"/><path class="ray" d="${d}"/>${spark}<path d="M-10 -6 L0 0 L-10 6" fill="${color}" transform="translate(${y} ${to.y}) rotate(${dir>0?24:156})"/></g>`)
    dest.classList.add(kind==='aid'?'trace-help':'trace-target')
    const delayed=queued||unit.hasAttribute('data-queued')&&kind!=='aid'
    const prefix=castRound?(/^\d/.test(value)?'攻 ':''):
      delayed?(/^\d+$/.test(value)?'下轮攻 ':'下轮 '):
      relay&&/^[1-9]/.test(value)?(step?'攻击 ':'待防 '):step&&/^\d+$/.test(value)?'攻 ':''
    const block=stopped?'<small>'+(kind==='danger'?'挡下 ':'被挡 ')+stopped+'</small>':''
    // Keep the hit readout clear of an arrow entering or leaving the torso.
    const pinned=dest.querySelector('.lodged-arrow')
    const labelX=pinned?to.x+(dest.classList.contains('rival')?-1:1)*to.r*.88:to.x
    const labelY=pinned?to.y-to.r*1.48:to.y
    const amount=castRound?esc(value).split(' ').join('<br>'):esc(value)
    if(value)labels.push(`<b class="${kind}" style="left:${labelX}px;top:${labelY}px">${prefix}${amount}${block}</b>`)
  }
  layer.innerHTML=`<svg width="100%" height="100%" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${paths.join('')}</svg>${labels.join('')}`
  field.append(layer)
}
// Keep only unshown indices between room snapshots, never detached DOM
// nodes. Each one must still match the correct actor and round on screen.
function pendingRelayCasts(){return relayTail.slice()}
function revealRelay(root,reveals,pref){
  if(!reveals.length||review)return
  const queue=[]
  for(const {id,round,start,count} of reveals){
    const unit=root.querySelector('.unit[data-i="'+id+'"]')
    const steps=unit?.querySelectorAll('.casts[data-round="'+round+'"] .cast')
    if(!steps)continue
    for(let i=start;i<start+count&&i<steps.length;i++)queue.push({unit,step:steps[i],id,round,start:i,count:1})
  }
  if(!queue.length)return
  const tempo=playTempo(pref)
  const catchingUp=queue.some(c=>c.id!==queue[0].id)
  const delay=Math.min(tempo.cast*.62,(catchingUp?tempo.scene*1.4:tempo.notice)/queue.length)
  const show=()=>{
    const next=queue.shift()
    if(!next||!next.unit.isConnected){clearTrace(root);return}
    const {unit,step}=next
    relayTail=queue.map(({id,round,start,count})=>({id,round,start,count}))
    plotTrace(root,unit,step)
    traceOwner=unit
    traceClock=afterCue(queue.length?delay:tempo.cast,show)
  }
  show()
}
function replayCasts(root,id,lastOnly,pref,resume=null){
  const unit=root.querySelector('.unit[data-i="'+id+'"]')
  if(!unit)return
  // Show only the last attack on cast, even when the badge sums several.
  if(lastOnly&&unit.closest('.echo')&&!unit.hasAttribute('data-echo-cast')){
    const queued=root.querySelector('.attack-receipt[data-paths]')
    if(!queued||!unit.classList.contains('mine'))return
    clearTrace(root)
    plotTrace(root,unit,null,null,queued)
    traceOwner=unit
    traceClock=afterCue(playTempo(pref).cast,()=>clearTrace(root))
    return
  }
  if(review&&traceOwner===unit&&!lastOnly){clearTrace(root);return}
  const steps=unit.querySelectorAll('.cast')
  if(!steps.length)return
  clearTrace(root)
  let index=lastOnly?steps.length-1:resume?.index||0,paused=!!resume?.paused
  const play=i=>{
    if(!unit.isConnected||i>=steps.length||i<0){clearTrace(root);return}
    index=i
    plotTrace(root,unit,steps[i])
    traceOwner=unit
    if(review){
      const {bar}=review
      bar.querySelector('span').textContent=unit.querySelector('.cast-caption').textContent
      bar.querySelector('[data-act="trace-prev"]').disabled=i===0
      bar.querySelector('[data-act="trace-next"]').disabled=i===steps.length-1
      bar.querySelector('[data-act="trace-toggle"]').textContent=paused?'继续':'暂停'
    }
    if(!paused)traceClock=afterCue(playTempo(pref)[lastOnly?'cast':'replay'],()=>play(i+1))
  }
  if(!lastOnly){
    const bar=document.createElement('div')
    bar.className='trace-controls'
    bar.innerHTML='<span role="status"></span>'+
      btn('trace-prev',icon('back',17),'','aria-label="上一张"')+btn('trace-toggle','暂停')+
      btn('trace-next',icon('arrow',17),'','aria-label="下一张"')+btn('trace-stop',icon('close',16),'','aria-label="结束回放"')
    root.querySelector('.prompt').append(bar)
    review={bar,bookmark:()=>({id,index,paused}),move(act){
      if(act==='trace-stop'){clearTrace(root);return}
      paused=act==='trace-toggle'?!paused:true
      play(index+(act==='trace-prev'?-1:act==='trace-next'?1:0))
    }}
  }
  play(index)
}
function controlTrace(act){
  review?.move(act)
}
function traceBookmark(){
  return review?.bookmark()
}
function bindTraces(root){
  const enter=e=>{
    if(e.pointerType==='touch'||e.buttons)return
    const unit=e.target.closest('.unit[data-paths]')
    if(!unit)return
    // Hover can interrupt a brief cast animation, never a manual replay.
    if(traceOwner&&(review||unit!==traceOwner||!unit.hasAttribute('data-echo-cast')))return
    const step=e.target.closest('.cast')
    // A previous-round target must not filter the new arrows. The player
    // can have switched targets entirely, or have no new shots at all.
    const mark=unit.hasAttribute('data-echo-cast')?null:e.target.closest('.route-mark')
    plotTrace(root,unit,step,mark?Number(mark.dataset.to):null)
  }
  const leave=e=>{
    if(!traceOwner&&e.target.closest('.unit[data-paths]'))clearTrace(root)
  }
  document.addEventListener('pointerover',enter)
  document.addEventListener('pointerout',leave)
  document.addEventListener('focusin',enter)
  document.addEventListener('focusout',leave)
  window.addEventListener('resize',()=>clearTrace(root))
}

;
// relay





const relayWho=(g,id)=>id===g.me?'你':esc(g.players[id].name)

// Seat numbers are permanent. Only their order and the active marker move.
function initiativeLine(g){
  const seats=g.order.filter(id=>g.players[id].hp>0).map(id=>{
    const p=g.players[id],active=id===g.active
    const state=active?'行动中':p.lock?'已行动':'待行动'
    const name=relayWho(g,id)
    return `<span class="initiative-seat${active?' current':p.lock?' finished':''}" data-seat="${id}"
      ${active?'aria-current="step"':''} aria-label="${name}，${state}" title="${name} · ${state}">
      ${seatPin(id)}<span>${name}</span>${active?'<b>行动</b>':p.lock?icon('check',12):''}</span>`
  })
  return '<span class="initiative" aria-label="本轮行动顺序">'+seats.join('<i aria-hidden="true">›</i>')+'</span>'
}

// The waiting area is used only when there is no hand to plan with.
// Read actual casts and packet targets, including random and split attacks.
// Never treat the actor's defense result as damage to their targets.
function watchRelay(g,orders){
  const p=g.players[g.active]
  if(!p||p.id===g.me||!relayBrawl(g))return ''
  const plan=fieldPlan(g,p,orders)
  const step=plan.steps.at(-1)
  const actor=seatPin(p.id)+'<span>'+relayWho(g,p.id)+'</span>'
  if(!step){
    const e=g.last?.bout===g.series?.bout&&g.last?.events.find(e=>g.last.by?.includes(e.id))
    const last=e&&e.id!==p.id?relayWho(g,e.id)+' 结束 · 挡下 '+e.blocked+' · 掉血 '+(e.lost+e.reflect+e.fatigue):''
    return `<div class="relay-wait" role="status"><strong>${actor} 正在出牌<i></i></strong>
      <span>${p.bot?last:'提交后亮牌'}</span></div>`
  }
  const {play,rows}=step,c=cards[play.key]
  const routes=routesOf(g,rows)
  const effects=[play.guard&&'格挡 +'+play.guard,play.power&&'力量 '+(play.power>0?'+':'')+play.power,
    play.draw&&'抽牌 '+play.draw,play.hp&&'生命 '+(play.hp>0?'+':'')+play.hp].filter(Boolean)
  const hits=new Set(rows.filter(a=>a.attack>0).map(a=>a.to))
  const single=routes.length===1&&hits.size===1
  const targets=routes.map(t=>`<span class="target-${t.kind}">${seatPin(t.id)}<span>${relayWho(g,t.id)}</span>${
    single?'':'<b>'+esc(t.value)+'</b>'}</span>`)
  let timing=''
  if(hits.size===1){
    const [id]=hits
    const total=[...orders.now,...orders.next].reduce((n,a)=>n+(a.to===id?a.attack:0),0)
    timing=relayWho(g,id)+' 待防合计 '+total+' · '+(g.players[id].lock?'下轮':'本轮')+'行动结束时结算'
  }else if(hits.size)timing='各目标在自己的行动结束时结算'
  const face=c?.art!=null?art(c.art):icon('deck',32)
  return `<div class="relay-watch" role="status">
    <span class="relay-face">${face}</span>
    <div><small>${actor} · 第 ${plan.steps.length} 张</small>
      <div class="relay-effects"><strong>${esc(c?.name||'卡牌')}${single?' '+esc(routes[0].value):''}</strong>${targets.length?icon('arrow',19):''}
        ${targets.join('')}${effects.map(s=>'<b>'+s+'</b>').join('')}</div>
      ${timing?'<small class="relay-timing">'+timing+'</small>':''}
    </div>
  </div>`
}

// Browser updates can coalesce several cards. An acting AI has already
// shown some or all of them. A human's first public view is their commit.
function relayReveals(before,g){
  if(!before||before.phase!=='play'||g.phase!=='play'||!relayBrawl(g)||
    before.matchId!==g.matchId||before.series?.bout!==g.series?.bout)return []
  const fresh=[]
  const add=(id,round,plays)=>{
    if(id===g.me||!plays?.length)return
    const seen=before.active===id&&before.round===round?before.players[id].played.length:0
    if(plays.length>seen)fresh.push({id,round,start:seen,count:plays.length-seen})
  }
  for(const f of [...(g.prior||[]),g.last]){
    if(!f||f.seq<=(before.last?.seq||0)||f.bout!==g.series?.bout)continue
    for(const id of f.by||[]){
      // A seat has a strip for its most recent turn only.
      if(g.active!==id&&g.players[id].recent?.round===f.round)
        add(id,f.round,f.events.find(e=>e.id===id)?.plays)
    }
  }
  if(g.active!=null)add(g.active,g.round,g.players[g.active].played)
  return fresh
}

;
// arrows
// Use only the arrows visible to this player. Concealed shots stay hidden
// until the referee publishes them, just like the count on the target.
function embeddedArrows(g,p){
  if(!p.hp)return []
  return g.players.flatMap(q=>q.hp?(q.kit?.stuck||[]).filter(a=>a.to===p.id)
    .map(a=>({left:a.left,source:q.id,label:(q.id===g.me?'你':q.name)+'的箭，再命中 '+a.left+' 次收回'})):[])
    .sort((a,b)=>Number(b.source===g.me)-Number(a.source===g.me)||a.left-b.left)
}

// Solo bots may have committed their next hand before the recap opens.
// The first undo entry has the visible arrows from before that hand.
function recapArrows(g,undo){
  if(g.phase!=='play'||g.active!==null)return g
  const players=g.players.map(p=>{
    const prior=p.bot&&p.played.length&&undo[p.id][0]?.kit?.stuck
    if(!prior||(!prior.length&&!p.kit.stuck.length))return p
    const stuck=prior.map(({to,left})=>({to,left}))
    return {...p,kit:{...p.kit,stuck}}
  })
  return players.some((p,i)=>p!==g.players[i])?{...g,players}:g
}

// The point sits inside the sprite. Only expose the steel head in flight.
// The sprite itself mirrors on the other side of the board.
function shaft(own,slot){
  return `<span class="lodged-arrow${own?' own':''}" data-slot="${slot}" aria-hidden="true">
    <svg viewBox="0 0 120 36" fill="none" stroke-linejoin="round">
      <path stroke="#201425" stroke-width="10" d="M15 18H118"/>
      <path stroke="#ffde89" stroke-width="4.5" d="M15 18H116"/>
      <path fill="#cfeaff" stroke="#17192d" stroke-width="3" d="M2 18 22 8 18 18 22 28Z"/>
      <path fill="currentColor" stroke="#201425" stroke-width="4" d="M72 18 87 5H114L105 18 114 31H87Z"/>
      <path stroke="#fff3c6" stroke-width="4" d="M86 18 98 6M86 18 98 30"/>
      <path stroke="#201425" stroke-width="3" d="M66 18H108M58 14V22M64 14V22"/>
    </svg>
  </span>`
}
function arrowSprites(g,arrows){
  // Keep the full inventory in the badge and inspector, with at most
  // two distinct silhouettes across a small character's shoulder.
  return arrows.slice(0,2).map((a,i)=>shaft(a.source===g.me,i)).join('')
}

const buried='inset(0 0 0 16%)',exposed='inset(0)'
function pierce(el,duration){
  el.animate([
    {transform:'translateX(76%)',clipPath:exposed,opacity:0},
    {transform:'translateX(25%)',clipPath:exposed,opacity:1,offset:.18},
    {transform:'translateX(-3%)',clipPath:buried,offset:.28},
    {transform:'rotate(8deg)',offset:.42},
    {transform:'rotate(-5deg)',offset:.58},
    {transform:'rotate(2deg)',offset:.76},
    {transform:'none',clipPath:buried}
  ],{duration})
}
function extract(pawn,own,slot,duration){
  pawn.insertAdjacentHTML('beforeend',shaft(own,slot))
  const arrow=pawn.lastElementChild
  const out=arrow.querySelector('svg').animate([
    {transform:'none',clipPath:buried,opacity:1},
    {transform:'translateX(-3%) rotate(-5deg)',clipPath:buried,offset:.18},
    {transform:'translateX(22%)',clipPath:exposed,offset:.43},
    {transform:'translateX(51%) rotate(4deg)',opacity:1,offset:.7},
    {transform:'translateX(92%)',clipPath:exposed,opacity:0}
  ],{duration:duration*1.35,fill:'forwards'})
  out.onfinish=out.oncancel=()=>arrow.remove()
}

function animateArrows(root,before,g,duration){
  if(!before||before.phase!=='play'||before.matchId!==g.matchId)return
  for(const p of g.players){
    const old=embeddedArrows(before,before.players[p.id])
    const now=embeddedArrows(g,p)
    if(!old.length&&!now.length)continue
    const pawn=root.querySelector('.unit[data-i="'+p.id+'"] .pawn')
    if(!pawn?.animate)continue
    // A hit can decrement the counter without moving the shaft. Match by
    // shooter and remaining hits, even when the badge changes priority.
    const remaining=old.slice()
    now.forEach((a,i)=>{
      const j=remaining.findIndex(b=>b.source===a.source&&b.left>=a.left)
      if(j>=0)remaining.splice(j,1)
      else if(i<2)pierce(pawn.querySelector('[data-slot="'+i+'"] svg'),duration)
    })
    // Reserve one slot for the arrows that stay embedded. In a crowd,
    // let the departing shaft clear the second slot before refilling it.
    const exits=remaining.filter(a=>g.players[a.source].hp).slice(0,now.length?1:2)
    if(exits.length&&now.length>=2){
      pawn.querySelector('[data-slot="1"]').animate([{opacity:0},{opacity:0,offset:.8},{opacity:1}],{duration:duration*1.35})
    }
    exits.forEach((a,i)=>{
      const slot=exits.length===2?i:now.length?1:0
      extract(pawn,a.source===g.me,slot,duration)
    })
  }
}

;
// pacing








// A relay update may contain several actors, even across a round boundary.
// Read only resolved events. Net HP changes also include pickups and self-costs.
function settlement(before,g,history){
  if(!before||before.matchId!==g.matchId||!g.last||g.last.seq===before.last?.seq)return null
  const frames=(history||[...(g.prior||[]),g.last]).filter(f=>f.seq>(before.last?.seq||0)&&f.bout===g.series?.bout)
  if(!frames.length)return null
  return settlementReport(g,frames,before)
}

// The score, incoming hits and cards are public only once an event has
// resolved. Keep the same information available after the scene has gone.
function lastReport(g){
  if(!g.last||g.last.bout!==g.series?.bout)return null
  const frames=[...(g.prior||[]),g.last].filter(f=>f.bout===g.series?.bout)
  if(g.rules.mode!=='relay')return settlementReport(g,[g.last])
  const index=frames.findLastIndex(f=>f.by?.includes(g.me))
  // Include the openers when the viewer played last. Do not carry older
  // rounds along if this player is already out or has not acted yet.
  const round=index<0?g.last.round:frames[index].round
  return settlementReport(g,frames.filter(f=>f.round>=round))
}
// When a player was eliminated early, the final round can be entirely
// about other seats. Keep a direct path to their last defense in this bout.
function eliminationFrame(g){
  if(!['done','break'].includes(g.phase)||!g.last||g.players[g.me].hp)return
  return (g.history||g.prior||[]).findLast(f=>f.bout===g.series?.bout&&f.seq<g.last.seq&&
    f.events.some(e=>e.id===g.me&&e.hp===0&&(e.lost||e.reflect||e.fatigue)))
}
function eliminationReport(g,frame){
  // Never carry the winner's final heal or the last round's tiebreak
  // back to an earlier round. Only use HP actually recorded at that time.
  const report=settlementReport(g,[frame])
  for(const row of report.rows)if(!row.events.length&&!row.giftHeal)row.hp=null
  return report
}
// A later seat can see the same opponent twice between their own turns.
// Keep those card sequences and the corresponding HP snapshots separate.
function reportRounds(g,report){
  const {frames}=report
  if(g.rules.mode!=='relay'||frames[0].round===frames.at(-1).round)return [report]
  const groups=[]
  for(const frame of frames){
    if(groups.at(-1)?.[0].round!==frame.round)groups.push([])
    groups.at(-1).push(frame)
  }
  return groups.map(group=>{
    const part=settlementReport(g,group)
    if(group!==groups.at(-1))for(const row of part.rows)if(!row.events.length&&!row.giftHeal)row.hp=null
    return part
  })
}
function settlementReport(g,frames,before){
  const first=frames[0],last=frames.at(-1)
  const partial=g.rules.mode==='relay'&&g.phase==='play'&&last.round===g.round
  const title=(first.bout?'第 '+first.bout+' 局 · ':'')+'第 '+first.round+
    (partial&&first.round!==last.round?' 轮结束 · 第 '+last.round+' 轮开始':
      (first.round===last.round?'':'–'+last.round)+(partial?' 轮 · 行动结算':' 轮结算'))
  const rows=g.players.map(p=>({id:p.id,blocked:0,loss:0,heal:0,attack:0,hp:before?.players[p.id].hp??p.hp,plays:[],hits:[],events:[]}))
  for(const f of frames){
    for(const e of f.events){
      const row=rows[e.id]
      row.blocked+=e.blocked
      row.attack+=e.damage||0
      row.loss+=e.lost+e.reflect+e.fatigue
      row.hp=e.hp
      row.plays.push(...e.plays)
      row.hits.push(...(e.hits||[]))
      row.events.push(e)
    }
    for(const reward of f.killRewards||[]){
      const row=rows[reward.id]
      row.heal+=reward.heal
      // An off-turn killer in relay can heal without having a defense
      // event. An actor's own recorded HP already includes this reward.
      if((before||row.events.length)&&!f.events.some(e=>e.id===row.id))row.hp+=reward.heal
    }
    for(const gift of f.stop?.recoveries||[]){
      const row=rows[gift.id]
      row.giftHeal=(row.giftHeal||0)+gift.heal
      row.hp=gift.hp
    }
  }
  for(const row of rows){
    // The post-battle heal is applied after the last combat event.
    const hp=g.players[row.id].hp
    if(g.phase==='done'&&last.seq===g.last.seq&&row.hp>0&&hp>row.hp){
      row.afterHeal=hp-row.hp
      row.hp=hp
    }
    row.restored=row.heal+(row.giftHeal||0)+(row.afterHeal||0)
  }
  const me=rows[g.me]
  const next={journey:g.stop?.title||'旅途据点',reward:'战中选牌',boon:'遗物奖励',break:'查看小局比分',done:'查看对战结果'}[g.phase]||
    (g.active===g.me?'轮到你行动':'进入第 '+g.round+' 轮')
  const stop=frames.find(f=>f.stop?.auto)?.stop
  const prefix=g.players[g.me].name+' · '
  const roundGold=frames.reduce((n,f)=>n+(f.roundGold?.[g.me]||0),0)
  const killGold=frames.flatMap(f=>f.killRewards||[]).reduce((n,r)=>n+(r.id===g.me?r.gold:0),0)
  const bonus=stop?.bonusGold?.[g.me]||0
  const income=[roundGold&&'轮末 +'+roundGold,killGold&&'击杀 +'+killGold,bonus&&stop.title+' +'+bonus].filter(Boolean)
  const earned=income.length?'金币奖励　'+income.join(' · '):''
  const pickup=bonus?earned:stop?.summary.find(line=>line.startsWith(prefix))?.slice(prefix.length)
  return {title,rows,frames,next,pickup,earned,killGold,brief:'挡下 '+me.blocked+' · 掉血 '+me.loss+(me.restored?' · 回复 '+me.restored:'')}
}

function executionNote(x,compact=false){
  if(!x.executed)return ''
  const end=x.execution
  const cap=x.capLimit?'（无视上限）':''
  if(!end)return '灾厄或处决致死'+cap
  const cause=end.cause==='doom'?'灾厄 '+x.doom+' ≥ 余血 '+end.loss:end.cause==='suddenDeath'?'孤注一掷':'处决'
  return cause+(compact&&end.cause==='doom'?'':'，额外失去 '+end.loss+' 生命')+cap
}

function tieBreakText(g,compact=false){
  const score=g.result?.tiebreak
  if(!score)return ''
  const teams=g.result.contenders||[...new Set(g.players.map(p=>p.team))]
  const mine=g.players[g.me].team
  const label=t=>t===mine?'我方':teams.length===2&&teams.includes(mine)?'对方':
    esc(g.players.filter(p=>p.team===t).map(p=>p.name).join('、'))
  const points=teams.map(t=>'<span>'+label(t)+' '+score[t]+'</span>').join(' ∶ ')
  return compact?'同时倒下 · 净伤害　'+points:
    '同时倒下，按本次净伤害决胜（含溢出）<strong class="deciding-score">'+points+'</strong>'
}
function settlementOutcome(g,result){
  if(g.result?.tiebreak)return tieBreakText(g,true)
  const name=id=>id===g.me?'你':esc(g.players[id].name)
  const score=result.frames.findLast(f=>f.scores)?.scores
  if(score){
    const labels=score.map((points,i)=>{
      const team=g.players.filter(p=>p.team===i)
      return (team.length===1?name(team[0].id):team.some(p=>p.id===g.me)?'我方':'对方')+' '+points
    })
    return '比分　'+labels.join('　')
  }
  return result.frames.flatMap(f=>(f.killRewards||[]).map(r=>name(r.id)+' 击倒 '+name(r.victim))).join(' · ')
}

// Attack totals are per source, before block. Do not attribute capped
// damage, poison, execution or fatigue to whichever attack was last.
function impactRoutes(g,result){
  if(g.rules.mode==='relay'){
    const actions=relayActions(result)
    const order=actions.map(({frame,event},i)=>
      (i&&frame.round!==actions[i-1].frame.round?'第 '+frame.round+' 轮 · ':'')+relayName(g,event.id))
    return '<b>行动顺序</b><span>'+order.join(' → ')+'</span>'
  }
  const me=result.rows[g.me],incoming=new Map(),sent=new Map()
  const add=(map,id,hit)=>{
    const route=map.get(id)||{amount:0,blocked:0}
    route.amount+=hit.value
    route.blocked+=hit.blocked||0
    map.set(id,route)
  }
  for(const row of result.rows)for(const hit of row.hits){
    if(!hit.value||!g.players[hit.id])continue
    if(row.id===g.me)add(incoming,hit.id,hit)
    if(hit.id===g.me)add(sent,row.id,hit)
  }
  const line=(title,totals)=>{
    const outgoing=totals===sent
    const names=[...totals].map(([id,{amount,blocked}])=>{
      // Only count the part of this player's attack stopped by guard.
      const stopped=outgoing&&blocked?'<em>被挡 '+blocked+'</em>':''
      return '<span>'+esc(g.players[id].name)+' <strong>'+amount+'</strong>'+stopped+'</span>'
    })
    return `<span class="${outgoing?'dealt':'received'}"><b>${title}</b> ${names.join(' ＋ ')}</span>`
  }
  const items=[]
  if(g.rules.mode==='echo'&&(incoming.size||sent.size))items.push('<b class="past-attacks">上轮攻击</b>')
  if(incoming.size)items.push(line('来袭',incoming))
  if(sent.size)items.push(line('命中',sent))
  if(!items.length)items.push('<span>'+(!me.hp&&!me.events.length?'观战中':g.rules.mode==='echo'&&result.frames[0].round===1?'首轮无来袭':'本次没有攻击命中')+'</span>')
  return items.join('')
}

// Reconcile only the loss recorded by the referee. Heals are separate,
// and focus guard is already part of blocked. Old saves can lack terms.
function lossEquation(row,compact=false){
  const sum=key=>row.events.reduce((n,e)=>n+(e[key]||0),0)
  const fatal=row.events.find(e=>e.execution)?.execution
  const trigger=fatal?.cause==='doom'?'灾厄':fatal?.cause==='suddenDeath'?'孤注一掷':'处决'
  const terms=[
    ['来袭',row.attack],['滞留',sum('penalty')],['毒',sum('poison')],
    ['挡下',-row.blocked],['瓦皮',-sum('wuppy')],['奥斯提',-sum('pet')],
    ['上限减免',-sum('capSaved')],['直接失血',sum('direct')+sum('bufferedDirect')],
    ['缓冲',-sum('buffered')],[trigger,fatal?.loss],
    ['反伤',sum('reflect')],['疲劳',sum('fatigue')]
  ].filter(([,n])=>n)
  const total=terms.reduce((n,[,v])=>n+v,0)
  if(total!==row.loss){
    if(row.hp||total<row.loss||!row.loss)return ''
    terms.push(['溢出',row.loss-total])
  }
  if(!terms.length||terms.length===1&&row.attack||compact&&terms.length>4)return ''
  const pieces=terms.map(([label,n],i)=>'<span>'+(n<0?'− ':i?'＋ ':'')+label+' '+Math.abs(n)+'</span>')
  return '<span class="loss-equation">'+pieces.join(' ')+' <b class="'+(row.loss?'loss':'safe')+'">＝ 掉血 '+row.loss+'</b></span>'
}
function impactSummary(g,result){
  const me=result.rows[g.me],outcome=settlementOutcome(g,result)
  const formula=lossEquation(me,true)
  const notes=[]
  for(const [key,label] of [['extraBlocked','集火多挡'],['capSaved','上限减免'],['carried','保留格挡'],['pet','奥斯提挡'],['wuppy','瓦皮挡'],['buffered','缓冲'],['poison','毒'],['direct','直接失血'],['penalty','滞留'],['reflect','反伤'],['fatigue','疲劳']]){
    if(formula&&key!=='extraBlocked'&&key!=='carried')continue
    const n=key==='carried'?me.events.at(-1)?.carried:me.events.reduce((sum,e)=>sum+(e[key]||0),0)
    if(n)notes.push(label+' '+n)
  }
  const fatal=me.events.find(e=>e.executed)
  if(fatal)notes.push(executionNote(fatal,true))
  if(result.killGold&&result.pickup!==result.earned)notes.push('击杀 +'+result.killGold+' 金币')
  const extra=[outcome,...notes].filter(Boolean).map(line=>'<span>'+line+'</span>').join(' ')
  return btn('resolved','<span class="impact-summary-body"><span class="impact-routes">'+impactRoutes(g,result)+'</span>'+formula+
    (extra?'<small>'+extra+'</small>':'')+'</span><b>明细 '+icon('arrow',14)+'</b>','impact-summary','title="查看本次结算明细"')
}

// Only fold adjacent casts against the same target. The detailed sequence
// still lists every card, its cost and its target in the original order.
function compactPlays(plays,separator=' › '){
  const runs=[]
  for(const {key,to} of plays){
    const last=runs.at(-1)
    if(last&&last.key===key&&last.to===to)last.count++
    else runs.push({key,to,count:1})
  }
  return runs.map(({key,count})=>esc(cards[key]?.name||'卡牌')+(count>1?' ×'+count:'')).join(separator)
}

const relayName=(g,id)=>id===g.me?'你':esc(g.players[id].name)

// A relay frame belongs to the player who just ended their turn. Other
// seats can take retaliation or fatigue in that frame without acting.
function relayActions(result){
  const actions=result.frames.flatMap(frame=>{
    const ids=frame.by||frame.events.filter(e=>e.damage!=null||e.plays.length).map(e=>e.id)
    return ids.map(id=>({frame,event:frame.events.find(e=>e.id===id),extra:[]})).filter(a=>a.event)
  })
  // A round-end fatigue entry is often stored under a different actor.
  // Attach it to the affected seat once, without inventing another turn.
  for(const frame of result.frames)for(const e of frame.events){
    if(!e.reflect&&!e.fatigue)continue
    const own=actions.find(a=>a.frame.round===frame.round&&a.event.id===e.id)
    if(own?.event===e)continue
    const action=own||actions.find(a=>a.frame===frame)
    action?.extra.push(e)
  }
  return actions
}
function relaySource(g,frame,e){
  const hits=(e.hits||[]).filter(h=>h.value)
  const ids=[...new Set(hits.map(h=>h.id))]
  if(!ids.length)return ''
  const origin=ids.length===1?relayName(g,ids[0]):ids.length+' 人'
  const rounds=[...new Set(hits.map(h=>h.round))]
  const old=rounds.some(n=>n<frame.round)
  const time=!old?'':rounds.length>1?'跨轮':rounds[0]===frame.round-1?'上轮':'第 '+rounds[0]+' 轮'
  return '<small>'+origin+(time?' · '+time:'')+'</small>'
}
function relayNotes(g,e,extra){
  const notes=[]
  for(const [key,label] of [['wuppy','瓦皮代挡'],['pet','奥斯提代挡'],['capSaved','上限减免'],['buffered','缓冲'],
    ['poison','毒'],['penalty','滞留'],['reflect','反伤'],['fatigue','疲劳'],['carried','保留格挡']]){
    if(e[key])notes.push(label+' '+e[key])
  }
  const direct=(e.direct||0)+(e.bufferedDirect||0)
  if(direct)notes.push('直接失血 '+direct)
  if(e.executed)notes.push(executionNote(e,true))
  for(const other of extra){
    const who=other.id===e.id?'':relayName(g,other.id)+' '
    if(other.reflect)notes.push(who+'反伤 '+other.reflect)
    if(other.fatigue)notes.push(who+'疲劳 '+other.fatigue)
  }
  return notes.length?'<small class="relay-notes">'+notes.join(' · ')+'</small>':''
}

// Only committed attacks still in a living target's queue can arrive.
// Never infer a pending hit from the card name or an HP difference.
function relayPending(g){
  if(g.phase==='done'||g.phase==='break'||!g.players[g.me].hp)return ''
  const lines=[]
  for(const p of g.players){
    if(!p.hp)continue
    const incoming=p.id===g.me
    const packets=(p.incoming||[]).filter(m=>g.players[m.from]?.hp&&(incoming||m.from===g.me)&&
      !m.aid&&!m.gift&&(m.dmg||m.direct||m.poison||m.doom))
    if(!packets.length)continue
    const attack=packets.reduce((n,m)=>n+packetDamage(p,m),0)
    const amounts=[attack&&'攻击 '+attack]
    for(const [key,label] of [['direct','直接失血'],['poison','毒'],['doom','灾厄']]){
      const n=packets.reduce((v,m)=>v+(m[key]||0),0)
      if(n)amounts.push(label+' '+n)
    }
    const value=amounts.filter(Boolean).join(' · ')
    if(!value)continue
    const from=[...new Set(packets.map(m=>m.from))].map(id=>relayName(g,id)).join('、')
    const target=relayName(g,p.id)
    const line=`<span class="relay-pending ${incoming?'incoming':'outgoing'}">
      <b>${!attack?'待生效':incoming?'待防守':'待命中'}</b><span>${from} → ${target}</span><strong>${value}</strong>
      <small>${target}行动结束时结算</small></span>`
    if(incoming)lines.unshift(line)
    else lines.push(line)
  }
  return lines.length?'<div class="relay-next">'+lines.join('')+'</div>':''
}
function relaySummary(g,result){
  const cross=result.frames[0].round!==result.frames.at(-1).round
  const actions=relayActions(result)
  const rows=actions.map(({frame,event:e,extra},i)=>{
    const name=relayName(g,e.id)
    const loss=e.lost+e.reflect+e.fatigue+extra.reduce((n,x)=>n+(x.id===e.id?x.reflect+x.fatigue:0),0)
    const chain=compactPlays(e.plays,' <i>›</i> ')||'未出牌'
    const round=cross?'<small>第 '+frame.round+' 轮</small>':''
    const mark=g.players.length>2?seatPin(e.id):!cross&&actions.length===2?'<i>'+(i?'后':'先')+'</i>':''
    return `<tr class="${e.id===g.me?'self':''}">
      <th scope="row">${btn('settled-seat',mark+'<span>'+name+'</span>'+round,'relay-name',
        'data-i="'+e.id+'" data-round="'+frame.round+'" title="查看第 '+frame.round+' 轮'+name+'的结算明细"')}</th>
      <td class="relay-chain"><span>${chain}</span>${relayNotes(g,e,extra)}</td>
      <td class="relay-hit">${relaySource(g,frame,e)}<strong>${e.damage||0}</strong></td>
      <td class="relay-block">${e.blocked}</td>
      <td class="${loss?'loss':'safe'}">${loss?'−'+loss:'0'}</td>
    </tr>`
  }).join('')
  const extra=[settlementOutcome(g,result),result.pickup&&esc(result.pickup)].filter(Boolean)
  return `<div class="relay-report">
    <div class="relay-heading"><span>${icon('cycle',16)}回合结束时，结算所受伤害</span>
      ${btn('resolved','结算明细'+icon('arrow',15),'text-btn','title="查看每次攻击和格挡"')}</div>
    <div class="relay-events"><table aria-label="按行动顺序查看出牌和承伤"><thead><tr>
      <th>行动顺序</th><th>出牌</th><th>来袭</th><th>挡下</th><th>掉血</th>
    </tr></thead><tbody>${rows}</tbody></table>
    ${extra.length?'<p class="relay-bonus">'+extra.join('　')+'</p>':''}
    </div>
    ${relayPending(g)}
  </div>`
}

function settlementStage(before,g,result,pref){
  const impact=playTempo(pref).impact
  const me=g.players[g.me],multi=g.players.length>2
  const own=[me,...g.players.filter(p=>p.team===me.team&&p!==me)]
  const others=g.players.filter(p=>p.team!==me.team)
  const actor=p=>{
    const row=result.rows[p.id],old=before.players[p.id]
    const percent=n=>Math.min(100,100*n/old.max)+'%'
    const name=p===me?'你':esc(p.name)
    const waiting=g.rules.mode==='relay'&&!row.events.length&&!row.restored
    const outcome=row.loss?'掉血 '+row.loss:waiting?'':'未掉血'
    const recover=row.loss&&row.restored&&old.hp>=row.loss&&old.hp-row.loss+row.restored===row.hp
    const inspect=row.events.length||row.restored?btn('settled-seat','','unit-face',
      `data-i="${p.id}" aria-label="查看${p===me?'我':name}的结算明细" title="查看本轮结算明细"`):''
    return `<div class="unit ${p.team===me.team?'friend':'rival'} ${row.loss?'struck':''} ${row.hp?'':'fallen'}" data-i="${p.id}">
      ${inspect}
      <span class="unit-name">${multi?seatPin(p.id):''}${name}</span>
      <div class="impact-tally">${row.blocked?'<span>'+icon('shield',16)+'挡下 '+row.blocked+'</span>':''}
        ${old.hp&&outcome?'<strong>'+outcome+'</strong>':''}${row.restored?'<span class="heal">回复 '+row.restored+'</span>':''}</div>
      <span class="model">${pawn(p.school,p.id,arrowSprites(g,embeddedArrows(g,p)))}<i></i></span>
      <span class="unit-foot"><span class="hp"><span ${recover?'class="recovered" ':''}style="--from:${percent(old.hp)};--low:${percent(old.hp-row.loss)};width:${percent(row.hp)}"></span>
        <b>${row.hp?old.hp===row.hp?row.hp+' / '+old.max:old.hp+' → '+row.hp:old.hp?'倒下':'已出局'}</b></span></span></div>`
  }
  const line=(p)=>{
    const plays=result.rows[p.id].plays
    if(!plays.length)return ''
    const chain=compactPlays(plays,' <i>›</i> ')
    return `<p><b>${multi?seatPin(p.id):''}<span>${p===me?'你':esc(p.name)}</span></b><span>${chain}</span></p>`
  }
  const moves=[...own,...others].map(line).join('')
  const echoLabel=['done','break'].includes(g.phase)?'本局结束，待命中攻击清空':
    result.rows.some(row=>!row.hp&&row.plays.length)?'倒下者的攻击取消，其余攻击下轮命中':'攻击将在下轮命中'
  return `<section class="screen board resolving ${g.rules.mode} ${multi?'multi':''} ${g.players.length===4?'four':''}" style="--impact:${impact}ms">
    <div class="scenery"></div>
    <header class="resolve-title">
      ${goldBalance(me,before.players[before.me])}
      ${btn('log',icon('note',16)+'<span>战报</span>','text-btn','aria-label="战报"')}
      ${icon('swords',23)}<h2>${result.title}</h2>${tool('settings','gear','设置')}
    </header>
    <div class="field" role="status">
      <div class="side left" style="--units:${own.length}">${own.map(actor).join('')}</div>
      <div class="side right" style="--units:${others.length}">${others.map(actor).join('')}</div>
    </div>
    <div class="resolve-content">
      ${g.rules.mode==='relay'?relaySummary(g,result):`${impactSummary(g,result)}
      <div class="resolve-moves">
        ${g.rules.mode==='echo'&&moves?'<small>本轮出牌 · '+echoLabel+'</small>':''}
        ${moves||'<small>本次没有出牌</small>'}
        ${result.pickup?'<small>'+esc(result.pickup)+'</small>':''}
      </div>`}
      <div class="resolve-actions">
        ${btn('next-scene',esc(result.next)+icon('arrow',18),'primary','aria-keyshortcuts="Enter Space" title="空格或回车继续"')}
      </div>
    </div>
  </section>`
}

;
// lookup





const zones={hand:['手牌','hand'],draw:['抽牌堆','pile'],discard:['弃牌堆','bin'],spent:['消耗区','spent'],deck:['牌组','deck']}
function isPile(id){
  return Object.hasOwn(zones,id)
}

function lookupResults(g,id,term,playableOnly=false){
  const p=g.players[g.me],hand=id==='hand'
  const list=p[zones[id][1]].map((key,index)=>{
    const c=cards[key]
    return {key,index,c,cost:hand?cardExpense(p,c):c.cost,msg:hand?(p.owing?'待弃牌':reason(g,p,c)):''}
  }).filter(({c,cost,msg})=>(!playableOnly||!msg)&&matchesCard(c,term,cost))
  if(!list.length&&hand&&playableOnly)return '<p class="empty">没有符合条件的牌，试试关闭「只看可出」。</p>'
  if(!list.length)return '<p class="empty">'+(term?'没有匹配的牌':'这里还没有牌')+'</p>'
  if(!hand)return gallery(list.map(o=>o.key))
  // Always return to the original hand index, including identical copies.
  return list.map(({key,index,c,cost,msg})=>{
    const price=c.unplayable?'—':c.xCost?'X':cost+' 费'
    const thumb=c.art!=null?art(c.art):icon('deck')
    const detail=c.base?btn('inspect',thumb,'lookup-art',`data-ref="${esc(key)}" aria-label="查看${esc(c.name)}详情"`):thumb
    return `<article class="hand-result">
      ${detail}
      <div><strong>${index+1}　${esc(c.name)}</strong> <b>${price}${c.xStars?' · ★X':c.starCost?' · ★'+c.starCost:''}</b>
        <small class="${msg?'':'can-cast'}">${esc(msg||'可出')}</small><p>${esc(briefEffect(c))}</p></div>
      ${btn('locate','定位','',`data-i="${index}" aria-label="定位第 ${index+1} 张${esc(c.name)}"`)}
    </article>`
  }).join('')
}
function pilePanel(g,id,term,playableOnly=false){
  const p=g.players[g.me]
  const tabs=Object.entries(zones).map(([act,[name,key]])=>
    btn(act,name+'<small>'+p[key].length+'</small>','',`aria-pressed="${act===id}"`)).join('')
  const hint=id==='draw'?'抽牌顺序隐藏':id==='hand'?'按当前费用筛选，定位仅高亮手牌。':''
  const toggle=id==='hand'&&!p.owing?btn('playable-only','只看可出','',`aria-pressed="${playableOnly}"`):''
  return `<div class="pile-tools"><nav aria-label="查看牌堆">${tabs}</nav>
    <div class="pile-query"><input id="pile-search" type="search" value="${esc(term)}" aria-label="查找卡牌" autocomplete="off" placeholder="牌名、效果或费用">
      ${toggle}</div>
    ${hint?'<small>'+hint+'</small>':''}</div>
    <div class="pile-results">${lookupResults(g,id,term,playableOnly)}</div>`
}

;
// core/decks


// Only identifiers travel in a deck code. Rebuild the indices for this seat's
// legal offers, so a saved deck works across normal and upgraded rooms.
function deckFamily(pack,school){
  if(pack.handbook)return pack.schools[school].role
  if(pack.sample)return 'demo'+school
  if(pack.practice)return 'practice'
  // Distinguish imported tables that reuse the same local numeric keys.
  const names=pack.schools[school].name+'|'+Object.values(pack.cards).map(c=>c.name).join('|')
  let h=5381
  for(const ch of names)h=(Math.imul(h,33)+ch.codePointAt(0))>>>0
  return 'local'+h.toString(36)
}
function deckCode(pack,p){
  if(p.deck.length!==10)throw Error('请先选满 10 张牌')
  return ['CR2',deckFamily(pack,p.school),...p.deck.map(id=>pack.cards[id].base||id)].join('.')
}
function decodeDeck(pack,p,code){
  if(typeof code!=='string'||code.length>1400)throw Error('牌码格式不正确')
  const [prefix,family,...ids]=code.trim().split('.')
  if(prefix!=='CR2'||ids.length!==10)throw Error('请粘贴完整的 CR2 牌码')
  if(family!==deckFamily(pack,p.school))throw Error('请使用相同的角色和卡包')
  const indexes=new Map(p.offer.map((id,i)=>[pack.cards[id].base||id,i]))
  const selected=ids.map(id=>indexes.get(id))
  if(selected.some(i=>i==null)){
    const missing=ids.filter(id=>!indexes.has(id)).map(id=>pack.cards[id])
    const restricted=pack.handbook&&missing.some(c=>c?.pool==='事件'||c?.rarity==='先古')
    const names=[...new Set(missing.map(c=>c?.name||'未知牌'))]
    throw Error('当前规则无法选择 '+names.join('、')+(restricted?'。在自由组牌中勾选「加入事件牌和先古牌」即可使用全卡牌池。':''))
  }
  const limit=copyLimit(p.offer)
  for(const i of selected)if(selected.filter(n=>n===i).length>limit)throw Error('牌组超过同名牌上限')
  return selected
}

// Examples built entirely from the active character's pool. Only the base
// names are stored. The actual offer supplies the IDs for this match.
const deckIdeas={
  iron:[
    ['格挡反击','先叠格挡，再用全身撞击。对面多次攻击时留火焰屏障。','全身撞击|全身撞击|铁斩波|耸肩无视|耸肩无视|挑衅|火焰屏障|势不可当|岿然不动|剑柄打击'],
    ['力量连击','用燃烧或预备打击加力量，接多段攻击。敌人多时留能量给旋风斩。','燃烧|预备打击|飞剑回旋镖|双重打击|双重打击|旋风斩|铁斩波|挑衅|耸肩无视|火焰屏障'],
    ['消耗与灰烬','先上无惧疼痛，用燃烧契约消耗战鼓。后期靠灰烬打击收尾。','灰烬打击|灰烬打击|坚毅|无惧疼痛|余烬|燃烧契约|战鼓|耸肩无视|恶魔之焰|铁斩波']
  ],
  silent:[
    ['小刀齐射','精准提高每把小刀的伤害，余像让连打小刀也能防守。','精准|余像|刀刃之舞|刀刃之舞|斗篷与匕首|斗篷与匕首|先制打击|中和|后空翻|匕首雨'],
    ['持续毒伤','先叠毒再强化毒伤。中和与扫腿可以减轻防守压力。','触媒|毒雾|带毒刺击|致命毒药|弹跳药瓶|迷雾|中和|扫腿|后空翻|偏折'],
    ['奇巧弃牌','主动丢弃铭记死亡或连续反弹可免费出击。缺能量时丢战术大师。','投掷匕首|投掷匕首|生存者|生存者|早有准备|铭记死亡|连续反弹|战术大师|中和|后空翻']
  ],
  regent:[
    ['辉星爆发','收集光辉和太阳打击兼顾充能。先陨星后连击，群攻用星界脉冲。','陨星|崇拜|太阳打击|太阳打击|星界脉冲|天穹之力|群星斗篷|收集光辉|收集光辉|黑洞'],
    ['君王之剑','尽早铸造，保留剑。等征服者或陨星到手再挥剑。','战火铸就|战火铸就|淬炼刀刃|铸墙|招架|征服者|征召上前|陨星|收集光辉|星星点点'],
    ['无色造物','武器库和创世之柱把生成牌转为力量和防御，传承之锤可多复制一张。','君权自授|君权自授|类星体|新生之喜|创世之柱|武器库|传承之锤|太阳打击|天穹之力|收集光辉']
  ],
  necro:[
    ['奥斯提突袭','用护卫和增生提高生命。先打紧追不放，再接取回、猛晃和出击。','护卫|护卫|增生|吸引仇恨|紧追不放|取回|猛晃|出击|重压|钙化'],
    ['灾厄倒计时','先施加灾厄再用死亡之门。层数接近敌方生命时用大限已至。','鞭打|负能量脉冲|死亡之门|死亡之门|死亡使者|倒数计时|厄运之衣|大限已至|荒疫打击|无处可逃'],
    ['灵魂循环','纠缠强化灵魂。先打灵魂抽牌并消耗，再用死亡行军或灵魂风暴。','切断|收割|剥夺|守墓人|守墓人|纠缠|死亡行军|灵魂风暴|捕捉灵魂|吞噬生命']
  ],
  defect:[
    ['闪电激发','让闪电球常驻。激发前先打雷霆，球位满时继续生成也会触发。','球状闪电|球状闪电|引雷针|双重释放|雷霆|特斯拉线圈|电击|飞跃|冷静头脑|编译冲击'],
    ['冰霜循环','集中增强冰霜防御。让冰雹风暴持续进攻，尽量保留满球位。','碎片整理|冰川|冷静头脑|寒流|寒流|冰雹风暴|弹幕齐射|弹幕齐射|球状闪电|编译冲击'],
    ['零费爪击','先光束射线挂易伤，再打爪击。万物一心能把弃牌堆的零费牌收回。','爪击|爪击|光束射线|超越光速|趁势打击|万物一心|全息影像|飞跃|寒流|冷静头脑']
  ],
  fool:[
    ['射击与收箭','先搭箭再射击，持弓猛击打扎穿的敌人。需要再次射击时用拧下。','愚蠢射击|双重射击|持弓猛击|哇 战锤|搭箭|拧下|箭袋|啾 就绪|啾 坚定|散雨射击'],
    ['三重旋律','积攒不同的旋律，先用和声之盾和终曲，再用平稳韵律抽牌。','哇 啾|哇 叽|哇 横扫|啾 尖刺|叽 唱诵|节奏打击|和声之盾|终曲|平稳韵律|暴力和弦'],
    ['悲喜交替','说笑和哀伤打击产生悲伤，喜悦之拳负责转换，苦闷随后发力。','说笑|哀伤打击|哀伤打击|喜悦之拳|苦闷|苦闷|生长|万事无忧|啾 坚定|乐观']
  ]
}
function suggestions(pack,p){
  if(!pack.handbook)return []
  const byName=new Map(p.offer.map((id,i)=>[pack.cards[id].code,i]))
  return (deckIdeas[pack.schools[p.school].role]||[]).map(([name,tip,names])=>({
    name,tip,indices:names.split('|').map(key=>byName.get(key))
  })).filter(build=>build.indices.every(i=>i!=null))
}

;
// core/journey-ai




// Only the offers and revealed tiles available to this seat are scored.
// Incoming packets are public. No opponent inventory, draw order or hidden
// tile layout is consulted to make a decision.
function roadPlanner(g,p,level,assist){
  const cards=g.catalog.cards
  const deck=p.deck.map(k=>cards[k])
  // Divination and other unrelated events never need a look at the table.
  const draft=p.visit.options.some(o=>o.special==='draft')
  const {bonus}=buildPreferences(botPlan(g,p,level,draft),deck)
  const hits=deck.filter(c=>c.type==='攻击')
  const need=Math.max(0,p.incoming.reduce((n,m)=>n+(m.dmg||0),0)-p.guard-(p.kit.wuppy||0)-(p.kit.osty||0))
  const urgent=p.hp<=need+9||p.hp<p.max*.35
  const pace=Math.min(5,Math.max(1,14-g.round,0),Math.ceil(p.hp/12)+1)
  const hpWeight=urgent?1.9:.8
  const atk=c=>(c.hit||0)*(c.times||1)+(c.vulnerable||0)*3+(c.weak||0)*2
  const cardValue=c=>{
    if(c.pool==='诅咒')return -12
    if(c.unplayable)return -3
    const cost=c.cost+1+(c.starCost&&p.kit.role!=='regent'?8:0)
    const stats=atk(c)+(c.guard||0)*(need?1.25:.84)+(c.draw||0)*2.6+(c.energy||0)*5+(c.power||0)*5
    const role=c.pool!==g.catalog.schools[p.school].name&&['储君','亡灵契约师','故障机器人','愚者'].includes(c.pool)&&!stats?3:0
    const support=(c.sap||0)*.54+(c.barrier||0)+(c.venom||0)*1.5+(c.doom||0)*.5+(c.ability?4:0)
    return Math.min(25,(stats+support+6)/cost+(c.rarity==='稀有'?3:0)+(c.up?2:0)-role+bonus(c)*.75)
  }
  const gear=(id,loss=false)=>{
    const item=travelGoods[id]||{}
    const strength=hits.length>=4?8:4
    const scores={
      WUPPY:0,THUMBSCREW:5+hits.filter(c=>c.times>1).length*5,
      MR_STRUGGLES:Math.min(26,(g.round+2)*pace),DAUGHTER_OF_THE_WIND:Math.min(14,hits.length*2),BING_BONG:pace*1.6,
      TORMENTOUS_COLLAR:loss?0:9,OBSIDIAN_VICE:pace*2,CHOSEN_CHEESE:1,
      FORGOTTEN_SOUL:1+deck.filter(c=>c.exile).length*3,
      FAKE_SNECKO_EYE:deck.reduce((n,c)=>n+c.cost-1.5,0),FAKE_STRIKE_DUMMY:hits.filter(c=>c.name.includes('打击')).length*1.7,
      FAKE_ANCHOR:loss?0:need?6:3,FAKE_HAPPY_FLOWER:pace>=5?3:0,FAKE_VENERABLE_TEA_SET:pace>2?3:0,
      FAKE_ORICHALCUM:7,FAKE_LEES_WAFFLE:loss?0:Math.min(p.max-p.hp,Math.ceil(p.max*.1))*hpWeight,
      FAKE_BLOOD_VIAL:loss?0:1,FAKE_MERCHANTS_RUG:0,pass:Math.min(14,pace*2),flower:pace>2?5:1,
      whet:pace*3.5,heart:loss?0:16*hpWeight,shroud:pace*3.6,lens:pace*3,bell:2,briar:pace*2,wing:pace*2,core:pace*3,tower:3,
      FOUL_POTION:4
    }
    return scores[id]??((item.power||0)*strength+(item.dex||0)*6+(item.draw||0)*2.8+(item.energy||0)*5+
      (item.guard||0)*(need?1.1:.65)+(loss?0:(item.max||0)*hpWeight))
  }
  function targetScore(o,k){
    if(o.dolls)return gear(k)
    const c=cards[k]
    if(o.special==='enchant'){
      if(o.enchant==='涡旋')return c.guard?(need||urgent?18:8):13+p.power
      if(o.enchant==='活力')return (c.times||1)*7+atk(c)*.25-c.cost
      if(o.enchant==='灵魂之力')return cardValue(c)+6
      return cardValue(c)+(c.guard&&need?4:0)+(c.cost>1?3:0)
    }
    if(o.special==='upgrade'){
      const up=cards[c.upgrade]
      return 4+(c.cost-up.cost)*6+atk(up)-atk(c)+((up.guard||0)-(c.guard||0))*(need?1.3:.85)+(up.draw-c.draw||0)*3
    }
    if(['color','brew','cheese','draft'].includes(o.special))return cardValue(c)
    if(assist&&o.special==='remove'){
      if(c.pool==='诅咒')return 25
      if(c.type==='攻击'&&hits.length<=1||c.guard&&deck.filter(x=>x.guard).length<=1)return -20
      // Don't let deck order decide between a unique starter and a repeated
      // basic card. Preserve scarce block, especially with damage incoming.
      if(c.rarity==='基础'&&!c.up&&!c.enchant){
        const copies=deck.filter(x=>x.id===k).length
        return 4+Math.min(5,copies)-(c.guard&&need?2:0)-cardValue(c)*.15
      }
    }
    if(p.visit.auto&&o.special==='remove'&&c.type==='攻击'&&hits.length<=1)return -20
    return c.pool==='诅咒'?25:c.rarity==='基础'&&!c.up&&!c.enchant?6:3-cardValue(c)-(c.enchant?6:0)
  }
  const ranked=(o,targets=[])=>o.targets.map((id,index)=>({index,rank:targetScore(o,id)}))
    .filter(a=>!targets.includes(a.index)&&(!o.grouped||!targets.some(i=>Math.floor(i/3)===Math.floor(a.index/3))))
    .sort((a,b)=>b.rank-a.rank)
  function rate(o){
    const s=o.special
    const gain=Math.min(p.max-p.hp,o.heal||0)
    if(o.hp<0&&p.hp+o.hp<=need+2)return -90
    let value=(gain+(o.hp||0)+(o.max||0))*hpWeight+(o.power||0)*8+(o.dex||0)*6+
      (o.energy||0)*5+(o.guard||0)*.9+(o.draw||0)*2+((o.gold||0)-(o.price||0))*(pace>=3?.05:.025)
    if(o.item)value+=gear(o.item)
    if(o.payBottle)value-=gear(o.payBottle)
    if(o.trade)value-=gear(o.trade,true)
    if(o.receive)value+=gear(o.receive)
    if(o.pet)value+=Math.min(o.pet,Math.max(18,need+pace*7))*.85
    if(o.randomBottle)value+=9
    if(s==='enchant'||s==='upgrade'||s==='remove'||s==='carve'||s==='transform'||s==='maul'){
      const picks=ranked(o).slice(0,o.limit)
      value+=picks.reduce((n,x)=>n+Math.max(0,x.rank),0)
    }
    if(s==='cheese'||s==='color'||s==='brew')value+=Math.min(26,ranked(o).slice(0,o.need||1).reduce((n,x)=>n+x.rank,0))
    if(s==='doll')value+=o.choices===1?13:o.choices===2?20:24
    if(s==='cross')value+=targetScore(o,o.remove[0])
    if(s==='divine')value+=o.flips*4.7
    if(s==='reflect')value+=Math.min(4,deck.filter(c=>!c.up).length)*3
    if(s==='shatter')value+=deck.some(c=>c.rarity==='先古')?10:0
    if(s==='offerrelic')value+=23
    if(s==='offerpotion'||s==='offergold')value+=13
    if(s==='courier')value+=10
    if(s==='torture')value-=5
    if(s==='cash')value+=5
    if(o.challenge)value+=s==='throw'?hits.length>=4&&p.hp>need+8?29:4:12
    if(s==='treasure'||o.remove?.includes('LANTERN_KEY'))value+=20
    if(o.path==='event'&&p.trip.rooms>=2&&p.deck.includes('DOWSING'))value+=10
    if(s==='hatch'||cards[o.replace?.[1]]?.base==='GOD_BYRD')value+=20
    if(['tooth','tome','relic','trash','rare','carve','maul','fuseStrike','fuseDefend'].includes(s))value+=s==='tooth'?22:8
    for(const k of o.add||[])value+=cardValue(cards[k])
    return value
  }
  return {ranked,rate,targetScore,need,urgent}
}
function travelBot(g,p,level,assist=false){
  const v=p.visit,brain=roadPlanner(g,p,level,assist)
  const roll=roadRoll(g,204,p.id+1)
  if(v.basket.length){
    const main=v.options[v.basket[0]],o=journeyTarget(v)
    if(main.flips&&(v.tiles?.length||0)<main.flips){
      const seen=v.tiles||[],available=Array.from({length:12},(_,i)=>i).filter(i=>!seen.some(t=>t.index===i))
      const pair=seen.find(t=>available.includes(t.mate))
      return {type:'reveal',index:pair&&level?pair.mate:available[roll(available.length)]}
    }
    if(main.special==='doll'&&main.choices>1&&!main.targets)return {type:'reveal'}
    if(main.special==='cross'&&!brain.urgent&&p.bot&&level&&p.hp+(main.hp||0)>12&&!(v.rerolls>=2)&&
      brain.targetScore(main,main.remove[0])<0&&new Set(p.deck.filter(k=>!g.catalog.cards[k].eternal&&g.catalog.cards[k].pool!=='任务'&&[...p.hand,...p.bin,...p.pile].includes(k))).size>1)return {type:'reroll'}
    if(o&&v.targets.length+(v.passed?.length||0)<o.limit){
      const top=brain.ranked(o,v.targets).find(x=>!v.passed?.includes(Math.floor(x.index/3)))
      if(v.auto&&o.special==='draft'&&p.bot&&level>0&&!v.rerolls&&p.kit.gold>=draftRefreshPrice&&top?.rank<7){
        return {type:'reroll'}
      }
      if(v.auto&&(!top||top.rank<=0))return {type:'skip'}
      if(top&&(v.targets.length<(o.need||1)||p.bot&&top.rank>1))return {type:'target',index:top.index}
    }
    if(p.bot&&level>0&&v.basket.length<3&&(v.path==='shop'||main.special==='fake')){
      const extras=v.options.map((a,index)=>({a,index})).filter(({a,index})=>a.path===v.path&&!a.disabled&&!v.basket.includes(index)&&
        (main.special==='fake'?a.special==='fake':travelGoods[a.item]?.potion||main.special==='cash'&&a.item)&&
        !journeyReason(p,{...v,basket:[...v.basket,index]}))
        .sort((a,b)=>brain.rate(b.a)-brain.rate(a.a))
      if(extras.length&&brain.rate(extras[0].a)>1)return {type:'pick',index:extras[0].index}
    }
    return {type:journeyReason(p)?'skip':'end'}
  }
  const camp=v.auto&&v.path==='fire'
  const scores=v.options.map((o,index)=>{
    if(o.disabled||o.price>journeyFunds(p,{...v,path:o.path}))return null
    const perk=roadBonuses[g.stop.bonus]
    // Discounts already change the displayed price. Spring benefits every
    // path. Only compare the conditional benefit of the other two routes.
    const bonus=perk?.path===o.path?(perk.draw||0)*3+(perk.guard||0)*(brain.need||brain.urgent?1.25:.65):0
    // Compare actual healing to the best upgrade. A lasting improvement
    // matters more in a series, but not at the cost of surviving this bout.
    const lasting=camp&&g.series&&!brain.urgent&&o.special==='upgrade'?1+level*.16:1
    const noise=camp?[5,3,1]:[25,9,3]
    return {index,path:o.path,score:brain.rate(o)*lasting+bonus+roll(noise[level])}
  }).filter(Boolean).sort((a,b)=>b.score-a.score)
  const best=scores[0]
  if(!best||best.score<0)return {type:'skip'}
  return v.path===best.path?{type:'pick',index:best.index}:{type:'path',path:best.path}
}
function travelBottle(g,p,danger,forecast){
  const index=p.trip.potions.findIndex(id=>{
    const bottle=travelGoods[id]
    if(bottle.guard){
      if(p.kit.noBlock||!danger.lose||danger.damage-(danger.direct||0)<=danger.shield)return false
      if(forecast&&(g.rules.format==='trio'||g.rules.format==='chaos')){
        // The existing guard may already cover every attacker separately,
        // leaving only poison. Avoid spending a bottle for no HP saved.
        const n=p.guard+bottle.guard*(p.kit.round.doubleGuard?2:1)
        return forecast(g,{...p,guard:n}).lose<danger.lose
      }
      return true
    }
    return bottle.energy?p.hand.length>2:bottle.draw?p.hand.length<6&&p.energy>0:true
  })
  if(index!==-1||!p.trip.foul)return index
  // Do not sacrifice an ally or spend the last bottle without a clear gain.
  const alive=g.players.filter(t=>t.hp)
  const allies=alive.filter(t=>t.team===p.team),foes=alive.filter(t=>t.team!==p.team)
  const blasts=p.kit.round.drinks?.filter(name=>name==='污浊药水').length||0
  if(blasts)return -1
  const left=t=>{
    // In simultaneous play only public attacks inform this decision.
    const visible=g.rules.mode==='clash'||t.team===p.team
    const publicSeat=visible?t:g.undo[t.id][0]||t
    const x=visible&&forecast?forecast(g,{...t,hand:undefined,burden:0,passiveLoss:0}):null
    return publicSeat.hp-(x?.lose||0)+Math.max(0,(x?.shield||0)-(x?.blocked||0))
  }
  const safe=p.hp-danger.lose>12&&allies.every(t=>left(t)>15)
  const lethal=foes.some(t=>left(t)>0&&left(t)<=12)
  if(safe&&(lethal||p.trip.foul>1&&foes.length>allies.length))return p.trip.potions.length
  return -1
}

;
// core/ffa-ai






// Use one public position for targeting and forecasting in every format.
// Copy only known fields, never spread an opposing fighter with private
// hands, offers, RNG, requests, pile, discard and reserve into the search.
function botTable(g,me){
  const players=g.players.map(t=>{
    if(t.id===me.id)return me
    const partner=t.team===me.team,hidden=!partner&&g.rules.mode==='echo'
    const v=hidden?revealedFoe(g,t):t
    const {id,team,hp,max,guard,power,dex,energy,charge,soul,thorns,venom,poisoner,
      weak,frail,vulnerable,incoming,stats,relics,trait,trip,lock,school}=v
    const open={id,team,hp,max,guard,power,dex,energy,charge,soul,thorns,venom,poisoner,
      weak,frail,vulnerable,incoming,stats,relics,trait,trip,lock,school,
      hand:[],pile:[],bin:[],spent:[],deck:[],kit:kitView(v),
      burden:0,passiveLoss:0,played:hidden?[]:v.played,moves:hidden?[]:v.moves}
    if(partner&&g.rules.format==='duo')Object.assign(open,{handCount:t.hand.length,stock:t.pile.length+t.bin.length,
      pileCount:t.pile.length,noDraw:!!t.kit?.round.noDraw})
    return open
  })
  return {...g,players,undo:players.map(()=>[])}
}

// Read-only resolution, including separate block budgets, unguardable loss,
// damage caps, Osty, buffer and execution. The small custom pack uses the
// game's simpler shared shield and two-stack poison decay.
function meleeImpact(g,t,packets,penalty=0){
  if(t.kit)return impact(g,t,packets,t.guard,penalty,packetDamage)
  let left=t.guard,stacks=t.venom,loss=0
  const hits=[],sources=new Set()
  for(const [pos,m] of packets.entries()){
    stacks=Math.min(24,stacks+(m.poison||0))
    const value=packetDamage(t,m)
    if(!value)continue
    const blocked=Math.min(left,value)
    hits.push(hitRecord(m,pos,value,blocked))
    sources.add(m.from);left-=blocked;loss+=value-blocked
  }
  const limit=g.rules.cap?Math.ceil(t.max*g.rules.cap/100):Infinity
  const lose=Math.min(t.hp,limit,loss+Math.max(0,penalty-left)+stacks)
  return {hits,sources,lose,left:Math.max(0,left-penalty),stacks,poison:stacks,effects:[]}
}

function keepBlock(t,first){
  if(first||t.kit?.powers.壁垒||t.kit?.round.holdGuard)return Infinity
  return (t.trait==='retain'?5:0)+(t.relics.includes('tower')?8:0)
}

// Resolve only the *previous* wave in Echo. A target that can still put
// up block might survive this turn. Do not treat a speculative save as a KO.
function echoLanding(g,t,inbound,fatigue){
  const first=g.round===1
  let x=meleeImpact(g,t,inbound),uncertain=false
  if(x.lose+fatigue>=t.hp&&t.energy>0&&!t.kit?.noBlock){
    x=meleeImpact(g,{...t,guard:t.guard+5*Math.min(t.energy,3)},inbound)
    uncertain=true
  }
  const hp=Math.max(0,t.hp-x.lose-fatigue)
  const kit=t.kit&&{...t.kit,round:{},buffer:x.buffer,doom:x.doom,
    osty:t.kit.osty-x.pet,wuppy:(t.kit.wuppy||0)-x.wuppy,
    intangible:Math.max(0,t.kit.intangible-1),amplify:Math.max(x.amplify,t.kit.amplify-1,0)}
  return {landing:{...t,hp,kit,lock:true,thorns:0,guard:uncertain?0:Math.min(x.left,keepBlock(t,first)),
    venom:Math.max(0,x.stacks-(kit?1:2)),vulnerable:landingVulnerability(g,t)},uncertain}
}

function reflectedAt(t,x,id){
  let n=x.sources.has(id)?t.thorns:0
  for(const e of x.effects){
    if(e.kind==='reflect'&&e.id===id||e.kind==='retaliate')n+=e.n
  }
  return n
}

// An assist is not a guaranteed point. Compare unblocked contributions of
// living sources against the same health and damage budgets as the referee.
function leadingSource(t,x,packets){
  const damage=new Map()
  const add=(id,n)=>{if(id!=null&&id!==t.id&&n>0)damage.set(id,(damage.get(id)||0)+n)}
  for(const h of x.hits)add(h.id,h.value-h.blocked-(h.buffered||0)-(h.pet||0)-(h.wuppy||0)+(h.coated||0))
  if(x.poison){
    add(t.poisoner,t.venom)
    for(const m of packets)add(m.from,m.poison)
  }
  if(x.capLimit)for(const [id,n] of damage)damage.set(id,Math.min(n,x.capLimit))
  for(const m of packets){
    if(m.direct&&!x.bufferedDirect)add(m.from,t.kit?.intangible?1:m.direct)
    if(x.executed&&(m.doom||m.immediateDoom||m.execute&&t.hp<=m.execute))add(m.from,m.doom||t.hp)
  }
  let best=0,leader=null
  for(const [id,total] of damage){
    const n=Math.min(total,t.hp)
    if(n>best){best=n;leader=id}
    else if(n===best)leader=null
  }
  return leader
}

function meleePlan(g,p,foes,level,rng,plan){
  const {cards}=gamePack(g),mode=g.rules.mode,open=mode==='clash',echo=mode==='echo'
  const first=echo&&g.round===1,carry=keepBlock(p,first)
  const fatigue=hpLoss(g)
  const scores=g.series?.scores,goal=g.rules.scoreGoal
  const alive=g.players.filter(t=>t.hp)
  const stats=open?turnStats(alive.filter(t=>t.id!==p.id)):[]
  const incoming=g.players.map(t=>t.incoming.filter(m=>g.players[m.from]?.hp).map(m=>turnAttack(g,m,stats)))
  if(open)for(const actor of alive)if(actor.id!==p.id){
    for(const m of actor.moves)incoming[m.to].push(turnAttack(g,m,stats))
  }
  const mine=incoming[p.id]
  const retained=q=>Math.min(16,carry,q.left)
  const penalty=q=>q.hand.reduce((n,id)=>n+(cards[id].burden||0),0)
  const exposed=meleeImpact(g,p,mine,penalty(p))
  const danger=p.hp-exposed.lose-fatigue
  const risk=danger<=Math.max(6,p.max*.23)
  // Estimate one plausible strike per still-open seat separately. Unspent
  // energy is a reason to keep some protection, never a guaranteed attack.
  const possible=[]
  if(open)for(const t of foes){
    if(t.lock||t.energy<=0)continue
    const dmg=Math.max(0,6+t.power)*Math.min(2,t.energy)
    const hits=mine.concat({from:t.id,to:p.id,attack:true,dmg,round:g.round})
    const extra=meleeImpact(g,p,hits,penalty(p)).lose-exposed.lose
    if(extra>0)possible.push({hits,extra})
  }
  const style=random(rng)
  const caution=[.65+style*.72,.93+style*.13,1.04][level]
  const seats=foes.map(t=>{
    const queued=incoming[t.id]
    const {landing,uncertain}=echo?echoLanding(g,t,queued,fatigue):{landing:t}
    const packets=echo?[]:queued
    const before=meleeImpact(g,landing,packets)
    const over=landing.hp<=before.lose
    const lead=scores?Math.max(0,scores[t.team]-scores[p.team]):0
    const point=!!(lead&&scores[t.team]>=goal-1)
    // One stable roll per seat and round, never a clockwise preference.
    // Give leaders and publicly growing attackers a modest extra priority.
    const variance=[.32,.16,.08][level]
    const attention=(random(rng)*2-1)*variance
    const strength=Math.max(0,t.power-(t.kit?.round.tempPower||0))
    const threat=Math.min(.22,strength*.028+Math.max(0,t.dex)*.014)
    // A seat that can still block isn't an automatic kill. Only discount
    // a finishing bonus when that response could actually save the target.
    const energy=echo||!open&&t.lock?g.rules.energy:t.lock?0:t.energy
    const response=t.kit?.noBlock>(echo?1:0)?0:5*Math.min(2,energy)
    const urgency=threat+Math.min(.13,.055*lead)+(point?.19:0)
    const read=plan.reads[t.id]
    const priority=1+attention+[.35,.77,1][level]*urgency+
      plan.adapt*(read.grow*.045+read.burst*.03)
    // Preserve the referee's packet order around our own seat. In Relay,
    // packets already queued come first regardless of the attacker's seat.
    const after=open?packets.findIndex((m,i)=>i>=t.incoming.length&&m.from>p.id):-1
    return {t:landing,before,packets,after,over,priority,uncertain,response}
  })
  const reserve=(risk?1.62:1.03*(1+.28*(plan.block-1)))*caution
  function evaluatePlan(q){
    let score=0,reflected=0
    // A counter can save this seat even against a previous round's volley.
    const adjust=q.moves.some(m=>m.weak||m.strDown||m.sap)?turnStats([q]):null
    let inbound=adjust?mine.map(m=>turnAttack(g,m,adjust)):mine
    if(open&&q.moves.some(m=>m.to===p.id))inbound=inbound.concat(q.moves.filter(m=>m.to===p.id))
    const debt=penalty(q)
    const self=meleeImpact(g,q,inbound,debt)
    const freed=exposed.lose-self.lose
    score+=freed*reserve+Math.min(0,q.hp-p.hp)*reserve+Math.max(0,q.hp-p.hp)*1.1
    if(q.kit){
      score+=(exposed.wuppy-self.wuppy)*.6
      if(q.kit.counters.suddenDeath&&!p.kit.counters.suddenDeath)score-=Math.min(16,p.hp*.28)
      score-=Math.max(0,q.kit.noBlock-Math.max(1,p.kit.noBlock))*4
    }
    score+=(retained(self)-retained(exposed))*(first?.76:.56)
    // Repeated blocks or thorns only count on packets that trigger them.
    score+=Math.min(q.thorns,12)*self.sources.size
    for(const e of self.effects)if(e.kind==='reflect')score+=e.n*.8
    if(possible.length&&(self.left>0||self.shield>exposed.shield||q.kit?.intangible||q.kit?.buffer)){
      let saved=0
      for(const {hits,extra} of possible){
        const possibleHits=adjust?hits.map(m=>turnAttack(g,m,adjust)):hits
        const more=meleeImpact(g,q,possibleHits,debt).lose-self.lose
        saved+=Math.max(0,extra-more)
      }
      score+=Math.min(12,saved/foes.length)*caution*(risk?.95:.65)
    }
    for(const {t,before,packets,after,over,priority,uncertain,response} of seats){
      const attacks=q.moves.filter(m=>m.to===t.id)
      if(!attacks.length)continue
      const added=stats[p.id]?attacks.map(m=>turnAttack(g,m,stats)):attacks
      if(over&&!open)continue
      // In simultaneous play the engine collects packets in seat order.
      const wave=after>=0?packets.slice(0,after).concat(added,packets.slice(after)):packets.length?packets.concat(added):added
      const x=meleeImpact(g,t,wave)
      if(open)reflected+=reflectedAt(t,x,p.id)
      if(over)continue
      const net=x.lose-before.lose
      const pet=(x.pet||0)+(x.wuppy||0)-(before.pet||0)-(before.wuppy||0)
      const buffer=(before.buffer||0)-(x.buffer||0)
      const poison=Math.max(0,x.stacks-before.stacks)
      let value=net*(1+.28*(plan.attack-1))+pet*.58+buffer*2.6+Math.min(10,poison*.9)*plan.dot
      const killed=x.lose>=t.hp
      if(killed){
        const winner=leadingSource(t,x,wave)
        const claim=winner===p.id
        const match=claim&&scores&&scores[p.team]>=goal-1
        const givesWin=winner!=null&&!claim&&scores&&scores[g.players[winner].team]>=goal-1
        const bonus=match?38:claim?17:winner==null?3:-2
        const canSave=response&&meleeImpact(g,{...t,guard:t.guard+response},wave).lose<t.hp
        const certainty=canSave?(echo?.35:.55):echo?.75:1
        value+=bonus*certainty
        if(givesWin&&foes.length>1)value-=[6,21,42][level]*certainty
      }else{
        value+=Math.min(t.hp-x.lose,Math.max(0,(x.doom||0)-(before.doom||0)))*.75*plan.dot
        let debuff=0
        for(const m of attacks)debuff+=Math.min(2,m.vulnerable||0)*4+Math.min(2,m.frail||0)*2+
          (m.weak?4:0)+(m.strDown||0)*2+(m.stun||0)*4
        value+=Math.min(11,debuff)*plan.status
      }
      score+=value*priority*(uncertain?.35:1)
    }
    const hp=q.hp-self.lose-reflected-fatigue
    score-=reflected*reserve
    // A delayed strike from a fallen attacker is cancelled. A simultaneous
    // trade still scores, but prefer a line that leaves us in the game.
    return {score:score-(hp<=0?10000:0),after:self}
  }
  return {evaluatePlan,risk,exposed}
}

;
// core/duo-ai



// Compare the same offers as a human. Leave room for attacks and personal
// defense, especially after a support card has already been drafted.
function duoDraftValue(c,used){
  const mult=c.teamMult||Number(c.code==='夹击')*2
  const n=(c.friendEnergy||0)*2.65+(c.teamEnergy||0)*5.45+
    (c.teamDraw||0)*(c.code==='筹划'?4:5.3)+(c.friendSearch||0)*6+
    (c.friendTempPower||0)*1.92+(c.friendDex||0)*.83+(c.friendPoison||0)*1.5+
    (c.teamSummon||0)*1.68+(c.teamShivs||0)*5+(mult?Math.min(18,(mult-1)*13):0)
  if(!n)return 0
  const helpers=used.filter(x=>x.target==='ally'||x.team||x.teamMult||x.code==='夹击').length
  return n*(helpers===0?1.16:helpers===1?.85:.46)
}

// Estimate how many additional plays the *combined* gift enables. Drawing into
// an empty hand with spare energy is valuable, as is supplying both together.
// Neither a full hand nor a second grant can sell us the same free slot twice.
function duoGifts(g,p,q,mate){
  if(!mate)return {friend:null,value:0,early:0}
  const limit=Math.max(0,g.rules.limit-mate.played.length)
  let hand=mate.handCount,stock=mate.stock,pile=mate.pileCount,energy=mate.energy
  let value=0,early=0,summon=0,feedback=0
  const beacon=mate.kit?.powers.希望灯塔&&!mate.lock&&g.active==null
  const usable=()=>Math.min(hand,energy,limit)
  const start=usable()
  for(let i=p.moves.length;i<q.moves.length;i++){
    const m=q.moves[i],f=m.gift
    if(m.to!==mate.id||m.applied||!f)continue
    if(beacon&&m.aid&&!f.beacon)feedback+=Math.floor(m.aid/2)
    const fast=!mate.lock&&!f.deferred
    summon+=f.summon||0
    value+=(f.power||0)*4.6+(f.choir||0)*4+(f.plasma||0)*6+(f.vigor||0)*.75+
      (f.stretch||0)*.6+(f.forge||0)*.55+(f.souls||0)*1.7+(f.zero||0)*4
    if(!fast){
      value+=(f.energy||0)*3.4+(f.draw||0)*1.8+(f.search||0)*3+
        ((f.shivs||0)+(f.joys||0)+(f.card?1:0))*2
      continue
    }
    if(!limit)continue
    const before=usable()
    const draw=Math.min(mate.noDraw?0:f.draw||0,stock,10-hand)
    hand+=draw;stock-=draw;pile=Math.max(0,pile-draw)
    const search=Math.min(f.search||0,pile,10-hand)
    hand+=search;stock-=search;pile-=search
    const extra=Math.min((f.shivs||0)+(f.joys||0)+(f.card?1:0),10-hand)
    hand+=extra;energy+=f.energy||0
    value+=draw*1.35+search*3.3+extra*2.9
    // A player who has not acted yet can still use a temporary stat on an
    // unknown play. Already committed attacks and blocks are priced below.
    if(hand&&energy)value+=.23*((f.tempPower||0)+(f.dex||0)+(f.poison||0))
    if(m.step===p.played.length&&(usable()>before||search||extra||draw))early=.35
  }
  value+=(usable()-start)*5.7
  if(hand&&limit)value+=Math.min(energy-mate.energy,Math.max(0,Math.min(hand,limit)*2-mate.energy))*.7
  const ghost=mate.kit?.powers.鬼祟||0
  const attacks=(q.kit?.round.attacks||0)-(p.kit?.round.attacks||0)
  const block=ghost*attacks
  if(beacon)feedback+=attacks*Math.floor(ghost/2)
  const friend=summon||block?{...mate,guard:mate.guard+block,
    kit:{...mate.kit,osty:mate.kit.osty+summon}}:mate
  return {friend,value,early,feedback}
}

function duoImpact(g,t){
  const x=preview(g,t,true)
  if(t.kit)return x
  return {...x,...meleeImpact(g,{...t,guard:x.shield},x.inbound,x.penalty)}
}

function duoPlan(g,p,foes,mate,level,rng,plan){
  const echo=g.rules.mode==='echo',relay=g.rules.mode==='relay',first=echo&&g.round===1
  const fatigue=hpLoss(g),mark=g.focus?.[p.team]
  const open=echo||relay?0:foes.reduce((n,t)=>n+(t.lock?0:t.energy),0)
  const targets=foes.map(t=>{
    const follow=mate&&(relay?t.incoming:mate.moves).some(m=>
      m.from===mate.id&&m.to===t.id&&(m.dmg||m.poison||m.doom||m.direct))
    const focus=mark===t.id?.74:follow&&mark==null?.36:0
    const attention=1+focus+(random(rng)-.5)*[.24,.10,.04][level]
    const landing=echo?echoLanding(g,t,t.incoming,fatigue).landing:t
    const later=echo||relay&&t.lock
    const budget=later?g.rules.energy:t.lock?0:t.energy
    const response=t.kit?.noBlock>Number(later)?0:Math.min(2,budget)*5
    const strength=Math.max(0,t.power-(t.kit?.round.tempPower||0))
    const read=plan.reads[t.id]
    const pressure=1+level*(.055*Number(t.hp<t.max*.4)+Math.min(.08,strength*.012))+
      plan.adapt*(read.grow*.045+read.burst*.03)+.36*(plan.attack-1)
    return {t,landing,attention,pressure,response}
  })
  // Only simulate the new branch. The referee already knows how to share a
  // shield, redirect an attack and apply a partner's multiplier exactly once.
  function position(q){
    const {friend,value,early,feedback}=duoGifts(g,p,q,mate)
    if(feedback)q={...q,guard:q.guard+feedback}
    const players=g.players.slice()
    players[p.id]=q
    if(friend)players[friend.id]=friend
    const sim={...g,players}
    const me=duoImpact(sim,q),ally=friend&&duoImpact(sim,friend)
    const health=(t,x)=>t.hp-x.lose-fatigue
    let own=health(q,me),partner=friend?health(friend,ally):0
    const enemies=targets.map(({t,landing,response})=>{
      const raw=duoImpact(sim,t)
      const packets=echo?raw.next:relay?raw.inbound.concat(raw.next):raw.inbound
      const x=echo||relay?meleeImpact(sim,landing,packets):raw
      if(!echo&&!relay){
        own-=reflectedAt(t,x,p.id)
        if(friend)partner-=reflectedAt(t,x,friend.id)
      }
      let hp=landing.hp-x.lose-(echo?0:fatigue)
      if(!relay){
        hp-=reflectedAt(q,me,t.id)
        if(friend)hp-=reflectedAt(friend,ally,t.id)
      }
      // A queued hit can still meet fresh block. Test a plausible reply
      // only on lethal lines, without reading a single opposing card.
      let surviving=hp
      if(response&&hp<=0&&landing.hp>0){
        const guarded=meleeImpact(sim,{...landing,guard:landing.guard+response},packets)
        surviving+=x.lose-guarded.lose
      }
      return {x,hp,surviving}
    })
    return {me,ally,friend,own,partner,enemies,value,early}
  }
  const before=position(p)
  const risk=before.own<=p.max*.25||!!mate&&before.partner<=mate.max*.25
  function safety(t,prior,now,x,y){
    const saved=Number(now>0)-Number(prior>0)
    const close=prior<=t.max*.32
    let n=saved*240+(Math.max(0,now)-Math.max(0,prior))*(close?1.62:1.12+.4*(plan.block-1))
    const spare=z=>Math.min(z.left,keepBlock(t,first))
    n+=(spare(y)-spare(x))*(first?.65:.5)
    // Still-open enemies can act in Clash. Don't encourage surplus block
    // against a finished opponent, poison, or life loss.
    if(open)n+=(Math.min(y.left,open*2.5)-Math.min(x.left,open*2.5))*(close?.6:.27*plan.block)
    if(relay&&t.lock)n+=(y.left-x.left)*.32
    return n
  }
  function evaluatePlan(q){
    if(q===p)return {score:0,after:p.kit&&before.me}
    const now=position(q)
    let score=now.value+now.early+safety(p,before.own,now.own,before.me,now.me)
    if(mate){
      score+=safety(mate,before.partner,now.partner,before.ally,now.ally)
      if(mate.kit)score+=((now.friend.kit.osty-now.ally.pet)-(mate.kit.osty-before.ally.pet))*.85+
        (now.ally.buffer-before.ally.buffer)*6
    }
    for(const [i,{t,attention,landing,pressure}] of targets.entries()){
      const b=before.enemies[i],a=now.enemies[i]
      if(!landing.hp||b.surviving<=0&&a.surviving<=0)continue
      const dealt=Math.max(0,b.hp)-Math.max(0,a.hp)
      const finish=e=>e.hp>0?0:e.surviving>0?[9,5,4][level]:echo||relay?22:32
      let value=dealt*pressure+(a.x.stacks-b.x.stacks)*1.45*plan.dot+
        ((a.x.pet||0)-(b.x.pet||0)+(a.x.wuppy||0)-(b.x.wuppy||0))*.73+
        ((b.x.buffer||0)-(a.x.buffer||0))*5
      if(a.hp>0){
        value+=Math.min(a.hp,Math.max(0,(a.x.doom||0)-(b.x.doom||0)))*.62*plan.dot
        for(let j=p.moves.length;j<q.moves.length;j++){
          const m=q.moves[j]
          if(m.to!==t.id)continue
          value+=plan.status*(Math.min(2,m.weak||0)*2.9+Math.min(2,m.vulnerable||0)*2.8+
            Math.min(2,m.frail||0)*1.3+(m.strDown||0)*3+(m.stun||0)*4)
        }
      }
      if((echo||relay)&&now.own<=0)continue
      score+=value*attention+finish(a)-finish(b)
    }
    return {score,after:p.kit&&now.me}
  }
  return {risk,exposed:p.kit&&before.me,evaluatePlan}
}

;
// core/ai










function chooseDraft(g,p,rng,level,hint) {
  const {cards}=gamePack(g)
  const plan=botPlan(g,p,level)
  if(g.phase==='boon'){
    const values={whet:5,heart:p.hp<25?10:4,shroud:5,bell:2,lens:3.5,briar:4,wing:6,core:p.hp<p.max-8?5.5:3,tower:p.trait==='retain'?4:2}
    values.whet*=plan.attack
    values.briar*=plan.block+plan.adapt*plan.threat.chain*.45
    values.shroud*=plan.block
    values.lens*=plan.setup
    const ranked=p.choices.map((k,index)=>({index,score:values[k]+random(rng)*(level===2?2:5)}))
    return {type:'pick',index:ranked.sort((a,b)=>b.score-a.score)[0].index}
  }
  const reward=g.phase==='reward'
  if(reward?p.picks.length>0:p.picks.length===10)return {type:'end'}
  if(!hint&&!reward&&g.rules.build==='open'&&p.kit&&!p.picks.length){
    const ideas=suggestions(gamePack(g),{school:p.school,offer:p.offers})
    if(ideas.length)return {type:'load-deck',indices:botTemplate(p,plan,ideas,cards)}
  }
  const used=(reward?p.deck:draftDeck(g.rules,gamePack(g),p)).map(k=>cards[k])
  const partnered=g.rules.format==='duo'&&allies(g,p).length>0
  const {offense:atk,guard:def,ammo,stars,channels,bonus}=buildPreferences(plan,used)
  const n=enemies(g,p).length
  const ranked=offer(g,p).map((key,index)=>{
    if(hint?.visible&&!hint.visible.has(index))return null
    const c=cards[key]
    if(!reward&&g.rules.build==='sealed'&&p.picks.includes(index))return null
    if(!reward&&g.rules.build==='open'&&p.picks.filter(i=>i===index).length>=copyLimit(p.offers))return null
    let damage=(c.hit||0)*(c.times||1)*(c.all&&n>1?1.5:1)+(c.venom||0)*2+(c.weak?3:0)+(c.vulnerable?5:0)+(c.frail?3:0)
    let defense=(c.guard||0)+(c.thorns||0)+(c.aid||0)+(c.heal||0)
    let extra=(c.draw||0)*2-(c.discard||0)+(c.power||c.dex||0)*5+(c.charge||c.soul||0)+
      (c.next||c.energy||0)*5+(['chain','zap','bash','reap'].includes(c.mod)?5:0)
    let cost=c.cost
    if(p.kit){
      if(c.unplayable)return {index,score:-100}
      const targets=c.all?Math.min(2,n):1
      damage+=(c.shivs||0)*4+(c.lightning||0)*6+Math.min(12,(c.doom||0)*.65)*targets+(c.direct||0)
      if(c.slam)damage+=Math.min(12,3+def*2)
      if(c.grow)damage+=Math.min(6,c.grow*.85)
      if(c.perOther)damage=Math.max(0,damage-c.perOther*1.5)
      if(c.xCost&&c.hit)damage=Math.max(damage,c.hit*2.6)
      if(c.osty==='current'||c.osty==='max')damage+=5
      if(c.evoke)damage+=c.evoke*(channels?6:2)
      defense+=(c.summon||0)*1.2+(c.guard||0)*((c.blocks||1)-1)+(c.frost||0)*4+(c.plated||0)*2+(c.guardNext||0)
      extra+=(c.forge||0)*.75+(c.stars||0)*2+(c.arrows||0)*3+(c.aim||0)*.6+(c.ability?5:0)+
        (c.buffer||0)*7+(c.intangible||0)*11+(c.souls||0)*3+(c.teamGuard||0)*2+
        (c.friendPower||0)*4+(c.friendDraw||0)*2+(c.drawNext||0)*2+(c.focus||0)*3-(c.pay||0)*.65+
        (c.sap||0)*.64*targets+(c.strDown||0)*3+(c.barrier||0)*1.1+(c.blast||0)*.39+
        (c.findType?4.3:0)+(c.aura?3+c.cost:0)+(c.dex&&c.power?c.dex*4:0)
      if(partnered)extra+=duoDraftValue(c,used)
      if(c.xCost)cost=1.7
      if(c.starCost||c.xStars)cost+=(c.starCost||2)*(stars?.3:.65)
      if(c.shoot&&!ammo&&used.some(x=>x.shoot))cost+=1.6
      if(c.retrieve&&!used.some(x=>x.shoot))cost+=2
      if(c.cost>g.rules.energy&&!c.finale)cost+=5
      if(c.code==='孤注一掷')defense=1
      if(c.noBlock)defense*=used.some(x=>x.slam)?.42:.24
      // Generated or random plays have value without knowing the card.
      extra+=((c.randomPile||0)+(c.topPlay||0)+(c.binAttack||0)+(c.pileAttack||0))*5+
        (c.discover||c.randomFree?5.5:0)+(c.pickNext||0)*3+(c.drawAfter||0)*1.5
      if(c.needExhaust)cost+=3
      if(c.code==='交锋'||c.code==='华丽收场')cost+=1.75
      if(c.osty&&!used.some(x=>x.summon)&&p.kit.role!=='necro')cost+=2
      if(c.code==='钉住'&&!used.some(x=>x.shoot))cost+=2
      damage=Math.min(damage,(c.xCost?1.7:c.cost)*10+13)
    }
    const offenseNeeded=atk<4&&atk<=def+1
    const defenseNeeded=def<3&&def<atk
    const score=(damage+defense+extra)/(.91+cost)+(damage&&offenseNeeded?4.4:0)+(defense&&defenseNeeded?4.4:0)
      -used.filter(x=>x.id===key).length*2.4+(c.pay&&p.trait==='blood'?2:0)+bonus(c)
    return {index,score:score*(level===0?.21:1)+random(rng)*[5,4.4,1.8][level]}
  }).filter(Boolean).sort((a,b)=>b.score-a.score)
  if(reward&&(!ranked.length||level>0&&ranked[0].score<1.8))return {type:'skip'}
  if(!ranked.length&&hint)return null
  return {type:'pick',index:ranked[0].index}
}

// Value reusable resources at their expected contribution over the next
// few actions. This keeps e.g. a summon competitive with an immediate hit
// even if its companion attack is not in the current hand.
function storedValue(k,urgent,after){
  // A defense that was just spent has already been valued through HP saved.
  const pet=after?(k.osty-after.pet)*.85:k.osty*(urgent?1.7:1.15)
  const buffer=after?.buffer??k.buffer
  const intangible=Math.max(0,k.intangible-Number(!!after))
  let value=pet+Math.min(4,k.stars)*1.75+Math.min(k.forge,30)*.52+
    Math.min(4,k.stretch)*.7+k.plated*2.4+buffer*7+intangible*10+Math.min(15,k.aim)*.32+
    Math.min(2,k.arrows)*1.7+k.stuck.reduce((n,a)=>n+(3-a.left)*.45,0)+
    k.vigor*.38+k.slots*1.25+k.focus*1.6
  for(const orb of k.orbs){
    if(orb.type==='dark')value+=Math.min(20,orb.value)*.45
    else if(orb.type==='plasma')value+=6.5
    else if(orb.type==='frost')value+=orbValue(k,orb)*1.45
    else value+=orbValue(k,orb)*(urgent?1.1:2.35)
  }
  const n=k.next
  return value+(n.draw||0)*1.6+(n.stars||0)*1.65+(n.guard||0)*.95+(n.summon||0)+(n.blast||0)
}
function supportValue(m){
  const f=m.gift
  if(!f)return 0
  return (f.power||0)*5+(f.draw||0)*2+(f.energy||0)*5+(f.shivs||0)*3+(f.summon||0)*1.15+
    (f.souls||0)*2+(f.vigor||0)*.8+(f.tempPower||0)*2+(f.dex||0)*4+(f.stretch||0)*.7+
    (f.card?2:0)+(f.choir||0)*4+(f.plasma||0)*6+(f.search||0)*3+(f.forge||0)*.6
}

// Announced hits are priced by the same defense preview as block. Estimate
// only a temporary reduction against a still-open attack, using public cards.
function weakenValue(g,p,q,ctx){
  if(!q.kit||q.moves.length===p.moves.length)return 0
  let sap=false
  for(let i=p.moves.length;i<q.moves.length;i++)if(q.moves[i].sap){sap=true;break}
  if(!sap)return 0
  const change=turnStats([{moves:q.moves.slice(p.moves.length)}])
  const {plan,foes,danger}=ctx
  if(g.rules.mode==='echo'&&!ctx.first)return 0
  let value=0
  for(const t of foes){
    const cut=change[t.id]?.sap
    if(!(cut>0))continue
    const read=plan.reads[t.id]
    const later=g.rules.mode==='echo'
    if(!later&&(t.lock||t.energy<=0))continue
    const raised=later?g.rules.energy:t.energy
    const prior=p.moves.reduce((n,m)=>n+(m.to===t.id?m.sap||0:0),0)
    const possible=Math.max(0,Math.min(12,raised*5+t.power)*read.physical-prior)
    const segments=1+plan.adapt*(read?.chain||0)*1.3
    const covered=ctx.clash&&!ctx.duo&&!ctx.melee?Math.max(0,q.guard-danger.damage):0
    value+=Math.min(Math.max(0,possible-covered),cut*segments)*
      (.59+plan.adapt*((read?.chain||0)*.25-(read?.slow||0)*.23))
  }
  return value*plan.status
}

// A bot reads only revealed threats and its own cards. The search stops at
// unknown draws: no ordering information from either player's deck is scored.
function evaluate(g,p,q,ctx,draws) {
  const {danger,foes,mates,clash,first,expert,potential,plan}=ctx
  let score=0,risk,after
  const tactics=ctx.duo||ctx.melee
  if(tactics){
    const result=tactics.evaluatePlan(q)
    score=result.score
    risk=tactics.risk
    after=result.after
  }else{
    const pressure=Math.max(0,danger.damage-(danger.direct||0)-(danger.shield-p.guard)+potential)
    const limit=g.rules.cap?Math.ceil(q.max*g.rules.cap/100):Infinity
    const before=Math.min(limit,pressure+danger.poison)
    const counter=danger.inbound.length&&q.moves.some((m,i)=>i>=p.moves.length&&(m.weak||m.sap||m.strDown))
    const projected=counter?preview({...g,players:g.players.map(t=>t.id===q.id?q:t)},q):null
    const attack=x=>x.damage-(x.direct||0)-x.penalty
    const expected=projected?Math.max(0,pressure-attack(danger)+attack(projected)):pressure
    risk=q.hp<=before+hpLoss(g)+4
    const guardValue=q.guard+(q.kit?passiveGuard(q)-passiveGuard(p):0)
    const covered=before-Math.min(limit,Math.max(0,expected-guardValue)+danger.poison)
    score+=covered*(risk?1.8:(expert&&!danger.inbound.length?.93:1.02)*plan.block)
    const retain=first?16:((q.trait==='retain'?5:0)+(q.relics.includes('tower')?8:0))
    score+=Math.min(retain,Math.max(0,q.guard-expected))*(first?.64:.54)*plan.block
    score+=Math.min(q.thorns,12)*(expected?1:.28)
    score+=(q.hp-p.hp)*(risk?1.5:.9)
    if(expert&&risk&&q.hp>Math.min(limit,Math.max(0,expected-q.guard-(q.kit?.osty||0))+danger.poison)+hpLoss(g))score+=15
    if(danger.lose+hpLoss(g)>=p.hp&&q!==p){
      const response=projected||preview({...g,players:g.players.map(t=>t.id===q.id?q:t)},q)
      if(response.lose+hpLoss(g)<q.hp)score+=120
    }
  }
  const setup=risk?Math.min(1,plan.setup):plan.setup
  const power=q.power-p.power-((q.kit?.round.tempPower||0)-(p.kit?.round.tempPower||0))
  const dex=q.dex-p.dex-((q.kit?.round.tempDex||0)-(p.kit?.round.tempDex||0))
  score+=(power*5+dex*4)*setup
  score+=(p.vulnerable&&!q.vulnerable?5:0)+(p.frail&&!q.frail?3:0)
  score+=(q.charge-p.charge)*1.1+(q.soul-p.soul)*.95
  score+=(q.next-p.next)*5+(p.venom-q.venom)*1.4+(p.weak&&!q.weak?4:0)
  score+=draws*(q.energy>0?(expert?3.35:2.2):.76)
  if(q.relics.includes('bell')&&q.energy)score+=3
  if(q.kit){
    score+=weakenValue(g,p,q,ctx)
    score+=storedValue(q.kit,risk,after)-storedValue(p.kit,risk,tactics?.exposed)
    if(!ctx.melee&&q.kit.noBlock>Math.max(1,p.kit.noBlock)&&!risk)score-=5.5*plan.block
    if(!tactics&&q.kit.round.barrier){
      const hits=danger.inbound.reduce((n,m)=>n+(m.dmg&&!m.pure?m.times||1:0),0)
      const guess=potential?.6+plan.adapt*plan.threat.chain*1.4:0
      score+=q.kit.round.barrier*Math.min(5,hits+guess)
    }
    for(let j=p.played.length;j<q.played.length;j++){
      const c=ctx.cards[q.played[j].key]
      if(c.ability&&c.aura)score+=risk?1:Math.min(11,4+c.cost*2)*setup
      if(c.delay&&c.blast)score+=c.blast*(risk?.08:.37)*plan.dot
      if(c.grow)score+=Math.min(5,c.grow*.8)*setup
      if((c.findType||c.findShot)&&q.hand.length<10&&p.pile.some(id=>
        c.findShot?ctx.cards[id].shoot:c.findType==='全部'||ctx.cards[id].type===c.findType)){
        score+=(q.energy>0?5:1)*setup
      }
      // Do not evaluate the top card or simulate random outcomes. Resolve
      // the real choice after the draw, with the same menu as the player.
      const blind=Math.min(q.pile.length,c.randomPile||c.pileAttack||0)+
        Math.min(q.bin.length,c.binAttack||0)+Math.min(q.pile.length+q.bin.length,c.topPlay||0)
      score+=blind*(risk?3:5.5)+(c.pickNext||0)*2.7*setup
      if(c.discover&&q.hand.length<10)score+=5.5
      if(c.drawAfter&&q.hand.length)score+=c.drawAfter*2.2
      if(c.souls)score+=2*c.souls
      if(c.search||c.randomFree||c.playX)score+=4
    }
    if(!ctx.duo)for(const m of q.moves)score+=supportValue(m)
    if(!tactics&&risk&&q.kit.intangible)score+=15
  }
  if(tactics)return score
  for(const t of foes){
    let dmg=0,venom=0,weak=false,breaks=0,doom=0,direct=0
    for(const m of q.moves)if(m.to===t.id){
      dmg+=plannedDamage(g,t,m);venom+=m.poison||0;weak ||= m.weak
      direct+=m.direct||0;doom+=m.doom||0
      breaks+=(m.strDown||0)*2+(m.stun||0)*4
      breaks+=Math.min(2,m.vulnerable||0)*5+Math.min(2,m.frail||0)*2
    }
    if(!dmg&&!venom&&!weak&&!breaks&&!doom&&!direct)continue
    if(t.kit)score+=Math.min(doom,Math.max(0,t.hp-t.kit.doom))*.92*plan.dot+Math.min(t.hp,direct)*1.12
    // Avoid stacking the whole team's damage on a target already covered.
    // Only use allied plans and threats already visible on the board.
    let incoming=0,allyPoison=0
    for(const mate of mates)for(const m of mate.moves)if(m.to===t.id){
      incoming+=plannedDamage(g,t,m);allyPoison+=m.poison||0
    }
    const delayed=g.rules.mode==='echo'
    const queued=t.incoming.reduce((n,m)=>n+packetDamage(t,m),0)
    const poison=t.incoming.reduce((n,m)=>n+(m.poison||0),t.venom)
    const defense=t.lock||t.kit?.noBlock?0:Math.min(t.energy,2)*(expert?6:4)
    const guard=delayed?(t.kit?.noBlock>1?0:8):t.guard+defense
    const pending=(delayed?Math.max(0,queued-t.guard-defense):queued)+poison
    const maximum=g.rules.cap?Math.ceil(t.max*g.rules.cap/100):Infinity
    const remaining=t.hp-(t.kit?.doom||0)-doom-direct-Math.min(pending,maximum)
    const kill=Math.max(0,Math.min(maximum,remaining)+guard-incoming-allyPoison)
    if(remaining<=0&&(doom||direct))score+=12
    if(remaining<=0||allyPoison>=remaining||!kill)continue
    const focus=.12*(1-t.hp/t.max)
    const marked=g.focus?.[p.team]===t.id
    score+=(Math.min(11,breaks)+(weak?4:0))*plan.status
    const shield=delayed?0:Math.max(0,t.guard-incoming-queued)
    let hits=Math.max(0,dmg-shield)
    if(expert&&clash&&t.kit&&dmg>0){
      const attacks=q.moves.filter(m=>m.to===t.id)
      const outcome=meleeImpact(g,t,t.incoming.concat(attacks))
      const reflected=reflectedAt(t,outcome,p.id)
      if(reflected){
        score-=reflected
        if(reflected>=q.hp)score-=150
      }
      hits=Math.max(0,hits-outcome.buffered-outcome.pet*.4-outcome.wuppy*.4)
    }
    score+=Math.min(kill,hits)*(1+focus+(marked?.55:0))*plan.attack+Math.min(kill,venom)*plan.dot
    score+=Math.min(venom*1.2,12)*plan.dot
    if(kill&&(dmg+venom>=kill||venom+allyPoison>=remaining)&&maximum>=remaining)score+=clash?14:4
  }
  for(const mate of mates){
    // Allies also keep their hands private, including passive hand damage.
    const need=preview(g,{...mate,hand:undefined,burden:0,passiveLoss:0})
    const given=q.moves.reduce((s,m)=>s+(m.to===mate.id?m.aid||0:0),0)
    const total=Math.max(0,need.damage-(need.direct||0)-need.shield+
      p.moves.reduce((s,m)=>s+(m.to===mate.id?m.aid||0:0),0))
    score+=Math.min(total,given)*(total+need.poison>=mate.hp?2.8:1.3)
    if(first||clash)score+=given*.4
  }
  return score
}
function candidates(g,p) {
  const {cards}=gamePack(g)
  const actions=[],seen=new Set()
  for(let index=0;index<p.hand.length;index++){
    const card=cards[p.hand[index]]
    if(seen.has(card.id)||reason(g,p,card))continue
    seen.add(card.id)
    for(const t of targets(g,p,card))actions.push({type:'play',to:t.id,index})
  }
  return actions
}
// A reserve replaces a random draw. Only keep an above-average option
// that fits the next turn's budget, using our own resources and public HP.
function botEnd(g,p,level=p.level,plan){
  const end={type:'end'}
  if(!g.rules.reserve||!p.kit||!level||p.kit.round.reserve)return end
  plan??=botPlan(g,p,level)
  const {cards}=gamePack(g)
  const crowded=enemies(g,p).length>1&&g.rules.focusGuard
  let best=6
  for(let i=0;i<p.hand.length;i++){
    if(!canReserve(g,p,i))continue
    const c=cards[p.hand[i]]
    if(c.cost>g.rules.energy+p.next||c.starCost>p.kit.stars||c.pay>=p.hp)continue
    const block=p.kit.noBlock>1?0:(c.guard||0)
    const safety=block*(crowded?1.45:1)*(p.hp<=p.max/2?1.35:1)
    const strike=(c.hit||0)*(c.times||1)*(c.all&&crowded?1.5:1)+(c.venom||0)*2
    const sap=(c.sap||0)*(.55+plan.adapt*plan.threat.chain*.5)
    const value=(safety*(crowded?Math.max(1,plan.block):plan.block)+strike*plan.attack+(c.draw||0)*3+((c.weak||c.vulnerable?4:0)+sap)*plan.status+(c.power||c.dex||0)*4*plan.setup)/
      (1+.45*Math.max(0,c.cost-1))
    if(value>best){best=value;end.reserveIndex=i}
  }
  return end
}
// The human advisor can constrain the first move to the card being aimed.
// Keep all speculative choices separate from the executable bot action.
function botAction(g,id,override,hint) {
  const {cards}=gamePack(g)
  const p=g.players[id], level=override??p.level
  const base=(g.seed+Math.imul(id+1,314159)+g.round*121)>>>0
  const rng={seed:(base+Math.imul(p.rev+1,491))>>>0}
  if(g.phase==='break')return {type:'end'}
  if(g.phase==='journey')return travelBot(g,p,level,!!hint)
  if(g.phase!=='play')return chooseDraft(g,p,rng,level,hint)
  const plan=botPlan(g,p,level)
  if(hasChoice(p)){
    const {bonus}=buildPreferences(plan,p.deck.map(k=>cards[k]))
    const preference=c=>bonus(c)*.65+(c.slam?p.guard:0)+(c.sap||0)*.72+(c.barrier||0)
    return {type:'select',index:autoChoice(g,p,preference)}
  }
  if(p.owing){
    const weight=c=>c.unplayable?-20:c.cost>p.energy?-5:((c.hit||0)*(c.times||1)+(c.guard||0)+(c.draw||0)*2+(c.heal||0)+(c.keep?5:0))/(c.cost+.75)
    const index=p.hand.reduce((best,k,i)=>weight(cards[k])<weight(cards[p.hand[best]])?i:best,0)
    return {type:'discard',index}
  }
  const melee=g.rules.format==='trio'||g.rules.format==='chaos'
  const duo=g.rules.format==='duo'
  g=botTable(g,p)
  const thirsty=p.trip?.potions.length||p.trip?.foul
  const danger=(!(melee||duo)||thirsty)?preview(g,p):undefined
  if(thirsty&&hint?.index==null){
    const index=travelBottle(g,p,danger,preview)
    if(index!==-1)return {type:'drink',index}
  }
  const open=g.rules.mode==='clash'
  const ctx={cards,plan,expert:level===2,clash:open,first:g.round===1&&g.rules.mode==='echo',
    danger,foes:enemies(g,p),mates:allies(g,p)}
  if(melee||duo){
    // Unchanged targets retain their tie-break for the entire round. A
    // second identical card should not by itself make the bot change seats.
    rng.seed=(base+491+Math.imul((g.series?.bout||1)-1,65537))>>>0
    if(duo)ctx.duo=duoPlan(g,p,ctx.foes,ctx.mates[0],level,rng,plan)
    else ctx.melee=meleePlan(g,p,ctx.foes,level,rng,plan)
  }else ctx.potential=open?ctx.foes.reduce((n,t)=>n+expectedPressure(g,t,plan),0):0
  const end=botEnd(g,p,level,plan)
  if(!melee&&!duo&&level===0&&danger.lose+hpLoss(g)<p.hp&&random(rng)<.5){
    const options=candidates(g,p)
    if(p.played.length>=2&&random(rng)<.24)return end
    return options[Math.floor(random(rng)*options.length)]||end
  }
  const pass=evaluate(g,p,p,ctx,0)
  const aiming=hint?.index!=null
  let best={score:aiming?-Infinity:pass,action:aiming?null:end}
  let beam=[{p,draws:0}]
  const depth=Math.min([ctx.melee?.risk||ctx.duo?.risk?2:1,3,6][level],p.hand.length)
  for(let i=0;i<depth&&beam.length;i++){
    const layer=[]
    for(const branch of beam){
      for(const action of candidates(g,branch.p)){
        const from=branch.p
        if(!i&&aiming&&p.hand[action.index]!==p.hand[hint.index])continue
        const target=ctx.foes.find(t=>t.id===action.to)||g.players[action.to]
        const q=afterCard(g,from,action.index,target,true)
        const c=cards[from.hand[action.index]]
        let added=c.draw||0
        if(from.kit){
          if(c.teamDraw&&c.code!=='筹划')added+=c.teamDraw
          const room=Math.max(0,10-q.hand.length-branch.draws)
          added=from.kit.round.noDraw?0:Math.min(added,room,Math.max(0,from.pile.length+from.bin.length-branch.draws))
        }
        const draws=branch.draws+added
        const value=evaluate(g,p,q,ctx,draws)
        const score=value+(melee||duo?0:random(rng)*(level===2?.09:4))
        const item={p:q,action:branch.action||action,score,draws,value,depth:i}
        if(hint&&!aiming&&i>0){
          item.next=branch.next
          if(i===1&&!branch.draws&&!from.owing&&!hasChoice(from)){
            const remaining=p.hand.filter((_,j)=>j!==branch.action.index)
            if(remaining.length===from.hand.length&&remaining.every((k,j)=>k===from.hand[j]))
              item.next=action.index+(action.index>=branch.action.index?1:0)
          }
        }
        // Save good zero-cost openers, even if they need a follow-up card.
        item.rank=score+q.energy*5.8
        // A tie-break may vary the choice among useful lines, but cannot
        // justify spending a card on its own. Keep exploring setup cards.
        if((aiming||value>pass)&&score>best.score&&!(best.value===value&&best.depth<i))best=item
        layer.push(item)
      }
    }
    beam=layer.sort((a,b)=>b.rank-a.rank).slice(0,level===2?8:4)
  }
  if(hint)hint.next=best.next
  return best.action
}
function takeBotStep(g,id,level){
  if(!isActive(g,g.players[id]))return
  doAction(g,id,botAction(g,id,level))
}
function autopick(g,id){
  const stage=g.epoch
  for(let i=0;i<12&&g.epoch===stage&&isActive(g,g.players[id]);i++){
    takeBotStep(g,id,1)
  }
}
function simulate(g){
  for(let i=0;i<3000&&g.phase!=='done';i++){
    const epoch=g.epoch
    for(const id of g.order){
      if(g.epoch!==epoch)break
      takeBotStep(g,id)
    }
  }
  if(g.phase!=='done')throw Error('Simulation did not finish')
  return g
}

;
// core/session





// Commit enemy AI before rendering the first human decision. There is no
// animation timer between its actions and it cannot react to later human plays.
// In a mixed PvP room a bot can be both someone's opponent and someone
// else's partner. Only fully automated teams commit before the humans.
function prepareIntents(g){
  // Let advance show each relay bot step in order, including the opening
  // turns before the first human in a free-for-all.
  if(g.phase!=='play'||relayBrawl(g))return
  const humans=g.players.filter(p=>p.hp&&!p.bot)
  if(!humans.length)return
  for(let step=0;step<128&&g.phase==='play';step++){
    const epoch=g.epoch
    if(!g.players.some(p=>p.hp&&!p.bot&&!p.lock))break
    let moved=false,waiting
    for(const id of g.order){
      const p=g.players[id]
      if(!p.bot||!isActive(g,p))continue
      if(g.active===null&&humans.some(q=>q.team===p.team))continue
      if(g.active===null&&g.rules.format==='duo'){
        // Two automated partners have the same opportunity to use a last
        // gift as a human pair. Commit one end only after both pass.
        const action=botAction(g,id)
        if(action.type==='end'){
          waiting??={id,action}
          continue
        }
        doAction(g,id,action)
      }else takeBotStep(g,id)
      moved=true
      if(g.epoch!==epoch)break
    }
    if(!moved){
      if(!waiting)break
      doAction(g,waiting.id,waiting.action)
    }
  }
}

// When there is a sequence to plan and two targets to choose from, let the
// human lead the first targeted attack. Never hold a rescue or a resource.
function letPartnerLead(g,p,partner,action){
  if(action.type!=='play'||p.hand.length<2||partner.played.length||
     !partner.energy||!partner.hand.length||g.focus?.[p.team]!=null)return false
  const c=gamePack(g).cards[p.hand[action.index]]
  return c.target==='enemy'&&!c.all&&enemies(g,p).length>1
}

// A normal end would run turn-end triggers, discard the hand and defer
// gifts. Wait instead, keeping the already played cards on the table.
// Real support changes the receiver's revision, which wakes it up once.
function partnerStep(g,p,delegated){
  const partner=g.players.find(q=>q.team===p.team&&!q.bot&&isActive(g,q)&&!delegated(q.id))
  if(partner&&waitingForLead(g,p))return false
  if(botStandingBy(g,p)){
    if(partner)return false
    doAction(g,p.id,botEnd(g,p))
    return true
  }
  const action=botAction(g,p.id)
  const duo=g.rules.format==='duo'
  const lead=duo&&partner&&letPartnerLead(g,p,partner,action)
  if(g.duoWait)delete g.duoWait[p.id]
  if(g.waitingBots)delete g.waitingBots[p.id]
  if(lead||partner&&action.type==='end'&&p.played.length<g.rules.limit){
    if(duo){
      g.duoWait??={}
      g.duoWait[p.id]={rev:p.rev,signal:duoSignal(g,p),lead:!!lead}
    }
    if(!lead){
      g.waitingBots??={}
      g.waitingBots[p.id]=p.rev
    }
  }else doAction(g,p.id,action)
  return true
}

// Support received just before the deadline must not disappear because
// the next animation tick falls after it. Never extend the human clock.
function finishBot(g,id){
  const epoch=g.epoch
  for(let i=0;i<128&&g.epoch===epoch&&isActive(g,g.players[id]);i++){
    if(botStandingBy(g,g.players[id])){doAction(g,id,botEnd(g,g.players[id]));return}
    takeBotStep(g,id)
  }
}

// Cross each reveal together. A fast human may already be ten picks ahead,
// but a bot can't see a later row until it has made that pick itself. Never
// rewind a committed answer when someone edits an earlier public choice.
function draftBots(g,delegate=()=>false){
  let moved=false
  for(const stop of [...publicPickRounds,11]){
    for(const p of g.players){
      if(!p.bot&&!delegate(p.id))continue
      while(g.phase==='pick'&&!p.lock&&p.picks.length<stop){
        takeBotStep(g,p.id,p.bot?p.level:1)
        moved=true
      }
      if(g.phase!=='pick')return moved
    }
    if(g.players.some(p=>p.picks.length<stop))break
  }
  return moved
}

// A manual "pick the rest" can share both reveals with the regular bots.
// If another human still needs time, finish just the requested seat, as
// promised by the button, without revealing anything ahead of them.
function autoBuild(g,id){
  if(g.phase!=='pick')return
  if(g.rules.build==='draft')draftBots(g,i=>i===id)
  if(g.phase==='pick'&&!g.players[id].lock)autopick(g,id)
}

// Local shortcut. Take the same decisions as the normal bot ticks and stop
// at the very first human decision, including an event or a new bout.
function skipRelayBots(g,now,speed=1){
  if(!relayBrawl(g)||!g.players[g.me]?.hp)return false
  let changed=false
  for(let i=0;i<128&&g.phase==='play'&&g.players[g.me].hp;i++){
    const actor=g.players[g.active]
    if(!actor?.bot||!isActive(g,actor))break
    takeBotStep(g,actor.id,actor.level)
    changed=true
  }
  if(changed)schedule(g,now,speed)
  return changed
}

// The browser (solo) and Node (rooms) run the same clock and bot scheduler.
// Only an actual change of decision phase gives a fresh timer.
function schedule(g,now,speed=1){
  // Reveal immediately on the last human click, including on a room host.
  if(g.phase==='pick'&&g.rules.build==='draft')draftBots(g)
  if(g.tickPhase===g.epoch)return
  prepareIntents(g)
  g.tickPhase=g.epoch
  const seconds=g.phase==='done'?0:g.rules.clock
  g.deadline=seconds?now+1000*(g.phase==='pick'?Math.max(90,seconds):seconds):0
  g.botAt=now+Math.round((g.phase==='play'?540:210)*speed)
}
function advance(g,now,speed=1,delegated=()=>false){
  if(g.phase==='done')return false
  schedule(g,now,speed)
  let change=false
  const epoch=g.epoch
  const expired=g.deadline&&now>=g.deadline
  if(!expired&&now<g.botAt)return false
  if(g.phase==='pick'&&g.rules.build==='draft'){
    change=draftBots(g,id=>expired||delegated(id))
    g.botAt=now+Math.round(425*speed)
    schedule(g,now,speed)
    return change
  }
  for(const id of g.order){
    const p=g.players[id]
    if(g.epoch!==epoch)break
    if(!isActive(g,p))continue
    if(expired){
      if(g.phase==='play'){
        if(p.bot&&g.active===null)finishBot(g,id)
        else{
          while(g.epoch===epoch&&isActive(g,g.players[id])&&(g.players[id].owing||hasChoice(g.players[id])))takeBotStep(g,id,1)
          if(g.epoch===epoch&&isActive(g,g.players[id]))doAction(g,p.id,{type:'end'})
        }
      }
      else autopick(g,p.id)
    }else if(p.bot||delegated(p.id)){
      if(g.phase==='play'&&p.bot&&g.active===null){
        if(!partnerStep(g,p,delegated))continue
      }
      else if(g.phase==='play')takeBotStep(g,p.id,p.bot?p.level:1)
      else{
        for(let i=0;g.epoch===epoch&&i<12&&isActive(g,g.players[p.id]);i++){
          takeBotStep(g,p.id,p.bot?p.level:1)
        }
      }
    }else continue
    change=true
  }
  const showing=g.phase==='play'&&relayBrawl(g)&&g.players[g.active]?.bot
  g.botAt=now+Math.round((showing?560:425)*speed)
  schedule(g,now,speed)
  return change
}

;
// travel









const stopArt={
  event:'<path d="M20 2 36 19 20 38 4 19Z"/><path d="M14 15c0-8 13-8 13-1 0 6-7 5-7 10M20 29v.4" stroke-width="3.5"/>',
  fire:'<path d="m5 35 29-7M6 28l29 7M17 26C4 22 11 10 14 9c-1 4 2 5 2 5s6-6 4-12c16 12 13 20 4 24 3-5-2-8-2-8s-1 5-5 8Z"/>',
  hammer:'<g transform="rotate(38 20 20)"><path d="M8 6h24v10H8zM17 16v18a3 3 0 0 0 6 0V16M12 6v10M28 6v10"/></g>',
  shop:'<path d="M7 20v14h26V20M4 14l4-9h24l4 9Z"/><path d="M4 14v2a4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 8 0v-2m-24 0 2-9m14 9-2-9m-6 9V5M13 34V24h9v10"/>',
  ancient:'<path d="m20 2 4 12 12 5-12 5-4 13-4-13-12-5 12-5Z"/><path d="m5 5 5 5m20 0 5-5M5 33l5-5m20 0 5 5"/>',
  bag:'<path d="M9 12V9q11-8 22 0v3M6 12h28l-2 11H8ZM8 23 6 34h28l-2-11M20 19v8M15 6q5-8 10 0"/>',
  potion:'<path d="M14 4h12v5H14ZM16 9v7a11 11 0 1 0 8 0V9M10 24q4 2 10 0t10 0"/>'
}
function travelIcon(key,size=34){
  return `<svg class="ico" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">${stopArt[key]}</svg>`
}
function nextStop(g){
  return Math.min(30,Math.ceil(g.round/g.rules.journey)*g.rules.journey)
}
function potionBar(g,p){
  const can=isActive(g,p)&&!hasChoice(p)&&!p.owing
  const slot=(id,i)=>{
    if(!id)return `<span class="vial-empty" title="空药水栏">${travelIcon('potion',17)}</span>`
    const item=travelGoods[id],blocked=item.guard&&p.kit.noBlock>0
    const hint=esc(item.name+' · '+item.text+(blocked?' · 当前无法获得格挡':can?' · 点击使用':' · 出牌时可用'))
    const name=item.name.slice(0,2)
    return btn('drink',travelIcon('potion',18)+name,'vial-use vial-'+id,`data-i="${i}" aria-label="${hint}" title="${hint}" ${can&&!blocked?'':'disabled'}`)
  }
  return `<div class="vial-bar" role="group" aria-label="药水 ${p.trip.potions.length} / 2">
    ${[0,1].map(i=>slot(p.trip.potions[i],i)).join('')}${p.trip.foul?slot('FOUL_POTION',p.trip.potions.length):''}</div>`
}
function bagButton(g){
  const p=g.players[g.me],n=p.trip?.potions.length+(p.trip?.foul||0)
  if(!p.trip)return ''
  if(!g.rules.journey)return n?btn('bag',travelIcon('bag',22),'road-bag','aria-label="管理药水" title="管理药水"')+potionBar(g,p):''
  const t=p.trip.challenge
  const bonus=roadBonuses[g.opportunity],next=g.nextStop?.title||bonus?.name
  const round=nextStop(g),when='第 '+round+' 轮后'
  const caption=t?t.name+' '+t.progress+'/'+t.goal:round===30?'最后一站已过':when+(next?' · '+next:'到站')
  const short=!t&&round<30&&next?'<span class="bag-when">'+(round===g.round?'本轮后':when)+' · </span>'+esc(next):esc(caption)
  const label='旅途行囊 · '+p.kit.gold+' 金币 · 药水 '+p.trip.potions.length+' / 2'+(p.trip.foul?' · 污浊 ×'+p.trip.foul:'')+' · '+caption+' '+(g.nextStop?.text||bonus?.text||'')
  return btn('bag',travelIcon('bag',22)+'<span>'+short+'</span>','road-bag','aria-label="'+esc(label)+'" title="'+esc(label)+'"')+potionBar(g,p)
}
function roadReport(f){
  return (f.tasks||[]).map(line=>'<p class="road-report">'+esc(line)+'</p>').join('')+
    (f.stop?`<div class="road-report"><b>第 ${f.stop.act} 幕 · 据点 ${f.stop.number}${f.stop.title?' · '+esc(f.stop.title):f.stop.bonus?' · '+roadBonuses[f.stop.bonus].name:''}</b>${f.stop.summary.map(line=>'<p>'+esc(line)+'</p>').join('')}</div>`:'')
}
function bottleReport(e){
  return e.drinks?.length?'<p class="used-potion">使用药水 · '+e.drinks.map(esc).join('、')+'</p>':''
}
function gearList(p){
  const labels=ids=>ids.map(id=>travelGoods[id].name).join('、')
  const {items,potions,challenge}=p.trip
  return (items.length?'<p><b>旅途遗物</b>　'+labels(items)+'</p>':'')+
    (potions.length?'<p><b>携带药水</b>　'+labels(potions)+'</p>':'')+(p.trip.foul?'<p>污浊药水 ×'+p.trip.foul+'</p>':'')+bottleReport(p.kit.round)+
    (challenge?'<p><b>'+esc(challenge.name)+'</b>　命中 '+challenge.progress+' / '+challenge.goal+' · 第 '+challenge.until+' 轮结束时结算</p>':'')
}
function routeTasks(p){
  const {challenge:t,swings,rooms}=p.trip,list=[]
  const active=travelActive(p)
  if(t)list.push(esc(t.name)+' · 命中 '+t.progress+' / '+t.goal+' · 第 '+t.until+' 轮结束时结算')
  if(active.includes('BYRDONIS_EGG'))list.push('异鸟蛋 · 在火堆孵化')
  if(active.some(k=>cards[k]?.base==='BYRD_SWOOP'))list.push('异鸟扑击 · 已打出 '+swings+' / 6 次，达标后在火堆进化')
  if(active.includes('DOWSING'))list.push('探寻 · 已探索问号事件 '+rooms+' / 4 次')
  if(active.includes('SPOILS_MAP'))list.push('藏宝图 · 第二幕起购物可获得 600 金币')
  if(active.includes('LANTERN_KEY'))list.push('灯火钥匙 · 第三幕前往问号事件')
  return list.map(line=>'<p class="road-task">'+icon('flag',15)+line+'</p>').join('')
}
function bagPanel(g){
  const p=g.players[g.me],t=p.trip
  const can=g.phase==='play'&&isActive(g,p)&&!hasChoice(p)&&!p.owing
  const drop=can||g.phase==='journey'&&isActive(g,p)&&!p.visit?.committed
  const gear=(id,i)=>{
    const item=travelGoods[id]
    const blocked=item.guard&&p.kit.noBlock>0
    return `<div class="bag-row">${art(item.art)}<div><b>${item.name}${item.foul?' ×'+t.foul+'（单独携带）':''}${id==='WUPPY'?' · 剩余生命 '+(p.kit.wuppy||0):''}</b><p>${item.text}${blocked?' · 当前无法获得格挡':''}</p></div>
      ${item.potion?`<div class="vial-actions">${can?btn('drink',item.foul?'全场伤害':'使用','secondary',`data-i="${i}" ${blocked?'disabled':''}`):''}
        ${drop?btn('ask-drop','丢弃','text-btn',`data-i="${i}" data-value="${esc(item.name)}" aria-label="丢弃一瓶${esc(item.name)}"`):''}</div>`:''}</div>`
  }
  const record=[...(g.prior||[]),g.last].findLast(f=>f?.stop)
  if(!g.rules.journey)return '<div class="travel-list"><h3>药水 · '+t.potions.length+' / 2</h3>'+vialIds(p).map(gear).join('')+'</div>'
  const preview=g.nextStop||roadBonuses[g.opportunity]
  return `<div class="travel-list"><h3>${p.kit.gold} 金币　·　${g.stop?'当前据点 '+g.stop.number:nextStop(g)===30?'最后一站已过':'第 '+nextStop(g)+' 轮结束后到站'}</h3>
    ${btn('roadbook',icon('book',16)+'旅途图鉴 · 查询事件与限定牌','text-btn')}
    ${preview?'<p class="road-task"><b>'+esc(preview.title||preview.name)+'</b> '+esc(preview.text)+'</p>':''}
    <p>每轮结束获得 25 金币。${g.rules.autoRoad?'火堆可休息或锻造，补给自动领取。选牌站可用 '+draftRefreshPrice+' 金币刷新一次。':'每两站推进一幕，至多第三幕。每幕可休息一次、接受一次先古赐福。'}</p>
    ${routeTasks(p)}
    <h3>药水 · ${t.potions.length} / 2</h3>
    ${vialIds(p).map(gear).join('')||'<p>在商店或事件中获取。出牌时点顶栏药水即可使用。</p>'}
    ${vialIds(p).length&&!can?'<p>轮到你出牌且没有待选卡牌时可用。</p>':''}
    <h3>旅途遗物</h3>${t.items.map(gear).join('')||'<p>还没有收集旅途遗物。</p>'}
    ${record?roadReport(record):''}</div>`
}
const travelCardLabel=c=>c.unplayable?'不可打出':(c.xCost?'X':c.cost)+' 费'+(c.starCost?' · '+c.starCost+' 辉星':'')
function travelLink(key){
  const c=cards[key]
  return c?btn('inspect',icon('book',14)+esc(c.name)+' · '+travelCardLabel(c),'road-card-link',`data-ref="${esc(key)}"`):''
}
// The atlas describes all possible routes without revealing the next draw.
function roadBook(interval,school,canPractice=false,auto=false){
  const fixed=!!toothCards[school]
  const routes={
    trash:oldCards,maul:['MAUL'],tome:fixed?[tomeCards[school]]:tomeCards,
    tooth:fixed?[toothCards[school][1]]:toothCards.map(a=>a[1]),
    fuseStrike:['ULTIMATE_STRIKE'],fuseDefend:['ULTIMATE_DEFEND']
  }
  const entry=e=>{
    const condition=e.minGold?'每人至少 '+e.minGold+' 金币':e.minHp?'每人至少 '+e.minHp+' 生命':
      e.maxRatio?'每人生命不超过 '+Math.round(e.maxRatio*100)+'%':e.id==='WAR_HISTORIAN_REPY'?'携带灯火钥匙':''
    const choices=e.options.map(o=>{
      const keys=new Set([...(o.add||[]),o.into,...(o.challenge?.reward.add||[]),...(routes[o.special]||[])].filter(Boolean))
      if(keys.has('BYRDONIS_EGG')){keys.add('BYRD_SWOOP');keys.add('GOD_BYRD')}
      if(keys.has('DOWSING'))keys.add('ABUNDANCE')
      const text=fixed&&o.special==='tooth'?'用「'+cards[toothCards[school][0]].name+'」交换，保留升级。':o.text
      return `<div><b>${esc(o.label)}</b>　${esc(text)}${keys.size?'<div class="book-links">'+[...keys].map(travelLink).join('')+'</div>':''}</div>`
    })
    const practice=canPractice&&!e.ancient?btn('practice-event','设为首站练习','secondary',`data-value="${e.id}"`):''
    return `<details><summary>${esc(e.name)}${condition?' <small>'+condition+'</small>':''}</summary>${choices.join('')}${practice}</details>`
  }
  const act=n=>{
    const pool=encounters.filter(e=>!e.act||e.act===n||e.acts?.includes(n))
    const first=interval*(n*2-1)
    const when=!interval||auto?['据点 1、2','据点 3、4','据点 5 起'][n-1]:
      n===3?'第 '+first+' 轮结束起':'第 '+first+'、'+(first+interval)+' 轮结束后'
    const group=ancient=>pool.filter(e=>!!e.ancient===ancient).map(entry).join('')
    return `<section><h3>第 ${n} 幕 · ${when}</h3><h4>先古赐福</h4>${group(true)}<h4>问号事件</h4>${group(false)}</section>`
  }
  return `<div class="road-book"><p>${interval?auto?'随机遭遇在首站提供选牌，之后每隔 2～3 站再选一次，途中穿插删牌、强化和自动补给。下列完整事件可在「自选路线」或人机首站练习体验。':'每站随机出现一个问号事件和一位先古，也可以去火堆或商店。':'当前为仅对战。开局时选择「随机遭遇」或「自选路线」开启旅途。'}选择地点查看选项，点牌名看效果。卡牌详情里的资料获取途径供参考，本局使用以下对战规则。</p>
    ${[1,2,3].map(act).join('')}</div>`
}
function routeOption(p,o,i){
  const v=p.visit,selected=v.basket.includes(i),shop=v.path==='shop'||o.special==='fake'
  const result=o.replace?.[1]||o.add?.[0]||o.into
  const image=cards[result]?.art??travelGoods[o.item]?.art
  const blocked=o.disabled||(v.committed&&!selected?'已确定其他选项':shop&&!selected?journeyReason(p,{...v,basket:[...v.basket,i]}):'')
  const disabled=blocked&&blocked!=='还需选择一张牌'
  const mark=selected?icon('check',18):disabled?icon('lock',15):''
  const head=`<span class="road-icon">${image!=null?art(image):o.special==='upgrade'?travelIcon('hammer',31):icon(({rest:'heart',remove:'close',transform:'swap',rare:'deck',relic:'trophy'})[o.special]||(o.challenge?'swords':o.gold>0?'plus':'flame'),26)}</span>`
  const body=`${head}<span class="road-info">${o.kind?'<small>'+esc(o.kind)+'</small>':''}<strong>${esc(o.label)}</strong>
    ${o.price?'<b class="road-price">'+o.price+' 金</b>':''}<span>${esc(o.text)}</span>
    ${disabled?'<em>'+esc(blocked==='药水栏已满'?'药水已满，点「管理」可丢弃':blocked)+'</em>':''}</span><i>${mark}</i>`
  const links=[...new Set([...(o.add||[]),o.replace?.[1],o.into,o.special==='cross'&&o.remove[0]].filter(Boolean))]
  return `<article class="road-option${selected?' selected':''}${disabled?' unavailable':''}">
    ${btn('pick',body,'road-pick',`data-i="${i}" aria-pressed="${selected}" ${disabled||v.committed?'disabled':''}`)}
    ${links.length?'<div class="road-links">'+links.map(travelLink).join('')+'</div>':''}</article>`
}
// A single change uses the first matching copy of the exact card key.
// Keep the original option index, including a later copy selected in a save.
function targetRows(v,o){
  const single=o.limit===1&&!o.grouped&&!o.dolls&&['remove','upgrade','enchant'].includes(o.special)
  const rows=new Map()
  o.targets.forEach((key,i)=>{
    const id=single?key:i
    if(!rows.has(id))rows.set(id,{key,i,count:0})
    const row=rows.get(id)
    row.count++
    if(v.targets.includes(i))row.i=i
  })
  return [...rows.values()]
}
function targetEffect(c,result,upgrade){
  const cost=travelCardLabel(c),effect=briefEffect(c),line='<small>'+esc(cost)+' · '+esc(effect)+'</small>'
  if(!result)return line
  const after=travelCardLabel(result),changed=briefEffect(result)
  if(!upgrade&&cost===after&&changed.startsWith(effect+'。')){
    return line+'<small class="road-up">新增　'+esc(changed.slice(effect.length+1))+'</small>'
  }
  // Compare the entire formula (e.g. 3×3 → 3×4), and only inline it
  // when all the surrounding wording is identical.
  const parts=text=>text.split(/([+-]?\d+(?:[.×/～]\d+)*%?)/)
  const a=parts(effect),b=parts(changed)
  if(upgrade&&a.length===b.length&&a.every((s,i)=>i%2||s===b[i]&&!/[×÷＝＋]/.test(s))){
    const delta=(x,y)=>x===y?esc(x):'<span class="road-delta">'+esc(x)+' → <b>'+esc(y)+'</b></span>'
    return '<small>'+delta(cost,after)+' · '+a.map((s,i)=>delta(s,b[i])).join('')+'</small>'
  }
  return line+'<small class="road-up">'+(upgrade?'升级后':'附魔后')+'　'+
    (cost===after?'':esc(after)+' · ')+esc(changed)+'</small>'
}
function routeTargets(v,o){
  const upgrade=o.special==='upgrade'
  const intro=o.grouped?'普通、罕见、稀有各选一张。同一档内可换选。':
    o.need?'选满后确认，再点可取消。':o.special==='brew'?'交出这瓶药水，选择一张升级牌。':''
  const title=v.auto?'':`<h3>${esc(o.label)} · 已选 ${v.targets.length} / ${o.limit} ${o.dolls?'尊':'张'}</h3>`
  return `<section class="road-targets">${title}${intro&&!v.auto?'<p>'+intro+'</p>':''}
    ${o.grouped?'<div class="tier-actions">'+['普通','罕见','稀有'].map((name,i)=>btn('pass-tier',(v.passed?.includes(i)?'已跳过':'跳过')+name+'牌','secondary',`data-i="${i}" aria-pressed="${!!v.passed?.includes(i)}"`)).join('')+'</div>':''}
    <div class="road-grid">${targetRows(v,o).map(({key,i,count})=>{
      const selected=v.targets.includes(i),c=o.dolls?travelGoods[key]:cards[key],up=cards[c.upgrade]
      const result=o.enchant?cards[enchantKey(key,o.enchant)]:upgrade?up:null
      const copies=count>1?'<span class="road-count">可用 '+count+' 张</span>':''
      const body=`${art(c.art)}<span><strong>${o.grouped?'【'+c.rarity+'】':''}${esc(c.name)}${result?' → '+esc(result.name):''}</strong>${copies}
        ${o.dolls?'<small>'+esc(c.text)+'</small>':targetEffect(c,result,upgrade)}</span>${selected?icon('check',16):''}`
      return btn('target',body,'road-option road-target'+(selected?' selected':''),`data-i="${i}" aria-pressed="${selected}"`)
    }).join('')}</div></section>`
}

function activityPanel(v,o,p){
  if(!o)return ''
  const warning='<p class="challenge-note">揭晓后需完成本次事件，不能改选其他路线。</p>'
  if(o.special==='doll'&&o.choices>1&&!o.targets)
    return `<section class="road-targets"><h3>玩偶室 · 失去 ${-o.hp} 生命</h3>${warning}
      ${btn('reveal','查看 '+o.choices+' 尊玩偶','secondary')}</section>`
  if(o.special==='cross'){
    const cost=3+(v.rerolls||0),hp=p.hp+(o.hp||0)
    const valid=travelActive(p).some(k=>!cards[k].eternal&&cards[k].pool!=='任务'&&k!==o.remove[0])
    return `<section class="road-targets"><h3>即将移除「${esc(cards[o.remove[0]].name)}」</h3>
      <p>确认后剩余 ${hp} 生命。重抽后必须跨越，每次多消耗 1 生命。</p>
      ${btn('reroll','再撑一会 · 失去 '+cost+' 生命','secondary',valid&&hp>cost?'':'disabled')}</section>`
  }
  if(!o.flips)return ''
  const tiles=v.tiles||[],left=o.flips-tiles.length
  const cells=Array.from({length:12},(_,index)=>{
    const tile=tiles.find(t=>t.index===index),hint=tiles.find(t=>t.mate===index)
    const done=tile&&(tile.mate==null||hint)
    const label=tile?tile.kind:hint?'补全'+hint.kind:'翻开第 '+(index+1)+' 格'
    const symbol=tile?tile.kind:hint?hint.kind:icon('dice',20)
    const status=tile?(done?'已揭开':'另一半在 '+(tile.mate+1)+' 号'):hint?'补全图案':(index+1)+' 号'
    return btn('reveal','<b>'+symbol+'</b><small>'+status+'</small>','crystal-cell '+(tile?(tile.kind==='疑虑'?'curse':done?'complete':'open'):hint?'match':''),
      `aria-label="${label}" data-i="${index}" ${tile||!left?'disabled':''}`)
  }).join('')
  const prize=tiles.filter(t=>t.mate==null||t.index<t.mate&&tiles.some(x=>x.index===t.mate)).map(t=>
    t.prize.add?cards[t.prize.add[0]].name:t.kind==='金币'?'90 金币':t.kind==='药水'&&p.trip.potions.length>=2?'药水已满，折算 25 金币':t.kind)
  return `<section class="road-targets crystal-game"><div><h3>占卜 · 还可翻 ${left} 格</h3>
    <p>找到相邻的两半就能领取奖励。单格图案直接生效。</p>${!tiles.length?warning:''}
    <p class="challenge-note">${prize.length?'已揭开 · '+prize.map(esc).join('、'):'尚未揭开完整图案'}</p></div>
    <div class="crystal-grid">${cells}</div></section>`
}
function campScreen(g,p,start,stats){
  const v=p.visit,o=v.options[v.basket[0]],target=journeyTarget(v)
  const key=target?.targets[v.targets[0]],why=journeyReason(p)
  const pending=p.incoming.reduce((sum,m)=>sum+packetDamage(p,m),0)
  const status=key?'锻造「'+cards[key].name+'」':o?.special==='rest'?o.text:target?'选择 1 张牌升级':'选择休息或锻造'
  return start+`<main class="road-content road-camp" data-path="fire">
    <div class="road-head"><div><h2>火堆 <small>第 ${g.round} 轮结束</small></h2>
      ${pending?'<p><b>下轮来袭 '+pending+'，可用格挡抵消。</b></p>':''}</div>${stats}</div>
    <section class="road-scene">
      <div class="camp-heading">${travelIcon('fire',44)}<p>${esc(g.stop.text)}</p></div>
      <div class="road-grid camp-choices">${v.options.map((option,i)=>routeOption(p,option,i)).join('')}</div>
      ${target?routeTargets(v,target):''}
    </section>
  </main>
  <footer class="road-actions"><div><p aria-live="polite">${esc(status)}</p>
    ${btn('skip','跳过本次','secondary')}${btn('end','确认'+(o?o.label:'选择'),'primary',why?'disabled':'')}</div></footer></section>`
}
function automaticScreen(g,p,start,stats){
  const {stop}=g,v=p.visit,o=v.options[0],selected=v.targets[0],key=o.targets[selected]
  const draft=stop.kind==='draft',remove=stop.kind==='remove'
  const label={draft:'加入牌组',remove:'确认移除',upgrade:'确认锻造',enchant:'确认附魔'}[stop.kind]
  const cardsView=draft?`<div class="offer road-offer round-offer">${o.targets.map((key,i)=>card(key,'target',`data-i="${i}" aria-pressed="${selected===i}"`,selected===i?'picked':'',cards[key].rarity)).join('')}</div>`:routeTargets(v,o)
  return start+`<main class="road-content auto-stop" data-path="${stop.kind}">
    <div class="road-head"><div><h2>${esc(stop.title)} <small>第 ${g.round} 轮结束</small></h2><p>${esc(stop.text)}</p></div>${stats}</div>
    <div class="road-scene">${cardsView}
    ${draft?'<div class="fresh-offer">'+(v.rerolls?'已刷新 · 花费 '+draftRefreshPrice+' 金币':btn('reroll',icon('swap',16)+'换一组 · '+draftRefreshPrice+' 金币','secondary',key||p.kit.gold<draftRefreshPrice?'disabled':'')+'<small>本站一次，立即扣款</small>')+'</div>':''}</div>
  </main>
  <footer class="road-actions"><div><p aria-live="polite">${key?(remove?'将移除':'已选')+'「'+esc(cards[key].name)+'」':'还未选牌'} · 第 ${g.round+1} 轮继续</p>
    ${btn('skip','跳过本次','secondary')}${btn('end',label,'primary',journeyReason(p)?'disabled':'')}</div></footer></section>`
}
function travelScreen(g,p,top){
  const v=p.visit,stop=g.stop,alive=g.players.filter(x=>x.hp>0)
  const ready=alive.filter(x=>x.lock).length
  const locked=p.lock||!v
  const showReady=locked||alive.some(x=>x.id!==g.me&&!x.bot)
  const start=`<section class="screen interior road-screen">${top}`
  const stats=`<div class="road-status"><span class="road-hp">${icon('heart',17)}${p.hp} / ${p.max}</span>
    ${btn('deck',icon('deck',17)+'我的牌组 '+p.deck.length,'text-btn')}
    ${btn('bag',travelIcon('potion',18)+'药水 '+p.trip.potions.length+' / 2'+(p.trip.foul?' · 污浊 ×'+p.trip.foul:'')+(!locked&&p.trip.potions.length===2?' · 管理':''),'text-btn')}
    ${g.last?btn('resolved',icon('note',16)+'最近结算','text-btn'):''}
    ${showReady?'<span>'+ready+' / '+alive.length+' 已确认</span>':''}</div>`
  const camp=v?.auto&&v.path==='fire'
  if(locked)return start+`<main class="road-wait">${travelIcon('fire',60)}<h2>${!p.hp?'观战中':!v?.basket.length?'已略过据点':'已确认 · '+(camp?v.options[v.basket[0]].label:stop.title||roadNames[v.path])}</h2>
    <p>等待 ${alive.filter(x=>!x.lock).map(x=>esc(x.name)).join('、')} 选择完毕后，进入第 ${g.round+1} 轮。</p>${stats}</main></section>`
  if(camp)return campScreen(g,p,start,stats)
  if(stop.auto)return automaticScreen(g,p,start,stats)
  const bonus=roadBonuses[stop.bonus]
  const event=encounters.find(e=>e.id===v.event),ancient=encounters.find(e=>e.id===stop.ancient)
  const main=v.options[v.basket[0]],shop=v.path==='shop'||main?.special==='fake',price=journeyPrice(v),balance=journeyFunds(p,v)
  const rooms={event,ancient,fire:{name:'火堆'},
    shop:{name:'商店',text:'可多选，再点取消。新牌放入抽牌堆顶。'+(p.trip.items.includes('pass')?'会员卡已生效，标价已减半。':'')+(v.treasure?'购物时交付藏宝图，获得 600 金币。':'')}}
  const room=rooms[v.path],target=journeyTarget(v),why=journeyReason(p)
  const hints={event:event.name,fire:p.trip.rested===stop.act?'本幕已休息':'休息 · 锻造',shop:p.kit.gold+v.treasure+' 金可用',ancient:p.trip.blessed===stop.act?'本幕已领':ancient.name}
  const pending=p.incoming.reduce((s,m)=>s+packetDamage(p,m),0)
  const settled=[...(g.prior||[]),g.last].filter(f=>f?.round===g.round).flatMap(f=>f.events).filter(e=>e.id===p.id)
  const lost=settled.reduce((s,e)=>s+e.lost+e.reflect+e.fatigue,0)
  const blocked=settled.reduce((s,e)=>s+e.blocked,0)
  const selected=v.basket.map(i=>v.options[i].label)
  const chosen=target&&v.targets.length?v.targets.map(i=>(target.dolls?travelGoods:cards)[target.targets[i]].name).join('、'):''
  const line=shop?'已选 '+selected.length+' 件 · 合计 '+price+' 金 · 余 '+(balance-price)+' 金'+(chosen?' · 移除 '+chosen:''):
    selected.join('、')+(chosen?' · '+chosen:'')
  return start+`<main class="road-content" data-path="${v.path}">
    <div class="road-head"><div><h2>第 ${g.round} 轮结束 <small>挡下 ${blocked} · 掉血 ${lost}</small></h2><p>选择一处停留，随后进入第 ${g.round+1} 轮。${pending?' <b>已有 '+pending+' 点攻击在途，可在下轮格挡。</b>':''}</p></div>${stats}</div>
    ${bonus?'<p class="road-task"><b>'+bonus.name+'</b>　'+bonus.text+'</p>':''}
    <nav aria-label="选择据点路线">${Object.entries(roadNames).map(([key,name])=>
      btn('path',travelIcon(key)+'<span>'+name+'<small>'+esc(hints[key])+'</small></span>','road-path',`aria-pressed="${v.path===key}" data-value="${key}" ${v.committed?'disabled':''}`)).join('')}</nav>
    <section class="road-scene">
      <h2>${esc(room.name)}</h2>${room.text?'<p>'+esc(room.text)+'</p>':''}
      ${v.path==='event'&&event.options.some(o=>o.challenge)?'<p class="challenge-note">挑战按接下来两轮实际命中的伤害累计，计入在途攻击，按格挡前计算。</p>':''}
      <div class="road-grid${shop?' stock':''}">${v.options.map((o,i)=>o.path===v.path&&(!v.committed||main===o)?routeOption(p,o,i):'').join('')}</div>
      ${activityPanel(v,main,p)}
      ${target?routeTargets(v,target):''}
    </section>${routeTasks(p)}
  </main>
  <footer class="road-actions"><div><p aria-live="polite">${esc(line||'确认前可切换路线')}${why&&selected.length?' · '+esc(why):''}</p>
    ${v.committed?'':btn('skip','略过据点','text-btn') }${btn('end',!shop?'确认选择':'确认购买','primary',why?'disabled':'')}</div></footer></section>`
}

;
// orbs



// Keep the shapes distinct even when colour is hard to see.
const orbGlyphs={
  lightning:'<path d="M14 1 3.8 14H11L9 23 20.4 9H13Z"/>',
  frost:'<path fill="none" d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l3.7-1-1-4M20 13l-3.7 1 1 4M4 13l3.7 1-1 4M20 11l-3.7-1 1-4"/>',
  dark:'<path d="M17 3a10 10 0 1 0 4 13A8 8 0 0 1 17 3Z"/><path d="m17 7 1.1 2.9L21 11l-2.9 1.1L17 15l-1.1-2.9L13 11l2.9-1.1Z" stroke="none"/>',
  plasma:'<circle cx="12" cy="12" r="2.4"/><g fill="none" transform="rotate(42 12 12)"><ellipse cx="12" cy="12" rx="4.3" ry="11"/><ellipse cx="12" cy="12" rx="11" ry="4.3"/></g>',
  glass:'<path fill="none" d="M2 9 7 3h10l5 6-10 12ZM2 9h20M7 3l5 18 5-18"/>'
}
function orbReadout(k,o){
  const scale=o.type==='frost'&&k.round.doubleGuard?2:1
  const name=orbNames[o.type],passive=orbValue(k,o)*scale,evoke=orbValue(k,o,true)*scale
  const [pass,burst]={
    lightning:['随机敌人 '+passive+' 伤害','随机敌人 '+evoke+' 伤害'+(k.powers.雷霆?'，雷霆再打 '+k.powers.雷霆:'')],
    frost:['格挡 '+passive,'格挡 '+evoke],
    dark:['蓄能 +'+passive,'生命最低的敌人 '+evoke+' 伤害'],
    plasma:['轮初能量 +'+passive,'能量 +'+evoke],
    glass:['群伤 '+passive+'，随后衰减 1','群伤 '+evoke]
  }[o.type]
  // Dark accumulates damage. Its stored charge is more useful than the
  // constant growth rate when deciding whether to evoke it now.
  const value=o.type==='dark'?evoke:passive
  return {name,pass,burst,value}
}
function orbIcon(type,value){
  return `<span class="orb-core ${type}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${orbGlyphs[type]}</svg><b>${value}</b></span>`
}
function orbRack(p){
  const k=p.kit
  if(!k?.slots||!p.hp)return ''
  const rows=k.slots>6?Math.ceil(k.slots/2):k.slots
  const labels=[]
  const slots=Array.from({length:k.slots},(_,i)=>{
    const o=k.orbs[i]
    if(!o)return '<span class="orb-slot vacant" aria-hidden="true"></span>'
    const {name,pass,burst,value}=orbReadout(k,o)
    const label=(i===0?'最右侧 · 下次激发 · ':i===k.orbs.length-1?'最左侧 · ':'')+name+'球　被动 '+pass+'　激发 '+burst
    labels.push(label)
    return `<span class="orb-slot" data-orb="${o.type}" title="${esc(label)}">${orbIcon(o.type,value)}</span>`
  }).join('')
  const label='充能球 '+k.orbs.length+'/'+k.slots+'，集中 '+k.focus+'。'+labels.join('。')
  return `<span class="orb-space"><button type="button" class="orb-rack${k.slots>6?' double':''}" data-act="unit" data-i="${p.id}" aria-label="${esc(label)}" style="--rows:${rows}">${slots}</button></span>`
}
function orbDetails(k){
  if(!k?.slots)return ''
  const rows=k.orbs.map((o,i)=>{
    const {name,pass,burst,value}=orbReadout(k,o)
    const edge=i===0?'最右侧':i===k.orbs.length-1?'最左侧':''
    return `<div class="orb-entry">${orbIcon(o.type,value)}<b>${name}${edge?'<small>'+edge+'</small>':''}</b><span>${pass}</span><span>${burst}</span></div>`
  }).join('')
  return `<section class="orb-details"><h4>充能球 ${k.orbs.length} / ${k.slots}　集中 ${k.focus}</h4>
    ${rows?'<div class="orb-entry orb-heading"><span>激发顺序</span><span>被动</span><span>激发</span></div>'+rows+
      '<p>金圈是牌面所说的「最右侧」，槽满时优先激发。球上数字是被动值，黑暗球显示已蓄伤害。</p>':'<p>球位全空。生成充能球后，从第一颗开始激发。</p>'}</section>`
}

;
// aim



// The board and a single speculative cast must agree on the starting HP.
// Exact projections are only present when all opponents have committed.
function forecastHealth(g,p,live){
  const project=g.projection?.[p.id]
  const fatigue=project?.fatigue??(g.active===null?hpLoss(g):0)
  const lose=project?.lose??Math.min(p.hp,live.lose+fatigue)
  const hp=project?.hp??Math.max(0,p.hp-lose)
  return {fatigue,lose,hp}
}

// Look at one member of a group without changing who the card actually hits.
function aimTargets(g,p,c){
  if(c.all||c.random)return enemies(g,p)
  if(c.team||c.choir)return [p,...allies(g,p)]
  return targets(g,p,c)
}

const aimStatuses={weak:'虚弱',vulnerable:'易伤',frail:'脆弱',poison:'中毒',doom:'灾厄',direct:'失血',
  strDown:'减力量',sap:'暂减力量',giftStrength:'目标力量',execute:'处决线',stun:'晕眩',amplify:'放大'}
const aimGifts={power:'力量',tempPower:'临时力量',dex:'临时敏捷',energy:'能量',draw:'抽牌',
  poison:'附毒',shivs:'小刀',souls:'灵魂',summon:'召唤',forge:'锻造',vigor:'活力',stretch:'拉伸',
  plasma:'等离子',choir:'免费出牌',search:'检索',joys:'喜悦',zero:'零费增伤'}
const aimResources={stars:'辉星',forge:'锻造',osty:'奥斯提',aim:'瞄准',arrows:'箭矢',plated:'覆甲',
  focus:'集中',buffer:'缓冲',vigor:'活力',stretch:'拉伸',intangible:'无实体',slots:'球位',gold:'金币'}

// Run the same no-draw cast as the bot on a public view. The extra packets
// tell us which conditional effects actually fired for this particular seat.
function dragForecast(g,index,to){
  const p=g.players[g.me],c=cards[p.hand?.[index]],t=g.players[to]
  if(!c||!t||reason(g,p,c)||!aimTargets(g,p,c).includes(t))return
  if(c.random&&enemies(g,p).length>1)return
  const self=p.id===to,enemy=p.team!==t.team,echo=enemy&&g.rules.mode==='echo'
  const rules=g.rules.mode==='relay'?{...g.rules,mode:'clash'}:g.rules
  const sim={...g,rules,catalog:activePack,players:g.players.slice(),undo:g.players.map(()=>[])}
  const before=preview(sim,t)
  const castAt=c.all||c.random||c.team||c.choir?p:t
  const v=effect(g,p,c,castAt)
  if(v.randomReplay)return {echo,randomReplay:true,values:[{label:'复打伤害',n:'随机',tone:''}]}
  const actor=afterCard(sim,p,index,castAt,true)
  sim.players[p.id]=actor
  const receiver=sim.players[to],after=preview(sim,receiver)
  const queue=echo?after.next:after.inbound
  // There is no private RNG or draw order in a public view. A simulated
  // lightning roll must not add damage to an arbitrary chosen opponent.
  const multi=enemies(g,p).length>1
  const randomSpell=m=>m.orb&&(c.randomOrb||multi&&m.orb!=='glass'&&m.orb!=='dark')
  const randomHit=actor.moves.slice(p.moves.length).some(randomSpell)
  const auto=c.pileAttack||c.topPlay||c.playX||c.handPlay||c.randomPile||c.binAttack
  const orbs=actor.kit?.orbs||[],oldOrbs=p.kit?.orbs||[]
  const orbChange=enemy&&(orbs.length!==oldOrbs.length||actor.kit?.focus!==p.kit?.focus||
    orbs.some((o,i)=>o.type!==oldOrbs[i].type||o.value!==oldOrbs[i].value))
  const uncertain=auto?'自动出牌另计':c.randomOrb?'充能球随机':randomHit?'追加目标随机':
    orbChange?'回合末球效果另计':''
  const thisPlay=m=>m.from===p.id&&m.round===g.round&&m.step>=p.played.length&&!randomSpell(m)
  const packets=queue.filter(thisPlay)
  const hit=echo||!after.hits?packets.reduce((n,m)=>n+plannedDamage(g,t,m),0):
    after.hits.filter(h=>packets.includes(queue[h.pos])).reduce((n,h)=>n+h.value,0)
  const values=[]
  const add=(label,n,base=n,keepZero=false)=>{
    if(n||n===0&&(base||keepZero))values.push({label,n,tone:n>base?'up':n<base?'down':''})
  }
  if(enemy&&!echo){
    const interceptor=before.inbound.find(m=>m.gift?.intercept)
    if(interceptor){
      const diverted=preview(sim,sim.players[interceptor.from])
      const redirected=diverted.hits.filter(h=>{
        const m=diverted.inbound[h.pos]
        return m.redirected===to&&thisPlay(m)
      })
      if(redirected.length)add('转至'+(interceptor.from+1)+'号',redirected.reduce((n,h)=>n+h.value,0))
    }
  }
  if(enemy&&(hit||!values.length))add('伤害',hit,(c.hit||0)*(c.times||1),c.type==='攻击')
  if(enemy&&!echo&&after.hits)add('附加灾厄',after.hits.reduce((n,h)=>n+(thisPlay(queue[h.pos])?h.nether||0:0),0))
  for(const [key,label] of Object.entries(aimStatuses)){
    const n=packets.reduce((s,m)=>s+Number(m[key]||0),0)
    const conditional=key==='weak'?c.intentWeak:key==='poison'?c.extraPoison:0
    if(n||conditional)add(label,n,c[key==='poison'?'venom':key]||conditional||n)
  }
  if(c.oblivion)add('后续每张灾厄',c.oblivion)
  if(c.strangle)add('后续每张失血',c.strangle)
  // Forecast mode never plays or draws piles. The exposed exhaust count
  // is still known, even when subsequent casts depend on their order.
  if(c.code==='刀刃陷阱')add('可打出小刀',p.spent.filter(k=>cards[k].shiv).length,0,true)
  const mult=packets.find(m=>m.teamMult)?.teamMult
  if(mult)add('协攻','×'+mult)
  if(packets.some(m=>m.strip))add('清除格挡','✓')
  if(packets.some(m=>m.gift?.intercept)){
    const own=preview(sim,actor)
    const redirected=own.hits.reduce((n,h)=>n+(own.inbound[h.pos].redirected===to?h.value:0),0)
    add('拦截',redirected||'✓')
  }
  for(const [key,label] of Object.entries(aimGifts)){
    const delayed=(t.lock||c.code==='筹划')&&['energy','draw','shivs','joys','search'].includes(key)
    add((delayed?'下轮':'')+label,packets.reduce((s,m)=>s+Number(m.gift?.[key]||0),0))
  }
  if(!enemy)add('格挡',after.shield-before.shield,self?c.guard:c.aid)
  const own=self?'':'自己'
  if(!self)add(own+'格挡',actor.guard-p.guard,c.guard)
  for(const [key,label] of Object.entries({power:'力量',dex:'敏捷',thorns:'反震',hp:'生命',max:'生命上限',next:'下轮能量'})){
    add(own+label,actor[key]-p[key])
  }
  if(p.kit){
    if(enemy&&p.kit.stuck.length){
      const stuck=k=>k.stuck.filter(a=>a.to===to)
      const pins=stuck(p.kit),next=stuck(actor.kit)
      if(pins.length){
        const least=list=>Math.min(...list.map(a=>a.left))
        const left=least(pins),after=least(next)
        const freed=next.length<pins.length||after>left
        if(freed||after<left)values.push({label:'拔箭',n:left+' → '+(freed?'收回':after),tone:'up'})
      }
    }
    for(const [key,label] of Object.entries(aimResources))add(own+label,actor.kit[key]-p.kit[key])
    for(const [key,label] of Object.entries({guard:'格挡',draw:'抽牌',summon:'召唤',stars:'辉星',blast:'群伤'})){
      add(own+'下轮'+label,(actor.kit.next[key]||0)-(p.kit.next[key]||0))
    }
  }
  add(own+'抽牌',v.count,c.draw)
  add(own+'返能',actor.energy-p.energy+actor.played[p.played.length].cost,c.energy)
  if(!values.length&&uncertain)add(uncertain,'✓')
  if(!values.length)return
  const result={hit,echo,values,group:!!(c.all||c.team||c.choir)}
  // A counter changes the attacker's whole volley even when our own hit
  // is delayed. Compare incoming damage on the real defense timeline.
  if(enemy&&actor.moves.slice(p.moves.length).some(m=>m.weak||m.strDown||m.sap)){
    result.control=true
    const response={...sim,rules:g.rules}
    for(const defender of [p,...allies(g,p)]){
      const prior=preview(g,defender),later=preview(response,response.players[defender.id])
      const strikes=x=>x.damage-(x.direct||0)-x.penalty
      const from=strikes(prior),to=strikes(later)
      const exact=g.projection?.[defender.id]
      if(from<=to||exact&&exact.attack!==from)continue
      if(!result.counter){
        result.counter={id:defender.id,from,to}
        if(c.all&&multi){
          const bySource=x=>x.hits?.filter(h=>h.id===t.id).reduce((n,h)=>n+h.value,0)??
            x.inbound.filter(m=>m.from===t.id).reduce((n,m)=>n+(m.dmg||0),0)
          result.counter.share=bySource(prior)-bySource(later)
        }
      }
      if(uncertain||exact&&(exact.lose!==prior.lose||exact.shield!==prior.shield||exact.reflect||exact.killHeal)||
        g.active===null&&hpLoss(g))continue
      const {id,hp:life,max}=defender
      const hp=life-prior.lose,after=response.players[id].hp-later.lose
      ;(result.defenses??=[]).push({id,life,max,hp,after,totals:{attack:to,shield:later.shield,lose:later.lose}})
    }
  }
  if(uncertain){result.partial=true;result.uncertain=uncertain}
  if(enemy&&g.rules.mode==='clash'&&hit&&!uncertain){
    const blocked=after.hits?.filter(h=>packets.includes(queue[h.pos])).reduce((n,h)=>n+h.blocked,0)
    result.blocked=blocked??Math.max(0,Math.min(hit,after.blocked-before.blocked))
  }
  // Only the current defense is known. Intercepted attacks are already
  // excluded from the original recipient's losses by the referee.
  if(echo)return result
  const hp=forecastHealth(g,t,rules===g.rules?before:preview(g,t)).hp
  const projection=g.projection?.[to]
  // Do not extrapolate an HP delta from a different baseline. Passive
  // end-turn effects, fatigue, kill rewards and reflection can all change it.
  if(!projection&&g.active===null&&hpLoss(g)||projection&&(projection.shield!==before.shield||projection.lose!==before.lose||
    projection.attack!==before.damage-(before.direct||0)-before.penalty||projection.killHeal||
    projection.reflect||projection.fatigue))result.partial=true
  if(projection&&projection.shield!==before.shield)delete result.blocked
  const remaining=Math.max(0,Math.min(receiver.max,hp+receiver.hp-t.hp+before.lose-after.lose))
  if(!result.partial&&(!enemy||g.rules.mode==='clash')){
    result.totals={attack:after.damage-(after.direct||0)-after.penalty,shield:after.shield,lose:after.lose}
    if(!enemy&&after.extraBlocked>before.extraBlocked)result.extraBlocked=after.extraBlocked-before.extraBlocked
  }
  if(enemy&&g.rules.mode==='clash'&&hit>0&&remaining===hp){
    if(!hp)result.noLoss='预计倒下'
    else if(after.capSaved>before.capSaved)result.noLoss='已达上限'
    else if(result.blocked===hit)result.noLoss='挡下 '+hit
  }
  if(hp!==remaining||hit||before.shield!==after.shield)return {...result,hp,after:remaining}
  return result
}

// The figure above a target compares the board with and without this one
// card. A queued attack is a gross amount, never a promise of future HP loss.
function aimLabel(g,t,aim){
  if(!aim)return ''
  if(aim.randomReplay)return '复打伤害随机'
  if(aim.counter){
    const n=aim.counter.share??aim.counter.from-aim.counter.to
    if(n)return (aim.counter.id===g.me?'来袭':'队友来袭')+' −'+n
  }
  if(aim.echo&&aim.hit)return '下轮攻 '+aim.hit
  const ally=t.team===g.players[g.me].team
  if(!ally&&(g.rules.mode==='relay'||aim.uncertain)&&aim.hit)return '攻击 '+aim.hit
  if(aim.uncertain&&!aim.hit)return aim.uncertain
  if(aim.after!=null&&!aim.partial){
    const delta=aim.after-aim.hp
    if(delta>0)return ally&&!aim.values.some(v=>v.label==='生命')?'少掉 '+delta+' 血':'此牌 +'+delta
    if(delta<0)return '此牌 −'+(-delta)
    if(aim.hit)return aim.noLoss||'掉血 0'
  }
  const value=aim.values.find(v=>v.n)||aim.values[0]
  return value?value.label+' '+value.n:''
}

function aimDetails(g,t,aim){
  if(!aim)return []
  const parts=[],enemy=t.team!==g.players[g.me].team
  const delayed=enemy&&g.rules.mode!=='clash'
  const stats=aim.values.filter(v=>v.label!==aim.uncertain).map(v=>v.label+' '+v.n)
  if(aim.counter){
    const {id,from,to}=aim.counter
    parts.push((id===g.me?'来袭 ':'队友来袭 ')+from+' → '+to)
  }
  const combo=enemy&&aim.values.some(v=>v.label==='易伤'&&v.n)
  if(aim.hit){
    const i=aim.values.findIndex(v=>v.label==='伤害')
    if(i!==-1)stats.splice(i,1)
    parts.push((aim.echo?'下轮攻击':delayed?'待命中':'攻击')+' '+aim.hit)
    if(aim.blocked)parts.push('被挡 '+aim.blocked)
  }
  if(aim.uncertain)parts.push(aim.uncertain)
  if(delayed){
    if(aim.hit&&!aim.control&&!combo)parts.push('对手仍可格挡')
    else if(!aim.hit&&!aim.control&&!combo&&stats.length&&!aim.values.some(v=>v.label==='拔箭'))
      parts.push(aim.echo?'下轮生效':'对手行动后生效')
  }else if(aim.after!=null&&!aim.partial){
    const delta=aim.hp-aim.after
    if(!enemy&&delta<0&&t.hp>=aim.after&&!aim.values.some(v=>v.label==='生命'))
      parts.push('预计掉血 '+(t.hp-aim.hp)+' → '+(t.hp-aim.after))
    else if(delta>0)parts.push((enemy?'预计扣血 ':'预计多掉 ')+delta)
    else if(delta<0)parts.push('预计余血 '+aim.hp+' → '+aim.after)
    else if(aim.hit)parts.push(aim.noLoss&&!aim.noLoss.startsWith('挡下')?aim.noLoss:'预计掉血 0')
  }
  if(aim.extraBlocked)stats.push('集火多挡 '+aim.extraBlocked)
  if(combo)stats.push('后续攻击生效')
  return [...parts,...stats]
}

;
// board

















const sum=(arr,k)=>arr.reduce((s,x)=>s+(x[k]||0),0)
const ratio=(p)=>Math.max(0,100*p.hp/p.max)
const group=(g,p)=>p.team===g.players[g.me].team
const teammate=(g,p)=>p.id!==g.me&&group(g,p)
function playerLabel(g,p){
  if(p.id===g.me)return esc(p.name)+' · 我'
  return esc(p.name)+(p.bot?' · '+levels[p.level]+' AI':p.team===g.players[g.me].team?' · 队友':'')
}
function outcome(g){
  return g.result.team===null?'平局':g.result.team===g.players[g.me].team?'胜利':'败北'
}
// Red numbers above a character are always the damage it sends. Losses are
// displayed on the receiving health bar and in this round's comparison.
function concealed(g,p){
  return g.rules.mode==='echo'&&!group(g,p)&&!(p.bot&&p.lock)
}
function forecastOf(g,p){
  const live=preview(g,p),project=g.projection?.[p.id]
  const hidden=concealed(g,p)
  const attack=project?.attack??Math.max(0,live.damage-(live.direct||0)-live.penalty)
  const data=project||live
  const {fatigue,lose,hp}=forecastHealth(g,p,live)
  const incoming=attack+data.poison+directAmount(data)+data.penalty
  return {...live,...data,attack,hidden,lose,hp,incoming,fatigue,reflect:data.reflect||0}
}
const directAmount=x=>(x.direct||0)+(x.bufferedDirect||0)
function mitigationNotes(x,compact=false){
  const notes=[]
  if(x.extraBlocked)notes.push('集火额外抵挡 '+x.extraBlocked)
  if(x.buffered)notes.push('缓冲抵消 '+x.buffered)
  if(x.capSaved)notes.push('上限减免 '+x.capSaved+'（封顶 '+x.capLimit+'）')
  if(x.executed)notes.push(executionNote(x,compact))
  return notes
}
function dangerLine(g,p,x=forecastOf(g,p)){
  if(x.hidden)return '对手本轮的格挡和行动尚未公开'
  const extra=[x.poison?'毒 '+x.poison+'（无视格挡）':'',directAmount(x)?'直接失血 '+directAmount(x):'',x.penalty?'滞留 '+x.penalty:'',x.wuppy?'瓦皮挡 '+x.wuppy:'',x.pet?'奥斯提挡 '+x.pet:'',
    ...mitigationNotes(x,true),x.reflect?'反伤 '+x.reflect:'',x.fatigue?'疲劳 '+x.fatigue:'',x.killHeal?'击杀回复 '+x.killHeal:''].filter(Boolean)
  const when=g.rules.mode==='echo'?'第 '+g.round+' 轮':g.rules.mode==='relay'&&p.lock?'下次行动前':'本轮'
  return `<span class="forecast-base">${when}来袭 <b class="red">${x.attack}</b></span><span class="forecast-base">格挡 <b class="blue">${x.shield}</b></span>${extra.map(a=>'<span>'+a+'</span>').join('')}<strong class="${x.lose?'loss':'safe'}">${x.hp===0?'致命 · ':''}预计掉血 ${x.lose}</strong><span class="after${p.hp===x.hp?' unchanged':''}">${p.hp} → ${x.hp}</span>`
}
function allOrders(g){
  return orderBook(g,g.players.map(t=>forecastOf(g,t)))
}
const ownEchoDuel=(g,p)=>g.rules.mode==='echo'&&p.id===g.me&&g.players.length===2
const liveEchoTable=(g,p)=>g.rules.mode==='echo'&&g.players.length>2&&group(g,p)
const attackRows=orders=>orders.filter(a=>a.m.dmg&&!a.m.pure)
function intentOf(g,p,orders=allOrders(g)){
  const me=g.players[g.me],ally=group(g,p),relay=g.rules.mode==='relay'
  // In a duel the middle table already shows both hits landing now. Pair
  // the viewer's own badge and replay with the attacks being built instead.
  if(ownEchoDuel(g,p)){
    const current=currentOrders(g,p,orders)
    const rows=attackRows(current),amount=sum(rows,'attack')
    return {text:'下轮攻击 '+amount,amount,rows,hidden:false,queued:castPlan(g.round,p.played,current)}
  }
  const moves=(relay?[...orders.now,...orders.next]:orders.now).filter(a=>a.from===p.id&&!a.m.gift&&!a.m.aid)
  if(!p.hp&&!moves.length)return {text:'已出局',amount:0,rows:[]}
  const mine=moves.filter(a=>a.to===me.id)
  const other=!ally&&!mine.length&&moves.length>0
  const rows=moves
  const amount=sum(rows,'attack'),direct=sum(rows,'direct')
  const poison=sum(rows.map(r=>r.m),'poison'),doom=sum(rows.map(r=>r.m),'doom')
  const kind=ally?'攻击':other?(g.players.some(t=>t.team===me.team&&t.id!==me.id)?'攻队友':'攻他人'):'攻你'
  const multiple=new Set(rows.map(a=>a.to)).size>1
  const text=multiple||kind==='攻他人'?routesOf(g,rows).map(t=>t.value+' → '+(t.id===g.me?'我':esc(g.players[t.id].name))).join(' · '):
    relay&&g.active!==p.id&&!moves.length&&!p.lock?'待行动':
    kind+' '+amount+(direct?' +失血'+direct:'')+(poison?' +毒'+poison:'')+(doom?' +灾厄'+doom:'')
  return {text,amount,poison,doom,rows,hidden:concealed(g,p)}
}
function impactNotes(x,separator=' · '){
  if(x.hidden)return ''
  const notes=[]
  if(x.wuppy)notes.push('瓦皮代挡 '+x.wuppy)
  if(x.pet)notes.push('奥斯提代挡 '+x.pet)
  if(x.poison)notes.push('毒 '+x.poison+'（无视格挡）')
  if(directAmount(x))notes.push('直接失血 '+directAmount(x))
  if(x.penalty)notes.push('滞留 '+x.penalty)
  notes.push(...mitigationNotes(x))
  if(x.reflect)notes.push('反伤 '+x.reflect)
  if(x.fatigue)notes.push('疲劳 '+x.fatigue)
  return notes.join(separator)
}
function guardParts(p,x){
  if(x.hidden)return '待公开'
  if(x.inbound.some(m=>m.strip))return '本轮格挡被清除'
  if(!x.shield)return ''
  const pieces=[]
  let rest=x.shield
  const add=(label,n)=>{
    if(!n)return
    pieces.push(label+' '+n)
    rest-=n
  }
  add('上轮保留',p.carriedGuard)
  add('轮初获得',p.startGuard)
  add('格挡药水',p.kit?.round.potionGuard)
  if(p.kit?.plated&&x.shield>=p.kit.plated)add('覆甲',p.kit.plated)
  for(const a of p.played)if(a.guard)add(esc(cards[a.key].name),a.guard)
  for(const m of x.inbound)if(m.aid)add('队友援护',m.aid)
  if(rest<0)return '合计 '+x.shield
  if(rest)add(p.carriedGuard==null&&!p.played.length?'轮初已有':'其他效果',rest)
  return pieces.join(' ＋ ')
}
function shieldLine(g,p,x=forecastOf(g,p)){
  if(x.hidden)return ''
  const parts=guardParts(p,x)
  if(!parts)return ''
  const who=p.id===g.me?'你':esc(p.name)
  const blocked=x.blocked!=null?' · 挡下 '+x.blocked+(x.extraBlocked?'（集火额外挡 '+x.extraBlocked+'）':''):''
  const spare=x.shield-(x.blocked||0)-(x.carried||0)
  const after=x.carried==null?'':(x.carried?' · 保留 '+x.carried:'')+(spare>0?' · 清空 '+spare:'')
  return `<p class="shield-line"><b>${who}格挡 ${x.shield}</b>　${parts}${blocked}${after}</p>`
}
function attackParts(g,p,x){
  const hits=x.hits?x.hits.map(h=>h.value??h[1]):x.inbound.filter(m=>m.dmg).map(m=>packetDamage(p,m))
  if(hits.length<2||hits.length>6)return ''
  const parts=[]
  for(const hit of hits){
    if(parts.at(-1)?.n===hit)parts.at(-1).count++
    else parts.push({n:hit,count:1})
  }
  return parts.map(({n,count})=>count>1?n+'×'+count:n).join(' + ')
}
function exchange(g,me,enemy,forecasts,orders){
  const echo=g.rules.mode==='echo'
  const row=(p,name)=>{
    const x=forecasts[p.id],hidden=x.hidden
    return `<span>${name}</span><b class="received" data-forecast="${p.id}">${x.attack}</b><b class="guarded" data-forecast="${p.id}">${hidden?'?':x.shield}</b><b class="${hidden?'pending':x.lose?'lost':'saved'}" data-forecast="${p.id}">${hidden?'待定':x.lose?'−'+x.lose:'0'}</b>`
  }
  const strikes=orders.now.filter(a=>a.to===me.id&&a.from===enemy.id&&a.amount)
  const named=strikes.map(a=>originLabel(a.m)+' '+a.amount).join(' ＋ ')
  const summary=named.length<=24?named:strikes.length+' 笔，合计 '+sum(strikes,'amount')
  const guard=guardParts(enemy,forecasts[enemy.id])
  const guardLine=concealed(g,enemy)?'对手本轮格挡待公开':guard&&guard.length<=19?'对手格挡　'+guard:''
  const notes=[me,enemy].map(p=>{
    const explanation=impactNotes(forecasts[p.id])
    return explanation?`<span class="mod-note">${p===me?'你':'对手'} · ${explanation}</span>`:''
  }).join('')
  const noHit=echo?(g.round===1?'首轮无来袭，剩余格挡可保留':'上轮无攻击伤害'):enemy.lock?'本轮无攻击伤害':'对手仍可出牌'
  return `<div class="exchange ${echo?'delayed':''}" aria-label="本轮结算预览">
    <div class="time-label"><span>第 ${g.round} 轮结算 <small>预览</small></span>${btn('intent','出牌明细'+icon('arrow',13),'peek-current')}</div>
    <div class="exchange-grid">
      <small></small><small>来袭</small><small>格挡</small><small>掉血</small>
      ${row(me,'你')}${row(enemy,'对手')}
    </div>
    ${notes}
    <div class="strike-source">${summary?(echo?'第 '+(g.round-1)+' 轮打出　':'')+summary:noHit}</div>
    ${guardLine?'<div class="guard-source">'+guardLine+'</div>':''}
  </div>`
}
function publicCounters(g,p,orders){
  const rows=[]
  if(g.phase!=='play'||!p.hp)return rows
  for(const q of g.players){
    if(!q.hp||g.active!=null&&q.id!==g.active)continue
    // In Echo only reveal hostile counters affecting a visible attack.
    if(g.rules.mode==='echo'&&!group(g,q)&&!orders.now.some(a=>a.from===p.id&&a.m.beforeCounter))continue
    for(const m of q.moves)if(m.to===p.id&&(m.weak||m.strDown||m.sap))rows.push(m)
  }
  return rows
}
function statuses(p,counters){
  const cut=sum(counters,'strDown')+sum(counters,'sap')
  const power=cut?p.power+'→'+Math.max(-50,p.power-cut):p.power
  return [[power,'力量'],[p.frail,'脆弱'],[p.dex,'敏捷'],[p.venom,'中毒'],[p.thorns,'反震'],[p.charge,'电荷'],[p.soul,'魂火'],[p.next,'预备']].filter(x=>x[0])
}
// Read pending effects from the same public orders as the field. In Echo the
// full forecast also contains the AI's unrevealed moves for the following round.
function unitDebuffs(g,p,orders,counters){
  if(!p.hp)return []
  const rows=[]
  for(const [key,name] of [['vulnerable','易伤'],['weak','虚弱']]){
    // A new weakness counters immediately. An older save can still contain
    // an unresolved weakness without the on-cast marker.
    const delayed=a=>key!=='weak'||!a.future&&!a.m.counterDone&&a.sent<g.round
    const count=list=>list.reduce((n,a)=>n+(a.to===p.id&&delayed(a)?Number(a.m[key]||0):0),0)
    const current=Math.min(24,(p[key]||0)+(key==='weak'?sum(counters,'weak'):0))
    const now=count(orders.now),next=count(orders.next),pending=now+next
    const combo=key==='vulnerable'?Math.min(pending,sum(g.players[g.me].moves.filter(m=>m.to===p.id),'vulnerable')):0
    if(!current&&!pending)continue
    const details=[]
    if(current)details.push('当前 '+current+' 层')
    if(combo)details.push('你的后续攻击已享受新增易伤')
    if(g.rules.mode==='relay'){
      if(pending)details.push('行动结束时待施加 '+pending+' 层')
    }else{
      if(now)details.push('第 '+g.round+' 轮结算待施加 '+now+' 层')
      if(next)details.push('第 '+(g.round+1)+' 轮结算待施加 '+next+' 层')
    }
    rows.push({key,name,current,pending:pending-combo,combo,label:name+' · '+details.join(' · ')})
  }
  return rows
}
function debuffStrip(rows){
  if(!rows.length)return ''
  return '<span class="debuffs">'+rows.map(({key,name,current,pending,combo,label})=>
    `<b class="debuff ${key}${current||combo?'':' pending'}" title="${esc(label)}">${name}${current?' '+current:''}${combo?'<em>+'+combo+'</em>':''}${pending?'<em>待'+pending+'</em>':''}</b>`
  ).join('')+'</span>'
}
function arrowBadge(g,p,arrows){
  if(!arrows.length)return ''
  const tip=esc(arrows.map(a=>a.label).join('；'))
  return `<span class="arrow-pin${arrows[0].source===g.me?' own':''}" data-act="unit" data-i="${p.id}" title="${tip}" data-left="${arrows[0].left}">拔箭 ${arrows[0].left}${arrows.length>1?'<small>×'+arrows.length+'</small>':''}</span>`
}
function info(g,id){
  const p=g.players[id],s=schools[p.school],x=forecastOf(g,p)
  const style=p.bot&&botStyles[p.botStyle]
  const orders=allOrders(g),counters=publicCounters(g,p,orders)
  const plan=displayPlan(g,p,orders),incoming=orders.now.filter(a=>a.to===p.id)
  const current=liveEchoTable(g,p)&&teammate(g,p)?currentOrders(g,p,orders):null
  const me=g.players[g.me]
  const mark=p.team!==me.team&&me.hp>0&&p.hp>0&&allies(g,me).length>0&&g.rules.format==='duo'
  return `<div class="info">
    <div class="bio">${pawn(p.school,p.id)}<div><h3>${playerLabel(g,p)}</h3><p>${esc(s.name)} · ${s.perk}</p><p>${s.tip}</p></div></div>
    ${style?'<p><b>打法 · '+style.name+'</b>　'+(p.team===me.team?style.ally:style.tip)+'</p>':''}
    ${publicDeckLink(g,p)}
    <div class="live-stats"><b>${icon('heart')} ${p.hp} / ${p.max}</b><b>${icon('shield')} ${x.hidden?'?':x.shield}</b><b>${icon('bolt')} ${p.energy}</b></div>
    ${orbDetails(p.kit)}
    ${embeddedArrows(g,p).map(a=>'<p><b>扎穿</b>　'+esc(a.label)+'。</p>').join('')}
    ${p.waitingForLead?'<p><b>等你先手</b>　点敌人标记集火，或直接出牌。你结束回合时，队友会自动打完。</p>':''}
    ${p.standby?'<p><b>待援 · 手牌 '+p.handCount+' 张</b>　补充能量或手牌后，AI 会在本轮继续出牌。</p>':''}
    ${unitDebuffs(g,p,orders,counters).map(({name,label})=>`<p><b>${esc(label)}</b>　${glossary.find(x=>x[0]===name)[1]}</p>`).join('')}
    ${sum(counters,'sap')?'<p>本轮力量 −'+sum(counters,'sap')+'，回合结束后恢复。</p>':''}
    ${sum(counters,'strDown')?'<p>本场战斗力量 −'+sum(counters,'strDown')+'。</p>':''}
    ${ownEchoDuel(g,p)&&p.played.length?btn('turn','第 '+g.round+' 轮出牌 · '+intentOf(g,p,orders).text+icon('arrow',15),'text-btn'):''}
    ${liveEchoTable(g,p)&&p.id===g.me&&p.played.length?btn('turn','第 '+g.round+' 轮出牌 · '+p.played.length+' 张'+icon('arrow',15),'text-btn'):''}
    ${current&&p.played.length?'<h4>第 '+g.round+' 轮 · 队友出牌</h4>'+playRows(g,p,p.played,current):''}
    ${plan.plays.length||plan.rows.length?'<h4>'+sequenceTitle(g,plan)+'</h4>'+planDetails(g,p,plan):''}
    <p class="forecast">${dangerLine(g,p,x)}</p>
    ${shieldLine(g,p,x)}
    ${attackParts(g,p,x)?'<p>来袭明细　'+attackParts(g,p,x)+'</p>':''}
    ${p.kit?kitPanel(g,p):p.gold?'<p>金币 '+p.gold+'</p>':''}
    ${opponentHistory(g,p)}
    ${mark?btn('focus',icon('flag',16)+(g.focus===id?'取消集火':'标记集火'),'secondary wide',`data-i="${id}"`)+'<p>仅队友可见。AI 优先跟打，必要时救人或补刀。</p>':''}
    ${btn('intent',icon('deck',16)+(g.players.length>2?'全场出牌':'对手出牌'),'secondary wide')}
    ${x.penalty?'<p>滞留在手中的牌将造成 '+x.penalty+' 伤害，已计入预计掉血。</p>':''}
    ${incoming.length?'<h4>本轮收到的攻击与援护</h4>'+incoming.map(a=>packetLine(g,a)).join(''):''}
    ${statuses(p,counters).map(([v,k])=>`<p><b>${k} × ${v}</b>　${glossary.find(x=>x[0].includes(k))?.[1]??'下轮额外获得能量。'}</p>`).join('')}
    ${p.relics.map(k=>relicCard(k)).join('')}
    ${p.id===g.me?btn('deck',icon('deck')+'查看我的牌组','secondary wide'):''}
    </div>`
}
function kitPanel(g,p){
  const k=p.kit,active=Object.entries(k.powers)
  const badges=kitBadges(k)
  const pending=[['free攻击','攻击免费'],['free技能','技能免费'],['free能力','能力免费'],['freeGhost','虚无牌免费'],['repeatPower','能力复打'],['repeatSong','哇或啾复打'],['choir','大合唱免费']]
    .filter(([key])=>k.counters[key]).map(([key,label])=>label+' × '+k.counters[key])
  const current=[['repeatAttack','攻击复打'],['repeatSkill','技能复打'],['tempDex','临时敏捷'],['tempFocus','临时集中']]
    .filter(([key])=>k.round[key]).map(([key,label])=>label+' × '+k.round[key])
  return `<section class="kit-panel">
    <p><b>战斗资源</b>　${[...badges,'金币 '+k.gold].join(' · ')}</p>
    ${current.length?'<p><b>仅本回合</b>　'+current.join(' · ')+'</p>':''}
    ${pending.length?'<p><b>跨回合待触发</b>　'+pending.join(' · ')+'</p>':''}
    ${p.trip?gearList(p):''}
    ${k.stuck.map(a=>'<p>箭矢在 '+esc(g.players[a.to].name)+' 身上，再命中 '+a.left+' 次收回。</p>').join('')}
    ${k.role==='necro'||k.osty?'<p>奥斯提生命 '+k.osty+' / '+k.ostyMax+'，先于本体承受穿透格挡的攻击。</p>':''}
    ${active.length?'<p><b>已生效的能力</b>　'+active.map(([name,value])=>esc(name)+(value>1?' × '+value:'')).join(' · ')+'</p>':''}
  </section>`
}
function namedSeat(g,p){
  const relation=p.id===g.me?'你':group(g,p)?'队友':'对手'
  return relation+' · '+esc(p.name)+'（'+suit(p.school)+'）'
}
function orderTotals(g,rows,id){
  const hits=rows.filter(a=>a.to===id&&a.amount)
  if(!hits.length)return ''
  return `<p class="order-total">${id===g.me?'攻你':'攻击 '+esc(g.players[id].name)}　<b>${damageSum(hits)}</b></p>`
}
const recordLink=p=>btn('player-record','遗物与历轮出牌','text-btn',`data-i="${p.id}"`)
function sequenceTitle(g,plan){
  if(g.rules.mode==='echo')return g.round===1?'首轮无来袭':'第 '+(g.round-1)+' 轮出牌 → 第 '+g.round+' 轮命中'
  return '第 '+plan.round+' 轮出牌'
}
function planDetails(g,p,plan){
  const same=plan.rows.filter(a=>a.sent===plan.round)
  const other=plan.rows.filter(a=>a.sent!==plan.round)
  return playRows(g,p,plan.plays,same)+other.map(a=>packetLine(g,a)).join('')
}
// Keep immediate aid with its current cast in team details. It still
// contributes to the recipient's block in the current settlement.
function displayPlan(g,p,orders){
  const plan=fieldPlan(g,p,orders)
  if(liveEchoTable(g,p)&&teammate(g,p))plan.rows=plan.rows.filter(a=>a.sent===plan.round)
  return plan
}
function orderGroup(g,p,plan,live=false){
  const {rows,plays}=plan,multi=g.players.length>2
  const meters=[...new Set(rows.filter(a=>a.amount).map(a=>a.to))].map(id=>orderTotals(g,rows,id)).join('')
  const expense=plays.every(a=>a.cost!=null)&&plays.length?' · 用 '+sum(plays,'cost')+' 费'+(sum(plays,'gain')>0?' · 回 '+sum(plays,'gain')+' 费':''):''
  const body=`<header><h4>${namedSeat(g,p)}</h4><span>${plays.length} 张${expense}</span>${recordLink(p)}</header>
    ${meters}${planDetails(g,p,plan)}`
  if(!multi)return '<article class="order-group">'+body+'</article>'
  const routes=routesOf(g,rows)
  const chain=compactPlays(plays,' → ')
  const phase=g.rules.mode==='relay'&&plan.round!==g.round?'第 '+plan.round+' 轮 · ':''
  return `<details class="order-group table-order" data-seat="${live?'live-':''}${p.id}">
    <summary><span class="order-person">${seatPin(p.id)}${p.id===g.me?'我':esc(p.name)}</span>
      ${routeMarks(g,routes)}<span class="order-chain">${phase}${chain||'—'}</span></summary>
    ${body}</details>`
}
function intentPanel(g){
  const me=g.players[g.me],orders=allOrders(g),echo=g.rules.mode==='echo',multi=g.players.length>2
  const plans=g.players.map(p=>displayPlan(g,p,orders))
  const team=echo?g.players.filter(p=>teammate(g,p)&&(p.hp||p.played.length)):[]
  const seats=g.players.filter(p=>p.id!==g.me||multi).filter(p=>plans[p.id].rows.length||plans[p.id].plays.length||
    p.hp&&!(team.length&&g.round===1))
  const priority=p=>plans[p.id].rows.some(a=>a.to===g.me&&!a.m.gift&&!a.m.aid)?0:p.team!==me.team?1:2
  seats.sort((a,b)=>priority(a)-priority(b))
  const title=g.rules.mode==='relay'?'最近行动':sequenceTitle(g,plans[me.id])
  return `<div class="orders">
    ${team.length?'<h3>第 '+g.round+' 轮 · 队友出牌</h3>'+team.map(p=>orderGroup(g,p,castPlan(g.round,p.played,currentOrders(g,p,orders)),true)).join(''):''}
    <div class="arrival"><h3>${title}</h3><p class="forecast">${dangerLine(g,me)}</p>
    ${(multi?[me]:[me,...seats]).map(q=>shieldLine(g,q)).join('')}
    ${echo&&g.round===1?'<p>剩余格挡保留至第 2 轮。</p>':''}</div>
    ${seats.map(p=>orderGroup(g,p,plans[p.id])).join('')}</div>`
}
const boutLabel=bout=>bout?'第 '+bout+' 局 · ':''
function frameLabel(f){
  return boutLabel(f.bout)+'第 '+f.round+' 轮'
}
function teamName(team,names,teams,scores){
  const group=teams?names.filter((_,i)=>teams[i]===team):[]
  return esc(group.join('、')||(scores?.length===names.length?names[team]:'第 '+(team+1)+' 队'))
}
function killRewardText(gold,heal){
  return '+'+gold+' 金币'+(heal?'，+'+heal+' 生命':'')
}
function killRewardNotice(before,g){
  if(!before||before.matchId!==g.matchId||!g.last||g.last.seq===before.last?.seq)return ''
  // A single network update can include several turns in relay mode.
  const mine=latestFrames(g).filter(f=>f.seq>(before.last?.seq||0))
    .flatMap(f=>f.killRewards||[]).filter(r=>r.id===g.me)
  if(!mine.length)return ''
  return (mine.length===1?'击杀':'击杀 '+mine.length+' 人')+'！'+killRewardText(sum(mine,'gold'),sum(mine,'heal'))
}
function knockoutLines(f,names,teams){
  const lines=(f.kos||f.killRewards||[]).map(({victim,team})=>{
    const reward=f.killRewards?.find(r=>r.victim===victim)
    const score=!f.scores?'':team==null?'无人得分':teamName(team,names,teams,f.scores)+' +1 分'
    const bonus=reward?(score?'<br>':'')+esc(names[reward.id])+' '+killRewardText(reward.gold,reward.heal):''
    const detail=f.koDetails?.[victim]
    const reason={standing:'同额，存活者优先',tie:'贡献并列',fatigue:'疲劳致死'}[detail?.reason]
    const amounts=detail?.best.length>1?'贡献　'+detail.best.map(([id,n])=>esc(names[id])+' '+Number(n.toFixed(2))).join(' · '):''
    const note=[amounts,reason].filter(Boolean).join('　')
    return `<p class="knockout"><small>第 ${f.round} 轮</small><span>${esc(names[victim])} 倒下</span><b>${score}${bonus}</b>${note?'<small style="grid-column:1/-1">'+note+'</small>':''}</p>`
  }).join('')
  if(f.survivor==null)return lines
  return lines+`<p class="knockout"><small>第 ${f.round} 轮</small><span>最后存活</span><b>${esc(names[f.survivor])} +1 分</b></p>`
}
function scoreReport(f,names,teams){
  if(!f.scores?.length)return knockoutLines(f,names,teams)
  const scores=f.scores.map((n,t)=>teamName(t,names,teams,f.scores)+' '+n).join('　')
  return knockoutLines(f,names,teams)+`<p class="report-score">比分　${scores}</p>`
}
function latestFrames(g){
  return [...(g.prior||[]),g.last].filter(f=>f&&(!g.series||f.bout===g.series.bout))
}
function arrivedHits(hits,round,names,recorded){
  const list=hits?.filter(h=>h.value)||[]
  if(!list.length)return ''
  const first=list[0].round
  if(first&&first<round&&list.every(h=>h.round===first))
    return '收到第 '+first+' 轮打出的攻击　'+hitReview(list,recorded,names)
  // In relay, the same defense can receive attacks from different rounds.
  // Keep the actual order so the individual blocked amounts make sense.
  if(list.some(h=>h.round&&h.round<round))return list.map(h=>
    (h.round?'第 '+h.round+' 轮打出 · ':'')+hitReview([h],recorded,names)).join('、')
  return '受到攻击　'+hitReview(list,recorded,names)
}
function logPanel(g,localHistory,olderOnly=false){
  const echo=g.rules.mode==='echo',complete=g.phase==='done'||g.phase==='break'
  const recent=g.phase==='done'&&g.history?g.history:latestFrames(g)
  const first=recent[0]
  const hasOlder=!complete&&first&&(first.round>1||g.rules.mode==='relay'&&recent.length>=5)
  const archived=f=>f.bout===g.series?.bout&&f.seq<first.seq
  const loadOlder=hasOlder&&localHistory?.some(archived)
  const frames=(olderOnly?(loadOlder?localHistory.filter(archived):[]):recent.slice()).reverse()
  const names=g.players.map(p=>p.name),teams=g.players.map(p=>p.team)
  const known=new Set(frames.map(f=>f.seq))
  const settled=frames.map((f,i)=>{
    const summary=frameLabel(f)+' · 已结算'+(g.rules.mode==='relay'?' · '+esc(names[f.by[0]])+' 行动':'')+(f.kos?.length?' · 击倒 '+f.kos.length+' 人':'')
    const ended=g.series&&(i===0?complete:frames[i-1].bout!==f.bout)
    return `<details class="settled" data-record ${i===0?'open':''}><summary>${summary}<span class="record-hits"></span></summary>
      ${scoreReport(f,names,teams)}
      ${f.events.map(e=>{
        const p=g.players[e.id],loss=e.lost+e.reflect+e.fatigue,notes=impactNotes(e)
        const hits=arrivedHits(e.hits,f.round,names)
        return `<article class="settled-seat" data-actor="${esc(e.id)}"><h4>${namedSeat(g,p)}</h4>
          ${bottleReport(e)}${playSequence(g,p,e.plays)}
          ${hits?'<p>'+hits+'</p>':''}
          <p>来袭 ${e.damage||0} · 格挡抵消 ${e.blocked}${e.carried?' · 保留格挡 '+e.carried:''}${notes?' · '+notes:''} · 掉血 ${loss} · 剩余 ${e.hp}</p></article>`
      }).join('')}
      ${roadReport(f)}${echo?(ended?'<p>本局结束，待命中的攻击清空。</p>':'<p>本轮打出的攻击在第 '+(f.round+1)+' 轮命中。</p>'):''}</details>`
  }).join('')
  if(olderOnly)return settled
  const older=g.log.filter(e=>!e.seq||!known.has(e.seq))
  const limited=hasOlder&&!localHistory
  const scope=limited?'最近 '+frames.length+' 次结算':g.phase==='done'?'全场已结算出牌':'本局已结算出牌'
  const search=frames.length?recordSearch(names,scope,g.me,limited||g.phase!=='done'&&g.series?.bout>1):''
  return `${search}${g.phase==='play'?roundDetail(g):''}${settled||'<p>本局首次结算后，可按玩家和牌名查找出牌。</p>'}
    ${loadOlder?'<div class="record-older"></div>':''}
    <div class="logs">${older.slice().reverse().map(e=>`<p><b>${boutLabel(e.bout)}${e.round?'第 '+e.round+' 轮':'开局'}</b><span>${esc(e.text)}</span></p>`).join('')}</div>`
}
function roundDetail(g){
  const me=g.players[g.me],echo=g.rules.mode==='echo',relay=g.rules.mode==='relay'
  const forecasts=g.players.map(p=>forecastOf(g,p))
  const orders=orderBook(g,forecasts)
  const shown=g.players.filter(t=>t.hp||orders.now.some(a=>a.from===t.id))
  const timeline=shown.map(t=>{
    const plan=fieldPlan(g,t,orders)
    if(!plan.plays.length)return ''
    return `<article class="log-seat"><h4>${namedSeat(g,t)}${relay?' · 第 '+plan.round+' 轮':''}</h4>
      ${playSequence(g,t,plan.plays,plan.rows.filter(a=>a.sent===plan.round))}</article>`
  }).join('')
  const title=relay?'最近行动':'第 '+(g.round-Number(echo))+' 轮 · 出牌顺序'
  const partners=echo?shown.filter(p=>teammate(g,p)&&p.played.length).map(p=>
    '<article class="log-seat"><h4>'+namedSeat(g,p)+'</h4>'+playSequence(g,p,p.played,currentOrders(g,p,orders))+'</article>').join(''):''
  const received=orders.now.slice().sort((a,b)=>Number(b.to===g.me)-Number(a.to===g.me)||a.to-b.to)
  const sent=orders.next.filter(a=>a.from===g.me&&a.sent===g.round&&me.played[a.m.step]?.key===a.m.card&&a.m.card)
  const pending=sent.length?`<div><h3>我的出牌 · ${echo?'第 '+(g.round+1)+' 轮命中':'待目标结算'}</h3>
    ${echo?playRows(g,me,me.played,[...sent,...received.filter(a=>a.sent===g.round)]):sent.map(a=>packetLine(g,a)).join('')}</div>`:''
  return `<section class="round-detail">
    <div><h3>${boutLabel(g.series?.bout)}第 ${g.round} 轮 · ${echo?g.round===1?'首轮没有上轮攻击':'抵挡第 '+(g.round-1)+' 轮的攻击':'结算预览'}</h3>
      <p class="forecast">${dangerLine(g,me,forecasts[me.id])}</p>
      ${shown.map(p=>shieldLine(g,p,forecasts[p.id])).join('')}
      ${received.map(a=>packetLine(g,a)).join('')}
    </div>
    ${partners?'<div><h3>第 '+g.round+' 轮 · 队友出牌</h3>'+partners+'</div>':''}
    ${timeline?'<div><h3>'+title+'</h3>'+timeline+btn('intent','逐牌明细 '+icon('arrow',14),'text-btn')+'</div>':''}${pending}</section>`
}
function recentExchange(g){
  return g.last&&(!g.series||g.last.bout===g.series.bout)&&g.last.round<g.round?g.last:null
}
function roundNotice(g){
  const last=recentExchange(g),echo=g.rules.mode==='echo'
  const damage=e=>e.lost+e.reflect+e.fatigue
  const self=last?.events.find(e=>e.id===g.me)
  const opponent=g.players.length===2?last?.events.find(e=>e.id!==g.me):null
  const detail=self?'你挡下 '+self.blocked+' · 掉血 '+damage(self)+(opponent?'　对手掉血 '+damage(opponent):''):''
  const alert=echo?(g.round===1?'首轮无来袭，格挡可保留':'本轮抵挡第 '+(g.round-1)+' 轮的攻击'):''
  return {title:boutLabel(g.series?.bout)+(last?'第 '+last.round+' 轮结算　→　':'')+'第 '+g.round+' 轮开始',detail,alert}
}
function scoreTeams(g){
  const scores=g.series.scores
  return scores.map((score,team)=>{
    const mine=g.players[g.me].team===team
    const members=g.players.filter(p=>p.team===team)
    const name=esc(members.map(p=>p.name).join('、'))
    const short=mine?members.length===1?'我':'我方':scores.length>2?name:'对方'
    return {score,mine,name,short}
  })
}
function liveScore(g){
  const teams=scoreTeams(g)
  const label=teams.map(t=>t.name+' '+t.score+' 分').join('，')
  const title=boutLabel(g.series.bout)+'第 '+g.round+' 轮'
  const goal='先到 '+g.rules.scoreGoal+' 分'
  const points=teams.map(t=>`<span class="${t.mine?'mine':''}"><span>${t.short}</span><b>${t.score}</b></span>`).join('')
  return btn('log',`<strong>${title}<small>${goal}</small></strong><span class="live-points">${points}</span>`,
    'live-score',`title="${goal} · ${label}" aria-label="${title}，${goal}，比分，${label}。查看战报"`)
}
function scoreboard(g){
  return `<div class="scoreboard" aria-label="比分">${scoreTeams(g).map(t=>`<div class="${t.mine?'mine':''}">
    <span>${t.name}${t.mine?'（我方）':''}</span><strong>${t.score}<small> 分</small></strong></div>`).join('')}</div>`
}
function decidingRound(g){
  if(!g.series||!g.result.scores||g.result.stalled||g.last?.bout!==g.series.bout||!g.last?.kos?.length)return ''
  const teams=scoreTeams(g)
  const gains=teams.map((team,i)=>g.last.kos.filter(k=>k.team===i).length+
    Number(g.last.survivor!=null&&g.players[g.last.survivor]?.team===i))
  const shared=teams.length===2&&gains[0]===gains[1]&&gains[0]>0
  const points=shared?'双方各得 '+gains[0]+' 分':teams.map((t,i)=>gains[i]?t.short+' +'+gains[i]+' 分':'').filter(Boolean).join('、')
  if(!points)return ''
  const result=g.result.team===null?'最高分并列，平局':teams[g.result.team].short+'以 '+teams[g.result.team].score+' 分获胜'
  return '<p class="deciding-round">最后一轮'+points+'，'+result+'</p>'
}
function header(g,pref,network){
  const r=g.rules,scored=g.series&&g.phase==='play'
  const details=g.phase==='play'?btn('intent',icon('deck',17)+(g.players.length>2?'全场出牌':'对手出牌'),'intent-button'):
    g.last&&['reward','boon','break'].includes(g.phase)?btn('resolved','最近结算','intent-button'):''
  const heading=scored?liveScore(g):g.phase==='break'?'小局结算':g.phase==='journey'?'第 '+g.stop.act+' 幕 · 据点 '+g.stop.number:
    g.phase==='pick'?'构筑牌组':g.phase==='boon'?'遗物奖励':g.phase==='reward'?'战中选牌':btn('log','第 '+g.round+' 轮','round-link','title="查看轮次详情"')
  return `<header class="hud${scored?' scored':''}">
    <div>${tool('quit','back',network?'离开房间':'保存并退出')}${goldBalance(g.players[g.me])}
      <button type="button" class="mode" data-act="guide">${icon(modes[r.mode].icon)}<strong>${modes[r.mode].label}</strong><small>${formats[r.format].short}</small></button>${g.phase==='play'?bagButton(g):''}</div>
    <div class="round-title"><i></i>${heading}<i></i>
      ${g.deadline?'<span class="timer">'+icon('timer',15)+'<b id="timer"></b></span>':''}</div>
    <div>${details}${publicDeckLink(g)}${btn('log',icon('note',18)+'<span>战报</span>','text-btn','aria-label="战报"') }${tool('guide','help','玩法指南') }${tool('settings','gear','设置')}</div>
  </header>`
}
function draft(g,p,filter){
  const freely=g.rules.build==='open'
  const sealed=g.rules.build==='sealed'
  const triples=g.rules.build==='draft'
  const count=p.deck.length,rounds=p.picks.length,complete=(triples?rounds:count)===10
  const choosing=sealed||!complete
  const full=g.rules.keepStarter&&g.players[g.me].kit
  const deck=triples?draftDeck(g.rules,activePack,p):p.deck
  const title=triples?(complete?'十轮已完成':'第 '+(rounds+1)+' / 10 轮'):builds[g.rules.build].label
  const progress='已选 '+count+' 张 · 已跳过 '+(rounds-count)+' 轮。'
  const curseNotice=complete&&g.rules.curses&&activePack.curses?.length?'开战时另加 '+g.rules.curses+' 张诅咒。':''
  const help=p.lock?'已锁定，正在等待其他玩家…':
    freely?'点牌添加，或去牌组库载入。每种最多 '+copyLimit(p.offer)+' 张。':
    sealed?'点击卡牌选择，再点一次可以移除。':
    progress+(complete?(count?'确认前仍可撤回。':'十轮全跳，使用角色起始牌组。'):
      '跳过不补牌，可撤回。'+(full?'':'十轮全跳使用角色起始牌组。'))+curseNotice
  const confirm=btn('end',(triples&&!count?'使用初始牌组':'确认出战')+' '+icon('arrow'),'primary')
  return `<div class="selection ${sealed?'sealed':''}">
    <div class="draft-title"><div>${pawn(p.school)}<div aria-live="polite"><h2>${suit(p.school)} · ${title}</h2><p>${full?'已保留 '+schools[p.school].deck.length+' 张起始牌。':''}${help}</p></div></div>
      ${btn('deck',icon('deck')+(triples?'牌组 '+deck.length+' 张':'已选 '+count+' / 10'),'secondary')}</div>
    ${triples?publicPickBar(g,p):''}
    ${freely?searchCards(p.offer,filter,p,copyLimit(p.offer)):`<div class="offer ${choosing&&sealed?'many':!choosing?'many':''}">
      ${(choosing?p.offer:deck).map((k,i)=>card(k,choosing?'pick':'',`data-i="${i}" ${p.lock?'disabled':''}`,sealed&&p.picks.includes(i)?'picked':'' )).join('')}
    </div>`}
    <div class="draft-controls">
      ${freely&&!p.lock?btn('loadouts',icon('book',17)+'牌组库','secondary'):''}
      ${p.lock?'':btn('undo',icon('undo')+'撤回','secondary',rounds===0?'disabled':'')+
        (complete?confirm:triples?btn('skip','跳过本轮','secondary')+btn('auto','AI 代选余下','text-btn','title="AI 只选余下轮次并确认出战"'):
          btn('auto','AI 补齐并出战','secondary'))}
    </div>
  </div>`
}
function cardReward(g,p){
  const idle=!p.hp||p.lock
  const index=p.picks[0],id=p.offer[index]
  const heading=idle?'等待其他玩家选择':suit(p.school)+' · 第 '+g.round+' 轮奖励'
  const amount=p.trip?.items.includes('BING_BONG')?2:1
  const help=idle?'其他玩家确认后继续。':id?'拿取后牌组增至 '+(p.deck.length+amount)+' 张，新牌放到抽牌堆顶。也可直接跳过。':
    '选一张放到抽牌堆顶，或跳过本次奖励。'
  return `<div class="selection rewards">
    <div class="draft-title"><div>${pawn(p.school)}<div><h2>${heading}</h2><p>${help}</p></div></div>
      ${btn('deck',icon('deck')+'牌组 '+p.deck.length+' 张','secondary')}</div>
    ${idle?'':`<div class="offer round-offer">${p.offer.map((key,i)=>card(key,'pick',`data-i="${i}" aria-pressed="${i===index}"`,i===index?'picked':'')).join('')}</div>
      <div class="draft-controls">${btn('skip','跳过本次','secondary')}
        ${btn('end',id?'拿取「'+esc(cards[id].name)+'」 '+icon('arrow'):'拿取所选牌','primary',id?'':'disabled')}</div>`}
  </div>`
}
function boon(g,p){
  return `<div class="selection blessings">
    <h2>${p.lock||!p.hp?'等待其他玩家选择':'选择一件遗物'}</h2><p>持续到本场结束 · 下一轮为第 ${g.round+1} 轮</p>
    <div class="boons">${p.offer.map((id,i)=>relicCard(id,'pick',i)).join('')}</div>
    ${btn('deck',icon('deck')+'查看牌组','text-btn')}</div>`
}
// Tapping a card should give the same comparison as dragging it across the
// targets. Delayed hits can still be defended, so only compare their attack.
function compareTarget(g,p,index){
  const c=cards[g.players[g.me].hand[index]]
  if(!c||c.random||c.all)return ''
  const aim=dragForecast(g,index,p.id)
  return aimLabel(g,p,aim)
}
function unit(g,p,eligible,armed,room,x,orders,index=-1){
  const multi=g.players.length>2,intent=multi?null:intentOf(g,p,orders)
  const queued=intent?.queued
  const plan=queued||fieldPlan(g,p,orders)
  // The team's badges show the last volley. Arrows and card strips track
  // this round even before lock-in, including an empty list after undo.
  const current=liveEchoTable(g,p)?castPlan(g.round,p.played,currentOrders(g,p,orders)):null
  const routes=routesOf(g,queued?intent.rows:current?plan.rows.filter(a=>a.sent===plan.round):plan.rows)
  const paths=current?routesOf(g,current.rows,true):routes
  const landing=queued?sum(orders.now.filter(a=>a.from===p.id&&a.to!==p.id),'attack'):0
  const ally=group(g,p)
  const idle=g.active!==null&&g.active!==p.id
  const text=p.hp===0?'出局':room?.slots[p.id].away?'AI 接管':p.lock?'已结束':idle?'等待':g.active!==null?'行动中':'出牌中'
  const on=eligible.includes(p.id)
  const delta=on&&multi&&index>=0?(ally?aimLabel(g,p,dragForecast(g,index,p.id)):compareTarget(g,p,index)):''
  const counters=publicCounters(g,p,orders),debuffs=unitDebuffs(g,p,orders,counters)
  const badges=statuses(p,counters).filter(x=>x[1]!=='中毒')
  const supports=x.wuppy&&!x.hidden?`<b class="pet-block">瓦皮代挡 ${x.wuppy}${x.pet?' · 奥斯提 '+x.pet:''}</b>`:x.pet&&!x.hidden?`<b class="pet-block">奥斯提代挡 ${x.pet}</b>`:''
  const showLoss=p.hp>0&&!x.hidden&&x.hp<p.hp
  const future=showLoss?`<i class="hp-loss" style="left:${x.hp/p.max*100}%;width:${(p.hp-x.hp)/p.max*100}%"></i>`:''
  const guard=x.hidden?'?':x.shield
  const breakdown=multi?'':intent.rows.map(a=>originLabel(a.m)+' '+(queued?a.attack:a.amount)).join(' ＋ ')
  const attackTitle=queued?'本轮出牌，第 '+(g.round+1)+' 轮命中（格挡前）'+(breakdown?'　'+breakdown:''):breakdown||intent?.text
  const marked=g.focus===p.id
  const kit=kitBadges(p.kit)
  const arrows=embeddedArrows(g,p)
  const summary=current?'上轮打出 '+(routes.map(t=>t.text).join('，')||'无')+'，本轮打出 '+(paths.map(t=>t.text).join('，')||'无对外效果'):
    queued?intent.text:routes.map(t=>t.text).join('，')||(multi?'无攻击':intent.text)
  const label=`${on?'选择目标':'查看'} ${marked?'集火 ':''}${playerLabel(g,p)}，生命 ${p.hp}，${esc(summary)}，格挡 ${guard}，来袭 ${x.incoming}${x.hidden?'':'，预计掉血 '+x.lose}`+
    (delta?'，'+delta:'')+(p.waitingForLead?'，等你先手':p.standby?'，队友待援，手牌 '+p.handCount+' 张':'')+debuffs.map(d=>'，'+esc(d.label)).join('')+
    arrows.map(a=>'，'+esc(a.label)).join('')
  const classes=`unit ${ally?'friend':'rival'} ${!p.hp?'dead':''} ${marked?'marked':''} ${on?'eligible':armed?'dim':''} ${p.id===g.me?'mine':''} ${p.id===g.active?'acting':''}`
  const allyLabel=p.waitingForLead?'<b class="standby">等你先手</b>':p.standby?'<b class="standby">待援</b>':'队友'
  const name=multi?seatPin(p.id)+'<span>'+esc(p.name)+'</span>'+(p.id===g.me?'· 我':ally?allyLabel:p.bot?icon('bot',15):''):playerLabel(g,p)
  const idleText=!p.hp?'出局':g.rules.mode==='relay'&&idle&&!p.lock?'待行动':'—'
  return `<div class="${classes}" data-i="${p.id}" ${routeData(paths)}${queued?' data-queued':''}${current?' data-echo-cast="'+g.round+'"':''}>
    ${btn('unit','','unit-face',`data-i="${p.id}" aria-label="${label}"`)}
    <span class="unit-top" data-act="unit" data-i="${p.id}">
    <span class="unit-name">${marked?'<b class="mark">'+icon('flag',13)+'集火 </b>':''}${name}</span>
    <span class="meters">
      ${current&&routes.length?'<span class="echo-landed"><span class="echo-from">上轮</span>'+routeMarks(g,routes,'',plan.round)+'</span>':
        multi?routeMarks(g,routes,idleText):`<b class="${intent.amount||intent.poison||intent.doom?'harm':'quiet'}" title="${attackTitle}">${icon('sword',16)}<span data-attack="${intent.amount}">${intent.text}</span></b>`}
      ${p.hp?`<b class="shield" title="本轮格挡">${icon('shield',16)}${multi?'':'格挡 '}${guard}</b>`:''}
    </span>
    </span>
    ${relayBrawl(g)&&p.id===g.active&&p.id!==g.me&&!plan.steps.length?
      '<span class="casts empty-casts relay-thinking" role="status">'+icon('deck',14)+(p.bot?'选牌中':'提交后亮牌')+'</span>':castStrip(g,p,current||plan)}
    <span class="model">${pawn(p.school,p.id,arrowSprites(g,arrows))}<i></i>${orbRack(p)}${arrowBadge(g,p,arrows)}${p.kit?.osty?'<em class="pet">奥 '+p.kit.osty+'</em>':''}</span>
    <span class="unit-foot">
      <span class="hp"><span style="width:${ratio(p)}%"></span>${future}<b>${p.hp} / ${p.max}${showLoss||!x.hidden&&x.killHeal?' → '+x.hp:''}</b></span>
      ${delta?`<span class="statusbar"><strong class="target-delta">${delta}</strong></span>`:`<span class="statusbar"><i>${suit(p.school)}</i>
        ${landing?`<strong class="echo-now">本轮攻击 ${landing}</strong>`:''}
        ${p.lock||p.hp===0||room?.slots[p.id].away?`<strong title="${text}">${multi&&text==='已结束'?icon('check',14):text}</strong>`:p.id===g.me?'':`<strong>${icon('bolt',13)}${p.energy}</strong>`}
        ${showLoss?`<strong class="net-loss">−${p.hp-x.hp}</strong>`:''}
      </span>`}
      ${debuffStrip(debuffs)}
      <span class="badges">${supports}${kit.filter(label=>!supports||!label.startsWith('奥斯提 ')).map(label=>'<b class="resource-badge">'+esc(label)+'</b>').join('')}${p.venom?'<b class="toxin">毒 '+p.venom+'</b>':''}${badges.map(([v,k])=>`<b>${k}${v}</b>`).join('')}</span>
    </span></div>`
}
function liveText(g,p,c,index){
  // Random attacks also use a self-target placeholder when cast. Work out
  // the damage against living opponents, never against the caster's armor.
  const stats=turnStats(g.active==null?g.players:[p])
  const attackValue=m=>plannedDamage(g,g.players[m.to],turnAttack(g,m,stats,g.rules.mode==='echo'))
  const values=(c.all||c.random?enemies(g,p):targets(g,p,c)).map(t=>{
    const v=effect(g,p,c,t)
    if(!c.hit&&c.type!=='攻击')return v
    const times=c.random?(c.weakest?1:c.bounces||v.times):v.times||c.times
    const dmg=c.random&&v.unit!=null?v.unit*times:v.hit
    const m={from:p.id,to:t.id,card:c.id,round:g.round,dmg,times,attack:!p.kit||c.type==='攻击',
      powerBase:v.powerBase,perPower:v.perPower,strength:v.strength,weakened:v.weakened??weakAtLaunch(g,p),
      exposed:v.exposed,severity:p.kit?.powers.残酷}
    return {...v,baseHit:v.hit,hit:v.replayHits?v.replayHits.reduce((n,m)=>n+attackValue(m),0):attackValue(m)}
  })
  const v=values[0]
  if(!v)return ''
  if(values.some(e=>e.randomReplay))return '复打伤害随机'
  if(c.hit||c.type==='攻击'&&v.hit){
    if(c.random&&v.replayHits&&values.length>1)return '随机目标 · 复打'
    const min=Math.min(...values.map(e=>e.hit)),max=Math.max(...values.map(e=>e.hit))
    if(c.random&&values.length>1)return '随机总伤 '+(min===max?min:min+'–'+max)
    if(c.hurtTimes&&!v.replayHits){
      const count=min===max?v.hit/v.times+'×'+v.times:v.times+' 击'
      return (p.kit.round.hurt?'已失血 ':'未失血 ')+count
    }
    if(c.perVulnerable)return values.every(e=>e.vul===v.vul)&&min===max?v.vul+' 层 · 伤害 '+v.hit:'按目标易伤'
    if(min!==max&&c.target==='enemy'&&!c.all&&!c.random)
      return v.baseHit!==c.hit&&values.every(e=>e.baseHit===v.baseHit)?'伤害 '+v.baseHit:''
    if(min!==max)return '伤害 '+min+'–'+max
    if(c.mod||v.hit!==c.hit||c.times>1||c.xCost||c.xStars)return (c.all?'群攻 ':'伤害 ')+v.hit
  }
  if(c.guard&&v.guard!==c.guard)return '格挡 '+v.guard
  // The printed guard and the amount of HP it saves can differ, especially
  // under focus guard or when the incoming attack is nearly lethal.
  const exact=g.projection?.[p.id]
  if(c.guard&&c.target==='self'&&!c.random&&!c.pay&&p.kit&&(g.rules.focusGuard||exact?.hp===0)&&
    index!=null&&!p.owing&&!hasChoice(p)&&!reason(g,p,c)){
    const aim=dragForecast(g,index,p.id)
    if(aim?.after!=null&&!aim.partial&&aim.hp<p.hp&&aim.after>=aim.hp&&aim.after>0){
      if(aim.hp>0&&g.rules.focusGuard)return '少掉 '+(aim.after-aim.hp)+' 血'
      // A lethal hit can hide the next round of fatigue, or a passive
      // attack that fires only on commit. In those cases keep the card text.
      if(!aim.hp&&exact&&!exact.reflect&&!hpLoss(g)){
        const live=preview(g,p)
        if(live.lose===exact.lose&&live.shield===exact.shield&&live.damage===exact.attack+exact.direct+exact.penalty)
          return '预计余 '+aim.after+' 血'
      }
    }
  }
  if(v.energy>(c.energy||0))return '返能 '+v.energy
  if(v.count>(c.draw||0))return '抽牌 '+v.count
  return ''
}
function currentOrders(g,p,orders){
  // An attack waiting for this turn's defense may have the same card
  // and index as the one the player just cast. Only count the new one.
  const now=orders.now.filter(a=>g.rules.mode==='clash'||a.m.aid||a.m.gift)
  return [...now,...orders.next].filter(a=>a.from===p.id&&a.sent===g.round&&
    a.m.card&&p.played[a.m.step]?.key===a.m.card)
}
function turnButton(g,p,orders){
  const count=p.played.length,play=p.played.at(-1),card=cards[play?.key]
  const button=(act,top,bottom,attrs='')=>btn(act,'<span>'+top+'</span><b>'+bottom+'</b>',
    'previous attack-receipt','title="查看出牌和结算明细" aria-live="polite" '+attrs)
  if(!play){
    const previous=lastReport(g)
    if(previous){
      const me=previous.rows[g.me]
      return button('resolved','最近结算'+(me.restored?' · 回 '+me.restored+' 血':''),'挡下 '+me.blocked+' · 掉血 '+me.loss)
    }
    return button('turn','我的出牌','已出 0 / '+g.rules.limit)
  }
  const shots=attackRows(currentOrders(g,p,orders))
  const delayed=g.rules.mode!=='clash'
  const hits=delayed?shots:shots.filter(a=>a.m.step===count-1)
  if(hits.length){
    const ids=new Set(hits.map(a=>a.to))
    const total=sum(hits,'attack'),last=hits.at(-1),times=last.m.times||1
    const amount=hits.length===1&&times>1&&total%times===0?total/times+'×'+times+'＝'+total:total
    const aggregate=delayed&&hits.some(a=>a.m.step!==count-1)
    const source=aggregate?'累计':esc(card?.name||'出牌')
    const to=ids.size===1?esc(g.players[last.to].name):ids.size+' 人'
    const time=g.rules.mode==='echo'?'下轮攻击':delayed?'待命中':'攻击'
    const blocked=hits.reduce((n,a)=>n+(a.hit?.blocked||0),0)
    const queued=g.rules.mode==='echo'?hits.filter(a=>a.m.step===count-1):[]
    return button('turn',source+' → '+to,time+' '+amount+(blocked?' · 被挡 '+blocked:''),
      queued.length?routeData(routesOf(g,queued)):'')
  }
  const detail=playChanges(play).split(' · ')[0].replace(/^自身/,'')
  const target=play.to!==p.id&&g.players[play.to]
  const label=esc(card?.name||'出牌')+(target?' → '+esc(target.name):'')
  return button('turn',label,detail||'已出 '+count+' / '+g.rules.limit)
}

function myTurnPanel(g){
  const p=g.players[g.me],forecasts=g.players.map(t=>forecastOf(g,t))
  const book=orderBook(g,forecasts),orders=currentOrders(g,p,book)
  const inbound=book.now.filter(a=>a.to===p.id&&a.attack)
  const sources=[...new Set(inbound.map(a=>a.from))].map(id=>
    esc(g.players[id].name)+' '+sum(inbound.filter(a=>a.from===id),'attack'))
  const timing=g.rules.mode==='echo'?'下轮攻击':g.rules.mode==='relay'?'待命中':'本轮攻击'
  const attacks=attackRows(orders)
  const targets=[...new Set(attacks.map(a=>a.to))].map(id=>{
    const hits=attacks.filter(a=>a.to===id)
    const blocked=hits.reduce((n,a)=>n+(a.hit?.blocked||0),0)
    const points=hits.map(a=>a.attack)
    const formula=points.length>1?points.join(' + ')+' = ':''
    return `<p>${timing} → ${esc(g.players[id].name)}　<b>${formula}${sum(hits,'attack')}</b>${blocked?' · 被挡 '+blocked:''}</p>`
  }).join('')
  return `<section class="orders"><div class="arrival"><h3>第 ${g.round} 轮 · 已出 ${p.played.length} / ${g.rules.limit}　剩余 ${p.energy} 能量</h3>
    <p class="forecast">${dangerLine(g,p,forecasts[g.me])}</p>
    ${sources.length?'<p>攻击来自　'+sources.join(' ＋ ')+'</p>':''}${targets}
    ${g.rules.mode!=='clash'&&attacks.length?'<small>实际掉血取决于命中时的防御。</small>':''}</div>
    ${p.played.length?playRows(g,p,p.played,orders):'<p>本轮还没出牌。</p>'}</section>`
}
function receivedSummary(hits,round,names){
  const delayed=hits.some(h=>h.round&&h.round<round)
  if(delayed&&hits.some(h=>h.round!==hits[0].round))return arrivedHits(hits,round,names)
  const source=delayed?'第 '+hits[0].round+' 轮打出 · ':''
  const parts=[]
  for(const hit of hits){
    const text=hitReview([hit]),last=parts.at(-1)
    const simple=!hit.blocked&&!hit.times&&!hit.wuppy&&!hit.pet&&!hit.buffered&&!hit.coated&&!hit.nether
    if(simple&&last?.simple&&last.text===text)last.count++
    else parts.push({text,simple,count:1})
  }
  return source+esc(names[hits[0].id])+' · '+parts.map(({text,count})=>text+(count>1?' ×'+count:'')).join('、')
}
function receivedLine(row,frame,names){
  const hits=row.hits.filter(h=>h.value)
  if(!hits.length)return ''
  // Group consecutive packets only. Reordering by attacker would obscure
  // which hit used up the remaining block, especially in relay.
  const totals=new Map(),groups=[]
  for(const hit of hits){
    totals.set(hit.id,(totals.get(hit.id)||0)+hit.value)
    if(groups.at(-1)?.[0].id!==hit.id)groups.push([])
    groups.at(-1).push(hit)
  }
  const lines=groups.map(group=>receivedSummary(group,frame.round,names))
  const label=hits.length===1?'来袭':'来袭 '+row.attack
  if(lines.length===1&&(hits.length===1||lines[0].length<=22))return '<p class="hit-line"><b>'+label+'</b> '+lines[0]+'</p>'
  const summary=totals.size===1?esc(names[hits[0].id])+' · '+hits.reduce((n,h)=>n+(h.times||1),0)+' 次命中':
    [...totals].map(([id,n])=>esc(names[id])+' '+n).join(' ＋ ')
  return `<details class="settled-hits" data-entry="${frame.seq}-hits-${row.id}">
    <summary><b>${label}</b><span>${summary}</span></summary>
    ${lines.map(line=>'<p>'+line+'</p>').join('')}</details>`
}
function resolvedPanel(g,report){
  const groups=reportRounds(g,report)
  const current=report.frames.at(-1).seq===g.last?.seq
  return `<section class="turn-history"><header><h3>${report.title}</h3>
    ${report.earned?'<p class="round-income">'+esc(report.earned)+'</p>':''}</header>
    ${g.rules.mode==='relay'&&current?relayPending(g):''}
    ${groups.map(group=>resolvedRound(g,group,groups.length>1)).join('')}</section>`
}
function resolvedRound(g,report,cross){
  const names=g.players.map(p=>p.name),teams=g.players.map(p=>p.team)
  const senders=g.players.map(p=>p.id===g.me?'你':p.name)
  const me=report.rows[g.me]
  const relay=g.rules.mode==='relay',actions=relay?relayActions(report):[]
  const order=relay?actions.map(a=>a.event.id):[me.id]
  const rows=[...new Set([...order.map(id=>report.rows[id]),...report.rows])]
  const summary=report.frames.map(f=>scoreReport(f,names,teams)).join('')
  const frame=report.frames.at(-1)
  return `<div class="impact-routes">${cross?'<strong>第 '+frame.round+' 轮</strong>':''}${impactRoutes(g,report)}</div>
    ${g.result?.tiebreak&&frame.seq===g.last?.seq?'<p>'+tieBreakText(g)+'</p>':''}${summary}
    ${rows.filter(r=>r.events.length||r.restored).map(row=>{
      const name=row===me?'你':esc(names[row.id])
      const notes=row.events.map(e=>impactNotes(e)).filter(Boolean)
      if(row.events.at(-1)?.carried)notes.push('保留格挡 '+row.events.at(-1).carried)
      if(row.heal)notes.push('击杀回复 '+row.heal)
      if(row.giftHeal)notes.push('旅途回复 '+row.giftHeal)
      if(row.afterHeal)notes.push('战后回复 '+row.afterHeal)
      const outcome=['挡下 '+row.blocked,'<b class="'+(row.loss?'loss':'safe')+'">掉血 '+row.loss+'</b>']
      if(row.hp!=null)outcome.push(row.hp?'剩余 '+row.hp+' 血':'倒下')
      return `<article data-seat="${row.id}" data-round="${frame.round}"><h4>${seatPin(row.id)}${name} <span>${outcome.join(' · ')}</span></h4>
        ${lossEquation(row)}
        ${row.events.map(bottleReport).join('')}
        ${receivedLine(row,frame,senders)}
        ${notes.length?'<p>'+notes.join(' · ')+'</p>':''}
        ${row.plays.length?`<details class="settled-cards" data-entry="${frame.seq}-${row.id}">
          <summary><b>出牌 ${row.plays.length} 张</b><span>${compactPlays(row.plays)}</span></summary>
          ${playSequence(g,g.players[row.id],row.plays)}</details>`:''}</article>`
    }).join('')}`
}
function turnPanel(g,review,scene){
  const fall=!scene&&eliminationFrame(g),mine=fall&&review==='fall'
  const report=mine?eliminationReport(g,fall):scene||lastReport(g)
  const live=g.phase==='play'&&!scene
  const resolved=report&&(review||!live)
  const tab=(id,label,on)=>btn(id,label,'',`aria-pressed="${!!on}"`)
  const title=mine?'我的出局':resolved?'最近结算':'我的出牌'
  const tabs=fall?tab('fall','我的出局',mine)+tab('resolved','最近结算',!mine):
    live&&report?tab('turn','我的出牌',!resolved)+tab('resolved','最近结算',resolved):'<h2>'+title+'</h2>'
  const heading=`<nav class="turn-tabs">${tabs}${btn('log','战报'+icon('arrow',14),'text-btn','aria-label="完整战报"')}</nav>`
  return popup(title,resolved?resolvedPanel(g,report):myTurnPanel(g),'medium orders-dialog turn-dialog',{heading})
}
function promptLine(g,p,chosen,valid,can,x){
  if(!can&&relayBrawl(g))return initiativeLine(g)
  if(!p.hp)return '你已出局，正在观战'
  if(!can)return g.active===null?'已结束回合，等待其他玩家…':esc(g.players[g.active].name)+' 正在行动'
  if(p.owing)return `<b>点选 ${p.owing} 张手牌弃置</b>`
  if(chosen){
    const c=cards[chosen]
    const aim=valid.length===1?liveText(g,p,c):''
    return `<b>${esc(c.name)}</b> · 选择${c.target==='ally'?'队友':'敌人'}${aim?'（'+aim+'）':''}`
  }
  const source=g.rules.mode==='echo'&&g.players.length>2&&g.round>1?'<span class="source-round">第 '+(g.round-1)+' 轮出牌 →</span>':''
  return `<span class="forecast" aria-live="polite">${source}${dangerLine(g,p,x)}</span>`
}
function blockedLabel(message){
  if(message.startsWith('目前没有箭'))return '没有箭'
  if(message.startsWith('球位为空'))return '球位为空'
  if(message.startsWith('药水栏已满'))return '药水已满'
  if(message.includes('出牌上限'))return '已达出牌上限'
  if(message.includes('生命不足'))return '生命不足'
  if(message==='此牌不能打出')return '不可打出'
  return message.length<=7?message:'条件未满足'
}
function choiceOverlay(p){
  const q=p.kit.requests[0]
  return `<section class="choice-stage"><div class="panel">
    <header><div><h2>${esc(q.label)}${q.count>1?' · 还需 '+q.count+' 张':''}</h2>
    <small>${q.zone==='pile'?'抽牌堆 · 顺序隐藏':q.zone==='bin'?'弃牌堆':q.zone==='hand'?'我的手牌':'选择后继续出牌'}</small></div>
    <div>${p.undo?btn('undo',icon('undo')+'撤回','secondary'):''}
    ${q.optional?btn('resolve-card','完成','primary','data-i="-1"'):''}</div></header>
    ${q.options.length>6?'<input id="choice-search" type="search" placeholder="搜牌名、效果或费用" aria-label="筛选可选牌" autocomplete="off">':''}
    <div class="choices">${q.options.map((id,i)=>card(id,'resolve-card',`data-i="${i}"`,'',i<9?String(i+1):'')).join('')}<p class="empty" hidden>没有匹配的牌</p></div>
    </div></section>`
}
function board(g,pref,select,room,filter){
  const me=g.me,p=g.players[me],can=isActive(g,p)
  const top=header(g,pref,room)
  if(g.phase==='break')return intermission(g,p,top)
  if(g.phase==='journey')return travelScreen(g,p,top)
  if(g.phase==='reward')return `<section class="screen interior choosing">${top}${cardReward(g,p)}</section>`
  if(g.phase==='pick'||g.phase==='boon')
    return `<section class="screen interior choosing">${top}${g.phase==='pick'?draft(g,p,filter):boon(g,p)}</section>`
  if(g.phase==='done')return results(g,room)
  const held=reservedIndex(g,p)
  const canHold=can&&!p.owing&&!hasChoice(p)&&g.rules.reserve&&p.hand.some((_,i)=>canReserve(g,p,i))
  const picking=canHold&&select==='reserve'
  const chosen=can?p.hand[select]:null
  const valid=chosen?targets(g,p,cards[chosen]):[]
  const eligible=valid.map(t=>t.id)
  const forecasts=g.players.map(q=>forecastOf(g,q))
  const fatal=can&&p.hp>0&&forecasts[me].hp===0&&!p.owing&&!hasChoice(p)&&!picking
  const orders=orderBook(g,forecasts)
  const render=q=>unit(g,q,eligible,!!chosen,room,forecasts[q.id],orders,chosen?select:-1)
  const a=[p,...g.players.filter(q=>q.team===p.team&&q.id!==me)]
  const b=g.players.filter(q=>q.team!==p.team)
  const shortKit=p.kit?.slots?'球位 '+p.kit.orbs.length+'/'+p.kit.slots:kitBadges(p.kit).slice(0,2).join(' · ')
  const roleMeter=p.kit?.slots?shortKit+' · 集中 '+p.kit.focus:shortKit
  const receipt=turnButton(g,p,orders)
  const discarding=can&&p.owing>0
  const reasons=p.hand.map((k,i)=>picking?!canReserve(g,p,i):discarding?'':reason(g,p,cards[k]))
  const playable=can&&!picking&&!discarding&&!hasChoice(p)
  const available=reasons.filter(msg=>!msg).length
  const count=playable?'<small class="can-count">'+(available?'可出 '+available:'暂无可出')+'</small>':''
  const size=p.hand.length
  const watching=!can&&relayBrawl(g)
  const shortHand=size>6&&p.hand.every(key=>cards[key].name.length<=4&&cards[key].desc.length<=16)
  const layout=(size>=4?' split-hand':'')+(size>6?' packed':'')+(shortHand?' short-faces':'')
  return `<section class="board screen ${g.rules.mode} ${g.players.length>2?'multi':''} ${g.players.length===4?'four':''}${relayBrawl(g)?' rotating':''}${watching?' watching':''}">
    <div class="scenery"></div>${top}
    ${can&&hasChoice(p)?choiceOverlay(p):''}
    <div class="field ${chosen?'aiming':''}">
      <div class="side left" style="--units:${a.length}">${a.map(render).join('')}</div>
      ${g.players.length===2&&g.active===null?exchange(g,p,b[0],forecasts,orders):'<span class="versus">VS</span>'}
      <div class="side right" style="--units:${b.length}">${b.map(render).join('')}</div>
    </div>
    <div class="dashboard">
      <div class="prompt">
        <div class="owned">${p.kit?btn('own',esc(roleMeter||schools[p.school].relic),'role-meter'):''}${p.relics.map(k=>btn('own',art(relics[k].art),'tiny-relic',`title="${relics[k].name} · ${relics[k].desc}"`)).join('')}</div>
        <div class="instruction">${picking?'<b>点一张留到下轮</b> · 下轮少抽 1 张':promptLine(g,p,chosen,valid,can,forecasts[me])}</div>
        ${receipt}
      </div>
      <div class="playzone">
        <div class="resources">
          ${btn('own',`<span class="energy">${icon('bolt',25)}<b>${p.energy}</b></span><small class="energy-name">能量</small>${shortKit?'<small class="compact-kit">'+esc(shortKit)+'</small>':''}`,'energy-btn')}
          ${btn('hand',icon('search',16)+'<span>手牌 '+p.hand.length+'</span>'+count,'pile-btn hand-lookup','title="查找手牌与牌堆 (H)"')}
          ${receipt}
          ${btn('draw',icon('deck',20)+`抽牌堆 ${p.pile.length}`,'pile-btn')}
        </div>
        <div id="hand" class="hand${layout}" style="--n:${Math.max(size,1)};--columns:${Math.max(1,Math.ceil(size/2))}">
        ${p.hand.map((k,i)=>{
          const msg=reasons[i],blocked=playable&&msg
          const why=blocked?` title="${esc(msg)}" aria-description="${esc(msg)}"`:''
          return card(k,'card',`data-i="${i}" data-key="${k}" aria-disabled="${!!msg}"`+why,
            (msg?'unavailable ':discarding?'discarding ':picking?'hold-option ':'')+(held===i?'held ':'')+(i===select?'chosen':''),
            pref.keys&&i<9?String(i+1):'',blocked?blockedLabel(msg):liveText(g,p,cards[k],i),cardExpense(p,cards[k]))
        }).join('')||watchRelay(g,orders)||`<p class="empty">${!p.hp?'观战中':p.lock?'等待下一轮…':'手牌已出完'}</p>`}
        </div>
        <div class="actions${canHold?' reservable':''}">
          ${btn('undo',icon('undo',16)+'撤回','undo',can&&p.undo?'':'disabled')}
          ${canHold?btn('reserve',picking?'取消':held>=0?'取消留牌':'留牌','reserve-btn'+(picking||held>=0?' active':''),'title="留 1 张手牌，下轮少抽 1 张"'):''}
          ${watching&&!room&&p.hp&&g.players[g.active]?.bot?btn('relay-skip','快进到我','secondary end relay-skip','title="跳过剩余 AI 动画，保留结算"'):
            chosen?btn('cancel','取消瞄准','secondary end'):fatal?btn('end','结束回合','primary end fatal-end','aria-label="结束回合，按当前攻防预计会倒下" title="现在结束回合，预计会倒下"'):
            btn('end',can?'结束回合':p.hp===0?'观战中':p.lock?'已结束':'等待中','primary end',can&&!p.owing&&!hasChoice(p)&&!picking?'':'disabled')}
          ${btn('discard',icon('cycle',18)+`弃牌堆 ${p.bin.length}`,'pile-btn')}
        </div>
      </div>
      <div class="belt">${btn('deck',icon('deck',16)+'我的牌组 '+p.deck.length,'text-btn')}
        <span>${p.played.length?'已出 '+p.played.length+' / '+g.rules.limit+'　'+compactPlays(p.played):can&&relayBrawl(g)?initiativeLine(g):g.round===1?modes[g.rules.mode].brief:''}</span>
        ${btn('spent','消耗区 '+p.spent.length,'text-btn')}</div>
    </div></section>`
}
function fallLink(g){
  const frame=eliminationFrame(g)
  return frame?btn('fall','我的出局','text-btn fall-link',`title="回看第 ${frame.round} 轮出局原因"`):''
}
function intermission(g,me,top){
  const names=g.players.map(p=>p.name),teams=g.players.map(p=>p.team)
  const falls=latestFrames(g).map(f=>knockoutLines(f,names,teams)).join('')
  const ready=g.players.filter(p=>p.lock).length
  return `<section class="screen interior intermission">${top}
    <main class="panel bout-summary">
      <p class="bout-goal">先到 ${g.rules.scoreGoal} 分 · 本局共 ${g.round} 轮</p>
      <h1>第 ${g.series.bout} 局结束</h1>
      ${scoreboard(g)}
      <div class="bout-record">${falls||'<p>本局无人倒下。</p>'}${fallLink(g)}</div>
      <p>保留构筑和旅途收获，回满生命、重置战斗状态。</p>
      <div class="ready-list">${g.players.map(p=>`<span class="${p.lock?'ready':''}">${esc(p.name)}${p.id===me.id?'（我）':''} · ${p.lock?'已就绪':'未就绪'}</span>`).join('')}</div>
      <p class="ready-count">${ready} / ${g.players.length} 人就绪 · 全员确认后开始第 ${g.series.bout+1} 局</p>
      <div class="result-actions">
        ${btn('log',icon('note',16)+'本局战报','secondary')}
        ${btn('end',me.lock?'已就绪':'下一局','primary',me.lock?'disabled':'')}
      </div>
    </main>
  </section>`
}
function results(g,room){
  const draw=g.result.team===null,win=g.result.team===g.players[g.me].team
  const winners=g.players.filter(p=>p.team===g.result.team).map(p=>esc(p.name)).join('、')
  const length=g.series?`共 ${g.series.bout} 局 · ${g.series.rounds+g.round} 轮`:'第 '+g.round+' 轮'
  return `<section class="screen interior results"><div class="panel summary">
    ${icon(win?'trophy':draw?'shield':'swords',44)}
    <h1 class="${win?'':'no-win'}">${outcome(g)}</h1>
    ${!draw&&g.players.length>2?'<p class="victors">获胜方　<b>'+winners+'</b></p>':''}
    <p>${formats[g.rules.format].label} · ${modes[g.rules.mode].label} · ${length}　${goldBalance(g.players[g.me])}</p>
    ${g.series?scoreboard(g)+decidingRound(g):''}
    ${g.result.stalled?'<p>连续 3 局无人得分，按当前比分结算。</p>':''}
    ${g.result.tiebreak?'<p>'+tieBreakText(g)+'</p>':''}
    <div class="table"><div class="tr"><span>玩家</span><span>伤害</span><span>格挡</span><span>出牌</span><span>生命</span></div>
    ${g.players.map(p=>`<div class="tr ${p.team===g.result.team?'won':''}"><span>${pawn(p.school,p.id)}<b>${esc(p.name)}${p.id===g.me?'（我）':''}</b></span><span>${p.stats.damage}</span><span>${p.stats.blocked}</span><span>${p.stats.played}</span><span>${p.hp}</span></div>`).join('')}</div>
    <div class="result-links">${fallLink(g)}${g.last?btn('resolved','最近结算','text-btn'):''}${g.series?btn('log',icon('note',16)+'全场战报','text-btn'):''}${btn('recap',icon('note',16)+'逐轮复盘','text-btn')}${publicDeckLink(g)||btn('deck',icon('deck',16)+'最终牌组','text-btn')}</div>
    <div class="result-actions">
    ${btn('quit',room?'离开房间':'返回主菜单','secondary')}
    ${room?room.me===room.host?btn('return-room','回到房间','primary'):'<small>等待房主返回房间</small>':btn('setup-again','调整设置','secondary')+btn('rematch','再来一局','primary')}</div>
  </div></section>`
}
function recap(history,names,recorded,teams){
  const search=history.length?recordSearch(names,'全场出牌 · 从前到后'):'<p>本场没有出牌记录。</p>'
  return `${search}<div class="recap">${history.map(frame=>`<section data-record><h4>${frameLabel(frame)}${frame.by?.length===1?' · '+esc(names[frame.by[0]])+' 行动':''}</h4>${scoreReport(frame,names,teams)}${frame.events.map(e=>{
    const moves=e.plays.map((m,i)=>{
      const c=cards[m.key]
      const name=recorded?.[m.key]||c?.name||'已移除的牌'
      const all=m.all||c?.name===name&&c.all
      const same=c?.name===name
      const target=all?'全体敌人':same&&c.random?'随机敌人':same&&(c.team||c.choir)?'施放方全体':m.to===e.id?'自身':esc(names[m.to])
      const extra=[m.auto?'自动':m.cost!=null?m.cost+' 费':'',playChanges(m)].filter(Boolean).join(' · ')
      return `<span class="brief-play"><i>${i+1}</i><b>${esc(name)}</b> → ${target}<small>${extra}</small></span>`
    }).join('')
    const hits=arrivedHits(e.hits,frame.round,names,recorded)
    const notes=impactNotes(e,'　')
    return `<p data-actor="${esc(e.id)}"><strong>${esc(names[e.id])}</strong>${e.drinks?.length?'<small>使用药水 · '+e.drinks.map(esc).join('、')+'</small>':''}${moves||'　未出牌'}${hits?'<span class="review-hits">'+hits+'</span>':''}
      <small>来袭 ${e.damage||0}　挡下 ${e.blocked}${notes?'　'+notes:''}　掉血 ${e.lost+e.reflect+e.fatigue}　剩余生命 ${e.hp}</small></p>`
  }).join('')}${roadReport(frame)}</section>`).join('')}</div>`
}

;
// insight






const isLandscapePhone=()=>window.matchMedia?.('(orientation:landscape) and (min-width:541px) and (max-width:1100px) and (max-height:510px)')?.matches

// A clipped last card may expose only a few pixels. Keep the controls
// outside the scroll container so they don't change its width or grid.
function bindHandScroll(root,instant,drawHint){
  let refresh
  window.addEventListener('resize',()=>refresh?.())
  return ()=>{
    refresh=null
    const hand=root.querySelector('#hand')
    if(!hand?.parentElement)return
    const cards=[...hand.querySelectorAll('[data-act="card"]')]
    const make=right=>{
      const button=document.createElement('button')
      button.type='button'
      button.className='hand-edge '+(right?'forward':'backward')
      button.hidden=true
      button.setAttribute('aria-controls','hand')
      hand.parentElement.append(button)
      button.addEventListener('click',()=>{
        const page=Math.max(1,hand.clientWidth-(cards[0]?.offsetWidth||0)-16)
        hand.scrollBy({left:right?page:-page,behavior:instant()?'instant':'smooth'})
      })
      return button
    }
    let edges
    refresh=()=>{
      if(!hand.isConnected)return
      drawHint?.(hand)
      const overflow=hand.scrollWidth-hand.clientWidth
      if(overflow<6&&!edges)return
      edges??=[make(false),make(true)]
      const box=hand.getBoundingClientRect(),slots=cards.map(c=>c.getBoundingClientRect())
      const hint=cards.findIndex(c=>c.dataset.assist==='main'||c.dataset.assist==='remove')
      for(const [right,button] of edges.entries()){
        const n=slots.filter(r=>right?r.right>box.right+3:r.left<box.left-3).length
        button.hidden=!n||(right?hand.scrollLeft>=overflow-2:hand.scrollLeft<=2)
        if(button.hidden)continue
        const towards=hint>=0&&(right?slots[hint].right>box.right+3:slots[hint].left<box.left-3)
        button.style.top=hand.offsetTop+hand.offsetHeight/2+'px'
        button.style.left=hand.offsetLeft+(right?hand.offsetWidth:0)+'px'
        if(button.dataset.count===String(n)&&button.classList.contains('hint-edge')===towards)continue
        button.classList.toggle('hint-edge',towards)
        button.dataset.count=n
        button.innerHTML='<b>'+(right?'›':'‹')+'</b>'+n
        button.title='向'+(right?'右':'左')+'查看 '+n+' 张手牌'+(towards?'，含推荐牌':'')
        button.setAttribute('aria-label',button.title)
      }
    }
    // A wide gesture at either end of the hand can trigger browser history.
    // Keep ordinary scrolling native and leave multi-touch to the browser.
    let startX
    hand.addEventListener('touchstart',e=>{
      startX=isLandscapePhone()&&e.touches.length===1?e.touches[0].clientX:null
    },{passive:true})
    hand.addEventListener('touchmove',e=>{
      if(startX==null||!e.cancelable||e.touches.length!==1)return
      const dx=e.touches[0].clientX-startX
      const atEdge=dx>0?hand.scrollLeft<=1:hand.scrollLeft+hand.clientWidth>=hand.scrollWidth-1
      if(atEdge||hand.querySelector('.dragging'))e.preventDefault()
    },{passive:false})
    hand.addEventListener('scroll',refresh,{passive:true})
    hand.addEventListener('transitionend',e=>{
      if(e.propertyName==='transform'&&e.target.dataset.assist==='main')drawHint?.(hand)
    })
    refresh()
  }
}

// Capture positions before the command. The matching view arrives later
// in a room. Exclude the exact slot that left, including duplicate cards.
function handTransition(root,removed){
  const hand=root.querySelector('#hand')
  if(!hand?.querySelectorAll)return
  const byKey=new Map()
  for(const el of hand.querySelectorAll('[data-act="card"]')){
    if(Number(el.dataset.i)===removed)continue
    const key=el.dataset.key
    if(!byKey.has(key))byKey.set(key,[])
    byKey.get(key).push(el.getBoundingClientRect())
  }
  return duration=>{
    const slides=[]
    for(const el of root.querySelectorAll('#hand [data-act="card"]')){
      const old=byKey.get(el.dataset.key)?.shift(),box=el.getBoundingClientRect()
      if(!box.width)continue
      if(!old||Math.abs(old.top-box.top)>box.height/2){
        // Do not fly across another row or cover a playable card.
        slides.push([el,{translate:'0 8px',opacity:.62}])
      }else{
        const offset=old.left+old.width/2-(box.left+box.width/2)
        const limit=Math.min(36,box.width*.3)
        if(Math.abs(offset)>2)slides.push([el,{translate:Math.max(-limit,Math.min(offset,limit))+'px 0'}])
      }
    }
    for(const [el,start] of slides)el.animate?.([start,{translate:'0 0',opacity:1}],{duration,easing:'ease-out'})
  }
}

// Compute on demand from the player's view. There is no command, draw,
// private opponent state or change to the currently selected hand slot.
function inspectPlay(g,index){
  if(g?.phase!=='play')return
  const p=g.players[g.me],c=cards[p.hand[index]]
  if(!c||p.owing||hasChoice(p))return
  const why=reason(g,p,c)
  if(why)return {why,rows:[]}
  const options=aimTargets(g,p,c)
  if(c.random&&options.length>1)return {why:'随机命中敌人，目标在出牌时确定',rows:[]}
  const rows=[]
  for(const t of options){
    const aim=dragForecast(g,index,t.id)
    if(!aim)continue
    rows.push({id:t.id,name:t.id===p.id?'你':t.name,aim,label:aimLabel(g,t,aim),parts:aimDetails(g,t,aim)})
  }
  return rows.length?{rows}:undefined
}

function inspectionText(g,info){
  if(!info)return ''
  return `<section class="hand-insight"><h3>第 ${g.round} 轮 · 出牌预览</h3>
    ${info.why?'<p>'+esc(info.why)+'</p>':info.rows.map(row=>
      '<p><b>'+esc(row.name)+'</b>　'+row.parts.map(esc).join(' · ')+'</p>').join('')}</section>`
}

// The cue is an overlay. Hiding it must not change hand height or move
// the next hit target under a mouse or finger.
function showOutlook(root,title,parts){
  const prompt=root.querySelector('.prompt')
  if(!prompt||!parts.length||prompt.querySelector('.trace-controls'))return
  const cue=document.createElement('span')
  cue.className='play-outlook'
  cue.setAttribute('role','status')
  cue.innerHTML='<b>'+esc(title)+'</b>'+parts.map(part=>'<span>'+esc(part)+'</span>').join('')
  prompt.append(cue)
  // Narrow windows keep the essential numbers. Full text is in the inspector.
  while(cue.scrollWidth>cue.clientWidth+1&&cue.childElementCount>2)cue.lastElementChild.remove()
  if(cue.scrollWidth>cue.clientWidth+1)cue.firstElementChild.remove()
  return ()=>cue.remove()
}

// Temporary highlights belong to one read-only preview. Restore the
// original cells and label on leave, cancel, drag across seats or repaint.
function showAimImpact(root,unit,target,aim,includeDefense=true){
  const revert=[]
  if(aim.totals&&aim.after!=null)revert.push(highlightImpact(root,unit,target,aim))
  if(includeDefense&&aim.defenses?.length){
    for(const defense of aim.defenses){
      const own=root.querySelector('.unit[data-i="'+defense.id+'"]')
      if(own)revert.push(highlightImpact(root,own,{id:defense.id,hp:defense.life,max:defense.max},defense))
    }
    const meter=unit.querySelector('.meters [data-attack]')
    if(meter&&Number(meter.dataset.attack)===aim.counter.from){
      const old=meter.textContent
      meter.textContent=old.replace(String(aim.counter.from),aim.counter.from+'→'+aim.counter.to)
      revert.push(()=>{meter.textContent=old})
    }
    const summary=root.querySelector('.exchange .strike-source')
    if(summary){
      const old=summary.textContent
      summary.textContent='来袭 '+aim.counter.from+' → '+aim.counter.to
      revert.push(()=>{summary.textContent=old})
    }
  }
  if(revert.length)return ()=>{for(const restore of revert.slice().reverse())restore()}
}
function highlightImpact(root,unit,target,aim){
  const hp=unit.querySelector('.hp'),label=hp.querySelector('b'),original=label.textContent
  const loss=unit.querySelector('.net-loss'),oldLoss=loss?.textContent
  const stripe=document.createElement('i')
  stripe.className='hp-loss aim-loss'+(aim.after>aim.hp?' restored':'')
  stripe.style.left=100*Math.min(aim.after,aim.hp)/target.max+'%'
  stripe.style.width=100*Math.abs(aim.hp-aim.after)/target.max+'%'
  hp.insertBefore(stripe,label)
  label.textContent=target.hp+' → '+aim.after
  if(loss)loss.textContent=aim.after<target.hp?'−'+(target.hp-aim.after):''
  const {attack,shield,lose}=aim.totals
  const values=[String(attack),String(shield),lose?'−'+lose:'0']
  const changes=[]
  const update=(cell,text,cls)=>{
    const old=cell.textContent,style=cell.className
    if(text===old)return
    cell.textContent=text
    cell.className=(cls||style)+' preview-value'
    changes.push(()=>{cell.textContent=old;cell.className=style})
  }
  const cells=root.querySelectorAll('.exchange-grid [data-forecast="'+target.id+'"]')
  cells.forEach((el,i)=>update(el,values[i],i===2?(lose?'lost':'saved'):''))
  if(changes.length)update(root.querySelector('.exchange .time-label small'),'出牌后')
  return ()=>{
    stripe.remove()
    label.textContent=original
    if(loss)loss.textContent=oldLoss
    for(const undo of changes)undo()
  }
}

function bindInspection(root,current){
  let card,clear
  const reset=()=>{
    clear?.()
    clear=card=null
  }
  const peek=e=>{
    if(e.pointerType==='touch'||e.buttons)return
    const el=e.target.closest?.('#hand [data-act="card"]')
    if(!el||el===card||e.type==='focusin'&&!el.matches(':focus-visible'))return
    reset()
    const g=current()
    if(!g||root.querySelector('.trace-controls'))return
    const index=Number(el.dataset.i),info=inspectPlay(g,index)
    if(!info)return
    card=el
    const c=cards[el.dataset.key],changes=[]
    for(const row of info.rows){
      const unit=root.querySelector('.unit[data-i="'+row.id+'"]')
      const status=unit?.querySelector('.statusbar')
      if(!status||!row.label)continue
      // A single-target choice never previews multiple simultaneous hits.
      if(info.rows.length===1||row.aim.group){
        const restore=showAimImpact(root,unit,g.players[row.id],row.aim,row===info.rows[0])
        if(restore)changes.push(restore)
      }
      const badge=document.createElement('strong')
      badge.className='outlook-badge'
      badge.textContent=row.label
      status.append(badge)
      changes.push(()=>badge.remove())
    }
    const groupCounter=c.all&&info.rows.find(row=>row.aim.counter)
    const parts=info.why?[info.why]:info.rows.length===1?info.rows[0].parts.slice(0,4):
      groupCounter?[groupCounter.parts[0],'作用于全体',...info.rows.filter(row=>row.aim.counter?.share).map(row=>row.name+' −'+row.aim.counter.share)]:
      [c.all||c.team||c.choir?'作用于全体':c.target==='ally'?'选择队友':'选择敌人',
        info.rows.find(row=>row.aim.uncertain)?.aim.uncertain,...info.rows.map(row=>row.name+' '+row.label)].filter(Boolean)
    const remove=showOutlook(root,c.name,parts)
    clear=()=>{remove?.();for(const undo of changes)undo()}
  }
  const leave=e=>{if(card&&card.contains(e.target)&&!card.contains(e.relatedTarget))reset()}
  document.addEventListener('pointermove',peek)
  document.addEventListener('focusin',peek)
  document.addEventListener('pointerout',leave)
  document.addEventListener('focusout',leave)
  window.addEventListener('blur',reset)
  return reset
}

;
// core/packs



// External packs are data only. Never evaluate scripts, markup, paths or URLs.
const fields={
  角色:'character',生命:'hp',天赋:'trait',卡名:'name',初始张数:'copies',费用:'cost',
  伤害:'hit',段数:'times',格挡:'guard',抽牌:'draw',弃牌:'discard',
  虚弱:'weak',易伤:'vulnerable',脆弱:'frail',中毒:'venom',全体:'all',消耗:'exile',
  固有:'innate',保留:'keep',虚无:'ethereal',力量:'power',敏捷:'dex',能量:'energy',
  下轮能量:'next',燃血:'pay',回复:'heal',反震:'thorns',援护:'aid',净化:'clean',
  不能打出:'unplayable',滞留伤害:'burden',电荷:'charge',魂火:'soul',变动效果:'mod'
}
const flags=['all','exile','innate','keep','ethereal','clean','unplayable']
const nums={hit:250,times:12,guard:250,draw:10,discard:9,weak:12,vulnerable:12,frail:12,venom:24,power:6,dex:6,
  energy:10,next:10,pay:200,heal:200,thorns:100,aid:250,burden:250,charge:6,soul:6}
const modifiers={
  rage:'每损 12 生命 +2 伤害',toxic:'已中毒 +5 伤害',chain:'此前每出一牌 +3 伤害',
  dance:'此前每出一牌 +3 格挡',zap:'放电，每点 +3 伤害',field:'每点电荷 +1 伤害',
  flux:'每点电荷 +1 格挡',recycle:'放电，每 2 点 +1 能量',reap:'耗尽魂火，每点伤害 +2、回复 1',
  spirit:'每点魂火 +1 伤害',bash:'加一半格挡的伤害，上限 10'
}
const present=x=>x!==undefined&&x!==null&&x!==''
function text(value,what,max){
  if(typeof value!=='string'||!value.trim()||Array.from(value.trim()).length>max||/[\p{Cc}\p{Cf}<>]/u.test(value))
    throw Error(what+'需为 1 至 '+max+' 个可见字符')
  return value.trim()
}
function num(x,what,max,min=0){
  if(typeof x==='string'&&/^\d+$/.test(x))x=Number(x)
  if(!Number.isInteger(x)||x<min||x>max)throw Error(what+'需为 '+min+' 至 '+max+' 的整数')
  return x
}
function flag(x,what){
  if([1,'1',true,'true','是'].includes(x))return true
  if([0,'0',false,'false','否'].includes(x))return false
  throw Error(what+'只能写 1 或 0')
}
function pic(x){
  if(!present(x))return ''
  if(typeof x!=='string'||x.length>720000||!/^data:image\/(?:png|jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(x))
    throw Error('插图仅支持 520 KB 左右以内的内嵌 PNG、JPEG 或 WebP')
  return x
}
function only(row,allowed){
  if(!row||typeof row!=='object'||Array.isArray(row))throw Error('需要一条记录')
  const unknown=Object.keys(row).filter(k=>!allowed.includes(k))
  if(unknown.length)throw Error('无法识别字段「'+unknown[0].slice(0,40)+'」，未替换或忽略该效果')
}

function describeCustomCard(c){
  return [c.innate&&'固有',c.unplayable&&'不能打出',c.pay&&'燃血 '+c.pay,
    c.hit&&(c.hit+(c.times>1?'×'+c.times:'')+' 伤害'),c.guard&&c.guard+' 格挡',c.weak&&'虚弱 '+c.weak,
    c.vulnerable&&'易伤 '+c.vulnerable,c.frail&&'脆弱 '+c.frail,c.venom&&'中毒 '+c.venom,
    c.mod&&modifiers[c.mod],c.aid&&'援护 '+c.aid,c.clean&&'净化',c.thorns&&'反震 '+c.thorns,
    c.heal&&'回复 '+c.heal,c.draw&&'抽 '+c.draw,c.discard&&'弃 '+c.discard,c.power&&'力量 +'+c.power,
    c.dex&&'敏捷 +'+c.dex,c.energy&&'能量 +'+c.energy,c.next&&'下轮能量 +'+c.next,c.charge&&'电荷 +'+c.charge,
    c.soul&&'魂火 +'+c.soul,c.burden&&'留在手中受 '+c.burden+' 伤害',c.keep&&'保留',c.exile&&'消耗',
    c.ethereal&&'虚无'].filter(Boolean).join('，')+'。'
}
function makeCard(row,id,color){
  only(row,['name','cost','copies','mod','image',...flags,...Object.keys(nums)])
  const c={id,color,name:text(row.name,'卡名',14),cost:num(row.cost??0,'费用',9),image:pic(row.image)}
  for(const k of flags)if(present(row[k])&&flag(row[k],k))c[k]=true
  for(const [k,max] of Object.entries(nums))if(present(row[k])){
    const v=num(row[k],k,max)
    if(v)c[k]=v
  }
  if(row.mod){
    if(typeof row.mod!=='string'||!Object.hasOwn(modifiers,row.mod))throw Error('暂不支持这种变动效果')
    c.mod=row.mod
  }
  const hostile=c.hit||c.weak||c.frail||c.vulnerable||c.venom
  if(c.times&&!c.hit)throw Error('请同时填写每段伤害')
  if(c.all&&!hostile)throw Error('群体牌需要伤害或负面效果')
  if(c.aid&&hostile)throw Error('同一张牌不能同时指定队友与敌人')
  if(c.keep&&c.ethereal)throw Error('保留与虚无不能同时使用')
  if(c.unplayable&&(hostile||c.guard||c.draw||c.discard||c.mod||c.aid||c.heal||c.energy||c.next||c.pay||c.power||c.dex||c.thorns||c.clean||c.soul||c.charge||c.exile))throw Error('不能打出的牌只能附加在手中生效的效果')
  if(c.mod&&['rage','toxic','chain','zap','field','reap','spirit','bash'].includes(c.mod)&&!c.hit)throw Error('变动伤害需要基础伤害')
  c.target=c.aid?'ally':c.all?'all':hostile?'enemy':'self'
  c.type=c.unplayable?'状态':c.hit?'攻击':c.power||c.dex?'能力':c.aid?'援护':'技巧'
  c.desc=describeCustomCard(c)
  if(c.desc==='。')throw Error('没有可结算的效果')
  return c
}

// CSV and tab-separated sheets use the same validation path as JSON.
function parseTable(source){
  const sep=source.split(/\r?\n/,1)[0].includes('\t')?'\t':','
  const lines=[]
  let row=[],field='',q=false
  for(let i=0;i<=source.length;i++){
    const ch=source[i]??'\n'
    if(ch==='"'){
      if(q&&source[i+1]==='"'){field+='"';i++}
      else q=!q
    }else if(!q&&(ch===sep||ch==='\n')){
      row.push(field.trim());field=''
      if(ch==='\n'){
        if(row.some(Boolean))lines.push(row)
        row=[]
      }
    }else if(ch!=='\r')field+=ch
  }
  if(q)throw Error('表格里有未闭合的引号')
  const header=(lines.shift()||[]).map(x=>Object.hasOwn(fields,x)?fields[x]:x)
  const required=['character','name','copies','cost']
  if(header.includes('image')||header.includes('portrait'))throw Error('带内嵌插图的卡包请用 JSON 格式，以免联机时分享图片')
  if(required.some(k=>!header.includes(k)))throw Error('表头至少需要「角色、卡名、初始张数、费用」四列')
  if(new Set(header).size!==header.length)throw Error('存在同名的列')
  const byName=new Map(),neutral=[]
  for(const [n,r] of lines.entries()){
    if(r.length!==header.length)throw Error('第 '+(n+2)+' 行的列数与表头不符')
    const {character,hp,trait,...card}=Object.fromEntries(header.map((k,i)=>[k,r[i]]))
    if(character==='通用'){neutral.push(card);continue}
    if(!byName.has(character))byName.set(character,{name:character,hp,trait,cards:[]})
    const who=byName.get(character)
    if((hp&&hp!==who.hp)||(trait&&trait!==who.trait))throw Error(character+' 的生命或天赋前后不一致')
    who.cards.push(card)
  }
  return {name:'导入牌组',characters:[...byName.values()],neutral}
}
const exampleSheet=Object.keys(fields).slice(0,12).join(',')+'\r\n'+[
  '示例,72,,轻击,4,1,6,,,,,',
  '示例,72,,防护,4,1,,,5,,,',
  '示例,72,,二连击,1,1,4,2,,,,',
  '示例,72,,反制,1,1,5,,,,,1',
  '通用,,,整备,0,1,,,6,1,,'
].join('\r\n')
function parsePack(raw){
  if(typeof raw!=='string'||raw.length>3500000)throw Error('请选择小于 3.5 MB 的文本卡包')
  // Tabs at the end of the last row can be real empty spreadsheet cells.
  const source=raw.replace(/^\uFEFF/,'').replace(/^[ \r\n]+|[ \r\n]+$/g,'')
  if(!source)throw Error('请先选择文件或粘贴卡表')
  let obj
  if(source.startsWith('{')){
    try{obj=JSON.parse(source)}catch{throw Error('JSON 格式有误，请检查引号、括号和逗号')}
  }else obj=parseTable(source)
  only(obj,['name','characters','neutral'])
  const name=text(obj.name||'导入牌组','卡包名',28)
  if(!Array.isArray(obj.characters)||obj.characters.length<1||obj.characters.length>24)throw Error('卡包须含 1 到 24 个角色')
  const cards={},neutral=[],schools=[],names=new Set(),errors=[]
  let count=0
  function collect(list,hero){
    if(!Array.isArray(list))throw Error('找不到卡牌列表 cards')
    for(const [i,row] of list.entries()){
      if(++count>1800)throw Error('单包上限为 1800 种卡牌')
      const id='p'+count
      try{
        const c=makeCard(row,id,hero?.color||'#ecd4a6')
        const copies=num(present(row.copies)?row.copies:0,'初始张数',60)
        if(!hero&&copies)throw Error('通用备选牌初始张数应为 0')
        if(hero){
          if(hero.deck.length+copies>120)throw Error('单个起始牌组最多 120 张')
          for(let j=0;j<copies;j++)hero.deck.push(id)
          if(!c.unplayable)hero.pool.push(id)
          hero.library.push(id)
        }else neutral.push(id)
        cards[id]=c
      }catch(e){
        const label=String(row?.name||'第 '+(i+1)+' 张').slice(0,20)
        errors.push((hero?.name||'通用')+' · '+label+'，'+e.message)
      }
    }
  }
  for(const [i,h] of obj.characters.entries()){
    only(h,['name','hp','trait','color','portrait','cards'])
    const hero={name:text(h.name,'角色名',12),hp:present(h.hp)?num(h.hp,'初始生命',500,1):null,
      trait:h.trait||'none',color:h.color||demo.schools[i%6].color,image:pic(h.portrait),deck:[],pool:[],library:[]}
    if(names.has(hero.name))throw Error('角色重名「'+hero.name+'」')
    names.add(hero.name)
    if(typeof hero.color!=='string'||!/^#[a-f0-9]{6}$/i.test(hero.color))throw Error('颜色格式应为 #RRGGBB')
    const k=traits.indexOf(hero.trait)
    if(k<0&&hero.trait!=='none')throw Error('暂不支持角色天赋「'+String(hero.trait).slice(0,25)+'」')
    hero.perk=demo.schools[k]?.perk||'无额外天赋。'
    hero.style=hero.hp?'初始生命 '+hero.hp:'房间默认生命'
    hero.tip=''
    collect(h.cards,hero)
    if(!hero.deck.some(key=>!cards[key].unplayable))errors.push(hero.name+' 的初始张数里需要至少一张可以打出的牌')
    schools.push(hero)
  }
  collect(obj.neutral??[],null)
  if(errors.length)throw Error('卡包未载入，共 '+errors.length+' 处问题。\n'+errors.slice(0,8).join('\n')+(errors.length>8?'\n…':''))
  return {name,schools,cards,neutral,custom:true}
}

// Keep optional personal illustrations local. Online rooms synchronize only
// validated text and effects, and every participant uses the same card rules.
function shareable(raw){
  if(!raw.trim().startsWith('{'))return raw
  return JSON.stringify(JSON.parse(raw),(key,v)=>['portrait','image'].includes(key)?undefined:v)
}

const practiceKey='@practice'
const sampleKey='@sample'
// A mirror matchup for checking rules without selecting a character or a
// commercial card library. The labels describe operations, not characters.
const practice=parsePack(JSON.stringify({name:'基础练习',characters:[{
  name:'基础牌组',color:'#e8bb68',cards:[
    {name:'单体攻击',cost:1,hit:6,copies:2},
    {name:'基础格挡',cost:1,guard:5,copies:2},
    {name:'攻击抽牌',cost:1,hit:7,draw:1,copies:1},
    {name:'双段攻击',cost:1,hit:4,times:2,copies:1},
    {name:'虚弱',cost:0,hit:2,weak:1,copies:1},
    {name:'易伤',cost:1,hit:4,vulnerable:1,copies:1},
    {name:'群体攻击',cost:2,hit:11,all:true,copies:1},
    {name:'格挡弃牌',cost:1,guard:9,discard:1,copies:1},
    {name:'保护队友',cost:1,guard:3,aid:5,copies:1},
    {name:'积蓄力量',cost:1,power:1,exile:true,copies:1},
    {name:'预备',cost:1,guard:4,next:1},
    {name:'抽牌',cost:0,draw:2,exile:true},
    {name:'三段攻击',cost:2,hit:5,times:3},
    {name:'保留格挡',cost:1,guard:7,keep:true}
  ]
}]}))
practice.custom=false
practice.practice=true
for(const [i,c] of Object.values(practice.cards).entries())c.art=[0,24,2,10,9,3,35,26,29,5,32,23,34,15][i]
practice.schools[0].perk='双方使用相同牌池，无角色天赋。可在主菜单载入自己的角色与卡表。'
practice.schools[0].style='对称练习'
function lookupPack(source){
  if(source===rosterKey)return roster
  if(source===sampleKey)return demo
  if(source===practiceKey)return practice
  return parsePack(source)
}

;
// core/rooms





const alphabet='ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const awayMs=25000
// Room codes are short public identifiers. Seat credentials use independent bytes.
function newRoomCode(){
  const limit=256-256%alphabet.length
  let code=''
  while(code.length<6){
    for(const n of crypto.getRandomValues(new Uint8Array(6-code.length))){
      if(n<limit)code+=alphabet[n%alphabet.length]
    }
  }
  return code
}
function roomHex(length){
  return Array.from(crypto.getRandomValues(new Uint8Array(length)),n=>n.toString(16).padStart(2,'0')).join('')
}
const nameOf=s=>typeof s==='string'?Array.from(s.replace(/[\p{Cc}\p{Cf}<>]/gu,'').trim()).slice(0,12).join(''):''
function roomCheck(ok,msg){if(!ok)throw new Error(msg)}
function schoolOf(n,pack,fallback=-1){
  if(pack.schools.length===1)return 0
  return n===-1||Number.isInteger(n)&&pack.schools[n]?n:fallback
}
function levelOf(n){return [0,1,2].includes(n)?n:1}
function openSeat(i,pack,x={}){
  return {name:x.bot?seatName(i):'',school:schoolOf(x.school,pack),level:levelOf(x.level),bot:!!x.bot,owner:null}
}
function human(i,s,x,now){
  return {...s,bot:false,owner:roomHex(24),name:nameOf(x.name)||'旅人 '+(i+1),seen:now}
}
function makeRoom(rules,seats,name,now,source=sampleKey){
  roomCheck(typeof source==='string'&&new TextEncoder().encode(source).length<=512*1024,'房间卡表超过 512 KB')
  const clean=shareable(source)
  const catalog=lookupPack(clean)
  const settings=normalizeRules(rules)
  const slots=formats[settings.format].teams.map((_,i)=>openSeat(i,catalog,seats?.[i]||{}))
  slots[0]=human(0,slots[0],{name},now)
  return {host:slots[0].owner,slots,rules:settings,source:clean,catalog,version:1,updated:now,waits:new Map(),game:null,flags:'0'.repeat(slots.length)}
}
class Rooms {
  constructor(){this.rooms=new Map()}
  enter(req,now=Date.now()){
    let room,code,me=0
    if(req.op==='create'){
      roomCheck(this.rooms.size<100,'当前房间已满，请稍后重试')
      do{code=newRoomCode()}while(this.rooms.has(code))
      room=makeRoom(req.rules,req.seats,req.name,now,req.source)
      this.rooms.set(code,room)
    }else{
      code=String(req.code).toUpperCase()
      room=this.rooms.get(code)
      roomCheck(room,'房间号无效或房间已关闭')
      roomCheck(!room.game,'对局已经开始，请等待房主返回房间')
      me=room.slots.findIndex(s=>!s.owner&&!s.bot)
      roomCheck(me>=0,'没有空位，请房主将电脑席位改为开放')
      room.slots[me]=human(me,room.slots[me],req,now)
      if(req.loading===true){
        const seat=room.slots[me]
        seat.loading=true
        seat.school=schoolOf(req.school,room.catalog,seat.school)
      }
      this.bump(room,now)
    }
    return {code,token:room.slots[me].owner,source:room.source,...this.snapshot(room,me,now)}
  }
  snapshot(r,me,now=Date.now()){
    const g=r.game
    return {version:r.version,now,host:r.slots.findIndex(s=>s.owner===r.host),
      me,rules:r.rules,slots:r.slots.map(({owner,seen,...s})=>({...s,human:!!owner,
        away:!!owner&&now-seen>awayMs})),game:g?{...viewOf(g,me),deadline:g.deadline}:null}
  }
  bump(r,now=Date.now()){
    r.version++;r.updated=now
    for(const release of [...r.waits.values()])release()
  }
  authenticate(req,now=Date.now(),polling=false){
    const r=this.rooms.get(req.code)
    roomCheck(r&&typeof req.token==='string'&&req.token.length===48,'房间已失效')
    const i=r.slots.findIndex(s=>s.owner===req.token)
    roomCheck(i>=0,'该席位已离开')
    const seat=r.slots[i],prev=seat.seen
    seat.seen=now
    // Publish reconnect and readiness together. A late heartbeat cannot undo readiness.
    const ready=polling&&seat.loading
    if(ready)delete seat.loading
    if(ready||now-prev>awayMs)this.bump(r,now)
    return [r,i]
  }
  action(req,now=Date.now()){
    if(['create','join'].includes(req.op))return this.enter(req,now)
    const [r,i]=this.authenticate(req,now)
    if(req.op==='loading')return {ok:true}
    if(req.op==='leave'){
      const s=r.slots[i]
      const others=r.slots.filter(v=>v!==s&&v.owner)
      const still=others.find(v=>!v.loading&&now-v.seen<=awayMs)||others[0]
      if(!still)this.rooms.delete(req.code)
      else{
        if(s.owner===r.host)r.host=still.owner
        if(r.game){
          const p=r.game.players[i]
          p.bot=true;p.level=1
          r.slots[i]={...openSeat(i,r.catalog,{...s,bot:true}),name:p.name}
        }else r.slots[i]=openSeat(i,r.catalog)
      }
      this.bump(r,now)
      return {left:true}
    }
    if(req.op==='record'){
      roomCheck(r.game&&req.matchId===r.game.matchId,'对局已更新')
      return {rows:settledPlays(r.game,req.id)}
    }
    if(req.op==='auto'){
      roomCheck(r.game&&req.matchId===r.game.matchId&&r.game.phase==='pick'&&!r.game.players[i].lock,'选牌已经结束')
      autoBuild(r.game,i);schedule(r.game,now)
    }else if(req.op==='move'){
      const g=r.game
      roomCheck(g&&req.matchId===g.matchId&&req.epoch===g.epoch&&req.command?.rev===g.players[i].rev,'局面已改变，请重试')
      doAction(g,i,req.command)
      schedule(g,now)
    }else if(req.op==='school'){
      roomCheck(!r.game,'已经开始对局')
      r.slots[i].school=schoolOf(req.school,r.catalog)
    }else{
      roomCheck(r.host===req.token,'仅限房主操作')
      if(req.op==='lobby'){
        roomCheck(r.game?.phase==='done','对局还没有结束')
        r.game=null
      }else{
        roomCheck(!r.game,'已经开始对局')
        if(req.op==='slot'){
          const j=req.index
          roomCheck(Number.isInteger(j)&&r.slots[j]&&(!r.slots[j].owner||now-r.slots[j].seen>awayMs),'不能替换在线玩家')
          r.slots[j]=openSeat(j,r.catalog,req.seat||{})
        }else if(req.op==='swap'){
          const {a,b}=req
          roomCheck([a,b].every(j=>Number.isInteger(j)&&r.slots[j]),'位置不可用')
          ;[r.slots[a],r.slots[b]]=[r.slots[b],r.slots[a]]
        }else if(req.op==='rules'){
          r.rules=normalizeRules({...r.rules,...req.rules,format:r.rules.format})
        }else if(req.op==='start'){
          roomCheck(!r.slots.some(s=>s.loading&&now-s.seen>awayMs),'加载中的玩家已离线，请先替换离线席位')
          roomCheck(!r.slots.some(s=>s.loading),'还有玩家正在加载，请稍候')
          roomCheck(r.slots.every(s=>s.owner||s.bot),'还有空位，邀请好友或添加电脑')
          r.game=newGame(r.rules,r.slots,crypto.getRandomValues(new Uint32Array(1))[0],r.catalog)
          // Match identifiers are public. The shuffle seed stays with the room host.
          r.game.matchId=roomHex(12)
          schedule(r.game,now)
        }else throw Error('无效的房间操作')
      }
    }
    this.bump(r,now)
    return this.snapshot(r,r.slots.findIndex(s=>s.owner===req.token),now)
  }
  // One outstanding long poll per seat. Polling again safely releases an old tab.
  poll(req,send,signal){
    if(signal.aborted)return
    const [r]=this.authenticate(req,Date.now(),true)
    const finish=()=>{
      clearTimeout(timer)
      signal.removeEventListener('abort',cancel)
      r.waits.delete(req.token)
    }
    const cancel=()=>finish()
    const release=(superseded=false)=>{
      finish()
      const me=r.slots.findIndex(s=>s.owner===req.token)
      if(superseded)send({error:'此席位已在另一个页面恢复'})
      else if(me<0||!this.rooms.has(req.code))send({error:'房间已失效'})
      else if(r.version===req.version)send({version:r.version,now:Date.now()})
      else send({...this.snapshot(r,me),source:req.version?undefined:r.source})
    }
    r.waits.get(req.token)?.(true)
    const timer=setTimeout(release,8500)
    if(signal.aborted)return finish()
    if(r.version!==req.version)return release()
    signal.addEventListener('abort',cancel,{once:true})
    r.waits.set(req.token,release)
  }
  tick(now=Date.now()){
    for(const [code,r] of this.rooms){
      const seen=Math.max(...r.slots.map(s=>s.owner?s.seen:0))
      if(now-seen>1800000){
        this.rooms.delete(code)
        this.bump(r,now)
        continue
      }
      const away=i=>now-r.slots[i].seen>awayMs
      const flags=r.slots.map((s,i)=>s.owner&&away(i)?1:0).join('')
      let updated=flags!==r.flags
      r.flags=flags
      if(away(r.slots.findIndex(s=>s.owner===r.host))){
        const online=r.slots.filter((s,i)=>s.owner&&!away(i))
        const next=online.find(s=>!s.loading)||online[0]
        if(next){r.host=next.owner;updated=true}
      }
      if(r.game&&now-seen<awayMs&&advance(r.game,now,1,away))updated=true
      if(updated)this.bump(r,now)
    }
  }
}

;
// peer


// The public ID is only a rendezvous point. Seat credentials travel over the
// established data channel, never in the ID, connection metadata or URL.
const webRoomPrefix='cinder-ring-v1-'
const webRoomSources=['@beta','@sample','@practice']
function webRoomError(message){
  return Object.assign(new Error(message),{rejected:true})
}
// Keep ordered raw frames below 16 KiB even for Chinese text. PeerJS's JSON
// mode rejects larger messages, and some game snapshots exceed that limit.
function sendWebRoom(link,message){
  const text=JSON.stringify(message)
  for(let start=0;start<text.length;){
    let end=Math.min(start+5000,text.length)
    if(end<text.length&&/[\uD800-\uDBFF]/.test(text[end-1]))end--
    link.send((end===text.length?'=':'+')+text.slice(start,end))
    start=end
  }
}
function readWebRoom(link,max,receive,fail){
  let buffer=''
  link.on('data',part=>{
    try{
      if(typeof part!=='string'||part.length<2||part.length>5001||!['+','='].includes(part[0]))return fail()
      buffer+=part.slice(1)
      if(buffer.length>max)return fail()
      if(part[0]==='+')return
      const message=JSON.parse(buffer)
      buffer=''
      if(!Number.isSafeInteger(message?.id)||message.id<1)return fail()
      receive(message)
    }catch{fail()}
  })
}

function createWebRoom(Peer){
  let rooms,code,owner,tick,peer,channel,opening,cancelOpen,retry,cancelLocal,drained
  let closed=false,serial=0,lostSince=0
  const clients=new Set(),waiting=new Map()
  const transient=message=>Object.assign(webRoomError(message),{transient:true})
  const lost=()=>transient('与房主的连接中断，请稍后重试')
  const expired=()=>webRoomError('房间已失效')
  const abort=()=>new DOMException('已取消','AbortError')

  function disconnect(reason){
    const previous=peer
    peer=channel=null
    clearTimeout(retry)
    cancelOpen?.(reason)
    for(const {finish} of waiting.values())finish(reason)
    previous?.destroy()
  }
  function close(){
    if(closed)return
    closed=true
    clearInterval(tick)
    cancelLocal?.()
    for(const client of clients){
      if(!drained)client.notify()
      client.stop()
    }
    disconnect(expired())
  }
  async function leaveHost(){
    // Destroying the RTCPeerConnection immediately can discard queued data.
    // Guests close their channels upon receipt. Never wait on an absent tab.
    if(clients.size)await new Promise(resolve=>{
      const timer=setTimeout(resolve,600)
      drained=()=>{clearTimeout(timer);resolve()}
      for(const client of clients)client.notify()
    })
    close()
    return {left:true}
  }

  // Each inbound link may claim only one guest seat. An existing credential
  // can rebind on a first poll after a reload, never the host's credential.
  function serve(link){
    if(closed||drained||!rooms||link.serialization!=='raw'||clients.size>=10)return link.close()
    let seat,lastId=0,started=Date.now(),count=0
    const life=new AbortController()
    const timeout=setTimeout(()=>{if(!seat)stop()},18000)
    const client={stop,notify(){
      if(!link.open)return stop()
      try{sendWebRoom(link,{id:1,closed:true})}catch{stop()}
    }}
    function stop(){
      if(!clients.delete(client))return
      clearTimeout(timeout)
      life.abort()
      link.close()
      if(!clients.size)drained?.()
    }
    clients.add(client)
    link.on('close',stop)
    link.on('error',stop)
    readWebRoom(link,16384,({id,body})=>{
      if(life.signal.aborted)return
      if(Date.now()-started>10000){started=Date.now();count=0}
      if(++count>200||id<=lastId||body?.code!==code)return stop()
      lastId=id
      function send(data){
        if(life.signal.aborted)return
        try{sendWebRoom(link,{id,data})}catch{stop()}
      }
      try{
        if(body.op==='join'&&!seat){
          const result=rooms.action({op:'join',code,name:body.name})
          seat=result.token
          return send(result)
        }
        if(!seat&&body.op==='poll'&&body.token!==owner){
          rooms.authenticate(body)
          seat=body.token
        }
        if(!seat||body.token!==seat||seat===owner)throw expired()
        if(body.op==='poll')return rooms.poll(body,send,life.signal)
        if(!['move','auto','record','school','leave'].includes(body.op))throw webRoomError('仅限房主操作')
        send(rooms.action(body))
      }catch(e){send({error:e.message})}
    },stop)
  }
  function receive({id,data,closed:ended}){
    if(ended)return close()
    const pending=waiting.get(id)
    if(!pending)return
    const {finish,join}=pending
    if(!data||typeof data!=='object'||Array.isArray(data))return finish(expired())
    if(data.error)return finish(webRoomError(String(data.error).replace(/[<>]/g,'').slice(0,100)))
    if(data.source&&!webRoomSources.includes(data.source))return finish(webRoomError('不支持此房间的牌库'))
    if(join){
      if(data.code!==code||typeof data.token!=='string'||!/^[0-9a-f]{48}$/.test(data.token)||
         !webRoomSources.includes(data.source)||!Array.isArray(data.slots)||!data.slots[data.me])return finish(expired())
    }else if(data.token!==undefined)return finish(expired())
    finish(null,data)
  }

  // A signaling outage need not interrupt an established WebRTC game. The
  // host restores its public ID so new joins and guest reloads can find it.
  function dial(signal,timeout=15000){
    return new Promise((resolve,reject)=>{
      const host=!!rooms
      const guestId=()=>webRoomPrefix+'guest-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(36)).join('-')
      const p=peer=new Peer(host?webRoomPrefix+code:guestId(),{debug:0})
      const network=()=>transient('联机服务暂时无法连接，请切换网络再试')
      const timer=setTimeout(()=>disconnect(channel?transient('直连超时，请换个网络或使用外网邀请'):network()),timeout)
      const cancel=()=>disconnect(abort())
      signal?.addEventListener('abort',cancel,{once:true})
      function finish(error){
        clearTimeout(timer)
        signal?.removeEventListener('abort',cancel)
        cancelOpen=null
        if(error)reject(error)
        else resolve()
      }
      cancelOpen=finish
      function reconnect(){
        if(p!==peer||p.destroyed||!p.disconnected)return
        try{p.reconnect()}catch{retry=setTimeout(reconnect,3500)}
      }
      p.on('disconnected',()=>{
        if(p!==peer)return
        if(cancelOpen)return disconnect(network())
        if(host){clearTimeout(retry);retry=setTimeout(reconnect,2000)}
      })
      p.on('error',e=>{
        if(p!==peer||!cancelOpen)return
        const message=e.type==='peer-unavailable'?'找不到该房间，请确认房间号和房主是否在线'
          :e.type==='unavailable-id'?'房间号已被占用，请重新创建':null
        disconnect(message?webRoomError(message):network())
      })
      p.on('connection',serve)
      p.on('open',()=>{
        if(p!==peer)return
        if(host)return finish()
        try{
          const link=channel=p.connect(webRoomPrefix+code,{reliable:true,serialization:'raw'})
          const failed=()=>{if(p===peer)disconnect(lost())}
          link.on('error',failed)
          link.on('close',failed)
          link.on('open',()=>{if(p===peer)finish()})
          readWebRoom(link,2*1024*1024,message=>{if(p===peer)receive(message)},failed)
        }catch{disconnect(network())}
      })
    })
  }
  // Retry only the initial WebRTC handshake. No seat request or game action
  // has been sent yet, so a delayed offer cannot claim a second seat.
  async function openGuest(signal){
    try{await dial(signal,6000)}
    catch(error){
      if(closed||signal?.aborted||!error.transient)throw error
      await dial(signal,10000)
    }
  }
  function remote(body,signal){
    return new Promise((resolve,reject)=>{
      const id=++serial
      const cancel=()=>finish(abort())
      const timer=setTimeout(()=>disconnect(lost()),body.op==='poll'?17000:11000)
      function finish(error,data){
        clearTimeout(timer)
        signal?.removeEventListener('abort',cancel)
        waiting.delete(id)
        if(error)reject(error)
        else resolve(data)
      }
      waiting.set(id,{finish,join:body.op==='join'})
      signal?.addEventListener('abort',cancel,{once:true})
      try{sendWebRoom(channel,{id,body})}catch{disconnect(lost())}
    })
  }
  function localPoll(body,signal){
    const controller=new AbortController()
    let cancel
    return new Promise((resolve,reject)=>{
      cancel=cancelLocal=()=>{controller.abort();reject(abort())}
      signal?.addEventListener('abort',cancel,{once:true})
      const send=data=>data.error?reject(webRoomError(data.error)):resolve(data)
      rooms.poll(body,send,controller.signal)
    }).finally(()=>{
      signal?.removeEventListener('abort',cancel)
      if(cancelLocal===cancel)cancelLocal=null
    })
  }
  async function request(body,signal){
    if(closed)throw expired()
    if(signal?.aborted)throw abort()
    if(body.op==='create'){
      if(code)throw webRoomError('请先退出当前房间')
      if(body.source!=null&&!webRoomSources.includes(body.source))throw webRoomError('网页联机仅支持内置牌库')
      rooms=new Rooms()
      const data=rooms.action(body)
      code=data.code;owner=data.token
      await dial(signal)
      if(closed)throw expired()
      tick=setInterval(()=>{
        // The authoritative tab cannot pass ownership to a remote player,
        // even if the browser throttles background timers.
        const room=rooms.rooms.get(code)
        const host=room?.slots.find(s=>s.owner===owner)
        if(!host||peer?.destroyed)return close()
        host.seen=Date.now()
        rooms.tick()
      },120)
      return structuredClone(data)
    }
    if(!code)code=body.code
    if(!/^[A-Z0-9]{6}$/.test(code)||body.code!==code)throw expired()
    if(rooms){
      if(body.token!==owner)throw expired()
      if(body.op==='leave')return leaveHost()
      const data=body.op==='poll'?await localPoll(body,signal):rooms.action(body)
      return structuredClone(data)
    }
    try{
      if(!channel?.open){
        opening??=openGuest(signal).finally(()=>{opening=null})
        await opening
      }
      if(signal?.aborted)throw abort()
      if(closed)throw expired()
      const result=await remote(body,signal)
      lostSince=0
      return result
    }catch(e){
      if(body.op==='poll'&&!signal?.aborted){
        lostSince||=Date.now()
        if(Date.now()-lostSince>25000)throw expired()
      }
      throw e
    }
  }
  return {request,close,get hosting(){return !!rooms}}
}

;
// advice





// Work solely from the same projection used by the board. In particular,
// never consult the solo game's seed, draw order, undo stack or hidden moves.
function assistTable(view,pack){
  const players=structuredClone(view.players)
  const p=players[view.me]
  for(const t of players){
    if(t!==p)Object.assign(t,{hand:Array(t.handCount||0),pile:[],bin:[],spent:[],deck:[],picks:[]})
    if(t.kit)t.kit.rng=1
  }
  p.choices=p.offer
  p.offers=view.rules.build==='draft'?[...p.picks.map(()=>[]),p.offer]:p.offer
  if(view.phase==='journey'){
    const v=p.visit
    // Respect the player's current route and any choices already made.
    p.bot=true
    for(const [i,o] of v.options.entries()){
      if(o.path!==v.path)o.disabled=true
      else if(!v.basket.length&&(v.path==='shop'||o.special==='fake')){
        const problem=journeyReason(p,{...v,basket:[i]})
        if(problem&&problem!=='还需选择一张牌')o.disabled=true
      }
    }
  }
  return {...view,players,seed:1,catalog:pack,undo:players.map(()=>[]),focus:{[p.team]:view.focus}}
}

// Output describes UI controls only. There is no dispatch or confirmation here.
function assistPlan(view,selected=-1,pack=activePack,visible){
  const me=view?.players[view.me]
  if(!me||me.bot||!isActive(view,me)||view.phase==='break')return null
  const g=assistTable(view,pack),p=g.players[g.me]
  const q=p.kit?.requests[0]
  if(q&&visible){
    if(!visible.size)return null
    q.options=Array.from(visible,i=>q.options[i])
  }
  if(selected==='reserve'){
    const index=botEnd(g,p,2).reserveIndex
    return index==null?null:{act:'card',index}
  }
  const hint={visible,index:Number.isInteger(selected)&&selected>=0?selected:null}
  const a=botAction(g,p.id,2,hint)
  if(!a)return null
  if(a.type==='play'){
    const index=hint.index??a.index
    const c=pack.cards[p.hand[index]]
    const aim=a.to!==p.id&&!c.all&&!c.random&&!c.team&&!c.choir?a.to:null
    return {act:'card',index,aim,next:hint.next}
  }
  if(a.type==='discard')return {act:'card',index:a.index,remove:true}
  if(a.type==='select'){
    const index=visible&&a.index>=0?[...visible][a.index]:a.index
    return {act:'resolve-card',index,remove:index>=0&&['discard','exhaust','purge','transform','change'].includes(q.op)}
  }
  if(a.type==='drink')return {act:'drink',index:a.index}
  if(a.type==='end'&&a.reserveIndex!=null)return {act:'reserve'}
  if(a.type==='target'){
    const o=journeyTarget(p.visit)
    return {act:'target',index:a.index,remove:o.special==='remove'}
  }
  if(g.phase==='journey'){
    const v=p.visit,o=v.options[a.type==='pick'?a.index:v.basket[0]]
    if((a.type==='pick'||a.type==='end')&&(o?.special==='remove'||o?.special==='cross'||a.type==='end'&&journeyTarget(v)?.special==='remove'))
      return {act:a.type,index:a.index,remove:true}
  }
  return {act:a.type,index:a.index}
}

function assistMark(root,act,index,kind){
  const selector=`[data-act="${act}"]`+(index==null?'':`[data-i="${index}"]`)
  const el=root.querySelector(selector)
  if(!el||el.matches(':disabled,[hidden],[aria-disabled="true"],[aria-pressed="true"]'))return
  el.dataset.assist=kind
  el.setAttribute('aria-description',kind==='remove'?'移除或弃置提示':kind==='next'?'建议接着出':'智能辅助推荐')
  return el
}

// Lay the guide behind the cards and the HUD. On a two-row hand the
// line leaves the lower row through the nearest gap in the row above.
function assistCurve(card,hand,model,upper=[]){
  const left=Math.max(card.left,hand.left),right=Math.min(card.right,hand.right)
  if(right-left<12||!model.width||!model.height)return null
  const center=model.left+model.width/2
  const dx=center-(left+right)/2
  const dir=Math.sign(Math.abs(dx)<model.width*.35?center-(hand.left+hand.right)/2:dx)||1
  const size=Math.min(model.width,model.height)
  const scale=Math.max(.82,Math.min(1.12,size/145))
  const x=center-dir*size*.32,y=model.bottom-Math.min(model.height*.6,Math.max(26,size*.34))
  const reach=Math.max(24,Math.min(92,size*.46))
  const neck=x-dir*reach, bend=y+Math.max(20,reach*.46)
  let start=(left+right)/2+dir*(right-left)*.14,top=card.top+1
  let stem=''
  if(upper.length){
    const gaps=[upper[0].left-4,...upper.slice(1).map((r,i)=>(r.left+upper[i].right)/2),upper.at(-1).right+4]
    const visible=gaps.filter(v=>v>=hand.left+2&&v<=hand.right-2)
    if(!visible.length)return null
    const lane=visible.reduce((a,b)=>Math.abs(b-start)<Math.abs(a-start)?b:a)
    start=Math.max(left+5,Math.min(right-5,lane))
    top=upper[0].top-2
    stem='M'+start+' '+(card.top+1)+' Q'+lane+' '+(card.top-5)+' '+lane+' '+(card.top-9)+' V'+top
    start=lane
  }
  const d=(stem||'M'+start+' '+top)+' C'+start+' '+(top-(top-y)*.55)+' '+neck+' '+bend+' '+x+' '+y
  const angle=Math.atan2(y-bend,x-neck)*180/Math.PI
  return {d,head:'translate('+x+' '+y+') rotate('+angle+') scale('+scale+')'}
}

function drawAssistArrow(hand){
  const card=hand.querySelector('[data-assist="main"]')
  if(!card)return
  const board=hand.closest('.board'),model=board?.querySelector('.unit[data-assist-aim] .model')
  if(!model)return
  const rect=card.getBoundingClientRect(),frame=board.getBoundingClientRect()
  const upper=Array.from(hand.querySelectorAll('.card'),el=>el.getBoundingClientRect()).filter(r=>r.bottom<rect.top+4)
  const curve=assistCurve(rect,hand.getBoundingClientRect(),model.getBoundingClientRect(),upper)
  let arrow=board.querySelector('.assist-arrow')
  if(!curve){arrow?.remove();return}
  if(!arrow){
    // The trail passes behind the HUD, but the tip must stay in front
    // of the sprite, especially when four seats share a narrow screen.
    board.insertAdjacentHTML('beforeend',`<div class="assist-arrow" aria-hidden="true">
      <svg focusable="false"><path class="guide-edge"/><path class="guide-line"/></svg>
      <svg focusable="false"><path class="guide-head" d="M0 0 L-25 -11 L-18 0 L-25 11 Z"/></svg>
    </div>`)
    arrow=board.lastElementChild
  }
  const box=[frame.left,frame.top,frame.width,frame.height].join(' ')
  for(const svg of arrow.children)svg.setAttribute('viewBox',box)
  for(const path of arrow.firstElementChild.children)path.setAttribute('d',curve.d)
  arrow.querySelector('.guide-head').setAttribute('transform',curve.head)
}

// Dragging a different card is an explicit choice. Re-evaluate it once,
// not on every pointer move. Dropping or cancelling repaints the board.
function dragAdvice(root,view,index){
  const card=root.querySelector('#hand [data-assist="main"]')
  if(card&&Number(card.dataset.i)===index)return
  for(const item of root.querySelectorAll('[data-assist]')){
    item.removeAttribute('data-assist')
    item.removeAttribute('aria-description')
  }
  const unit=root.querySelector('[data-assist-aim]')
  unit?.querySelector('.unit-face')?.removeAttribute('aria-description')
  unit?.removeAttribute('data-assist-aim')
  root.querySelector('.assist-arrow')?.remove()
  showAdvice(root,view,index)
  const hand=root.querySelector('#hand')
  if(hand)drawAssistArrow(hand)
}

function showAdvice(root,view,selected=-1,bag=false){
  root.querySelector('.assist-locate')?.remove()
  const open=view.phase==='pick'&&view.rules.build==='open'
  const filter=root.querySelector('#choice-search')?.value
  const query=open?'[data-act="pick"]:enabled':filter?'.choices [data-act="resolve-card"]:not([hidden])':null
  const visible=query?new Set(Array.from(root.querySelectorAll(query),el=>+el.dataset.i)):null
  const a=assistPlan(view,selected,activePack,visible)
  if(!a)return
  if(bag){
    if(a.act==='drink')assistMark(root,'drink',a.index,'main')
    return
  }
  const el=assistMark(root,a.act,a.index,a.remove?'remove':'main')
  if(!el)return
  // A long list may put the recommendation below the fold. Let the player
  // locate it without changing a selection or scrolling the list on every pick.
  const controls=a.act==='pick'&&view.phase==='pick'?'.draft-controls':
    a.act==='resolve-card'?'.choice-stage header>div:last-child':
    a.act==='target'?'.road-actions>div':null
  if(controls&&root.querySelectorAll(`[data-act="${a.act}"]`).length>6){
    const locate=document.createElement('button')
    locate.type='button'
    locate.className='assist-locate'
    locate.title='定位推荐牌'
    locate.setAttribute('aria-label',locate.title)
    locate.innerHTML='✦<span>定位推荐</span>'
    locate.addEventListener('click',()=>el.scrollIntoView({block:'center',inline:'nearest'}))
    root.querySelector(controls)?.prepend(locate)
  }
  if(a.next!=null)assistMark(root,'card',a.next,'next')
  if(a.aim!=null){
    const unit=root.querySelector(`.unit[data-i="${a.aim}"]`)
    if(unit){
      unit.dataset.assistAim=''
      unit.querySelector('.unit-face')?.setAttribute('aria-description','智能辅助推荐目标')
      el.setAttribute('aria-description','建议对'+view.players[a.aim].name+'出牌')
    }
  }
}

;
// app


























const app=document.querySelector('#app'),layers=document.querySelector('#layers')
bindTraces(app)
bindRecordSearch(layers,()=>logPanel(game,local?.history,true))
const onPages=document.documentElement?.dataset?.hosting==='pages'
const key=onPages?'cinder-pages-v1:':'cinder-v1:'
function storage(k){return k==='room'?window.sessionStorage:window.localStorage}
function load(k,def=null){
  try{return JSON.parse(storage(k).getItem(key+k))??def}catch{return def}
}
function save(k,v){
  try{const store=storage(k);if(!v)store.removeItem(key+k);else store.setItem(key+k,JSON.stringify(v));return true}
  catch{return false}
}
const prefs={name:'旅人',school:0,motion:false,fast:false,keys:true,assist:false,...load('preferences',{}),
  muted:load('sound-enabled',false)!==true}
let local=null,room=null,screen='home',pop='',page=prefs.school,focus=0,selected=-1,form,editing,advanced
let game=null,past=[],lastSave=load('solo'),prompted=false,server=!onPages&&location.protocol!=='file:',addresses=[],addr=0,lag=0
const clearInspection=bindInspection(app,()=>!drag&&!pop&&!detail&&!interlude&&selected===-1?game:null)
let netBusy=false,joinCode='',reconnect=false,connection=null,modeBefore=''
let serviceMode='',sharing=null,shareTimer,shareRequest=0
let webRoom=null,peerReady=null,openingRoom=null
let detail=null,press=null,seatLog=null
let pileTerm='',playableOnly=false
let portablePack=rosterKey,bookFilter=newFilter(),draftFilter=newFilter()
const validSchool=i=>!!schools[i]||(i===-1&&schools.length>1)
const schoolPage=i=>i===-1&&!activePack.handbook?0:i
function display(source){
  const pack=lookupPack(source)
  displayPack(pack)
  // Strip local pictures once, outside of the bot and autosave loops.
  portablePack=shareable(source)
  if(!validSchool(prefs.school))prefs.school=0
  page=schoolPage(prefs.school)
}
function personal(){
  const id=load('selected-pack',load('current-pack')==='@custom'?'@custom':rosterKey)
  try{display(id==='@custom'?load('custom-pack'):id)}
  catch{display(rosterKey)}
}
personal()
const typeKey=()=>activePack.handbook?portablePack:activePack.sample?'sample':activePack.practice?'practice':'custom'
const defaultSchool=i=>schools.length===1?0:i===1?-1:schools[defaultSeats[i]]?defaultSeats[i]:-1
function routeSettings(route){
  return {journey:route==='auto'?1:route==='manual'?2:0,autoRoad:route==='auto'}
}
// Only normalize new-match forms. A resumed game's rules stay independent.
function savedRoute(rules){
  return routeSettings(!activePack.handbook||!rules.journey?'off':rules.autoRoad?'auto':'manual')
}
function packSettings(){
  return {boons:!!activePack.sample,opportunities:!!activePack.handbook,scoreGoal:activePack.handbook?3:0,
    ...routeSettings(activePack.handbook?'auto':'off')}
}
function initial(net=false,starterRole=null){
  const prev=starterRole===null?load((net?'host-':'setup-')+typeKey()):null
  const rules={...defaultRules,mode:net?defaultRules.mode:'clash',...packSettings(),...prev?.rules}
  if(activePack.handbook&&['trio','chaos'].includes(rules.format)&&prev?.rules?.focusGuard===undefined&&
    rules.lifeScale===100&&!rules.cap)Object.assign(rules,paceRules.safe,{focusGuard:true,reserve:true})
  if(!formats[rules.format])rules.format=defaultRules.format
  Object.assign(rules,savedRoute(rules))
  const teams=formats[rules.format].teams
  const me=!net&&teams[prev?.me]!=null?prev.me:0
  const seats=teams.map((_,i)=>{
    const old=prev?.seats?.[i]
    const bot=i!==me&&(!net||(old?.bot??(i>1)))
    const school=i===me?(starterRole??prefs.school):validSchool(old?.school)?old.school:defaultSchool(i)
    return {school,level:old?.level??1,bot,...(i===me?{name:prefs.name}:{})}
  })
  return {rules,seats,me,level:prev?.level??1}
}
const actOf=t=>t.closest?.('[data-act]')
function toast(message,time=2450){
  const box=document.createElement('div')
  box.textContent=message
  const stack=document.querySelector('#toasts')
  if(stack.children.length>=3)stack.firstChild.remove()
  stack.append(box)
  setTimeout(()=>box.remove(),time)
}
let audio
function sound(kind='tap'){
  if(prefs.muted||!window.AudioContext)return
  try{
    if(!audio)audio=new AudioContext()
    if(audio.state==='suspended')audio.resume().catch(()=>{})
    const notes={tap:[410],hit:[129,87],guard:[335,480],play:[494,630],round:[330,494],win:[329,416,494,659],loss:[277,247,196,165]}[kind]
    for(const [i,hz] of notes.entries()){
      const rate=prefs.fast?3:1
      const osc=audio.createOscillator(),gain=audio.createGain(),time=audio.currentTime+i*.075/rate
      osc.type=kind==='hit'?'triangle':'sine'
      osc.frequency.setValueAtTime(hz,time)
      osc.frequency.exponentialRampToValueAtTime(hz*(kind==='hit'?.43:.98),time+.14/rate)
      const duration=(kind==='tap'?.085:kind==='win'||kind==='loss'?.48:.23)/rate
      gain.gain.setValueAtTime(.00001,time)
      gain.gain.exponentialRampToValueAtTime(.055,time+.009)
      gain.gain.exponentialRampToValueAtTime(.00001,time+duration)
      osc.connect(gain).connect(audio.destination)
      osc.start(time);osc.stop(time+duration+.02)
    }
  }catch{}
}
const speed=()=>playTempo(prefs).bot
const lessMotion=()=>prefs.motion||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
const handScrollControls=bindHandScroll(app,()=>lessMotion()||prefs.fast,hand=>{
  if(prefs.assist)drawAssistArrow(hand)
})
const now=()=>Date.now()+(room?lag:0)
function prefSave(){
  save('preferences',prefs)
  save('sound-enabled',!prefs.muted)
  document.body.classList.toggle('reduce',!!prefs.motion)
  document.body.classList.toggle('accelerated',!!prefs.fast)
}
prefSave()
function toggleSpeed(){
  prefs.fast=!prefs.fast
  prefSave()
  const factor=prefs.fast?1/3:3
  retimeCues(factor)
  const clock=pausedAt||Date.now()
  if(local&&local.botAt>clock)local.botAt=clock+(local.botAt-clock)*factor
  for(const anim of document.getAnimations?.()||[]){
    if(!anim.animationName||['lost','round-in'].includes(anim.animationName))
      anim.updatePlaybackRate?.(anim.playbackRate/factor)
  }
  show('settings')
  layers.querySelector('[data-act="speed"]')?.focus({preventScroll:true})
}
function invitation(){
  const base=addresses[addr]?.url||location.origin
  return base+location.pathname+'?room='+room.code
}
function canShare(){
  return serviceMode==='launcher'&&room&&connection&&room.host===room.me&&!activePack.custom
}
function resetSharing(){
  clearTimeout(shareTimer)
  shareRequest++
  sharing=null
}
function syncSharing(){
  if(!canShare())return resetSharing()
  if(!sharing){
    sharing={state:'off'}
    updateSharing('status')
  }
}
async function updateSharing(op){
  if(!canShare())return
  clearTimeout(shareTimer)
  const id=++shareRequest,session=connection,old=sharing
  if(op!=='status'){
    sharing={state:op==='start'?'starting':'stopping'}
    if(screen==='lobby')render()
  }
  let next
  try{
    const {ok,data}=await postGameJson('./share',{op,code:session.code,token:session.token},5000,session.abort.signal)
    next=ok?data:{state:'error',error:data.error||'无法管理外网邀请'}
  }catch{
    next={state:'error',error:'无法读取邀请状态，请检查游戏服务窗口。'}
  }
  if(id!==shareRequest||session!==connection||!canShare())return
  const changed=next.state!==sharing.state||next.url!==sharing.url||next.error!==sharing.error
  sharing=next
  if(changed&&screen==='lobby')render()
  if(old?.url&&next.url&&old.url!==next.url)toast('外网网址已更新，请重新复制邀请',5500)
  if(next.state==='error'&&old?.state==='ready')toast(next.error,5000)
  const wait={starting:800,stopping:500,ready:5000,busy:4000}[next.state]
  if(wait)shareTimer=setTimeout(()=>updateSharing('status'),wait)
  return next
}
function render(){
  if(drag){queuedRender=true;return}
  clearInspection()
  clearTrace(app)
  const notice=app.querySelector('.round-change')
  const scroll=app.querySelector('.screen')?.scrollTop||0
  const offerScroll=app.querySelector('.offer')?.scrollTop||0
  const handScroll=app.querySelector('#hand')?.scrollLeft||0
  const stage=screen+(game?.phase||'')+(game?.phase==='play'?'-'+game.round:'')
  const oldPath=app.querySelector('.road-content')?.dataset.path
  const hadTargets=!!app.querySelector('.road-targets')
  const query=['card-search','choice-search'].includes(document.activeElement?.id)&&!pop?document.activeElement:null
  const choices=app.querySelector('#choice-search')
  const selection=query?[query.selectionStart,query.selectionEnd]:null
  if(screen==='fight')app.innerHTML=board(game,prefs,selected,room,draftFilter)
  else if(screen==='lobby')app.innerHTML=lobby(prefs,room,invitation(),addresses,addr,sharing,onPages)
  else if(screen==='setup'||screen==='host')app.innerHTML=setup(prefs,form,screen==='host',onPages)
  else app.innerHTML=home(prefs,!!lastSave,server||onPages,serviceMode==='invitation')
  if(stage===modeBefore){
    if(notice)app.querySelector('.hud .round-title')?.append(notice)
    const scr=app.querySelector('.screen'),hand=app.querySelector('#hand'),offer=app.querySelector('.offer')
    if(scr)scr.scrollTop=scroll
    if(hand)hand.scrollLeft=handScroll
    if(offer)offer.scrollTop=offerScroll
    const filter=app.querySelector('#choice-search')
    if(filter&&choices){
      filter.value=choices.value
      filterChoices(filter.value,false)
    }
    if(selected>=0)hand?.querySelector('.chosen')?.scrollIntoView({block:'nearest',inline:'nearest'})
  }else{
    if(!lessMotion()){
      const duration=playTempo(prefs).scene
      app.firstElementChild?.animate?.([{opacity:.55},{opacity:1}],{duration,easing:'ease-out'})
      const hand=app.querySelector('#hand')
      hand?.animate?.([{transform:'translateY(12px)'},{transform:'none'}],{duration,easing:'ease-out'})
    }
    modeBefore=stage
  }
  const content=app.querySelector('.road-content')
  if(content&&oldPath===content.dataset.path){
    if(!hadTargets)app.querySelector('.road-targets')?.scrollIntoView({block:'start'})
  }else if(content)app.querySelector('.screen').scrollTop=0
  if(selection){
    const input=app.querySelector('#'+query.id)
    if(input){input.focus({preventScroll:true});input.setSelectionRange(...selection)}
  }
  if(screen==='fight'&&prefs.assist)showAdvice(app,game,selected)
  if(!pop)markSpaceConfirmation()
  handScrollControls()
  refreshClock()
}
function refreshClock(){
  const timer=document.querySelector('#timer')
  if(timer&&game?.deadline){
    const sec=Math.max(0,Math.ceil((game.deadline-(pausedAt||now()))/1000))
    timer.textContent=sec+'s'
    timer.parentElement.classList.toggle('low',sec<10)
  }
}
function animateBoard(before,g,reveals){
  if(!before||g.phase!=='play'||before.matchId!==g.matchId)return
  const tempo=playTempo(prefs)
  if(!lessMotion())animateArrows(app,before,g,tempo.scene)
  for(const p of g.players){
    const old=before.players[p.id]
    if(!old)continue
    const unit=app.querySelector('.unit[data-i="'+p.id+'"]')
    if(!unit)continue
    const loss=old.hp-p.hp
    const more=p.guard-old.guard
    const effect=loss>0?'hit':loss<0?'heal':more>0?'guard':''
    const model=unit.querySelector('.model')
    if(effect&&!lessMotion()){
      const r=model.getBoundingClientRect(),num=document.createElement('b')
      document.querySelector('#fx .float[data-seat="'+p.id+'"]')?.remove()
      num.className='float '+effect
      num.dataset.seat=p.id
      num.style.animationDuration=tempo.float+'ms'
      num.style.top=(r.y+r.height*.2)+'px'
      num.textContent=effect==='hit'?'−'+loss:effect==='heal'?'+'+(-loss):'格挡 +'+more
      document.querySelector('#fx').append(num)
      num.style.left=Math.max(0,Math.min(innerWidth-num.offsetWidth-10,r.x+r.width*.5-num.offsetWidth*.5))+'px'
      afterCue(tempo.float,()=>num.remove())
      if(loss>0)model.animate([{transform:'translateX(0)'},{transform:'translateX(5px)',filter:'brightness(1.45)'},{transform:'translateX(-3px)'},{transform:'translateX(0)'}],{duration:tempo.scene})
    }
    if(before.phase==='play'&&before.epoch===g.epoch&&p.played.length>old.played.length&&(!relayBrawl(g)||p.id===g.me))
      replayCasts(app,p.id,true,prefs)
  }
  if(!pop&&!detail&&!document.hidden&&selected===-1)revealRelay(app,reveals,prefs)
}
// Shared rooms stay interactive. Keep the summary inside the
// round heading so it cannot cover the clock, controls or target indicators.
function announceRound(before,view,result){
  const heading=app.querySelector('.hud .round-title')
  if(!heading)return
  const changed=before?.phase!==view.phase||before.round!==view.round
  if(!result&&(!changed||view.phase!=='play'||!before&&view.round>1))return
  const alert=view.phase==='play'?roundNotice(view).alert:''
  if(!result&&!alert&&view.active!==view.me)return
  const acting=view.phase==='play'&&view.active===view.me
  const own=result?.rows[view.me]
  const quiet=own&&!own.loss&&!own.blocked&&!own.restored
  const watching=relayBrawl(view)&&view.phase==='play'&&!acting
  const title=watching?'第 '+view.round+' 轮 · '+esc(view.players[view.active].name)+' 行动':
    acting?'第 '+view.round+' 轮 · 轮到你行动':result?result.title:'第 '+view.round+' 轮开始'
  const duration=playTempo(prefs).notice
  heading.querySelector('.round-change')?.remove()
  const panel=document.createElement('span')
  panel.className='round-change'
  panel.setAttribute('role','status')
  panel.style.animationDuration=duration+'ms'
  const last=watching&&result?.frames.at(-1)
  const event=last&&last.events.find(e=>last.by.includes(e.id))
  const message=event?(event.id===view.me?'你':esc(view.players[event.id].name))+' 挡下 '+event.blocked+' · 掉血 '+(event.lost+event.reflect+event.fatigue):
    acting&&quiet?alert:result?.brief||alert
  panel.innerHTML=`<strong>${title}</strong>${message?'<span>'+message+'</span>':''}`
  heading.append(panel)
  afterCue(duration,()=>panel.remove())
}
let interlude=null,relayStart=null,handChange=null
function nextScene(){
  if(!interlude)return
  const {scene}=interlude
  interlude=null
  pauseClock()
  modeBefore=''
  render()
  if(scene!==game&&!lessMotion())animateArrows(app,scene,game,playTempo(prefs).scene)
  if(game.phase==='done')sound(outcome(game)==='胜利'?'win':'loss')
}
function presentSettlement(before,view,result){
  if(!local||!result||before.phase!=='play'||!app.querySelector('.board'))return false
  const previous=before
  // Group intermediate bot turns into one recap when control returns.
  if(view.phase==='play'&&view.active!==null&&view.active!==view.me){
    relayStart??=before
    return false
  }
  if(relayStart?.matchId===view.matchId){
    before=relayStart
    result=settlement(before,view,local.history)
  }
  relayStart=null
  // Opening AI turns have just been shown on the board. Go directly to
  // the first playable hand, without an extra confirmation click.
  if(relayBrawl(view)&&view.phase==='play'&&!result.frames.some(f=>f.by.includes(view.me)))return false
  clearTrace(app)
  const scene=recapArrows(view,local.undo)
  app.innerHTML=settlementStage(before,scene,result,prefs)
  if(!lessMotion())animateArrows(app,previous,scene,playTempo(prefs).scene)
  // The next phase is ready. Keep its clock and bots frozen until the
  // player chooses the destination, regardless of animation speed.
  interlude={...result,scene}
  pauseClock()
  return true
}
function showGame(view,skipCasts=false){
  clearInspection()
  if(room&&detail)detail.querySelector('.hand-insight')?.remove()
  const before=game
  // The scheduler can finish the opening bots before the first board is
  // painted, including on return from a journey. Keep their actions for
  // the next recap without making the player dismiss another transition.
  if(local&&view.rules.mode==='relay'&&view.phase==='play'&&
    (before?.matchId!==view.matchId||before.phase!=='play')){
    relayStart=null
    if(view.last?.round===view.round&&view.last.bout===view.series?.bout){
      const first=local.history.find(f=>f.bout===view.series?.bout&&f.round===view.round)
      const prior=before?.matchId===view.matchId&&before.series?.bout===view.series?.bout?before:view
      if(first)relayStart={...prior,last:{seq:first.seq-1}}
    }
  }
  const change=handChange
  const sameHand=change&&view.phase==='play'&&change.id===view.matchId&&change.epoch===view.epoch
  const moved=sameHand&&view.players[view.me].rev!==change.rev
  if(!sameHand||moved)handChange=null
  const replay=before?.epoch===view.epoch&&before.matchId===view.matchId&&
    before.players[view.me].rev===view.players[view.me].rev?traceBookmark():null
  const result=settlement(before,view)
  const reversed=moved&&change.undo
  if(result||view.phase!=='play'||reversed)document.querySelector('#fx')?.querySelectorAll('.float').forEach(el=>el.remove())
  const reward=killRewardNotice(before,view)
  if(view.phase==='pick'&&before?.matchId!==view.matchId)draftFilter=newFilter()
  if(!before||view.epoch!==before.epoch||view.matchId!==before.matchId){
    selected=-1
    if(pop&&!(pop==='guide'||pop==='settings'))close()
  }
  game=view;screen='fight'
  if(pop==='player-deck'&&JSON.stringify(before?.players[focus]?.publicDeck)!==JSON.stringify(view.players[focus]?.publicDeck))show(pop)
  if(room&&isPile(pop)&&view.phase==='play'&&before?.players[view.me].rev!==view.players[view.me].rev){
    const results=layers.querySelector('.pile-results')
    if(results)show(pop)
  }
  if(room&&(['info','intent','turn','resolved'].includes(pop)||pop==='log'&&!layers.querySelector('.record-search:focus-within,.record-search.filtering')))show(pop)
  if(view.phase==='done'&&before?.phase!=='done'){
    const matches=load('history',[])
    if(!matches.some(x=>x.g.matchId===view.matchId)){
      matches.unshift({date:Date.now(),g:{matchId:view.matchId,history:view.history,result:view.result,round:view.round+(view.series?.rounds||0),series:view.series,me:view.me,
        rules:view.rules,cardNames:Object.fromEntries(view.history.flatMap(f=>f.events.flatMap(e=>e.plays.map(a=>[a.key,cards[a.key].name])))),
        players:view.players.map(({name,school,team,stats,hp})=>({name,school,role:schools[school].name,team,stats,hp}))}})
      save('history',matches.slice(0,16))
    }
  }
  if(result)sound(result.rows[view.me].loss?'hit':'round')
  if(presentSettlement(before,view,result))return
  if(reward)toast(reward)
  if(result?.pickup)toast(result.pickup,3500)
  if(view.phase==='done'&&before?.phase!=='done')sound(outcome(view)==='胜利'?'win':'loss')
  const carry=!skipCasts&&room&&view.phase==='play'&&relayBrawl(view)&&before?.matchId===view.matchId&&
    before.series?.bout===view.series?.bout&&before.players[view.me].rev===view.players[view.me].rev
  const reveals=skipCasts?[]:[...(carry?pendingRelayCasts():[]),...relayReveals(before,view)]
  render()
  if(moved&&!drag&&!pop&&!lessMotion())change.slide?.(playTempo(prefs).scene*.52)
  announceRound(before,view,result)
  if(!drag&&!reversed)animateBoard(before,view,reveals)
  if(!drag&&replay)replayCasts(app,replay.id,false,prefs,replay)
}
function persist(){
  if(!local)return
  const {catalog,...snapshot}=local
  lastSave=local.phase!=='done'?{game:snapshot,form,source:portablePack,at:pausedAt||now()}:null
  if(!save('solo',lastSave)&&!prompted){prompted=true;toast('浏览器未允许保存进度，关闭网页后将丢失本局。')}
}
function updateSolo(skipCasts=false){
  persist()
  const g=viewOf(local,local.me??0)
  // Solo uses live engine arrays. Keep the prior play count stable for the
  // next animation, including cards appended in place by the combat engine.
  for(const player of g.players)player.played=player.played.slice()
  g.deadline=local.deadline
  showGame(g,skipCasts)
}
function startSolo(){
  close()
  prefs.school=form.seats[form.me].school
  prefSave()
  const remembered={...form,rules:{...form.rules}}
  if(form.exercise){
    remembered.rules.journey=form.exercise.interval
    delete remembered.exercise
  }
  save('setup-'+typeKey(),remembered)
  local=newGame(form.rules,form.seats,crypto.getRandomValues(new Uint32Array(1))[0],activePack)
  if(form.exercise&&activePack.handbook&&local.rules.journey){
    local.practice=form.exercise.id
    local.rehearsal=true
  }
  local.me=form.me
  schedule(local,Date.now(),speed())
  updateSolo()
}
function resume(){
  const source=lastSave.source||sampleKey
  if(portablePack!==source)display(source)
  form=lastSave.form;form.me??=0
  if(!form.exercise)form.rules={...form.rules,...savedRoute(form.rules)}
  local=lastSave.game
  if(!activePack.sample)local.catalog=activePack
  for(const p of local.players){
    p.trait??=schools[p.school].trait
    p.dex??=0;p.vulnerable??=0;p.frail??=0;p.owing??=0
  }
  if(local.deadline)local.deadline+=Date.now()-lastSave.at
  restoreRandomCamp(local)
  prepareIntents(local)
  schedule(local,Date.now(),speed())
  local.botAt=Date.now()+300
  updateSolo()
}
function toHome(){
  close()
  relayStart=null
  document.querySelector('#fx')?.replaceChildren()
  if(local)persist()
  local=null;room=null;game=null;selected=-1;screen='home'
  personal()
  render()
}
function notifyDisconnect(msg){
  if(!reconnect)toast(msg,4000)
  reconnect=true
  document.body.classList.add('reconnecting')
  showDisconnect('正在重连 · 返回主菜单')
}
function showDisconnect(label){
  let b=document.querySelector('#disconnect')
  if(!b){
    b=document.createElement('button')
    b.id='disconnect'
    b.addEventListener('click',detach)
    document.body.append(b)
  }
  b.textContent=label
}
function setConnected(){
  reconnect=false
  document.body.classList.remove('reconnecting')
  document.querySelector('#disconnect')?.remove()
}
// Older webviews support AbortController but lack AbortSignal.any/timeout.
// Keep cancellation active until the response body has arrived as well.
async function postGameJson(path,body,timeout,signal){
  const controller=new AbortController(),cancel=()=>controller.abort()
  if(signal?.aborted)cancel()
  else signal?.addEventListener('abort',cancel,{once:true})
  const timer=setTimeout(cancel,timeout)
  try{
    const r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body),signal:controller.signal})
    if(!r.headers.get('content-type')?.includes('application/json')){
      cancel()
      throw Error('请通过游戏服务器进入联机模式')
    }
    return {ok:r.ok,data:await r.json()}
  }finally{
    clearTimeout(timer)
    signal?.removeEventListener('abort',cancel)
  }
}
// Keep solo play independent of WebRTC, the signaling service and its client.
function loadPeerJS(){
  if(!window.RTCPeerConnection||!window.isSecureContext)throw Error('请用支持 WebRTC 的浏览器打开游戏网址')
  if(peerReady)return peerReady
  peerReady=new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    const timer=setTimeout(()=>finish(false),12000)
    function finish(loaded){
      clearTimeout(timer)
      script.onload=script.onerror=null
      script.remove()
      if(loaded&&window.Peer)resolve(window.Peer)
      else{peerReady=null;reject(Error('联机组件加载失败，请刷新网页后重试'))}
    }
    script.src='./peerjs-1.5.5.min.js'
    script.integrity='sha256-dgTYwxvsTxNLDRXC2AsdCV6hivAFNU9DnxQpH817QWg='
    script.onload=()=>finish(true)
    script.onerror=()=>finish(false)
    document.head.append(script)
  })
  return peerReady
}
function closeWebRoom(){
  webRoom?.close()
  webRoom=null
}
async function api(body,signal){
  if(onPages){
    if(!webRoom){
      const Peer=await loadPeerJS()
      if(signal?.aborted)throw new DOMException('已取消','AbortError')
      webRoom??=createWebRoom(Peer)
    }
    return webRoom.request(body,signal)
  }
  const {data}=await postGameJson('./api',body,body.op==='poll'?17000:16000,signal)
  if(data.error){
    const e=new Error(data.error);e.rejected=true
    throw e
  }
  return data
}
function accept(data){
  if(!connection||data.version<=(room?.version||0))return
  lag=data.now-Date.now()
  if(data.source&&portablePack!==data.source)display(data.source)
  room={...data,code:connection.code}
  syncSharing()
  if(!data.game){
    if(screen!=='lobby')close()
    screen='lobby';game=null
    render()
  }else showGame(data.game)
}
function detach(){
  resetSharing()
  const previous=connection
  connection=null
  previous?.abort.abort()
  closeWebRoom()
  save('room',null)
  setConnected();toHome()
}
async function poll(session){
  while(connection===session){
    try{
      const data=await api({op:'poll',code:session.code,token:session.token,version:room?.version||0},session.abort.signal)
      if(connection!==session)return
      setConnected()
      if(data.slots)accept(data)
    }catch(e){
      if(connection!==session)return
      if((onPages&&!webRoom)||['该席位已离开','房间已失效','此席位已在另一个页面恢复'].includes(e.message)){
        detach();toast(e.message);return
      }
      notifyDisconnect('网络中断，正在重连…')
      await new Promise(r=>setTimeout(r,1800))
    }
  }
}
function connect(auth,data){
  local=null;game=null;room=null
  save('room',webRoom?.hosting?null:auth)
  connection={...auth,abort:new AbortController()}
  if(data)accept(data)
  poll(connection)
}
async function send(req){
  if(netBusy)return
  netBusy=true
  const session=connection
  const opening=onPages&&['create','join'].includes(req.op)
  const attempt=opening?new AbortController():null
  if(opening){
    document.querySelector('#toasts').replaceChildren()
    openingRoom=attempt
    const host=req.op==='create'
    pop='connecting'
    app.inert=true
    layers.innerHTML=popup(host?'正在创建房间…':'正在连接房主…',
      '<p role="status">'+(host?'正在获取房间号':'房间号　'+esc(req.code))+'</p>'+btn('close','取消','secondary wide'))
    layers.querySelector('button')?.focus()
  }
  let pending
  // A slower relay may still be confirming the last move when another
  // tap arrives. Never replay the tap against a different hand index.
  const notice=req.op==='move'&&setTimeout(()=>{
    if(connection!==session)return
    pending=document.createElement('div')
    pending.textContent='等待房间确认…'
    document.querySelector('#toasts').append(pending)
  },350)
  try{
    const body={...req}
    if(session){body.code=session.code;body.token=session.token}
    const data=await api(body,attempt?.signal)
    if(session!==connection||attempt?.signal.aborted)return
    if(req.op==='leave'){detach();return}
    if(data.token){
      openingRoom=null
      close();history.replaceState(null,'',location.pathname)
      connect({code:req.code||data.code,token:data.token},data)
    }else accept(data)
    setConnected()
  }catch(e){
    if(attempt?.signal.aborted)return
    if(opening){
      openingRoom=null
      closeWebRoom();close()
      if(req.op==='join'){joinCode=req.code;show('join')}
    }
    toast(e.rejected||onPages?e.message:'没有连接到房间服务，请确认服务器仍在运行',onPages?5200:2450)
    if(req.op==='leave')detach()
  }finally{
    if(notice)clearTimeout(notice)
    pending?.remove()
    if(!attempt?.signal.aborted)netBusy=false
  }
}
function command(a){
  if(!game||netBusy)return
  app.querySelector('.round-change')?.remove()
  const p=game.players[game.me]
  if(game.phase==='play'&&['play','discard','undo','select'].includes(a.type)&&!lessMotion()){
    handChange={id:game.matchId,epoch:game.epoch,rev:p.rev,undo:a.type==='undo',
      slide:handTransition(app,['play','discard'].includes(a.type)?a.index:-1)}
  }
  selected=-1
  if(room)return send({op:'move',command:{...a,rev:p.rev},epoch:game.epoch,matchId:game.matchId})
  try{
    doAction(local,game.me,a)
    schedule(local,Date.now(),speed());updateSolo()
  }catch(e){handChange=null;toast(e.message)}
}
function play(index,target){
  if(!game||game.phase!=='play')return
  if(netBusy){toast('上一条操作还在确认，请稍后再出牌',1400);return}
  const p=game.players[game.me],c=cards[p.hand[index]]
  if(selected==='reserve'){
    if(!canReserve(game,p,index)){toast('请选择高亮的手牌');return}
    return command({type:'reserve',index})
  }
  if(p.owing&&c&&isActive(game,p))return command({type:'discard',index})
  const msg=reason(game,p,c)
  if(msg){toast(msg);return}
  const valid=targets(game,p,c)
  if(c.target==='self'||c.all||c.random)target=p.id
  if(target===undefined){
    if(valid.length===1)target=valid[0].id
    else{selected=selected===index?-1:index;render();return}
  }
  if(!valid.some(v=>v.id===target)){
    toast(c.aid?'请选中可援护的队友':'请选择存活的敌方目标');return
  }
  sound(c.guard||c.aid?'guard':'play')
  command({type:'play',index,to:target})
}
let drag=null,queuedRender=false
setInterval(()=>{
  if(local&&screen==='fight'&&!pop&&!detail&&!interlude&&!document.hidden&&!drag){
    if(advance(local,Date.now(),speed()))updateSolo()
  }
  refreshClock()
},100)

let pausedAt=0
function pauseClock(){
  if(!local)return
  if(pop||detail||interlude||document.hidden){pausedAt ||=Date.now()}
  else if(pausedAt){
    const elapsed=Date.now()-pausedAt
    if(local.deadline)local.deadline+=elapsed
    local.botAt+=elapsed
    pausedAt=0
    if(game)game.deadline=local.deadline
  }
}
document.addEventListener('visibilitychange',()=>{
  pauseClock()
  if(document.hidden)persist()
})
function inspect(key,slot){
  if(!cards[key]?.base)return
  clearInspection()
  if(!detail){
    detail=document.createElement('dialog')
    detail.className='dialog card-detail'
    detail.setAttribute('aria-label','卡牌详情')
    detail.addEventListener('close',()=>{detail?.remove();detail=null;pauseClock()})
    // Lifting the finger that opened the dialog can send a click to its
    // backdrop, even after a very long hold. Only a new outside tap closes it.
    let backdropPress=false
    detail.addEventListener('pointerdown',e=>{backdropPress=e.target===detail&&e.button===0})
    detail.addEventListener('click',e=>{if(e.target===detail&&backdropPress)detail.close()})
    document.body.append(detail)
    detail.showModal()
    pauseClock()
  }
  detail.innerHTML=detailBody(key)
  if(slot!=null&&selected!=='reserve'&&game?.players[game.me].hand?.[slot]===key){
    const info=inspectPlay(game,Number(slot))
    if(info)detail.querySelector('.dialog-scroll').insertAdjacentHTML('afterbegin',inspectionText(game,info))
  }
  detail.querySelector('.tool').focus({preventScroll:true})
}
function close(){
  if(openingRoom){
    openingRoom.abort();openingRoom=null
    closeWebRoom();netBusy=false
  }
  if(detail)detail.close()
  pop=''
  layers.replaceChildren()
  app.inert=false
  pauseClock()
}
function shelf(p){
  const storageKey='decks-'+deckFamily(activePack,p.school)
  const list=load(storageKey,[])
  return {storageKey,items:Array.isArray(list)?list.filter(row=>typeof row?.name==='string'&&typeof row.code==='string'):[]}
}
function savedDecks(p){
  const {items}=shelf(p)
  const ready=p.deck.length===10
  const samples=suggestions(activePack,p)
  const label=esc(schools[p.school].name)
  const summary=ids=>{
    const counts=new Map()
    for(const id of ids)counts.set(id,(counts.get(id)||0)+1)
    return [...counts].map(([id,n])=>esc(cards[id].name)+(n>1?' ×'+n:'')).join('、')
  }
  return `<section class="deck-library">
    <h3>${label} · 当前已选 ${p.deck.length} / 10</h3>
    <p>${p.deck.length?summary(p.deck):'选满 10 张后可以保存牌组或复制牌码。'}</p>
    ${ready?`<div class="deck-line"><input aria-label="牌组名称" id="deck-name" maxlength="18" placeholder="${label} · 牌组 ${items.length+1}">
      ${btn('store-deck','保存','primary')}${btn('copy-deck','复制牌码','secondary')}</div>`:''}
    <div class="deck-line"><input id="deck-code" aria-label="牌码" maxlength="1400" autocomplete="off" spellcheck="false" placeholder="粘贴 CR2 牌码">
      ${btn('use-code','载入牌码','secondary')}</div>
    <small>载入会替换当前选择，仍可继续修改。牌码适用于相同角色和卡包，自动匹配本场升级设置。含组队牌的牌组需要队友。</small>
    ${samples.length?'<h3>流派示例 · 可载入后修改</h3>':''}
    ${samples.map(({name,tip,indices},i)=>`<div class="deck-entry idea">
      <div><b>${esc(name)}</b>${btn('use-idea','载入','secondary',`data-i="${i}" aria-label="载入${esc(name)}"`)}</div>
      <p>${esc(tip)}</p><small>${summary(indices.map(index=>p.offer[index]))}</small>
    </div>`).join('')}
    <h3>本机收藏 · ${items.length} / 12</h3>
    ${items.map(({name,code},i)=>{
      let description,valid=true
      try{description=summary(decodeDeck(activePack,p,code).map(j=>p.offer[j]))}
      catch(e){valid=false;description=esc(e.message)}
      return `<div class="deck-entry">
        <div><b>${esc(name)}</b><span>${btn('delete-deck','删除','text-btn',`data-i="${i}"`)}
          ${btn('copy-stored','复制牌码','text-btn',`data-i="${i}"`)}
          ${btn('apply-deck','载入','secondary',`data-i="${i}" ${valid?'':'disabled'}`)}</span></div>
        <p>${description}</p></div>`
    }).join('')||'<p>收藏保存在这个浏览器中。可以复制牌码，带到其他电脑或联机页面。</p>'}
  </section>`
}
function manageDeck(act,i){
  const p=game?.players[game.me]
  if(!p||game.phase!=='pick'||game.rules.build!=='open'||p.lock)return
  const {items,storageKey}=shelf(p)
  try{
    if(act==='copy-deck')return copy(deckCode(activePack,p))
    if(act==='copy-stored')return copy(items[i].code)
    if(['apply-deck','use-code','use-idea'].includes(act)){
      const indices=act==='use-idea'?suggestions(activePack,p)[i].indices:
        decodeDeck(activePack,p,act==='use-code'?document.querySelector('#deck-code').value:items[i].code)
      draftFilter={...newFilter(),picked:true}
      close()
      return command({type:'load-deck',indices})
    }
    if(act==='store-deck'){
      const code=deckCode(activePack,p)
      const field=document.querySelector('#deck-name')
      const name=field.value.trim()||field.placeholder
      if(items.some(row=>row.code===code))return toast('这套牌已经收藏过了')
      if(items.length>=12)return toast('本角色已有 12 套收藏，请先删除不再需要的牌组。')
      items.unshift({name,code})
    }else if(act==='delete-deck'){
      const target=layers.querySelector('[data-act="delete-deck"][data-i="'+i+'"]')
      if(target.textContent!=='确认删除'){
        target.textContent='确认删除'
        setTimeout(()=>{target.textContent='删除'},4000)
        return
      }
      items.splice(i,1)
    }
    if(!save(storageKey,items))return toast('浏览器无法保存，请复制牌码备份')
    show('loadouts')
    toast(act==='store-deck'?'牌组已收藏':'已从本机删除')
  }catch(e){toast(e.message)}
}
function show(id){
  clearInspection()
  clearTrace(app)
  const refreshing=id===pop||isPile(id)&&isPile(pop)
  const pile=game?.phase==='play'&&isPile(id)
  if(pile&&!isPile(pop))pileTerm=''
  if(pile&&(!isPile(pop)||game.players[game.me].owing))playableOnly=false
  const typing=pile&&document.activeElement?.id==='pile-search'?document.activeElement:null
  const scroll=id===pop?layers.querySelector('.dialog-scroll')?.scrollTop:0
  const opened=id==='intent'&&pop===id?[...layers.querySelectorAll('.table-order[open]')].map(el=>el.dataset.seat):[]
  const expanded=id==='resolved'&&pop===id?[...layers.querySelectorAll('.turn-history details[open]')].map(el=>el.dataset.entry):[]
  const ruleHelp=id==='advanced'&&pop===id&&layers.querySelector('.rule-help[open]')
  if(id==='codex'&&pop!==id)bookFilter=newFilter()
  pop=id
  const p=game?.players[game.me]
  const primary=(act,title)=>btn(act,title,'primary wide')
  const nameField=`<label class="field-label">昵称<input id="nickname" maxlength="12" value="${esc(prefs.name)}" placeholder="旅人" autocomplete="nickname"></label>`
  if(pile)layers.innerHTML=popup('我的卡牌',pilePanel(game,id,pileTerm,playableOnly),'big pile-dialog')
  else switch(id){
    case 'loadouts':layers.innerHTML=popup('牌组库',savedDecks(p),'medium');break
    case 'packs':layers.innerHTML=popup('角色与卡包',packsForm(!!load('custom-pack')),'medium');break
    case 'offline':layers.innerHTML=popup('好友联机',
      '<p>房主双击游戏文件夹里的 <b>启动游戏.cmd</b>，在自动打开的页面创建房间。在线期间保持启动窗口开启。</p>'+
      '<p>同一网络可直接复制局域网邀请。异地朋友请选择「生成外网邀请」。朋友点开链接就能加入。</p>'+
      '<p>这里的单机存档留在原文件中。已启动服务时，可以直接前往本机开房。</p>'+
      primary('local-room','已启动，前往创建房间')+btn('close','继续单机','text-btn wide'));break
    case 'stop-sharing':layers.innerHTML=popup('停止外网邀请',
      '<p>使用外网链接的玩家会断开连接。房间和局域网玩家不受影响。</p>'+
      primary('confirm-stop-sharing','停止外网邀请')+btn('close','取消','text-btn wide'));break
    case 'profile':layers.innerHTML=popup('修改昵称',nameField+primary('rename','保存'));break
    case 'join':
      layers.innerHTML=popup('加入房间',nameField+
        `<label class="field-label">房间号${onPages?'或邀请链接':''}<input placeholder="${onPages?'输入 6 位房间号或粘贴邀请链接':'输入 6 位房间号'}" id="roomcode" maxlength="${onPages?256:6}" autocapitalize="characters" spellcheck="false" autocomplete="off" value="${esc(joinCode)}"></label>`+
        (onPages?'<p class="desc-text">与房主直连，请只加入熟人的房间。</p>':'')+primary('connect','加入房间'))
      break
    case 'settings':layers.innerHTML=popup('游戏设置',settings(prefs));break
    case 'guide':layers.innerHTML=popup('玩法指南',guide(onPages),'medium guide-dialog');break
    case 'codex':layers.innerHTML=popup('卡牌图鉴 · '+catalogCount()+' 种',codex(page,bookFilter),'big');break
    case 'starter':layers.innerHTML=popup(suit(form.seats[form.me].school)+' · 起始牌组',gallery(startingDeck(form.rules,activePack,form.seats[form.me].school)),'big');break
    case 'foul-warning':
      layers.innerHTML=popup('使用污浊药水？','<p>敌我全体各受 12 点伤害，包括你自己。</p>'+
        btn('drink','确认使用','secondary wide',`data-i="${p.trip.potions.length}"`)+primary('close','取消'))
      break
    case 'bag':
      layers.innerHTML=popup('旅途行囊',bagPanel(game),'medium')
      if(prefs.assist)showAdvice(layers,game,selected,true)
      break
    case 'roadbook':{
      const inGame=screen==='fight'
      const interval=inGame?game.rules.journey:form.rules.journey
      const role=inGame?p.school:form.seats[form.me].school
      layers.innerHTML=popup('旅途图鉴',roadBook(interval,role,screen==='setup',inGame?game.rules.autoRoad:form.rules.autoRoad),'medium')
      break
    }
    case 'deck':{
      const picking=game.phase==='pick',keep=picking&&keepsStarter(game.rules,activePack)
      const deck=picking?draftDeck(game.rules,activePack,p):p.deck
      const info=picking&&game.rules.build==='draft'?
        (keep?'已保留全部起始牌。':'十轮全跳时使用角色起始牌组。')+'已选 '+p.deck.length+' 张，已跳过 '+(p.picks.length-p.deck.length)+' 轮。':
        keep?'已保留原始起始牌组，另选 '+p.deck.length+' / 10 张。':''
      layers.innerHTML=popup('我的牌组 · '+deck.length+' 张',(info?'<p>'+info+'</p>':'')+gallery(deck,'还没有选牌'),'big')
      break
    }
    case 'draw':layers.innerHTML=popup('抽牌堆 · 顺序隐藏',gallery(p.pile),'big');break
    case 'discard':layers.innerHTML=popup('弃牌堆 · '+p.bin.length+' 张',gallery(p.bin),'big');break
    case 'spent':layers.innerHTML=popup('消耗区',gallery(p.spent),'big');break
    case 'log':layers.innerHTML=popup('战斗记录',logPanel(game,local?.history),'medium');break
    case 'turn':case 'resolved':case 'fall':
      layers.innerHTML=turnPanel(game,id==='fall'?'fall':id==='resolved',interlude)
      for(const key of expanded){
        const entry=layers.querySelector('.turn-history details[data-entry="'+key+'"]')
        if(entry)entry.open=true
      }
      break
    case 'intent':
      layers.innerHTML=popup(game.players.length>2?'全场出牌':'对手出牌',intentPanel(game),'medium orders-dialog')
      for(const seat of opened){
        const entry=layers.querySelector('.table-order[data-seat="'+seat+'"]')
        if(entry)entry.open=true
      }
      break
    case 'info':layers.innerHTML=popup('战场状态',info(game,focus),'medium');break
    case 'player-deck':layers.innerHTML=popup('全场牌组',publicDeckPanel(game,focus),'big deck-dialog');break
    case 'player-record':{
      const player=game.players[focus]
      const body=seatLog?.error?'<p>暂时无法读取历史，请重新打开。</p>':playerRecord(game,player,seatLog?.rows)
      layers.innerHTML=popup(esc(player.name)+' · 遗物与历轮出牌',body,'medium orders-dialog')
      break
    }
    case 'history':{
      past=load('history',[])
      const records=past.map(({date,g},i)=>btn('past',`<strong>${outcome(g)}</strong><span>${g.players[g.me].role?esc(g.players[g.me].role):suit(g.players[g.me].school)} · ${formats[g.rules.format].short} · ${g.round} 轮</span><small>${new Date(date).toLocaleDateString('zh-CN')}</small>${icon('arrow',16)}`,'record',`data-i="${i}"`)).join('')
      layers.innerHTML=popup('近期战绩',records||'<p class="empty">完成一场对战后，可以在这里查看复盘。</p>','medium')
      break
    }
    case 'recap':case 'past':{
      const g=id==='past'?past[focus].g:game
      layers.innerHTML=popup('逐轮复盘 · '+outcome(g),recap(g.history,g.players.map(p=>p.name),g.cardNames,g.players.map(p=>p.team)),'medium')
      break
    }
    case 'seat':layers.innerHTML=popup('席位 '+(focus+1),seatForm(editing,focus,!!room||screen==='host',focus===(room?.me??form.me),!room&&screen==='setup'&&focus!==form.me,room?.rules||form.rules),'seat-dialog');break
    case 'advanced':layers.innerHTML=popup('详细设置',advanceForm(advanced),'medium rules-dialog',
      {footer:btn('adv-reset','恢复默认','text-btn')+btn('adv-ok',room?'应用并返回':'保存设置','primary')});break
    case 'lobby-rules':layers.innerHTML=popup('对局规则',rulesForm(advanced,true,1,true),'medium rules-dialog',
      {footer:btn('adv-ok','保存设置','primary')});break
    case 'abandon':layers.innerHTML=popup('放弃本局？',
      '<p>当前单人对战的进度将被删除，无法恢复。战绩和保存的牌组会保留。</p>'+
      primary('close','保留进度')+btn('confirm-abandon','确认放弃','text-btn wide danger-text'));break
    case 'replace':layers.innerHTML=popup('开始新对战','<p>这会替换浏览器里尚未结束的单人对战。</p>'+primary('replace','开始新对战')+btn('close','取消','text-btn wide'));break
    case 'quit':layers.innerHTML=popup(room?'离开房间':'暂停对战',
      (webRoom?.hosting?'<p>你是房主。离开后房间会关闭，所有玩家将断开连接。</p>':room?sharing?.state==='ready'||sharing?.state==='starting'?'<p>你正在分享这个房间。离开会关闭外网邀请，外网玩家会断开连接。</p>':'<p>对战中离开后，原席位将由 AI 接管。其他在线玩家可以继续对局。</p>':'<p>单人进度会保存在当前浏览器。下次可以从主菜单继续。</p>')+
      (room?'':primary('close','继续对战'))+
      btn('confirm-quit',room?'确认离开':'保存并返回主菜单','secondary wide')+
      (!room?btn('surrender','认输并结束本局','text-btn wide danger-text'):'')
    );break
  }
  pauseClock();app.inert=true
  if(refreshing){
    const dialog=layers.querySelector('.dialog')
    if(dialog)dialog.style.animation='none'
  }
  if(ruleHelp)layers.querySelector('.rule-help').open=true
  if(scroll)layers.querySelector('.dialog-scroll').scrollTop=scroll
  if(typing){
    const input=layers.querySelector('#pile-search')
    input.focus({preventScroll:true})
    input.setSelectionRange(typing.selectionStart,typing.selectionEnd)
  }else if(id==='join'||id==='profile'){
    const input=document.querySelector(id==='profile'||joinCode?'#nickname':'#roomcode')
    input.focus();input.select()
  }else{
    const confirm=markSpaceConfirmation()
    const entry=confirm||layers.querySelector('button')
    entry?.focus({preventScroll:true})
  }
}
function updateName(){
  const n=document.querySelector('#nickname').value.trim().replace(/[\p{Cc}\p{Cf}<>]/gu,'')
  prefs.name=n||'旅人';prefSave()
}
function changeField(field,v){
  if(field==='page'){page=v;bookFilter=newFilter();show('codex');layers.querySelector('.dialog-scroll').scrollTop=0;return}
  if(pop==='seat'){
    if(field==='kind')editing.bot=v
    if(field==='seatLevel')editing.level=v
    show('seat');return
  }
  if(field==='pace'&&(Object.hasOwn(paceRules,v)||v==='focus')){
    const settings={...paceRules[v==='focus'?'safe':v],focusGuard:v==='focus',reserve:v==='focus'}
    if(pop==='lobby-rules'){Object.assign(advanced,settings);show(pop)}
    else{Object.assign(form.rules,settings);render()}
    return
  }
  if(field==='route'){
    const settings=routeSettings(v)
    if(pop==='lobby-rules'){Object.assign(advanced,settings);show(pop)}
    else{
      if(form.exercise){
        if(!settings.journey)delete form.exercise
        else{form.exercise.interval=settings.journey;settings.journey=1}
      }
      Object.assign(form.rules,settings)
      render()
    }
    return
  }
  if(pop==='advanced'||pop==='lobby-rules'){
    advanced[field]=v;show(pop)
    layers.querySelector('[data-field="'+field+'"][aria-pressed="true"]')?.focus({preventScroll:true})
    return
  }
  if(field==='format'){
    const mixed=id=>activePack.handbook&&['trio','chaos'].includes(id)
    if(mixed(form.rules.format)!==mixed(v)){
      const {lifeScale,cap,focusGuard,reserve}=form.rules
      if(mixed(v)){
        form.beforeFFA={lifeScale,cap,reserve,focusGuard:false}
        if(lifeScale===100&&!cap)Object.assign(form.rules,paceRules.safe,{focusGuard:true,reserve:true})
      }else{
        if(focusGuard)Object.assign(form.rules,form.beforeFFA||{...paceRules.classic,reserve:false},{focusGuard:false})
        delete form.beforeFFA
      }
    }
    if(form.me>=formats[v].teams.length)swapLocal(0)
    const slots=Array.from(formats[v].teams,(_,i)=>form.seats[i]??{school:defaultSchool(i),bot:true,level:form.level})
    form.seats=slots
  }
  if(field==='level'){
    form.level=v
    for(const s of form.seats)s.level=v
  }else form.rules[field]=v
  render()
}
async function copy(value,field='#invite'){
  try{await navigator.clipboard.writeText(value);toast('已复制')}
  catch{
    const text=document.createElement('textarea')
    text.value=value;text.style.position='fixed';text.style.left='0';text.style.top='0'
    document.body.append(text);text.select()
    const ok=document.execCommand('copy');text.remove()
    if(ok)toast('已复制')
    else {document.querySelector(field)?.select();toast('请手动复制 '+value,5000)}
  }
}
function clickAction(el){
  const {act,field,value}=el.dataset
  if(act==='speed'){toggleSpeed();return}
  if(interlude&&!pop){
    if(['log','settings','resolved'].includes(act))show(act)
    if(act==='settled-seat'){
      show('resolved')
      const round=el.dataset.round?'[data-round="'+Number(el.dataset.round)+'"]':''
      const seat=layers.querySelector('.turn-history [data-seat="'+Number(el.dataset.i)+'"]'+round)
      if(seat){
        seat.classList.add('reviewing')
        for(const entry of seat.querySelectorAll('details'))entry.open=true
        seat.scrollIntoView({block:'start'})
      }
    }
    if(act==='next-scene')nextScene()
    return
  }
  const i=Number(el.dataset.i)
  if(act!=='card'&&act!=='sound'&&act!=='unit'&&field!=='muted')sound()
  switch(act){
    case 'player-deck':{
      if(!game?.players[i]?.publicDeck||game.phase==='pick')break
      focus=i
      show(act)
      const body=layers.querySelector('.dialog-scroll')
      if(body)body.scrollTop=0
      layers.querySelector('.deck-seat[aria-pressed="true"]')?.focus({preventScroll:true})
      break
    }
    case 'player-record':{
      focus=i
      const request=seatLog=local?{rows:settledPlays(local,i)}:{}
      show(act)
      if(!local&&connection){
        const session=connection
        api({op:'record',id:i,code:session.code,token:session.token,matchId:game.matchId})
          .catch(()=>({error:true})).then(result=>{
            if(connection!==session||seatLog!==request||pop!==act)return
            seatLog=result;show(act)
          })
      }
      break
    }
    case 'use-idea':case 'copy-deck':case 'copy-stored':case 'apply-deck':case 'use-code':case 'store-deck':case 'delete-deck':manageDeck(act,i);break
    case 'inspect':inspect(el.dataset.ref);break
    case 'dismiss-detail':detail?.close();break
    case 'show-face':break
    case 'beta-pack':choosePack(rosterKey);break
    case 'sample-pack':choosePack(sampleKey);break
    case 'practice-pack':choosePack(practiceKey);break
    case 'stored-pack':choosePack(load('custom-pack'));break
    case 'example-sheet':document.querySelector('#sheet').value=exampleSheet;checkSheet(false);break
    case 'download-sheet':downloadSheet();break
    case 'check-pack':checkSheet(false);break
    case 'use-pack':checkSheet(true);break
    case 'swap-local':swapLocal(focus);close();render();break
    case 'home':toHome();break
    case 'continue':resume();break
    case 'confirm-abandon':
      if(screen!=='home'||pop!=='abandon'||!lastSave)break
      if(!save('solo',null)){toast('无法删除存档，请检查浏览器的存储权限');break}
      lastSave=null
      close();render()
      app.querySelector('[data-act="solo"]')?.focus({preventScroll:true})
      break
    case 'local-room':window.open('http://127.0.0.1:4173/?host=1','_blank','noopener');break
    case 'solo':case 'host':
      form=initial(act==='host')
      screen=act==='host'?'host':'setup';render();break
    case 'start':
      if(screen==='host'){
        if(onPages&&activePack.custom){toast('网页联机请先切换到内置卡包');break}
        prefs.school=form.seats[0].school;prefSave();save('host-'+typeKey(),form)
        send({op:'create',rules:form.rules,seats:form.seats,name:prefs.name,source:portablePack})
      }else if(lastSave)show('replace')
      else startSolo()
      break
    case 'replace':case 'rematch':startSolo();break
    case 'setup-again':game=local=null;screen='setup';render();break
    case 'join':joinCode='';show('join');break
    case 'connect':{
      const input=document.querySelector('#roomcode').value.trim()
      let code=input.toUpperCase()
      if(onPages){
        const match=/^https:\/\/([a-z0-9-]+\.(?:app\.)?(?:lhr\.life|localhost\.run))\/\?room=([a-z0-9]{6})$/i.exec(input)
        if(match){
          location.assign('https://'+match[1]+'/?room='+match[2].toUpperCase())
          return
        }
        if(input.startsWith(location.origin+location.pathname+'?room=')){
          code=input.slice((location.origin+location.pathname+'?room=').length).toUpperCase()
        }
      }
      if(!/^[A-Z0-9]{6}$/.test(code)){toast('请输入 6 位房间号');return}
      updateName();send({op:'join',code,name:prefs.name})
      break
    }
    case 'rename':updateName();close();render();break
    case 'sound':prefs.muted=!prefs.muted;prefSave();sound();render();break
    case 'tempo':{
      prefs.slow=value==='slow'
      prefSave();show('settings')
      layers.querySelector('[data-act="tempo"][aria-pressed="true"]')?.focus({preventScroll:true})
      break}
    case 'toggle':prefs[field]=!prefs[field];prefSave();show('settings');if(!interlude)render();break
    case 'full':
      if(document.fullscreenElement)document.exitFullscreen()
      else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>toast('当前浏览器无法切换全屏'))
      else toast('当前浏览器不提供全屏入口')
      break
    case 'choose':changeField(field,value==='true'?true:value==='false'?false:/^-?\d+$/.test(value)?Number(value):value);break
    case 'school':
      if(pop==='seat'){editing.school=i;show('seat')}
      else{form.seats[form.me].school=i;page=schoolPage(i);render()}
      break
    case 'lobby-rules':case 'advanced':
      if(pop!=='lobby-rules')advanced={...(room?.rules||form.rules)}
      show(act);break
    case 'adv-reset':advanced={...defaultRules,...packSettings(),format:advanced.format,mode:advanced.mode,build:advanced.build};show('advanced');break
    case 'adv-ok':
      if(pop==='advanced'&&room){show('lobby-rules');break}
      if(room)send({op:'rules',rules:advanced})
      else{
        if(form.exercise&&advanced.journey!==form.rules.journey)delete form.exercise
        form.rules=advanced
      }
      close();render();break
    case 'seat':
      focus=i;editing={...(room?room.slots:form.seats)[i]}
      if(schools.length===1)editing.school=0
      show('seat');break
    case 'confirm-seat':
      if(room){
        if(room.me===focus)send({op:'school',school:editing.school})
        else send({op:'slot',index:focus,seat:editing})
      }else{
        form.seats[focus]=editing
        if(focus===form.me)page=schoolPage(editing.school)
      }
      close();render();break
    case 'swap':send({op:'swap',a:room.me,b:i});break
    case 'copy-code':copy(room.code);break
    case 'invite':copy(invitation());break
    case 'share-start':updateSharing('start');break
    case 'share-stop':
      if(sharing?.state==='ready'&&room.slots.some((s,i)=>s.human&&i!==room.me))show('stop-sharing')
      else updateSharing('stop')
      break
    case 'confirm-stop-sharing':close();updateSharing('stop');break
    case 'share-copy':
      updateSharing('status').then(state=>{
        if(state?.url)copy(state.url,'#public-invite')
        else toast('外网邀请还未就绪，请稍后重试')
      })
      break
    case 'launch':send({op:'start'});break
    case 'return-room':send({op:'lobby'});break
    case 'auto':
      if(local){autoBuild(local,game.me);schedule(local,Date.now(),speed());updateSolo()}
      else send({op:'auto',matchId:room.game.matchId})
      break
    case 'index-prev':case 'index-next':case 'selected-only':changeIndex(act);break
    case 'path':command({type:act,path:value});break
    case 'practice-event':{
      const event=encounters.find(e=>e.id===value&&!e.ancient)
      if(screen!=='setup')break
      const interval=form.exercise?.interval??form.rules.journey
      form.exercise=event?{id:event.id,name:event.name,interval}:null
      form.rules.journey=event?1:interval
      close();render()
      toast(event?'第一轮结束后练习「'+event.name+'」':'已恢复随机事件')
      break
    }
    case 'ask-drop':
      layers.innerHTML=popup('丢弃药水',`<p>丢弃一瓶「${esc(value)}」？不会触发药效。</p>`+
        btn('drop-vial','确认丢弃','secondary wide',`data-i="${i}"`)+btn('bag','保留','primary wide'))
      layers.querySelector('[data-act="bag"]')?.focus()
      break
    case 'drink':case 'drop-vial':
      if(act==='drink'&&pop!=='foul-warning'&&game.players[game.me].trip.potions.length===i)show('foul-warning')
      else{close();command({type:act,index:i})}
      break
    case 'skip':command({type:act});break
    case 'pass-tier':case 'reveal':case 'reroll':case 'target':case 'pick':case 'remove':command({type:act,index:i});break
    case 'resolve-card':command({type:'select',index:i});break
    case 'reserve':
      if(reservedIndex(game,game.players[game.me])>=0)command({type:'reserve',index:-1})
      else{selected=selected==='reserve'?-1:'reserve';render()}
      break
    case 'card':play(i);break
    case 'playable-only':{
      playableOnly=!playableOnly
      el.setAttribute('aria-pressed',String(playableOnly))
      layers.querySelector('.pile-results').innerHTML=lookupResults(game,pop,pileTerm,playableOnly)
      layers.querySelector('.dialog-scroll').scrollTop=0
      break
    }
    case 'locate':{
      close()
      const item=app.querySelector('#hand [data-i="'+i+'"]')
      if(!item)break
      app.querySelector('#hand .located')?.classList.remove('located')
      item.classList.add('located')
      item.focus({preventScroll:true})
      item.scrollIntoView({behavior:lessMotion()||prefs.fast?'instant':'smooth',block:'nearest',inline:'center'})
      break
    }
    case 'focus':{
      const to=game.focus===i?null:i
      close()
      command({type:'focus',to})
      break
    }
    case 'trace':
      if(selected>=0)play(selected,i)
      else replayCasts(app,i,false,prefs)
      break
    case 'trace-prev':case 'trace-next':case 'trace-toggle':case 'trace-stop':controlTrace(act);break
    case 'unit':
      if(selected>=0)play(selected,i)
      else {focus=i;show('info')}
      break
    case 'own':focus=game.me;show('info');break
    case 'cancel':selected=-1;render();break
    case 'relay-skip':
      if(local&&!room&&skipRelayBots(local,Date.now(),speed()))updateSolo(true)
      break
    case 'end':case 'undo':command({type:act});break
    case 'close':close();break
    case 'quit':
      if(room&&(screen==='lobby'||sharing?.url||webRoom?.hosting))show('quit')
      else if(game?.phase==='done'){
        if(room)send({op:'leave'})
        else toHome()
      }else show('quit')
      break
    case 'surrender':
      local.phase='done'
      local.result={team:local.players.find(p=>p.team!==local.players[game.me].team).team,conceded:true}
      close();updateSolo();break
    case 'confirm-quit':
      if(room)send({op:'leave'})
      else toHome()
      break
    case 'past':focus=i;show('past');break
    default:show(act)
  }
}
document.addEventListener('change',e=>{
  if(e.target.id==='address'){
    addr=Number(e.target.value)
    render()
  }
})
let suppress=0
document.addEventListener('click',e=>{
  if(performance.now()<suppress&&e.detail>0)return
  if(e.target.classList.contains('overlay')){close();return}
  const el=actOf(e.target)
  if(el&&!el.disabled)clickAction(el)
})
function markSpaceConfirmation(){
  const confirm=spaceConfirmation()
  if(confirm){
    confirm.setAttribute('aria-keyshortcuts','Space')
    if(prefs.keys)confirm.setAttribute('data-space-hint','')
  }
  return confirm
}
// Only opt in deliberate confirmations. The enabled button owns validation,
// including incomplete rewards, shop purchases and mandatory card choices.
function spaceConfirmation(){
  if(pop){
    if(pop==='seat'&&!editing?.away)return layers.querySelector('[data-act="confirm-seat"]:enabled')
    if(pop==='advanced'||pop==='lobby-rules')return layers.querySelector('[data-act="adv-ok"]:enabled')
    return null
  }
  if(screen==='setup')return app.querySelector('[data-act="start"]:enabled')
  if(screen!=='fight'||!game)return null
  if(game.phase==='play'){
    if(hasChoice(game.players[game.me]))return app.querySelector('.choice-stage [data-act="resolve-card"][data-i="-1"]:enabled')
    if(selected!==-1)return null
  }
  return app.querySelector('button[data-act="end"]:enabled')
}
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.isComposing||detail)return
  const space=e.code==='Space'||e.key===' '
  const editingText=e.target.isContentEditable||e.target.closest?.('input,textarea,select')
  if(space&&editingText)return
  if(interlude&&!pop){
    // Let a focused button handle its own activation, including 明细.
    if((space||e.key==='Enter')&&!actOf(e.target)){
      e.preventDefault()
      nextScene()
    }
    return
  }
  if(e.key==='Escape'){
    if(e.target.id==='guide-search'&&e.target.value){
      e.preventDefault();e.target.value='';filterGuide(e.target)
    }
    else if(e.target.id==='choice-search'){
      e.preventDefault();e.target.value='';filterChoices('');e.target.blur()
    }
    else if(pop)close()
    else if(app.querySelector('.trace-controls')){
      clearTrace(app)
      e.target.closest?.('.casts')?.blur()
    }
    else if(selected!==-1){selected=-1;render()}
    else if(screen==='fight'&&game.phase!=='done')show('quit')
    else if(['setup','host'].includes(screen))toHome()
    return
  }
  if(pop){
    if(space){
      const confirm=spaceConfirmation()
      // A rules pill keeps focus after a change. Pressing it again would
      // just re-select the same value. Other controls retain native Space.
      if(confirm&&(!actOf(e.target)||e.target.closest?.('[data-act="choose"][aria-pressed="true"]'))&&
          !e.target.closest?.('button:not([data-act]),summary,a')){
        e.preventDefault()
        confirm.click()
      }
      return
    }
    if(e.key==='Enter'&&e.target.tagName==='INPUT'){
      if(e.target.id==='deck-code')manageDeck('use-code')
      else layers.querySelector('.primary')?.click()
    }
    return
  }
  if(drag||editingText)return
  if(space){
    const replay=app.querySelector('.trace-controls')
    if(e.target.closest?.('button,summary,a')&&!(replay&&e.target.closest('.casts')))return
    if(!game&&screen!=='setup')return
    e.preventDefault()
    if(netBusy)return
    if(replay){controlTrace('trace-toggle');return}
    if(game?.phase==='play'&&selected>=0){
      app.querySelector('.unit.eligible:hover .unit-face')?.click()
      return
    }
    spaceConfirmation()?.click()
    return
  }
  if(!game)return
  if(hasChoice(game.players[game.me])&&game.phase==='play'){
    if(/^[1-9]$/.test(e.key)&&app.querySelector('.choices [data-i="'+(Number(e.key)-1)+'"]:not([hidden])'))command({type:'select',index:Number(e.key)-1})
    else if(e.code==='KeyZ'&&game.players[game.me].undo)command({type:'undo'})
    return
  }
  if(game.phase==='play'&&selected>=0&&['ArrowLeft','ArrowRight'].includes(e.key)){
    const seats=[...app.querySelectorAll('.eligible .unit-face')]
      .sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left)
    if(!seats.length)return
    e.preventDefault()
    const index=seats.indexOf(document.activeElement),right=e.key==='ArrowRight'
    const next=index<0?(right?0:seats.length-1):(index+(right?1:-1)+seats.length)%seats.length
    seats[next].focus({preventScroll:true})
    return
  }
  if(game.phase==='play'&&(e.code==='KeyT'||e.code==='KeyR'&&game.last&&game.last.bout===game.series?.bout)){
    e.preventDefault()
    show(e.code==='KeyT'?'turn':'resolved')
    return
  }
  if(e.code==='KeyH'&&game.phase==='play'){
    e.preventDefault()
    show('hand')
    layers.querySelector('#pile-search')?.focus()
    return
  }
  if(/^[1-9]$/.test(e.key)&&game.phase==='play'&&game.players[game.me].hand[e.key-1])play(e.key-1)
  else if(e.code==='KeyZ'&&app.querySelector('[data-act="undo"]:not([disabled])'))command({type:'undo'})
})

function endPress(){
  if(press)clearTimeout(press.timer)
  press=null
}
document.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.shiftKey||e.deltaX||!e.deltaY)return
  const hand=e.target.closest?.('#hand')
  if(!hand||hand.scrollWidth<=hand.clientWidth)return
  e.preventDefault()
  hand.scrollLeft+=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?hand.clientWidth:1)
},{passive:false})
document.addEventListener('contextmenu',e=>{
  const ref=e.target.closest('[data-ref]')?.dataset.ref
  if(!detail&&cards[ref]?.base){
    e.preventDefault();endPress()
    if(drag)endDrag({pointerId:drag.pointer},true)
    suppress=performance.now()+300
    inspect(ref,e.target.closest('#hand .card')?.dataset.i)
  }
})
document.addEventListener('pointerdown',e=>{
  endPress()
  // Only suppress the synthetic click belonging to the just-finished drag.
  // A fresh press on the next card is an intentional action, even within 300 ms.
  if(e.isPrimary&&e.button===0)suppress=0
  const ref=e.target.closest('[data-ref]')?.dataset.ref
  if(e.pointerType==='mouse'||detail||!cards[ref]?.base)return
  const slot=e.target.closest('#hand .card')?.dataset.i
  press={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
    if(drag)endDrag({pointerId:drag.pointer},true)
    suppress=performance.now()+700
    inspect(ref,slot);press=null
  },480)}
})
document.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>9)endPress()})
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,endPress)
// Capture the card once. Incoming room frames are buffered while the pointer
// moves, so a bot's play can never replace the node underneath a drag.
document.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.hand [data-act="card"]')
  if(!el||selected==='reserve'||game?.players[game.me].owing||e.button!==0||!e.isPrimary||netBusy||el.classList.contains('unavailable'))return
  clearInspection()
  clearTrace(app)
  const wide=e.pointerType==='touch'&&isLandscapePhone()
  drag={i:Number(el.dataset.i),el,x:e.clientX,y:e.clientY,pointer:e.pointerId,wide,
    key:el.dataset.key,epoch:game.epoch,rev:game.players[game.me].rev}
})
function under(x,y){return document.elementFromPoint(x,y)?.closest('.unit')}
function showDragAim(d,unit){
  d.clearAim?.()
  d.clearAim=null
  if(!unit||!game||game.epoch!==d.epoch||game.players[game.me].rev!==d.rev)return
  const id=Number(unit.dataset.i),target=game.players[id]
  const aim=dragForecast(game,d.i,id)
  if(!aim)return
  const remove=showOutlook(app,id===game.me?'自己':target.name,aimDetails(game,target,aim))
  const badge=d.ghost.querySelector('.card-type'),oldText=badge.textContent,oldClass=badge.className
  const desc=d.ghost.querySelector('.desc'),values=document.createElement('div')
  values.className='aim-values'
  values.innerHTML=aim.values.map(({label,n,tone})=>'<span>'+esc(label)+' <b class="'+tone+'">'+esc(n)+'</b></span>').join('')
  desc.replaceWith(values)
  badge.className='card-type live'
  badge.textContent=(aim.echo&&!aim.control?'下轮 ':'')+(aim.group?'全体 · ':'→ ')+(id===game.me?'自己':target.name)
  d.ghost.dataset.aim=aim.values.length>3?'many':'on'
  const restore=showAimImpact(app,unit,target,aim)
  d.clearAim=()=>{
    remove?.()
    delete d.ghost.dataset.aim
    badge.textContent=oldText;badge.className=oldClass
    values.replaceWith(desc)
    restore?.()
  }
}
document.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.pointer)return
  const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y
  if(!d.ghost){
    if(Math.hypot(dx,dy)<10)return
    if(e.pointerType==='touch'&&Math.abs(dx)>Math.abs(dy)){
      // A far target on a landscape phone can be three card widths away
      // but only one row up. Leave shallow sideways swipes to the hand.
      if(!d.wide||dy>-Math.max(5,Math.abs(dx)*.24))return
    }
    if(!game||game.epoch!==d.epoch){endDrag(e,true);return}
    d.ghost=d.el.cloneNode(true)
    d.ghost.className='card ghost'
    document.querySelector('#fx').append(d.ghost)
    d.el.classList.add('dragging')
    if(prefs.assist)dragAdvice(app,game,d.i)
    const list=aimTargets(game,game.players[game.me],cards[d.key])
    for(const t of list)app.querySelector('.unit[data-i="'+t.id+'"]')?.classList.add('eligible')
  }
  const t=under(e.clientX,e.clientY)
  if(d.hover!==t||d.aimView!==game){
    d.hover?.classList.remove('hover-target')
    d.hover=t;t?.classList.add('hover-target')
    d.aimView=game
    showDragAim(d,t)
  }
  // Keep the aimed card beside the pointer so it doesn't cover the HP bar.
  const x=d.clearAim?Math.max(77,Math.min(innerWidth-77,e.clientX+(e.clientX<innerWidth/2?99:-99))):e.clientX
  const y=d.clearAim?Math.max(150,e.clientY):e.clientY
  d.ghost.style.transform='translate('+x+'px,'+y+'px) translate(-50%, -70%) rotate(4deg)'
})
function endDrag(e,cancelled=false){
  if(!drag||e.pointerId!==drag.pointer)return
  const d=drag
  drag=null
  if(d.ghost){
    suppress=performance.now()+300
    d.clearAim?.()
    d.ghost.remove()
    const t=under(e.clientX,e.clientY)
    // A drag from the lower row back onto another card stays in the hand.
    const hand=d.el.closest('#hand')
    if(!cancelled&&game&&d.epoch===game.epoch&&d.rev===game.players[game.me].rev&&
      (t||e.clientY<(hand||d.el).getBoundingClientRect().top-15)){
      play(d.i,t?Number(t.dataset.i):undefined)
    }
    // A successful local play has already repainted the board and started
    // its cast trace. Only clean up if the original drag node is still here.
    if(d.el.isConnected)render()
  }
  if(queuedRender){
    queuedRender=false
    if(!d.ghost&&cancelled)render()
    else if(!d.ghost)setTimeout(()=>{if(d.el.isConnected)render()},20)
  }
}
document.addEventListener('pointerup',e=>endDrag(e))
document.addEventListener('pointercancel',e=>endDrag(e,true))
window.addEventListener('blur',()=>{if(drag)endDrag({pointerId:drag.pointer},true)})
window.addEventListener('pagehide',()=>persist())
if(onPages)window.addEventListener('beforeunload',event=>{
  if(webRoom?.hosting&&connection){
    event.preventDefault()
    event.returnValue=true
  }
})

const entry=server&&window.cinderEntry
if(entry){
  delete window.cinderEntry
  document.querySelector('#entry-style')?.remove()
  serviceMode='invitation'
  if(entry.name){prefs.name=entry.name;prefSave()}
  try{history.replaceState(null,'',location.pathname)}catch{}
}else render()
const params=new URLSearchParams(location.search)
const invitationCode=(params.get('room')||'').toUpperCase()
const auth=entry?.auth||((server||onPages)&&load('room'))
if(auth?.token&&(entry||!invitationCode||auth.code===invitationCode)){
  app.innerHTML='<div class="loading">正在同步房间…</div>'
  // An old guest tab may outlive the host. Let players go straight to solo
  // even before the first signaling timeout.
  if(onPages)showDisconnect('取消重连 · 返回主菜单')
  connect(auth)
}
else if((server||onPages)&&/^[A-Z0-9]{6}$/.test(invitationCode)){joinCode=invitationCode;show('join')}
else if(server&&params.get('host')==='1'&&location.hostname==='127.0.0.1'){
  form=initial(true);screen='host'
  history.replaceState(null,'',location.pathname)
  render()
}
else if(params.has('starter')){
  // A link pins this preview to the requested handbook role. Saved packs,
  // settings and the current solo save remain untouched until a game starts.
  const index=lookupPack(rosterKey).schools.findIndex(s=>s.role===params.get('starter'))
  if(index>=0){
    display(rosterKey)
    page=index;form=initial(false,index);screen='setup'
    if(server)history.replaceState(null,'',location.pathname)
    render()
  }
}
// The menu is interactive while the shared portrait sheet arrives.
if(onPages&&document.documentElement.dataset.portraits){
  const root=document.documentElement,portraits=new Image()
  portraits.onload=()=>delete root.dataset.portraits
  portraits.onerror=()=>{root.dataset.portraits='unavailable'}
  portraits.src=root.dataset.portraits
}
if(server&&!entry)fetch('./addresses').then(r=>{
  serviceMode=r.headers.get('X-Game-Mode')||''
  return r.json()
}).then(data=>{
  if(Array.isArray(data))addresses=data
  syncSharing()
  if(screen==='lobby'||screen==='home')render()
}).catch(()=>{})

function changeIndex(action,term){
  const book=pop==='codex'
  const filter=book?bookFilter:draftFilter
  if(action==='input'){filter.term=term;filter.page=0}
  if(action==='index-prev')filter.page--
  if(action==='index-next')filter.page++
  if(action==='selected-only'){filter.picked=!filter.picked;filter.page=0}
  const p=book?null:game.players[game.me]
  const body=(book?layers:app).querySelector('#card-results')
  body.innerHTML=cardIndex(book?indexKeys(page):p.offer,filter,p,p?copyLimit(p.offer):0)
  if(!book&&prefs.assist)showAdvice(app,game)
  if(book)layers.querySelector('.dialog-scroll').scrollTop=0
}
function filterChoices(term,refresh=true){
  const zone=app.querySelector('.choices')
  let hits=0
  for(const el of zone.querySelectorAll('[data-ref]')){
    el.hidden=!matchesCard(cards[el.dataset.ref],term)
    if(!el.hidden)hits++
  }
  zone.querySelector('.empty').hidden=hits>0
  zone.scrollTop=0
  if(refresh&&prefs.assist){
    for(const el of app.querySelectorAll('.choice-stage [data-assist]')){
      delete el.dataset.assist
      el.removeAttribute('aria-description')
    }
    showAdvice(app,game,selected)
  }
}
function filterGuide(input){
  const guide=input.closest('.guide')
  const normalize=s=>s.toLowerCase().replace(/\s+/g,'')
  const key=normalize(input.value),matches=el=>normalize(el.textContent).includes(key)
  let any=false
  for(const group of guide.querySelectorAll('.guide-start,details')){
    const title=group.querySelector('summary')
    const lines=[...group.querySelectorAll('p')]
    const topic=key&&title&&matches(title)&&!lines.some(matches)
    for(const line of lines)line.hidden=!topic&&!matches(line)
    group.hidden=lines.every(line=>line.hidden)
    if(!group.hidden)any=true
    if(!title)continue
    if(key){
      group.dataset.wasOpen??=String(group.open)
      group.open=!group.hidden
    }else if(group.dataset.wasOpen!=null){
      group.open=group.dataset.wasOpen==='true'
      delete group.dataset.wasOpen
    }
  }
  guide.querySelector('.guide-empty').hidden=any
  guide.closest('.dialog-scroll').scrollTop=0
}
document.addEventListener('input',e=>{
  if(e.target.id==='guide-search')filterGuide(e.target)
  if(e.target.id==='card-search')changeIndex('input',e.target.value)
  if(e.target.id==='choice-search')filterChoices(e.target.value)
  if(e.target.id==='pile-search'&&isPile(pop)){
    pileTerm=e.target.value
    layers.querySelector('.pile-results').innerHTML=lookupResults(game,pop,pileTerm,playableOnly)
    layers.querySelector('.dialog-scroll').scrollTop=0
  }
})
function swapLocal(i){
  const me=form.me
  ;[form.seats[me],form.seats[i]]=[form.seats[i],form.seats[me]]
  form.me=i
}
function choosePack(source){
  display(source)
  prefs.school=0;page=0;prefSave()
  const saved=activePack.custom?save('custom-pack',source)&&save('selected-pack','@custom'):save('selected-pack',source)
  if(!saved)toast('存储空间不足，本次切换只在本页生效。')
  if(screen==='setup'||screen==='host'){
    for(const [i,s] of form.seats.entries())s.school=i===form.me?0:defaultSchool(i)
    form.rules.boons=!!activePack.sample
    Object.assign(form.rules,routeSettings(activePack.handbook?'auto':'off'))
    form.rules.opportunities=!!activePack.handbook;form.rules.sandbox=false
    delete form.exercise
    form.rules.useHp=true
    form.rules.upgraded=false;form.rules.curses=0;form.rules.keepStarter=false;form.rules.growth=false
  }
  close();render()
  toast('已载入「'+activePack.name+'」 · '+catalogCount()+' 种卡牌')
}
function checkSheet(use){
  const msg=document.querySelector('#check-pack')
  try{
    const raw=document.querySelector('#sheet').value
    const pack=parsePack(raw)
    msg.className='good'
    msg.textContent=pack.name+' · '+Object.keys(pack.cards).length+' 种卡牌\n'+
      pack.schools.map(h=>h.name+'　起始 '+h.deck.length+' 张 · 角色卡 '+h.library.length+' 种').join('\n')
    if(new Blob([shareable(raw)]).size>512*1024)msg.textContent+='\n文字数据超过 512 KB，只能在单机模式使用。'
    if(use)choosePack(raw)
  }catch(e){msg.className='bad';msg.textContent=e.message}
}
function downloadSheet(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\uFEFF',exampleSheet],{type:'text/csv;charset=utf-8'}))
  a.download='卡表模板.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
document.addEventListener('change',async e=>{
  if(e.target.id!=='packfile')return
  const f=e.target.files[0]
  if(!f)return
  const target=document.querySelector('#sheet')
  try{
    if(f.size>3500000)throw Error('文件过大，请选择 3.5 MB 以内的 UTF-8 卡表')
    const data=await f.text()
    if(!target.isConnected)return
    if(data.includes('\uFFFD'))throw Error('文字编码无法识别，请将卡表保存为 UTF-8 后导入')
    target.value=data
    checkSheet(false)
  }catch(error){
    if(!target.isConnected)return
    const msg=document.querySelector('#check-pack')
    target.value='';msg.textContent=error.message;msg.className='bad'
  }
})

