const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const popBtn = document.getElementById('startInsert');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let stack = [];
let popping = false;
function clearStack() {
    arrayContainer.querySelectorAll('.stack-item').forEach(el => el.remove());
    stack = [];
}
function markTop() {
    const items = arrayContainer.querySelectorAll('.stack-item');
    items.forEach(el => el.classList.remove('top'));
    if (items.length > 0) {
        items[items.length - 1].classList.add('top');
    }
}
function stackText() {
    return stack.length ? [...stack].reverse().join(' → ') + '  (top → bottom)' : 'empty';
}
startBtn.addEventListener('click', () => {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.length === 0 || array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }
    clearStack();
    popping = false;
    message.textContent = 'Pushing elements onto the stack...';
    pushAll(array, 0);
});
function pushAll(array, i) {
    if (i >= array.length) {
        message.textContent = `Stack ready! Top → bottom: ${stackText()}`;
        return;
    }
    const item = document.createElement('div');
    item.className = 'stack-item';
    item.textContent = array[i];
    arrayContainer.appendChild(item);
    stack.push(array[i]);
    markTop();
    message.textContent = `Pushed ${array[i]} → stack: ${stackText()}`;
    setTimeout(() => pushAll(array, i + 1), 550);
}
popBtn.addEventListener('click', () => {
    if (popping) return;
    if (stack.length === 0) {
        message.textContent = 'Stack is empty — nothing to pop.';
        return;
    }
    popping = true;
    const items = arrayContainer.querySelectorAll('.stack-item');
    const topItem = items[items.length - 1];
    const value = stack[stack.length - 1];
    topItem.classList.remove('top');
    topItem.classList.add('popping');
    message.textContent = `Popping top element ${value}...`;
    setTimeout(() => {
        topItem.classList.add('flying');
        setTimeout(() => {
            topItem.remove();
            stack.pop();
            markTop();
            popping = false;
            message.textContent = stack.length
                ? `Popped ${value}! New stack top → bottom: ${stackText()}`
                : `Popped ${value}! Stack is now empty.`;
        }, 700);
    }, 600);
});
const clearBtn = document.createElement('button');
clearBtn.id = 'clearBtn';
clearBtn.textContent = 'Clear';
clearBtn.addEventListener('click', () => {
    stack = [];
    arrayContainer.innerHTML = '';
    updateStatus();
    message.textContent = 'Stack cleared.';
});
document.body.querySelector('.input-row').appendChild(clearBtn);