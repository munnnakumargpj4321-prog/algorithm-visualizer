const arrayInput = document.getElementById('arrayInput');
const targetInput = document.getElementById('targetInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const targetSpan = document.getElementById('target');
const message = document.getElementById('message');
arrayInput.focus();
startBtn.addEventListener("click", function() {
    const input = arrayInput.value.trim();
    const target = targetInput.value.trim();
    if (input === "") {
        message.textContent = "Please enter array elements.";
        return;
    }
    if (target === "") {
        message.textContent = "Please enter target element.";
        return;
    }
    const arr = input.split(",").map(Number);
    const targetNum = Number(target);
    if (arr.some(num => !Number.isFinite(num))) {
        message.textContent = "Please enter valid numbers.";
        return;
    }
    if (!Number.isFinite(targetNum)) {
        message.textContent = "Please enter a valid target number.";
        return;
    }
    targetSpan.textContent = targetNum;
    arrayContainer.innerHTML = "";
    arr.forEach((num, i) => {
        const box = document.createElement("div");
        box.className = "array-box";
        box.textContent = num;
        box.id = `element-${i}`;
        arrayContainer.appendChild(box);
    });
    message.textContent = "Linear search visualizing...";
    linearSearch(arr, targetNum);
});
function resetVisualization() {
    arrayContainer.innerHTML = "";
    message.textContent = "";
    targetSpan.textContent = "";
    targetSpan.style.color = "";
    targetInput.value = "";
    arrayInput.value = "";
}
function linearSearch(arr, target) {
    let i = 0;
    function step() {
        if (i > 0) {
            const prevBox = document.getElementById(`element-${i - 1}`);
            prevBox.classList.remove("active");
        }
        if (i >= arr.length) {
            message.textContent = "Element not found in the array.";
            targetSpan.style.color = "red";
            const resetBtn = document.createElement("button");
            resetBtn.className = "reset-btn";
            resetBtn.textContent = "Start Over";
            resetBtn.onclick = resetVisualization;   
            message.appendChild(resetBtn);
            return;
        }
        const currentBox = document.getElementById(`element-${i}`);
        currentBox.classList.add("active");
        if (arr[i] === target) {
            message.textContent = `Element found at index ${i}.`;
            targetSpan.style.color = "green";
            const resetBtn = document.createElement("button");
            resetBtn.className = "reset-btn";
            resetBtn.textContent = "Start Over";
            resetBtn.onclick = resetVisualization;
            message.appendChild(resetBtn);
            return;
        }
        i++;
        setTimeout(step, 300);
    }
    setTimeout(step, 300);
}