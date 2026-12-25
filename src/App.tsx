import React,{useEffect,useState} from 'react';
import {QuantSignals} from './components/QuantSignals';
import {FrontierCadence} from './components/FrontierCadence';
import {SourcesMethods} from './components/SourcesMethods';
import {ChangeOurMind} from './components/ChangeOurMind';
import {TheModel} from './components/TheModel';
import {EvidenceTimeline} from './components/EvidenceTimeline';
import {ThreeFutures} from './components/ThreeFutures';
import {FeedbackHeader} from './components/FeedbackHeader';
import {WhatIf} from './components/WhatIf';
import {MissingGates} from './components/MissingGates';
import {EvidenceExplorer} from './components/EvidenceExplorer';
import {TheLoop} from './components/TheLoop';
import {Monitor} from './components/Monitor';
import {Threshold} from './components/Threshold';
import {Experiments} from './components/Experiments';
import {ResearchNotes,DataAccess} from './components/ResearchNotes';
import {NarrativeHero,NarrativeSignals,NarrativeEvidence,ExploreMore} from './components/Narrative';
import {SimpleSimulator} from './components/SimpleSimulator';

const researchTabs=[['evidence','Evidence'],['measurements','Measurements'],['threshold','Thresholds'],['simulator','Advanced simulator'],['methods','Methods & data'],['experiments','Experiments'],['notes','Research notes']] as const;
type ResearchTab=typeof researchTabs[number][0];
type Route={view:'story'|'accelerator'|'research';anchor?:string;tab?:ResearchTab;query?:string};
function route():Route{
 const [h,query]=location.hash.replace(/^#\/?/,'').split('?');
 if(h==='accelerator'||h==='timeline'||h==='cadence'||(!h&&new URLSearchParams(location.search).get('tool')==='time'))return {view:'accelerator'};
 if(h==='research'||h.startsWith('research/')){
  const id=h.split('/')[1];return {view:'research',tab:researchTabs.some(([t])=>t===id)?id as ResearchTab:'evidence',query};
 }
 const aliases:Record<string,ResearchTab>={monitor:'measurements',threshold:'threshold',missing:'threshold','change-our-mind':'threshold',experiments:'experiments',notes:'notes',methods:'methods',model:'methods','sources-methods':'methods',data:'methods'};
 if(aliases[h])return {view:'research',tab:aliases[h],anchor:['missing','change-our-mind','model','sources-methods','data'].includes(h)?h:undefined};
 const anchors:Record<string,string>={overview:'top',top:'top',loop:'loop',signals:'signals',evidence:'evidence',simulator:'what-if','what-if':'what-if',futures:'futures'};
 return {view:'story',anchor:anchors[h]??'top'};
}
function Story(){return <><NarrativeHero/><TheLoop/><NarrativeSignals/><NarrativeEvidence/><SimpleSimulator/><ThreeFutures/><ExploreMore/></>}
function Research({tab,query}:{tab:ResearchTab;query?:string}){
 return <><section className="story-container research-intro"><p className="dz-meta">FEEDBACK / Research workspace</p><h1 className="dz-h1 text-5xl sm:text-7xl">Research & evidence.</h1><p className="dz-body-strong mt-4">The full scientific record, quantitative data and model assumptions.</p><nav className="story-tabs research-tabs mt-7" aria-label="Research topics">{researchTabs.map(([id,label])=><a key={id} href={'#/research/'+id} aria-current={tab===id?'page':undefined}>{label}</a>)}</nav></section>
 {tab==='evidence'?<><Monitor/><EvidenceExplorer/><EvidenceTimeline/></>:tab==='measurements'?<QuantSignals/>:tab==='threshold'?<><Threshold/><MissingGates/><ChangeOurMind/></>:tab==='simulator'?<WhatIf key={query??'default'} simpleQuery={query}/>:tab==='methods'?<><TheModel/><DataAccess/><SourcesMethods/></>:tab==='experiments'?<Experiments/>:<ResearchNotes/>}
 </>;
}
export default function App(){
 const[dark,setDark]=useState(()=>localStorage.getItem('feedback-color-mode')==='dark');
 const[locationState,setLocationState]=useState(route);
 useEffect(()=>{const onChange=()=>setLocationState(route());window.addEventListener('hashchange',onChange);window.addEventListener('popstate',onChange);return()=>{window.removeEventListener('hashchange',onChange);window.removeEventListener('popstate',onChange)}},[]);
 useEffect(()=>{const frame=requestAnimationFrame(()=>{if(locationState.anchor&&locationState.anchor!=='top')document.getElementById(locationState.anchor)?.scrollIntoView();else window.scrollTo({top:0,behavior:'instant'});});document.title=locationState.view==='accelerator'?'ACCELERATOR — FEEDBACK / DOTZERO':locationState.view==='research'?'Research — FEEDBACK / DOTZERO':'FEEDBACK — DOTZERO';return()=>cancelAnimationFrame(frame)},[locationState]);
 const toggleDark=()=>setDark(v=>{localStorage.setItem('feedback-color-mode',!v?'dark':'light');return !v});
 return <div data-color-mode={dark?'dark':'light'} className="min-h-screen dz-bg dz-text relative">
 <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-6 lg:grid-cols-12">{Array.from({length:12}).map((_,i)=><div key={i} className="h-full border-r dz-grid-line first:border-l"/>)}</div>
 <FeedbackHeader dark={dark} onToggle={toggleDark} view={locationState.view} anchor={locationState.anchor}/>
 <main className="relative z-10">{locationState.view==='story'?<Story/>:locationState.view==='accelerator'?<FrontierCadence/>:<Research tab={locationState.tab!} query={locationState.query}/>}</main>
 <footer className="relative z-10 border-t dz-rule"><div className="story-container py-7 flex flex-wrap justify-between gap-3"><span className="dz-meta">DOTZERO / Personal Research Lab</span><span className="dz-meta">Feedback / v2.1 · Evidence reviewed 25 Dec 2026</span></div></footer>
 </div>;
}
