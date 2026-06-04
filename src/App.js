import { useState } from "react";

const C = {
  bg:"#090909", card:"rgba(255,255,255,0.052)", border:"rgba(255,255,255,0.075)",
  borderHi:"rgba(255,255,255,0.13)", accent:"#f59e0b", accentGlow:"rgba(245,158,11,0.09)",
  text:"#efefef", muted:"rgba(255,255,255,0.4)", subtle:"rgba(255,255,255,0.18)",
  danger:"#ef4444", green:"#22c55e", blue:"#3b82f6"
};

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');`;

const css = `
${FONTS}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
html,body{background:#090909;color:#efefef;font-family:'Plus Jakarta Sans',sans-serif;font-weight:300;overflow-x:hidden;}
input,select,textarea,button{font-family:'Plus Jakarta Sans',sans-serif;}
::-webkit-scrollbar{width:0;height:0;}
@keyframes fadeIn{0%{opacity:0;}100%{opacity:1;}}
@keyframes slideR{0%{opacity:0;transform:translateX(16px);}100%{opacity:1;transform:translateX(0);}}
@keyframes slideL{0%{opacity:0;transform:translateX(-16px);}100%{opacity:1;transform:translateX(0);}}
@keyframes slideUp{0%{transform:translateY(100%);}100%{transform:translateY(0);}}
@keyframes suf{0%{opacity:0;transform:translateY(10px);}100%{opacity:1;transform:translateY(0);}}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.35;}}
@keyframes glowP{0%,100%{box-shadow:0 0 16px rgba(245,158,11,0.1);}50%{box-shadow:0 0 26px rgba(245,158,11,0.22);}}
@keyframes prPop{0%{opacity:0;transform:scale(0.9) translateY(6px);}60%{transform:scale(1.03);}100%{opacity:1;transform:scale(1) translateY(0);}}
@keyframes bounce{0%,80%,100%{transform:scale(0.55);opacity:0.35;}40%{transform:scale(1);opacity:1;}}
@keyframes heatFill{from{opacity:0;transform:scaleY(0.6);}to{opacity:1;transform:scaleY(1);}}
.pr{animation:slideR 0.12s cubic-bezier(0.25,0.46,0.45,0.94) both;}
.pl{animation:slideL 0.12s cubic-bezier(0.25,0.46,0.45,0.94) both;}
.suf{animation:suf 0.13s cubic-bezier(0.25,0.46,0.45,0.94) both;}
.fi{animation:fadeIn 0.12s ease both;}
.grain{position:fixed;inset:0;pointer-events:none;z-index:999;opacity:0.025;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:128px;}
.nav{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:200;background:rgba(12,12,12,0.9);backdrop-filter:blur(28px) saturate(160%);border:1px solid rgba(255,255,255,0.08);border-radius:32px;padding:5px;display:flex;gap:1px;box-shadow:0 8px 40px rgba(0,0,0,0.6);}
.nb{display:flex;flex-direction:column;align-items:center;padding:8px 15px;gap:2px;background:none;border:none;cursor:pointer;border-radius:26px;transition:background 0.1s;}
.nb:active{transform:scale(0.93);}
.nb.on{background:rgba(245,158,11,0.12);}
.nl{font-size:9px;font-weight:700;letter-spacing:0.9px;text-transform:uppercase;color:rgba(255,255,255,0.18);transition:color 0.1s;font-family:'Plus Jakarta Sans',sans-serif;}
.nb.on .nl{color:#f59e0b;}
.gc{background:rgba(255,255,255,0.052);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,0.075);border-radius:18px;}
.gs{background:rgba(255,255,255,0.042);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.068);border-radius:14px;}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:none;cursor:pointer;border-radius:12px;font-weight:700;font-size:13px;letter-spacing:0.1px;transition:transform 0.08s,background 0.1s;font-family:'Plus Jakarta Sans',sans-serif;}
.btn:active{transform:scale(0.93);}
.bp{background:#f59e0b;color:#000;padding:13px 20px;box-shadow:0 4px 16px rgba(245,158,11,0.18);}
.bp:disabled{background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.22);box-shadow:none;cursor:not-allowed;}
.bg{background:rgba(255,255,255,0.055);color:#efefef;border:1px solid rgba(255,255,255,0.075);padding:11px 16px;}
.bi{background:rgba(255,255,255,0.055);border:1px solid rgba(255,255,255,0.075);color:rgba(255,255,255,0.38);border-radius:10px;padding:8px 12px;cursor:pointer;transition:transform 0.08s;font-size:13px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:600;}
.bi:active{transform:scale(0.91);}
.bd{background:rgba(239,68,68,0.09);color:#ef4444;border:1px solid rgba(239,68,68,0.15);padding:7px 12px;font-size:11px;border-radius:9px;cursor:pointer;font-weight:700;transition:transform 0.08s;}
.bd:active{transform:scale(0.93);}
.inp{width:100%;background:rgba(255,255,255,0.045);border:1px solid rgba(255,255,255,0.075);color:#efefef;border-radius:12px;padding:12px 14px;font-size:13px;outline:none;transition:border-color 0.1s,box-shadow 0.1s;font-weight:400;}
.inp:focus{border-color:rgba(245,158,11,0.35);box-shadow:0 0 0 3px rgba(245,158,11,0.06);}
.inp::placeholder{color:rgba(255,255,255,0.18);}
.inp-mono{font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:600;}
.disp{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;letter-spacing:-0.5px;}
.disp-xl{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;letter-spacing:-0.8px;}
.mono{font-family:'JetBrains Mono',monospace;}
.label{font-size:9.5px;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;color:rgba(255,255,255,0.32);font-family:'Plus Jakarta Sans',sans-serif;}
.chip{display:inline-block;background:rgba(255,255,255,0.045);border:1px solid rgba(255,255,255,0.07);border-radius:6px;padding:3px 8px;font-size:10px;color:rgba(255,255,255,0.35);font-family:'Plus Jakarta Sans',sans-serif;}
.ob-opt{width:100%;background:rgba(255,255,255,0.045);border:1.5px solid rgba(255,255,255,0.075);color:#efefef;border-radius:14px;padding:14px 16px;text-align:left;cursor:pointer;transition:border-color 0.1s,background 0.1s,transform 0.08s;display:flex;align-items:center;justify-content:space-between;}
.ob-opt:active{transform:scale(0.98);}
.ob-opt.sel{border-color:rgba(245,158,11,0.42);background:rgba(245,158,11,0.065);}
.ob-opt.sel .ob-lbl{color:#f59e0b;}
.ob-chk{width:20px;height:20px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0;transition:all 0.1s;font-family:'JetBrains Mono',monospace;font-weight:700;}
.ob-opt.sel .ob-chk{background:#f59e0b;border-color:#f59e0b;color:#000;}
.sheet{position:fixed;inset:0;background:rgba(0,0,0,0.75);backdrop-filter:blur(10px);z-index:300;display:flex;flex-direction:column;animation:fadeIn 0.12s ease;}
.sheet-in{background:#0e0e0e;border-radius:22px 22px 0 0;margin-top:auto;max-height:88vh;display:flex;flex-direction:column;overflow:hidden;border-top:1px solid rgba(255,255,255,0.07);animation:slideUp 0.16s cubic-bezier(0.25,0.46,0.45,0.94);}
.sh{width:32px;height:3px;border-radius:99px;background:rgba(255,255,255,0.11);margin:10px auto 0;flex-shrink:0;}
.dot{width:6px;height:6px;border-radius:50%;background:#f59e0b;display:inline-block;animation:bounce 1.2s ease-in-out infinite;}
.disc-btn{flex-shrink:0;background:rgba(255,255,255,0.045);border:1px solid rgba(255,255,255,0.075);border-radius:8px;padding:7px 12px;font-size:11px;font-weight:700;color:rgba(255,255,255,0.32);cursor:pointer;transition:all 0.1s;letter-spacing:0.3px;font-family:'Plus Jakarta Sans',sans-serif;}
.disc-btn:active{transform:scale(0.93);}
.disc-btn.on{background:rgba(245,158,11,0.09);border-color:rgba(245,158,11,0.28);color:#f59e0b;}
.pr-badge{display:inline-flex;align-items:center;background:rgba(245,158,11,0.09);border:1px solid rgba(245,158,11,0.22);border-radius:6px;padding:3px 8px;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:700;color:#f59e0b;letter-spacing:0.4px;}
.heat-cell{border-radius:8px;transition:background 0.3s;animation:heatFill 0.4s cubic-bezier(0.34,1.2,0.64,1) both;}
`;

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_S = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const EXERCISES = ["Bench Press","Incline Bench Press","Dumbbell Fly","Push-Up","Cable Crossover","Squat","Leg Press","Romanian Deadlift","Leg Curl","Leg Extension","Calf Raise","Deadlift","Bent-Over Row","Lat Pulldown","Pull-Up","Seated Cable Row","Face Pull","Overhead Press","Lateral Raise","Front Raise","Arnold Press","Shrug","Bicep Curl","Hammer Curl","Tricep Pushdown","Skull Crusher","Dip","Plank","Crunch","Leg Raise","Russian Twist","Hip Thrust","Lunge","Step-Up","Box Jump","Farmer Carry"];
const HYROX_STATIONS = ["SkiErg","Sled Push","Sled Pull","Burpee Broad Jump","Rowing","Farmers Carry","Sandbag Lunges","Wall Balls","Running"];
const DISCIPLINES = ["All","Weights","Run","Hyrox","CrossFit"];

