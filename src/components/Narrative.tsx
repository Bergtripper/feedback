import React,{useState} from 'react';
import {ArrowDown,ArrowUpRight,RotateCcw} from 'lucide-react';
import horizons from '../data/horizons.json';
import measurements from '../data/measurements.json';
import {sources} from '../model';
import {Section} from './ResearchUI';

const source=(id:string)=>sources.find(s=>s.id===id)!.url;
const series=(id:string)=>measurements.series.find(s=>s.id===id)!;
const duration=(m:number)=>m<60?Math.round(m)+' min':(m/60).toFixed(1)+' h';

export function NarrativeHero(){
 return <><section id="top" className="story-container story-hero">
  <div className="story-hero-text"><p className="dz-meta">DOTZERO / Personal Research Lab</p><h1 className="dz-h1">Can AI learn<br/>to build <span>better AI?</span></h1><p className="dz-body-strong">An observatory of AI capability, research automation and recursive progress.</p><a className="story-primary" href="#/loop">Explore the loop <ArrowDown size={17}/></a></div>
  <div className="story-hero-visual" aria-label="Conceptual feedback loop. AI performs research, research improves AI, and the improved AI performs research again.">
   <div className="story-orbit"><div className="orbit-inner"/><div className="orbit-node orbit-top">AI</div><div className="orbit-node orbit-right">Research</div><div className="orbit-node orbit-bottom">Better AI</div><div className="orbit-node orbit-left">Next cycle</div><div className="orbit-center"><RotateCcw size={23}/><strong>FEEDBACK</strong><span>Repeat</span></div><i className="orbit-signal"/></div>
   <div className="story-cycle-caption"><span className="signal-dot"/> Conceptual research loop</div>
  </div>
 </section><section className="story-premise border-y dz-rule"><div className="story-container"><p className="dz-meta">The premise</p><p className="dz-h3">The important question is whether getting smarter makes AI <em>better at getting smarter.</em></p></div></section></>;
}
function Donut({value,label,approximate=false}:{value:number;label:string;approximate?:boolean}){
 const circumference=2*Math.PI*42;
 return <div className="story-donut" role="img" aria-label={label+': '+value+' percent; remaining '+(100-value).toFixed(1)+' percent'}>
  <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" stroke="var(--line-soft)" strokeWidth="9" fill="none"/><circle className="ring-segment" cx="50" cy="50" r="42" stroke="var(--accent)" strokeWidth="9" fill="none" strokeDasharray={circumference} strokeDashoffset={circumference*(1-value/100)} style={{"--ring-full":circumference} as React.CSSProperties} transform="rotate(-90 50 50)"/></svg><strong>{approximate?'≈':''}{approximate?Math.round(value):value}%</strong>
 </div>;
}
function HorizonPreview(){
 const [selected,setSelected]=useState('GPT-6 Astra');
 const rows=horizons.rows,r=rows.find(v=>v.model===selected)!;
 const x=(date:string)=>57+((Date.parse(date)-Date.parse(rows[0].released))/(Date.parse(rows.at(-1)!.released)-Date.parse(rows[0].released)))*502;
 const y=(min:number)=>220-(Math.log10(min)/Math.log10(200000))*196;
 return <div className="story-chart-layout story-reveal"><div className="story-chart-main"><div className="flex flex-wrap justify-between gap-2 items-center"><p className="dz-meta">METR · TH1.1 + TH2 · 50% success horizon</p><select aria-label="Select horizon model" className="v2-select" value={selected} onChange={e=>setSelected(e.target.value)}>{rows.map(v=><option key={v.model}>{v.model}</option>)}</select></div>
 <svg className="story-chart" viewBox="0 0 590 250" role="img" aria-label="Logarithmic scatter chart of task horizons by model release date; whiskers represent 95 percent confidence intervals">
 {[1,10,60,600,6000,60000].map(v=><g key={v}><line x1="57" x2="559" y1={y(v)} y2={y(v)} stroke="var(--line-soft)"/><text x="49" y={y(v)+4} textAnchor="end" fill="var(--text-muted)" fontSize="12">{duration(v)}</text></g>)}
 <rect x="57" y={y(200000)} width="502" height={y(12000)-y(200000)} fill="var(--surface)"/><line x1="57" x2="559" y1={y(12000)} y2={y(12000)} stroke="var(--text-muted)" strokeDasharray="4 4"/><text x="63" y={y(12000)-6} fill="var(--text-muted)" fontSize="11">Suite limit · 200 h</text>
 {rows.map(v=><g key={v.model} className="story-point" onClick={()=>setSelected(v.model)}><title>{v.model}: {duration(v.minutes)}</title><line x1={x(v.released)} x2={x(v.released)} y1={y(v.low95)} y2={y(v.high95)} stroke={v.model===selected?'var(--accent)':'var(--text-muted)'} opacity={v.model===selected?1:.45}/><circle cx={x(v.released)} cy={y(v.minutes)} r={v.model===selected?6:3.5} fill={v.model===selected?'var(--accent)':'var(--text)'}/><circle cx={x(v.released)} cy={y(v.minutes)} r="12" fill="transparent"/></g>)}
 {['2024-05-13','2025-01-01','2026-01-01','2026-09-22'].map((d,i)=><text key={d} x={x(d)} y="240" textAnchor={i===0?'start':i===3?'end':'middle'} fontSize="12" fill="var(--text-muted)">{d.slice(0,7)}</text>)}
 </svg><p className="story-note">Log scale · model release dates · 95% confidence intervals</p></div><div className="story-chart-side"><p className="dz-meta">Estimated frontier doubling</p><p className="story-big">{horizons.trend.doublingMonths.toFixed(2)}<small> months</small></p><p className="story-note">95% CI {horizons.trend.low95.toFixed(2)}–{horizons.trend.high95.toFixed(2)} months</p><hr/><p className="dz-meta">{r.model}</p><p className="story-big small">{duration(r.minutes)}</p><p className="story-note">95% CI {duration(r.low95)}–{duration(r.high95)}</p><p className="dz-body text-sm mt-4">Human expert task duration at an estimated 50% AI success rate. Research-cycle duration remains unknown.</p><a className="v2-link" href={source('metr-q4')} target="_blank" rel="noreferrer">METR report ↗</a></div></div>;
}
function BenchmarkPreview(){
 const s=series('osworld-success');
 return <div className="story-reveal"><div className="story-benchmarks">{s.points.map((p,i)=><article key={p.label}><p className="dz-meta">{p.label}</p><Donut value={p.value} label={p.label+' OSWorld task success'} approximate={p.relation==='approximate'}/><p className="story-note">{i===0?'Earlier reported reference':i===1?'Reported frontier result':'Human reference'} · {p.relation==='approximate'?'approximate':'reported'}</p></article>)}</div><div className="story-detail"><p className="dz-body">OSWorld measures success on computer-use tasks. These percentages summarize the 2026 AI Index comparison, rather than a controlled longitudinal AI-research experiment.</p><a className="v2-link" href={source(s.sourceId)} target="_blank" rel="noreferrer">Stanford AI Index 2026 ↗</a></div></div>;
}
function HistoryPreview(){
 const s=series('metr-original-history');
 return <div className="story-reveal"><div className="story-history"><article><p className="dz-meta">GPT-2 · 2019</p><p className="story-big">2<small> seconds</small></p><p className="story-note">Estimated 50% task horizon</p></article><ArrowUpRight size={42}/><article><p className="dz-meta">o3 · 2025</p><p className="story-big">110<small> minutes</small></p><p className="story-note">Estimated 50% task horizon</p></article></div><div className="story-detail"><p className="dz-body">{s.limitation}</p><a className="v2-link" href={source(s.sourceId)} target="_blank" rel="noreferrer">Original METR paper (v3) ↗</a> <a className="v2-link ml-4" href={source('metr-time-horizon')} target="_blank" rel="noreferrer">Historical explorer ↗</a></div></div>;
}
export function NarrativeSignals(){
 const [tab,setTab]=useState('horizon');
 const tabs=[['horizon','Task horizon'],['benchmark','Benchmark pressure'],['history','2019–2025']];
 return <Section id="signals" kicker="02 / The signals" title="How fast is AI improving?" description="Explore three views of measured capability. Each measures a different part of the picture."><div className="story-panel"><div className="story-tabs" aria-label="Capability views">{tabs.map(([id,label])=><button key={id} onClick={()=>setTab(id)} aria-pressed={tab===id}>{label}</button>)}</div>{tab==='horizon'?<HorizonPreview/>:tab==='benchmark'?<BenchmarkPreview/>:<HistoryPreview/>}</div><a className="story-link" href="#/research/measurements">All measurements, uncertainty & downloads <ArrowUpRight size={16}/></a></Section>;
}
export function NarrativeEvidence(){
 const k=series('anthropic-al4').points[1].value,r=series('aide2-updates').points[0].value;
 return <Section id="evidence" kicker="03 / The current evidence" title="Where are we today?" description="The research loop is becoming more capable. Public evidence still leaves the central test of sustained, resource-adjusted acceleration unresolved.">
 <div className="story-evidence-grid"><article><p className="dz-meta">C / capability</p><p className="story-big">{horizons.trend.doublingMonths.toFixed(2)}<small> mo</small></p><h3 className="dz-h3 text-2xl">Growing task horizons</h3><p className="dz-body">METR frontier estimate; 95% CI 2.08–4.94 months. Measures capability in a task suite.</p><a className="v2-link" href={source('metr-q4')} target="_blank" rel="noreferrer">Independent evaluation ↗</a></article>
 <article><p className="dz-meta">K / loop closure</p><Donut value={k} label="AI-led work with human supervision at Anthropic"/><h3 className="dz-h3 text-2xl">AI-led work</h3><p className="dz-body">Anthropic, Aug 2026. 26% supervised AI-led work, 74% other levels. Internal weighted estimate.</p><a className="v2-link" href={source('anthropic-scaling')} target="_blank" rel="noreferrer">Developer report ↗</a></article>
 <article><p className="dz-meta">R / recursive gain</p><div className="story-big">{r}<small> changes</small></div><div className="story-seven" aria-label="Seven accepted changes">{Array.from({length:r},(_,i)=><i key={i}/>)}</div><h3 className="dz-h3 text-2xl">Bounded self-improvement</h3><p className="dz-body">Accepted modifications in one AIDE² research-agent run. General recursive gain remains unmeasured.</p><a className="v2-link" href={source('srikanth-aide2')} target="_blank" rel="noreferrer">Research preprint ↗</a></article>
 <article><p className="dz-meta">τ / generation time</p><p className="story-big unknown">—</p><h3 className="dz-h3 text-2xl">The missing signal</h3><p className="dz-body">A comparable series of validated, resource-matched research cycles has yet to be established.</p><a className="v2-link" href="#/research/threshold">What evidence is missing? ↗</a></article></div>
 <p className="story-note mt-5">Evidence snapshot · 25 Dec 2026. Measures have distinct scopes and cannot be combined into an overall probability.</p><a className="story-link" href="#/research/evidence">Explore the full evidence and all seven indicators <ArrowUpRight size={16}/></a>
 </Section>;
}
export function ExploreMore(){return <section className="border-t dz-rule"><div className="story-container story-explore"><a href="#/accelerator"><p className="dz-meta">Interactive timeline</p><h2 className="dz-h2 text-4xl sm:text-5xl">ACCELERATOR <ArrowUpRight/></h2><p className="dz-body mt-4">Follow AI development from 2012, across models, compute, agents and research.</p></a><a href="#/research"><p className="dz-meta">Research workspace</p><h2 className="dz-h2 text-4xl sm:text-5xl">Go deeper <ArrowUpRight/></h2><p className="dz-body mt-4">Evidence, thresholds, methods, experiments and complete data.</p></a></div></section>}
