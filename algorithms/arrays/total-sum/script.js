const arrayInput = document.getElementById("arrayInput");
const startBtn = document.getElementById("startBtn");
const arrayContainer = document.getElementById("arrayContainer");
const sumDisplay = document.getElementById("sum");
const message = document.getElementById("message");
arrayInput.focus();
let arr = [];
let sum = 0;
startBtn.addEventListener("click", function () {
    const input = arrayInput.value.trim();
    if (input === "") {
        message.textContent = "Please enter array elements.";
        return;
    }
    arr = input.split(",").map(Number);
    if (arr.some(num => !Number.isFinite(num))) {
        message.textContent = "Please enter valid numbers.";
        return;
    }
    sum = 0;
    sumDisplay.textContent = sum;
    arrayContainer.innerHTML = "";
    arr.forEach((num, i) => {
        const box = document.createElement("div");
        box.classList.add("array-box");
        box.textContent = num;
        box.id = `element-${i}`;
        arrayContainer.appendChild(box);
    });
    message.textContent = "Array ready! Starting...";
    runSteps();
});
function runSteps() {
    let index = 0;
    const timer = setInterval(function () {
        if (index >= arr.length) {
            clearInterval(timer);
            let reset=document.createElement("button");
            reset.textContent="Reset";
            reset.classList.add("reset-btn");
            reset.addEventListener("click", function () {
                arrayInput.value="";
                arrayContainer.innerHTML="";
                sumDisplay.textContent=0;
                message.textContent="";
            });
            arrayContainer.appendChild(reset);
            message.textContent = "Execution completed! Final sum: " + sum;
            return;
        }
        const currentBox = document.getElementById(`element-${index}`);
        currentBox.classList.add("active");
        sum += arr[index];
        sumDisplay.textContent = sum;
        message.textContent =
            `Adding ${arr[index]} to sum. Current sum = ${sum}`;
        index++;
    }, 300);
}