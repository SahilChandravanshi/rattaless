import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, Brain, CalendarDays, Check,
  CheckCircle2, ChevronDown, CircleHelp, Clock3, Download, Flame, Heart,
  Home, Layers3, ListChecks, Moon, Plus, RotateCcw, Settings2, Sparkles,
  Sun, Target, Timer, Trophy, Upload, X, Zap, Menu, ChartNoAxesCombined
} from "lucide-react";
import "./style.css";

const MATH_TOPICS = [
  {id:"squares",name:"Squares",total:32,unit:"values",sample:"17² = 289"},
  {id:"cubes",name:"Cubes",total:25,unit:"values",sample:"8³ = 512"},
  {id:"tables",name:"Multiplication tables",total:25,unit:"tables",sample:"17 × 8 = 136"},
  {id:"fractions",name:"Fraction–percentage",total:25,unit:"base fractions",sample:"1/8 = 12½%"},
  {id:"logs",name:"Logarithms",total:10,unit:"base values",sample:"log₁₀(100) = 2"},
  {id:"roots",name:"Square & cube roots",total:10,unit:"base values",sample:"√81 = 9"},
  {id:"triplets",name:"Pythagorean triplets",total:12,unit:"sets",sample:"3, 4, 5"},
  {id:"essentials",name:"Other essentials",total:20,unit:"sets",sample:"Divisibility, powers, reciprocals"}
];
const VOCAB_DECKS = [
  {id:"roots",name:"Word roots",count:12},
  {id:"wpme",name:"Word Power Made Easy",count:47},
  {id:"prefixes",name:"Prefixes & suffixes",count:10},
  {id:"synonyms",name:"Synonyms & antonyms",count:10},
  {id:"custom",name:"Custom word bank",count:0}
];

const WPME_PARTS = [
 {id:"part1",title:"Part One · Getting Off to a Good Start",chapters:[
  {no:1,title:"How to Test Your Present Vocabulary",sessions:[],intro:true},
  {no:2,title:"How to Start Building Your Vocabulary",sessions:[],intro:true},
  {no:3,title:"How to Talk About Personality Types",sessions:[1,2,3]},
  {no:4,title:"How to Talk About Doctors",sessions:[4,5,6]},
  {no:5,title:"How to Talk About Various Practitioners",sessions:[7,8,9,10]},
  {no:6,title:"How to Talk About Science and Scientists",sessions:[11,12,13]},
  {no:7,title:"How to Talk About Liars and Lying",sessions:[14,15,16,17]},
  {no:8,title:"How to Check Your Progress · Comprehensive Test I",sessions:[18],test:true}
 ]},
 {id:"part2",title:"Part Two · Gaining Increased Momentum",chapters:[
  {no:9,title:"How to Talk About Actions",sessions:[19,20,21,22,23]},
  {no:10,title:"How to Talk About Various Speech Habits",sessions:[24,25,26,27]},
  {no:11,title:"How to Insult Your Enemies",sessions:[28,29,30,31]},
  {no:12,title:"How to Flatter Your Friends",sessions:[32,33,34,35,36,37]},
  {no:13,title:"How to Check Your Progress · Comprehensive Test II",sessions:[38],test:true}
 ]},
 {id:"part3",title:"Part Three · Finishing with a Feeling of Complete Success",chapters:[
  {no:14,title:"How to Talk About Common Phenomena and Occurrences",sessions:[39,40,41]},
  {no:15,title:"How to Talk About What Goes On",sessions:[42,43,44]},
  {no:16,title:"How to Talk About a Variety of Personal Characteristics",sessions:[45,46]},
  {no:17,title:"How to Check Your Progress · Comprehensive Test III",sessions:[47],test:true},
  {no:18,title:"How to Check Your Standing as an Amateur Etymologist",sessions:[],intro:true},
  {no:19,title:"How to Keep Building Your Vocabulary",sessions:[],intro:true}
 ]}
];

