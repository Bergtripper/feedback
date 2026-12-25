import React,{useEffect,useState} from 'react';
import {QuantSignals} from './components/QuantSignals';
import {FrontierCadence} from './components/FrontierCadence';
import {SourcesMethods} from './components/SourcesMethods';
import {ChangeOurMind} from './components/ChangeOurMind';
import {TheModel} from './components/TheModel';
import {EvidenceTimeline} from './components/EvidenceTimeline';
import {ThreeFutures} from './components/ThreeFutures';
import {FeedbackHeader,pages,type Page} from './components/FeedbackHeader';
import {WhatIf} from './components/WhatIf';
import {MissingGates} from './components/MissingGates';
import {EvidenceExplorer} from './components/EvidenceExplorer';
import {TheLoop} from './components/TheLoop';
import {Monitor} from './components/Monitor';
import {Threshold} from './components/Threshold';
import {Experiments} from './components/Experiments';
import {ResearchNotes,DataAccess} from './components/ResearchNotes';

const aliases:Record<string,Page>={top:'overview',signals:'monitor',missing:'threshold','what-if':'simulator',futures:'simulator',cadence:'timeline',model:'methods','change-our-mind':'threshold','sources-methods':'methods',data:'methods'};
function route():Page{
 const h=window.location.hash.replace(/^#\/?/,'');
 if(pages.some(([id])=>id===h))return h as Page;
 if(aliases[h])return aliases[h];
 return new URLSearchParams(location.search).get('tool')==='time'?'timeline':'overview';
}
function Overview(){
 return <><section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10"><div className="grid gap-7 lg:grid-cols-[1fr_3fr]"><p className="dz-meta">DOTZERO / FEEDBACK<br/>Research / 2026—</p><div><h1 className="dz-h1 text-[clamp(3rem,6.5vw,6.4rem)] max-w-5xl">Can AI accelerate its own development?</h1><p className="dz-body-strong max-w-3xl mt-8 text-xl sm:text-2xl">An independent observatory of research capability, automation and recursive progress.</p><div className="mt-7 flex flex-wrap gap-3"><a className="v2-action dz-meta" href="#/monitor">Explore the data</a><a className="v2-action dz-meta" href="#/threshold">Test the thresholds</a></div></div></div></section><Monitor/><section className="border-t dz-rule"><div className="max-w-7xl mx-auto p-6 sm:px-8 py-12 grid gap-8 sm:grid-cols-3">{[['The Loop','How research feedback may change future capability.','loop'],['Simulator','Explore hypothetical dynamics under explicit assumptions.','simulator'],['Methods & Data','Download the evidence and examine the criteria.','methods']].map(([label,desc,id])=><a key={id} href={'#/'+id} className="v2-teaser border dz-rule p-5"><h2 className="dz-h3 text-2xl">{label} →</h2><p className="dz-body mt-3">{desc}</p></a>)}</div></section></>;
}
function CurrentPage({page}:{page:Page}){
 switch(page){
  case 'loop':return <TheLoop/>;
  case 'monitor':return <QuantSignals/>;
  case 'threshold':return <><Threshold/><MissingGates/><ChangeOurMind/></>;
  case 'evidence':return <><EvidenceExplorer/><EvidenceTimeline/></>;
  case 'simulator':return <><WhatIf/><ThreeFutures/></>;
  case 'timeline':return <FrontierCadence/>;
  case 'experiments':return <Experiments/>;
  case 'notes':return <ResearchNotes/>;
  case 'methods':return <><TheModel/><DataAccess/><SourcesMethods/></>;
  default:return <Overview/>;
 }
}
export default function App(){
 const[dark,setDark]=useState(()=>localStorage.getItem('feedback-color-mode')==='dark');
 const[page,setPage]=useState<Page>(route);
 useEffect(()=>{const onChange=()=>setPage(route());window.addEventListener('hashchange',onChange);window.addEventListener('popstate',onChange);return()=>{window.removeEventListener('hashchange',onChange);window.removeEventListener('popstate',onChange)}},[]);
 useEffect(()=>{const key=location.hash.replace(/^#/,''); if(key&&!key.startsWith('/')){requestAnimationFrame(()=>document.getElementById(key)?.scrollIntoView())}else window.scrollTo({top:0,behavior:'instant'});document.title=(pages.find(p=>p[0]===page)?.[1]??'FEEDBACK')+' — FEEDBACK / DOTZERO';},[page]);
 const toggleDark=()=>setDark(v=>{localStorage.setItem('feedback-color-mode',String(!v?'dark':'light'));return !v});
 return <div data-color-mode={dark?'dark':'light'} className="min-h-screen dz-bg dz-text relative">
 <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-6 lg:grid-cols-12">{Array.from({length:12}).map((_,i)=><div key={i} className="h-full border-r dz-grid-line first:border-l"/>)}</div>
 <FeedbackHeader dark={dark} onToggle={toggleDark} page={page}/>
 <main className="relative z-10"><CurrentPage page={page}/></main>
 <footer className="relative z-10 border-t dz-rule"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-wrap justify-between gap-3"><span className="dz-meta">DOTZERO / Personal Research Lab</span><span className="dz-meta">Feedback / v2.0 · Evidence reviewed 25 Dec 2026</span></div></footer>
 </div>;
}
