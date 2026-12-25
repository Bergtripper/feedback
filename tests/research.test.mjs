import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {simulate,presets,defaults,atTime,limits,csv,simpleParameters} from '../src/simulator.ts';
import {evidence,indicators,sources} from '../src/model.ts';
const json=name=>JSON.parse(readFileSync(new URL('../src/data/'+name+'.json',import.meta.url),'utf8'));
const horizons=json('horizons'),measurements=json('measurements');
test('unique, resolvable evidence records and indicator mappings',()=>{
 for(const a of [sources,evidence,indicators])assert.equal(a.length,new Set(a.map(x=>x.id)).size);
 assert.equal(indicators.length,7);
 for(const e of evidence){assert.ok(e.sourceIds.length);assert.ok(e.sourceIds.every(id=>sources.some(s=>s.id===id)));assert.ok(indicators.some(i=>i.id===e.indicator&&i.evidenceIds.includes(e.id)));assert.ok(e.limitation);}
 for(const i of indicators)for(const id of i.evidenceIds)assert.ok(evidence.some(e=>e.id===id&&e.indicator===i.id));
 for(const source of sources)assert.match(source.url,/^https:\/\//);
});
test('horizon data preserve model release ordering and confidence interval semantics',()=>{
 assert.equal(horizons.successProbability,.5);assert.equal(horizons.rows.length,15);
 assert.ok(sources.some(s=>s.id===horizons.sourceId));
 assert.equal(new Set(horizons.rows.map(r=>r.model)).size,horizons.rows.length);
 horizons.rows.forEach((r,i)=>{assert.ok(r.low95>0&&r.low95<=r.minutes&&r.minutes<=r.high95);if(i)assert.ok(r.released>=horizons.rows[i-1].released);});
 assert.equal(horizons.rows.find(r=>r.model==='GPT-6 Astra').minutes,2416.33);
 assert.ok(horizons.trend.low95<=horizons.trend.doublingMonths&&horizons.trend.doublingMonths<=horizons.trend.high95);
});
test('measurement metadata, inequality bounds, missing dates and scope retained',()=>{
 for(const s of measurements.series){assert.ok(sources.some(x=>x.id===s.sourceId));assert.ok(indicators.some(x=>x.id===s.indicator));assert.ok(s.method&&s.limitation&&s.unit&&s.provenance);for(const p of s.points){assert.ok(Number.isFinite(p.value));assert.ok(['equal','less-than','approximate'].includes(p.relation));assert.ok(p.date===null||/^\d{4}-\d{2}$/.test(p.date));}}
 assert.equal(measurements.series.find(s=>s.id==='anthropic-al4').points[0].relation,'less-than');
 assert.ok(!measurements.series.some(s=>s.indicator==='generation-time'));
});
test('all presets are deterministic, finite and respect positive cycle floor',()=>{
 for(const p of Object.values(presets)){const out=simulate(p);assert.deepEqual(out,simulate(p));assert.ok(out.rows.length<=p.cycles+1);for(const [i,r] of out.rows.entries()){assert.ok(Object.values(r).every(Number.isFinite));assert.ok(r.capability>=0);if(i){assert.ok(r.duration>=p.floor-1e-12);assert.ok(r.elapsed>out.rows[i-1].elapsed);}}}
});
test('no endogenous gain at K=0, matched control and scenario identical when feedback disabled by parameters',()=>{
 const p={...defaults,closure:0,loss:0,external:0};assert.ok(simulate(p).rows.every(r=>r.capability===p.initial&&r.recursiveGain===0));
 const linear=presets.Linear;assert.deepEqual(simulate(linear),simulate(linear,false));
});
test('presets show stagnant, diminishing, linear, exponential, accelerating and regressing behavior',()=>{
 const last=p=>simulate(p).rows.at(-1);
 assert.equal(last(presets.Stagnation).capability,presets.Stagnation.initial);
 const d=simulate(presets['Diminishing returns']).rows;assert.ok(d[2].net<d[1].net);
 const l=simulate(presets.Linear).rows;assert.ok(Math.abs(l[4].net-l[1].net)<1e-10);
 const e=simulate(presets.Exponential).rows;assert.ok(Math.abs(e[4].capability/e[3].capability-e[3].capability/e[2].capability)<1e-10);
 const a=simulate(presets.Accelerating).rows;assert.ok(a[4].duration<a[3].duration);assert.ok(a[4].capability/a[3].capability>a[3].capability/a[2].capability);
 assert.ok(last(presets.Regression).capability<presets.Regression.initial);
});
test('no time travel, invalid parameters rejected, and numerical runaway bounded',()=>{
 const r=simulate(defaults).rows;assert.equal(atTime(r,0).cycle,0);assert.equal(atTime(r,r[2].elapsed).cycle,2);
 for(const key of Object.keys(limits)){assert.throws(()=>simulate({...defaults,[key]:NaN}));}
 assert.throws(()=>simulate({...defaults,cycles:3.5}));
 const high=simulate({...presets.Accelerating,efficiency:2,collective:1.5,potential:.3,elasticity:1.3,cycles:30});
 assert.equal(high.stop,'numerical limit');assert.ok(high.rows.length<=31);
 assert.equal(csv(r).split('\n').length,r.length+1);
});

test('three-control teaching view uses the same model with exactly five cycles and valid mapped inputs',()=>{
 for(const c of [0,50,100])for(const k of [0,50,100])for(const s of [0,50,100]){
   const p=simpleParameters(c,k,s),result=simulate(p);
   assert.equal(result.rows.length,6);
   assert.equal(p.closure,k/100);
   assert.ok(Math.abs(p.potential-.3*c/100*s/100)<1e-12);
   assert.ok(result.rows.every(r=>Object.values(r).every(Number.isFinite)));
   if(c===0||k===0||s===0)assert.ok(result.rows.every(r=>r.recursiveGain===0));
 }
 assert.throws(()=>simpleParameters(101,50,50));assert.throws(()=>simpleParameters(0,NaN,0));
 assert.ok(simulate(simpleParameters(100,100,100)).rows.at(-1).duration<1);
});
test('restored historical proxies stay separate and preserve original units',()=>{
 const os=measurements.series.find(s=>s.id==='osworld-success');
 assert.equal(os.indicator,'capability');assert.equal(os.points[0].relation,'approximate');
 assert.ok(os.points.every(p=>p.value>=0&&p.value<=100));
 const hist=measurements.series.find(s=>s.id==='metr-original-history');
 assert.equal(hist.unit,'seconds of human expert task duration');
 assert.equal(hist.points[0].value,2);assert.equal(hist.points[1].value,6600);
 assert.notEqual(hist.sourceId,horizons.sourceId);
});