const ROOTS = [
  ["bene","good, well","benevolent","Well-meaning or kindly","The benevolent donor funded a library."],
  ["mal","bad, ill","malicious","Intending to cause harm","The malicious rumour spread quickly."],
  ["aud","hear","audible","Able to be heard","The announcement was barely audible."],
  ["bio","life","biography","An account of someone's life","She read a biography of the scientist."],
  ["chron","time","chronological","Arranged in time order","Put the events in chronological order."],
  ["dict","say, speak","dictate","To say words for someone to write","The manager dictated a short note."],
  ["geo","earth","geography","The study of Earth's places and features","Geography explains landscapes and people."],
  ["graph","write, record","autograph","A person's handwritten signature","The player signed an autograph."],
  ["ject","throw","eject","To force or throw out","The device can eject the disc."],
  ["micro","small","microscope","An instrument for viewing tiny objects","Use a microscope to view the cells."],
  ["port","carry","transport","To carry people or goods from place to place","Trucks transport goods across the country."],
  ["scrib / script","write","manuscript","A text written by hand or prepared for publication","The author completed the manuscript."]
];
const WORDS = [
  ["abate","to become less intense or widespread","The storm began to abate by evening.","verb"],
  ["adamant","refusing to be persuaded; firm","She was adamant about checking the facts.","adjective"],
  ["alleviate","to make a problem or suffering less severe","The new policy may alleviate the burden.","verb"],
  ["benevolent","well-meaning and kindly","A benevolent stranger helped the family.","adjective"],
  ["candid","truthful and straightforward","He gave a candid assessment.","adjective"],
  ["coherent","logical and consistent","Present a coherent argument.","adjective"],
  ["diligent","showing careful and persistent effort","Diligent revision builds lasting recall.","adjective"],
  ["eloquent","fluent or persuasive in speaking or writing","Her eloquent answer impressed the panel.","adjective"],
  ["frugal","careful about spending money or resources","A frugal plan avoids unnecessary costs.","adjective"],
  ["impartial","treating all sides fairly","An impartial judge considers the evidence.","adjective"],
  ["lucid","clear and easy to understand","The teacher gave a lucid explanation.","adjective"],
  ["prudent","acting with care and good judgment","It is prudent to verify the source.","adjective"]
];
const fractionRows = [
  ["1/1","100%","100"],["1/2","50%","50"],["1/3","33.333…%","33⅓%"],["1/4","25%","25"],
  ["1/5","20%","20"],["1/6","16.666…%","16⅔%"],["1/7","14.285714…%","14 2/7%"],
  ["1/8","12.5%","12½%"],["1/9","11.111…%","11 1/9%"],["1/10","10%","10"],
  ["1/11","9.0909…%","9 1/11%"],["1/12","8.333…%","8⅓%"],["1/13","7.692307…%","7 9/13%"],
  ["1/14","7.142857…%","7 1/7%"],["1/15","6.666…%","6⅔%"],["1/16","6.25%","6¼%"],
  ["1/17","5.882352…%","5 15/17%"],["1/18","5.555…%","5 5/9%"],["1/19","5.263157…%","5 5/19%"],
  ["1/20","5%","5"],["1/21","4.7619…%","4 16/21%"],["1/22","4.5454…%","4 6/11%"],
  ["1/23","4.347826…%","4 8/23%"],["1/24","4.1666…%","4 1/6%"],["1/25","4%","4"]
];
const squares = Array.from({length:32},(_,i)=>({id:`s${i+1}`,topic:"squares",prompt:`${i+1}²`,answer:String((i+1)**2),detail:`${i+1} × ${i+1}`}));
const cubes = Array.from({length:25},(_,i)=>({id:`c${i+1}`,topic:"cubes",prompt:`${i+1}³`,answer:String((i+1)**3),detail:`${i+1} × ${i+1} × ${i+1}`}));
const tables = Array.from({length:25},(_,i)=>Array.from({length:20},(_,j)=>({id:`t${i+1}-${j+1}`,topic:"tables",rangeIndex:i+1,prompt:`${i+1} × ${j+1}`,answer:String((i+1)*(j+1)),detail:`${i+1} times table`}))).flat();
const logs = Array.from({length:10},(_,i)=>({id:`l${i+1}`,topic:"logs",rangeIndex:i+1,prompt:`log₁₀(${10**i})`,answer:String(i),detail:`10${i===0?"⁰":`^${i}`} = ${10**i}`})); 
const roots = Array.from({length:10},(_,i)=>({id:`rt${i+1}`,topic:"roots",rangeIndex:i+1,prompt:`√${i+1}`,answer:Number.isInteger(Math.sqrt(i+1))?String(Math.sqrt(i+1)):Math.sqrt(i+1).toFixed(3),detail:`Square root of ${i+1}; approximate to 3 decimal places when needed.`}));
const tripletValues = [[3,4,5],[5,12,13],[6,8,10],[7,24,25],[8,15,17],[9,12,15],[9,40,41],[12,16,20],[12,35,37],[20,21,29],[20,48,52],[28,45,53]];
const triplets = tripletValues.map((v,i)=>({id:`tr${i+1}`,topic:"triplets",rangeIndex:i+1,prompt:`Complete the Pythagorean triplet: ${v[0]}, ${v[1]}, ?`,answer:String(v[2]),detail:`${v[0]}² + ${v[1]}² = ${v[2]}²`}));
const essentials = [{prompt:"Smallest prime number?",answer:"2"},{prompt:"How many factors does a prime number have?",answer:"2"},{prompt:"Divisibility by 3: what must the digit sum be divisible by?",answer:"3"},{prompt:"2⁵ = ?",answer:"32"},{prompt:"5³ = ?",answer:"125"}].map((q,i)=>({...q,id:`e${i+1}`,topic:"essentials",rangeIndex:i+1,detail:"Core arithmetic fact"}));
const fractions = fractionRows.map((r,i)=>({id:`f${i+1}`,topic:"fractions",prompt:`${r[0]} as a percentage`,answer:r[2],display:r[1],detail:`${r[0]} = ${r[1]} = ${r[2]}`}));
const mathQuestions = [
 ...squares.map((q,i)=>({...q,rangeIndex:i+1})),
 ...cubes.map((q,i)=>({...q,rangeIndex:i+1})),
 ...tables,...fractions.map((q,i)=>({...q,rangeIndex:i+1})),
 ...logs,...roots,...triplets,...essentials
];
const vocabQuestions = [
  ...ROOTS.map((r,i)=>({id:`r${i}`,topic:"vocab-roots",prompt:`What does “${r[0]}” mean?`,answer:r[1],detail:`${r[2]} — ${r[3]}`})),
  ...WORDS.map((w,i)=>({id:`w${i}`,topic:"vocab-words",prompt:`Define “${w[0]}”`,answer:w[1],detail:w[2]}))
];
const DEFAULT = {theme:"light", onboarded:false, goals:{minutes:15,questions:20,deadline:"",baseline:"quick"}, memorized:{squares:20,cubes:10,tables:15,fractions:10,logs:5,roots:5,triplets:3,essentials:5}, memorizedFrom:{squares:1,cubes:1,tables:1,fractions:1,logs:1,roots:1,triplets:1,essentials:1}, individual:{}, vocabLearned:{roots:4,wpme:4,prefixes:0,synonyms:0,custom:0}, selector:{source:"all",math:Object.keys(Object.fromEntries(MATH_TOPICS.map(x=>[x.id,true]))),vocab:VOCAB_DECKS.map(x=>x.id)}, session:{}, history:[], mistakes:[], mastery:{}, streak:0};
function load(){try{return {...DEFAULT,...JSON.parse(localStorage.getItem("rattaless-v1")||"{}")}}catch{return DEFAULT}}
function App(){
 const [data,setData]=useState(load);
 const [page,setPage]=useState(data.onboarded?"Dashboard":"Onboarding");
 const [menu,setMenu]=useState(false),[selectorOpen,setSelectorOpen]=useState(false);
 const [session,setSession]=useState(null),[answer,setAnswer]=useState(""),[feedback,setFeedback]=useState(null),[showAnswer,setShowAnswer]=useState(false);
 const [query,setQuery]=useState(""),[learnTopic,setLearnTopic]=useState("squares"),[onStep,setOnStep]=useState(0),[openWpmeParts,setOpenWpmeParts]=useState(["part1"]);
 const [testCount,setTestCount]=useState(10),[sessionMode,setSessionMode]=useState("revision");
 useEffect(()=>{localStorage.setItem("rattaless-v1",JSON.stringify(data));document.documentElement.setAttribute("data-theme",data.theme)},[data]);
 const update=(patch)=>setData(d=>({...d,...patch}));
 const selectedMath=data.selector.math||MATH_TOPICS.map(x=>x.id), selectedVocab=data.selector.vocab||VOCAB_DECKS.map(x=>x.id);
 const visibleMathTopics=data.selector.source!=="vocab"?MATH_TOPICS.filter(t=>selectedMath.includes(t.id)):[];
 const visibleVocabDecks=data.selector.source!=="maths"?VOCAB_DECKS.filter(t=>selectedVocab.includes(t.id)):[];
 const learnShowsVocab=data.selector.source==="vocab"||(data.selector.source==="all"&&learnTopic==="vocab");
 const rangeStart=(id)=>Math.max(1,data.memorizedFrom?.[id]||1);
 const rangeEnd=(id)=>data.memorized[id]||0;
 const allPool=useMemo(()=>{
   let pool=[];
   if(data.selector.source!=="vocab") pool.push(...mathQuestions.filter(q=>selectedMath.includes(q.topic) && (q.rangeIndex||Number(q.id.slice(1))) >= rangeStart(q.topic) && (q.rangeIndex||Number(q.id.slice(1))) <= rangeEnd(q.topic)));
   if(data.selector.source!=="maths") pool.push(...vocabQuestions.filter(q=>q.topic==="vocab-roots" && selectedVocab.includes("roots") && Number(q.id.slice(1)) < (data.vocabLearned.roots||0)));
   return pool;
 },[data]);
 const changeSelector=(fn)=>update({selector:fn(data.selector)});
 const openSession=(mode="revision",customPool=null)=>{
   const allowedIds=new Set(allPool.map(q=>q.id));
   const pool=customPool?customPool.filter(q=>allowedIds.has(q.id)):allPool;
   if(!pool.length){alert("No eligible memorized content in this selection yet. Update your memorized ranges or choose another source.");return}
   let items=[...pool].sort(()=>Math.random()-.5).slice(0,Math.min(testCount,pool.length));
   setSession({mode,items,index:0,correct:0,started:Date.now(),results:[]});setAnswer("");setFeedback(null);setShowAnswer(false);setPage("Session");
 };
 const current=session?.items[session.index];
 const submit=()=>{
   if(!current||!answer.trim())return;
   const ok=answer.trim().toLowerCase()===current.answer.toLowerCase();
   setFeedback({ok,expected:current.answer,detail:current.detail});
   if(!ok) update({mistakes:[...data.mistakes,{...current,when:Date.now()}]});
 };
 const next=()=>{
   const result={id:current.id,ok:feedback?.ok,seconds:Math.round((Date.now()-session.started)/1000)};
   const results=[...session.results,result];
   if(session.index===session.items.length-1){
     const correct=session.correct+(feedback?.ok?1:0);
     update({history:[...data.history,{date:new Date().toISOString(),mode:session.mode,total:session.items.length,correct,itemIds:session.items.map(x=>x.id),results}],mastery:{...data.mastery,...Object.fromEntries(results.map(r=>[r.id,(data.mastery[r.id]||0)+(r.ok?1:0)]))}});
     setSession({...session,results,correct,done:true});setPage("Session complete");
   }else{setSession({...session,results,index:session.index+1,correct:session.correct+(feedback?.ok?1:0)});setAnswer("");setFeedback(null);setShowAnswer(false)}
 };
 const startFromSelection=()=>{setSelectorOpen(false);openSession(sessionMode)};
 const nav=[["Dashboard",Home],["Learn",BookOpen],["Practice",Zap],["Revision",CalendarDays],["Analytics",ChartNoAxesCombined],["Support",Heart]];
 const pageTitle=page==="Session"?"Practice session":page==="Session complete"?"Session complete":page;
 const pct=(n,t)=>Math.round((n/t)*100);
 const setRange=(id,v)=>update({memorized:{...data.memorized,[id]:Number(v)}});
 const setRangeStart=(id,v)=>update({memorizedFrom:{...(data.memorizedFrom||{}),[id]:Number(v)}});
 const exportData=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="rattaless-backup.json";a.click();URL.revokeObjectURL(a.href)};
 const importData=(e)=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{update(JSON.parse(r.result))}catch{alert("Invalid backup file")}};r.readAsText(f)};
 const eligibleIds=new Set(allPool.map(q=>q.id));
 const visibleMistakes=data.mistakes.filter(q=>eligibleIds.has(q.id));
 const visibleMastery=Object.entries(data.mastery).filter(([id])=>eligibleIds.has(id));
 const visibleHistory=data.history.filter(h=>h.itemIds?h.itemIds.some(id=>eligibleIds.has(id)):(data.selector.source==="all"&&selectedMath.length===MATH_TOPICS.length&&selectedVocab.length===VOCAB_DECKS.length&&MATH_TOPICS.every(t=>rangeStart(t.id)===1&&rangeEnd(t.id)===t.total)));
 const visibleResults=data.history.flatMap(h=>(h.results||[]).filter(r=>eligibleIds.has(r.id)));
 const eligibleCount=allPool.length;
 return <div className="app-shell">
  <aside className={`sidebar ${menu?"open":""}`}>
   <div className="brand"><div className="brand-mark">R</div><div><b>Rattaless</b><small>0% Ratta. 100% Recall.</small></div></div>
   <div className="nav-label">WORKSPACE</div>
   {nav.map(([n,I])=><button key={n} className={`nav-item ${page===n?"active":""}`} onClick={()=>{setPage(n);setMenu(false)}}><I size={18}/><span>{n}</span>{n==="Revision"&&<i className="nav-dot"/>}</button>)}
   <div className="sidebar-bottom">
    <div className="mini-goal"><div className="mini-goal-head"><Target size={16}/> Daily goal</div><b>{data.goals.minutes} min</b><small>{data.goals.questions} questions / day</small></div>
    <button className="nav-item" onClick={()=>setPage("Settings")}><Settings2 size={18}/> Settings</button>
   </div>
  </aside>
  <main className="main-area">
   <header className="topbar">
    <button className="icon-btn mobile-menu" onClick={()=>setMenu(!menu)}><Menu/></button>
    
    <div className="top-actions">
      <button className="selector-trigger" onClick={()=>setSelectorOpen(!selectorOpen)}><Layers3 size={16}/><span>{data.selector.source==="all"?"All content":data.selector.source==="maths"?"Mathematics":"Vocabulary"}</span><ChevronDown size={15}/></button>
      <button className="icon-btn" aria-label="Toggle theme" onClick={()=>update({theme:data.theme==="light"?"dark":"light"})}>{data.theme==="light"?<Moon size={18}/>:<Sun size={18}/>}</button>
    </div>
   </header>
   {selectorOpen&&<div className="selector-popover">
    <div className="popover-head"><b>Content selector</b><button className="icon-btn" onClick={()=>setSelectorOpen(false)}><X size={16}/></button></div>
    <div className="segmented"><button className={data.selector.source==="all"?"chosen":""} onClick={()=>changeSelector(s=>({...s,source:"all"}))}>All</button><button className={data.selector.source==="maths"?"chosen":""} onClick={()=>changeSelector(s=>({...s,source:"maths"}))}>Maths</button><button className={data.selector.source==="vocab"?"chosen":""} onClick={()=>changeSelector(s=>({...s,source:"vocab"}))}>Vocabulary</button></div>
    {data.selector.source!=="vocab"&&<div className="selector-group"><b>Maths topics</b>{MATH_TOPICS.map(t=><label className="check-row" key={t.id}><input type="checkbox" checked={selectedMath.includes(t.id)} onChange={e=>changeSelector(s=>({...s,math:e.target.checked?[...s.math,t.id]:s.math.filter(x=>x!==t.id)}))}/>{t.name}</label>)}</div>}
    {data.selector.source!=="maths"&&<div className="selector-group"><b>Vocabulary decks</b>{VOCAB_DECKS.map(t=><label className="check-row" key={t.id}><input type="checkbox" checked={selectedVocab.includes(t.id)} onChange={e=>changeSelector(s=>({...s,vocab:e.target.checked?[...s.vocab,t.id]:s.vocab.filter(x=>x!==t.id)}))}/>{t.name}</label>)}</div>}
    <small className="muted">This selection applies everywhere: dashboard, library, analytics, practice, flashcards and revision.</small>
   </div>}
   <div className="content">
    {page==="Onboarding"&&<section className="onboarding card"><div className="eyebrow"><Sparkles size={15}/> YOUR PERSONAL LEARNING SPACE</div><h1>{onStep===0?"Build your daily learning habit.":onStep===1?"Choose what you want to learn.":"Set a goal you can sustain."}</h1><p className="muted">{onStep===0?"Start with a quick baseline or set your known ranges manually.":onStep===1?"Pick the maths topics and vocabulary decks to include.": "A small, consistent target beats an unrealistic plan."}</p><div className="stepper"><span className={onStep>=0?"done":""}/><span className={onStep>=1?"done":""}/><span className={onStep>=2?"done":""}/></div>
      {onStep===0?<><div className="choice-grid"><button className={`choice ${data.goals.baseline==="quick"?"selected":""}`} onClick={()=>update({goals:{...data.goals,baseline:"quick"}})}><Brain/><b>Quick baseline</b><small>Take a short diagnostic after setup.</small></button><button className={`choice ${data.goals.baseline==="manual"?"selected":""}`} onClick={()=>update({goals:{...data.goals,baseline:"manual"}})}><ListChecks/><b>Set manually</b><small>Mark the ranges you already know.</small></button></div><div className="field"><label>Daily study time</label><select value={data.goals.minutes} onChange={e=>update({goals:{...data.goals,minutes:+e.target.value}})}><option value="10">10 minutes</option><option value="15">15 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option></select></div></>:null}
      {onStep===1?<div className="onboard-lists"><div><b>Mathematics</b>{MATH_TOPICS.map(t=><label className="check-row"><input type="checkbox" checked={selectedMath.includes(t.id)} onChange={e=>changeSelector(s=>({...s,math:e.target.checked?[...s.math,t.id]:s.math.filter(x=>x!==t.id)}))}/>{t.name}</label>)}</div><div><b>Vocabulary</b>{VOCAB_DECKS.map(t=><label className="check-row"><input type="checkbox" checked={selectedVocab.includes(t.id)} onChange={e=>changeSelector(s=>({...s,vocab:e.target.checked?[...s.vocab,t.id]:s.vocab.filter(x=>x!==t.id)}))}/>{t.name}</label>)}</div></div>:null}
      {onStep===2?<><div className="field"><label>Daily question target</label><select value={data.goals.questions} onChange={e=>update({goals:{...data.goals,questions:+e.target.value}})}><option value="10">10 questions</option><option value="20">20 questions</option><option value="30">30 questions</option><option value="50">50 questions</option></select></div><div className="field"><label>Target completion / exam date (optional)</label><input type="date" value={data.goals.deadline} onChange={e=>update({goals:{...data.goals,deadline:e.target.value}})}/></div></>:null}
      <div className="onboard-actions">{onStep>0&&<button className="btn secondary" onClick={()=>setOnStep(onStep-1)}>Back</button>}<button className="btn primary" onClick={()=>{if(onStep<2)setOnStep(onStep+1);else{update({onboarded:true});setPage("Dashboard")}}}>{onStep===2?"Create my plan":"Continue"}<ArrowRight size={16}/></button></div>
    </section>}
    {page==="Dashboard"&&<><div className="page-heading"><div><div className="eyebrow">THURSDAY, YOUR LEARNING SPACE</div><h1>Good morning. Ready to recall?</h1><p className="muted">A little practice today makes tomorrow's recall easier.</p></div><button className="btn primary" onClick={()=>{setSessionMode("daily");openSession("daily")}}><Zap size={16}/> Start daily revision</button></div><div className="stats-grid"><Stat icon={Target} label="Daily target" value={`${data.goals.questions} Qs`} sub={`${data.goals.minutes} min planned`}/><Stat icon={Layers3} label="Eligible items" value={eligibleCount} sub="From selected content"/><Stat icon={Flame} label="Study streak" value={`${data.streak||0} days`} sub="Keep showing up"/><Stat icon={Trophy} label="Sessions done" value={visibleHistory.length} sub="In selected content"/></div><div className="dashboard-grid"><div className="card panel"><div className="panel-title"><div><h2>Your learning library</h2><p className="muted">Track what you have memorized.</p></div><button className="text-btn" onClick={()=>setPage("Learn")}>Manage <ArrowRight size={14}/></button></div>{visibleMathTopics.map(t=><div className="progress-row" key={t.id}><div className="progress-info"><b>{t.name}</b><span>{data.memorized[t.id]||0} / {t.total} {t.unit}</span></div><div className="progress-track"><i style={{width:`${pct(data.memorized[t.id]||0,t.total)}%`}}/></div></div>)}{visibleVocabDecks.filter(t=>t.id!=="wpme").map(t=><div className="progress-row" key={t.id}><div className="progress-info"><b>{t.name}</b><span>{data.vocabLearned[t.id]||0} / {t.count}</span></div><div className="progress-track"><i style={{width:`${pct(data.vocabLearned[t.id]||0,t.count||1)}%`}}/></div></div>)}{visibleVocabDecks.some(t=>t.id==="wpme")&&<div className="progress-row"><div className="progress-info"><b>Word Power Made Easy · Sessions</b><span>{(data.wpmeSessions||[]).length} / 47 learned</span></div><div className="progress-track"><i style={{width:`${pct((data.wpmeSessions||[]).length,47)}%`}}/></div></div>}{!visibleMathTopics.length&&!visibleVocabDecks.length&&<p className="muted">No content selected. Open the content selector to choose topics or decks.</p>}<button className="btn secondary full" onClick={()=>setPage("Learn")}>Update memorized ranges</button></div><div className="right-stack"><div className="card panel goal-panel"><div className="panel-title"><h2>Today's focus</h2><CalendarDays size={18}/></div><div className="goal-number">{data.goals.minutes}<small> min</small></div><p className="muted">Your daily study target</p><button className="btn primary full" onClick={()=>openSession("revision")}>Start a revision session</button></div><div className="card panel"><h2>Quick practice</h2><p className="muted">Choose a focused activity.</p><button className="quick-link" onClick={()=>setPage("Practice")}><Zap/> Practice test <ArrowRight/></button><button className="quick-link" onClick={()=>setPage("Revision")}><RotateCcw/> Due revisions <ArrowRight/></button><button className="quick-link" onClick={()=>setPage("Learn")}><BookOpen/> Learn & memorize <ArrowRight/></button></div></div></div></>}
    {page==="Learn"&&<><div className="page-heading"><div><div className="eyebrow">LEARN AT YOUR PACE</div><h1>Learning library</h1><p className="muted">Only items inside your memorized range enter practice and revision.</p></div></div>{data.selector.source==="all"&&<div className="tabs"><button className={learnTopic!=="vocab"?"active":""} onClick={()=>setLearnTopic("squares")}>Mathematics</button><button className={learnTopic==="vocab"?"active":""} onClick={()=>setLearnTopic("vocab")}>Vocabulary</button></div>}{!learnShowsVocab?<div className="topic-grid">{visibleMathTopics.map(t=><div className="card topic-card" key={t.id}><div className="topic-icon"><BookOpen/></div><h3>{t.name}</h3><p className="muted">{t.sample}</p><div className="range-line"><b>Memorized range</b><strong>{rangeEnd(t.id)>0?`${rangeStart(t.id)} – ${rangeEnd(t.id)}`:"Not started"} / {t.total}</strong></div><div className="dual-range"><div className="dual-track"><i style={{left:`${((rangeStart(t.id)-1)/(t.total-1))*100}%`,right:`${100-((Math.max(rangeStart(t.id),rangeEnd(t.id))-1)/(t.total-1))*100}%`}}/></div><input aria-label={`${t.name} starting value`} type="range" min="1" max={Math.max(1,rangeEnd(t.id)||t.total)} value={Math.min(rangeStart(t.id),Math.max(1,rangeEnd(t.id)||t.total))} onChange={e=>setRangeStart(t.id,e.target.value)}/><input aria-label={`${t.name} ending value`} type="range" min={Math.min(rangeStart(t.id),t.total)} max={t.total} value={Math.max(rangeStart(t.id),rangeEnd(t.id))} onChange={e=>setRange(t.id,e.target.value)}/></div><div className="range-foot"><span>Start: {rangeStart(t.id)}</span><span>End: {rangeEnd(t.id)>0?rangeEnd(t.id):"—"} / {t.total}</span></div><button className="btn secondary full" onClick={()=>{setSessionMode("practice");const pool=mathQuestions.filter(q=>q.topic===t.id&&(q.rangeIndex||Number(q.id.slice(1)))>=rangeStart(t.id)&&(q.rangeIndex||Number(q.id.slice(1)))<=rangeEnd(t.id));openSession("topic",pool)}}>Practise this topic</button></div>)}</div>:<><div className="topic-grid">{visibleVocabDecks.filter(d=>d.id!=="wpme").map(d=><div className="card topic-card" key={d.id}><div className="topic-icon"><BookOpen/></div><h3>{d.name}</h3><p className="muted">{d.count||"Add your own"} items in starter library</p><div className="range-line"><b>Learned items</b><strong>{data.vocabLearned[d.id]||0} / {d.count}</strong></div><input type="range" min="0" max={d.count} value={data.vocabLearned[d.id]||0} onChange={e=>update({vocabLearned:{...data.vocabLearned,[d.id]:+e.target.value}})}/></div>)}</div>{visibleVocabDecks.some(d=>d.id==="wpme")&&<section className="wpme-section"><div className="wpme-heading"><div><div className="eyebrow">BOOK-BASED LEARNING PATH</div><h2>Word Power Made Easy</h2><p className="muted">Norman Lewis · Follow the book's parts, chapters and numbered sessions.</p></div><div className="wpme-total"><b>{(data.wpmeSessions||[]).length} / 47</b><small>sessions learned</small></div></div><div className="wpme-progress"><i style={{width:`${((data.wpmeSessions||[]).length/47)*100}%`}}/></div>{WPME_PARTS.map(part=>{const sessions=part.chapters.flatMap(c=>c.sessions);const done=sessions.filter(n=>(data.wpmeSessions||[]).includes(n)).length;return <div className="wpme-part card" key={part.id}><button className="wpme-part-head" onClick={()=>setOpenWpmeParts(v=>v.includes(part.id)?v.filter(x=>x!==part.id):[...v,part.id])}><span><b>{part.title}</b><small>{done} / {sessions.length} sessions learned</small></span><span className="wpme-part-right"><span className="mini-progress"><i style={{width:`${sessions.length?done/sessions.length*100:0}%`}}/></span><ChevronDown className={openWpmeParts.includes(part.id)?"rotated":""} size={17}/></span></button>{openWpmeParts.includes(part.id)&&<div className="wpme-chapters">{part.chapters.map(ch=>{const chDone=ch.sessions.filter(n=>(data.wpmeSessions||[]).includes(n)).length;return <div className="wpme-chapter" key={ch.no}><div className="wpme-chapter-title"><div><small>CHAPTER {ch.no}</small><b>{ch.title}</b></div>{ch.sessions.length>0&&<span>{chDone}/{ch.sessions.length}</span>}</div>{ch.intro?<p className="wpme-note">Introductory reading · No numbered vocabulary session</p>:ch.sessions.map(n=><div className="wpme-session" key={n}><div><b>{ch.test?`Session ${n} · Comprehensive test`:`Session ${n}`}</b><small>{ch.test?"Progress check for this part":"Study this session in your book, then mark it learned."}</small></div><button className={`session-check ${(data.wpmeSessions||[]).includes(n)?"done":""}`} onClick={()=>update({wpmeSessions:(data.wpmeSessions||[]).includes(n)?data.wpmeSessions.filter(x=>x!==n):[...(data.wpmeSessions||[]),n]})}>{(data.wpmeSessions||[]).includes(n)?<><Check size={14}/> Learned</>:"Mark learned"}</button></div>)}</div>})}</div>}</div>})}</section>}<div className="card panel"><h2>Word roots starter deck</h2><div className="word-list">{(visibleVocabDecks.some(d=>d.id==="roots")?ROOTS:[]).map((r,i)=><div className="word-row"><div><b>{r[0]}</b><span>{r[1]} · {r[2]}</span></div><small>{i<(data.vocabLearned.roots||0)?"Learned":"Not learned"}</small></div>)}</div><p className="muted wpme-source-note">Word Power Made Easy is tracked in the book's original chapter and session order above. Session progress is separate from individual word mastery; the book's vocabulary items can be added to each session as a dedicated word bank.</p></div></>}</>}
    {page==="Practice"&&<><div className="page-heading"><div><div className="eyebrow">ACTIVE RECALL</div><h1>Practice</h1><p className="muted">Build speed and strengthen what you have learned.</p></div></div><div className="card panel selector-summary"><div><b>Current content selection</b><p className="muted">{data.selector.source==="all"?"All selected maths topics and vocabulary decks":data.selector.source==="maths"?"Selected mathematics topics only":"Selected vocabulary decks only"}</p></div><button className="btn secondary" onClick={()=>setSelectorOpen(true)}>Change selection</button></div><div className="practice-grid">{[["Mixed practice","A varied set from your selected material.","layers",()=>openSession("mixed")],["Speed challenge","Timed recall with a focused question set.","timer",()=>openSession("speed")],["Flashcards","Reveal, recall and rate your confidence.","book",()=>openSession("flashcards")],["Mistake bank","Revisit questions you previously missed.","alert",()=>openSession("mistakes",visibleMistakes)]].map(([n,d,ic,fn])=><div className="card practice-card"><div className="topic-icon"><Zap/></div><h2>{n}</h2><p className="muted">{d}</p><button className="btn primary full" onClick={fn}>Start <ArrowRight size={16}/></button></div>)}</div><div className="field compact-field"><label>Questions per session</label><select value={testCount} onChange={e=>setTestCount(+e.target.value)}><option>10</option><option>20</option><option>30</option><option>50</option></select></div></>}
    {page==="Revision"&&<><div className="page-heading"><div><div className="eyebrow">SPACED REPETITION</div><h1>Revision queue</h1><p className="muted">Review due items from your selected learning sources.</p></div><button className="btn primary" onClick={()=>openSession("revision")}>Revise now</button></div><div className="stats-grid"><Stat icon={CalendarDays} label="Due now" value={Math.min(eligibleCount,12)} sub="Illustrative scheduling queue"/><Stat icon={Brain} label="Learning" value={Math.min(eligibleCount,5)} sub="Recently added"/><Stat icon={CheckCircle2} label="Mastered" value={visibleMastery.filter(([,x])=>x>=3).length} sub="Repeated successful recall"/><Stat icon={Activity} label="Mistakes" value={visibleMistakes.length} sub="Saved for review"/></div><div className="card panel"><h2>How revision scheduling works</h2><p className="muted">Correct but slow items return sooner. Repeatedly correct items are spaced further apart. Incorrect answers enter your mistake bank.</p><div className="schedule-list">{["Again · later in this session","Learning · tomorrow","Growing recall · 2–4 days","Strong recall · 7 days","Maintained · 15–30 days"].map((x,i)=><div><span className="schedule-dot" style={{background:["#c46b70","#c18a36","#91a7b7","#27856a","#526d82"][i]}}/>{x}</div>)}</div></div></>}
    {page==="Analytics"&&<><div className="page-heading"><div><div className="eyebrow">YOUR PROGRESS</div><h1>Analytics</h1><p className="muted">A clear picture of consistency and recall.</p></div><button className="btn secondary" onClick={exportData}><Download size={16}/> Export backup</button></div><div className="stats-grid"><Stat icon={Trophy} label="Sessions" value={visibleHistory.length} sub="In selected content"/><Stat icon={CheckCircle2} label="Accuracy" value={visibleResults.length?`${Math.round(visibleResults.filter(r=>r.ok).length/visibleResults.length*100)}%`:"—"} sub="Across completed sessions"/><Stat icon={Layers3} label="Mastered items" value={visibleMastery.filter(([,x])=>x>=3).length} sub="3+ correct recalls"/><Stat icon={Flame} label="Mistakes saved" value={visibleMistakes.length} sub="Review these again"/></div><div className="card panel"><h2>Topic coverage</h2>{visibleMathTopics.map(t=><div className="progress-row" key={t.id}><div className="progress-info"><b>{t.name}</b><span>{rangeEnd(t.id)>0?`${rangeStart(t.id)}–${rangeEnd(t.id)}`:"Not started"} / {t.total}</span></div><div className="progress-track"><i style={{width:`${pct(data.memorized[t.id]||0,t.total)}%`}}/></div></div>)}{visibleVocabDecks.filter(t=>t.id!=="wpme").map(t=><div className="progress-row" key={t.id}><div className="progress-info"><b>{t.name}</b><span>{data.vocabLearned[t.id]||0}/{t.count}</span></div><div className="progress-track"><i style={{width:`${pct(data.vocabLearned[t.id]||0,t.count||1)}%`}}/></div></div>)}{visibleVocabDecks.some(t=>t.id==="wpme")&&<div className="progress-row"><div className="progress-info"><b>Word Power Made Easy · Sessions</b><span>{(data.wpmeSessions||[]).length}/47 learned</span></div><div className="progress-track"><i style={{width:`${pct((data.wpmeSessions||[]).length,47)}%`}}/></div></div>}</div></>}
    {page==="Support"&&<div className="support-wrap"><div className="card support-card"><div className="support-icon"><Heart/></div><div className="eyebrow">INDEPENDENT DEVELOPMENT</div><h1>Support the developer</h1><p className="muted">Help keep Rattaless free, independent and continuously improving for students.</p><div className="qr-frame"><img src="/upi-qr.png" alt="UPI donation QR code"/></div><b>Scan to contribute via UPI</b><p className="muted small">Open any UPI app and scan this QR code. Please verify the recipient name in your payment app before confirming.</p><div className="support-benefits"><span><CheckCircle2/> Hosting and maintenance</span><span><CheckCircle2/> New features and improvements</span><span><CheckCircle2/> Learning content updates</span><span><CheckCircle2/> Keeping Rattaless free</span></div><div className="thank-you">Every contribution, big or small, is appreciated. Thank you for supporting independent development.</div></div></div>}
    {page==="Settings"&&<><div className="page-heading"><div><div className="eyebrow">PREFERENCES</div><h1>Settings</h1><p className="muted">Manage your appearance and local study data.</p></div></div><div className="card panel settings-list"><div className="setting-row"><div><b>Appearance</b><p className="muted">Choose a comfortable study theme.</p></div><select value={data.theme} onChange={e=>update({theme:e.target.value})}><option value="light">Light</option><option value="dark">Dark</option></select></div><div className="setting-row"><div><b>Daily question target</b><p className="muted">Your preferred number of questions.</p></div><select value={data.goals.questions} onChange={e=>update({goals:{...data.goals,questions:+e.target.value}})}><option>10</option><option>20</option><option>30</option><option>50</option></select></div><div className="setting-row"><div><b>Backup your progress</b><p className="muted">Export or restore your local data.</p></div><div className="button-row"><button className="btn secondary" onClick={exportData}><Download size={15}/> Export</button><label className="btn secondary"><Upload size={15}/> Import<input type="file" accept="application/json" hidden onChange={importData}/></label></div></div><div className="setting-row"><div><b>Restart onboarding</b><p className="muted">Review your learning goals and selections.</p></div><button className="btn secondary" onClick={()=>{setOnStep(0);setPage("Onboarding")}}>Restart</button></div></div></>}
    {(page==="Session"||page==="Session complete")&&session&&<div className="session-wrap"><div className="session-top"><button className="text-btn" onClick={()=>{setSession(null);setPage("Practice")}}><ArrowLeft size={16}/> Exit session</button><span className="muted">{session.done?"Completed":`Question ${session.index+1} of ${session.items.length}`}</span></div>{!session.done&&current?<div className="card question-card"><div className="question-meta"><span className="pill">{current.topic.startsWith("vocab")?"Vocabulary":MATH_TOPICS.find(t=>t.id===current.topic)?.name||"Practice"}</span><span className="muted"><Clock3 size={14}/> Active recall</span></div><div className="question-progress"><i style={{width:`${(session.index+1)/session.items.length*100}%`}}/></div><div className="question-body"><small>RECALL WITHOUT LOOKING</small><h1>{current.prompt}</h1>{session.mode==="flashcards"?<button className="btn secondary" onClick={()=>setShowAnswer(!showAnswer)}>{showAnswer?current.answer:"Reveal answer"}</button>:null}</div>{session.mode!=="flashcards"&&<div className="field"><label>Your answer</label><input autoFocus value={answer} onChange={e=>setAnswer(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!feedback&&submit()} placeholder="Type your answer…"/></div>}{feedback&&<div className={`feedback ${feedback.ok?"correct":"incorrect"}`}><b>{feedback.ok?"Correct — nice recall.":"Not quite. Learn from the correction."}</b><div>{feedback.expected}</div><small>{feedback.detail}</small></div>}{showAnswer&&<div className="feedback correct">{current.answer}<small>{current.detail}</small></div>}<div className="question-actions">{session.mode==="flashcards"&&!feedback?(showAnswer?<div className="button-row"><button className="btn secondary" onClick={()=>setFeedback({ok:false,expected:current.answer,detail:current.detail})}>Need practice</button><button className="btn primary" onClick={()=>setFeedback({ok:true,expected:current.answer,detail:current.detail})}>I recalled it</button></div>:<button className="btn primary full" onClick={()=>setShowAnswer(true)}>Reveal answer</button>):(!feedback?<button className="btn primary full" onClick={submit} disabled={!answer.trim()}>Check answer</button>:<button className="btn primary full" onClick={next}>Next question <ArrowRight size={16}/></button>)}</div></div>:<div className="card completion-card"><div className="success-mark"><Trophy/></div><div className="eyebrow">SESSION COMPLETE</div><h1>Good work. You showed up.</h1><div className="completion-score">{session.correct}<small> / {session.items.length} correct</small></div><p className="muted">Your results have been saved on this device.</p><button className="btn primary" onClick={()=>{setSession(null);setPage("Dashboard")}}>Back to dashboard</button></div>}</div>}
   </div>
   <footer className="footer"><span>Rattaless · 0% Ratta. 100% Recall.</span><span>Built for deliberate daily learning.</span></footer>
  </main>
  <nav className="mobile-nav">{nav.slice(0,5).map(([n,I])=><button className={page===n?"active":""} onClick={()=>setPage(n)}><I size={18}/><small>{n}</small></button>)}</nav>
 </div>
}
function Stat({icon:Icon,label,value,sub}){return <div className="card stat-card"><div className="stat-icon"><Icon size={18}/></div><small>{label}</small><strong>{value}</strong><span>{sub}</span></div>}
createRoot(document.getElementById("root")).render(<App/>);