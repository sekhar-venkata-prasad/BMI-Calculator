function calculateBMI() {
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("result");

  if (!height || !weight || height <= 0 || weight <= 0) {
    result.innerText = "⚠️ Please enter valid height and weight.";
    result.style.color = "red";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#FFA500";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    category = "Normal";
    color = "#0bf241ff";
  } else if (bmi >= 25 && bmi <= 29.9) {
    category = "Overweight";
    color = "#ffc107";
  } else {
    category = "Obese";
    color = "#dc3545";
  }

  result.innerHTML = `Your BMI is <strong>${bmi}</strong> (<span style="color:${color}">${category}</span>)`;
  result.style.color = "#333";
}
