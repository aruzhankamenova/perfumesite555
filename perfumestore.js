/* =======THEME TOGGLE FUNCTION ======== */

const button = document.getElementById("themeToggle");
button.addEventListener("click", function() {
    document.body.classList.toggle("dark");
}); 
/* =====  quiz code ========== */

document.addEventListener("DOMContentLoaded", function () {
    const correctAnswers = [0, 1, 0];
    document
        .getElementById("submitQuiz")
        .addEventListener("click", function () {
            let answers = [
                Number(document.getElementById("q1").value),
                Number(document.getElementById("q2").value),
                Number(document.getElementById("q3").value)
            ];
            let score = 0;

            for (let i = 0; i < correctAnswers.length; i++) {
                if (answers[i] === correctAnswers[i]) {
                    score++;
                }
            }
            let result = document.getElementById("result");

            if (score === 3) {
                result.textContent =
                    "Congrats! All correct — you get 7% discount!";
            } else {
                result.textContent =
                    "You got " + score + "/3 correct.";
            }
        });

});
/* ======== DISCOUNT CALCULATOR ========== */
document.addEventListener("DOMContentLoaded", function () {
    const calcButton = document.getElementById("calculateBtn");
    calcButton.addEventListener("click", calculateDiscount);
});
function calculateDiscount() {
    let price = Number(document.getElementById("priceInput").value);
    let discount = 0.07;
    let finalPrice = price - (price * discount);
    // show result on page
    document.getElementById("finalPrice").textContent = "Final price after 7% discount: $" + finalPrice.toFixed(2);
}
/* ========= for other tech requirements ========= */
function perfumeHelper() {
    // ARRAY
    const perfumes = ["Chanel #5", "Dior Sauvage", "Gucci Flora"];
    // SWITCH
    let choice = perfumes.length;
    let message;
    switch (choice) {
        case 3:
            message = "We have many perfumes!";
            break;
        default:
            message = "Limited stock";
    }
    alert(message);
    const list = document.getElementById("helperList");
    // WHILE + CONTINUE + BREAK
    let i = 0;
    while (i < perfumes.length) {
        if (perfumes[i] === "Dior Sauvage") {
            i++;
            continue; // skip Dior
        }
        const li = document.createElement("li"); // CREATE
        li.textContent = perfumes[i];
        list.appendChild(li); // ADD
        if (perfumes[i] === "Gucci Flora") {
            break; // stop loop
        }
        i++;
    }
    // FIND ELEMENTS
    document.getElementsByTagName("p");     // by tag
    document.getElementsByClassName("perfume"); // by class
    document.querySelectorAll(".perfume");  // querySelectorAll
}
