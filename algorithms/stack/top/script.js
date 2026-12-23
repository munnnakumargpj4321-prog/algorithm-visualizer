const arrayInput = document.getElementById('arrayInput');
const positionInput = document.getElementById('positionInput');
const startBtn = document.getElementById('startBtn');
const pushBtn = document.getElementById('startInsert');
const topBtn = document.getElementById('topBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let stack = [];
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
pushBtn.addEventListener('click', () => {
    const value = Number(positionInput.value.trim());
    if (!Number.isFinite(value)) {
        message.textContent = 'Please enter a valid number to push.';
        return;
    }
    if (stack.length === 0) {
        message.textContent = 'Stack is empty. Click Start first to create it.';
        return;
    }
    const items = arrayContainer.querySelectorAll('.stack-item');
    if (items.length > 0) {
        items[items.length - 1].classList.add('pushing');
    }
    message.textContent = `Top element is ${stack[stack.length - 1]}. Pushing ${value}...`;
    setTimeout(() => {
        const item = document.createElement('div');
        item.className = 'stack-item';
        item.textContent = value;
        arrayContainer.appendChild(item);
        stack.push(value);
        markTop();
        message.textContent = `Pushed ${value}! New top → bottom: ${stackText()}`;
    }, 600);
});
topBtn.addEventListener('click', () => {
    if (stack.length === 0) {
        message.textContent = 'Stack is empty — no top element.';
        return;
    }
    const items = arrayContainer.querySelectorAll('.stack-item');
    const topItem = items[items.length - 1];
    const value = stack[stack.length - 1];
    topItem.classList.remove('top');
    topItem.classList.add('peek');
    message.textContent = `top() → ${value}  (top element, not removed)`;
    setTimeout(() => {
        topItem.classList.remove('peek');
        markTop();
        message.textContent = `Top of stack is ${value}. Stack: ${stackText()}`;
    }, 1700);
});
const clearBtn = document.createElement('button');
clearBtn.id = 'clearBtn';
clearBtn.textContent = 'Clear';
clearBtn.addEventListener('click', () => {
    stack = [];
    arrayContainer.innerHTML = '';      
    updateStatus();
    message.textContent = 'Stack cleared.';
    positionInput.value = '';

});
document.body.querySelector('.button-row').appendChild(clearBtn);