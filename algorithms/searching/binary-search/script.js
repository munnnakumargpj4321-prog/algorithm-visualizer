const arrayInput = document.getElementById("arrayInput");
const targetInput = document.getElementById("targetInput");
const startBtn = document.getElementById("startBtn");
const arrayContainer = document.getElementById("arrayContainer");
const startIndex = document.getElementById("startIndex");
const midIndex = document.getElementById("midIndex");
const endIndex = document.getElementById("endIndex");
const targetElement = document.getElementById("target");
const message = document.getElementById("message");
let timer;
arrayInput.focus();
startBtn.addEventListener("click", () => {
    clearTimeout(timer);
    if (arrayInput.value.trim() === "" || targetInput.value.trim() === "") {
        message.textContent = "Please enter array and target";
        return;
    }
    const array = arrayInput.value.split(",").map(Number);
    const target = Number(targetInput.value);
    if (array.some(num => !Number.isFinite(num)) || !Number.isFinite(target)) {
        message.textContent = "Please enter valid numbers";
        return;
    }
    if (array.some((num, i) => i > 0 && num < array[i - 1])) {
        message.textContent = "Please enter a sorted array";
        return;
    }
    targetElement.textContent = target;
    arrayContainer.innerHTML = "";
    const maxValue = Math.max(...array.map(num => Math.abs(num)));
    for (let i = 0; i < array.length; i++) {
        const item = document.createElement("div");
        item.classList.add("bar-item");
        const label = document.createElement("span");
        label.classList.add("bar-value");
        label.textContent = array[i];
        const box = document.createElement("div");
        box.className = "array-box";
        box.id = `element-${i}`;
        let height = maxValue === 0
            ? 0
            : Math.max((Math.abs(array[i]) / maxValue) * 200, 8);
        box.style.height = height + "px";
        item.appendChild(label);
        item.appendChild(box);
        arrayContainer.appendChild(item);
    }
    binarySearch(array, target);
});
function binarySearch(array, target) {
    let start = 0;
    let end = array.length - 1;
    message.textContent = "Binary Search started...";
    function step() {
        if (start > end) {
            message.textContent = "Target not found in the array";
            startIndex.textContent = start;
            endIndex.textContent = end;
            midIndex.textContent = "-";
            return;
        }
        let mid = Math.floor((start + end) / 2);
        startIndex.textContent = start;
        midIndex.textContent = mid;
        endIndex.textContent = end;
        for (let i = 0; i < array.length; i++) {
            const box = document.getElementById("element-" + i);
            if (i >= start && i <= end) {
                box.style.backgroundColor = "";
                box.style.opacity = "1";
            } else {
                box.style.backgroundColor = "#d1d5db";
                box.style.opacity = "0.2";
            }
        }
        const boxZero = document.getElementById("element-" + start);
        boxZero.style.backgroundColor = "green";
        boxZero.style.opacity = "1";
        const boxEnd = document.getElementById("element-" + end);
        boxEnd.style.backgroundColor = "red";
        boxEnd.style.opacity = "1";
        const boxMid = document.getElementById("element-" + mid);
        boxMid.style.backgroundColor = "orange";
        boxMid.style.opacity = "1";
        if (array[mid] === target) {
            message.textContent = "Target found at index " + mid;
            return;
        }
        if (array[mid] < target) {
            start = mid + 1;
        } else {
            end = mid - 1;
        }
        timer = setTimeout(step, 2000);
    }
    timer = setTimeout(step, 2000);
    const resetButton = document.createElement("button");
    resetButton.className = "reset-btn";
    resetButton.textContent = "Reset";
    resetButton.addEventListener("click", () => {
        clearTimeout(timer);
        arrayInput.value = "";
        targetInput.value = "";
        arrayContainer.innerHTML = "";
        startIndex.textContent = "";
        midIndex.textContent = "";
        endIndex.textContent = "";
        targetElement.textContent = "";
        message.textContent = "";
    });
    arrayContainer.appendChild(resetButton);
}