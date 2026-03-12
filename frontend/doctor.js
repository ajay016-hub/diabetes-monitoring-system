const userId = "69b04109613a7c8555b452d8";

async function loadDoctors() {

  const container = document.getElementById("doctorList");

  try {

    container.innerHTML = "Loading doctors...";

    const response = await fetch("http://localhost:5000/api/doctors/list");

    if (!response.ok) {
      throw new Error("Server error");
    }

    const doctors = await response.json();

    container.innerHTML = "";

    if (doctors.length === 0) {
      container.innerHTML = "<p>No doctors available</p>";
      return;
    }

    doctors.forEach(doc => {

      const card = document.createElement("div");
      card.className = "doctor-card";

      card.innerHTML = `
        <h3>👨‍⚕️ ${doc.name}</h3>

        <p><strong>Specialization:</strong> ${doc.specialization}</p>
        <p><strong>Hospital:</strong> ${doc.hospital}</p>
        <p><strong>Experience:</strong> ${doc.experience} years</p>
        <p><strong>Contact:</strong> ${doc.contact}</p>

        <label>Select Date</label>
        <input type="date" id="date-${doc._id}">

        <label>Select Time</label>
        <input type="time" id="time-${doc._id}">

        <button class="book-btn"
        id="btn-${doc._id}"
        onclick="bookDoctor('${doc._id}','${doc.name}')">
        Book Appointment
        </button>

        <div id="status-${doc._id}" class="booking-status"></div>
      `;

      container.appendChild(card);

    });

  } catch (error) {

    console.error(error);
    container.innerHTML = "Failed to load doctors";

  }

}


async function bookDoctor(doctorId, doctorName) {

  const date = document.getElementById(`date-${doctorId}`).value;
  const time = document.getElementById(`time-${doctorId}`).value;

  const button = document.getElementById(`btn-${doctorId}`);
  const status = document.getElementById(`status-${doctorId}`);

  if (!date || !time) {

    status.style.color = "red";
    status.innerHTML = "Please select date and time";
    return;

  }

  button.disabled = true;
  button.innerText = "Booking...";

  try {

    const response = await fetch("http://localhost:5000/api/appointments/book", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        userId,
        doctorId,
        doctorName,
        date,
        time
      })

    });

    const data = await response.json();

    if (response.ok) {

      status.style.color = "green";
      status.innerHTML = "✔ Appointment booked successfully";

      button.innerText = "Booked";

    } else {

      button.disabled = false;
      button.innerText = "Book Appointment";

      status.style.color = "red";
      status.innerHTML = data.error || "Booking failed";

    }

  } catch (error) {

    console.error(error);

    button.disabled = false;
    button.innerText = "Book Appointment";

    status.style.color = "red";
    status.innerHTML = "Booking service error";

  }

}