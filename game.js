const legends=[
 {name:"Lionel Messi",vals:{Pace:91,Finishing:97,Dribbling:99,Passing:98,Defending:40,Physical:65}},
 {name:"Cristiano Ronaldo",vals:{Pace:92,Finishing:99,Dribbling:93,Passing:90,Defending:35,Physical:95}},
 {name:"Zinedine Zidane",vals:{Pace:80,Finishing:90,Dribbling:95,Passing:96,Defending:45,Physical:85}},
 {name:"Xavi",vals:{Pace:72,Finishing:78,Dribbling:91,Passing:99,Defending:55,Physical:65}},
 {name:"Sergio Ramos",vals:{Pace:78,Finishing:72,Dribbling:70,Passing:76,Defending:97,Physical:94}},
 {name:"Luka Modrić",vals:{Pace:78,Finishing:80,Dribbling:94,Passing:98,Defending:72,Physical:72}},
 {name:"Virgil van Dijk",vals:{Pace:80,Finishing:55,Dribbling:70,Passing:88,Defending:99,Physical:96}},
 {name:"Neymar",vals:{Pace:91,Finishing:91,Dribbling:98,Passing:94,Defending:35,Physical:68}}
];
let p={name:"",nation:"",pos:"",foot:"",age:18,year:2026,club:"",ovr:65,stats:{Pace:65,Finishing:65,Dribbling:65,Passing:65,Defending:65,Physical:65},money:1000000,history:[],trophies:0,goals:0,assists:0,apps:0,retired:false,draft:[]};
let seasonDecision=null, seasonEvents=[];
function show(id){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));document.getElementById(id).classList.add('active');scrollTo(0,0)}
function beginDraft(){
 p.name=document.getElementById('name').value.trim()||"Alex";
 p.nation=document.getElementById('nation').value;
 p.pos=document.getElementById('pos').value;
 p.foot=document.getElementById('foot').value;
 p.stats={Pace:65,Finishing:65,Dribbling:65,Passing:65,Defending:65,Physical:65};
 p.draft=[];renderClubs();
}
const clubPool={
"Spain":[
 ["Real Madrid","🇪🇸","LaLiga","Elite"],["Barcelona","🇪🇸","LaLiga","Elite"],["Atlético de Madrid","🇪🇸","LaLiga","Elite"],
 ["Valencia CF","🇪🇸","LaLiga","Historic"],["Real Sociedad","🇪🇸","LaLiga","Development"],["Real Betis","🇪🇸","LaLiga","European"],
 ["Racing Santander","🇪🇸","Segunda División","Development"],["Real Zaragoza","🇪🇸","Segunda División","Historic"],["Sporting Gijón","🇪🇸","Segunda División","Development"],
 ["Real Oviedo","🇪🇸","Segunda División","Historic"],["CD Tenerife","🇪🇸","Segunda División","Development"]
],
"Argentina":[
 ["River Plate","🇦🇷","Liga Profesional","Elite"],["Boca Juniors","🇦🇷","Liga Profesional","Elite"],["Racing Club","🇦🇷","Liga Profesional","European"],
 ["Tigre","🇦🇷","Liga Profesional","Development"],["San Martín","🇦🇷","Primera Nacional","Development"],["Quilmes","🇦🇷","Primera Nacional","Historic"]
],
"Brazil":[
 ["Flamengo","🇧🇷","Brasileirão","Elite"],["Palmeiras","🇧🇷","Brasileirão","Elite"],["São Paulo","🇧🇷","Brasileirão","Historic"],
 ["Grêmio","🇧🇷","Brasileirão","European"],["Sport Recife","🇧🇷","Série B","Development"],["Ceará","🇧🇷","Série B","Historic"]
],
"France":[
 ["Paris FC","🇫🇷","Ligue 1","European"],["Olympique Marseille","🇫🇷","Ligue 1","Historic"],["AS Monaco","🇫🇷","Ligue 1","Elite"],
 ["Nantes","🇫🇷","Ligue 1","Development"],["Metz","🇫🇷","Ligue 2","Development"],["Bordeaux","🇫🇷","Ligue 2","Historic"]
],
"England":[
 ["Manchester City","🏴","Premier League","Elite"],["Arsenal","🏴","Premier League","Elite"],["Liverpool","🏴","Premier League","Elite"],
 ["Aston Villa","🏴","Premier League","European"],["Leeds United","🏴","Championship","Historic"],["Sunderland","🏴","Championship","Historic"],
 ["Coventry City","🏴","Championship","Development"]
],
"Portugal":[
 ["Benfica","🇵🇹","Primeira Liga","Elite"],["Porto","🇵🇹","Primeira Liga","Elite"],["Sporting CP","🇵🇹","Primeira Liga","European"],
 ["Braga","🇵🇹","Primeira Liga","Development"],["Marítimo","🇵🇹","Liga 2","Development"]
],
"Italy":[["Inter","🇮🇹","Serie A","Elite"],["AC Milan","🇮🇹","Serie A","Historic"],["Juventus","🇮🇹","Serie A","Elite"],["Atalanta","🇮🇹","Serie A","Development"],["Palermo","🇮🇹","Serie B","Historic"]],
"Germany":[["Bayern Munich","🇩🇪","Bundesliga","Elite"],["Borussia Dortmund","🇩🇪","Bundesliga","Elite"],["RB Leipzig","🇩🇪","Bundesliga","Development"],["Hamburg","🇩🇪","2. Bundesliga","Historic"],["Schalke 04","🇩🇪","2. Bundesliga","Historic"]],
"Netherlands":[["Ajax","🇳🇱","Eredivisie","Development"],["PSV","🇳🇱","Eredivisie","Elite"],["Feyenoord","🇳🇱","Eredivisie","European"],["ADO Den Haag","🇳🇱","Eerste Divisie","Development"]],
"Morocco":[["Wydad AC","🇲🇦","Botola Pro","Elite"],["Raja CA","🇲🇦","Botola Pro","Elite"],["FAR Rabat","🇲🇦","Botola Pro","Development"],["Raja Beni Mellal","🇲🇦","Botola 2","Development"]],
"Africa":[["Al Ahly","🇪🇬","Egyptian Premier League","Elite"],["Zamalek","🇪🇬","Egyptian Premier League","Elite"],["Mamelodi Sundowns","🇿🇦","South African Premiership","Elite"],["Kaizer Chiefs","🇿🇦","South African Premiership","Historic"],["Esperance","🇹🇳","Tunisian Ligue 1","Elite"],["ASEC Mimosas","🇨🇮","Ligue 1 Côte d'Ivoire","Development"]],
"Asia":[["Al Hilal","🇸🇦","Saudi Pro League","Elite"],["Al Nassr","🇸🇦","Saudi Pro League","Elite"],["Urawa Reds","🇯🇵","J1 League","European"],["Kashima Antlers","🇯🇵","J1 League","Development"],["Jeonbuk","🇰🇷","K League 1","Elite"],["Gamba Osaka","🇯🇵","J1 League","Development"]],
"Americas":[["Inter Miami","🇺🇸","MLS","European"],["LAFC","🇺🇸","MLS","European"],["Club América","🇲🇽","Liga MX","Elite"],["Chivas","🇲🇽","Liga MX","Historic"],["Colo-Colo","🇨🇱","Primera División","Historic"],["Atlético Nacional","🇨🇴","Primera A","Elite"],["Alianza Lima","🇵🇪","Liga 1","Historic"]]
};

