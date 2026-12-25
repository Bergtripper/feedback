import React from 'react';
import {Section,Action,download} from './ResearchUI';
import {evidence,indicators,sources} from '../model';
import horizons from '../data/horizons.json';
import measurements from '../data/measurements.json';
export function ResearchNotes(){
 return <Section id="notes" kicker="Research notes / 2026-12-25" title="The evidence has changed. The question remains." description="The v2 review contrasts capability trends with measures of work delegation and the production of successive validated improvements.">
  <div className="grid lg:grid-cols-3 gap-px border dz-rule v2-metric-grid">
   <article className="p-6 dz-bg"><p className="dz-meta">20 Nov 2026 · METR</p><h3 className="dz-h3 text-2xl mt-3">A wider task suite</h3><p className="dz-body mt-4">METR's expanded task suite yields a rapidly increasing horizon trend. It also exposes uncertainty in generalization and judgment. The release-date curve is a capability proxy.</p><a className="v2-link" href={sources.find(s=>s.id==='metr-q4')!.url} target="_blank" rel="noreferrer">Read source ↗</a></article>
   <article className="p-6 dz-bg"><p className="dz-meta">15 Dec 2026 · Anthropic</p><h3 className="dz-h3 text-2xl mt-3">Delegation at a frontier lab</h3><p className="dz-body mt-4">The reported internal adoption of agent teams is substantial. Attribution remains difficult because agent resources, tool access and workflows also changed.</p><a className="v2-link" href={sources.find(s=>s.id==='anthropic-scaling')!.url} target="_blank" rel="noreferrer">Read source ↗</a></article>
   <article className="p-6 dz-bg"><p className="dz-meta">22 Sep 2026 · AIDE²</p><h3 className="dz-h3 text-2xl mt-3">A bounded recursive loop</h3><p className="dz-body mt-4">A reported sequence of accepted research-agent improvements transfers to held-out domains. The remaining test is causal improvement production over time, including failed attempts and matched budgets.</p><a className="v2-link" href={sources.find(s=>s.id==='srikanth-aide2')!.url} target="_blank" rel="noreferrer">Read paper ↗</a></article>
  </div>
  <p className="dz-body mt-6">Editorial conclusion: current public data justify tracking the conditions for recursive acceleration. They do not establish a general autonomous acceleration rate.</p>
 </Section>
}
export function DataAccess(){
 return <Section id="data" kicker="Versioned data / v2.1" title="Inspect the record." description="Download the complete evidence registry, individual measurements and the methods behind the assessment. The data are versioned in Git.">
  <div className="flex flex-wrap gap-3"><Action onClick={()=>download('feedback-evidence-v2.1.json',JSON.stringify({schemaVersion:2,reviewedAt:'2026-12-25',indicators,evidence,sources,horizons,measurements},null,2))}>Complete research snapshot (JSON)</Action><a className="v2-action dz-meta" href="https://github.com/Bergtripper/feedback/tree/main/docs" target="_blank" rel="noreferrer">Research methods in Git ↗</a></div>
  <p className="dz-body mt-5">The source-drift check produces a candidate review artifact. Human editorial review is required before changes to sources, thresholds or empirical interpretations enter the published record. The reviewed date is separate from all observation and release dates.</p>
 </Section>
}
