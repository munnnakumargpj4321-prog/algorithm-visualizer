const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
startBtn.addEventListener('click', () => {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.length === 0 || array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }
    arrayContainer.innerHTML = '';
    message.textContent = 'Creating nodes...';
    const addresses = array.map((_, i) => '0x' + (0x100 + i * 0x10).toString(16).toUpperCase());
    createNodes(array, addresses, 0);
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
    message.textContent = `Created node ${i + 1} — data: ${array[i]}, address: ${addresses[i]}, next: NULL`;
    setTimeout(() => {
        linkNodes(i, array, addresses);
    }, 700);
}
function linkNodes(i, array, addresses) {
    if (i === 0) {
        setTimeout(() => createNodes(array, addresses, 1), 500);
        return;
    }
    const prevNext = document.querySelector(`#node-${i - 1} .ll-next`);
    prevNext.textContent = `next: ${addresses[i]}`;
    prevNext.classList.add('linked');

    const arrow = document.createElement('div');
    arrow.className = 'll-arrow';
    arrow.textContent = '→';
    const currentNode = document.getElementById(`node-${i}`);
    currentNode.parentNode.insertBefore(arrow, currentNode);
    message.textContent = `Linked node ${i} → node ${i + 1} (next: ${addresses[i]})`;
    setTimeout(() => createNodes(array, addresses, i + 1), 700);
}
function finish(array) {
    message.textContent = `Done! Linked list created: ${array.join(' → ')} → NULL`;
    const resetBtn = document.createElement('button');
    resetBtn.className = 'reset-btn';
    resetBtn.textContent = 'Start Over';
    resetBtn.onclick = () => {
        arrayContainer.innerHTML = '';
        message.textContent = '';
        arrayInput.value = '';
    };
    message.appendChild(resetBtn);
}