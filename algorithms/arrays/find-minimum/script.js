
const arrayinput = document.querySelector("#arrayInput");
const startBtn = document.querySelector("#startBtn");
const arrayContainer = document.querySelector("#arrayContainer");
const h2 = document.querySelector("#h2");
const min = document.querySelector("#min");
const message = document.querySelector("#message");
arrayinput.focus();
startBtn.addEventListener("click", () => {
    const input = arrayinput.value.trim();
    if (input === "") {
        message.textContent = "Please enter array elements.";
        return;
    }
    const arr = input.split(",").map(num => Number(num.trim()));
    if (arr.some(num => !Number.isFinite(num))) {
        message.textContent = "Please enter valid numbers.";
        return;
    }
    arrayContainer.innerHTML = "";
    min.textContent = "";
    const maxValue = Math.max(...arr.map(num => Math.abs(num)));
    arr.forEach((num, index) => {
        const item = document.createElement("div");
        item.classList.add("bar-item");
        const label = document.createElement("span");
        label.classList.add("bar-value");
        label.textContent = num;
        const box = document.createElement("div");
        box.className = "array-box";
        box.id = `element-${index}`;
        let height = maxValue === 0
            ? 0
            : Math.max((Math.abs(num) / maxValue) * 200, 8);
        box.style.height = height + "px";
        item.appendChild(label);
        item.appendChild(box);
        arrayContainer.appendChild(item);
    });
    message.textContent = "Finding minimum...";
    findMin(arr);
});
function findMin(arr) {
    let mini = Infinity;
    let minIndex = -1;
    let i = 0;
    function step() {
        if (i >= arr.length) {
            min.textContent = mini;
            message.textContent = `Minimum element is ${mini} at index ${minIndex}.`;
            document.getElementById(`element-${minIndex}`).classList.add("min");
            const resetBtn = document.createElement("button");
            resetBtn.textContent = "Start Over";
            resetBtn.onclick = () => {
                arrayContainer.innerHTML = "";
                message.textContent = "";
                min.textContent = "";
                arrayinput.value = "";
            };
            message.appendChild(resetBtn);
            return;
        }
        const box = document.getElementById(`element-${i}`);
        box.classList.add("active");
        if (arr[i] < mini) {
            if (minIndex !== -1) {
                document.getElementById(`element-${minIndex}`).classList.remove("min");
            }
            mini = arr[i];
            minIndex = i;
            min.textContent = mini;
            box.classList.add("min");
        }
        i++;
        setTimeout(step, 300);
    }
    setTimeout(step, 300);
}