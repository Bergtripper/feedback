// Abstract sensitivity model. No empirical calibration or operational AI training.
export type Parameters = {
  initial: number; closure: number; potential: number; efficiency: number;
  verification: number; collective: number; elasticity: number; diminishing: number;
  compression: number; floor: number; loss: number; external: number; cycles: number;
};
export type Row = { cycle: number; elapsed: number; capability: number; duration: number; recursiveGain: number; net: number };
export const defaults: Parameters = {
  initial: 1, closure: .55, potential: .15, efficiency: 1, verification: .9, collective: 1,
  elasticity: 1, diminishing: .25, compression: .5, floor: .25, loss: .02, external: .01, cycles: 12
};
export const presets: Record<string, Parameters> = {
  'Constrained': defaults,
  'Stagnation': {...defaults, potential:0,loss:0,external:0},
  'Diminishing returns': {...defaults, closure:.8, diminishing:1.5, elasticity:.2,compression:0,loss:0,external:0},
  'Linear': {...defaults, closure:1, elasticity:0,diminishing:0,compression:0,verification:1,loss:0,external:0},
  'Exponential': {...defaults, closure:1, elasticity:1,diminishing:0,compression:0,verification:1,loss:0,external:0},
  'Accelerating': {...defaults, closure:1, elasticity:1.2,diminishing:0,compression:.7,verification:1,loss:0,external:0},
  'Regression': {...defaults, closure:.9, verification:.25, loss:.08,external:0}
};
export const limits = {
  initial:[.25,4], closure:[0,1],potential:[0,.3], efficiency:[.25,2],
  verification:[0,1],collective:[.25,1.5],elasticity:[0,1.3],diminishing:[0,2],
  compression:[0,1],floor:[.1,1],loss:[0,.2],external:[0,.1],cycles:[1,30]
} as const;
export type Result = {rows: Row[]; stop: 'completed'|'depleted'|'numerical limit'};
export function simulate(p: Parameters, feedback = true): Result {
  for (const key of Object.keys(limits) as (keyof Parameters)[]) {
    const [min,max] = limits[key];
    if (!Number.isFinite(p[key]) || p[key]<min || p[key]>max) throw new RangeError(key);
  }
  if (!Number.isInteger(p.cycles)) throw new RangeError('cycles');
  let capability = p.initial, elapsed = 0;
  const rows: Row[] = [{cycle:0, elapsed, capability, duration:0, recursiveGain:0, net:0}];
  for(let cycle=1;cycle<=p.cycles;cycle++){
    // The control freezes the productive feedback multiplier and the time compression at their initial state.
    const a=feedback?capability/p.initial:1;
    const duration=p.floor+(1-p.floor)*Math.pow(Math.max(.01,a),-p.compression);
    const candidates=p.initial*p.closure*p.potential*p.efficiency*p.collective*Math.pow(a,p.elasticity)/(1+p.diminishing*Math.max(0,a-1));
    // V is a scenario parameter for validity of accepted changes; invalid changes incur symmetric loss.
    const recursive=candidates*(2*p.verification-1);
    const net=recursive-p.loss*capability+p.external*p.initial*duration;
    const next=Math.max(0,capability+net);
    elapsed+=duration;
    rows.push({cycle,elapsed,capability:next,duration,recursiveGain:recursive/capability,net:next-capability});
    capability=next;
    if(capability<=p.initial*.01) return {rows,stop:'depleted'};
    if(!Number.isFinite(capability)||capability>1e6) return {rows,stop:'numerical limit'};
  }
  return {rows,stop:'completed'};
}
// Compare at the same simulated elapsed time. Between completed cycles the last validated state persists.
export function atTime(rows: Row[], t: number) {
  return rows.reduce((last,r)=>r.elapsed<=t?r:last,rows[0]);
}
export function csv(rows:Row[]) {
  return ['cycle,elapsed_baseline_units,capability_index,cycle_duration,recursive_gain,net_change',...rows.map(r=>[r.cycle,r.elapsed,r.capability,r.duration,r.recursiveGain,r.net].join(','))].join('\n');
}

// Three-control teaching view. C and experiment scale govern gross opportunity;
// K governs the share of that opportunity handled by the loop.
export function simpleParameters(capability:number,closure:number,scale:number):Parameters{
 for(const v of [capability,closure,scale])if(!Number.isFinite(v)||v<0||v>100)throw new RangeError('Simple controls');
 return {...defaults,initial:1,closure:closure/100,potential:.3*(capability/100)*(scale/100),cycles:5};
}
