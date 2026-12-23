const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
const startDeleteBtn = document.getElementById('startDelete');
const lastNodeBtn = document.getElementById('lastNode');
const deleteNodeAtPositionBtn = document.getElementById('deleteNodeAtPosition');
const positionInput = document.getElementById('positionInput');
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
    node.id = `node-${i}`;
    node.innerHTML = `
        <div class="ll-data">${array[i]}</div>
        <div class="ll-next">next: NULL</div>
    `;
    arrayContainer.appendChild(node);
    setTimeout(() => linkNodes(i, array, addresses), 250);
}
function linkNodes(i, array, addresses) {
    if (i > 0) {
        const prevNext = document.querySelector(`#node-${i - 1} .ll-next`);
        prevNext.textContent = `next: ${addresses[i]}`;
        prevNext.classList.add('linked');
        const arrow = document.createElement('div');
        arrow.className = 'll-arrow';
        arrow.textContent = '→';
        const currentNode = document.getElementById(`node-${i}`);
        currentNode.parentNode.insertBefore(arrow, currentNode);
    }
    setTimeout(() => createNodes(array, addresses, i + 1), 250);
}
function finish(array) {
    message.textContent = `List ready: ${array.join(' → ')} → NULL. Use the buttons below to delete.`;
}
function getNodes() {
    return [...arrayContainer.querySelectorAll('.ll-node')];
}
function getArrows() {
    return [...arrayContainer.querySelectorAll('.ll-arrow')];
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
function removeNodeElement(nodeEl, prevArrowEl, nextArrowEl) {
    nodeEl.classList.add('deleting');
    message.textContent = `Deleting node with data ${nodeEl.querySelector('.ll-data').textContent}...`;
    setTimeout(() => {
        nodeEl.remove();
        if (prevArrowEl) prevArrowEl.remove();
        if (nextArrowEl) nextArrowEl.remove();
    }, 600);
}
function syncArrays(removedIndex) {
    currentArray.splice(removedIndex, 1);
    currentAddresses.splice(removedIndex, 1);
}
startDeleteBtn.addEventListener('click', () => {
    const nodes = getNodes();
    if (nodes.length === 0) {
        message.textContent = 'List is empty. Click Start first.';
        return;
    }
    const arrows = getArrows();
    const target = nodes[0];
    const nextArrow = arrows[0] || null;

    if (nodes[1]) {
        nodes[1].classList.add('head');
    }
    syncArrays(0);
    removeNodeElement(target, null, nextArrow);
    setTimeout(() => {
        message.textContent = `First node deleted. List: ${currentArray.join(' → ') || 'NULL'}`;
    }, 700);
});
lastNodeBtn.addEventListener('click', () => {
    if (getNodes().length === 0) {
        message.textContent = 'List is empty. Click Start first.';
        return;
    }
    traverseTo(getNodes().length - 2, () => {
        const nodes = getNodes();
        const target = nodes[nodes.length - 1];
        if (nodes.length === 1) {
            syncArrays(0);
            removeNodeElement(target, null, null);
            setTimeout(() => {
                message.textContent = 'Last node deleted. List is now empty.';
            }, 700);
            return;
        }
        const prevNode = nodes[nodes.length - 2];
        const prevNext = prevNode.querySelector('.ll-next');
        prevNext.textContent = 'next: NULL';
        prevNext.classList.remove('linked');
        const arrows = getArrows();
        const prevArrow = arrows[nodes.length - 2] || null;
        syncArrays(nodes.length - 1);
        removeNodeElement(target, prevArrow, null);
        setTimeout(() => {
            message.textContent = `Last node deleted. List: ${currentArray.join(' → ')} → NULL`;
        }, 700);
    });
});
deleteNodeAtPositionBtn.addEventListener('click', () => {
    const position = parseInt(positionInput.value.trim());
    if (isNaN(position) || position < 0 || position >= getNodes().length) {
        message.textContent = `Enter a valid position between 0 and ${getNodes().length - 1}.`;
        return;
    }
    if (position === 0) {
        startDeleteBtn.click();
        return;
    }
    traverseTo(position, () => {
        const nodes = getNodes();
        const arrows = getArrows();
        const target = nodes[position];
        const prevNode = nodes[position - 1];
        const prevArrow = arrows[position - 1] || null;
        const nextArrow = arrows[position] || null;

        const targetNext = target.querySelector('.ll-next').textContent;
        const prevNext = prevNode.querySelector('.ll-next');
        prevNext.textContent = targetNext;
        if (targetNext === 'next: NULL') {
            prevNext.classList.remove('linked');
        }
        syncArrays(position);
        removeNodeElement(target, prevArrow, nextArrow);
        setTimeout(() => {
            message.textContent = `Node at position ${position} deleted. List: ${currentArray.join(' → ')} → NULL`;
        }, 700);
    });
});