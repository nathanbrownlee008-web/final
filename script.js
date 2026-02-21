let valueBets = JSON.parse(localStorage.getItem('valueBets')) || [];
let strategieBets = JSON.parse(localStorage.getItem('strategieBets')) || [];
let historyBets = JSON.parse(localStorage.getItem('historyBets')) || [];
let admin=false;

function save(){
localStorage.setItem('valueBets',JSON.stringify(valueBets));
localStorage.setItem('strategieBets',JSON.stringify(strategieBets));
localStorage.setItem('historyBets',JSON.stringify(historyBets));
}

function switchTab(tab,e){
document.querySelectorAll('.tabPage').forEach(p=>p.classList.add('hidden'));
document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
document.getElementById(tab).classList.remove('hidden');
e.target.classList.add('active');
}

function toggleAdmin(){
if(prompt("Password:")==="1234"){
admin=!admin;
document.getElementById('uploadBtn').classList.toggle('hidden');
}
}

function renderValue(){
let search=document.getElementById('search').value.toLowerCase();
let minProb=parseFloat(document.getElementById('minProb').value)||0;
let body=document.getElementById('valueBody');
body.innerHTML="";
valueBets.filter(b=>
b.home.toLowerCase().includes(search) &&
b.probability>=minProb
).forEach(b=>{
body.innerHTML+=`
<tr>
<td>${b.date}</td>
<td>${b.league}</td>
<td>${b.home}</td>
<td>${b.away}</td>
<td>${b.market}</td>
<td>${b.probability}%</td>
<td>${b.odds}</td>
<td>${b.edge}%</td>
<td>${b.bookie}</td>
</tr>`;
});
}

function handleCSV(e){
let file=e.target.files[0];
let reader=new FileReader();
reader.onload=function(evt){
let rows=evt.target.result.split('\n');
rows.slice(1).forEach(r=>{
let c=r.split(',');
if(c.length>8){
valueBets.push({
date:c[0],league:c[1],home:c[2],away:c[3],
market:c[4],probability:parseFloat(c[5]),
odds:c[6],edge:c[7],bookie:c[8]
});
}
});
save();
renderValue();
};
reader.readAsText(file);
}

function addStrategie(){
let date=prompt("Date:");
let desc=prompt("Description:");
let odds=prompt("Total Odds:");
let notes=prompt("Notes:");
strategieBets.push({date,desc,odds,notes});
save();
renderStrategie();
}

function renderStrategie(){
let body=document.getElementById('strategieBody');
body.innerHTML="";
strategieBets.forEach((b,i)=>{
body.innerHTML+=`
<tr>
<td>${b.date}</td>
<td>${b.desc}</td>
<td>${b.odds}</td>
<td>${b.notes}</td>
<td><button onclick="deleteStrategie(${i})">X</button></td>
</tr>`;
});
}

function deleteStrategie(i){
strategieBets.splice(i,1);
save();
renderStrategie();
}

renderValue();
renderStrategie();