// Expanded world football database: top divisions, second tiers and additional regions.
Object.assign(clubPool,{
"Spain":[...clubPool["Spain"],["Sevilla","🇪🇸","LaLiga","European"],["Athletic Club","🇪🇸","LaLiga","Historic"],["Villarreal","🇪🇸","LaLiga","European"],["Levante","🇪🇸","LaLiga","Development"],["Málaga","🇪🇸","Segunda División","Historic"],["Deportivo La Coruña","🇪🇸","Segunda División","Historic"]],
"England":[...clubPool["England"],["Chelsea","🏴","Premier League","Elite"],["Tottenham","🏴","Premier League","European"],["Newcastle United","🏴","Premier League","European"],["Norwich City","🏴","Championship","Development"],["Middlesbrough","🏴","Championship","Historic"]],
"Italy":[...clubPool["Italy"],["Roma","🇮🇹","Serie A","European"],["Napoli","🇮🇹","Serie A","Elite"],["Lazio","🇮🇹","Serie A","European"],["Sampdoria","🇮🇹","Serie B","Historic"],["Parma","🇮🇹","Serie B","Historic"]],
"Germany":[...clubPool["Germany"],["Leverkusen","🇩🇪","Bundesliga","Elite"],["Eintracht Frankfurt","🇩🇪","Bundesliga","European"],["Hertha Berlin","🇩🇪","2. Bundesliga","Historic"],["Hannover 96","🇩🇪","2. Bundesliga","Development"]],
"France":[...clubPool["France"],["Lyon","🇫🇷","Ligue 1","Historic"],["Lille","🇫🇷","Ligue 1","European"],["Lens","🇫🇷","Ligue 1","Development"],["Saint-Étienne","🇫🇷","Ligue 2","Historic"]],
"Portugal":[...clubPool["Portugal"],["Vitória Guimarães","🇵🇹","Primeira Liga","Development"],["Boavista","🇵🇹","Primeira Liga","Historic"],["Académica","🇵🇹","Liga 2","Development"]],
"Netherlands":[...clubPool["Netherlands"],["AZ Alkmaar","🇳🇱","Eredivisie","European"],["Twente","🇳🇱","Eredivisie","Development"],["Groningen","🇳🇱","Eerste Divisie","Development"]],
"Belgium":[["Club Brugge","🇧🇪","Belgian Pro League","European"],["Anderlecht","🇧🇪","Belgian Pro League","Historic"],["Genk","🇧🇪","Belgian Pro League","Development"],["Standard Liège","🇧🇪","Challenger Pro League","Historic"]],
"Scotland":[["Celtic","🏴","Scottish Premiership","Elite"],["Rangers","🏴","Scottish Premiership","Elite"],["Aberdeen","🏴","Scottish Premiership","Development"],["Dundee United","🏴","Scottish Championship","Development"]],
"Turkey":[["Galatasaray","🇹🇷","Süper Lig","Elite"],["Fenerbahçe","🇹🇷","Süper Lig","Elite"],["Beşiktaş","🇹🇷","Süper Lig","Historic"],["Bursaspor","🇹🇷","1. Lig","Development"]],
"Greece":[["Olympiacos","🇬🇷","Super League Greece","Elite"],["Panathinaikos","🇬🇷","Super League Greece","Historic"],["PAOK","🇬🇷","Super League Greece","European"],["AEK Athens","🇬🇷","Super League Greece","Development"]],
"Croatia":[["Dinamo Zagreb","🇭🇷","HNL","European"],["Hajduk Split","🇭🇷","HNL","Historic"],["Rijeka","🇭🇷","HNL","Development"]],
"Serbia":[["Red Star Belgrade","🇷🇸","Serbian SuperLiga","European"],["Partizan","🇷🇸","Serbian SuperLiga","Historic"],["Vojvodina","🇷🇸","Serbian SuperLiga","Development"]],
"Switzerland":[["Young Boys","🇨🇭","Swiss Super League","European"],["Basel","🇨🇭","Swiss Super League","Historic"],["FC Zürich","🇨🇭","Swiss Super League","Development"]],
"USA":[["Inter Miami","🇺🇸","MLS","European"],["LAFC","🇺🇸","MLS","European"],["Seattle Sounders","🇺🇸","MLS","Development"],["Atlanta United","🇺🇸","MLS","Development"]],
"Mexico":[["Club América","🇲🇽","Liga MX","Elite"],["Chivas","🇲🇽","Liga MX","Historic"],["Monterrey","🇲🇽","Liga MX","European"],["Tigres","🇲🇽","Liga MX","Elite"],["Atlante","🇲🇽","Liga de Expansión","Development"]],
"Brazil":[...clubPool["Brazil"],["Corinthians","🇧🇷","Brasileirão","Elite"],["Santos","🇧🇷","Brasileirão","Historic"],["Cruzeiro","🇧🇷","Brasileirão","Historic"],["Vasco da Gama","🇧🇷","Brasileirão","Historic"],["Sport","🇧🇷","Série B","Development"]],
"Argentina":[...clubPool["Argentina"],["Independiente","🇦🇷","Liga Profesional","Historic"],["San Lorenzo","🇦🇷","Liga Profesional","Historic"],["Rosario Central","🇦🇷","Liga Profesional","Development"],["Gimnasia","🇦🇷","Primera Nacional","Development"]],
"Colombia":[["Atlético Nacional","🇨🇴","Primera A","Elite"],["Millonarios","🇨🇴","Primera A","Historic"],["América de Cali","🇨🇴","Primera A","Historic"],["Deportivo Cali","🇨🇴","Primera A","Development"]],
"Chile":[["Colo-Colo","🇨🇱","Primera División","Historic"],["Universidad de Chile","🇨🇱","Primera División","Historic"],["Universidad Católica","🇨🇱","Primera División","European"],["Santiago Wanderers","🇨🇱","Primera B","Development"]],
"Uruguay":[["Peñarol","🇺🇾","Primera División","Elite"],["Nacional","🇺🇾","Primera División","Elite"],["Defensor Sporting","🇺🇾","Primera División","Development"]],
"Japan":[...clubPool["Asia"],["Kawasaki Frontale","🇯🇵","J1 League","Elite"],["Yokohama F. Marinos","🇯🇵","J1 League","European"],["FC Tokyo","🇯🇵","J1 League","Development"],["JEF United","🇯🇵","J2 League","Development"]],
"South Korea":[["Jeonbuk","🇰🇷","K League 1","Elite"],["Ulsan HD","🇰🇷","K League 1","Elite"],["FC Seoul","🇰🇷","K League 1","Historic"],["Suwon Bluewings","🇰🇷","K League 2","Historic"]],
"Australia":[["Sydney FC","🇦🇺","A-League","European"],["Melbourne Victory","🇦🇺","A-League","Historic"],["Western Sydney","🇦🇺","A-League","Development"]],
"Saudi Arabia":[["Al Hilal","🇸🇦","Saudi Pro League","Elite"],["Al Nassr","🇸🇦","Saudi Pro League","Elite"],["Al Ittihad","🇸🇦","Saudi Pro League","European"],["Al Ahli","🇸🇦","Saudi Pro League","European"]],
"Africa":[...clubPool["Africa"],["TP Mazembe","🇨🇩","Linafoot","Elite"],["Raja Casablanca","🇲🇦","Botola Pro","Elite"],["Zamalek","🇪🇬","Egyptian Premier League","Elite"],["Orlando Pirates","🇿🇦","South African Premiership","European"],["Simba SC","🇹🇿","Tanzanian Premier League","Development"],["Enyimba","🇳🇬","Nigerian Premier League","Development"]],
"Asia":[...clubPool["Asia"],["Persepolis","🇮🇷","Persian Gulf Pro League","Elite"],["Esteghlal","🇮🇷","Persian Gulf Pro League","Historic"],["Al Sadd","🇶🇦","Qatar Stars League","Elite"],["Al Duhail","🇶🇦","Qatar Stars League","European"],["Johor Darul Ta'zim","🇲🇾","Malaysia Super League","Development"]],
"Americas":[...clubPool["Americas"],["Boca Juniors","🇦🇷","Liga Profesional","Elite"],["River Plate","🇦🇷","Liga Profesional","Elite"],["Flamengo","🇧🇷","Brasileirão","Elite"],["Palmeiras","🇧🇷","Brasileirão","Elite"],["Peñarol","🇺🇾","Primera División","Elite"]]
});

