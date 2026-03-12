from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load trained model
model = joblib.load("diabetes_model.pkl")


@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    # Convert incoming values to numbers
    pregnancies = float(data["pregnancies"])
    glucose = float(data["glucose"])
    bloodPressure = float(data["bloodPressure"])
    skinThickness = float(data["skinThickness"])
    insulin = float(data["insulin"])
    bmi = float(data["bmi"])
    diabetesPedigreeFunction = float(data["diabetesPedigreeFunction"])
    age = float(data["age"])

    features = np.array([[
        pregnancies,
        glucose,
        bloodPressure,
        skinThickness,
        insulin,
        bmi,
        diabetesPedigreeFunction,
        age
    ]])

    prediction = model.predict(features)[0]

    risk = "High Risk" if prediction == 1 else "Low Risk"

    return jsonify({
        "riskLevel": risk
    })


if __name__ == "__main__":
    app.run(port=5001)