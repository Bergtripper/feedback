import {readFile,mkdir,writeFile} from 'node:fs/promises';
const local=JSON.parse(await readFile(new URL('../src/data/horizons.json',import.meta.url),'utf8'));
// Produce a candidate report; never overwrite the reviewed dataset.
const output=new URL('../research-review/',import.meta.url);
await mkdir(output,{recursive:true});
let figureCheckFailed=false;
try {
const response=await fetch(local.sourceUrl,{signal:AbortSignal.timeout(30000)});
if(!response.ok)throw Error('METR figure HTTP '+response.status);
const source=await response.json();
const tables=source.panels?.[0]?.tables;
const rows=tables?.find(t=>t.name==='models')?.rows;
const trend=tables?.find(t=>t.name==='frontier trends')?.rows?.[0];
if(!Array.isArray(rows)||!rows.length||!trend)throw Error('Unexpected upstream schema; editorial review required.');
if(rows.some(r=>r.series!=='TH1.1 and TH2'||typeof r.model!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.released)||typeof r.frontier!=='boolean'||![r.horizon_minutes,r.horizon_minutes_low_95,r.horizon_minutes_high_95].every(Number.isFinite)||r.horizon_minutes_low_95<=0||r.horizon_minutes_low_95>r.horizon_minutes||r.horizon_minutes>r.horizon_minutes_high_95))throw Error('Invalid upstream observations.');
const candidate=rows.map(r=>({model:r.model,released:r.released,frontier:r.frontier,minutes:r.horizon_minutes,low95:r.horizon_minutes_low_95,high95:r.horizon_minutes_high_95}));
const trendCandidate={doublingMonths:trend.doubling_months,low95:trend.doubling_months_low_95,high95:trend.doubling_months_high_95,from:trend.from,to:trend.to,rSquared:trend.r_squared};
if(![trendCandidate.doublingMonths,trendCandidate.low95,trendCandidate.high95,trendCandidate.rSquared].every(Number.isFinite)||trendCandidate.low95<=0||trendCandidate.low95>trendCandidate.doublingMonths||trendCandidate.high95<trendCandidate.doublingMonths)throw Error('Invalid trend schema');
const changed=JSON.stringify(candidate)!==JSON.stringify(local.rows)||JSON.stringify(trendCandidate)!==JSON.stringify(local.trend);
await writeFile(new URL('metr-candidate.json',output),JSON.stringify({checkedAt:new Date().toISOString(),sourceUrl:local.sourceUrl,changed,rows:candidate,trend:trendCandidate},null,2));
console.log(changed?'METR data changed. Review candidate artifact before updating the registry.':'METR reviewed figures unchanged.');
}catch(e){figureCheckFailed=true;await writeFile(new URL('metr-figure-error.txt',output),e.message);console.error('METR figure check failed: '+e.message);}
// Discover newly published relevant material from the arXiv API and the official METR blog.
// A source outage is reported separately so a stale feed cannot masquerade as an unchanged feed.
const feeds=[
 ['metr','https://metr.org/blog/'],
 ['arxiv','https://export.arxiv.org/api/query?search_query=all%3A%22AI%20R%26D%22%20OR%20all%3A%22recursive%20self-improvement%22&start=0&max_results=20&sortBy=submittedDate&sortOrder=descending']
];
for(const [id,url] of feeds){
 try{
  const r=await fetch(url,{signal:AbortSignal.timeout(30000)});
  if(!r.ok)throw Error('HTTP '+r.status);
  const body=await r.text();
  if(id==='metr'){
   if(!/<html\b/i.test(body)||!body.includes('metr.org')&&!body.includes('METR'))throw Error('Unexpected METR blog format');
   const links=[...new Set([...body.matchAll(/href=["'](\/blog\/[^"'#?]+)["']/g)].map(m=>new URL(m[1],url).href))];
   if(!links.length)throw Error('No METR article links extracted');
   await writeFile(new URL('metr-blog-links.json',output),JSON.stringify({checkedAt:new Date().toISOString(),links},null,2));
  }else{
   if(!/<(?:rss|feed|rdf:RDF)\b/i.test(body))throw Error('Unexpected feed format');
   await writeFile(new URL(id+'-feed.xml',output),body);
  }
  console.log(id+' source candidates saved.');
 }catch(e){console.warn(id+' source check unavailable: '+e.message);await writeFile(new URL(id+'-error.txt',output),e.message);}
}

if(figureCheckFailed)process.exitCode=1;