// Muscle group mapping
const MUSCLE_MAP = {
  "Bench Press":"chest","Incline Bench Press":"chest","Dumbbell Fly":"chest","Push-Up":"chest","Cable Crossover":"chest",
  "Overhead Press":"shoulders","Lateral Raise":"shoulders","Front Raise":"shoulders","Arnold Press":"shoulders","Shrug":"shoulders",
  "Bent-Over Row":"back","Lat Pulldown":"back","Pull-Up":"back","Seated Cable Row":"back","Face Pull":"back","Deadlift":"back",
  "Romanian Deadlift":"back","Bent Over Row":"back",
  "Bicep Curl":"arms","Hammer Curl":"arms","Tricep Pushdown":"arms","Skull Crusher":"arms","Dip":"arms",
  "Squat":"legs","Leg Press":"legs","Leg Curl":"legs","Leg Extension":"legs","Calf Raise":"legs","Hip Thrust":"legs","Lunge":"legs","Step-Up":"legs","Box Jump":"legs",
  "Plank":"core","Crunch":"core","Leg Raise":"core","Russian Twist":"core",
  "Farmer Carry":"full","Battle Ropes":"full","Farmers Carry":"full",
  "SkiErg":"shoulders","Sled Push":"legs","Sled Pull":"back","Burpee Broad Jump":"full","Rowing":"back","Sandbag Lunges":"legs","Wall Balls":"full","Running":"legs",
};
const MUSCLE_GROUPS = ["chest","back","shoulders","arms","legs","core"];
const MUSCLE_LABELS = {chest:"Chest",back:"Back",shoulders:"Shoulders",arms:"Arms",legs:"Legs",core:"Core"};

// e1RM via Epley formula
const e1RM = (weight, reps) => reps === 1 ? weight : Math.round(weight * (1 + reps / 30));

function calcStreak(workouts) {
  if (!workouts.length) return 0;
  const dates = [...new Set(workouts.map(w=>new Date(w.date).toDateString()))].map(d=>new Date(d)).sort((a,b)=>b-a);
  let streak = 0;
  const today = new Date(); today.setHours(0,0,0,0);
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate()-1);
  if (dates[0] >= yesterday) { streak=1; for(let i=1;i<dates.length;i++){const diff=(dates[i-1]-dates[i])/(86400000);if(diff<=2)streak++;else break;} }
  return streak;
}

function getWeeklyVolume(workouts) {
  const ws = new Date(); ws.setDate(ws.getDate()-ws.getDay()); ws.setHours(0,0,0,0);
  const lws = new Date(ws); lws.setDate(lws.getDate()-7);
  const vol = w => w.exercises.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(parseFloat(s.weight)||0)*(parseInt(s.reps)||0),0),0);
  const thisWeek = workouts.filter(w=>new Date(w.date)>=ws).reduce((a,w)=>a+vol(w),0);
  const lastWeek = workouts.filter(w=>{const d=new Date(w.date);return d>=lws&&d<ws;}).reduce((a,w)=>a+vol(w),0);
  return { thisWeek, lastWeek, delta: lastWeek>0 ? Math.round(((thisWeek-lastWeek)/lastWeek)*100) : null };
}

function getMuscleHeatmap(workouts) {
  const ws = new Date(); ws.setDate(ws.getDate()-ws.getDay()); ws.setHours(0,0,0,0);
  const weekW = workouts.filter(w=>new Date(w.date)>=ws);
  const counts = {};
  MUSCLE_GROUPS.forEach(m=>counts[m]=0);
  weekW.forEach(w=>w.exercises.forEach(e=>{const m=MUSCLE_MAP[e.name];if(m&&m!=="full"){counts[m]=(counts[m]||0)+e.sets.length;}if(m==="full"){MUSCLE_GROUPS.forEach(mg=>counts[mg]=(counts[mg]||0)+1);}}));
  return counts;
}

function useStore() {
  const r = k=>{try{return JSON.parse(localStorage.getItem(k)||"null");}catch{return null;}};
  const [workouts,setW]=useState(()=>r("bolt_w")||[]);
  const [profile,setP]=useState(()=>r("bolt_p"));
  const [program,setPr]=useState(()=>r("bolt_pr"));
  const [prs,setPRs]=useState(()=>r("bolt_prs")||{});
  const sw=w=>{setW(w);localStorage.setItem("bolt_w",JSON.stringify(w));};
  const sp=p=>{setP(p);localStorage.setItem("bolt_p",JSON.stringify(p));};
  const spr=p=>{setPr(p);localStorage.setItem("bolt_pr",JSON.stringify(p));};
  const sprs=p=>{setPRs(p);localStorage.setItem("bolt_prs",JSON.stringify(p));};
  const addWorkout=w=>sw([w,...workouts]);
  const checkAndUpdatePR=(name,weight)=>{const cur=prs[name]||0;if(parseFloat(weight)>cur){sprs({...prs,[name]:parseFloat(weight)});return true;}return false;};
  return{workouts,addWorkout,profile,saveProfile:sp,program,saveProgram:spr,prs,checkAndUpdatePR};
}

const OB_STEPS_STD=[
  {id:"goals",title:"What are you chasing?",sub:"Pick everything driving you right now.",multi:true,opts:[{v:"muscle",l:"Build Muscle"},{v:"fat",l:"Lose Fat"},{v:"strength",l:"Get Stronger"},{v:"endurance",l:"Endurance"},{v:"health",l:"Stay Healthy"}]},
  {id:"level",title:"Be real — where are you at?",sub:"No judgment. Helps us program right.",multi:false,opts:[{v:"beginner",l:"Just Getting Started",d:"Less than a year in"},{v:"intermediate",l:"Got Some Experience",d:"1–3 years"},{v:"advanced",l:"Been at it a while",d:"4+ years"}]},
  {id:"days",title:"Days you can actually commit?",sub:"Consistency beats perfection.",multi:false,opts:[{v:"3",l:"3 days"},{v:"4",l:"4 days"},{v:"5",l:"5 days"},{v:"6",l:"6 days"}]},
  {id:"duration",title:"How long per session?",sub:"Including warm-up and cool-down.",multi:false,opts:[{v:"30",l:"30 min",d:"Quick & focused"},{v:"45",l:"45 min"},{v:"60",l:"60 min",d:"Standard session"},{v:"90",l:"90 min",d:"Full send"}]},
  {id:"equipment",title:"What are you working with?",sub:"We build around what you have.",multi:false,opts:[{v:"full",l:"Full Gym",d:"Barbells, cables, machines"},{v:"dumbbells",l:"Dumbbells Only"},{v:"bodyweight",l:"Just Bodyweight"}]},
  {id:"injuries",title:"Anything to work around?",sub:"Better to know upfront.",multi:true,opts:[{v:"none",l:"All good"},{v:"back",l:"Lower Back"},{v:"shoulder",l:"Shoulders"},{v:"knee",l:"Knees"}]},
  {id:"progression",title:"How do you want to push forward?",sub:"This shapes how Bolt builds your weeks.",multi:false,opts:[{v:"overload",l:"Add weight each week",d:"Progressive overload"},{v:"periodization",l:"Wave the intensity",d:"Heavy, medium, light"},{v:"rpe",l:"Train by feel",d:"RPE-based effort"}]},
];
const OB_STEPS_HYROX=[
  {id:"hyrox_level",title:"Hyrox experience?",sub:"This shapes your entire program.",multi:false,opts:[{v:"first",l:"First-timer",d:"Never done a Hyrox event"},{v:"mid",l:"1–2 events done"},{v:"competitive",l:"Chasing a time goal"}]},
  {id:"days",title:"Training days per week?",multi:false,opts:[{v:"3",l:"3 days"},{v:"4",l:"4 days"},{v:"5",l:"5 days"},{v:"6",l:"6 days"}]},
  {id:"duration",title:"Session length?",multi:false,opts:[{v:"45",l:"45 min"},{v:"60",l:"60 min",d:"Recommended"},{v:"90",l:"90 min"}]},
  {id:"injuries",title:"Any limitations?",multi:true,opts:[{v:"none",l:"All good"},{v:"back",l:"Lower Back"},{v:"shoulder",l:"Shoulders"},{v:"knee",l:"Knees"}]},
];
const OB_STEPS_RUNLIFT=[
  {id:"run_goal",title:"Running goal?",sub:"Shapes how we balance your weeks.",multi:false,opts:[{v:"base",l:"Build a running base"},{v:"5k10k",l:"5k / 10k performance"},{v:"half",l:"Half marathon"},{v:"general",l:"General cardio fitness"}]},
  {id:"level",title:"Lifting experience?",multi:false,opts:[{v:"beginner",l:"Just Getting Started",d:"Less than a year"},{v:"intermediate",l:"Intermediate",d:"1–3 years"},{v:"advanced",l:"Advanced",d:"4+ years"}]},
  {id:"days",title:"Training days per week?",multi:false,opts:[{v:"3",l:"3 days"},{v:"4",l:"4 days"},{v:"5",l:"5 days"},{v:"6",l:"6 days"}]},
  {id:"duration",title:"Session length?",multi:false,opts:[{v:"45",l:"45 min"},{v:"60",l:"60 min"},{v:"90",l:"90 min"}]},
  {id:"injuries",title:"Any limitations?",multi:true,opts:[{v:"none",l:"All good"},{v:"back",l:"Lower Back"},{v:"shoulder",l:"Shoulders"},{v:"knee",l:"Knees"}]},
];

