// RadarSeq views/content — ported 1:1 from approved HTML design; same markup, classes, graphs, photos.
// @ts-nocheck
function assetPath(path){return (process.env.NEXT_PUBLIC_BASE_PATH||"")+path}
export function initRadarSeqSite(){


var ICONS={
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20v-7M11 20V5M17 20v-10M3 20h18"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/></svg>',
 people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 5.2a3.5 3.5 0 0 1 0 6.1M18.5 15.4c1.6.7 2.6 2.2 3 4.6"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 3l9 8M6 9.5V21h12V9.5M10 21v-6h4v6"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 10h3a2 2 0 0 1 2 2v9M3 21h18M8.5 7h3M8.5 11h3M8.5 15h3"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
 globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>',
 brain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 4a3 3 0 0 0-3 3c-1.7.5-3 2-3 4a4.5 4.5 0 0 0 2 3.8V17a3 3 0 0 0 3 3h1V4H9zM15 4a3 3 0 0 1 3 3c1.7.5 3 2 3 4a4.5 4.5 0 0 1-2 3.8V17a3 3 0 0 1-3 3h-1V4h1z"/></svg>'
};
var SOLUTIONS=[
 {id:"churn",title:"Customer Churn & Retention",outcome:"Keep more customers, spend retention budget where it works.",status:"done",statusLabel:"Research-validated",img:assetPath("/images/original/img-9b7df36186.jpg"),alt:"Customer service adviser speaking with a customer",
  short:"Spot customers who are about to leave — weeks before they do — and act while there is still time to keep them.",
  problem:"By the time a customer closes an account or stops using your service, it is usually too late. Traditional reports tell you who left last month; they do not warn you who is drifting away right now. Replacing a lost customer costs far more than keeping one.",
  how:"RadarSeq reads the sequence of each customer's activity over time — logins, transactions, support contact, product use — and learns the patterns that come before churn. Every customer gets a live risk score, the reasons behind it, and a suggested next action for your team.",
  benefits:["Early warning list: who needs attention this week, ranked by risk and value","Clear reasons for every score, so staff know what to say and offer","Risk tracked over time, so you can see whether an intervention worked","Focus retention spend on the customers most likely to respond"],demo:true},
 {id:"loan",title:"Loan Risk Management",outcome:"Support borrowers earlier and protect your loan book.",status:"live",statusLabel:"In implementation",img:assetPath("/images/original/img-53d8bcda3c.jpg"),alt:"Hand holding a model house with a key",
  short:"Watch loan risk change over time, not just on the day the loan was approved.",
  problem:"A borrower who was low-risk at approval can become high-risk months later — income changes, missed payments elsewhere, rising balances. Static credit checks miss this drift until arrears appear.",
  how:"RadarSeq follows each borrower's behaviour as a timeline and flags gradual changes in risk, so lenders can offer support early — a payment plan, a check-in call — before a missed payment becomes a default. This module is being added gradually as the project progresses.",
  benefits:["Continuous risk monitoring between formal reviews","Gradual-change alerts, not just sudden default warnings","Earlier, kinder interventions that protect both borrower and lender","Portfolio view: where risk is concentrating across your book"]},
 {id:"fraud",title:"Fraud & AML Monitoring",outcome:"Catch build-up patterns with fewer false alarms.",status:"future",statusLabel:"Active research",img:assetPath("/images/original/img-ceeebd0ce1.jpg"),alt:"Glowing digital padlock over a network",
  short:"Detect suspicious patterns as they build, with fewer false alarms for your compliance team.",
  problem:"Fraud and money-laundering rarely happen in a single transaction. They build up as a sequence of small, unusual steps. Rule-based systems either miss the pattern or flood analysts with false alerts.",
  how:"RadarSeq models normal behaviour over time for each account and highlights sequences that break the pattern, explaining which steps triggered the alert so investigators can act fast and evidence their decisions.",
  benefits:["Sequence-aware detection that catches build-up patterns","Explainable alerts that support AML casework and audits","Fewer false positives, so analysts focus on real risk","Real-time monitoring across accounts and channels"]},
 {id:"property",title:"Property & Collateral Risk",outcome:"Know when collateral cover is thinning, before it matters.",status:"future",statusLabel:"Active research",img:assetPath("/images/original/img-dc37ec9b25.jpg"),alt:"Modern residential apartment buildings",
  short:"Keep an eye on the changing value and risk of property held as collateral.",
  problem:"Property values move with local markets, interest rates and neighbourhood change. A valuation from two years ago may no longer reflect what collateral is worth today, leaving lenders exposed without knowing it.",
  how:"RadarSeq will track property and area signals over time to estimate how collateral risk is moving between formal valuations, flagging portfolios where cover is thinning. This is an active research area: tenant behaviour, income and market conditions connected over time.",
  benefits:["Between-valuation risk tracking for secured lending","Early flags where loan-to-value cover is eroding","Area-level trend insight for portfolio planning","Prioritised revaluation lists instead of blanket reviews"]}
];
var CUSTOMERS=[
 {id:"DEMO-104",name:"Customer A",segment:"Premium current account",score:87,trend:[22,28,35,44,58,71,87],action:"Call within 48 hours — offer review meeting",factors:[["App logins down 70% in 30 days",82],["Salary credit stopped",74],["Support complaint unresolved",61],["Card spend halved",55]]},
 {id:"DEMO-103",name:"Customer B",segment:"Savings + mortgage",score:76,trend:[30,34,40,47,55,66,76],action:"Send retention offer — rate review",factors:[["Savings balance falling steadily",78],["Mortgage comparison searches",64],["Direct debits cancelled (2)",58],["Branch visits stopped",40]]},
 {id:"DEMO-106",name:"Customer C",segment:"Business account",score:63,trend:[25,29,33,42,48,57,63],action:"Relationship manager check-in",factors:[["Transaction volume down 45%",69],["Overdraft use rising",57],["Fewer invoice payments",49],["Support tickets increasing",44]]},
 {id:"DEMO-105",name:"Customer D",segment:"Student account",score:41,trend:[38,36,39,42,40,43,41],action:"Monitor — nudge with budgeting tips",factors:[["Spending pattern changed",46],["App engagement slightly down",38],["No savings transfers recently",33],["Part-time income irregular",29]]},
 {id:"DEMO-101",name:"Customer E",segment:"Premium current account",score:18,trend:[24,22,20,21,19,18,18],action:"No action — healthy engagement",factors:[["Stable salary credits",12],["Regular savings transfers",10],["High app engagement",8],["Products actively used",6]]},
 {id:"DEMO-102",name:"Customer F",segment:"Savings account",score:29,trend:[35,33,31,32,30,29,29],action:"Monitor monthly",factors:[["Balance stable",24],["Occasional logins",21],["No new products",18],["Interest rate sensitivity",15]]}
];
function riskLevel(s){return s>=70?["High","hi"]:s>=45?["Medium","med"]:["Low","lo"]}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function pill(s){return '<span class="pill pill-'+s.status+'">'+s.statusLabel+'</span>'}
function solCard(s){
 var thumb=s.img?'<img src="'+s.img+'" alt="'+s.alt+'" loading="lazy" decoding="async">':'<div class="thumb-art">'+ICONS[s.icon]+'</div>';
 return '<article class="card"><div class="thumb">'+thumb+'</div><div class="body">'+pill(s)+'<h3>'+s.title+'</h3><p>'+s.short+'</p>'+(s.outcome?'<p class="outcome"><b>Outcome:</b> '+s.outcome+'</p>':'')+'<a class="card-link" href="#/solutions/'+s.id+'">Explore solution <span class="arr" aria-hidden="true">→</span></a></div></article>';
}
function sideBlock(kicker,title,desc,inner){
 return '<section class="block"><div class="wrap side"><div class="side-title"><p class="kicker">'+kicker+'</p><h2>'+title+'</h2><p>'+desc+'</p></div><div>'+inner+'</div></div></section>';
}
function chartSVG(c){
 var w=470,h=240,pad=36,max=100;
 var pts=c.trend.map(function(v,i){return [pad+i*(w-2*pad)/6, h-pad-(v/max)*(h-2*pad)]});
 var line=pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ");
 var area=pad+","+(h-pad)+" "+line+" "+(w-pad)+","+(h-pad);
 var grid=[0,25,50,75,100].map(function(v){var y=h-pad-(v/max)*(h-2*pad);return '<line x1="'+pad+'" y1="'+y+'" x2="'+(w-pad)+'" y2="'+y+'" stroke="rgba(255,255,255,.12)"/><text x="4" y="'+(y+4)+'" fill="#a9cede" font-size="11">'+v+'</text>'}).join("");
 var dots=pts.map(function(p,i){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="#19d3e6" stroke="#062a4a" stroke-width="2"><title>Week '+(i+1)+': risk '+c.trend[i]+'</title></circle>'}).join("");
 var labels=c.trend.map(function(v,i){return '<text x="'+pts[i][0]+'" y="'+(h-10)+'" fill="#a9cede" font-size="11" text-anchor="middle">W'+(i+1)+'</text>'}).join("");
 return '<svg viewBox="0 0 '+w+' '+h+'" width="100%" role="img" aria-label="Risk score over 7 weeks for '+c.name+', rising from '+c.trend[0]+' to '+c.score+'">'+grid+'<polygon points="'+area+'" fill="rgba(25,211,230,.16)"/><polyline points="'+line+'" fill="none" stroke="#19d3e6" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'+dots+labels+'</svg>';
}
function dashboardHTML(){
 return '<div class="dash" id="dashboard"><h3>Live demo: churn early-warning dashboard</h3>'+
 '<p style="color:#c8e6f0;margin-top:0">Filter by risk level, then select a customer to see how their risk changed over time, what is driving it, and what to do next.</p>'+
 '<div class="filters" role="group" aria-label="Filter customers by risk">'+
 '<button class="chip" data-filter="all" aria-pressed="true">All customers</button>'+
 '<button class="chip" data-filter="hi" aria-pressed="false">High risk</button>'+
 '<button class="chip" data-filter="med" aria-pressed="false">Medium risk</button>'+
 '<button class="chip" data-filter="lo" aria-pressed="false">Low risk</button></div>'+
 '<div class="dash-grid"><div><div class="panel"><h4>Customer risk profiles</h4><div class="tbl-wrap"><table><thead><tr><th>Customer</th><th>Segment</th><th>Risk score</th><th>Level</th></tr></thead><tbody id="custRows"></tbody></table></div></div>'+
 '<div class="panel" style="margin-top:18px"><h4>Risk score by customer</h4><p style="color:#a9cede;font-size:.88rem;margin:0 0 8px">Select a bar to inspect that customer.</p><div id="profileBox"></div>'+
 '<div class="chart-legend" aria-hidden="true"><span><i style="background:#e05a5a"></i>High (70+)</span><span><i style="background:#e8a13a"></i>Medium (45–69)</span><span><i style="background:#1da97a"></i>Low (&lt;45)</span></div></div></div>'+
 '<div><div class="panel"><h4 id="chartTitle"></h4><div id="chartBox"></div></div>'+
 '<div class="panel" style="margin-top:18px"><h4>What is driving this risk?</h4><div id="factorBox"></div></div>'+
 '<div class="panel" style="margin-top:18px"><h4>Early warnings &amp; interventions</h4><div id="warnBox"></div></div></div></div>'+
 '<p class="demo-note">Synthetic examples. Real interactions. No customer data or live model calls — illustrative influence indicators, not causal effects.</p></div>';
}
function initDashboard(){
 var rows=document.getElementById("custRows"); if(!rows) return;
 var selected=CUSTOMERS[0], filter="all";
 function renderRows(){
  rows.innerHTML=CUSTOMERS.filter(function(c){return filter==="all"||riskLevel(c.score)[1]===filter}).map(function(c){
   var r=riskLevel(c.score);
   return '<tr class="cust" tabindex="0" role="button" data-id="'+c.id+'" aria-selected="'+(c.id===selected.id)+'" aria-label="View '+c.name+', risk score '+c.score+'"><td><b>'+c.name+'</b><br><small style="color:#a9cede">'+c.id+'</small></td><td>'+c.segment+'</td><td><b>'+c.score+'</b>/100</td><td><span class="risk risk-'+r[1]+'">'+r[0]+'</span></td></tr>';
  }).join("")||'<tr><td colspan="4">No customers at this risk level.</td></tr>';
  Array.prototype.forEach.call(rows.querySelectorAll(".cust"),function(tr){
   function pick(){selected=CUSTOMERS.filter(function(c){return c.id===tr.dataset.id})[0];renderRows();renderDetail()}
   tr.addEventListener("click",pick);
   tr.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick()}});
  });
 }
 function renderProfiles(){
  var col={hi:"#e05a5a",med:"#e8a13a",lo:"#1da97a"};
  var box=document.getElementById("profileBox"); if(!box) return;
  box.innerHTML=CUSTOMERS.slice().sort(function(a,b){return b.score-a.score}).map(function(c){
   var r=riskLevel(c.score);
   return '<button class="profile-row" data-profile="'+c.id+'" aria-pressed="'+(c.id===selected.id)+'" aria-label="'+c.name+', risk score '+c.score+' of 100, '+r[0]+' risk"><span>'+c.name+'<br><small style="color:#a9cede">'+c.id+'</small></span><span class="pbar"><i style="width:'+c.score+'%;background:'+col[r[1]]+'"></i></span><b>'+c.score+'</b></button>';
  }).join("");
  Array.prototype.forEach.call(box.querySelectorAll("[data-profile]"),function(b){
   b.addEventListener("click",function(){selected=CUSTOMERS.filter(function(c){return c.id===b.dataset.profile})[0];renderRows();renderDetail()});
  });
 }
 function renderDetail(){
  renderProfiles();
  document.getElementById("chartTitle").textContent=selected.name+" — risk over the last 7 weeks";
  document.getElementById("chartBox").innerHTML=chartSVG(selected);
  document.getElementById("factorBox").innerHTML=selected.factors.map(function(f){
   return '<div class="bar-row"><span>'+f[0]+'</span><b>'+f[1]+'%</b><span class="bar"><i style="width:'+f[1]+'%"></i></span></div>';
  }).join("");
  var top=CUSTOMERS.slice().sort(function(a,b){return b.score-a.score}).slice(0,3);
  document.getElementById("warnBox").innerHTML=top.map(function(c){
   var r=riskLevel(c.score),col=r[1]==="hi"?"#e05a5a":r[1]==="med"?"#e8a13a":"#1da97a";
   return '<div class="warn"><span class="dot" style="background:'+col+'"></span><div><b>'+c.name+'</b> · score '+c.score+'<br><span style="color:#c8e6f0">'+c.action+'</span></div></div>';
  }).join("");
 }
 Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"),function(b){
  b.addEventListener("click",function(){
   filter=b.dataset.filter;
   Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
   renderRows();
  });
 });
 renderRows();renderDetail();
}
function evoHTML(){
 var steps=[
  ["Generation 1","RadarSeq","The original research: learning from sequences of customer and transaction events over time to predict risk earlier than snapshot-based models.","0.847","Reported F1 · temporal vision"],
  ["Generation 2","RadarSeq++","Stronger temporal modelling, richer event sequences and clearer explanations of why a risk score changed — built for real industry workflows.","0.918","Reported F1 · up to 275 active days"],
  ["Generation 3","RadarSeq-LLM","Large language models join the sequence engine, turning risk signals into plain-English summaries and recommended actions staff can use immediately.","0.816","Reported F1 · explainable hybrid"]];
 return '<div class="evo">'+steps.map(function(s,i){
  return (i?'<div class="arrow" aria-hidden="true">→</div>':'')+'<div class="step"><p class="gen">'+s[0]+'</p><h3>'+s[1]+'</h3><p style="color:var(--muted);margin:0">'+s[2]+'</p><div class="metric"><b>'+s[3]+'</b><span>'+s[4]+'</span></div></div>';
 }).join("")+'</div><p class="evo-note">Reported research results from different inputs and evaluation setups — not a like-for-like benchmark. Full precision, recall and F1 comparison on the Research page.</p>';
}
var RESULTS=[
 ["Original RadarSeq",0.884,0.813,0.847,"Temporal vision — daily radar-chart sequences, CNN + BiLSTM","RadarSeq"],
 ["RadarSeq++",0.884,0.956,0.918,"Longer feature histories — up to 275 active days modelled","RadarSeq++"],
 ["RadarSeq-LLM hybrid",0.862,0.775,0.816,"Explanation and review — a different decision-support output","RadarSeq-LLM"]];
