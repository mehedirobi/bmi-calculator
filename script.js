const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calculateBtn = document.getElementById('calculateBtn');
const result = document.getElementById('result');

calculateBtn.addEventListener('click', function() {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    // Validation
    if (!weight || !height || weight <= 0 || height <= 0) {
        result.textContent = "Please enter valid positive numbers for weight and height.";
        return;
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;

    // BMI calculation
    const bmi = weight / (heightInMeters ** 2);
    const roundedBMI = bmi.toFixed(2);

    // BMI category
    let category = '';
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    // Display result
    result.textContent = `Your BMI is ${roundedBMI} (${category})`;
});