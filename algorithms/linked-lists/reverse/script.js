const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let currentArray = [];
let currentAddresses = [];
let reversing = false;
startBtn.addEventListener('click', () => {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.length === 0 || array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }
    arrayContainer.innerHTML = '';
    currentArray = array.slice();
    currentAddresses = array.map((_, i) => '0x' + (0x100 + i * 0x10).toString(16).toUpperCase());
    reversing = false;
    message.textContent = 'Creating nodes...';
    createNodes(currentArray, currentAddresses, 0);
});
function createNodes(array, addresses, i) {
    if (i >= array.length) {
        message.textContent = `List ready: ${array.join(' → ')} → NULL. Reversing...`;
        setTimeout(startReverse, 800);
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
        const nodes = [...arrayContainer.querySelectorAll('.ll-node')];
        const prevNext = nodes[i - 1].querySelector('.ll-next');
        prevNext.textContent = `next: ${nodes[i].dataset.addr}`;
        prevNext.classList.add('linked');
        const arrow = document.createElement('div');
        arrow.className = 'll-arrow';
        arrow.textContent = '→';
        arrayContainer.insertBefore(arrow, nodes[i]);
    }
    setTimeout(() => createNodes(array, addresses, i + 1), 250);
}
function getNodes() {
    return [...arrayContainer.querySelectorAll('.ll-node')];
}
function startReverse() {
    if (reversing) return;
    reversing = true;
    const nodes = getNodes();
    if (nodes.length <= 1) {
        message.textContent = `Reversed: ${currentArray.join(' → ')} → NULL`;
        return;
    }
    let i = 0;

    function step() {
        if (i >= nodes.length) {
            rebuildOrder(nodes);
            return;
        }
        const curr = nodes[i];
        const prev = i > 0 ? nodes[i - 1] : null;
        const next = i + 1 < nodes.length ? nodes[i + 1] : null;
        const currData = curr.querySelector('.ll-data').textContent;
        nodes.forEach(n => n.classList.remove('curr', 'prevp', 'nextp'));
        if (prev) prev.classList.add('prevp');
        curr.classList.add('curr');
        if (next) next.classList.add('nextp');
        message.textContent =
            `prev = ${prev ? prev.dataset.addr : 'NULL'} | current = ${currData} | next = ${next ? next.dataset.addr : 'NULL'}` +
            `  →  next = current->next`;
        setTimeout(() => {
            const nextEl = curr.querySelector('.ll-next');
            nextEl.textContent = prev ? `next: ${prev.dataset.addr}` : 'next: NULL';
            nextEl.classList.add('linked');
            message.textContent =
                `current->next = prev  →  node ${currData}.next = ${prev ? prev.dataset.addr : 'NULL'}` +
                `  |  prev = current, current = next`;
            i++;
            setTimeout(() => {
                rebuildPartial(nodes, i);
                setTimeout(step, 400);
            }, 500);
        }, 700);
    }
    step();
}
function rebuildPartial(nodes, doneCount) {
    const order = [...nodes.slice(0, doneCount)].reverse()
        .concat(nodes.slice(doneCount));
    arrayContainer.innerHTML = '';
    order.forEach((node, idx) => {
        arrayContainer.appendChild(node);
        if (idx < order.length - 1) {
            const arrow = document.createElement('div');
            arrow.className = 'll-arrow';
            arrow.textContent = '→';
            arrayContainer.appendChild(arrow);
        }
    });
}
function rebuildOrder(nodes) {
    const reversed = [...nodes].reverse();
    arrayContainer.innerHTML = '';
    reversed.forEach((node, idx) => {
        node.classList.remove('head', 'curr', 'prevp', 'nextp');
        if (idx === 0) node.classList.add('head');
        arrayContainer.appendChild(node);
        if (idx < reversed.length - 1) {
            const arrow = document.createElement('div');
            arrow.className = 'll-arrow';
            arrow.textContent = '→';
            arrayContainer.appendChild(arrow);
        }
    });
    currentArray.reverse();
    currentAddresses.reverse();
    message.textContent = `Reversed! List: ${currentArray.join(' → ')} → NULL`;
}