function renderClubs(){
 let origin=p.nation;
 let regionMap={"Egypt":"Africa","South Africa":"Africa","Japan":"Asia","South Korea":"Asia","Saudi Arabia":"Asia","United States":"Americas","Mexico":"Americas","Colombia":"Americas","Chile":"Americas","Peru":"Americas"};
 let pool=clubPool[origin]||clubPool[regionMap[origin]]||[];
 let regional=[];
 if(!pool.length) regional=clubPool.Americas.concat(clubPool.Africa,clubPool.Asia);
 else regional=pool.slice();
 // Always make the third option capable of being an international surprise.
 let international=[...clubPool.Africa,...clubPool.Asia,...clubPool.Americas].filter(c=>!regional.some(x=>x[0]===c[0]));
 let shuffled=a=>a.sort(()=>Math.random()-.5);
 let chosen=shuffled(regional).slice(0,Math.min(2,regional.length));
 if(international.length) chosen.push(shuffled(international)[0]);
 chosen=shuffled(chosen);
 let levelBase={"Elite":84,"European":78,"Historic":73,"Development":68};
 document.getElementById('clubs').innerHTML=
 `<div class="section-kicker">Your starting offers</div><h2>Three clubs are waiting</h2><p class="muted">Based on your nationality, plus one wildcard from another football region.</p>`+
 chosen.map((c,i)=>`<button class="club-card" onclick="chooseClub('${c[0].replace(/'/g,"\\'")}',${levelBase[c[3]]||68})">
 <div class="club-logo">${c[1]}</div><div class="club-info"><b>${c[0]}</b><small>${c[2]} · ${c[3]} project</small></div><div class="club-level">OFFER ${i+1}<br><small>${levelBase[c[3]]||68} base</small></div></button>`).join("");
 show('club');
}
function chooseClub(club,base){
 p.club=club;p.ovr=Math.round(Object.values(p.stats).reduce((a,b)=>a+b,0)/6);
 p.ovr=Math.max(p.ovr,base-10);p.year=2026;p.age=18;
 p.money=1200000+p.ovr*15000;p.morale=75;p.reputation=30;p.injuries=0;p.captain=false;p.trophyHistory=[];
 updateCareer();show('career');startSeason();
}
function updateCareer(){
 document.getElementById('pname').textContent=p.name;document.getElementById('meta').textContent=`${p.pos} · ${p.nation} · ${p.foot} foot · Age ${p.age}`;
 document.getElementById('stats').innerHTML=Object.entries(p.stats).map(([k,v])=>`<div class="stat"><span>${k}</span><b>${v}</b><div class="bar"><i style="width:${v}%"></i></div></div>`).join("");
 document.getElementById('careerSummary').innerHTML=`<div class="big">${p.ovr}</div><div class="muted">Overall rating</div><hr style="border-color:#263a55"><b>${p.club}</b><p>💰 €${fmt(p.money)}</p><p>🏆 ${p.trophies} trophies</p><p>⚽ ${p.goals} goals · 🎯 ${p.assists} assists</p><p>❤️ Morale ${p.morale} · ⭐ Reputation ${p.reputation}</p>`;
 document.getElementById('seasonTitle').textContent=`${p.year}/${String(p.year+1).slice(2)} — Age ${p.age}`;
 document.getElementById('history').innerHTML=p.history.map(x=>`<tr><td>${x.year}</td><td>${x.club}</td><td>${x.apps}</td><td>${x.g}</td><td>${x.a}</td><td>${x.r}</td><td>${x.trophies&&x.trophies.length?x.trophies.join(", "):"—"}</td><td>€${fmt(x.value)}</td></tr>`).reverse().join("");
document.getElementById('trophyCabinet').innerHTML=p.trophyHistory.length?p.trophyHistory.map(t=>`<span class="badge">🏆 ${t.trophy} · ${t.year} · ${t.club}</span>`).join(""):`<span class="muted">No trophies yet. Your first one is waiting.</span>`;
}
function fmt(n){return n>=1000000?(n/1000000).toFixed(1)+"M":Math.round(n/1000)+"K"}
function startSeason(){
 seasonDecision=null;
 document.getElementById('seasonStatus').innerHTML=`<div class="notice">🎬 <b>Season begins.</b> You are ${p.age} years old and your decisions this season will shape your career.</div>`;
 generateDecision();
 updateCareer();
}
function generateDecision(){
 const age=p.age, pos=p.pos.split(" ")[0];
 let pool=[];
 pool.push({title:"🏋️ Pre-season training",text:"Your coach asks what you want to focus on.",choices:[
  ["Explosive training","Improve pace and physicality.",()=>{p.stats.Pace+=2;p.stats.Physical+=1;p.morale+=3}],
  ["Technical training","Improve your technical quality.",()=>{p.stats.Dribbling+=2;p.stats.Passing+=1;p.morale+=2}],
  ["Finishing drills","Become more clinical.",()=>{p.stats.Finishing+=3;p.morale+=1}]
 ]});
 if(age>=20) pool.push({title:"💼 Transfer offer",text:"A bigger club has made an approach for you.",choices:[
  ["Accept the move","More prestige, more pressure.",()=>{let clubs=["Manchester City","Bayern Munich","Arsenal","Inter","Paris FC"];p.club=clubs[Math.floor(Math.random()*clubs.length)];p.money*=1.45;p.reputation+=12;p.morale+=4}],
  ["Stay loyal","Keep your role and become a club leader.",()=>{p.morale+=8;p.reputation+=4}],
  ["Ask for a loan","Prioritise playing time.",()=>{p.morale+=5;p.reputation+=2}]
 ]});
 pool.push({title:"👔 The manager's decision",text:"You can influence how the coach uses you.",choices:[
  ["Demand to start","Risky, but huge upside.",()=>{p.morale+=2;p.reputation+=6}],
  ["Accept rotation","Stay patient and develop.",()=>{p.stats.Physical+=1;p.morale+=6}],
  ["Ask to change position","Try something new.",()=>{p.morale+=4;p.reputation+=3}]
 ]});
 if(p.reputation>=55 || p.age>=22) pool.push({title:"🇪🇸 International call-up",text:"The national team is watching you.",choices:[
  ["Accept the call-up","Represent your country.",()=>{p.morale+=12;p.reputation+=15}],
  ["Decline and rest","Protect your club season.",()=>{p.morale+=3;p.stats.Physical+=1}]
 ]});
 if(Math.random()<.28) pool.push({title:"🩹 Play through pain?",text:"You have picked up a knock before an important match.",choices:[
  ["Play anyway","Big risk, big reward.",()=>{p.morale+=4;p.reputation+=8;p.injuries+=1}],
  ["Rest","Protect your long-term career.",()=>{p.morale+=8;p.injuries=Math.max(0,p.injuries-1)}]
 ]});
 const d=pool[Math.floor(Math.random()*pool.length)];
 document.getElementById('event').innerHTML=`<div class="notice"><b>${d.title}</b><br>${d.text}</div>`;
 document.getElementById('decisionBox').innerHTML=d.choices.map((c,i)=>`<button class="choice" onclick="makeDecision(${i})"><b>${c[0]}</b><small>${c[1]}</small></button>`).join("");
 window.currentDecision=d;
}
function makeDecision(i){
 const d=window.currentDecision; d.choices[i][2]();
 Object.keys(p.stats).forEach(k=>p.stats[k]=Math.max(35,Math.min(99,p.stats[k])));
 p.morale=Math.max(1,Math.min(100,p.morale));p.reputation=Math.max(0,Math.min(100,p.reputation));
 seasonDecision=d.choices[i][0];
 document.getElementById('decisionBox').innerHTML=`<div class="notice">✅ <b>Decision made:</b> ${seasonDecision}<br><span class="muted">Now the season will be simulated based on your choice.</span></div><div class="actions"><button class="btn" onclick="playSeason()">Play the season</button></div>`;
}
function playSeason(){
 let pos=p.pos.split(" ")[0], attack=["ST","LW","CAM"].includes(pos), mid=["CM"].includes(pos);
 let baseMinutes=22+(p.ovr-60)*1.25+(p.morale-50)*.15+(p.reputation-30)*.08;
 if(seasonDecision.includes("start")||seasonDecision.includes("Explosive"))baseMinutes+=5;
 if(seasonDecision.includes("rotation"))baseMinutes-=4;
 if(p.injuries)baseMinutes-=8;
 let apps=Math.min(55,Math.max(8,Math.round(baseMinutes+Math.random()*15)));
 let g=attack?Math.round(apps*(p.stats.Finishing/100)*(.25+Math.random()*.30)):Math.round(apps*(p.stats.Finishing/100)*(.04+Math.random()*.14));
 let a=attack||mid?Math.round(apps*(p.stats.Passing/100)*(.14+Math.random()*.20)):Math.round(apps*(p.stats.Passing/100)*(.05+Math.random()*.13));
 let rating=(6.15+p.ovr/52+(p.morale-50)/120+Math.random()*.85).toFixed(1);
 let win=Math.random()<Math.min(.68,.16+p.ovr/155+p.reputation/500);
 let value=Math.round(p.money*(1.06+(p.ovr-60)/210+Math.random()*.28));

 // Trophy simulation: league + domestic cup + continental cup + super cup.
 let trophies=[];
 let leagueChance=Math.min(.62,.06+p.ovr/180+p.reputation/700);
 let cupChance=Math.min(.48,.08+p.ovr/220);
 let continentalChance=(p.reputation>55?0.18:0.06)+(p.ovr>84?0.10:0);
 if(win && Math.random()<leagueChance)trophies.push("League title");
 if(Math.random()<cupChance)trophies.push("Domestic Cup");
 if(Math.random()<continentalChance)trophies.push("Continental trophy");
 if(trophies.length===0 && Math.random()<.05)trophies.push("Super Cup");

 trophies.forEach(t=>{p.trophies++;p.trophyHistory.push({year:p.year,club:p.club,trophy:t})});
 p.history.push({year:p.year,club:p.club,apps,g,a,r:rating,value,trophies:[...trophies]});
 p.apps+=apps;p.goals+=g;p.assists+=a;p.money=value;

 let growth=p.age<24?2:p.age<28?1:p.age<31?0:-1;
 Object.keys(p.stats).forEach(k=>p.stats[k]=Math.max(35,Math.min(99,p.stats[k]+growth+(Math.random()<.32?1:0))));
 p.ovr=Math.round(Object.values(p.stats).reduce((x,y)=>x+y,0)/6);
 p.reputation=Math.min(100,p.reputation+(g>=15?5:2)+(trophies.length?5:0));
 p.morale=Math.max(25,Math.min(100,p.morale+(trophies.length?9:-3)));
 if(p.injuries){p.injuries=0;p.morale-=4}

 let events=[];
 if(trophies.length)events.push(`🏆 <b>${trophies.join(" · ")}</b> — ${trophies.length} trophy${trophies.length>1?"ies":""} won this season.`);
 if(g>=15)events.push("🔥 You finished among the season's top scorers.");
 if(a>=12)events.push("🎯 Your creativity made headlines.");
 if(rating>=8)events.push("⭐ Outstanding individual season.");
 if(Math.random()<.16 && p.age>=21){
  let offers=["Manchester City","Bayern Munich","Arsenal","Inter","Paris FC","Galatasaray","Al Hilal"].filter(x=>x!==p.club);
  let old=p.club;p.club=offers[Math.floor(Math.random()*offers.length)];
  events.push(`🔄 Summer transfer: ${old} → ${p.club}.`);
 }
 if(!events.length)events.push("📈 A solid season. Your career continues to develop.");

 let trophyText=trophies.length?`<p><b>🏆 Trophies this season:</b> ${trophies.join(" · ")}</p>`:"<p class=\"muted\">No major trophy this season.</p>";
 document.getElementById('event').innerHTML=`<div class="notice">${events.join("<br>")}</div>${trophyText}<p><b>${apps} appearances</b> · ${g} goals · ${a} assists · Rating ${rating}</p>`;
 p.year++;p.age++;updateCareer();
 if(p.age>=36){
  document.getElementById('decisionBox').innerHTML=`<div class="notice">🏁 You are ${p.age}. This may be the right time to consider retirement.</div>`;
 }else{
  document.getElementById('decisionBox').innerHTML=`<div class="actions"><button class="btn" onclick="startSeason()">Next season →</button></div>`;
 }
}
function retire(){
 p.retired=true;let score=p.trophies*8+p.goals*.08+p.assists*.05+p.ovr*1.2;
 let title=score>600?"GLOBAL ICON":score>430?"CLUB LEGEND":score>300?"STAR":"CULT HERO";
 document.getElementById('endTitle').textContent=title;document.getElementById('endText').textContent=`${p.name} retired at ${p.age}. A career remembered at ${p.club}.`;
 document.getElementById('endStats').innerHTML=[["Overall",p.ovr],["Apps",p.apps],["Goals",p.goals],["Assists",p.assists],["Trophies",p.trophies],["Value","€"+fmt(p.money)]].map(x=>`<div class="stat"><span>${x[0]}</span><b>${x[1]}</b></div>`).join("");
 show('end');
}
