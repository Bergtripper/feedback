import React,{useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {simpleParameters,simulate} from '../simulator';
import {Section} from './ResearchUI';

export function SimpleSimulator(){
 const [c,setC]=useState(65),[k,setK]=useState(55),[s,setS]=useState(60);
 const p=simpleParameters(c,k,s),rows=simulate(p).rows.slice(1),last=rows.at(-1)!;
 const factor=(last.capability-1)*100,compression=(1-last.duration)*100;
 const lowest=[['Research capability',c],['Loop closure',k],['Experiment scale',s]].sort((a,b)=>Number(a[1])-Number(b[1]))[0][0];
 const fmt=(n:number)=>(n>=0?'+':'')+n.toFixed(1)+'%';
 return <Section id="what-if" kicker="04 / What if?" title="Try closing the loop." description="Move three controls to explore five hypothetical research cycles. The assumptions are illustrative, not estimates of current AI.">
 <div className="story-panel story-simulator"><div className="story-sim-controls"><div className="flex justify-between gap-2 items-center"><h3 className="dz-h3 text-2xl">Assumptions</h3><button className="v2-action dz-meta" onClick={()=>{setC(65);setK(55);setS(60)}}>Reset</button></div>
 {([['Research capability','How much useful research opportunity exists?',c,setC],['Loop closure','How much of that work is handled by the loop?',k,setK],['Experiment scale','How much of the available experiment capacity is used?',s,setS]] as const).map(([label,help,value,set])=><label key={label} className="story-slider"><span><strong>{label}</strong><output>{value}%</output></span><input type="range" min="0" max="100" step="5" aria-label={label} value={value} onChange={e=>set(Number(e.target.value))}/><small>{help}</small></label>)}
 <a className="story-link" href={'#/research/simulator?c='+c+'&k='+k+'&s='+s}>Advanced model & 13 controls <ArrowUpRight size={15}/></a></div>
 <div className="story-sim-output"><div className="story-result-grid"><article><p className="dz-meta">Research productivity</p><p className="story-big">{fmt(factor)}</p><span className="story-note">After five cycles</span></article><article><p className="dz-meta">Cycle-time reduction</p><p className="story-big">{fmt(compression)}</p><span className="story-note">Cycle 5 relative to baseline</span></article></div>
 <div className="mt-7"><p className="dz-meta">Duration of each cycle · baseline = 1</p><div className="story-duration-list">{rows.map(row=><div key={row.cycle}><span>G{row.cycle}</span><div className="story-duration-track"><i style={{width:(row.duration/Math.max(1,...rows.map(r=>r.duration))*100)+'%'}}/></div><b>{row.duration.toFixed(2)}×</b></div>)}</div></div>
 <div className="story-bottleneck"><p className="dz-meta">Lowest selected input</p><strong>{lowest}</strong><p className="story-note">An illustrative constraint in these assumptions. Actual bottlenecks require empirical measurement.</p></div>
 <details className="mt-5"><summary className="cursor-pointer font-semibold text-sm">How this scenario works</summary><p className="story-note mt-2">This uses the advanced v2 model with initial capability index 1, five cycles, gain potential = 0.30 × capability setting × scale setting (each normalized to 0–1), and closure as selected. All other parameters use the constrained preset. Negative cycle-time reduction means longer cycles. Comparisons are illustrative, without empirical calibration.</p></details>
 </div></div></Section>
}
