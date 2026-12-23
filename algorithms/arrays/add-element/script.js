
const arrayInput = document.getElementById('arrayInput');
const elementInput = document.getElementById('elementInput');
const indexInput = document.getElementById('indexInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
arrayInput.focus();
let isRunning = false;
startBtn.addEventListener('click', () => {
    if (isRunning) return;
    const input = arrayInput.value.trim();
    const elementValue = elementInput.value.trim();
    const indexValue = indexInput.value.trim();
    const array = input.split(',').map(num => Number(num.trim()));
    const element = Number(elementValue);
    const index = Number(indexValue);
    if (!input || array.some(num => !Number.isFinite(num)) ||
        elementValue === '' || !Number.isFinite(element)) {
        message.textContent = 'Please enter valid values.';
        return;
    }
    if (indexValue === '' || !Number.isInteger(index) ||
        index < 0 || index >= array.length) {
        message.textContent = 'Index out of bounds.';
        return;
    }
    isRunning = true;
    startBtn.disabled = true;
    arrayContainer.innerHTML = '';
    array.forEach((value, i) => {
        const box = document.createElement('div');
        box.className = 'array-box';
        box.id = `element-${i}`;
        box.textContent = value;
        arrayContainer.appendChild(box);
    });
    message.textContent = 'Starting traversal...';
    traverse(array, element, index);
});
function traverse(array, element, index) {
    let i = 0;
    function step() {
        document.querySelectorAll('.array-box').forEach(box => {
            box.classList.remove('active', 'max');
        });
        const box = document.getElementById(`element-${i}`);
        box.classList.add('active');
        message.textContent = `Checking index ${i}: ${array[i]}`;
        if (i === index) {
            message.textContent =
                `Index ${index} reached. Replacing ${array[index]} with ${element}...`;
            setTimeout(() => {
                replaceElement(array, element, index);
            }, 800);
            return;
        }
        i++;
        setTimeout(step, 600);
    }
    step();
}
function replaceElement(array, element, index) {
    const box = document.getElementById(`element-${index}`);
    array[index] = element;
    box.textContent = element;
    box.classList.remove('active');
    box.classList.add('max');
    message.textContent =
        `Element replaced successfully! Final Array: [${array.join(', ')}]`;
    isRunning = false;
    startBtn.disabled = false;
    const resetBtn = document.createElement('button');
    resetBtn.className = 'reset-btn';
    resetBtn.textContent = 'Start Over';
    resetBtn.onclick = () => {
        arrayContainer.innerHTML = '';
        message.textContent = '';
        arrayInput.value = '';
        elementInput.value = '';
        indexInput.value = '';
        isRunning = false;
        startBtn.disabled = false;
    };
    message.appendChild(resetBtn);
}