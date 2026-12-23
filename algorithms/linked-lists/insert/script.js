const arrayInput = document.getElementById('arrayInput');
const positionInput = document.getElementById('positionInput');
const startBtn = document.getElementById('startBtn');
const startInsertBtn = document.getElementById('startInsert');
const insertAtBeginningBtn = document.getElementById('insertAtBeginning');
const insertAtEndBtn = document.getElementById('insertAtEnd');
const insertAtPositionBtn = document.getElementById('insertAtPosition');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let currentArray = [];
let currentAddresses = [];
startBtn.addEventListener('click', () => {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.length === 0 || array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }
    arrayContainer.innerHTML = '';
    currentArray = array.slice();
    currentAddresses = array.map((_, i) => '0x' + (0x100 + i * 0x10).toString(16).toUpperCase());
    message.textContent = 'Creating nodes...';
    createNodes(currentArray, currentAddresses, 0);
});
function createNodes(array, addresses, i) {
    if (i >= array.length) {
        finish(array);
        return;
    }
    const node = document.createElement('div');
    node.className = 'll-node' + (i === 0 ? ' head' : '');
    node.dataset.addr = addresses[i];
    node.innerHTML = `
        <div class="ll-data">${array[i]}</div>
        <div class="ll-next">next: NULL</div>
    `;
    arrayContainer.appendChild(node);
    setTimeout(() => linkNodes(i, array, addresses), 250);
}
function linkNodes(i, array, addresses) {
    if (i > 0) {
        const prevNode = getNodes()[i - 1];
        const currNode = getNodes()[i];
        prevNode.querySelector('.ll-next').textContent = `next: ${currNode.dataset.addr}`;
        prevNode.querySelector('.ll-next').classList.add('linked');
        const arrow = document.createElement('div');
        arrow.className = 'll-arrow';
        arrow.textContent = '→';
        arrayContainer.insertBefore(arrow, currNode);
    }
    setTimeout(() => createNodes(array, addresses, i + 1), 250);
}
function finish(array) {
    message.textContent = `List ready: ${array.join(' → ')} → NULL. Choose an insert option below.`;
}
function getNodes() {
    return [...arrayContainer.querySelectorAll('.ll-node')];
}
function getArrows() {
    return [...arrayContainer.querySelectorAll('.ll-arrow')];
}
function nextAddress() {
    return '0x' + (0x100 + currentAddresses.length * 0x10).toString(16).toUpperCase();
}
function makeNode(data, addr, nextText) {
    const node = document.createElement('div');
    node.className = 'll-node new';
    node.dataset.addr = addr;
    node.innerHTML = `
        <div class="ll-data">${data}</div>
        <div class="ll-next">${nextText}</div>
    `;
    if (nextText !== 'next: NULL') {
        node.querySelector('.ll-next').classList.add('linked');
    }
    return node;
}
function makeArrow() {
    const arrow = document.createElement('div');
    arrow.className = 'll-arrow';
    arrow.textContent = '→';
    return arrow;
}
function askValue() {
    const value = prompt('Enter the value to insert:');
    if (value === null) return null;
    const num = Number(value.trim());
    if (!Number.isFinite(num)) {
        message.textContent = 'Please enter a valid number.';
        return null;
    }
    return num;
}
function listEmpty() {
    if (getNodes().length === 0) {
        message.textContent = 'List is empty. Click Start first.';
        return true;
    }
    return false;
}
function traverseTo(endIndex, onDone) {
    const nodes = getNodes();
    let i = 0;
    function step() {
        if (i > endIndex) {
            nodes.forEach(n => n.classList.remove('active'));
            onDone();
            return;
        }
        const data = nodes[i].querySelector('.ll-data').textContent;
        nodes[i].classList.add('active');
        message.textContent = `Traversing... reached node ${i} (data: ${data})`;
        i++;
        setTimeout(step, 450);
    }
    step();
}
insertAtBeginningBtn.addEventListener('click', () => {
    if (listEmpty()) return;
    const value = askValue();
    if (value === null) return;
    const nodes = getNodes();
    const oldHead = nodes[0];
    const addr = nextAddress();
    oldHead.classList.remove('head');
    const newNode = makeNode(value, addr, `next: ${oldHead.dataset.addr}`);
    newNode.classList.add('head');
    arrayContainer.insertBefore(newNode, oldHead);
    arrayContainer.insertBefore(makeArrow(), oldHead);
    currentArray.unshift(value);
    currentAddresses.unshift(addr);
    message.textContent = `Inserted ${value} at the beginning. List: ${currentArray.join(' → ')} → NULL`;
});
insertAtEndBtn.addEventListener('click', () => {
    if (listEmpty()) return;
    const value = askValue();
    if (value === null) return;
    const count = getNodes().length;
    traverseTo(count - 1, () => {
        const nodes = getNodes();
        const lastNode = nodes[nodes.length - 1];
        const addr = nextAddress();
        lastNode.querySelector('.ll-next').textContent = `next: ${addr}`;
        lastNode.querySelector('.ll-next').classList.add('linked');
        const newNode = makeNode(value, addr, 'next: NULL');
        arrayContainer.appendChild(makeArrow());
        arrayContainer.appendChild(newNode);
        currentArray.push(value);
        currentAddresses.push(addr);
        message.textContent = `Inserted ${value} at the end. List: ${currentArray.join(' → ')} → NULL`;
    });
});
insertAtPositionBtn.addEventListener('click', () => {
    if (listEmpty()) return;
    const position = parseInt(positionInput.value.trim());
    if (isNaN(position) || position < 0 || position > getNodes().length) {
        message.textContent = `Enter a valid position between 0 and ${getNodes().length}.`;
        return;
    }
    const value = askValue();
    if (value === null) return;
    if (position === 0) {
        insertAtBeginningBtn.click();
        return;
    }
    if (position === getNodes().length) {
        insertAtEndBtn.click();
        return;
    }
    traverseTo(position - 1, () => {
        const nodes = getNodes();
        const arrows = getArrows();
        const prevNode = nodes[position - 1];
        const targetNode = nodes[position];
        const oldArrow = arrows[position - 1];
        const addr = nextAddress();
        const targetNextText = targetNode.querySelector('.ll-next').textContent;
        const newNode = makeNode(value, addr, targetNextText);
        prevNode.querySelector('.ll-next').textContent = `next: ${addr}`;
        prevNode.querySelector('.ll-next').classList.add('linked');
        arrayContainer.insertBefore(newNode, targetNode);
        oldArrow.remove();
        arrayContainer.insertBefore(makeArrow(), newNode);
        arrayContainer.insertBefore(makeArrow(), targetNode);
        currentArray.splice(position, 0, value);
        currentAddresses.splice(position, 0, addr);
        message.textContent = `Inserted ${value} at position ${position}. List: ${currentArray.join(' → ')} → NULL`;
    });
});