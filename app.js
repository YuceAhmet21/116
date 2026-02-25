
const namePool=[
"Ahmet","Halitcan","Kübra","Zekos",
"Emre","Yusuf","Merve","Eren","Seda",
"Burak","Elif","Can","Ayşe","Onur"
];

let state={players:[],rows:[],currentPlayer:0};

function renderMenu(){
document.getElementById("app").innerHTML=`
<div class="screen">
<div class="title">YazBoz</div>
<button class="btn btn-back" onclick="start101()">101 Tekli Başlat</button>
</div>`;
}

function start101(){
let shuffled=[...namePool].sort(()=>0.5-Math.random());
let selected=shuffled.slice(0,4);
state.players=selected.map(n=>({name:n,total:0}));
state.rows=[];
state.currentPlayer=0;
render101();
}

function render101(){
const totals=state.players.map(p=>p.total);
const max=Math.max(...totals);
const min=Math.min(...totals);
let header="<tr>";
state.players.forEach(p=>{
let cls=p.total===max?"top-red":p.total===min?"top-green":"";
header+=`<th>${p.name}<br><span class="${cls}">${p.total}</span></th>`;
});
header+="</tr>";
let body=state.rows.map(r=>"<tr>"+r.map(v=>`<td>${v??""}</td>`).join("")+"</tr>").join("");
document.getElementById("app").innerHTML=`
<div class="screen">
<button class="btn btn-back" onclick="renderMenu()">Menü</button>
<div class="title">101 Tekli</div>
<div class="table-wrap">
<table class="table"><thead>${header}</thead><tbody>${body}</tbody></table>
</div>
<div class="controls">
<button class="cbtn c-blue" onclick="openInput()">Taş Gir</button>
<button class="cbtn c-red" onclick="ceza()">+101</button>
<button class="cbtn c-green" onclick="kafa()">-101</button>
<button class="cbtn c-purple" onclick="apply800()">800</button>
<button class="cbtn c-orange" onclick="undo()">Geri Al</button>
</div>
</div>`;
}

function openInput(){
const modal=document.getElementById("modal");
modal.classList.remove("hidden");
modal.innerHTML=`
<div class="modal-box">
<div>${state.players[state.currentPlayer].name} Taş</div>
<input type="number" id="val"/>
<button onclick="confirmInput()">Tamam</button>
</div>`;
}

function confirmInput(){
const val=parseInt(document.getElementById("val").value)||0;
addRow(val);
document.getElementById("modal").classList.add("hidden");
}

function addRow(value){
let row=new Array(state.players.length).fill(null);
row[state.currentPlayer]=value;
state.players[state.currentPlayer].total+=value;
state.rows.push(row);
state.currentPlayer=(state.currentPlayer+1)%state.players.length;
render101();
}

function ceza(){addRow(101);}
function kafa(){addRow(-101);}

function apply800(){
let row=new Array(state.players.length).fill(null);
state.players.forEach((p,i)=>{
if(i!==state.currentPlayer){row[i]=400;p.total+=400;}
});
state.rows.push(row);
render101();
}

function undo(){
const last=state.rows.pop();
if(!last)return;
last.forEach((v,i)=>{if(v!==null)state.players[i].total-=v;});
render101();
}

renderMenu();
