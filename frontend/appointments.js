const userId = "69b04109613a7c8555b452d8";

async function loadAppointments(){

const container = document.getElementById("appointmentsList");

try{

container.innerHTML = "Loading appointments...";

const response = await fetch(
"http://localhost:5000/api/appointments/user/" + userId
);

const appointments = await response.json();

container.innerHTML = "";

if(!appointments || appointments.length === 0){

container.innerHTML = "<p>No appointments booked</p>";
return;

}

appointments.forEach(app=>{

const card = document.createElement("div");
card.className = "appointment-card";

card.innerHTML = `
<h3>👨‍⚕️ ${app.doctorName}</h3>

<p><strong>Date:</strong> ${new Date(app.date).toLocaleDateString()}</p>

<p><strong>Time:</strong> ${app.time || "Not specified"}</p>

<p class="status-booked">
Status: ${app.status}
</p>

<button class="cancel-btn"
onclick="deleteAppointment('${app._id}')">
Cancel Appointment
</button>
`;

container.appendChild(card);

});

}
catch(error){

console.error(error);

container.innerHTML =
"<p>Failed to load appointments</p>";

}

}



async function deleteAppointment(id){

const confirmDelete = confirm("Cancel this appointment?");

if(!confirmDelete) return;

try{

const response = await fetch(
"http://localhost:5000/api/appointments/delete/" + id,
{
method:"DELETE"
}
);

const data = await response.json();

loadAppointments();

}
catch(error){

console.error(error);
alert("Failed to cancel appointment");

}

}


window.onload = loadAppointments;