const userId = "69b04109613a7c8555b452d8";

let chart = null;

async function loadTrend(){

try{

const response = await fetch(
`http://localhost:5000/api/health/history/${userId}`
);

const data = await response.json();

const dates = data.map(r => new Date(r.date).toLocaleDateString());

const glucose = data.map(r => r.glucose);

const ctx = document.getElementById("trendChart").getContext("2d");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{

type:"line",

data:{
labels:dates,

datasets:[{

label:"Glucose Level",

data:glucose,

borderColor:"red",

backgroundColor:"rgba(255,0,0,0.2)",

tension:0.3

}]

},

options:{
responsive:true
}

});

}

catch(error){

alert("Error loading trend graph");

}

}