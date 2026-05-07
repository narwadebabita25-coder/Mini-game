let firstNumber = document.getElementById("firstNumber");
let secondNumber = document.getElementById("secondNumber");
let userInput = document.getElementById("userInput");
let gameResult = document.getElementById("gameResult");

function restartResult() {
    let firstRandomNumber = Math.ceil(Math.random() * 100);
    let secondRandomNumber = Math.ceil(Math.random() * 100);
    firstNumber.textContent = firstRandomNumber;
    secondNumber.textContent = secondRandomNumber;
    gameResult.textContent = "";
    userInput.value = "";
}
restartResult()

function checkResult() {
    let addNumber = parseInt(firstNumber.textContent) + parseInt(secondNumber.textContent);
    let totalValue = parseInt(userInput.value);
    if (totalValue === "") {
        gameResult.textContent = "please Try Again";
        gameResult.style.backgroundColor = "#1e217c";
    } else if (totalValue === addNumber) {
        gameResult.textContent = "Congratulation! You got it right";
        gameResult.style.backgroundColor = "green";
    } else {
        gameResult.textContent = "please Try Again";
        gameResult.style.backgroundColor = "#1e217c";
    }

}