import React,{useState} from 'react';
import data from '../data/horizons.json';
import measures from '../data/measurements.json';
import {sources,indicators} from '../model';
import {Section,Action,download} from './ResearchUI';
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:n<10?2:1});
const pointFmt=(n:number,relation:string)=>(relation==='less-than'?'<':relation==='approximate'?'≈':'')+fmt(n);
const fmtHours=(m:number)=>m<60?fmt(m)+' min':fmt(m/60)+' h';
const escCSV=(s:unknown)=>'"'+String(s??'').replaceAll('"','""')+'"';
export function QuantSignals(){
 const [frontier,setFrontier]=useState(false),[selected,setSelected]=useState('GPT-6 Astra'),[filter,setFilter]=useState('all');
 const rows=data.rows.filter(r=>!frontier||r.frontier);
 const d=rows.find(r=>r.model===selected)??rows.at(-1)!;
 const minDate=Date.parse(data.rows[0].released),maxDate=Date.parse(data.rows.at(-1)!.released);
 const x=(date:string)=>68+(Date.parse(date)-minDate)/(maxDate-minDate)*760;
 const y=(m:number)=>290-(Math.log10(m)/Math.log10(200000))*260;
 const series=measures.series.filter(s=>filter==='all'||s.indicator===filter);
 return <Section id="signals" kicker="Monitor / numerical evidence" title="Measure the signal." description="Metrics are grouped by their original population, method and unit. No line connects incompatible benchmark versions. Dates, confidence intervals and gaps remain visible.">
  <div className="border dz-rule p-5 sm:p-8">
   <div className="grid gap-6 lg:grid-cols-[2fr_1fr]"><div><p className="dz-meta">METR · TH1.1 + TH2 · 20 NOV 2026</p><h3 className="dz-h3 text-3xl mt-2">50% task-completion horizon</h3><p className="dz-body mt-3">Human expert task duration at an estimated 50% agent success rate. Vertical bars show 95% confidence intervals.</p></div><div><p className="dz-meta">Frontier trend estimate</p><p className="dz-h2 text-5xl mt-2">{data.trend.doublingMonths.toFixed(2)} mo</p><p className="dz-body mt-2">95% CI {data.trend.low95.toFixed(2)}–{data.trend.high95.toFixed(2)} months</p></div></div>
   <div className="flex flex-wrap gap-3 items-center mt-6"><label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={frontier} onChange={e=>setFrontier(e.target.checked)}/> Frontier subset</label><label className="text-sm ml-auto">Model <select aria-label="Select model" value={d.model} onChange={e=>setSelected(e.target.value)} className="v2-select ml-2">{rows.map(r=><option key={r.model}>{r.model}</option>)}</select></label></div>
   <svg viewBox="0 0 860 340" className="w-full mt-6" role="img" aria-label="Logarithmic scatter plot of METR 50 percent time horizons by model release date, with 95 percent confidence intervals.">
    {[1,10,60,600,6000,60000].map(v=><g key={v}><line x1="68" x2="828" y1={y(v)} y2={y(v)} stroke="var(--line-soft)"/><text x="58" y={y(v)+4} textAnchor="end" fill="var(--text-muted)" fontSize="13">{fmtHours(v)}</text></g>)}
    <rect x="68" y={y(200000)} width="760" height={y(data.taskLimitMinutes)-y(200000)} fill="var(--surface)" opacity=".8"/><line x1="68" x2="828" y1={y(data.taskLimitMinutes)} y2={y(data.taskLimitMinutes)} stroke="var(--text-muted)" strokeDasharray="4 5"/><text x="74" y={y(data.taskLimitMinutes)-6} fill="var(--text-muted)" fontSize="12">Suite limit · 200 h</text>
    {['2024-05-13','2025-01-01','2026-01-01','2026-09-22'].map(date=><text key={date} x={x(date)} y="315" textAnchor={date===data.rows[0].released?'start':date===data.rows.at(-1)!.released?'end':'middle'} fontSize="12" fill="var(--text-muted)">{date.slice(0,7)}</text>)}
    {rows.map(r=><g key={r.model} opacity={r.model===d.model?1:r.frontier ? .8 : .45} onClick={()=>setSelected(r.model)} style={{cursor:'pointer'}}><title>{r.model}: {fmtHours(r.minutes)} (95% CI {fmtHours(r.low95)}–{fmtHours(r.high95)})</title><line x1={x(r.released)} x2={x(r.released)} y1={y(r.low95)} y2={y(r.high95)} stroke={r.model===d.model?'var(--accent)':'var(--text-muted)'} strokeWidth={r.model===d.model?2.5:1.5}/><circle cx={x(r.released)} cy={y(r.minutes)} r={r.model===d.model?6:4} fill={r.model===d.model?'var(--accent)':'var(--text)'}/><circle cx={x(r.released)} cy={y(r.minutes)} r="12" fill="transparent"/></g>)}
    <text x="448" y="337" textAnchor="middle" fill="var(--text-muted)" fontSize="12">Model release date</text>
   </svg>
   <div className="border-t dz-rule pt-5 grid gap-4 sm:grid-cols-3"><div><p className="dz-meta">Selected / {d.released}</p><p className="dz-h3 text-2xl mt-2">{d.model}</p></div><div><p className="dz-meta">Estimated horizon</p><p className="dz-h3 text-2xl mt-2">{fmtHours(d.minutes)}</p></div><div><p className="dz-meta">95% confidence interval</p><p className="dz-h3 text-xl mt-2">{fmtHours(d.low95)} – {fmtHours(d.high95)}</p></div></div>
   <p className="dz-body mt-5">{data.limitation} A probability-80% horizon series is unavailable in this specific data export.</p>
   <div className="flex flex-wrap gap-2 mt-6"><a className="v2-action dz-meta" href={data.sourceUrl} target="_blank" rel="noreferrer">Original figure data ↗</a><a className="v2-action dz-meta" href={sources.find(s=>s.id===data.sourceId)!.url} target="_blank" rel="noreferrer">Report ↗</a><Action onClick={()=>download('metr-q4-horizons.json',JSON.stringify(data,null,2))}>Download JSON</Action><Action onClick={()=>download('metr-q4-horizons.csv',['model,release_date,frontier,minutes,low_95_minutes,high_95_minutes',...data.rows.map(r=>[r.model,r.released,r.frontier,r.minutes,r.low95,r.high95].map(escCSV).join(','))].join('\n'),'text/csv')}>Download CSV</Action></div>
   <details className="mt-6 border-t dz-rule pt-5"><summary className="cursor-pointer font-semibold">Model data table ({rows.length})</summary><div className="v2-table-wrap mt-3"><table className="v2-table"><thead><tr>{['Model','Release','50% horizon (min)','95% low','95% high','Frontier'].map(v=><th key={v}>{v}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.model}><td>{r.model}</td><td>{r.released}</td><td>{fmt(r.minutes)}</td><td>{fmt(r.low95)}</td><td>{fmt(r.high95)}</td><td>{r.frontier?'Yes':'No'}</td></tr>)}</tbody></table></div></details>
  </div>
  <div className="mt-12 flex flex-wrap items-center justify-between gap-3"><h3 className="dz-h3 text-3xl">Additional measurement series</h3><label className="text-sm">Indicator <select value={filter} onChange={e=>setFilter(e.target.value)} className="v2-select ml-2"><option value="all">All</option>{indicators.filter(i=>i.id!=='capability').map(i=><option key={i.id} value={i.id}>{i.symbol} · {i.label}</option>)}</select></label></div>
  <p className="dz-body mt-3">Each card preserves its original scope. Developer reports and research-team reports are identified explicitly.</p>
  <div className="mt-6 grid sm:grid-cols-2 gap-px border dz-rule v2-metric-grid">
   {series.map(s=><article key={s.id} className="p-5 sm:p-7 dz-bg"><p className="dz-meta">{indicators.find(i=>i.id===s.indicator)?.symbol} · {s.kind} · {s.provenance}</p><h4 className="dz-h3 text-2xl mt-3">{s.label}</h4>
    <div className="mt-5 grid gap-2" style={{gridTemplateColumns:'repeat('+s.points.length+',minmax(0,1fr))'}}>{s.points.map(p=><div key={p.label}><p className="dz-h2 text-4xl">{pointFmt(p.value,p.relation)}</p><p className="dz-meta mt-2">{p.label}</p>{p.date&&<p className="dz-meta mt-1">{p.date}</p>}</div>)}</div>
    <p className="dz-meta mt-4">{s.unit}</p><p className="dz-body mt-4">{s.method} {s.limitation}</p><p className="dz-meta mt-3">Uncertainty / not quantified in this record</p><a className="v2-link" href={sources.find(x=>x.id===s.sourceId)?.url} target="_blank" rel="noreferrer">Primary report ↗</a>
   </article>)}
   {!series.length&&<p className="p-6 dz-bg dz-body">No comparable resource-adjusted generation-time series has been identified in this review. A missing measurement is not zero.</p>}
  </div>
  <div className="mt-6"><Action onClick={()=>download('feedback-measurements.json',JSON.stringify({ ...measures,sources:sources.filter(s=>measures.series.some(m=>m.sourceId===s.id))},null,2))}>Download measurement registry</Action></div>
 </Section>
}
