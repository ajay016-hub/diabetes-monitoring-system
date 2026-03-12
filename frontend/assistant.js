const userId = "69b04109613a7c8555b452d8";

async function getAdvice(){

const resultBox = document.getElementById("result");

try{

resultBox.innerHTML = "Analyzing your health data...";
resultBox.style.background = "#ecf0f1";

const response = await fetch(
"http://localhost:5000/api/health/assistant",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({ userId })

}
);

const data = await response.json();

if(response.ok){

/* color based on risk */

if(data.riskLevel === "High Risk"){
resultBox.style.background = "#ffe5e5";
resultBox.style.color = "#c0392b";
}
else if(data.riskLevel === "Moderate Risk"){
resultBox.style.background = "#fff3cd";
resultBox.style.color = "#856404";
}
else{
resultBox.style.background = "#e6f9ec";
resultBox.style.color = "#2e7d32";
}

resultBox.innerHTML = `
<h3>Health Analysis</h3>

<p><strong>Risk Level:</strong> ${data.riskLevel}</p>

<p><strong>Advice:</strong> ${data.advice}</p>

<p><strong>Consult Doctor:</strong> ${data.consultDoctor ? "Yes" : "No"}</p>

<p><strong>Next Check:</strong> ${data.nextCheck}</p>
`;

}
else{

resultBox.style.background = "#ffe5e5";
resultBox.innerHTML = "Failed to analyze health data";

}

}

catch(error){

console.error(error);

resultBox.style.background = "#ffe5e5";
resultBox.innerHTML = "Assistant service error";

}

}