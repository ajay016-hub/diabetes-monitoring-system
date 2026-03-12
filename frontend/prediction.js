async function runPrediction() {

  const glucose = document.getElementById("glucose").value;
  const bp = document.getElementById("bp").value;
  const bmi = document.getElementById("bmi").value;
  const insulin = document.getElementById("insulin").value;
  const age = document.getElementById("age").value;

  const resultBox = document.getElementById("result");

  if (!glucose || !bp || !bmi || !insulin || !age) {
    alert("Please fill all fields");
    return;
  }

  try {

    resultBox.innerHTML = "Running ML prediction...";
    resultBox.style.background = "#ecf0f1";

    const response = await fetch("http://localhost:5000/api/health/predict", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        pregnancies: 2,
        glucose: Number(glucose),
        bloodPressure: Number(bp),
        skinThickness: 20,
        insulin: Number(insulin),
        bmi: Number(bmi),
        diabetesPedigreeFunction: 0.5,
        age: Number(age)

      })

    });

    const data = await response.json();

    if (response.ok) {

      if (data.riskLevel === "High Risk") {
        resultBox.style.background = "#ffe5e5";
        resultBox.style.color = "#c0392b";
      } else {
        resultBox.style.background = "#e6f9ec";
        resultBox.style.color = "#2e7d32";
      }

      resultBox.innerHTML = `
      <h3>Prediction Result</h3>
      <p><strong>Risk Level:</strong> ${data.riskLevel}</p>
      <p><strong>Recommendation:</strong> ${data.recommendation}</p>
      `;

    } else {

      resultBox.style.background = "#ffe5e5";
      resultBox.style.color = "#c0392b";
      resultBox.innerHTML = "Prediction failed";

    }

  } catch (error) {

    console.error(error);

    resultBox.style.background = "#ffe5e5";
    resultBox.style.color = "#c0392b";
    resultBox.innerHTML = "Prediction service error";

  }

}