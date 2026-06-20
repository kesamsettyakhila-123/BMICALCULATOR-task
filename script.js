let mode = "feet";

const feetBtn = document.getElementById("feetBtn");
const inchBtn = document.getElementById("inchBtn");

feetBtn.addEventListener("click", () => {
    mode = "feet";

    document.getElementById("feetSection").style.display = "block";
    document.getElementById("inchSection").style.display = "none";

    feetBtn.classList.add("active");
    inchBtn.classList.remove("active");
});

inchBtn.addEventListener("click", () => {
    mode = "inch";

    document.getElementById("feetSection").style.display = "none";
    document.getElementById("inchSection").style.display = "block";

    inchBtn.classList.add("active");
    feetBtn.classList.remove("active");
});

function calculateBMI() {

    let weight = parseFloat(document.getElementById("weight").value);

    if (!weight || weight <= 0) {
        alert("Enter valid weight");
        return;
    }

    let totalHeightInches;

    if (mode === "feet") {

        let feet = parseFloat(document.getElementById("feet").value);
        let inch = parseFloat(document.getElementById("inch").value) || 0;

        if (!feet || feet <= 0) {
            alert("Enter valid height");
            return;
        }

        totalHeightInches = (feet * 12) + inch;

    } else {

        totalHeightInches = parseFloat(document.getElementById("totalInches").value);

        if (!totalHeightInches || totalHeightInches > 180) {
            alert("Height should be between 1 and 180 inches");
            return;
        }
    }

    let heightMeters = totalHeightInches * 0.0254;

    let bmi = weight / (heightMeters * heightMeters);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } 
    else if (bmi < 25) {
        category = "Normal Weight";
    } 
    else if (bmi < 30) {
        category = "Overweight";
    } 
    else {
        category = "Obese";
    }

    document.getElementById("result").style.display = "block";
    document.getElementById("bmi").innerHTML = "BMI : " + bmi.toFixed(2);
    document.getElementById("category").innerHTML = "Category : " + category;
}