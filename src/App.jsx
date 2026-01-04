import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [weight, setWeight] = useState(""); // in kg
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [BMI, setBMI] = useState("");
  const [message, setMessage] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const f = parseFloat(feet);
    const i = parseFloat(inches) || 0; // default to 0 if inches is empty

    if (!w || !f || w <= 0 || f <= 0) {
      alert("Please enter a valid weight and height");
    } else {
      // 1. Convert everything to total inches
      const totalInches = f * 12 + i;

      // 2. Convert inches to meters (1 inch = 0.0254 meters)
      const heightInMeters = totalInches * 0.0254;

      // 3. BMI Formula: kg / m^2
      const bmiValue = w / (heightInMeters * heightInMeters);

      setBMI(bmiValue.toFixed(1));

      // BMI Categories
      if (bmiValue < 18.5) {
        setMessage("You are underweight");
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setMessage("You have a healthy weight");
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setMessage("You are overweight");
      } else {
        setMessage("Obese");
      }
    }
  };

  const resetForm = () => {
    setWeight("");
    setFeet("");
    setInches("");
    setBMI("");
    setMessage("");
  };

  return (
    <div className="App">
      <div className="container">
        <h1>
          BMI Calculator <br />
          (KG / Feet)
        </h1>
        <form onSubmit={calculateBMI}>
          <div>
            <label>Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <div>
              <label>Feet</label>
              <input
                type="number"
                value={feet}
                onChange={(e) => setFeet(e.target.value)}
              />
            </div>
            <div>
              <label>Inches</label>
              <input
                type="number"
                value={inches}
                onChange={(e) => setInches(e.target.value)}
              />
            </div>
          </div>
          <div className="btn-container">
            <button className="btn" type="submit">
              Calculate
            </button>
            <button
              className="btn btn-outline"
              type="button"
              onClick={resetForm}
            >
              Reset
            </button>
          </div>
        </form>

        {BMI && (
          <div className="center">
            <h3>Your BMI: {BMI}</h3>
            <p>{message}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