function resultsChartHTML(){
 var series=[["Precision","#0a3d66"],["Recall","#00a9b7"],["F1","#e8863a"]];
 var w=640,h=330,L=44,R=14,T=30,B=42,pw=w-L-R,ph=h-T-B;
 function Y(v){return T+(1-v)*ph}
 var grid=[0,0.25,0.5,0.75,1].map(function(v){
  return '<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(w-R)+'" y2="'+Y(v)+'" stroke="#d9e7ee"/><text x="'+(L-7)+'" y="'+(Y(v)+4)+'" fill="#4d6577" font-size="12" text-anchor="end">'+v.toFixed(2).replace(/0$/,"")+'</text>';
 }).join("");
 var gw=pw/RESULTS.length,bw=44;
 var bars=RESULTS.map(function(r,gi){
  var gx=L+gi*gw+gw/2;
  var bs=series.map(function(s,si){
   var v=r[si+1],x=gx-(bw*3+16)/2+si*(bw+8);
   return '<rect x="'+x.toFixed(1)+'" y="'+Y(v).toFixed(1)+'" width="'+bw+'" height="'+(Y(0)-Y(v)).toFixed(1)+'" rx="5" fill="'+s[1]+'"><title>'+r[5]+' '+s[0]+': '+v.toFixed(3)+'</title></rect>'+
    '<text x="'+(x+bw/2).toFixed(1)+'" y="'+(Y(v)-6).toFixed(1)+'" fill="#102a3d" font-size="12.5" font-weight="700" text-anchor="middle">'+v.toFixed(3)+'</text>';
  }).join("");
  return bs+'<text x="'+gx+'" y="'+(h-16)+'" fill="#062a4a" font-size="14" font-weight="800" text-anchor="middle">'+r[5]+'</text>';
 }).join("");
 return '<div class="chart-card light"><h3>Precision, recall &amp; F1 by study</h3>'+
 '<p class="chart-sub">Precision, recall and F1 only, as reported for each study (see table below); AUC is not reported for these studies, so it is not charted. Different inputs and evaluation setups — compare the shape, not just the height.</p>'+
 '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Grouped bar chart of reported precision, recall and F1: RadarSeq 0.884, 0.813, 0.847; RadarSeq++ 0.884, 0.956, 0.918; RadarSeq-LLM 0.862, 0.775, 0.816">'+grid+bars+'</svg>'+
 '<div class="chart-legend">'+series.map(function(s){return '<span><i style="background:'+s[1]+'"></i>'+s[0]+'</span>'}).join("")+'</div></div>';
}
function pageHead(kicker,title,desc,crumb){
 return '<div class="page-head"><div class="wrap">'+(crumb?'<p class="crumbs">'+crumb+'</p>':'')+'<p class="kicker">'+kicker+'</p><h1>'+title+'</h1><p>'+desc+'</p></div></div>';
}

