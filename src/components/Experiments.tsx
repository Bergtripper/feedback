import React from 'react';
import {Section,Action,download} from './ResearchUI';
const protocol={
 schemaVersion:1,study:'DOTZERO / NeuralBridge',status:'proposed, untested for R&D acceleration',
 question:'Does direct inter-model communication improve research-task performance at matched resource budgets?',
 arms:['single model with full budget','independent best-of-k','text-mediated team','direct-representation team'],
 outcomes:['held-out verified task success','compute and wall-clock time','human interventions','verification errors','cost / memory'],
 controls:['same task splits and seeds','equal total inference budget including bridge training and coordination','same evaluator, hidden evaluation','report all runs, failures and variance'],
 reportFields:['experiment_id','protocol_version','run_date','model_versions','dataset_version','seed','arm','resource_budget','resource_use','outcomes','uncertainty','limitations','public_artifact_url']
};
export function Experiments(){
 return <Section id="experiments" kicker="DOTZERO / Experimental research" title="From observation to experiment." description="FEEDBACK records external evidence. NeuralBridge investigates communication between AI systems. Their connection is a testable hypothesis about collective performance, rather than a demonstrated improvement in research autonomy.">
  <div className="grid lg:grid-cols-[1fr_1.5fr] border dz-rule"><article className="p-6 sm:p-8"><p className="dz-meta">NeuralBridge / study</p><h3 className="dz-h2 text-4xl mt-3">Communication across models.</h3><p className="dz-body mt-5">The study explores whether models can pass information through internal representations. FEEDBACK will only classify a resulting gain under N, E or V after a matched-budget comparison on an appropriate task and independent evaluation.</p><a className="v2-action dz-meta mt-6 inline-block" href="https://neuralbridge-study.silkydream32.chatgpt.site/" target="_blank" rel="noreferrer">Study website ↗</a></article>
   <article className="p-6 sm:p-8 border-t lg:border-t-0 lg:border-l dz-rule"><span className="v2-status">Proposed protocol · no result claimed</span><h3 className="dz-h3 text-3xl mt-5">Compare architectures under equal budgets.</h3><p className="dz-body mt-4">{protocol.question}</p><div className="grid sm:grid-cols-2 gap-6 mt-6"><div><p className="dz-meta mb-2">Comparison arms</p><ul className="list-disc pl-5 text-sm space-y-2">{protocol.arms.map(a=><li key={a}>{a}</li>)}</ul></div><div><p className="dz-meta mb-2">Primary measurements</p><ul className="list-disc pl-5 text-sm space-y-2">{protocol.outcomes.map(a=><li key={a}>{a}</li>)}</ul></div></div><p className="dz-body mt-5">Controls include held-out tasks, repeated seeds, audited resource accounting and a common evaluator. Direct communication must earn its advantage against the strongest comparable baseline.</p><div className="mt-5"><Action onClick={()=>download('neuralbridge-evaluation-protocol.json',JSON.stringify(protocol,null,2))}>Download proposed protocol</Action></div></article></div>
  <p className="dz-body mt-6">DOTZERO results will be tagged separately from third-party evidence. No private run records are imported into this public dataset. Absence of public results is an unresolved measurement, not a negative result.</p>
 </Section>
}
