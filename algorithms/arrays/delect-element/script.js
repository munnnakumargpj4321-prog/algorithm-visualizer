const arrayInput = document.getElementById('arrayInput');
const targetInput = document.getElementById('positionInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
arrayInput.focus();
startBtn.addEventListener('click', () => {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    const index = Number(targetInput.value.trim());
    if (array.length === 0 || array.some(num => !Number.isFinite(num)) || !Number.isFinite(index)) {
        message.textContent = 'Please enter valid values.';
        return;
    }
    if (index < 0 || index >= array.length) {
        message.textContent = 'Index out of bounds.';
        return;
    }
    arrayContainer.innerHTML = '';
    message.textContent = 'Array ready! Traversing...';
    array.forEach((value, i) => {
        const box = document.createElement('div');
        box.className = 'array-box';
        box.id = `element-${i}`;
        box.textContent = value;
        arrayContainer.appendChild(box);
    });
    traverse(array, index);
});
function traverse(array, index) {
    let i = 0;
    function step() {
        if (i === index) {
            const box = document.getElementById(`element-${i}`);
            box.classList.add('active');
            message.textContent = `Found element ${array[i]} at index ${i}. Deleting...`;
            setTimeout(() => shiftLeft(array, index), 600);
            return;
        }
        const box = document.getElementById(`element-${i}`);
        box.classList.add('active');
        message.textContent = `Checking index ${i}: ${array[i]}`;
        i++;
        setTimeout(step, 350);
    }
    setTimeout(step, 400);
}
function shiftLeft(array, index) {
    let i = index;
    function step() {
        if (i >= array.length - 1) {
            finish(array, index);
            return;
        }
        array[i] = array[i + 1];
        document.getElementById(`element-${i}`).textContent = array[i];
        document.getElementById(`element-${i}`).classList.add('active');
        message.textContent = `Moving ${array[i]} into index ${i}`;
        i++;
        setTimeout(step, 400);
    }
    setTimeout(step, 400);
}
function finish(array, index) {
    array.pop();

    const lastBox = document.getElementById(`element-${array.length}`);
    if (lastBox) {
        lastBox.remove();
    }
    array.forEach((value, i) => {
        const box = document.getElementById(`element-${i}`);
        box.id = `element-${i}`;
        box.classList.remove('active');
        box.classList.add('max');
    });
    message.textContent = `Element deleted! Final array: ${array.join(', ')}`;
    const resetBtn = document.createElement('button');
    resetBtn.className = 'reset-btn';
    resetBtn.textContent = 'Start Over';
    resetBtn.onclick = () => {
        arrayContainer.innerHTML = '';
        message.textContent = '';
        arrayInput.value = '';
        targetInput.value = '';
    };
    message.appendChild(resetBtn);
}