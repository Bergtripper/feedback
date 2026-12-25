import React from 'react';
import {indicators} from '../model';
import horizons from '../data/horizons.json';
import {Section} from './ResearchUI';
export const assessmentDate='2026-12-25';
const readings:Record<string,{state:string;trend:string}>={
 capability:{state:'Increasing capability',trend:'Up · proxy evidence'},
 closure:{state:'Partial, supervised',trend:'Up · one developer'},
 'recursive-gain':{state:'Bounded evidence',trend:'Longitudinal trend unknown'},
 'generation-time':{state:'Unresolved',trend:'No comparable cycle series'},
 efficiency:{state:'Context-specific',trend:'Trend unknown'},
 verification:{state:'Mixed evidence',trend:'Trend unknown'},
 collective:{state:'Task-dependent',trend:'Research effect unknown'}
};
export function Monitor(){
 return <Section id="monitor" kicker={'State of evidence / '+assessmentDate} title="Is the loop speeding up?" description="AI systems contribute increasingly to research and development. Sustained, autonomous and resource-adjusted acceleration across successive validated improvements remains unestablished in the public evidence reviewed here.">
  <div className="grid gap-px border dz-rule v2-metric-grid sm:grid-cols-3">
    <article className="dz-bg p-5 sm:p-7"><p className="dz-meta">C / capability proxy</p><p className="dz-h2 text-5xl mt-3">{horizons.trend.doublingMonths.toFixed(2)}<span className="text-xl"> mo</span></p><p className="dz-body mt-3">METR combined task-horizon doubling estimate, 95% CI 2.08–4.94 months.</p><a className="v2-link" href="#/research/measurements">Explore measurements</a></article>
    <article className="dz-bg p-5 sm:p-7"><p className="dz-meta">K / internal delegation</p><p className="dz-h2 text-5xl mt-3">26%</p><p className="dz-body mt-3">Anthropic's AI-led work estimate, Aug 2026. Humans supervise.</p><a className="v2-link" href="https://www.anthropic.com/institute/measuring-pace-of-ai-development" target="_blank" rel="noreferrer">Developer methodology ↗</a></article>
    <article className="dz-bg p-5 sm:p-7"><p className="dz-meta">R / bounded experiment</p><p className="dz-h2 text-5xl mt-3">7</p><p className="dz-body mt-3">Accepted modifications during one reported AIDE² research-agent run.</p><a className="v2-link" href="https://arxiv.org/abs/2609.26457v1" target="_blank" rel="noreferrer">Research preprint ↗</a></article>
  </div>
  <div className="border-t dz-rule mt-10">
   {indicators.map(i=><article key={i.id} className="v2-indicator-row grid gap-3 border-b dz-rule py-5"><div><span className="dz-h2 text-4xl" style={{color:'var(--accent)'}}>{i.symbol}</span></div><div><h3 className="dz-h3 text-xl">{i.label}</h3><p className="dz-body mt-1 text-sm">{i.question}</p></div><div><span className="v2-status">{readings[i.id].state}</span><p className="dz-meta mt-3">{readings[i.id].trend}</p></div><p className="dz-body text-sm">{i.note}</p></article>)}
  </div>
  <p className="dz-body mt-5">These are editorial readings of a dated evidence snapshot. The figures have different scopes and cannot be aggregated into a common score or interpreted as probabilities.</p>
 </Section>
}
