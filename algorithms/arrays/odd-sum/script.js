
const arrayInput = document.getElementById('arrayInput');
const arrayContainer = document.getElementById('arrayContainer');
const minSpan = document.getElementById('min');
const message = document.getElementById('message');
const findEvenSumBtn = document.getElementById('findEvenSumBtn');
arrayInput.focus();
findEvenSumBtn.addEventListener('click', function () {
    if (arrayInput.value.trim() === '') {
        message.textContent = 'Please enter an array.';
        return;
    }
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers.';
        return;
    }
    arrayContainer.innerHTML = '';
    minSpan.textContent = '0';
    message.textContent = '';
    const maxValue = Math.max(...array.map(num => Math.abs(num)));
    array.forEach((num, i) => {
        const item = document.createElement("div");
        item.classList.add("bar-item");
        const label = document.createElement("span");
        label.classList.add("bar-value");
        label.textContent = num;
        const box = document.createElement("div");
        box.classList.add("array-box");
        box.id = `element-${i}`;
        let height = maxValue === 0
            ? 0
            : Math.max((Math.abs(num) / maxValue) * 200, 8);
        box.style.height = height + "px";
        item.appendChild(label);
        item.appendChild(box);
        arrayContainer.appendChild(item);
    });
    renderArray(array);
});
function renderArray(array) {
    let oddSum = 0;
    let i = 0;
    function step() {
        if (i === array.length) {
            minSpan.textContent = oddSum;
            message.textContent = `Odd sum: ${oddSum}`;
            const resetBtn = document.createElement('button');
            resetBtn.textContent = 'Start Over';
            resetBtn.className = 'reset-btn';
            resetBtn.onclick = function () {
                arrayContainer.innerHTML = '';
                message.textContent = '';
                minSpan.textContent = '0';
                arrayInput.value = '';
            };
            message.appendChild(resetBtn);
            return;
        }
        const box = document.getElementById(`element-${i}`);
        box.classList.add('active');
        if (array[i] % 2 !== 0) {
            oddSum += array[i];
            minSpan.textContent = oddSum;
            box.classList.add('odd');
        }
        message.textContent = `Checking ${array[i]}... Odd sum: ${oddSum}`;
        i++;
        setTimeout(step, 300);
    }
    step();
}