function generateFallback(p,mode) {
  if(mode==="hybrid_hyrox") return{split:"Hyrox Training Program",description:"A station-focused Hyrox program built around your experience level and schedule.",philosophy:"Train the race. Every session has a purpose tied to Hyrox performance.",days:[{dayName:"Day 1",focus:"Ski + Run Intervals",estimatedTime:`${p.duration} min`,type:"hyrox",exercises:[{name:"SkiErg",sets:5,repsRange:"250m",restSeconds:90,notes:"Maintain consistent pull rate.",progressionTip:"Add 25m per week."},{name:"Running",sets:4,repsRange:"400m",restSeconds:60,notes:"Race pace effort.",progressionTip:"Tighten pace by 5s weekly."}]},{dayName:"Day 2",focus:"Strength — Posterior Chain",estimatedTime:`${p.duration} min`,type:"weights",exercises:[{name:"Deadlift",sets:4,repsRange:"5",restSeconds:120,notes:"Heavy. Control the eccentric.",progressionTip:"Add 2.5–5kg when all reps are clean."},{name:"Farmers Carry",sets:4,repsRange:"40m",restSeconds:90,notes:"Tight grip. Upright torso.",progressionTip:"Increase load 2.5kg weekly."}]},{dayName:"Day 3",focus:"Sled + Burpee Drills",estimatedTime:`${p.duration} min`,type:"hyrox",exercises:[{name:"Sled Push",sets:4,repsRange:"25m",restSeconds:120,notes:"Drive through heels.",progressionTip:"Add 10kg per week."},{name:"Burpee Broad Jump",sets:3,repsRange:"10",restSeconds:90,notes:"Explosive jump. Full lockout.",progressionTip:"Add 1 rep per week."}]},{dayName:"Day 4",focus:"Long Run + Wall Balls",estimatedTime:`${p.duration} min`,type:"hyrox",exercises:[{name:"Running",sets:1,repsRange:"5km",restSeconds:0,notes:"Comfortable aerobic pace.",progressionTip:"Add 0.5km each week."},{name:"Wall Balls",sets:4,repsRange:"20",restSeconds:60,notes:"Full squat depth.",progressionTip:"Add 2 reps weekly."}]}],weeklyTips:["Nail nutrition around hard sessions","Prioritise sleep for Hyrox recovery","Log station times to track race readiness"],progressionScheme:"Volume and load increase weekly. Deload every 4th week — reduce volume 40%."};
  if(mode==="hybrid_runlift") return{split:"Run & Lift Program",description:"A balanced program alternating running with focused strength work.",philosophy:"Build the engine and the chassis. Running and lifting compound on each other.",days:[{dayName:"Day 1",focus:"Upper Body Strength",estimatedTime:`${p.duration} min`,type:"weights",exercises:[{name:"Bench Press",sets:4,repsRange:"6-8",restSeconds:120,notes:"Compound first.",progressionTip:"Add 2.5kg when all reps are clean."},{name:"Bent-Over Row",sets:4,repsRange:"8",restSeconds:90,notes:"Control the pull.",progressionTip:"Match bench progress."},{name:"Overhead Press",sets:3,repsRange:"10",restSeconds:90,notes:"Strict form. No leg drive.",progressionTip:"Small weekly increments."}]},{dayName:"Day 2",focus:"Easy Run",estimatedTime:`${p.duration} min`,type:"run",exercises:[{name:"Easy Run",distance:"5",pace:"comfortable",notes:"Conversational pace.",progressionTip:"Add 0.5km each week."}]},{dayName:"Day 3",focus:"Lower Body Strength",estimatedTime:`${p.duration} min`,type:"weights",exercises:[{name:"Squat",sets:4,repsRange:"6",restSeconds:120,notes:"Full depth. Brace hard.",progressionTip:"Add 2.5–5kg weekly."},{name:"Romanian Deadlift",sets:3,repsRange:"10",restSeconds:90,notes:"Hamstring stretch at bottom.",progressionTip:"Add weight weekly."}]},{dayName:"Day 4",focus:"Tempo Run",estimatedTime:`${p.duration} min`,type:"run",exercises:[{name:"Tempo Run",distance:"4",pace:"comfortably hard",notes:"7/10 effort.",progressionTip:"Add 0.5km every 2 weeks."}]}],weeklyTips:["Run easy on easy days","Protein matters more on lifting days","Back off if fatigue accumulates"],progressionScheme:"Progressive overload on lifts. Running volume +10% per week with deload every 4th week."};
  const days=parseInt(p.days)||4;
  const splits={3:[{dayName:"Day 1",focus:"Push"},{dayName:"Day 2",focus:"Pull"},{dayName:"Day 3",focus:"Legs"}],4:[{dayName:"Day 1",focus:"Upper Push"},{dayName:"Day 2",focus:"Lower — Quads"},{dayName:"Day 3",focus:"Upper Pull"},{dayName:"Day 4",focus:"Lower — Hips"}],5:[{dayName:"Day 1",focus:"Push"},{dayName:"Day 2",focus:"Pull"},{dayName:"Day 3",focus:"Legs"},{dayName:"Day 4",focus:"Upper"},{dayName:"Day 5",focus:"Full Body"}],6:[{dayName:"Day 1",focus:"Push A"},{dayName:"Day 2",focus:"Pull A"},{dayName:"Day 3",focus:"Legs A"},{dayName:"Day 4",focus:"Push B"},{dayName:"Day 5",focus:"Pull B"},{dayName:"Day 6",focus:"Legs B"}]};
  const exMap={"Upper Push":["Barbell Bench Press","Incline Dumbbell Press","Overhead Press","Lateral Raise","Tricep Pushdown"],"Lower — Quads":["Squat","Leg Press","Leg Extension","Leg Curl","Calf Raise"],"Upper Pull":["Pull-Up","Bent-Over Row","Seated Cable Row","Face Pull","Bicep Curl"],"Lower — Hips":["Romanian Deadlift","Hip Thrust","Leg Curl","Step-Up","Calf Raise"],"Push":["Bench Press","Overhead Press","Incline Bench Press","Lateral Raise","Tricep Pushdown"],"Pull":["Deadlift","Bent-Over Row","Lat Pulldown","Face Pull","Bicep Curl"],"Legs":["Squat","Leg Press","Romanian Deadlift","Leg Curl","Calf Raise"],"Upper":["Bench Press","Bent-Over Row","Overhead Press","Lat Pulldown","Bicep Curl"],"Full Body":["Squat","Bench Press","Deadlift","Overhead Press","Pull-Up"],"Push A":["Bench Press","Overhead Press","Incline Bench Press","Lateral Raise","Tricep Pushdown"],"Pull A":["Deadlift","Bent-Over Row","Lat Pulldown","Bicep Curl","Face Pull"],"Legs A":["Squat","Leg Press","Leg Extension","Leg Curl","Calf Raise"],"Push B":["Incline Bench Press","Arnold Press","Cable Crossover","Front Raise","Skull Crusher"],"Pull B":["Pull-Up","Seated Cable Row","Hammer Curl","Shrug","Face Pull"],"Legs B":["Romanian Deadlift","Hip Thrust","Step-Up","Leg Curl","Calf Raise"]};
  const dayList=splits[days]||splits[4];
  return{split:days===4?"Upper/Lower 4-Day":days===3?"Push/Pull/Legs":"Custom Split",description:"A solid program built around your schedule and goals — no filler, just what works.",philosophy:"Add a little weight each week and you'll be surprised how fast things move.",days:dayList.map(d=>({...d,estimatedTime:`${p.duration||60} min`,type:"weights",exercises:(exMap[d.focus]||["Squat","Bench Press","Deadlift"]).map(name=>({name,sets:4,repsRange:"8-10",restSeconds:90,notes:"Full range, controlled descent.",progressionTip:"Add 2.5–5 lbs once all reps are clean."}))})),weeklyTips:["Sleep is when you grow — protect it","Log every set so you know when to push","0.8–1g protein per lb of bodyweight"],progressionScheme:"Add 2.5–5 lbs each week. Deload every 4–6 weeks when things feel heavy."};
}

async function callAI(prompt) {
  const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:4000,messages:[{role:"user",content:prompt}]})});
  const json=await res.json();
  const raw=json.content.map(b=>b.text||"").join("");
  return JSON.parse(raw.replace(/```json|```/g,"").trim());
}

