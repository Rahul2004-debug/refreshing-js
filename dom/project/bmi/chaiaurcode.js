
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const results = document.querySelector("#results");

    if (isNaN(height) || height <= 0) {
        results.innerHTML = "❌ Please provide a valid height";
    }
    else if (isNaN(weight) || weight <= 0) {
        results.innerHTML = "❌ Please provide a valid weight";
    }
    else {
        const bmi = (weight * 10000) / (height * height);
        results.innerHTML = `<span>Your BMI is: ${bmi.toFixed(2)}</span>`;
    }
});
``