import React,{useMemo,useState} from 'react';
import {defaults,presets,simulate,atTime,csv,simpleParameters,type Parameters} from '../simulator';
import {Section,Action,download} from './ResearchUI';

const controls:{key:keyof Parameters;label:string;min:number;max:number;step:number;help:string}[]=[
 {key:'initial',label:'C · Initial capability index',min:.25,max:4,step:.25,help:'Arbitrary initial research productivity units.'},
 {key:'closure',label:'K · Closure',min:0,max:1,step:.05,help:'Share of research opportunity handled by the modeled loop.'},
 {key:'potential',label:'Gain potential per initial cycle',min:0,max:.3,step:.01,help:'Assumed gross gain as a fraction of initial productivity.'},
 {key:'efficiency',label:'E · Efficiency multiplier',min:.25,max:2,step:.05,help:'Gross gain at the same illustrative resource budget.'},
 {key:'verification',label:'V · Validity of accepted changes',min:0,max:1,step:.05,help:'Expected valid fraction. Invalid changes incur the same magnitude of loss.'},
 {key:'collective',label:'N · Coordination multiplier',min:.25,max:1.5,step:.05,help:'Net effect of coordination at matched resources; below 1 means overhead.'},
 {key:'elasticity',label:'Feedback elasticity',min:0,max:1.3,step:.05,help:'How research opportunity scales with current capability.'},
 {key:'diminishing',label:'Diminishing returns',min:0,max:2,step:.05,help:'Constrains further gains as capability exceeds its initial state.'},
 {key:'compression',label:'Cycle-time elasticity',min:0,max:1,step:.05,help:'How increasing capability shortens the variable part of a cycle.'},
 {key:'floor',label:'τ · Irreducible duration',min:.1,max:1,step:.05,help:'Minimum cycle duration in baseline cycle units.'},
 {key:'loss',label:'Capability decay per cycle',min:0,max:.2,step:.01,help:'Loss from obsolescence, errors or integration costs.'},
 {key:'external',label:'External progress per time unit',min:0,max:.1,step:.01,help:'Identical exogenous input in both scenarios.'},
 {key:'cycles',label:'Maximum simulated cycles',min:1,max:30,step:1,help:'Finite simulation horizon, not calendar time.'}
];
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2});
export function WhatIf({simpleQuery}:{simpleQuery?:string}){
 const query=new URLSearchParams(simpleQuery);
 const vals=['c','k','s'].map(key=>query.has(key)?Number(query.get(key)):NaN);
 const fromSimple=vals.every(v=>Number.isFinite(v)&&v>=0&&v<=100);
 const [p,setP]=useState<Parameters>(()=>fromSimple?simpleParameters(vals[0],vals[1],vals[2]):defaults),[preset,setPreset]=useState(fromSimple?'From simple view':'Constrained'),[metric,setMetric]=useState<'capability'|'duration'>('capability');
 const run=useMemo(()=>simulate(p),[p]),control=useMemo(()=>simulate(p,false),[p]);
 const end=Math.min(run.rows.at(-1)!.elapsed,control.rows.at(-1)!.elapsed);
 const a=atTime(run.rows,end),b=atTime(control.rows,end);
 const series=[run.rows,control.rows].map(rows=>rows.filter(r=>r.elapsed<=end+1e-9));
 const metricValue=(r:(typeof run.rows)[number])=>metric==='capability'?r.capability:r.duration;
 const max=Math.max(1,...series.flatMap(rows=>rows.map(metricValue)));
 const x=(t:number)=>65+t/Math.max(.001,end)*680,y=(v:number)=>240-v/max*205;
 const path=(rows:typeof run.rows)=>{const vals=metric==='duration'?rows.slice(1):rows;if(!vals.length)return '';let d='M '+x(vals[0].elapsed)+' '+y(metricValue(vals[0]));for(let i=1;i<vals.length;i++)d+=(metric==='capability'?' H '+x(vals[i].elapsed)+' V '+y(metricValue(vals[i])):' L '+x(vals[i].elapsed)+' '+y(metricValue(vals[i])));if(metric==='capability')d+=' H '+x(end);return d;};
 return <Section id="what-if" kicker="Simulator / scenario model" title="What changes after each cycle?" description="Explore feedback, resource constraints and failure in a finite, deterministic model. The curves are conditional scenarios without empirical calibration.">
  <div className="flex flex-wrap gap-2 mb-7">{Object.keys(presets).map(n=><button key={n} className="v2-action dz-meta" aria-pressed={preset===n} onClick={()=>{setP(presets[n]);setPreset(n)}}>{n}</button>)}</div>
  <div className="v2-sim-layout border dz-rule">
   <div className="p-5 sm:p-7 v2-sim-controls"><div className="flex justify-between gap-3 items-center mb-5"><h3 className="dz-h3 text-2xl">Assumptions</h3><Action onClick={()=>{setP(defaults);setPreset('Constrained')}}>Reset</Action></div>
    {controls.map(c=><label key={c.key} className="block border-b dz-rule py-4"><span className="flex justify-between gap-3 text-sm font-medium"><span>{c.label}</span><output>{fmt(p[c.key])}</output></span><input aria-label={c.label} type="range" min={c.min} max={c.max} step={c.step} value={p[c.key]} onChange={e=>{setP(old=>({...old,[c.key]:Number(e.target.value)}));setPreset('Custom')}} className="v2-range w-full mt-3"/><span className="block text-xs dz-text-muted mt-1">{c.help}</span></label>)}
   </div>
   <div className="p-5 sm:p-8 border-t lg:border-t-0 lg:border-l dz-rule">
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="dz-meta">Scenario · {preset}</p><div className="flex gap-2">{(['capability','duration'] as const).map(m=><button key={m} className="v2-action dz-meta" aria-pressed={metric===m} onClick={()=>setMetric(m)}>{m==='capability'?'Capability':'Cycle duration'}</button>)}</div></div>
    <svg viewBox="0 0 780 290" className="w-full mt-5" role="img" aria-label="Scenario versus frozen-feedback control over normalized elapsed time">
     {[0,.25,.5,.75,1].map(f=><g key={f}><line x1="65" x2="745" y1={y(max*f)} y2={y(max*f)} stroke="var(--line-soft)"/><text x="54" y={y(max*f)+4} textAnchor="end" fill="var(--text-muted)" fontSize="13">{fmt(max*f)}</text><text x={x(end*f)} y="264" textAnchor="middle" fill="var(--text-muted)" fontSize="13">{fmt(end*f)}</text></g>)}
     <path d={path(series[1])} fill="none" stroke="var(--text-muted)" strokeDasharray="6 5" strokeWidth="2.5"/><path d={path(series[0])} fill="none" stroke="var(--accent)" strokeWidth="3.5"/>
     <text x="405" y="286" textAnchor="middle" fill="var(--text-muted)" fontSize="12">Elapsed time / initial cycle duration</text>
    </svg>
    <div className="flex flex-wrap gap-5 text-xs dz-text-muted"><span><i className="inline-block w-5 mr-2 border-t-2" style={{borderColor:'var(--accent)'}}/>Feedback scenario</span><span><i className="inline-block w-5 mr-2 border-t-2 border-dashed"/>Frozen-feedback control</span></div>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-px border dz-rule mt-7 v2-metric-grid">
     {[['Scenario capability',fmt(a.capability)],['Control capability',fmt(b.capability)],['Elapsed units',fmt(end)],['Last recursive contribution',fmt(a.recursiveGain*100)+'%'],['Last cycle duration',a.cycle?fmt(a.duration):'—'],['Completed cycles',String(a.cycle)]].map(([label,v])=><div key={label} className="p-4 dz-bg"><p className="dz-meta">{label}</p><p className="dz-h3 text-3xl mt-2">{v}</p></div>)}
    </div>
    <p className="dz-body mt-5">Both curves use the same assumed resource inputs and are compared until their shared elapsed time. The control freezes the feedback multiplier at its initial value. It still receives the same external input rate and per-cycle losses.</p>
    {(run.stop!=='completed'||control.stop!=='completed')&&<p role="status" className="mt-4 p-3 border dz-rule">Simulation stopped: scenario / {run.stop}; control / {control.stop}.</p>}
    <div className="flex flex-wrap gap-2 mt-6"><Action onClick={()=>download('feedback-scenario.json',JSON.stringify({parameters:p,scenario:run,control},null,2))}>Export assumptions + results</Action><Action onClick={()=>download('feedback-scenario.csv',csv(run.rows),'text/csv')}>Export scenario CSV</Action></div>
    <details className="mt-6 border-t dz-rule pt-5"><summary className="cursor-pointer font-semibold">Completed scenario cycles</summary><div className="v2-table-wrap mt-3"><table className="v2-table"><thead><tr>{['Cycle','Elapsed','Capability','Duration','Recursive gain','Net change'].map(v=><th key={v}>{v}</th>)}</tr></thead><tbody>{run.rows.map(r=><tr key={r.cycle}><td>{r.cycle}</td><td>{fmt(r.elapsed)}</td><td>{fmt(r.capability)}</td><td>{r.cycle?fmt(r.duration):'—'}</td><td>{r.cycle?fmt(r.recursiveGain*100)+'%':'—'}</td><td>{fmt(r.net)}</td></tr>)}</tbody></table></div></details>
    <details className="border-t dz-rule mt-6 pt-5"><summary className="cursor-pointer font-semibold">Equations and limitations</summary><p className="dz-body mt-3">Let A = C/C₀. Gross candidate gain = C₀ · K · potential · E · N · A^elasticity / (1 + diminishing · max(0, A − 1)). The signed recursive contribution is gross gain × (2V − 1). R is this contribution divided by C before the cycle. C changes by the recursive contribution, minus decay, plus external input proportional to elapsed duration. Duration = floor + (1 − floor) × max(A, 0.01)^(-compression). The control uses A = 1 for both equations. This is an abstract expected-value model with fixed assumptions and no stochastic estimation. It cannot date an intelligence explosion.</p></details>
   </div>
  </div>
 </Section>
}
