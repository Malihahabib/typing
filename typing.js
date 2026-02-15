let texts = [
    "The sun is bright.",
    "Practice typing every day.",
    "Coding is fun to learn."
];

let currentText = "";
let startTime;
let timerInterval;

function startGame() {
    currentText = texts[Math.floor(Math.random() * texts.length)];
    document.getElementById("textDisplay").innerText = currentText;

    document.getElementById("inputText").value = "";
    document.getElementById("inputText").disabled = false;
    document.getElementById("inputText").focus();

    startTime = new Date().getTime();

    clearInterval(timerInterval);
    timerInterval = setInterval(updateTime, 1000);
}

function updateTime() {
    let currentTime = new Date().getTime();
    let seconds = Math.floor((currentTime - startTime) / 1000);
    document.getElementById("time").innerText = seconds;
}

document.getElementById("inputText").addEventListener("input", function () {
    let typedText = this.value;
    let currentTime = new Date().getTime();
    let timeTaken = (currentTime - startTime) / 1000;

    let words = typedText.length / 5;
    let wpm = Math.round((words / timeTaken) * 60) || 0;
    document.getElementById("wpm").innerText = wpm;

    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentText[i]) {
            correctChars++;
        }
    }
    let accuracy = Math.round((correctChars / typedText.length) * 100) || 0;
    document.getElementById("accuracy").innerText = accuracy;

    if (typedText === currentText) {
        clearInterval(timerInterval);
        alert("Finished! WPM: " + wpm);
    }
});

function restartGame() {
    clearInterval(timerInterval);
    document.getElementById("textDisplay").innerText = "Click start to begin.";
    document.getElementById("inputText").value = "";
    document.getElementById("inputText").disabled = true;
    document.getElementById("time").innerText = "0";
    document.getElementById("wpm").innerText = "0";
    document.getElementById("accuracy").innerText = "0";
}
