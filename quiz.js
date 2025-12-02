document.addEventListener("DOMContentLoaded", function () {
function checkAnswer() {
    const correctAnswer = "4";
    const selectOption = document.querySelector('input[name="quiz"]:checked');

    if (!selectedOption) {
        document.getElementById("feedback").textContent = "Please select an answer first!";
        return;
    }
    const userAnswer = selectedOption.value;

     const feedbackDiv = document.getElementById("feedback");

    if (userAnswer === correctAnswer) {
        feedbackDiv.textContent = "Correct! Well done.";
    } else {
        feedbackDiv.textContent = "That's incorrect. Try again!";
    }
}
});