// Faulty Calculator Logic

const btn = document.querySelector(".btn");
const resultDiv = document.querySelector(".result");

btn.addEventListener("click", () => {
    let a = Math.random();

    let x = Number(document.getElementById("num1").value);
    let y = Number(document.getElementById("num2").value);
    let z = document.getElementById("operator").value.trim();

    if (isNaN(x) || isNaN(y) || !["+", "-", "*", "/"].includes(z)) {
        resultDiv.textContent = "Please enter valid numbers and operator";
        return;
    }

    let obj = {
        "+": "/",
        "-": "*",
        "*": "+",
        "/": "-"
    };

    let finalOperator = z;

    if (a < 0.1) {
        finalOperator = obj[z];
        resultDiv.textContent =
            `Faulty Result 😈 : ${eval(`${x} ${finalOperator} ${y}`)}`;
    } else {
        resultDiv.textContent =
            `Correct Result 😇 : ${eval(`${x} ${finalOperator} ${y}`)}`;
    }
});
