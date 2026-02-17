// Underweight : below 18.5
// Normal weight : 18.5 - 24.9
// Overweight: 25.0 - 29.9
// Obese: 30.0 or higher

let weight = prompt("What is your weight?");
let height = prompt("What is your height?") / 100;

function checkBMI() {
  let bmi = (weight / Math.pow(height, 2)).toFixed(1);
  let result = "";

  if (bmi < 18.5) {
    result = `
   Your BMI : ${bmi}.
   You are underweight.
   `;
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    result = `
   Your BMI : ${bmi}.
   Your weight is normal.
   `;
  } else if (bmi >= 25 && bmi <= 29.9) {
    result = `
   Your BMI : ${bmi}.
   You are overweight.
   `;
  } else if (bmi >= 30) {
    result = `
   Your BMI : ${bmi}.
   You are obese.
   `;
  }

  return result;
}

console.log(checkBMI());
