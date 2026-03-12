const userId = "69b04109613a7c8555b452d8";

async function loadHistory(){

try{

const response = await fetch(
`http://localhost:5000/api/health/history/${userId}`
);

const data = await response.json();

const tableBody = document.querySelector("#historyTable tbody");

tableBody.innerHTML="";

data.forEach(record=>{

const row = document.createElement("tr");

row.innerHTML = `
<td>${new Date(record.date).toLocaleDateString()}</td>
<td>${record.glucose || "-"}</td>
<td>${record.bloodPressure || "-"}</td>
<td>${record.bmi || "-"}</td>
<td>${record.insulin || "-"}</td>
<td>${record.age || "-"}</td>
`;

tableBody.appendChild(row);

});

}

catch(error){

alert("Error loading history");

}

}