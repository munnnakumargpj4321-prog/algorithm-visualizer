const arraySizeInput = document.getElementById('arraySize');
const arrayInput = document.getElementById('arrayInput');
const addBtn = document.getElementById('clearBtn');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let array = [];
let listBuilt = false;
let stack = [];
let bucket = null;
let nodeEls = [];
addBtn.addEventListener('click', () => {
    const size = parseInt(arraySizeInput.value.trim());
    const values = arrayInput.value.split(',').map(v => Number(v.trim()));
    if (!Number.isInteger(size) || size <= 0) {
        message.textContent = 'Please enter a valid linked list size.';
        return;
    }
    if (values.length !== size || values.some(v => !Number.isFinite(v))) {
        message.textContent = `Please enter exactly ${size} valid numbers separated by commas.`;
        return;
    }
    array = values;
    stack = [];
    listBuilt = false;
    bucket = null;
    nodeEls = [];
    arrayContainer.innerHTML = '';
    const label = document.createElement('div');
    label.className = 'viz-label';
    label.textContent = 'LINKED LIST';
    arrayContainer.appendChild(label);
    const row = document.createElement('div');
    row.className = 'll-row';
    row.id = 'llRow';
    arrayContainer.appendChild(row);
    const addresses = array.map((_, i) => '0x' + (0x100 + i * 0x10).toString(16).toUpperCase());
    message.textContent = 'Creating linked list nodes...';
    createNodes(row, addresses, 0);
});
function createNodes(row, addresses, i) {
    if (i >= array.length) {
        listBuilt = true;
        message.textContent = `Linked list ready: ${array.join(' → ')} → NULL. Click Start to build the stack.`;
        return;
    }
    const node = document.createElement('div');
    node.className = 'll-node' + (i === 0 ? ' head' : '');
    node.id = `node-${i}`;
    node.innerHTML = `
        <div class="ll-data">${array[i]}</div>
        <div class="ll-next">next: NULL</div>
    `;
    row.appendChild(node);
    nodeEls.push(node);
    setTimeout(() => linkNodes(row, addresses, i), 400);
}
function linkNodes(row, addresses, i) {
    if (i > 0) {
        const prevNext = nodeEls[i - 1].querySelector('.ll-next');
        prevNext.textContent = `next: ${addresses[i]}`;
        prevNext.classList.add('linked');
        const arrow = document.createElement('div');
        arrow.className = 'll-arrow';
        arrow.textContent = '→';
        row.insertBefore(arrow, nodeEls[i]);
    }
    setTimeout(() => createNodes(row, addresses, i + 1), 450);
}
startBtn.addEventListener('click', () => {
    if (!listBuilt) {
        message.textContent = 'Build the linked list first — click "add element".';
        return;
    }
    if (!bucket) {
        const stackLabel = document.createElement('div');
        stackLabel.className = 'viz-label';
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
    nodeEls.forEach(n => n.classList.remove('done', 'active'));
    stack = [];
    bucket.querySelectorAll('.stack-item').forEach(el => el.remove());
    message.textContent = 'Traversing linked list and pushing into stack...';
    pushStep(0);
});
function pushStep(i) {
    if (i >= array.length) {
        message.textContent = `Done! Stack top → bottom: ${[...stack].reverse().join(' → ')} → NULL`;
        return;
    }
    nodeEls.forEach(n => n.classList.remove('active'));
    nodeEls[i].classList.add('active');
    message.textContent = `Reading node ${i} (data: ${array[i]}) → pushing into stack...`;
    setTimeout(() => {
        const item = document.createElement('div');
        item.className = 'stack-item';
        item.textContent = array[i];
        bucket.appendChild(item);
        stack.push(array[i]);
        nodeEls[i].classList.remove('active');
        nodeEls[i].classList.add('done');
        markTop();
        message.textContent = `Pushed ${array[i]} → stack so far: ${[...stack].reverse().join(' → ')}`;
        setTimeout(() => pushStep(i + 1), 700);
    }, 650);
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