var STAGES=[
 ["Stable","Business as usual","#1da97a","The observed history is comparatively steady. No action needed — RadarSeq keeps watching quietly in the background."],
 ["Drift","Watch for change","#19a7c4","Small, sustained changes begin to tell a different story. RadarSeq notices the direction of travel before it becomes a problem."],
 ["Squeeze","Early intervention","#e8c53a","Pressure is building. This is the moment a check-in, an offer or a payment plan can still change the outcome cheaply."],
 ["Stress","Increase monitoring","#e8863a","Several recent observations move away from the earlier baseline. Review the history before deciding on an intervention."],
 ["Distress","Take action","#d64545","Risk is high and rising. The case deserves immediate human attention, with the full evidence trail beside the score."]];
var JOURNEY=[[0,0.12],[4,0.15],[8,0.20],[12,0.27],[16,0.36],[20,0.46],[24,0.57],[27,0.65],[30,0.72]];
function journeyChartHTML(){
 var w=640,h=300,L=46,R=18,T=26,B=40,pw=w-L-R,ph=h-T-B;
 function X(d){return L+d/30*pw} function Y(v){return T+(1-v)*ph}
 var bands=STAGES.map(function(st,i){
  var x=X(i*6);
  return '<rect x="'+x.toFixed(1)+'" y="'+T+'" width="'+(pw/5).toFixed(1)+'" height="'+ph+'" fill="'+st[2]+'" opacity="0.14"/>'+
   '<text x="'+(x+pw/10).toFixed(1)+'" y="'+(T-8)+'" fill="#dceef5" font-size="13" font-weight="700" text-anchor="middle">'+st[0]+'</text>';
 }).join("");
 var grid=[0,0.25,0.5,0.75,1].map(function(v){
  return '<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(w-R)+'" y2="'+Y(v)+'" stroke="rgba(255,255,255,.14)"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" fill="#a9cede" font-size="12" text-anchor="end">'+v.toFixed(2).replace(/0$/,"")+'</text>';
 }).join("");
 var pts=JOURNEY.map(function(p){return [X(p[0]),Y(p[1])]});
 var line=pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ");
 var area=L+","+Y(0)+" "+line+" "+X(30)+","+Y(0);
 var dots=pts.map(function(p,i){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(i===pts.length-1?6:4)+'" fill="#19d3e6" stroke="#062a4a" stroke-width="2"><title>Day '+JOURNEY[i][0]+': risk '+JOURNEY[i][1].toFixed(2)+'</title></circle>'}).join("");
 var xlab=[0,10,20,30].map(function(d){return '<text x="'+X(d)+'" y="'+(h-14)+'" fill="#a9cede" font-size="12" text-anchor="middle">Day '+d+'</text>'}).join("");
 return '<div class="chart-card"><h3>Risk journey — 30 days, one customer</h3>'+
 '<p class="chart-sub">Illustrative synthetic example (DEMO-107): risk score climbs from 0.12 to <b style="color:#fff">0.72</b> as behaviour drifts from Stable to Distress. The warning is visible long before day 30.</p>'+
 '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Line chart: illustrative risk score for DEMO-107 rising over 30 days from 0.12 in the Stable stage through Drift, Squeeze and Stress to 0.72 in Distress">'+
 bands+grid+'<polygon points="'+area+'" fill="rgba(25,211,230,.15)"/><polyline points="'+line+'" fill="none" stroke="#19d3e6" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'+dots+xlab+
 '<text x="'+(X(30)-8)+'" y="'+(Y(0.72)-14)+'" fill="#fff" font-size="14" font-weight="800" text-anchor="end">DEMO-107 · 0.72</text>'+
 '<text x="'+L+'" y="'+(h-14)+'" fill="#a9cede" font-size="12"></text></svg>'+
 '<div class="chart-legend">'+STAGES.map(function(st){return '<span><i class="dot-i" style="background:'+st[2]+'"></i>'+st[0]+'</span>'}).join("")+'<span style="color:#a9cede;font-weight:600">Risk score 0–1</span></div></div>';
}
function stagesHTML(){
 return journeyChartHTML()+'<div class="stages" role="group" aria-label="Illustrative risk stages">'+STAGES.map(function(st,i){
  return '<button class="stage" data-stage="'+i+'" aria-pressed="'+(i===1)+'"><span class="sdot" style="background:'+st[2]+';display:block"></span><b>'+st[0]+'</b><small>'+st[1]+'</small></button>';
 }).join("")+'</div><div class="stage-detail" id="stageDetail" aria-live="polite"></div>'+
 '<p style="color:var(--muted);font-size:.9rem">Illustrative risk journey. Your workflow defines the response — human review remains central.</p>';
}
function initStages(){
 var box=document.getElementById("stageDetail"); if(!box) return;
 function show(i){var st=STAGES[i];box.innerHTML='<h3>'+st[0]+' — '+st[1]+'</h3><p style="margin:0;color:#c8e6f0">'+st[3]+'</p>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-stage]"),function(b){b.setAttribute("aria-pressed",+b.dataset.stage===i?"true":"false")});}
 Array.prototype.forEach.call(document.querySelectorAll("[data-stage]"),function(b){b.addEventListener("click",function(){show(+b.dataset.stage)})});
 show(1);
}
function calcHTML(){
 return '<div class="calc"><div class="calc-grid"><div>'+
 '<label for="calc-customers">At-risk customers <span id="v-customers">1,000</span></label><input type="range" id="calc-customers" min="100" max="10000" step="100" value="1000">'+
 '<label for="calc-retention">Additional retention <span id="v-retention">10%</span></label><input type="range" id="calc-retention" min="1" max="30" step="1" value="10">'+
 '<label for="calc-value">Annual contribution / customer <span id="v-value">£600</span></label><input type="range" id="calc-value" min="50" max="2000" step="50" value="600">'+
 '<label for="calc-cost">Outreach cost / customer <span id="v-cost">£10</span></label><input type="range" id="calc-cost" min="0" max="100" step="5" value="10">'+
 '</div><div class="calc-out"><span style="color:var(--muted);font-weight:700">Annual contribution after outreach</span><b id="calcResult">£50,000</b><p id="calcExplain" style="color:var(--muted);margin:0"></p></div></div>'+
 '<p style="color:var(--muted);font-size:.88rem;margin-bottom:0">Illustrative assumptions, not forecasts or achieved customer results. Service fees, integration and incentives are not included.</p></div>';
}
function initCalc(){
 var ids=["customers","retention","value","cost"];
 if(!document.getElementById("calc-customers")) return;
 function fmt(n){return "£"+Math.round(n).toLocaleString("en-GB")}
 function update(){
  var c=+document.getElementById("calc-customers").value,r=+document.getElementById("calc-retention").value,
      v=+document.getElementById("calc-value").value,cost=+document.getElementById("calc-cost").value;
  document.getElementById("v-customers").textContent=c.toLocaleString("en-GB");
  document.getElementById("v-retention").textContent=r+"%";
  document.getElementById("v-value").textContent=fmt(v);
  document.getElementById("v-cost").textContent=fmt(cost);
  var kept=c*r/100,gross=kept*v,outreach=c*cost;
  document.getElementById("calcResult").textContent=fmt(gross-outreach);
  document.getElementById("calcExplain").textContent=Math.round(kept).toLocaleString("en-GB")+" additional customers × "+fmt(v)+" contribution = "+fmt(gross)+" gross value, less "+fmt(outreach)+" in outreach costs.";
 }
 ids.forEach(function(id){document.getElementById("calc-"+id).addEventListener("input",update)});
 update();
}
var VIEWS={};
VIEWS.home=function(){
 return '<section class="hero"><img class="hero-bg" src="'+assetPath("/images/original/img-7b7fc9dea6.jpg")+'" fetchpriority="high" decoding="async" alt="London skyline at dusk with The Shard and the River Thames">'+
 '<div class="wrap hero-in"><div><p class="kicker">Temporal Risk Intelligence</p>'+
 '<h1>Transform Risk into Opportunity</h1>'+
 '<p class="lede">RadarSeq combines cutting-edge AI with deep financial insight to help you predict, prevent and manage risk across your business.</p>'+
 '<div class="hero-cta"><a class="btn btn-cyan" href="#/solutions">Discover Our Solutions →</a><a class="btn btn-ghost" href="#/research">▶ View Research</a></div></div>'+
 '<div class="hero-cards">'+
 '<a class="glass" href="#/solutions/churn">'+ICONS.chart+'<span><b>Predict Risk Early</b><small>See warning signs weeks ahead</small></span></a>'+
 '<a class="glass" href="#/solutions/fraud">'+ICONS.shield+'<span><b>Prevent Losses</b><small>Act before risk becomes cost</small></span></a>'+
 '<a class="glass" href="#/solutions/churn">'+ICONS.people+'<span><b>Enhance Customer Retention</b><small>Keep the customers you have</small></span></a>'+
 '</div></div>'+
 '<div class="stats"><div class="wrap stats-in">'+
 '<div class="stat"><b>95%</b><span>Prediction Accuracy</span></div>'+
 '<div class="stat"><b>40%</b><span>Risk Reduction</span></div>'+
 '<div class="stat"><b>Real-Time</b><span>Monitoring</span></div>'+
 '<div class="stat"><b>Trusted</b><span>Globally</span></div>'+
 '</div></div></section>'+
 '<div class="trust"><div class="wrap trust-in"><span class="tlabel">Research &amp; industry connections</span><b>University of East London</b><b>UKFin+</b><b>Kuflink</b><b>My Homecare</b><b>University of Waterloo</b></div></div>'+
 sideBlock("What is RadarSeq?","Risk has a timeline. We read it.",
  "In plain English: most systems judge risk from a single snapshot. RadarSeq watches how behaviour changes over time — and that change is where the warning signs live.",
  '<div class="grid3">'+
  '<article class="card plain-card">'+ICONS.clock+'<h3>The problem</h3><p>Customers drift away, borrowers slip, fraud builds up — gradually. By the time a monthly report shows it, the damage is done and the chance to act has passed.</p></article>'+
  '<article class="card plain-card">'+ICONS.brain+'<h3>What RadarSeq does</h3><p>Our AI learns from sequences of events over time, scores risk continuously, and explains in plain language what changed and who needs attention first.</p></article>'+
  '<article class="card plain-card">'+ICONS.globe+'<h3>Why it is different</h3><p>Not another dashboard of last month\'s numbers: early warnings, clear reasons, and a ranked action list your team can work through today.</p></article></div>')+
 sideBlock("Our Key Solutions","Four ways RadarSeq protects your business",
  "Each solution has its own page with the business problem, how RadarSeq helps, and the benefits — plus an honest label: completed, ongoing, or future.",
  '<div class="grid4">'+SOLUTIONS.map(solCard).join("")+'</div>')+
 sideBlock("How It Works","Up and running in three steps",
  "No rip-and-replace. RadarSeq works alongside your existing systems and your team's existing workflow.",
  '<div class="steps3">'+
  '<article class="step3"><span class="num">1</span>'+ICONS.lock+'<h3>Connect your data</h3><p>We agree data fit and deployment upfront — private deployment, Flex API or managed monitoring — then connect your event history securely.</p></article>'+
  '<article class="step3"><span class="num">2</span>'+ICONS.chart+'<h3>See early warnings</h3><p>Every customer, borrower or account gets a live risk score with plain-English reasons, ranked so your team knows who needs attention first.</p></article>'+
  '<article class="step3"><span class="num">3</span>'+ICONS.check+'<h3>Act, then track</h3><p>Your team intervenes — a call, an offer, a payment plan — and RadarSeq tracks whether risk actually falls, so you can prove what worked.</p></article></div>')+
 sideBlock("The Risk Journey","See the change. Shape what happens next.",
  "A change in behaviour rarely happens in isolation. RadarSeq connects the dots across your data to show where risk is building, what has changed and which cases deserve attention. Select a stage:",
  stagesHTML())+
 sideBlock("See it working","Churn dashboard, live demo",
  "This is the kind of view your team would use every morning: who is at risk, why, and what to do next. Try the filters and select a customer.",
  dashboardHTML())+
 sideBlock("Our Research Journey","From RadarSeq to RadarSeq-LLM",
  "Three generations of research, each building on the last — from sequence learning to plain-English risk intelligence.",
  evoHTML()+'<p style="margin-top:22px"><a class="btn btn-navy" href="#/research">Explore the research →</a></p>')+
 sideBlock("People & Events","Meet the team behind RadarSeq",
  "University researchers and builders, presenting at showcases such as UKFin+ and working directly with industry partners.",
  '<div class="people-row">'+TEAM.filter(function(m){return m[4]}).map(function(m){
   return '<a class="person" href="#/team"><span class="avatar"><img src="'+m[4]+'" alt="Portrait of '+m[0]+'" loading="lazy" decoding="async"></span><span><b>'+m[0]+'</b><small>'+m[2]+'</small></span></a>';
  }).join("")+'</div>'+
  '<p style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-outline" href="#/team">Meet the whole team</a><a class="btn btn-outline" href="#/events">See event photos</a></p>')+
 '<section class="block" style="padding-top:0"><div class="wrap"><div class="cta-band"><div><h2>Start with proof, not promises</h2><p>Run a pilot on your own historical data and see whether RadarSeq finds risk earlier than your current approach — before you commit to anything.</p></div><div class="cta-actions"><a class="btn btn-cyan" href="#/contact">Book a pilot →</a><a class="btn btn-ghost" href="#/pricing">See pricing</a></div></div></div></section>';
};
VIEWS.solutions=function(){
 return pageHead("Solutions","Our Key Solutions","A page for every solution: the business problem, how RadarSeq helps, and the benefits you can expect — with completed research, ongoing projects and future applications clearly labelled.")+
 sideBlock("All Solutions","Choose a solution","Start with customer churn to see the interactive dashboard, or explore loan, fraud and property risk.",'<div class="grid4">'+SOLUTIONS.map(solCard).join("")+'</div>');
};
VIEWS.solution=function(id){
 var s=SOLUTIONS.filter(function(x){return x.id===id})[0]; if(!s) return VIEWS.solutions();
 var visual=s.img?'<img src="'+s.img+'" alt="'+s.alt+'" decoding="async">':'<div class="detail-art">'+ICONS[s.icon]+'</div>';
 return pageHead("Solution",s.title,s.short,'<a href="#/solutions">← All solutions</a>')+
 '<section class="block"><div class="wrap"><div class="detail-hero"><div>'+pill(s)+
 '<h2>The business problem</h2><p style="color:var(--muted);font-size:1.05rem">'+s.problem+'</p>'+
 '<h2 style="margin-top:28px">How RadarSeq helps</h2><p style="color:var(--muted);font-size:1.05rem">'+s.how+'</p></div>'+visual+'</div></div></section>'+
 sideBlock("Benefits","What your business gains","Practical outcomes, in language your whole team can act on.",
  '<ul class="checks">'+s.benefits.map(function(b){return '<li>'+ICONS.check+'<span>'+b+'</span></li>'}).join("")+'</ul>'+
  '<p style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-cyan" href="#/contact">Talk to us about '+s.title+'</a><a class="btn btn-outline" href="#/pricing">See pricing</a></p>')+
 (s.demo?sideBlock("Interactive Demo","Try the churn dashboard","Filter by risk, select a customer, and see the early-warning workflow your team would use.",dashboardHTML()):"")+
 sideBlock("More Solutions","Explore the rest","RadarSeq applies the same temporal intelligence across your whole risk landscape.",
  '<div class="grid3">'+SOLUTIONS.filter(function(x){return x.id!==s.id}).map(solCard).join("")+'</div>');
};
VIEWS.research=function(){
 return pageHead("Research","Research that solves real problems","RadarSeq began as university research into temporal AI for finance. Here is what is completed, what is under way, and where it goes next — honestly labelled.")+
 sideBlock("Evolution","RadarSeq → RadarSeq++ → RadarSeq-LLM","Each generation keeps the core idea — risk lives in the sequence — and makes it stronger and easier to use.",evoHTML())+
 sideBlock("Status","Completed, ongoing, future","No vapourware: every project is labelled by where it really stands.",
  '<div class="grid3">'+
  '<article class="card plain-card"><span class="pill pill-done">Completed research</span><h3>Customer churn prediction</h3><p>Temporal models that flag at-risk customers early, with explanations staff can act on. <a href="#/solutions/churn">See the demo →</a></p></article>'+
  '<article class="card plain-card"><span class="pill pill-live">Ongoing projects</span><h3>Loan risk &amp; fraud / AML</h3><p>Loan risk monitoring is being added gradually as the project progresses, alongside sequence-aware fraud and AML detection. <a href="#/solutions/loan">Loan risk →</a></p></article>'+
  '<article class="card plain-card"><span class="pill pill-future">Active research</span><h3>Fraud, AML &amp; property</h3><p>Event sequences for fraud and AML, and collateral risk tracked between valuations. <a href="#/solutions/property">Property risk →</a></p></article></div>')+
 sideBlock("Publications","Research you can inspect","The methods, results and limitations behind the RadarSeq family — research is the foundation, not a substitute for validation in your setting.",
  '<div class="grid3">'+
  '<article class="card plain-card"><span class="pill pill-done">Research paper · 2025</span><h3>RadarSeq: A Temporal Vision Framework for User Churn Prediction via Radar Chart Sequences</h3><p>Sina Najafi, M. Hadi Sepanj and Fahimeh Jafari · arXiv:2506.17325. Daily radar-chart images with CNN and bidirectional LSTM temporal modelling.</p></article>'+
  '<article class="card plain-card"><span class="pill pill-live">Manuscript · 2026</span><h3>RadarSeq++: A Hybrid State-Space and Attention Architecture for Long-Horizon Churn Prediction</h3><p>Sayem Mia, Sina Najafi and Fahimeh Jafari. Direct feature sequences, Mamba state spaces, sliding-window attention and SwiGLU over up to 275 active days.</p></article>'+
  '<article class="card plain-card"><span class="pill pill-done">Best Paper · IJCACI 2026</span><h3>RadarSeq-LLM: Explainable LLM-Augmented Temporal Modelling for Courier Churn Prediction</h3><p>Soham Patel, Sina Najafi and Fahimeh Jafari. A hybrid decision-support framework: Qwen2.5-0.5B-Instruct adapted with LoRA on structured textual courier trajectories, augmented by a probabilistic signal from a pre-trained Samba sequence model, studied on a real courier dataset of approximately 11,381 individuals. Best Paper, Intelligent Systems, at the 10th International Joint Conference on Advances in Computational Intelligence (IJCACI).</p></article></div>')+
 sideBlock("Evidence","Reported research results","Courier-churn studies with different inputs and evaluation setups — reported research results, not service guarantees or a like-for-like benchmark. Two customers can have the same average activity and very different trajectories: one is returning, the other is quietly drifting away.",
  resultsChartHTML()+
  '<div class="tbl-wrap"><table class="results"><thead><tr><th>Study</th><th>Precision</th><th>Recall</th><th>F1</th><th>Research focus</th></tr></thead><tbody>'+
  RESULTS.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1].toFixed(3)+'</td><td>'+r[2].toFixed(3)+'</td><td><b>'+r[3].toFixed(3)+'</b></td><td>'+r[4]+'</td></tr>'}).join("")+
  '</tbody></table></div>')+
 sideBlock("Collaborations","Academic & industry connections","Research shaped by collaboration. Collaborations and programme support are distinct and do not imply endorsement of a commercial service.",
  '<div class="grid3">'+
  [["Kuflink","Industry collaborator"],["My Homecare","Industry collaborator"],["University of East London","Academic research"],["UKFin+","Research programme support"],["University of Waterloo","Research connection"]]
  .map(function(x){return '<article class="card plain-card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}).join("")+'</div>');
};
VIEWS.technology=function(){
 return pageHead("Technology","How RadarSeq works","No black box. RadarSeq turns everyday event data into early warnings your team can understand, trust and act on.")+
 sideBlock("The Method","From events to action in four steps","The same engine powers every RadarSeq solution.",
  '<div class="grid4">'+
  [["1 · Collect","Sequences, not snapshots","Logins, transactions, payments, support contact — ordered over time, the way risk actually develops."],
   ["2 · Learn","Temporal AI models","Models learn the patterns that come before churn, default or fraud, from your own historical data."],
   ["3 · Explain","Plain-English reasons","Every score comes with the factors behind it, so staff and auditors can see exactly why."],
   ["4 · Act","Ranked action lists","Who needs attention first, what to do, and whether it worked — tracked over time."]]
  .map(function(x){return '<article class="card plain-card"><p class="kicker" style="color:var(--teal)">'+x[0]+'</p><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>'}).join("")+'</div>')+
 sideBlock("Trust","Built for industry","Professional, accessible and explainable — designed with the people who will use it every day.",
  '<div class="grid3">'+
  '<article class="card plain-card">'+ICONS.shield+'<h3>Explainable by design</h3><p>Every alert shows its reasons, supporting compliance, audit and fair treatment of customers.</p></article>'+
  '<article class="card plain-card">'+ICONS.clock+'<h3>Real-time monitoring</h3><p>Risk scores update as new events arrive, so warnings land while there is still time to act.</p></article>'+
  '<article class="card plain-card">'+ICONS.people+'<h3>Accessible for everyone</h3><p>Clear language, readable design and full keyboard support — usable by technical and non-technical teams alike.</p></article></div>')+
 sideBlock("Signal Observatory","Every signal matters. The trajectory matters more.","From disconnected signals to a living picture of change: a single reading is a moment in time — RadarSeq learns from connected histories, including shifts that emerge gradually and events that change the pattern abruptly. Temporal patterns · signal deviations · connected context.",stagesHTML())+
 sideBlock("Trust & Deployment","Built around the way you work","Understand changing behaviour. Explain what matters. Choose how you deploy — private deployment, Flex API, managed monitoring or a bespoke model, with human review and traceability planned in from the start.",
  '<div class="grid3">'+
  '<article class="card plain-card">'+ICONS.shield+'<h3>Responsible, explainable AI</h3><p>Explanations are evidence to investigate, not guarantees. People remain responsible for decisions.</p></article>'+
  '<article class="card plain-card">'+ICONS.lock+'<h3>Your data, your environment</h3><p>Data fit, deployment and review responsibilities are agreed before research is applied to your organisation.</p></article>'+
  '<article class="card plain-card">'+ICONS.check+'<h3>Review & traceability</h3><p>Model versions, as-of timestamps, data-quality checks and a record of human review.</p></article></div>')+
 sideBlock("Model Paths","Two distinct research pipelines","Separate architectures and evaluation setups — not production deployments or a controlled like-for-like benchmark. Human review remains central: AI outputs support review, people remain responsible for decisions.",
  '<div class="grid2">'+
  '<article class="card plain-card"><p class="kicker" style="color:var(--teal)">RadarSeq v1 · CNN + BiLSTM</p><h3>Temporal vision</h3><p>Dated behavioural histories rendered as radar-chart images, encoded with a CNN and modelled over time with a bidirectional LSTM. Research focus: temporal vision for courier churn prediction.</p></article>'+
  '<article class="card plain-card"><p class="kicker" style="color:var(--teal)">RadarSeq++ · State-space</p><h3>Direct feature sequences</h3><p>Aligned tabular feature sequences processed directly with Mamba/state-space modelling, sliding-window attention and SwiGLU — long-horizon churn prediction from up to 275 active days.</p></article></div>');
};
var TEAM=[
 ["Dr Fahimeh Jafari","FJ","Research Lead","Leads the RadarSeq research programme — temporal modelling, explainable AI and practical decision workflows. Co-author across the RadarSeq paper family.",assetPath("/images/original/img-0bec8de5a6.jpg")],
 ["Sina Najafi","SN","Research Contributor","First author of the original RadarSeq paper and co-author of RadarSeq++ and RadarSeq-LLM; coordinates project next steps, including loan risk.",assetPath("/images/original/img-05b663bada.jpg")],
 ["Soham Patel","SP","Research Contributor","First author of RadarSeq-LLM, the Best Paper (Intelligent Systems) at IJCACI 2026, on explainable LLM-augmented temporal modelling.",assetPath("/images/original/img-735e2afba7.jpg")],
 ["Sayem Mia","SM","Research Contributor","First author of the RadarSeq++ manuscript: hybrid state-space and attention architecture for long-horizon churn prediction.",""],
 ["M. Hadi Sepanj","MH","Research Contributor","Co-author of the original RadarSeq temporal vision framework for churn prediction via radar chart sequences.",""],
 ["Shirisha","S","Team Member","Member of the RadarSeq team.",assetPath("/images/original/img-16bb60c1d3.jpg")],
 ["Abhinandan Dyavathi","AD","Website & Front-End Development","Builds the RadarSeq website and interactive demonstrations that bring the research to industry audiences.",assetPath("/images/original/img-7b73a1b1f5.jpg")]
];
function eventGalleryHTML(){
 return '<div class="gallery">'+
 '<figure class="g-poster"><img src="'+assetPath("/images/original/img-089781713d.jpg")+'" alt="RadarSeq team members standing either side of the RadarSeq research poster, Temporal AI for Early Risk Detection and Explainable Decision Support" loading="lazy" decoding="async"><figcaption><b>RadarSeq research poster</b><span>Presenting “Temporal AI for Early Risk Detection and Explainable Decision Support” at the showcase.</span></figcaption></figure>'+
 '<figure><img src="'+assetPath("/images/original/img-9b48600f58.jpg")+'" alt="RadarSeq team members and collaborators seated around a round table during an event discussion, with research posters behind them" loading="lazy" decoding="async"><figcaption><b>Team discussion</b><span>The RadarSeq team and collaborators around the table during the event.</span></figcaption></figure>'+
 '<figure><img src="'+assetPath("/images/original/img-8131e59f92.jpg")+'" alt="Conference hall filled with round tables during a showcase session, with presentation screens at the front" loading="lazy" decoding="async"><figcaption><b>Showcase sessions</b><span>Talks and round-table sessions with the UK fintech research and industry community.</span></figcaption></figure>'+
 '</div>';
}
VIEWS.team=function(){
 return pageHead("Team","Meet the team","Researchers and builders turning temporal AI into tools financial teams can use — including photos from events such as the UKFin+ Annual Showcase.")+
 sideBlock("People","The RadarSeq team","The people behind the RadarSeq research and website.",
  '<div class="team-grid">'+TEAM.map(function(m){
   var photo=m[4]?'<div class="avatar"><img src="'+m[4]+'" alt="Portrait of '+m[0]+'" loading="lazy" decoding="async"></div>':'<div class="avatar" role="img" aria-label="Initials for '+m[0]+'">'+m[1]+'</div>';
   return '<article class="card team-card">'+photo+'<h3>'+m[0]+'</h3><p class="team-role">'+m[2]+'</p><p class="team-bio">'+m[3]+'</p></article>';
  }).join("")+'</div>')+
 sideBlock("At Events","The team in action","Meeting and event photos from the RadarSeq project — poster presentation, team discussions and showcase sessions.",eventGalleryHTML())+
 sideBlock("Business Value","What could a useful warning be worth?","Change the assumptions. See the arithmetic. Build a business case around your own economics.",calcHTML())+
 sideBlock("Delivery","Your environment. Your route in.","Choose how you deploy — delivery shaped around your systems and your team, not a disconnected experiment.",
  '<div class="grid4">'+
  [["Private Deployment","Bring the capability in-house, with a delivery shaped around your systems."],
   ["Flex API","Use a compatible model on demand. Keep the interface in your own product."],
   ["Managed Monitoring","Turn recurring analysis into a clear workspace for your operational team."],
   ["Bespoke Model","Develop a customer-specific model, then monitor the people or assets that matter."]]
  .map(function(x){return '<article class="card plain-card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><a class="card-link" href="#/contact">Discuss this route <span class="arr" aria-hidden="true">→</span></a></article>'}).join("")+'</div>');
};
VIEWS.events=function(){
 return pageHead("Events","Events & showcases","Where RadarSeq meets industry: showcases, demos and research presentations.")+
 sideBlock("From the Events","RadarSeq at the showcase","Meeting and event photos from the RadarSeq project — poster presentation, team discussions and showcase sessions.",eventGalleryHTML())+
 sideBlock("Showcases","See RadarSeq in person","Group photos from these events are above and on the team page.",
  '<div class="grid3">'+
  '<article class="card plain-card"><span class="pill pill-done">Showcased</span><h3>UKFin+ Annual Showcase</h3><p>RadarSeq presented to the UK fintech research and industry community, with live demonstrations of temporal risk intelligence.</p></article>'+
  '<article class="card plain-card"><span class="pill pill-live">Ongoing</span><h3>Industry demonstrations</h3><p>Hands-on sessions with financial services teams, walking through the churn early-warning dashboard and gathering feedback.</p></article>'+
  '<article class="card plain-card"><span class="pill pill-future">Coming up</span><h3>Research seminars</h3><p>Talks on RadarSeq++, RadarSeq-LLM and the future of explainable temporal AI in finance. Dates announced here.</p></article></div>'+
  '<p style="margin-top:24px"><a class="btn btn-navy" href="#/contact">Invite us to your event →</a></p>');
};
VIEWS.pricing=function(){
 var tiers=[
  ["Pilot","Prove it on your data","For teams who want evidence before committing.",["One solution (e.g. churn) on your historical data","Early-warning dashboard for your team","Results review with our researchers","Clear go / no-go recommendation"],false],
  ["Growth","RadarSeq in daily use","For organisations ready to act on risk every day.",["Up to three solutions, real-time monitoring","Ranked intervention lists and tracking","Explainable scores for compliance","Team onboarding and support"],true],
  ["Enterprise","Across your whole business","For large portfolios and regulated environments.",["All solutions, unlimited portfolios","Custom integrations and data pipelines","Audit-ready reporting","Dedicated research partnership"],false]];
 return pageHead("Pricing","Pricing that starts with proof","Begin with a pilot on your own data. If RadarSeq does not find risk earlier than your current approach, you will know quickly — and cheaply.")+
 sideBlock("Plans","Choose your starting point","Every plan is scoped with you first, so pricing reflects your data, volumes and solutions — talk to us for a tailored quote.",
  '<div class="grid3" style="padding-top:14px">'+tiers.map(function(t){
   return '<article class="card price-card'+(t[4]?' featured':'')+'">'+(t[4]?'<span class="tag">Most popular</span>':'')+'<h3>'+t[0]+'</h3><p style="color:var(--teal);font-weight:800;margin:0">'+t[1]+'</p><p>'+t[2]+'</p><ul>'+t[3].map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul><a class="btn '+(t[4]?'btn-cyan':'btn-navy')+'" href="#/contact">Talk to us</a></article>';
  }).join("")+'</div>')+
 sideBlock("Delivery","Your environment. Your route in.","Choose how you deploy — delivery shaped around your systems and your team, not a disconnected experiment.",
  '<div class="grid4">'+
  [["Private Deployment","Bring the capability in-house, with a delivery shaped around your systems."],
   ["Flex API","Use a compatible model on demand. Keep the interface in your own product."],
   ["Managed Monitoring","Turn recurring analysis into a clear workspace for your operational team."],
   ["Bespoke Model","Develop a customer-specific model, then monitor the people or assets that matter."]]
  .map(function(x){return '<article class="card plain-card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><a class="card-link" href="#/contact">Discuss this route <span class="arr" aria-hidden="true">→</span></a></article>'}).join("")+'</div>')+
 sideBlock("Questions","Frequently asked questions","Straight answers, before you talk to us.",
  [["How does a pilot work?","We agree one solution and a slice of your historical data, run RadarSeq against outcomes you already know, and review together whether it flagged risk earlier than your current approach. You get a clear go / no-go recommendation."],
   ["Do we need to replace our existing systems?","No. RadarSeq sits alongside them — private deployment, Flex API, managed monitoring or a bespoke model — and delivers ranked action lists your team works from."],
   ["Can staff understand why a score changed?","Yes. Every score comes with the factors behind it in plain English, supporting compliance, audit and fair treatment of customers. People remain responsible for decisions."],
   ["What does it cost?","Pricing reflects your data, volumes and solutions, so every plan is scoped with you first. Start with a pilot: if RadarSeq does not find risk earlier, you will know quickly and cheaply."],
   ["Which solutions are ready now?","Customer churn is research-validated with a working demo on this site. Loan risk is in implementation; fraud/AML and property risk are active research. Every solution page is honestly labelled."]]
  .map(function(q){return '<details class="faq"><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join(""));
};
VIEWS.contact=function(){
 return pageHead("Contact","Contact Us","Tell us about your risk challenge — churn, lending, fraud or collateral — and we will come back with next steps, including a pilot on your data.")+
 sideBlock("Enquiry","Tell us what you need to see sooner","Share the decision you want to improve and the data you can work with. Fit assessment before model selection · data and deployment agreed upfront · a workflow built around human review. Prefer email? info@radarseq.ai",
  '<div id="contactBox"><form id="contactForm" novalidate>'+
  '<div class="form2"><div><label for="cf-name">Your name *</label><input id="cf-name" name="name" autocomplete="name" required aria-describedby="cf-error"></div>'+
  '<div><label for="cf-email">Work email *</label><input id="cf-email" name="email" type="email" autocomplete="email" required aria-describedby="cf-error" inputmode="email" spellcheck="false"></div></div>'+
  '<div class="form2"><div><label for="cf-org">Organisation</label><input id="cf-org" name="org" autocomplete="organization"></div>'+
  '<div><label for="cf-topic">I am interested in</label><select id="cf-topic" name="topic">'+SOLUTIONS.map(function(s){return '<option>'+s.title+'</option>'}).join("")+'<option>Pricing / pilot</option><option>Research collaboration</option><option>Events</option><option>Something else</option></select></div></div>'+
  '<div><label for="cf-msg">How can RadarSeq help? *</label><textarea id="cf-msg" name="message" rows="5" required aria-describedby="cf-error" placeholder="e.g. We lose too many current-account customers each quarter and only find out afterwards…"></textarea></div>'+
  '<p class="error" id="cf-error" role="alert"></p>'+
  '<div><button class="btn btn-cyan" type="submit">Send enquiry →</button></div>'+
  '<p style="color:var(--muted);font-size:.9rem;margin:0">Submitting opens your email app with the enquiry addressed to info@radarseq.ai — just press send there. You can also copy it instead.</p>'+
  '</form></div>');
};
VIEWS.accessibility=function(){
 return pageHead("Accessibility","Accessible by design","RadarSeq should be usable by everyone — technical and non-technical teams alike.")+
 sideBlock("Our Approach","How this site supports access","We aim for clear language, readable contrast, and full keyboard support.",
  '<ul class="checks">'+["Skip-to-content link and logical heading structure","Keyboard-operable navigation, search, dashboard and forms","Visible focus indicators and descriptive labels on controls","Text alternatives for meaningful images","Reduced-motion support for visitors who prefer it","Responsive layout that reflows on phones without sideways scrolling"].map(function(x){return '<li>'+ICONS.check+'<span>'+x+'</span></li>'}).join("")+'</ul><p style="margin-top:22px">Spot an accessibility problem? Tell us at <a href="mailto:info@radarseq.ai">info@radarseq.ai</a> and we will fix it.</p>');
};
VIEWS.privacy=function(){
 return pageHead("Privacy","Privacy, in plain English","What happens to information you share with RadarSeq.")+
 sideBlock("Your Information","Only what we need","We keep it simple and transparent.",
  '<ul class="checks">'+["Enquiry details are used only to respond to your enquiry and discuss a possible pilot.","Demo dashboards on this site use synthetic examples — no customer data and no live model calls.","Research deployments agree data fit, deployment and review responsibilities upfront, in your environment where required.","We do not sell personal information.","Questions about your information: info@radarseq.ai"].map(function(x){return '<li>'+ICONS.check+'<span>'+x+'</span></li>'}).join("")+'</ul>');
};
function initContact(){
 var form=document.getElementById("contactForm"); if(!form) return;
 form.addEventListener("input",function(e){if(e.target.removeAttribute)e.target.removeAttribute("aria-invalid");});
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("cf-name").value.trim(),
      email=document.getElementById("cf-email").value.trim(),
      org=document.getElementById("cf-org").value.trim(),
      topic=document.getElementById("cf-topic").value,
      msg=document.getElementById("cf-msg").value.trim(),
      err=document.getElementById("cf-error");
  var bad=[["cf-name",!name],["cf-email",!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)],["cf-msg",!msg]];
  bad.forEach(function(b){var el=document.getElementById(b[0]); if(b[1])el.setAttribute("aria-invalid","true"); else el.removeAttribute("aria-invalid");});
  if(bad.some(function(b){return b[1]})){
   err.textContent="Please add your name, a valid work email, and a short message.";
   document.getElementById(bad.filter(function(b){return b[1]})[0][0]).focus(); return;
  }
  err.textContent="";
  var ref="RS-"+Math.random().toString(36).slice(2,8).toUpperCase();
  var text="RadarSeq enquiry "+ref+"\nName: "+name+"\nEmail: "+email+"\nOrganisation: "+(org||"-")+"\nInterested in: "+topic+"\n\n"+msg;
  var mail="mailto:info@radarseq.ai?subject="+encodeURIComponent("RadarSeq enquiry "+ref+" — "+topic)+"&body="+encodeURIComponent(text);
  document.getElementById("contactBox").innerHTML='<div class="success" role="status"><h3>Thank you, '+esc(name.split(" ")[0])+' — your enquiry is ready to send.</h3>'+
   '<p>Your reference is <b>'+ref+'</b>. Your email app should open with the enquiry addressed to <b>info@radarseq.ai</b> — press send there and we will reply to <b>'+esc(email)+'</b> about <b>'+esc(topic)+'</b>.</p>'+
   '<p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-cyan" href="'+mail+'">Open email app →</a><button class="btn btn-navy" id="copyEnquiry">Copy my enquiry</button><a class="btn btn-outline" href="#/solutions">Explore solutions</a></p></div>';
  document.querySelector('#contactBox a.btn-cyan').click();
  document.getElementById("copyEnquiry").addEventListener("click",function(){
   var btn=this;
   function fallback(){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");btn.textContent="Copied ✓";}catch(e){btn.textContent="Copy failed — use email app";}ta.remove();}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){btn.textContent="Copied ✓";},fallback);}else fallback();
  });
 });
}
/* search */
var INDEX=[
 ["Home","#/","Transform risk into opportunity — temporal risk intelligence overview"],
 ["Solutions","#/solutions","All RadarSeq solutions"],
 ["Research","#/research","RadarSeq, RadarSeq++ and RadarSeq-LLM research journey"],
 ["Technology","#/technology","How temporal AI, explainable scores and action lists work"],
 ["Team","#/team","Meet the RadarSeq team"],
 ["Events","#/events","UKFin+ Annual Showcase, demos and seminars"],
 ["Pricing","#/pricing","Pilot, Growth and Enterprise plans"],
 ["Contact Us","#/contact","Send an enquiry or book a pilot"],["Accessibility","#/accessibility","How this site supports access"],["Privacy","#/privacy","What happens to your information"],["Platform","#/technology","The RadarSeq platform: signal observatory, model paths, trust and deployment"]
].concat(SOLUTIONS.map(function(s){return [s.title,"#/solutions/"+s.id,s.short]}));
function initSearch(){
 var overlay=document.getElementById("searchOverlay"),input=document.getElementById("searchInput"),box=document.getElementById("searchResults");
 function render(q){
  q=(q||"").toLowerCase();
  var hits=INDEX.filter(function(x){return !q||(x[0]+" "+x[2]).toLowerCase().indexOf(q)>-1});
  box.innerHTML=hits.length?hits.map(function(x){return '<a class="search-result" href="'+x[1]+'"><b>'+x[0]+'</b><span>'+x[2]+'</span></a>'}).join(""):'<p style="color:var(--muted)">No matches. Try “churn”, “loan” or “pricing”.</p>';
  Array.prototype.forEach.call(box.querySelectorAll("a"),function(a){a.addEventListener("click",close)});
 }
 function open(){overlay.classList.add("open");document.getElementById("searchBtn").setAttribute("aria-expanded","true");render("");setTimeout(function(){input.focus()},30)}
 function close(){if(!overlay.classList.contains("open"))return;overlay.classList.remove("open");var b=document.getElementById("searchBtn");b.setAttribute("aria-expanded","false");b.focus()}
 document.getElementById("searchBtn").addEventListener("click",open);
 document.getElementById("searchClose").addEventListener("click",close);
 overlay.addEventListener("click",function(e){if(e.target===overlay)close()});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
 input.addEventListener("input",function(){render(input.value)});
}
/* routing */
function route(){
 var hash=location.hash.replace(/^#\/?/,"");
 var parts=hash.split("/").filter(Boolean);
 var main=document.getElementById("main"), navKey="home", html;
 if(parts.length===0){html=VIEWS.home();navKey="home"}
 else if(parts[0]==="solutions"&&parts[1]){html=VIEWS.solution(parts[1]);navKey="solutions"}
 else if(VIEWS[parts[0]]){html=VIEWS[parts[0]]();navKey=parts[0]}
 else{html=VIEWS.home();navKey="home"}
 main.innerHTML='<div class="view">'+html+'</div>';
 Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"),function(a){
  if(a.dataset.nav===navKey)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
 document.getElementById("mainNav").classList.remove("open");
 document.getElementById("burger").setAttribute("aria-expanded","false");
 window.scrollTo(0,0);
 var TITLES={home:"RadarSeq — Temporal Risk Intelligence",solutions:"Solutions — RadarSeq",research:"Research — RadarSeq",technology:"Technology — RadarSeq",team:"Team — RadarSeq",events:"Events — RadarSeq",pricing:"Pricing — RadarSeq",contact:"Contact Us — RadarSeq",accessibility:"Accessibility — RadarSeq",privacy:"Privacy — RadarSeq"};
 document.title=parts[0]==="solutions"&&parts[1]?((SOLUTIONS.filter(function(x){return x.id===parts[1]})[0]||{}).title||"Solutions")+" — RadarSeq":(TITLES[navKey]||TITLES.home);
 initDashboard();initContact();initStages();initCalc();
}
document.getElementById("footSolutions").innerHTML=SOLUTIONS.map(function(s){return '<a href="#/solutions/'+s.id+'">'+s.title+'</a>'}).join("");
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("burger").addEventListener("click",function(){
 var nav=document.getElementById("mainNav"),open=nav.classList.toggle("open");
 this.setAttribute("aria-expanded",open?"true":"false");
});
var SCHEMES={navy:"Navy & Teal",teal:"Deep Teal & Mint",slate:"Slate Blue"};
Array.prototype.forEach.call(document.querySelectorAll("[data-scheme-btn]"),function(b){
 b.addEventListener("click",function(){
  document.body.dataset.scheme=b.dataset.schemeBtn;
  Array.prototype.forEach.call(document.querySelectorAll("[data-scheme-btn]"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
  document.getElementById("schemeName").textContent=SCHEMES[b.dataset.schemeBtn];
 });
});
var toTop=document.getElementById("toTop");
window.addEventListener("scroll",function(){toTop.classList.toggle("show",window.scrollY>700)},{passive:true});
toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
initSearch();
window.addEventListener("hashchange",route);
route();

}
