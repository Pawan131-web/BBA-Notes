(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,5874,e=>{"use strict";var t=e.i(48277);e.i(30668);var s=e.i(16506),r=e.i(68289);function i({className:e=""}){let s=(0,r.f)();return(0,t.jsx)("div",{className:`relative w-full max-w-[680px] lg:max-w-[760px] xl:max-w-[820px] aspect-[660/420] mx-auto select-none overflow-visible ${e}`.trim(),children:(0,t.jsxs)("svg",{viewBox:"0 0 660 420",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-full overflow-visible drop-shadow-[0_16px_40px_rgba(109,99,255,0.1)]","aria-label":"Illustration of a busy crew constructing a house with an endless building illusion",children:[(0,t.jsx)("defs",{children:(0,t.jsx)("style",{children:`
            /* Walking leg swing */
            @keyframes crewWalkLeft {
              0%, 100% { transform: rotate(-22deg); }
              50% { transform: rotate(24deg); }
            }
            @keyframes crewWalkRight {
              0%, 100% { transform: rotate(24deg); }
              50% { transform: rotate(-22deg); }
            }

            /* Hard-working bobbing motion */
            @keyframes crewBob {
              0%, 100% { transform: translateY(0px); }
              25% { transform: translateY(-4px); }
              50% { transform: translateY(0px); }
              75% { transform: translateY(-4px); }
            }

            /* Marching across the site */
            @keyframes crewMarch {
              0% { transform: translateX(-35px); }
              50% { transform: translateX(25px); }
              100% { transform: translateX(-35px); }
            }

            /* Engineer checking and pointing */
            @keyframes engineerPoint {
              0%, 100% { transform: rotate(0deg); }
              30% { transform: rotate(-14deg); }
              60% { transform: rotate(4deg); }
              80% { transform: rotate(-10deg); }
            }
            @keyframes engineerNod {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              35% { transform: translateY(2px) rotate(2deg); }
              70% { transform: translateY(-1px) rotate(-1deg); }
            }

            /* Roofer vigorous hammering */
            @keyframes rooferHammer {
              0%, 100% { transform: rotate(0deg); }
              12% { transform: rotate(-65deg); }
              20% { transform: rotate(12deg); }
              28% { transform: rotate(-55deg); }
              36% { transform: rotate(12deg); }
              44% { transform: rotate(-55deg); }
              52% { transform: rotate(12deg); }
              65% { transform: rotate(0deg); }
            }

            /* Sparks from hammer strikes */
            @keyframes strikeSparks {
              0%, 18% { opacity: 0; transform: scale(0.2) translate(0, 0); }
              21% { opacity: 1; transform: scale(1.3) translate(-8px, -10px); }
              26% { opacity: 0; transform: scale(0.4) translate(-14px, -16px); }
              34% { opacity: 0; }
              37% { opacity: 1; transform: scale(1.3) translate(8px, -8px); }
              42% { opacity: 0; transform: scale(0.4) translate(14px, -14px); }
              50% { opacity: 0; }
              53% { opacity: 1; transform: scale(1.4) translate(-4px, -12px); }
              59% { opacity: 0; transform: scale(0.3) translate(-8px, -18px); }
              100% { opacity: 0; }
            }

            /* Carpenter sawing back and forth */
            @keyframes sawStroke {
              0%, 100% { transform: translateX(0px) translateY(0px); }
              25% { transform: translateX(-16px) translateY(4px); }
              50% { transform: translateX(0px) translateY(0px); }
              75% { transform: translateX(-16px) translateY(4px); }
            }

            /* Sawdust spray animation */
            @keyframes sawdustSpray {
              0%, 100% { opacity: 0.3; transform: scale(0.8) translate(0, 0); }
              25% { opacity: 1; transform: scale(1.3) translate(-6px, 8px); }
              50% { opacity: 0.4; transform: scale(0.9) translate(-3px, 4px); }
              75% { opacity: 1; transform: scale(1.3) translate(-6px, 8px); }
            }

            /* ============================================================= */
            /* CONTINUOUS BUILDING ILLUSION (Beams endlessly arriving & slotting) */
            /* ============================================================= */
            @keyframes hoistingBeam {
              0% {
                opacity: 0;
                transform: translateY(-40px) rotate(8deg);
              }
              15% {
                opacity: 1;
                transform: translateY(-20px) rotate(4deg);
              }
              50% {
                opacity: 1;
                transform: translateY(0px) rotate(0deg);
              }
              80% {
                opacity: 1;
                transform: translateY(0px) scale(1.02);
              }
              92% {
                opacity: 1;
                transform: translateY(0px) scale(1);
              }
              100% {
                opacity: 0.85;
                transform: translateY(0px);
              }
            }

            @keyframes pulleystroke {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-12px); }
            }

            @keyframes continuousWallStud {
              0% { opacity: 0.3; transform: scaleY(0.4); transform-origin: bottom; }
              40% { opacity: 1; transform: scaleY(1.04); transform-origin: bottom; }
              55% { opacity: 1; transform: scaleY(1); transform-origin: bottom; }
              90% { opacity: 1; }
              100% { opacity: 0.3; }
            }

            @keyframes treeSwaySoft {
              0%, 100% { transform: rotate(0deg); }
              50% { transform: rotate(2.4deg); }
            }

            @keyframes cloudDrift {
              0%, 100% { transform: translateX(0px) scale(1); }
              50% { transform: translateX(6px) scale(1.015); }
            }

            ${!s?`
              .anim-walk-left { animation: crewWalkLeft 0.95s ease-in-out infinite; transform-origin: 50% 0%; }
              .anim-walk-right { animation: crewWalkRight 0.95s ease-in-out infinite; transform-origin: 50% 0%; }
              .anim-bob { animation: crewBob 0.95s ease-in-out infinite; }
              .anim-march { animation: crewMarch 7.5s ease-in-out infinite; }
              .anim-engineer-point { animation: engineerPoint 3.8s ease-in-out infinite; transform-origin: 0% 50%; }
              .anim-engineer-nod { animation: engineerNod 2.6s ease-in-out infinite; transform-origin: center; }
              .anim-hammer { animation: rooferHammer 2.4s cubic-bezier(0.2, 0.9, 0.4, 1) infinite; transform-origin: 15% 25%; }
              .anim-sparks { animation: strikeSparks 2.4s ease-out infinite; }
              .anim-saw { animation: sawStroke 1.2s ease-in-out infinite; }
              .anim-sawdust { animation: sawdustSpray 1.2s ease-out infinite; }
              .anim-hoist { animation: hoistingBeam 5.5s cubic-bezier(0.34, 1.2, 0.64, 1) infinite; }
              .anim-pulley { animation: pulleystroke 5.5s ease-in-out infinite; }
              .anim-stud-cycle { animation: continuousWallStud 6s ease-in-out infinite; }
              .anim-tree-1 { animation: treeSwaySoft 4.5s ease-in-out infinite; transform-origin: bottom center; }
              .anim-tree-2 { animation: treeSwaySoft 5.5s ease-in-out 1s infinite; transform-origin: bottom center; }
              .anim-tree-3 { animation: treeSwaySoft 4.8s ease-in-out 2s infinite; transform-origin: bottom center; }
              .anim-cloud { animation: cloudDrift 7s ease-in-out infinite; transform-origin: center; }
            `:""}
          `})}),(0,t.jsxs)("g",{className:"anim-cloud",children:[(0,t.jsx)("path",{d:"M60 270 C40 190 90 130 160 120 C190 60 280 40 360 60 C440 35 520 70 550 130 C610 150 640 220 610 290 C590 330 530 350 480 340 L120 340 C80 340 55 310 60 270 Z",fill:"#F3F0FF",opacity:"0.85"}),(0,t.jsx)("path",{d:"M100 280 C90 220 135 165 200 160 C240 105 320 85 390 105 C460 85 530 125 550 175 C590 200 605 255 580 300 Z",fill:"#EBE4FF",opacity:"0.55"})]}),(0,t.jsxs)("g",{className:"anim-tree-1",transform:"translate(200, 160)",children:[(0,t.jsx)("rect",{x:"20",y:"85",width:"7",height:"60",rx:"3.5",fill:"#C4B5FD"}),(0,t.jsx)("ellipse",{cx:"23.5",cy:"72",rx:"28",ry:"24",fill:"#DDD6FE"}),(0,t.jsx)("ellipse",{cx:"23.5",cy:"46",rx:"24",ry:"20",fill:"#E4DCFE"}),(0,t.jsx)("circle",{cx:"23.5",cy:"24",r:"18",fill:"#EDE9FE"})]}),(0,t.jsxs)("g",{className:"anim-tree-2",transform:"translate(370, 95)",children:[(0,t.jsx)("rect",{x:"25",y:"140",width:"9",height:"85",rx:"4.5",fill:"#C4B5FD"}),(0,t.jsx)("ellipse",{cx:"29.5",cy:"130",rx:"36",ry:"30",fill:"#D8CCFD"}),(0,t.jsx)("ellipse",{cx:"29.5",cy:"94",rx:"32",ry:"27",fill:"#DDD6FE"}),(0,t.jsx)("ellipse",{cx:"29.5",cy:"62",rx:"28",ry:"24",fill:"#E4DCFE"}),(0,t.jsx)("circle",{cx:"29.5",cy:"30",r:"22",fill:"#EDE9FE"})]}),(0,t.jsxs)("g",{className:"anim-tree-3",transform:"translate(460, 140)",children:[(0,t.jsx)("rect",{x:"18",y:"105",width:"7",height:"70",rx:"3.5",fill:"#C4B5FD"}),(0,t.jsx)("ellipse",{cx:"21.5",cy:"90",rx:"28",ry:"25",fill:"#DDD6FE"}),(0,t.jsx)("ellipse",{cx:"21.5",cy:"62",rx:"25",ry:"22",fill:"#E4DCFE"}),(0,t.jsx)("circle",{cx:"21.5",cy:"34",r:"19",fill:"#EDE9FE"})]}),(0,t.jsxs)("g",{id:"pulley-crane",transform:"translate(495, 70)",children:[(0,t.jsx)("rect",{x:"0",y:"0",width:"6",height:"240",fill:"#C48E77",opacity:"0.9"}),(0,t.jsx)("line",{x1:"0",y1:"50",x2:"40",y2:"0",stroke:"#B07B65",strokeWidth:"3"}),(0,t.jsx)("line",{x1:"0",y1:"0",x2:"42",y2:"0",stroke:"#C48E77",strokeWidth:"4"}),(0,t.jsx)("circle",{cx:"40",cy:"4",r:"7",fill:"#64748B"}),(0,t.jsx)("circle",{cx:"40",cy:"4",r:"2.5",fill:"#CBD5E1"}),(0,t.jsx)("line",{x1:"40",y1:"11",x2:"40",y2:"70",stroke:"#64748B",strokeWidth:"1.8",strokeDasharray:"3 2",className:"anim-pulley"})]}),(0,t.jsxs)("g",{id:"house-framework",children:[(0,t.jsx)("polygon",{points:"120,315 255,290 560,296 430,323",fill:"#EAD2C5"}),(0,t.jsx)("polygon",{points:"120,315 430,323 430,333 120,325",fill:"#D5A995"}),(0,t.jsx)("polygon",{points:"430,323 560,296 560,305 430,333",fill:"#BD8B74"}),(0,t.jsx)("rect",{x:"250",y:"175",width:"7",height:"116",fill:"#CE9C87"}),(0,t.jsx)("rect",{x:"305",y:"115",width:"7",height:"176",fill:"#C48E77",opacity:"0.8"}),(0,t.jsx)("polygon",{points:"252,180 500,185 500,192 252,187",fill:"#C9947E",opacity:"0.75"}),(0,t.jsx)("polygon",{points:"160,200 168,195 220,105 212,110",fill:"#E2B7A2"}),(0,t.jsx)("polygon",{points:"160,200 212,110 208,113 156,203",fill:"#CE9C87"}),(0,t.jsx)("polygon",{points:"212,110 220,105 282,198 274,203",fill:"#E8BEAA"}),(0,t.jsx)("polygon",{points:"212,110 274,203 270,206 208,113",fill:"#D5A591"}),(0,t.jsx)("polygon",{points:"216,108 340,120 340,128 216,116",fill:"#D5A591"}),(0,t.jsx)("rect",{x:"158",y:"198",width:"9",height:"118",fill:"#E2B7A2"}),(0,t.jsx)("rect",{x:"164",y:"198",width:"4",height:"118",fill:"#CE9C87"}),(0,t.jsx)("rect",{x:"274",y:"200",width:"9",height:"116",fill:"#E2B7A2"}),(0,t.jsx)("rect",{x:"280",y:"200",width:"4",height:"116",fill:"#CE9C87"}),(0,t.jsx)("rect",{x:"165",y:"312",width:"112",height:"5",fill:"#C48E77"}),(0,t.jsx)("polygon",{points:"278,200 528,206 528,214 278,208",fill:"#E5BCA8"}),(0,t.jsx)("polygon",{points:"278,250 530,256 530,263 278,257",fill:"#DFB39E"}),(0,t.jsx)("rect",{x:"395",y:"204",width:"8",height:"106",fill:"#E2B7A2"}),(0,t.jsx)("rect",{x:"400",y:"204",width:"3.5",height:"106",fill:"#CE9C87"}),(0,t.jsxs)("g",{className:"anim-stud-cycle",children:[(0,t.jsx)("rect",{x:"460",y:"205",width:"8",height:"102",fill:"#E8C3B0"}),(0,t.jsx)("rect",{x:"465",y:"205",width:"3.5",height:"102",fill:"#D5A08C"})]}),(0,t.jsx)("rect",{x:"525",y:"206",width:"9",height:"98",fill:"#E2B7A2"}),(0,t.jsx)("rect",{x:"530",y:"206",width:"4",height:"98",fill:"#BD8B74"}),(0,t.jsxs)("g",{className:"anim-hoist",transform:"translate(340, 150)",children:[(0,t.jsx)("polygon",{points:"-50,0 70,6 70,14 -50,8",fill:"#F0C9B6",stroke:"#D59E87",strokeWidth:"1"}),(0,t.jsx)("polygon",{points:"-50,8 70,14 70,20 -50,14",fill:"#C9947E"}),(0,t.jsx)("line",{x1:"-15",y1:"0",x2:"10",y2:"-45",stroke:"#64748B",strokeWidth:"1.6"}),(0,t.jsx)("line",{x1:"35",y1:"4",x2:"10",y2:"-45",stroke:"#64748B",strokeWidth:"1.6"}),(0,t.jsx)("circle",{cx:"10",cy:"10",r:"4",fill:"#FBBF24",opacity:"0.8",className:"anim-sparks"})]})]}),(0,t.jsxs)("g",{id:"roofer",transform:"translate(245, 138)",children:[(0,t.jsxs)("g",{transform:"translate(-18, 50) rotate(-14)",children:[(0,t.jsx)("rect",{x:"0",y:"0",width:"3.5",height:"130",fill:"#BA836C"}),(0,t.jsx)("rect",{x:"18",y:"0",width:"3.5",height:"130",fill:"#BA836C"}),Array.from({length:8}).map((e,s)=>(0,t.jsx)("rect",{x:"0",y:15+14*s,width:"21",height:"2.5",fill:"#D8A58F"},s))]}),(0,t.jsx)("path",{d:"M-4 35 L-8 55",stroke:"#1E293B",strokeWidth:"6.5",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M10 35 L14 53",stroke:"#1E293B",strokeWidth:"6.5",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"-9",cy:"57",rx:"4.5",ry:"2.5",fill:"#3B82F6"}),(0,t.jsx)("ellipse",{cx:"15",cy:"55",rx:"4.5",ry:"2.5",fill:"#2563EB"}),(0,t.jsx)("rect",{x:"-6",y:"14",width:"18",height:"24",rx:"4",fill:"#1E293B"}),(0,t.jsx)("rect",{x:"-4",y:"16",width:"14",height:"22",rx:"3",fill:"#4F46E5"}),(0,t.jsx)("line",{x1:"-3",y1:"26",x2:"9",y2:"26",stroke:"#E0E7FF",strokeWidth:"1.5",opacity:"0.8"}),(0,t.jsx)("path",{d:"M-4 22 L-8 30",stroke:"#1E293B",strokeWidth:"4",strokeLinecap:"round"}),(0,t.jsx)("circle",{cx:"-8",cy:"30",r:"2.5",fill:"#F0BCA2"}),(0,t.jsx)("ellipse",{cx:"3",cy:"8",rx:"7",ry:"7.5",fill:"#F0BCA2"}),(0,t.jsx)("path",{d:"M-4 6 C-4 -3 10 -3 10 6 Z",fill:"#FBBF24"}),(0,t.jsx)("rect",{x:"-5",y:"5",width:"16",height:"2.5",rx:"1",fill:"#F59E0B"}),(0,t.jsxs)("g",{className:"anim-hammer",style:{transformOrigin:"8px 18px"},children:[(0,t.jsx)("path",{d:"M8 18 L19 10",stroke:"#4F46E5",strokeWidth:"4.5",strokeLinecap:"round"}),(0,t.jsx)("circle",{cx:"20",cy:"9",r:"3",fill:"#F0BCA2"}),(0,t.jsx)("line",{x1:"16",y1:"16",x2:"26",y2:"-3",stroke:"#92400E",strokeWidth:"2.5",strokeLinecap:"round"}),(0,t.jsx)("rect",{x:"23",y:"-7",width:"8",height:"5",rx:"1",fill:"#64748B",transform:"rotate(-38 27 -5)"})]}),(0,t.jsxs)("g",{className:"anim-sparks",transform:"translate(26, -5)",children:[(0,t.jsx)("path",{d:"M0 0 L-6 -8 M0 0 L4 -9 M0 0 L9 -3 M0 0 L-4 5 M0 0 L6 6",stroke:"#F59E0B",strokeWidth:"2",strokeLinecap:"round"}),(0,t.jsx)("circle",{cx:"0",cy:"0",r:"2",fill:"#FDE68A"})]})]}),(0,t.jsxs)("g",{id:"carpenter-sawing",transform:"translate(470, 245)",children:[(0,t.jsxs)("g",{stroke:"#92400E",strokeWidth:"3",strokeLinecap:"round",children:[(0,t.jsx)("line",{x1:"0",y1:"35",x2:"8",y2:"65"}),(0,t.jsx)("line",{x1:"16",y1:"35",x2:"8",y2:"65"}),(0,t.jsx)("line",{x1:"28",y1:"35",x2:"20",y2:"65"}),(0,t.jsx)("line",{x1:"12",y1:"35",x2:"20",y2:"65"}),(0,t.jsx)("line",{x1:"4",y1:"35",x2:"24",y2:"35",strokeWidth:"4"})]}),(0,t.jsx)("polygon",{points:"-15,31 38,31 38,38 -15,38",fill:"#E2B7A2",stroke:"#BD8B74",strokeWidth:"1"}),(0,t.jsx)("path",{d:"M-8 42 L-14 68",stroke:"#1E293B",strokeWidth:"6",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M-1 42 L4 67",stroke:"#1E293B",strokeWidth:"6",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"-16",cy:"70",rx:"4.5",ry:"2.5",fill:"#3B82F6"}),(0,t.jsx)("ellipse",{cx:"6",cy:"69",rx:"4.5",ry:"2.5",fill:"#2563EB"}),(0,t.jsxs)("g",{transform:"rotate(15 -4 28)",children:[(0,t.jsx)("rect",{x:"-10",y:"16",width:"15",height:"24",rx:"4",fill:"#1E293B"}),(0,t.jsx)("rect",{x:"-8",y:"18",width:"12",height:"22",rx:"3",fill:"#6366F1"}),(0,t.jsx)("circle",{cx:"-2",cy:"10",rx:"6",ry:"6.5",fill:"#F0BCA2"}),(0,t.jsx)("path",{d:"M-8 8 C-8 0 4 0 4 8 Z",fill:"#FBBF24"}),(0,t.jsx)("rect",{x:"-9",y:"7",width:"14",height:"2",rx:"1",fill:"#F59E0B"})]}),(0,t.jsxs)("g",{className:"anim-saw",transform:"translate(6, 28)",children:[(0,t.jsx)("polygon",{points:"0,0 26,-6 26,0 0,6",fill:"#94A3B8"}),(0,t.jsx)("rect",{x:"-6",y:"-2",width:"7",height:"9",rx:"2",fill:"#B45309"}),(0,t.jsx)("path",{d:"M-12 -6 L-4 3",stroke:"#6366F1",strokeWidth:"4.5",strokeLinecap:"round"})]}),(0,t.jsxs)("g",{className:"anim-sawdust",transform:"translate(18, 38)",children:[(0,t.jsx)("circle",{cx:"0",cy:"0",r:"1.5",fill:"#F59E0B"}),(0,t.jsx)("circle",{cx:"-4",cy:"5",r:"1.2",fill:"#FDE68A"}),(0,t.jsx)("circle",{cx:"2",cy:"7",r:"1.5",fill:"#E2B7A2"}),(0,t.jsx)("circle",{cx:"-6",cy:"11",r:"1",fill:"#F59E0B"})]})]}),(0,t.jsxs)("g",{id:"marching-crew",className:"anim-march",children:[(0,t.jsxs)("g",{id:"worker-lead",className:"anim-bob",transform:"translate(210, 240)",children:[(0,t.jsxs)("g",{className:"anim-walk-left",style:{transformOrigin:"10px 42px"},children:[(0,t.jsx)("path",{d:"M10 42 L6 64",stroke:"#1E293B",strokeWidth:"7",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"5",cy:"66",rx:"5",ry:"3",fill:"#3B82F6"})]}),(0,t.jsxs)("g",{className:"anim-walk-right",style:{transformOrigin:"18px 42px"},children:[(0,t.jsx)("path",{d:"M18 42 L24 63",stroke:"#1E293B",strokeWidth:"7",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"26",cy:"65",rx:"5",ry:"3",fill:"#2563EB"})]}),(0,t.jsx)("rect",{x:"6",y:"16",width:"17",height:"28",rx:"4",fill:"#1E293B"}),(0,t.jsx)("rect",{x:"8",y:"18",width:"14",height:"26",rx:"3",fill:"#4F46E5"}),(0,t.jsx)("line",{x1:"9",y1:"28",x2:"21",y2:"28",stroke:"#E0E7FF",strokeWidth:"1.6",opacity:"0.8"}),(0,t.jsx)("line",{x1:"9",y1:"36",x2:"21",y2:"36",stroke:"#E0E7FF",strokeWidth:"1.6",opacity:"0.8"}),(0,t.jsx)("path",{d:"M8 22 Q-2 28 6 36",stroke:"#1E293B",strokeWidth:"5",strokeLinecap:"round",fill:"none"}),(0,t.jsx)("circle",{cx:"6",cy:"36",r:"3.2",fill:"#60A5FA"}),(0,t.jsx)("rect",{x:"12",y:"10",width:"4.5",height:"7",fill:"#F0BCA2"}),(0,t.jsx)("ellipse",{cx:"15",cy:"10",rx:"7",ry:"7.5",fill:"#F0BCA2"}),(0,t.jsx)("path",{d:"M8 8 C8 3 20 3 21 8",stroke:"#1E293B",strokeWidth:"2.5",fill:"#1E293B"}),(0,t.jsx)("path",{d:"M7 8 C7 -2 23 -2 23 8 Z",fill:"#FBBF24"}),(0,t.jsx)("rect",{x:"5",y:"7",width:"20",height:"2.5",rx:"1",fill:"#F59E0B"})]}),(0,t.jsxs)("g",{id:"worker-rear",className:"anim-bob",transform:"translate(246, 234)",children:[(0,t.jsxs)("g",{className:"anim-walk-left",style:{transformOrigin:"9px 46px"},children:[(0,t.jsx)("path",{d:"M9 46 L5 69",stroke:"#1E293B",strokeWidth:"7",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"4",cy:"71",rx:"5",ry:"3",fill:"#3B82F6"})]}),(0,t.jsxs)("g",{className:"anim-walk-right",style:{transformOrigin:"17px 46px"},children:[(0,t.jsx)("path",{d:"M17 46 L23 68",stroke:"#1E293B",strokeWidth:"7",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"25",cy:"70",rx:"5",ry:"3",fill:"#2563EB"})]}),(0,t.jsx)("rect",{x:"5",y:"18",width:"18",height:"30",rx:"4",fill:"#1E293B"}),(0,t.jsx)("rect",{x:"7",y:"20",width:"15",height:"28",rx:"3",fill:"#4338CA"}),(0,t.jsx)("line",{x1:"8",y1:"32",x2:"21",y2:"32",stroke:"#E0E7FF",strokeWidth:"1.6",opacity:"0.8"}),(0,t.jsx)("line",{x1:"8",y1:"40",x2:"21",y2:"40",stroke:"#E0E7FF",strokeWidth:"1.6",opacity:"0.8"}),(0,t.jsx)("path",{d:"M8 25 Q1 33 8 39",stroke:"#1E293B",strokeWidth:"5",strokeLinecap:"round",fill:"none"}),(0,t.jsx)("circle",{cx:"9",cy:"39",r:"3.2",fill:"#60A5FA"}),(0,t.jsx)("rect",{x:"12",y:"11",width:"5",height:"8",fill:"#C88E72"}),(0,t.jsx)("ellipse",{cx:"15",cy:"10",rx:"7",ry:"7.5",fill:"#C88E72"}),(0,t.jsx)("path",{d:"M8 8 C8 3 20 3 21 8",stroke:"#0F172A",strokeWidth:"2.5",fill:"#0F172A"}),(0,t.jsx)("path",{d:"M7 7 C7 -3 23 -3 23 7 Z",fill:"#FBBF24"}),(0,t.jsx)("rect",{x:"5",y:"6",width:"20",height:"2.5",rx:"1",fill:"#F59E0B"})]}),(0,t.jsxs)("g",{id:"carrier-timber",className:"anim-bob",transform:"translate(198, 248)",children:[(0,t.jsx)("polygon",{points:"0,18 104,-2 106,6 2,26",fill:"#E5B7A0"}),(0,t.jsx)("polygon",{points:"2,26 106,6 106,16 2,36",fill:"#C48E77"}),(0,t.jsx)("polygon",{points:"0,18 2,26 2,36 0,28",fill:"#A8735C"}),(0,t.jsx)("line",{x1:"15",y1:"24",x2:"95",y2:"9",stroke:"#B87B64",strokeWidth:"1",opacity:"0.6"})]})]}),(0,t.jsxs)("g",{id:"engineer-architect",transform:"translate(118, 255)",children:[(0,t.jsxs)("g",{transform:"translate(-30, 20)",children:[(0,t.jsx)("line",{x1:"14",y1:"15",x2:"0",y2:"65",stroke:"#475569",strokeWidth:"2.5",strokeLinecap:"round"}),(0,t.jsx)("line",{x1:"14",y1:"15",x2:"28",y2:"65",stroke:"#475569",strokeWidth:"2.5",strokeLinecap:"round"}),(0,t.jsx)("line",{x1:"14",y1:"15",x2:"14",y2:"62",stroke:"#334155",strokeWidth:"2",strokeLinecap:"round"}),(0,t.jsx)("polygon",{points:"-8,8 36,-2 34,28 -10,38",fill:"#F8FAFC",stroke:"#94A3B8",strokeWidth:"1.5"}),(0,t.jsx)("line",{x1:"-3",y1:"16",x2:"29",y2:"7",stroke:"#60A5FA",strokeWidth:"1.2",strokeDasharray:"3 2"}),(0,t.jsx)("line",{x1:"-1",y1:"24",x2:"31",y2:"15",stroke:"#60A5FA",strokeWidth:"1.2",strokeDasharray:"3 2"}),(0,t.jsx)("line",{x1:"1",y1:"32",x2:"33",y2:"23",stroke:"#60A5FA",strokeWidth:"1.2",strokeDasharray:"3 2"}),(0,t.jsx)("polygon",{points:"6,24 16,16 26,20 26,28 6,32",fill:"none",stroke:"#2563EB",strokeWidth:"1.6"})]}),(0,t.jsx)("path",{d:"M4 35 L0 65",stroke:"#0F172A",strokeWidth:"6",strokeLinecap:"round"}),(0,t.jsx)("path",{d:"M12 35 L16 64",stroke:"#0F172A",strokeWidth:"6",strokeLinecap:"round"}),(0,t.jsx)("ellipse",{cx:"-1",cy:"67",rx:"4.5",ry:"2.5",fill:"#334155"}),(0,t.jsx)("ellipse",{cx:"18",cy:"66",rx:"4.5",ry:"2.5",fill:"#334155"}),(0,t.jsx)("rect",{x:"-2",y:"14",width:"18",height:"24",rx:"4",fill:"#3B82F6"}),(0,t.jsx)("polygon",{points:"6,15 8,24 10,15",fill:"#1E293B"}),(0,t.jsxs)("g",{className:"anim-engineer-nod",style:{transformOrigin:"7px 8px"},children:[(0,t.jsx)("circle",{cx:"7",cy:"7",r:"7",fill:"#FCD34D",opacity:"0.3"}),(0,t.jsx)("ellipse",{cx:"7",cy:"7",rx:"6.5",ry:"7.5",fill:"#F0BCA2"}),(0,t.jsx)("circle",{cx:"5",cy:"7",r:"2.2",stroke:"#1E293B",strokeWidth:"1",fill:"none"}),(0,t.jsx)("circle",{cx:"10",cy:"7",r:"2.2",stroke:"#1E293B",strokeWidth:"1",fill:"none"}),(0,t.jsx)("line",{x1:"7.2",y1:"7",x2:"7.8",y2:"7",stroke:"#1E293B",strokeWidth:"1"}),(0,t.jsx)("path",{d:"M0 5 C0 -4 14 -4 14 5 Z",fill:"#FFFFFF",stroke:"#CBD5E1",strokeWidth:"1"}),(0,t.jsx)("rect",{x:"-1",y:"4.5",width:"16",height:"2",rx:"1",fill:"#E2E8F0"})]}),(0,t.jsxs)("g",{className:"anim-engineer-point",transform:"translate(14, 18)",children:[(0,t.jsx)("path",{d:"M0 0 L22 -14",stroke:"#3B82F6",strokeWidth:"4",strokeLinecap:"round"}),(0,t.jsx)("circle",{cx:"23",cy:"-15",r:"2.5",fill:"#F0BCA2"}),(0,t.jsx)("line",{x1:"22",y1:"-14",x2:"30",y2:"-20",stroke:"#F59E0B",strokeWidth:"1.8",strokeLinecap:"round"})]})]}),!s&&(0,t.jsxs)("g",{id:"site-particles",opacity:"0.8",children:[(0,t.jsx)("circle",{cx:"180",cy:"275",r:"1.5",fill:"#F59E0B",className:"anim-sparks"}),(0,t.jsx)("circle",{cx:"290",cy:"240",r:"1.8",fill:"#FBBF24",className:"anim-sparks"}),(0,t.jsx)("circle",{cx:"410",cy:"220",r:"2.2",fill:"#E0A98B",className:"anim-sparks"}),(0,t.jsx)("circle",{cx:"490",cy:"180",r:"1.5",fill:"#F59E0B",className:"anim-sparks"})]})]})})}e.s(["default",0,function(){return(0,t.jsx)("div",{className:"w-full bg-white text-slate-800 flex flex-col justify-center min-h-[calc(100vh-160px)] py-10 sm:py-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto select-none",children:(0,t.jsxs)("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto",children:[(0,t.jsxs)("div",{className:"lg:col-span-5 space-y-5 text-center lg:text-left",children:[(0,t.jsx)("div",{children:(0,t.jsxs)("span",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#F3F0FF] text-[#6D63FF] border border-[#E9E4FC]",children:[(0,t.jsx)("span",{className:"w-1.5 h-1.5 rounded-full bg-[#6D63FF]"}),"BBA Community"]})}),(0,t.jsx)("h1",{className:"text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#12264F] tracking-tight leading-[1.15]",children:"A space built for BBA students."}),(0,t.jsx)("p",{className:"text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-lg mx-auto lg:mx-0",children:"A dedicated place for BBA students across Nepal to ask questions, discuss semester coursework, share helpful notes, and learn together."}),(0,t.jsxs)("div",{className:"pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm",children:[(0,t.jsxs)("span",{className:"inline-flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/60",children:[(0,t.jsxs)("span",{className:"relative flex h-2 w-2",children:[(0,t.jsx)("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6D63FF] opacity-75"}),(0,t.jsx)("span",{className:"relative inline-flex rounded-full h-2 w-2 bg-[#6D63FF]"})]}),"Under active construction"]}),(0,t.jsx)(s.default,{href:"/notes",className:"inline-flex items-center gap-1 text-xs font-semibold text-[#12264F] hover:text-[#1D3C80] hover:underline transition-colors",children:"Browse study notes →"})]})]}),(0,t.jsx)("div",{className:"lg:col-span-7 flex justify-center lg:justify-end w-full",children:(0,t.jsx)(i,{className:"w-full"})})]})})}],5874)},68289,e=>{"use strict";var t=e.i(30668);e.s(["f",0,function(){let[e,s]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{if(!window.matchMedia)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>{let t="true"===document.documentElement.getAttribute("data-reduced-motion");s(e.matches||t)};t(),e.addEventListener?e.addEventListener("change",t):e.addListener(t);let r=new MutationObserver(e=>{for(let s of e)"attributes"===s.type&&"data-reduced-motion"===s.attributeName&&t()});r.observe(document.documentElement,{attributes:!0});let i=()=>{document.hidden?document.documentElement.classList.add("fx-tab-hidden"):document.documentElement.classList.remove("fx-tab-hidden")};return document.addEventListener("visibilitychange",i),()=>{e.removeEventListener?e.removeEventListener("change",t):e.removeListener(t),r.disconnect(),document.removeEventListener("visibilitychange",i)}},[]),e}])}]);