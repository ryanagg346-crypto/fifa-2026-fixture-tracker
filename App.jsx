import React, {useEffect, useMemo, useState} from "react";
import "./style.css";

const matches=[
{
id:1,
stage:"Group Stage",
group:"Group A",
date:"2026-06-11",
time:"03:00 PM BST",
home:"🇲🇽 Mexico",
away:"🇿🇦 South Africa",
venue:"Estadio Azteca",
city:"Mexico City",
host:"Mexico"
},
{
id:2,
stage:"Final",
group:"",
date:"2026-07-19",
time:"08:00 PM BST",
home:"🇺🇸 Winner SF1",
away:"🇺🇸 Winner SF2",
venue:"MetLife Stadium",
city:"New York/New Jersey",
host:"USA"
}
];

function Card({m}){
return <div className={"card "+(m.stage==="Final"?"final":m.stage.includes("Final")?"ko":"group")}>
<h3>{m.stage} {m.group && "• "+m.group}</h3>
<h2>{m.home}<br/>VS<br/>{m.away}</h2>
<p>📅 {m.date}<br/>🕒 {m.time}</p>
<p>🏟 {m.venue}<br/>📍 {m.city}</p>
</div>
}

export default function App(){
const [stage,setStage]=useState("All");
const [group,setGroup]=useState("All");
const [host,setHost]=useState("All");
const [date,setDate]=useState("");
const [count,setCount]=useState("");

useEffect(()=>{
let t=setInterval(()=>{
let d=new Date("2026-06-11T00:00:00+06:00")-new Date();
if(d<0){setCount("Started");return;}
setCount(
Math.floor(d/86400000)+"d "+
Math.floor(d/3600000%24)+"h "+
Math.floor(d/60000%60)+"m "+
Math.floor(d/1000%60)+"s"
)
},1000);
return()=>clearInterval(t);
},[]);

const list=useMemo(()=>matches.filter(m=>
(stage==="All"||m.stage===stage)&&
(group==="All"||m.group===group)&&
(host==="All"||m.host===host)&&
(!date||m.date===date)
),[stage,group,host,date]);

return <div className="app">
<header>
<h1>⚽ FIFA WORLD CUP 2026 TRACKER</h1>
<h3>🇧🇩 All times in Bangladesh Standard Time (BST)</h3>
<div className="count">Opening Match Countdown: {count}</div>
</header>

<section className="today">
<h2>🔥 Today's Matches</h2>
{matches.filter(x=>x.date===new Date().toISOString().slice(0,10)).map(x=><Card key={x.id} m={x}/>)}
</section>

<div className="filters">
<select onChange={e=>setStage(e.target.value)}>
<option>All</option><option>Group Stage</option><option>Round of 16</option><option>Quarter Final</option><option>Semi Final</option><option>Final</option>
</select>

<select onChange={e=>setGroup(e.target.value)}>
<option>All</option><option>Group A</option><option>Group B</option><option>Group C</option>
</select>

<input type="date" onChange={e=>setDate(e.target.value)}/>

<select onChange={e=>setHost(e.target.value)}>
<option>All</option><option>USA</option><option>Canada</option><option>Mexico</option>
</select>
</div>

{list.map(m=><Card key={m.id} m={m}/>)}

</div>
}