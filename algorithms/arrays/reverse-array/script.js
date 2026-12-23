
const arrayInput = document.getElementById("arrayInput");
const startBtn = document.getElementById("startBtn");
const arrayContainer = document.getElementById("arrayContainer");
const message = document.getElementById("message");
arrayInput.focus();
startBtn.addEventListener("click", () => {
    const input = arrayInput.value.trim();
    if (input === "") {
        message.textContent = "Please enter array elements.";
        return;
    }
    const arr = input.split(",").map(num => Number(num.trim()));
    arrayContainer.innerHTML = "";
    arr.forEach((num, i) => {
        const box = document.createElement("div");
        box.className = "array-box";
        box.id = `element-${i}`;
        box.textContent = num;
        arrayContainer.appendChild(box);
    });
    message.textContent = "Starting array reversal...";
    reverseArray(arr);
});
function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;
    function step() {
        if (left >= right) {
            message.textContent = "Array reversed successfully!";
            const resetBtn = document.createElement("button");
            resetBtn.className = "reset-btn";
            resetBtn.textContent = "Start Over";
            resetBtn.onclick = () => {
                arrayContainer.innerHTML = "";
                message.textContent = "";
                arrayInput.value = "";
            };
            message.appendChild(resetBtn);
            return;
        }
        const leftBox = document.getElementById(`element-${left}`);
        const rightBox = document.getElementById(`element-${right}`);
        leftBox.dataset.pointer = "LEFT";
        rightBox.dataset.pointer = "RIGHT";
        leftBox.classList.add("active");
        rightBox.classList.add("active");
        message.textContent = `Swapping index ${left} with index ${right}`;
        setTimeout(() => {
            let temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            leftBox.textContent = arr[left];
            rightBox.textContent = arr[right];
            leftBox.removeAttribute("data-pointer");
            rightBox.removeAttribute("data-pointer");
            leftBox.classList.remove("active");
            rightBox.classList.remove("active");
            message.textContent = "Elements swapped! Moving pointers...";
            left++;
            right--;
            setTimeout(step, 1000);
        }, 1000);
    }
    step();
}