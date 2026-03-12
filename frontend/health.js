const userId = "69b04109613a7c8555b452d8";

async function addHealthData(){

const glucose = document.getElementById("glucose").value;
const bp = document.getElementById("bp").value;
const bmi = document.getElementById("bmi").value;
const insulin = document.getElementById("insulin").value;
const age = document.getElementById("age").value;

if(!glucose || !bp || !bmi || !insulin || !age){

alert("Please fill all fields");

return;

}

try{

const response = await fetch("http://localhost:5000/api/health/add",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

userId,
glucose,
bloodPressure:bp,
bmi,
insulin,
age

})

});

const data = await response.json();

if(response.ok){

alert("Health data saved successfully");

document.getElementById("glucose").value="";
document.getElementById("bp").value="";
document.getElementById("bmi").value="";
document.getElementById("insulin").value="";
document.getElementById("age").value="";

}

else{

alert(data.error);

}

}

catch(error){

alert("Server error");

}

}