// ── ONBOARDING ──
function Onboarding({onComplete}) {
  const [mode,setMode]=useState(null);
  const [hybridPath,setHybridPath]=useState(null);
  const [step,setStep]=useState(-1);
  const [answers,setAnswers]=useState({});
  const [generating,setGenerating]=useState(false);
  const [genMsg,setGenMsg]=useState("");
  const [dir,setDir]=useState("right");
  const steps=mode==="hybrid"?(hybridPath==="hyrox"?OB_STEPS_HYROX:hybridPath==="runlift"?OB_STEPS_RUNLIFT:[]):OB_STEPS_STD;
  const s=steps[step];
  const val=answers[s?.id];
  const hasVal=s?.multi?(val||[]).length>0:!!val;
  const progress=step>=0?((step+1)/steps.length)*100:0;
  const toggle=v=>{
    if(s.id==="injuries"&&v==="none"){setAnswers(a=>({...a,[s.id]:["none"]}));return;}
    if(s.multi){setAnswers(a=>{const c=(a[s.id]||[]).filter(x=>x!=="none");return{...a,[s.id]:c.includes(v)?c.filter(x=>x!==v):[...c,v]};});}
    else setAnswers(a=>({...a,[s.id]:v}));
  };
  const isSel=v=>s?.multi?(val||[]).includes(v):val===v;
  const goNext=async()=>{
    if(step<steps.length-1){setDir("right");setStep(n=>n+1);return;}
    setGenerating(true);
    const finalMode=mode==="hybrid"?(hybridPath==="hyrox"?"hybrid_hyrox":"hybrid_runlift"):"standard";
    const msgs=["Reading your profile…","Designing your program…","Building sessions…","Setting progression…","Almost done…"];
    let mi=0;setGenMsg(msgs[0]);
    const iv=setInterval(()=>{mi=(mi+1)%msgs.length;setGenMsg(msgs[mi]);},1800);
    try {
      const prompt=mode==="hybrid"&&hybridPath==="hyrox"
        ?`Generate a Hyrox training program JSON. Level:${answers.hyrox_level}, Days:${answers.days}, Duration:${answers.duration}min. Return ONLY valid JSON: {"split":"...","description":"...","philosophy":"...","days":[{"dayName":"Day 1","focus":"...","estimatedTime":"60 min","type":"hyrox","exercises":[{"name":"SkiErg","sets":5,"repsRange":"250m","restSeconds":90,"notes":"...","progressionTip":"..."}]}],"weeklyTips":["..."],"progressionScheme":"..."}`
        :mode==="hybrid"&&hybridPath==="runlift"
        ?`Generate a run and lift hybrid program JSON. Run goal:${answers.run_goal}, Level:${answers.level}, Days:${answers.days}, Duration:${answers.duration}min. Include run days with distance in km. Return ONLY valid JSON: {"split":"...","description":"...","philosophy":"...","days":[{"dayName":"Day 1","focus":"...","estimatedTime":"45 min","type":"run","exercises":[{"name":"Easy Run","distance":"5","pace":"comfortable","notes":"...","progressionTip":"..."}]}],"weeklyTips":["..."],"progressionScheme":"..."}`
        :`Generate a strength training program JSON. Goals:${(answers.goals||[]).join(",")}, Level:${answers.level}, Days:${answers.days}, Duration:${answers.duration}min, Equipment:${answers.equipment}, Progression:${answers.progression}. Return ONLY valid JSON: {"split":"...","description":"...","philosophy":"...","days":[{"dayName":"Day 1","focus":"...","estimatedTime":"60 min","type":"weights","exercises":[{"name":"Bench Press","sets":4,"repsRange":"6-8","restSeconds":120,"notes":"...","progressionTip":"..."}]}],"weeklyTips":["..."],"progressionScheme":"..."}`;
      const prog=await callAI(prompt);
      clearInterval(iv);setGenerating(false);
      onComplete({...answers,mode:finalMode},prog);
    } catch {
      clearInterval(iv);setGenerating(false);
      onComplete({...answers,mode:finalMode},generateFallback(answers,finalMode));
    }
  };
  const goBack=()=>{
    setDir("left");
    if(step===0){setStep(-1);if(mode==="hybrid")setHybridPath(null);}
    else if(step===-1&&mode==="hybrid"&&hybridPath)setHybridPath(null);
    else if(step===-1)setMode(null);
    else setStep(n=>n-1);
  };

  if(generating) return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
      <div style={{width:60,height:60,borderRadius:"50%",background:"rgba(245,158,11,0.07)",border:"1px solid rgba(245,158,11,0.16)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:26,animation:"glowP 2s ease-in-out infinite"}}>
        <span className="disp" style={{fontSize:20,color:C.accent}}>B</span>
      </div>
      <h2 className="disp" style={{fontSize:22,marginBottom:10}}>Building your program</h2>
      <p style={{color:C.muted,fontSize:13,marginBottom:34,lineHeight:1.85,fontWeight:300}}>Hang tight — putting together something built just for you.</p>
      <div style={{display:"flex",gap:6,marginBottom:18}}>{[0,1,2].map(i=><span key={i} className="dot" style={{animationDelay:`${i*0.2}s`}}/>)}</div>
      <p style={{color:C.muted,fontSize:11,letterSpacing:0.4,animation:"pulse 1.8s ease-in-out infinite",fontFamily:"'JetBrains Mono',monospace"}}>{genMsg}</p>
    </div>
  );

  if(!mode) return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}} className="fi">
      <div style={{position:"absolute",top:-60,right:-40,width:240,height:240,borderRadius:"50%",background:"radial-gradient(circle,rgba(245,158,11,0.04) 0%,transparent 70%)",pointerEvents:"none"}}/>
      <div style={{padding:"72px 24px 28px",textAlign:"center"}}>
        <div style={{display:"inline-block",background:"rgba(245,158,11,0.07)",border:"1px solid rgba(245,158,11,0.16)",borderRadius:99,padding:"5px 14px",marginBottom:22,fontSize:9,color:C.accent,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'JetBrains Mono',monospace"}}>BOLT</div>
        <h1 className="disp-xl" style={{fontSize:34,lineHeight:1.08,marginBottom:14}}>Your gym buddy,<br/><span style={{color:C.accent}}>always ready.</span></h1>
        <p style={{color:C.muted,fontSize:13,lineHeight:1.85,maxWidth:290,margin:"0 auto",fontWeight:300}}>Answer a few questions and Bolt builds a program that actually fits your life.</p>
        <div style={{height:1,background:C.border,margin:"26px 0"}}/>
      </div>
      <div style={{flex:1,padding:"0 20px"}}>
        <div className="label" style={{marginBottom:12}}>Select your training mode</div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {[{v:"standard",l:"Standard",d:"Focused strength & fitness program"},{v:"hybrid",l:"Hybrid",d:"Multi-discipline — run, lift, Hyrox, CrossFit"}].map(o=>(
            <button key={o.v} className="ob-opt" onClick={()=>setMode(o.v)}>
              <div><div className="ob-lbl" style={{fontWeight:700,fontSize:15,marginBottom:2}}>{o.l}</div><div style={{fontSize:12,color:C.muted,fontWeight:300}}>{o.d}</div></div>
              <div className="ob-chk">→</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if(mode==="hybrid"&&!hybridPath) return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}} className={dir==="right"?"pr":"pl"}>
      <div style={{padding:"56px 20px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button className="bi" onClick={()=>setMode(null)}>←</button>
        <div className="label">Hybrid Mode</div>
      </div>
      <div style={{flex:1,padding:"0 20px"}}>
        <h2 className="disp" style={{fontSize:22,marginBottom:5}}>One question first.</h2>
        <p style={{color:C.muted,fontSize:13,marginBottom:22,fontWeight:300,lineHeight:1.85}}>Are you training for a Hyrox event?</p>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {[{v:"hyrox",l:"Yes — build me a Hyrox program",d:"Station drills, race-specific conditioning"},{v:"runlift",l:"No — run and lift program",d:"Balanced cardio and strength training"}].map(o=>(
            <button key={o.v} className="ob-opt" onClick={()=>{setHybridPath(o.v);setStep(0);}}>
              <div><div className="ob-lbl" style={{fontWeight:700,fontSize:14,marginBottom:2}}>{o.l}</div><div style={{fontSize:12,color:C.muted,fontWeight:300}}>{o.d}</div></div>
              <div className="ob-chk">→</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if(!s) return null;
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}} className={dir==="right"?"pr":"pl"}>
      <div style={{position:"fixed",top:0,left:0,right:0,height:2,background:C.border,zIndex:50}}>
        <div style={{height:"100%",background:C.accent,transition:"width 0.15s ease",width:`${progress}%`,boxShadow:"0 0 5px rgba(245,158,11,0.3)"}}/>
      </div>
      <div style={{padding:"50px 20px 14px",display:"flex",alignItems:"center",gap:12}}>
        <button className="bi" onClick={goBack}>←</button>
        <div className="label">{step+1} / {steps.length}</div>
      </div>
      <div style={{flex:1,padding:"0 20px"}}>
        <h2 className="disp" style={{fontSize:22,marginBottom:5}}>{s.title}</h2>
        {s.sub&&<p style={{color:C.muted,fontSize:13,marginBottom:20,fontWeight:300,lineHeight:1.85}}>{s.sub}</p>}
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {s.opts.map(o=>(
            <button key={o.v} className={`ob-opt${isSel(o.v)?" sel":""}`} onClick={()=>toggle(o.v)}>
              <div><div className="ob-lbl" style={{fontWeight:600,fontSize:13,transition:"color 0.1s"}}>{o.l}</div>{o.d&&<div style={{fontSize:11,color:isSel(o.v)?C.accent:C.subtle,marginTop:2,fontWeight:300}}>{o.d}</div>}</div>
              <div className="ob-chk">{isSel(o.v)?"✓":""}</div>
            </button>
          ))}
        </div>
      </div>
      <div style={{padding:"20px 20px 40px"}}>
        <button className="btn bp" onClick={goNext} disabled={!hasVal} style={{width:"100%",fontSize:14,padding:"14px"}}>
          {step===steps.length-1?"Build my program →":"Next →"}
        </button>
      </div>
    </div>
  );
}

// ── PROGRAM TAB ──
function ProgramTab({program,onRequestReset}) {
  const [activeDay,setActiveDay]=useState(null);
  const [dir,setDir]=useState("right");
  if(!program) return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"70vh",padding:32,textAlign:"center"}}>
      <div className="disp" style={{fontSize:20,marginBottom:8}}>No program yet</div>
      <div style={{color:C.muted,fontSize:13,fontWeight:300}}>Finish onboarding and Bolt will build yours.</div>
    </div>
  );
  const day=activeDay!==null?program.days[activeDay]:null;
  const typeLabel=t=>({weights:"Weights",run:"Run",hyrox:"Hyrox",crossfit:"CrossFit"}[t]||"");
  if(day) return(
    <div style={{paddingBottom:100}} className={dir==="right"?"pr":"pl"}>
      <div style={{padding:"56px 20px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button className="bi" onClick={()=>{setDir("left");setActiveDay(null);}}>←</button>
        <div><div className="disp" style={{fontSize:20}}>{day.dayName}</div><div style={{fontSize:11,color:C.accent,fontWeight:600,marginTop:2,letterSpacing:0.2}}>{day.focus}</div></div>
        {day.type&&<div style={{marginLeft:"auto"}}><span className="chip" style={{color:C.accent,borderColor:"rgba(245,158,11,0.18)",background:"rgba(245,158,11,0.05)"}}>{typeLabel(day.type)}</span></div>}
      </div>
      <div style={{padding:"0 20px"}}>
        {day.exercises.map((ex,i)=>(
          <div key={i} className="gc suf" style={{marginBottom:10,padding:18,animationDelay:`${i*0.04}s`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div style={{flex:1,paddingRight:12}}>
                <div style={{fontWeight:600,fontSize:14,color:C.accent,marginBottom:3}}>{ex.name}</div>
                <div style={{fontSize:12,color:C.muted,lineHeight:1.65,fontWeight:300}}>{ex.notes}</div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                {ex.distance?<div className="mono" style={{fontSize:17,fontWeight:700}}>{ex.distance}<span style={{fontSize:10,color:C.muted}}> km</span></div>:<div className="mono" style={{fontSize:20,fontWeight:700}}>{ex.sets}</div>}
                <div style={{fontSize:10,color:C.muted,marginTop:1,fontFamily:"'JetBrains Mono',monospace"}}>{ex.distance?`@ ${ex.pace}`:`× ${ex.repsRange}`}</div>
              </div>
            </div>
            <div style={{height:1,background:C.border,margin:"10px 0"}}/>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              {ex.restSeconds>0&&<div style={{fontSize:11,color:C.muted,fontFamily:"'JetBrains Mono',monospace"}}>Rest <span style={{color:C.text,fontWeight:600}}>{ex.restSeconds}s</span></div>}
              <div style={{fontSize:11,color:C.subtle,textAlign:"right",flex:1,paddingLeft:8,fontWeight:300}}>{ex.progressionTip}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  return(
    <div style={{paddingBottom:100}} className="fi">
      <div style={{padding:"56px 20px 20px"}}>
        <div className="label" style={{marginBottom:6}}>Your Plan</div>
        <div className="disp" style={{fontSize:28,marginBottom:6}}>{program.split}</div>
        <div style={{color:C.muted,fontSize:13,lineHeight:1.85,fontWeight:300}}>{program.description}</div>
      </div>
      <div style={{padding:"0 20px"}}>
        <div className="gc" style={{padding:16,marginBottom:16,borderColor:"rgba(245,158,11,0.1)",background:"rgba(245,158,11,0.025)"}}>
          <div className="label" style={{marginBottom:6}}>How you'll progress</div>
          <div style={{fontSize:13,color:C.muted,lineHeight:1.75,fontWeight:300}}>{program.progressionScheme}</div>
        </div>
        {program.days.map((d,i)=>(
          <button key={i} onClick={()=>{setDir("right");setActiveDay(i);}} className="gc" style={{width:"100%",border:`1px solid ${C.border}`,textAlign:"left",cursor:"pointer",marginBottom:10,padding:18,display:"block",transition:"border-color 0.1s,transform 0.08s"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div><div className="label" style={{marginBottom:4}}>{d.dayName}</div><div style={{fontWeight:700,fontSize:15}}>{d.focus}</div></div>
              <div style={{textAlign:"right"}}>
                <div className="mono" style={{fontSize:20,fontWeight:700,color:C.accent}}>{d.exercises.length}</div>
                <div style={{fontSize:10,color:C.muted,fontFamily:"'JetBrains Mono',monospace"}}>exercises</div>
              </div>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
              {d.type&&<span className="chip" style={{color:C.accent,borderColor:"rgba(245,158,11,0.16)",background:"rgba(245,158,11,0.04)"}}>{typeLabel(d.type)}</span>}
              {d.exercises.slice(0,2).map((e,j)=><span key={j} className="chip">{e.name}</span>)}
              {d.exercises.length>2&&<span className="chip">+{d.exercises.length-2}</span>}
            </div>
          </button>
        ))}
        {program.weeklyTips?.length>0&&(
          <div className="gc" style={{padding:18,marginTop:4}}>
            <div className="label" style={{marginBottom:12}}>Keep in mind</div>
            {program.weeklyTips.map((t,i)=>(
              <div key={i} style={{display:"flex",gap:10,marginBottom:i<program.weeklyTips.length-1?12:0,paddingBottom:i<program.weeklyTips.length-1?12:0,borderBottom:i<program.weeklyTips.length-1?`1px solid ${C.border}`:"none"}}>
                <div style={{width:1.5,background:C.accent,flexShrink:0,borderRadius:99}}/>
                <span style={{fontSize:13,color:C.muted,lineHeight:1.75,fontWeight:300}}>{t}</span>
              </div>
            ))}
          </div>
        )}
        <button onClick={onRequestReset} style={{width:"100%",marginTop:16,padding:"13px",background:"none",border:`1px solid rgba(255,255,255,0.065)`,borderRadius:12,color:C.subtle,fontSize:12,cursor:"pointer",letterSpacing:0.3,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:500,transition:"color 0.1s,border-color 0.1s"}}>
          Reset program
        </button>
      </div>
    </div>
  );
}

// ── LOG TAB ──
function LogTab({workouts,addWorkout,program,checkAndUpdatePR,prs}) {
  const [phase,setPhase]=useState("home");
  const [dir,setDir]=useState("right");
  const [draft,setDraft]=useState(null);
  const [viewing,setViewing]=useState(null);
  const [exSearch,setExSearch]=useState("");
  const [showPicker,setShowPicker]=useState(false);
  const [sessionSummary,setSessionSummary]=useState(null);
  const [discFilter,setDiscFilter]=useState("All");

  const nav=(p,d="right")=>{setDir(d);setPhase(p);};

  const startWorkout=(tmpl=null)=>{
    const exs=tmpl?tmpl.exercises.map(e=>({id:Date.now()+Math.random(),name:e.name,sets:[],planned:{sets:e.sets,repsRange:e.repsRange},type:tmpl.type||"weights",distance:e.distance||"",pace:e.pace||""})):[];
    setDraft({id:Date.now(),date:new Date().toISOString(),name:tmpl?tmpl.focus:"Session",exercises:exs,note:"",type:tmpl?.type||"weights"});
    setSessionSummary(null);
    nav("new");
  };

  const addEx=(name,type="weights")=>{setDraft(d=>({...d,exercises:[...d.exercises,{id:Date.now(),name,sets:[],type}]}));setShowPicker(false);setExSearch("");};
  const addSet=id=>setDraft(d=>({...d,exercises:d.exercises.map(e=>e.id===id?{...e,sets:[...e.sets,{id:Date.now(),reps:"",weight:""}]}:e)}));
  const updSet=(eid,sid,f,v)=>setDraft(d=>({...d,exercises:d.exercises.map(e=>e.id===eid?{...e,sets:e.sets.map(s=>s.id===sid?{...s,[f]:v}:s)}:e)}));
  const remSet=(eid,sid)=>setDraft(d=>({...d,exercises:d.exercises.map(e=>e.id===eid?{...e,sets:e.sets.filter(s=>s.id!==sid)}:e)}));
  const remEx=id=>setDraft(d=>({...d,exercises:d.exercises.filter(e=>e.id!==id)}));

  const finish=()=>{
    if(!draft.exercises.length) return;
    const newPRs=[];
    const e1RMs=[];
    draft.exercises.forEach(ex=>{
      const validSets=ex.sets.filter(s=>parseFloat(s.weight)>0&&parseInt(s.reps)>0);
      if(validSets.length>0){
        const best=validSets.reduce((b,s)=>{const v=e1RM(parseFloat(s.weight),parseInt(s.reps));return v>b.val?{val:v,w:parseFloat(s.weight),r:parseInt(s.reps)}:b;},{val:0,w:0,r:0});
        if(best.val>0) e1RMs.push({name:ex.name,e1rm:best.val,weight:best.w,reps:best.r});
        const maxW=Math.max(...ex.sets.map(s=>parseFloat(s.weight)||0));
        if(maxW>0&&checkAndUpdatePR(ex.name,maxW)) newPRs.push({name:ex.name,weight:maxW});
      }
    });
    addWorkout({...draft});
    if(newPRs.length>0||e1RMs.length>0){setSessionSummary({newPRs,e1RMs});nav("summary");}
    else{nav("home","left");setDraft(null);}
  };

  const fmt=iso=>{const d=new Date(iso);return`${MONTHS[d.getMonth()].slice(0,3)} ${d.getDate()} · ${d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`;};
  const vol=w=>w.exercises.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(parseFloat(s.weight)||0)*(parseInt(s.reps)||0),0),0);
  const filteredEx=[...EXERCISES,...HYROX_STATIONS].filter(e=>e.toLowerCase().includes(exSearch.toLowerCase()));
  const ws=new Date();ws.setDate(ws.getDate()-ws.getDay());ws.setHours(0,0,0,0);
  const weekCount=workouts.filter(w=>new Date(w.date)>=ws).length;
  const streak=calcStreak(workouts);
  const {thisWeek,lastWeek,delta}=getWeeklyVolume(workouts);
  const filteredW=discFilter==="All"?workouts:workouts.filter(w=>({Weights:"weights",Run:"run",Hyrox:"hyrox",CrossFit:"crossfit"}[discFilter]===w.type));

  const getGreeting=()=>{const h=new Date().getHours();return h<12?"Morning":h<17?"Afternoon":"Evening";};
  const getDayQuip=()=>{const ts=new Date().toDateString();if(workouts.some(w=>new Date(w.date).toDateString()===ts))return"Already put in work today. Nice.";if(weekCount===0)return"First session of the week — make it count.";if(weekCount===1)return"One session down. Keep the streak alive.";if(weekCount>=3)return"You've been showing up. That's what matters.";return"Ready when you are.";};

  // Session summary with e1RM
  if(phase==="summary"&&sessionSummary) return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",padding:24}} className="fi">
      <div style={{padding:"32px 0 24px",textAlign:"center"}}>
        <div className="label" style={{marginBottom:10,color:C.green}}>Session Complete</div>
        <div className="disp-xl" style={{fontSize:30,marginBottom:6}}>Nice work.</div>
        <div style={{fontSize:13,color:C.muted,fontWeight:300}}>Here's what you hit today.</div>
      </div>
      {sessionSummary.newPRs.length>0&&(
        <div className="gc" style={{padding:18,marginBottom:12,borderColor:"rgba(245,158,11,0.15)",background:"rgba(245,158,11,0.03)"}}>
          <div className="label" style={{marginBottom:12,color:C.accent}}>Personal Records</div>
          {sessionSummary.newPRs.map((pr,i)=>(
            <div key={i} className="suf" style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingBottom:i<sessionSummary.newPRs.length-1?10:0,marginBottom:i<sessionSummary.newPRs.length-1?10:0,borderBottom:i<sessionSummary.newPRs.length-1?`1px solid ${C.border}`:"none",animationDelay:`${i*0.08}s`}}>
              <div style={{fontSize:13,fontWeight:500}}>{pr.name}</div>
              <div className="mono" style={{fontSize:16,fontWeight:700,color:C.accent}}>{pr.weight} <span style={{fontSize:10,color:C.muted}}>lbs</span></div>
            </div>
          ))}
        </div>
      )}
      {sessionSummary.e1RMs.length>0&&(
        <div className="gc" style={{padding:18,marginBottom:12}}>
          <div className="label" style={{marginBottom:12}}>Estimated 1-Rep Max</div>
          {sessionSummary.e1RMs.map((item,i)=>(
            <div key={i} className="suf" style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingBottom:i<sessionSummary.e1RMs.length-1?10:0,marginBottom:i<sessionSummary.e1RMs.length-1?10:0,borderBottom:i<sessionSummary.e1RMs.length-1?`1px solid ${C.border}`:"none",animationDelay:`${i*0.06}s`}}>
              <div>
                <div style={{fontSize:13,fontWeight:500}}>{item.name}</div>
                <div style={{fontSize:10,color:C.muted,marginTop:2,fontFamily:"'JetBrains Mono',monospace"}}>{item.weight} lbs × {item.reps} reps</div>
              </div>
              <div className="mono" style={{fontSize:18,fontWeight:700,color:C.blue}}>{item.e1rm} <span style={{fontSize:10,color:C.muted}}>lbs</span></div>
            </div>
          ))}
          <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.border}`,fontSize:11,color:C.subtle,fontWeight:300,lineHeight:1.7}}>Calculated using the Epley formula. Use as a training guide, not a test.</div>
        </div>
      )}
      <div style={{marginTop:"auto",paddingTop:24}}>
        <button className="btn bp" onClick={()=>{nav("home","left");setDraft(null);setSessionSummary(null);}} style={{width:"100%",padding:"14px",fontSize:14}}>Back to home →</button>
      </div>
    </div>
  );

  if(phase==="home") return(
    <div style={{paddingBottom:100}} className={dir==="left"?"pl":"fi"}>
      <div style={{padding:"56px 20px 20px"}}>
        <div style={{fontSize:12,color:C.muted,marginBottom:4,fontWeight:300}}>{getGreeting()} · <span style={{color:C.text,fontWeight:500}}>{new Date().toLocaleDateString("en-US",{weekday:"long"})}</span></div>
        <div className="disp-xl" style={{fontSize:30,marginBottom:6,lineHeight:1.05}}>Ready to train?</div>
        <div style={{fontSize:13,color:C.muted,fontWeight:300}}>{getDayQuip()}</div>
      </div>
      <div style={{padding:"0 20px"}}>
        {/* Weekly volume card */}
        <div className="gc" style={{padding:18,marginBottom:16,borderColor:delta!==null&&delta>0?"rgba(34,197,94,0.12)":"rgba(255,255,255,0.075)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div className="label">Weekly Volume</div>
            {delta!==null&&(
              <div style={{display:"flex",alignItems:"center",gap:4,background:delta>=0?"rgba(34,197,94,0.08)":"rgba(239,68,68,0.08)",border:`1px solid ${delta>=0?"rgba(34,197,94,0.18)":"rgba(239,68,68,0.18)"}`,borderRadius:6,padding:"2px 8px"}}>
                <span className="mono" style={{fontSize:10,fontWeight:700,color:delta>=0?C.green:C.danger}}>{delta>=0?"+":""}{delta}%</span>
                <span style={{fontSize:9,color:C.muted,fontWeight:300}}>vs last week</span>
              </div>
            )}
          </div>
          <div style={{display:"flex",gap:10}}>
            <div style={{flex:1}}>
              <div className="mono" style={{fontSize:24,fontWeight:700,color:C.text,letterSpacing:-0.5}}>{Math.round(thisWeek/1000*10)/10}<span style={{fontSize:11,color:C.muted,fontWeight:400}}> k lbs</span></div>
              <div style={{fontSize:10,color:C.muted,marginTop:2,fontWeight:300}}>This week</div>
            </div>
            {lastWeek>0&&<div style={{flex:1}}>
              <div className="mono" style={{fontSize:18,fontWeight:600,color:C.muted}}>{Math.round(lastWeek/1000*10)/10}<span style={{fontSize:10,fontWeight:400}}> k</span></div>
              <div style={{fontSize:10,color:C.subtle,marginTop:2,fontWeight:300}}>Last week</div>
            </div>}
            <div style={{flex:1}}>
              <div className="mono" style={{fontSize:18,fontWeight:600,color:streak>1?C.green:C.muted}}>{streak}<span style={{fontSize:10,color:C.muted,fontWeight:400}}> day{streak!==1?"s":""}</span></div>
              <div style={{fontSize:10,color:C.muted,marginTop:2,fontWeight:300}}>Streak</div>
            </div>
          </div>
        </div>

        {program&&(
          <div style={{marginBottom:20}}>
            <div className="label" style={{marginBottom:10}}>Pick up where you left off</div>
            <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4,marginRight:-20,paddingRight:20}}>
              {program.days.map((day,i)=>(
                <button key={i} onClick={()=>startWorkout(day)} className="gs" style={{flexShrink:0,border:`1px solid ${C.border}`,padding:"13px 15px",cursor:"pointer",textAlign:"left",minWidth:136,transition:"border-color 0.1s,transform 0.08s"}}>
                  <div className="label" style={{marginBottom:4}}>{day.dayName}</div>
                  <div style={{fontSize:12,fontWeight:700,lineHeight:1.3,marginBottom:5}}>{day.focus}</div>
                  <div className="mono" style={{fontSize:10,color:C.muted}}>{day.exercises.length} exercises</div>
                </button>
              ))}
            </div>
          </div>
        )}
        <button onClick={()=>startWorkout()} style={{width:"100%",padding:"13px",background:"none",border:`1.5px dashed ${C.border}`,borderRadius:14,color:C.muted,fontSize:13,cursor:"pointer",marginBottom:20,display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"border-color 0.1s",letterSpacing:0.1,fontWeight:400}}>
          Start a blank session
        </button>
        {filteredW.length>0&&(
          <>
            <div className="label" style={{marginBottom:10}}>History</div>
            <div style={{display:"flex",gap:6,overflowX:"auto",marginBottom:14,paddingBottom:2}}>
              {DISCIPLINES.map(d=><button key={d} className={`disc-btn${discFilter===d?" on":""}`} onClick={()=>setDiscFilter(d)}>{d}</button>)}
            </div>
            {filteredW.map((w,i)=>(
              <div key={w.id} className="gc suf" style={{marginBottom:10,cursor:"pointer",animationDelay:`${i*0.04}s`}} onClick={()=>{setViewing(w);nav("view");}}>
                <div style={{padding:16}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                    <div><div style={{fontWeight:600,fontSize:14,marginBottom:2}}>{w.name}</div><div className="mono" style={{fontSize:10,color:C.muted}}>{fmt(w.date)}</div></div>
                    <div style={{textAlign:"right"}}>
                      <div className="mono" style={{fontSize:17,fontWeight:700,color:C.accent}}>{Math.round(vol(w)/1000*10)/10}k</div>
                      <div className="mono" style={{fontSize:9,color:C.muted}}>lbs vol</div>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:8,marginBottom:8,alignItems:"center"}}>
                    <div style={{fontSize:11,color:C.muted,fontWeight:300}}><span style={{color:C.text,fontWeight:500,fontFamily:"'JetBrains Mono',monospace"}}>{w.exercises.length}</span> exercises</div>
                    <div style={{width:1,height:10,background:C.border}}/>
                    <div style={{fontSize:11,color:C.muted,fontWeight:300}}><span style={{color:C.text,fontWeight:500,fontFamily:"'JetBrains Mono',monospace"}}>{w.exercises.reduce((a,e)=>a+e.sets.length,0)}</span> sets</div>
                  </div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                    {w.exercises.slice(0,3).map(e=><span key={e.id} className="chip">{e.name}</span>)}
                    {w.exercises.length>3&&<span className="chip">+{w.exercises.length-3}</span>}
                  </div>
                  {w.note&&<div style={{marginTop:10,fontSize:12,color:C.muted,fontWeight:300,lineHeight:1.65,paddingTop:10,borderTop:`1px solid ${C.border}`}}>{w.note}</div>}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );

  if(phase==="view"&&viewing) return(
    <div style={{paddingBottom:100}} className={dir==="right"?"pr":"pl"}>
      <div style={{padding:"56px 20px 16px",display:"flex",alignItems:"center",gap:12}}>
        <button className="bi" onClick={()=>nav("home","left")}>←</button>
        <div><div className="disp" style={{fontSize:20}}>{viewing.name}</div><div className="mono" style={{fontSize:10,color:C.muted,marginTop:2}}>{fmt(viewing.date)}</div></div>
      </div>
      <div style={{padding:"0 20px"}}>
        <div style={{display:"flex",gap:8,marginBottom:16}}>
          {[{l:"Exercises",v:viewing.exercises.length,a:true},{l:"Sets",v:viewing.exercises.reduce((a,e)=>a+e.sets.length,0)},{l:"Volume",v:`${Math.round(vol(viewing)/1000*10)/10}k`,a:true}].map(({l,v,a})=>(
            <div key={l} className="gs" style={{flex:1,textAlign:"center",padding:12}}>
              <div className="mono" style={{fontSize:19,fontWeight:700,color:a?C.accent:C.text}}>{v}</div>
              <div className="label" style={{marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
        {viewing.note&&<div className="gc" style={{padding:14,marginBottom:12}}><div className="label" style={{marginBottom:5}}>Note</div><div style={{fontSize:13,color:C.muted,fontWeight:300,lineHeight:1.7}}>{viewing.note}</div></div>}
        {viewing.exercises.map(ex=>(
          <div key={ex.id} className="gc" style={{marginBottom:10,padding:18}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div style={{fontWeight:600,color:C.accent,fontSize:14}}>{ex.name}</div>
              {prs[ex.name]&&<span className="pr-badge">PR {prs[ex.name]} lbs</span>}
            </div>
            {ex.distance!==undefined&&ex.distance?(
              <div className="mono" style={{fontSize:14,color:C.text}}>{ex.distance} km <span style={{color:C.muted,fontSize:11}}>@ {ex.pace||"—"}</span></div>
            ):(
              <>
                <div style={{display:"grid",gridTemplateColumns:"22px 1fr 1fr",gap:8,fontSize:9,color:C.subtle,textTransform:"uppercase",letterSpacing:0.8,marginBottom:7}}><span>#</span><span>Weight</span><span>Reps</span></div>
                {ex.sets.map((s,i)=>(
                  <div key={s.id} style={{display:"grid",gridTemplateColumns:"22px 1fr 1fr",gap:8,padding:"7px 0",borderBottom:i<ex.sets.length-1?`1px solid ${C.border}`:"none",alignItems:"center"}}>
                    <span className="mono" style={{color:C.subtle,fontSize:10,fontWeight:600,textAlign:"center"}}>{i+1}</span>
                    <span className="mono" style={{fontWeight:600,fontSize:13}}>{s.weight||"—"} <span style={{color:C.muted,fontSize:10}}>lbs</span></span>
                    <span className="mono" style={{fontWeight:600,fontSize:13}}>{s.reps||"—"} <span style={{color:C.muted,fontSize:10}}>reps</span></span>
                  </div>
                ))}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return(
    <div style={{paddingBottom:110}} className={dir==="right"?"pr":"pl"}>
      <div style={{padding:"56px 20px 14px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <button className="bi" onClick={()=>{nav("home","left");setDraft(null);}}>✕</button>
        <input value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} style={{background:"none",border:"none",color:C.text,fontWeight:800,fontSize:17,textAlign:"center",flex:1,outline:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",letterSpacing:-0.3}}/>
        <button className="btn bp" onClick={finish} disabled={!draft.exercises.length} style={{padding:"9px 14px",fontSize:12}}>Done</button>
      </div>
      {draft.exercises.length===0&&<div style={{padding:"0 20px 12px",textAlign:"center",color:C.muted,fontSize:13,fontWeight:300}}>Add your first exercise to get going.</div>}
      <div style={{padding:"0 20px"}}>
        {draft.exercises.map(ex=>(
          <div key={ex.id} className="gc suf" style={{marginBottom:10,padding:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:ex.planned?3:12}}>
              <div style={{fontWeight:600,color:C.accent,fontSize:14}}>{ex.name}</div>
              <button className="bd" onClick={()=>remEx(ex.id)}>Remove</button>
            </div>
            {ex.planned&&<div className="mono" style={{fontSize:10,color:C.subtle,marginBottom:12}}>Target: {ex.planned.sets} × {ex.planned.repsRange}</div>}
            {ex.distance!==undefined?(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                <div><div className="label" style={{marginBottom:5}}>Distance (km)</div><input className="inp inp-mono" value={ex.distance||""} onChange={e=>setDraft(d=>({...d,exercises:d.exercises.map(x=>x.id===ex.id?{...x,distance:e.target.value}:x)}))} placeholder="0.0" type="number" inputMode="decimal"/></div>
                <div><div className="label" style={{marginBottom:5}}>Pace (min/km)</div><input className="inp inp-mono" value={ex.pace||""} onChange={e=>setDraft(d=>({...d,exercises:d.exercises.map(x=>x.id===ex.id?{...x,pace:e.target.value}:x)}))} placeholder="5:30"/></div>
              </div>
            ):(
              <>
                <div style={{display:"grid",gridTemplateColumns:"20px 1fr 1fr 20px",gap:7,fontSize:9,color:C.subtle,textTransform:"uppercase",letterSpacing:0.8,marginBottom:7}}><span/><span>Weight (lbs)</span><span>Reps</span><span/></div>
                {ex.sets.map((s,si)=>(
                  <div key={s.id} style={{display:"grid",gridTemplateColumns:"20px 1fr 1fr 20px",gap:7,marginBottom:7,alignItems:"center"}}>
                    <span className="mono" style={{color:C.subtle,fontSize:10,fontWeight:600,textAlign:"center"}}>{si+1}</span>
                    <input className="inp inp-mono" value={s.weight} onChange={e=>updSet(ex.id,s.id,"weight",e.target.value)} placeholder="0" type="number" inputMode="decimal" style={{padding:"9px",textAlign:"center"}}/>
                    <input className="inp inp-mono" value={s.reps} onChange={e=>updSet(ex.id,s.id,"reps",e.target.value)} placeholder="0" type="number" inputMode="numeric" style={{padding:"9px",textAlign:"center"}}/>
                    <button onClick={()=>remSet(ex.id,s.id)} style={{background:"none",border:"none",color:C.subtle,fontSize:14,cursor:"pointer",padding:2}}>✕</button>
                  </div>
                ))}
                <button className="btn bg" onClick={()=>addSet(ex.id)} style={{width:"100%",marginTop:3,fontSize:12}}>+ Add set</button>
              </>
            )}
          </div>
        ))}
        <div style={{marginBottom:10}}>
          <div className="label" style={{marginBottom:5}}>Session note</div>
          <textarea className="inp" value={draft.note} onChange={e=>setDraft(d=>({...d,note:e.target.value}))} placeholder="How did it feel? Anything to remember..." rows={2} style={{resize:"none",lineHeight:1.65,fontWeight:300}}/>
        </div>
        <button onClick={()=>setShowPicker(true)} style={{width:"100%",padding:"13px",background:"none",border:`1.5px dashed ${C.border}`,borderRadius:12,color:C.muted,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"border-color 0.1s",letterSpacing:0.1}}>
          + Add exercise
        </button>
      </div>
      {showPicker&&(
        <div className="sheet">
          <div className="sheet-in">
            <div className="sh"/>
            <div style={{padding:"14px 20px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${C.border}`}}>
              <span className="disp" style={{fontSize:17}}>Add exercise</span>
              <button className="bi" onClick={()=>setShowPicker(false)}>✕</button>
            </div>
            <div style={{padding:"10px 20px"}}><input className="inp" value={exSearch} onChange={e=>setExSearch(e.target.value)} placeholder="Search or add custom..." autoFocus/></div>
            <div style={{overflowY:"auto",padding:"0 20px 32px"}}>
              {!exSearch&&<div className="label" style={{padding:"8px 0 6px"}}>Hyrox Stations</div>}
              {HYROX_STATIONS.filter(e=>e.toLowerCase().includes(exSearch.toLowerCase())).map(name=>(
                <button key={`h-${name}`} onClick={()=>addEx(name,name==="Running"?"run":"hyrox")} style={{width:"100%",background:"none",border:"none",color:C.text,textAlign:"left",padding:"13px 0",fontSize:13,borderBottom:`1px solid ${C.border}`,cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span>{name} <span className="chip" style={{marginLeft:6,color:C.accent,borderColor:"rgba(245,158,11,0.16)"}}>Hyrox</span></span>
                  <span style={{color:C.accent,fontSize:18,lineHeight:1}}>+</span>
                </button>
              ))}
              {!exSearch&&<div className="label" style={{padding:"8px 0 6px"}}>Exercises</div>}
              {EXERCISES.filter(e=>e.toLowerCase().includes(exSearch.toLowerCase())).map(name=>(
                <button key={name} onClick={()=>addEx(name,"weights")} style={{width:"100%",background:"none",border:"none",color:C.text,textAlign:"left",padding:"13px 0",fontSize:13,borderBottom:`1px solid ${C.border}`,cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  {name}<span style={{color:C.accent,fontSize:18,lineHeight:1}}>+</span>
                </button>
              ))}
              {exSearch&&![...EXERCISES,...HYROX_STATIONS].includes(exSearch)&&(
                <button onClick={()=>addEx(exSearch,"weights")} style={{width:"100%",background:C.accentGlow,border:`1px solid rgba(245,158,11,0.2)`,color:C.accent,padding:"13px 16px",fontSize:13,borderRadius:12,cursor:"pointer",marginTop:10,fontWeight:600}}>
                  + Add "{exSearch}" as custom
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── PROGRESS TAB ──
function ProgressTab({workouts,prs}) {
  const [sel,setSel]=useState("");
  const exercises=[...new Set(workouts.flatMap(w=>w.exercises.map(e=>e.name)))].sort();
  const data=workouts.filter(w=>w.exercises.some(e=>e.name===sel)).map(w=>{
    const ex=w.exercises.find(e=>e.name===sel);
    return{date:new Date(w.date),max:ex.sets.reduce((b,s)=>Math.max(b,parseFloat(s.weight)||0),0)};
  }).sort((a,b)=>a.date-b.date).slice(-10);
  const peak=data.length?Math.max(...data.map(d=>d.max))*1.2:100;
  const W=340,H=145,pl=42,pr=14,pt=12,pb=26;
  const cW=W-pl-pr,cH=H-pt-pb;
  const pts=data.map((d,i)=>({x:pl+(data.length>1?(i/(data.length-1))*cW:cW/2),y:pt+cH-(d.max/peak)*cH,d}));
  const path=pts.length>1?pts.map((p,i)=>i===0?`M${p.x},${p.y}`:`C${(pts[i-1].x+p.x)/2},${pts[i-1].y} ${(pts[i-1].x+p.x)/2},${p.y} ${p.x},${p.y}`).join(""):"";
  const area=pts.length>1?`${path} L${pts[pts.length-1].x},${pt+cH} L${pts[0].x},${pt+cH} Z`:"";
  const improved=data.length>1&&data[data.length-1].max>data[0].max;
  const heatmap=getMuscleHeatmap(workouts);
  const maxHeat=Math.max(...Object.values(heatmap),1);
  const heatColor=(v)=>{const i=v/maxHeat;if(i===0)return"rgba(255,255,255,0.04)";if(i<0.3)return"rgba(245,158,11,0.15)";if(i<0.6)return"rgba(245,158,11,0.35)";if(i<0.9)return"rgba(245,158,11,0.6)";return"rgba(245,158,11,0.88)";};
  return(
    <div style={{paddingBottom:100}} className="fi">
      <div style={{padding:"56px 20px 20px"}}>
        <div className="disp" style={{fontSize:28,marginBottom:6}}>Progress</div>
        <div style={{fontSize:13,color:C.muted,fontWeight:300}}>{exercises.length>0?"Pick a lift and see how far you've come.":"Log some sessions and progress will appear here."}</div>
      </div>
      <div style={{padding:"0 20px"}}>
        {/* Muscle heatmap */}
        <div className="gc" style={{padding:18,marginBottom:16}}>
          <div className="label" style={{marginBottom:14}}>Weekly Muscle Volume</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
            {MUSCLE_GROUPS.map((m,i)=>(
              <div key={m} className="heat-cell" style={{background:heatColor(heatmap[m]||0),borderRadius:10,padding:"12px 10px",textAlign:"center",animationDelay:`${i*0.06}s`}}>
                <div className="mono" style={{fontSize:16,fontWeight:700,color:heatmap[m]>0?C.text:"rgba(255,255,255,0.18)"}}>{heatmap[m]||0}</div>
                <div style={{fontSize:9,color:heatmap[m]>0?"rgba(255,255,255,0.65)":"rgba(255,255,255,0.2)",marginTop:3,fontWeight:600,letterSpacing:0.5,textTransform:"uppercase"}}>{MUSCLE_LABELS[m]}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:10,fontSize:10,color:C.subtle,fontWeight:300,letterSpacing:0.2}}>Sets logged this week per muscle group. Resets every Sunday.</div>
        </div>

        {exercises.length>0&&(
          <>
            <select className="inp" value={sel} onChange={e=>setSel(e.target.value)} style={{marginBottom:12,color:sel?C.text:C.subtle}}>
              <option value="">Choose a lift...</option>
              {exercises.map(e=><option key={e} value={e}>{e}</option>)}
            </select>
            {sel&&prs[sel]&&(
              <div className="gc" style={{padding:14,marginBottom:12,borderColor:"rgba(245,158,11,0.12)",background:"rgba(245,158,11,0.025)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div className="label">All-time PR</div>
                <div className="mono" style={{fontSize:20,fontWeight:700,color:C.accent}}>{prs[sel]} <span style={{fontSize:11,color:C.muted,fontWeight:400}}>lbs</span></div>
              </div>
            )}
            {sel&&data.length>0&&(
              <div className="gc suf" style={{marginBottom:12,padding:18}}>
                <div style={{fontWeight:600,fontSize:14,marginBottom:2}}>{sel}</div>
                <div style={{fontSize:12,color:improved?C.accent:C.muted,marginBottom:14,fontWeight:300}}>{improved?`Up ${Math.round(data[data.length-1].max-data[0].max)} lbs from your first session.`:"Keep logging — trends will show up here."}</div>
                <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{overflow:"visible"}}>
                  <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.accent} stopOpacity="0.18"/><stop offset="100%" stopColor={C.accent} stopOpacity="0"/></linearGradient></defs>
                  {[0,0.33,0.66,1].map(t=>{const y=pt+cH*t;return(<g key={t}><line x1={pl} y1={y} x2={W-pr} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/><text x={pl-7} y={y+4} textAnchor="end" fill="rgba(255,255,255,0.22)" fontSize="9" fontFamily="JetBrains Mono">{Math.round(peak*(1-t))}</text></g>);})}
                  {area&&<path d={area} fill="url(#ag)"/>}
                  {path&&<path d={path} fill="none" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/>}
                  {pts.map((p,i)=>(<g key={i}><circle cx={p.x} cy={p.y} r="4" fill={C.accent} opacity="0.85"/><circle cx={p.x} cy={p.y} r="2" fill="#090909"/><text x={p.x} y={pt+cH+18} textAnchor="middle" fill="rgba(255,255,255,0.22)" fontSize="8" fontFamily="JetBrains Mono">{`${p.d.date.getMonth()+1}/${p.d.date.getDate()}`}</text></g>))}
                </svg>
                <div style={{display:"flex",gap:8,marginTop:12}}>
                  {[{l:"Best",v:`${Math.max(...data.map(d=>d.max))} lbs`,a:true},{l:"Sessions",v:data.length},{l:"Gained",v:data.length>1?`+${Math.round(data[data.length-1].max-data[0].max)} lbs`:"—",a:true}].map(({l,v,a})=>(
                    <div key={l} className="gs" style={{flex:1,textAlign:"center",padding:11}}>
                      <div className="mono" style={{fontSize:15,fontWeight:700,color:a?C.accent:C.text}}>{v}</div>
                      <div className="label" style={{marginTop:3}}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {sel&&data.length===0&&<div className="gc" style={{textAlign:"center",padding:26,color:C.muted,fontSize:13,fontWeight:300}}>No sessions logged for this lift yet.</div>}
          </>
        )}
      </div>
    </div>
  );
}

// ── CALENDAR TAB ──
function CalendarTab({workouts}) {
  const today=new Date();
  const [month,setMonth]=useState(today.getMonth());
  const [year,setYear]=useState(today.getFullYear());
  const [sel,setSel]=useState(null);
  const wDates=new Set(workouts.map(w=>{const d=new Date(w.date);return`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;}));
  const first=new Date(year,month,1).getDay();
  const dim=new Date(year,month+1,0).getDate();
  const cells=Array(first).fill(null).concat(Array.from({length:dim},(_,i)=>i+1));
  const prev=()=>month===0?(setMonth(11),setYear(y=>y-1)):setMonth(m=>m-1);
  const next=()=>month===11?(setMonth(0),setYear(y=>y+1)):setMonth(m=>m+1);
  const dayW=sel?workouts.filter(w=>{const d=new Date(w.date);return d.getFullYear()===year&&d.getMonth()===month&&d.getDate()===sel;}):[];
  const mW=workouts.filter(w=>{const d=new Date(w.date);return d.getMonth()===month&&d.getFullYear()===year;});
  const streak=calcStreak(workouts);
  return(
    <div style={{paddingBottom:100}} className="fi">
      <div style={{padding:"56px 20px 20px"}}>
        <div className="disp" style={{fontSize:28,marginBottom:6}}>Calendar</div>
        <div style={{fontSize:13,color:C.muted,fontWeight:300}}>{mW.length===0?"No sessions this month yet.":mW.length===1?"One session this month — let's build on it.":`${mW.length} sessions this month. Solid work.`}</div>
      </div>
      <div style={{padding:"0 20px"}}>
        <div style={{display:"flex",gap:8,marginBottom:14}}>
          {[{l:"Sessions",v:mW.length,a:true},{l:"Sets",v:mW.reduce((a,w)=>a+w.exercises.reduce((b,e)=>b+e.sets.length,0),0)},{l:"Streak",v:`${streak}d`,a:streak>1}].map(({l,v,a})=>(
            <div key={l} className="gs" style={{flex:1,textAlign:"center",padding:12}}>
              <div className="mono" style={{fontSize:18,fontWeight:700,color:a?C.accent:C.text}}>{v}</div>
              <div className="label" style={{marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
        <div className="gc" style={{marginBottom:14,padding:18}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <button onClick={prev} style={{background:"none",border:"none",color:C.text,fontSize:18,cursor:"pointer",padding:"4px 8px"}}>‹</button>
            <span className="disp" style={{fontSize:15}}>{MONTHS[month]} {year}</span>
            <button onClick={next} style={{background:"none",border:"none",color:C.text,fontSize:18,cursor:"pointer",padding:"4px 8px"}}>›</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:6}}>
            {DAYS_S.map(d=><div key={d} className="label" style={{textAlign:"center",padding:"2px 0",fontSize:8}}>{d}</div>)}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
            {cells.map((day,i)=>{
              if(!day)return<div key={i}/>;
              const k=`${year}-${month}-${day}`;
              const hasW=wDates.has(k);
              const isT=day===today.getDate()&&month===today.getMonth()&&year===today.getFullYear();
              const isSel=day===sel;
              return(
                <button key={i} onClick={()=>setSel(day===sel?null:day)} style={{aspectRatio:"1/1",borderRadius:9,border:"none",cursor:"pointer",background:isSel?C.accent:isT?"rgba(245,158,11,0.11)":"none",color:isSel?"#000":isT?C.accent:C.text,fontWeight:isSel||isT?700:300,fontSize:12,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.1s",fontFamily:"'JetBrains Mono',monospace"}}>
                  {day}
                  {hasW&&!isSel&&<span style={{position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:3,height:3,borderRadius:"50%",background:C.accent}}/>}
                </button>
              );
            })}
          </div>
        </div>
        {sel&&(
          <div className="suf">
            <div className="label" style={{marginBottom:10}}>{MONTHS[month]} {sel}</div>
            {dayW.length===0?<div className="gc" style={{textAlign:"center",padding:24,color:C.muted,fontSize:13,fontWeight:300}}>Rest day. Recovery is training too.</div>:dayW.map(w=>(
              <div key={w.id} className="gc" style={{marginBottom:10,padding:16}}>
                <div style={{fontWeight:600,fontSize:14,marginBottom:10}}>{w.name}</div>
                {w.exercises.map(e=>(
                  <div key={e.id} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`,fontSize:12}}>
                    <span style={{color:C.muted,fontWeight:300}}>{e.name}</span>
                    <span className="mono" style={{fontWeight:600,fontSize:11}}>{e.sets.length} sets</span>
                  </div>
                ))}
                {w.note&&<div style={{marginTop:10,fontSize:12,color:C.muted,fontWeight:300,lineHeight:1.65,paddingTop:10,borderTop:`1px solid ${C.border}`}}>{w.note}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── ROOT ──
export default function App() {
  const {workouts,addWorkout,profile,saveProfile,program,saveProgram,prs,checkAndUpdatePR}=useStore();
  const [tab,setTab]=useState("log");
  const [showOB,setShowOB]=useState(!profile);
  const [showReset,setShowReset]=useState(false);
  const handleOB=(prof,prog)=>{saveProfile(prof);saveProgram(prog);setShowOB(false);setTab("program");};
  const handleReset=()=>{setShowReset(false);setShowOB(true);};
  const tabs=[{id:"log",l:"Log"},{id:"program",l:"Plan"},{id:"progress",l:"Progress"},{id:"calendar",l:"Calendar"}];
  if(showOB) return(<><style>{css}</style><div className="grain"/><div style={{background:C.bg,minHeight:"100vh",maxWidth:430,margin:"0 auto"}}><Onboarding onComplete={handleOB}/></div></>);
  return(
    <>
      <style>{css}</style>
      <div className="grain"/>
      <div style={{background:C.bg,minHeight:"100vh",maxWidth:430,margin:"0 auto",position:"relative"}}>
        {tab==="log"&&<LogTab workouts={workouts} addWorkout={addWorkout} program={program} checkAndUpdatePR={checkAndUpdatePR} prs={prs}/>}
        {tab==="program"&&<ProgramTab program={program} onRequestReset={()=>setShowReset(true)}/>}
        {tab==="progress"&&<ProgressTab workouts={workouts} prs={prs}/>}
        {tab==="calendar"&&<CalendarTab workouts={workouts}/>}
        {showReset&&(
          <div className="sheet" onClick={()=>setShowReset(false)}>
            <div className="sheet-in" onClick={e=>e.stopPropagation()}>
              <div className="sh"/>
              <div style={{padding:"28px 24px 32px",textAlign:"center"}}>
                <div className="disp" style={{fontSize:20,marginBottom:10}}>Start fresh?</div>
                <p style={{color:C.muted,fontSize:13,fontWeight:300,lineHeight:1.85,marginBottom:28}}>This will take you back through the questionnaire and generate a new program. Your workout history stays intact.</p>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  <button className="btn bp" onClick={handleReset} style={{width:"100%",padding:"14px",fontSize:14}}>Yes, build a new program</button>
                  <button className="btn bg" onClick={()=>setShowReset(false)} style={{width:"100%",padding:"14px",fontSize:14}}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}
        <nav className="nav">
          {tabs.map(t=>(
            <button key={t.id} className={`nb${tab===t.id?" on":""}`} onClick={()=>setTab(t.id)}>
              <span className="nl">{t.l}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}