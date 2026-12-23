const arrayInput = document.getElementById('arrayInput');
const positionInput = document.getElementById('positionInput');
const startBtn = document.getElementById('startBtn');
const pushBtn = document.getElementById('pushBtn');
const emptyBtn = document.getElementById('emptyBtn');
const fullBtn = document.getElementById('fullBtn');
const arrayContainer = document.getElementById('arrayContainer');
const statusBadge = document.getElementById('stackStatus');
const message = document.getElementById('message');
let stack = [];
let capacity = 0;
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
function isEmpty() {
    return stack.length === 0;
}
function isFull() {
    return stack.length >= capacity;
}
function updateStatus() {
    statusBadge.classList.remove('empty', 'full', 'partial');
    if (isEmpty()) {
        statusBadge.textContent = 'EMPTY';
        statusBadge.classList.add('empty');
    } else if (isFull()) {
        statusBadge.textContent = 'FULL';
        statusBadge.classList.add('full');
    } else {
        statusBadge.textContent = `OCCUPIED ${stack.length}/${capacity}`;
        statusBadge.classList.add('partial');
    }
}
startBtn.addEventListener('click', () => {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.length === 0 || array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }
    capacity = parseInt(positionInput.value.trim());
    if (isNaN(capacity) || capacity < array.length) {
        capacity = array.length;
    }
    clearStack();
    message.textContent = `Capacity = ${capacity}. Pushing elements...`;
    pushAll(array, 0);
});
function pushAll(array, i) {
    if (i >= array.length) {
        updateStatus();
        message.textContent = `Stack ready! ${isFull() ? 'FULL' : 'NOT FULL'} — ${stackText()}`;
        return;
    }
    if (isFull()) {
        updateStatus();
        message.textContent = `Stack is FULL at capacity ${capacity}! Stopped at ${array[i]}.`;
        return;
    }
    const item = document.createElement('div');
    item.className = 'stack-item';
    item.textContent = array[i];
    arrayContainer.appendChild(item);
    stack.push(array[i]);
    markTop();
    updateStatus();
    message.textContent = `Pushed ${array[i]} (${stack.length}/${capacity}) → stack: ${stackText()}`;
    setTimeout(() => pushAll(array, i + 1), 550);
}
pushBtn.addEventListener('click', () => {
    if (stack.length === 0 && capacity === 0) {
        message.textContent = 'Click Start first to create the stack.';
        return;
    }
    const value = prompt('Enter the element to push:');
    if (value === null) return;
    const num = Number(value.trim());
    if (!Number.isFinite(num)) {
        message.textContent = 'Please enter a valid number.';
        return;
    }
    if (isFull()) {
        arrayContainer.classList.remove('shake');
        void arrayContainer.offsetWidth;
        arrayContainer.classList.add('shake');
        updateStatus();
        message.textContent = `Stack is FULL (${stack.length}/${capacity}) — cannot push ${num}!`;
        return;
    }
    const item = document.createElement('div');
    item.className = 'stack-item';
    item.textContent = num;
    arrayContainer.appendChild(item);
    stack.push(num);
    markTop();
    updateStatus();
    message.textContent = `Pushed ${num} (${stack.length}/${capacity}) → stack: ${stackText()}`;
});
emptyBtn.addEventListener('click', () => {
    updateStatus();
    if (isEmpty()) {
        message.textContent = 'isEmpty() → true. The stack is EMPTY.';
    } else {
        message.textContent = `isEmpty() → false. Stack has ${stack.length} element(s).`;
    }
});
fullBtn.addEventListener('click', () => {
    updateStatus();
    if (capacity === 0) {
        message.textContent = 'Click Start first — capacity is not set yet.';
        return;
    }
    if (isFull()) {
        message.textContent = `isFull() → true. Stack is FULL (${stack.length}/${capacity}).`;
    } else {
        message.textContent = `isFull() → false. ${capacity - stack.length} slot(s) remaining.`;
    }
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
document.body.querySelector('.button-row').appendChild(clearBtn);
