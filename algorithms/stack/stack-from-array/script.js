const arraySizeInput = document.getElementById('arraySize');
const arrayInput = document.getElementById('arrayInput');
const addBtn = document.getElementById('clearBtn');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let array = [];
let arrayBuilt = false;
let stack = [];
let bucket = null;
addBtn.addEventListener('click', () => {
    const size = parseInt(arraySizeInput.value.trim());
    const values = arrayInput.value.split(',').map(v => Number(v.trim()));
    if (!Number.isInteger(size) || size <= 0) {
        message.textContent = 'Please enter a valid array size.';
        return;
    }
    if (values.length !== size || values.some(v => !Number.isFinite(v))) {
        message.textContent = `Please enter exactly ${size} valid numbers separated by commas.`;
        return;
    }
    array = values;
    stack = [];
    arrayBuilt = false;
    bucket = null;
    arrayContainer.innerHTML = '';
    const label = document.createElement('div');
    label.className = 'array-label';
    label.textContent = 'ARRAY';
    arrayContainer.appendChild(label);
    const row = document.createElement('div');
    row.className = 'array-row';
    arrayContainer.appendChild(row);
    message.textContent = 'Creating array elements...';
    buildArray(row, 0);
});
function buildArray(row, i) {
    if (i >= array.length) {
        arrayBuilt = true;
        message.textContent = `Array ready: [${array.join(', ')}]. Click Start to push into stack.`;
        return;
    }
    const box = document.createElement('div');
    box.className = 'array-box';
    box.textContent = array[i];
    row.appendChild(box);
    setTimeout(() => buildArray(row, i + 1), 350);
}
startBtn.addEventListener('click', () => {
    if (!arrayBuilt) {
        message.textContent = 'Build the array first — click "add element".';
        return;
    }
    if (!bucket) {
        const stackLabel = document.createElement('div');
        stackLabel.className = 'stack-label';
        stackLabel.textContent = 'STACK (top ↑)';
        arrayContainer.appendChild(stackLabel);
        bucket = document.createElement('div');
        bucket.className = 'stack-bucket';
        const tag = document.createElement('div');
        tag.className = 'stack-top-tag';
        tag.textContent = 'TOP';
        bucket.appendChild(tag);
        arrayContainer.appendChild(bucket);
    }
    const boxes = arrayContainer.querySelectorAll('.array-box');
    boxes.forEach(b => b.classList.remove('done', 'pushing-src'));
    stack = [];
    bucket.querySelectorAll('.stack-item').forEach(el => el.remove());
    message.textContent = 'Pushing array elements into the stack...';
    pushStep(boxes, 0);
});
function pushStep(boxes, i) {
    if (i >= array.length) {
        message.textContent = `Done! Stack top → bottom: ${[...stack].reverse().join(' → ')} → NULL`;
        return;
    }
    boxes[i].classList.add('pushing-src');
    message.textContent = `Pushing ${array[i]} (index ${i}) into the stack...`;
    setTimeout(() => {
        const item = document.createElement('div');
        item.className = 'stack-item';
        item.textContent = array[i];
        bucket.appendChild(item);
        stack.push(array[i]);
        boxes[i].classList.remove('pushing-src');
        boxes[i].classList.add('done');
        markTop();
        message.textContent = `Pushed ${array[i]} → stack so far: ${[...stack].reverse().join(' → ')}`;
        setTimeout(() => pushStep(boxes, i + 1), 750);
    }, 600);
}
function markTop() {
    const items = bucket.querySelectorAll('.stack-item');
    items.forEach(el => el.classList.remove('top'));
    if (items.length > 0) {
        items[items.length - 1].classList.add('top');
    }
}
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