const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
let listBuilt = false;
startBtn.addEventListener('click', () => {
    if (!listBuilt) {
        buildList();
        return;
    }
    searchList();
});
function buildList() {
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    if (array.length === 0 || array.some(num => !Number.isFinite(num))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }
    arrayContainer.innerHTML = '';
    const addresses = array.map((_, i) => '0x' + (0x100 + i * 0x10).toString(16).toUpperCase());
    message.textContent = 'Creating nodes...';
    createNodes(array, addresses, 0);
}
function createNodes(array, addresses, i) {
    if (i >= array.length) {
        listBuilt = true;
        message.textContent = `List ready: ${array.join(' → ')} → NULL. Click Start again and enter a value to search.`;
        return;
    }
    const node = document.createElement('div');
    node.className = 'll-node' + (i === 0 ? ' head' : '');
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
        prevNext.textContent = `next: ${addresses[i]}`;
        prevNext.classList.add('linked');
        const arrow = document.createElement('div');
        arrow.className = 'll-arrow';
        arrow.textContent = '→';
        arrayContainer.insertBefore(arrow, nodes[i]);
    }
    setTimeout(() => createNodes(array, addresses, i + 1), 250);
}
function searchList() {
    const target = prompt('Enter the value to search for:');
    if (target === null) return;
    const value = Number(target.trim());
    if (!Number.isFinite(value)) {
        message.textContent = 'Please enter a valid number.';
        return;
    }
    const nodes = [...arrayContainer.querySelectorAll('.ll-node')];
    nodes.forEach(n => n.classList.remove('active', 'found'));
    let i = 0;
    function step() {
        if (i >= nodes.length) {
            message.textContent = `Element ${value} not found. Reached NULL.`;
            return;
        }
        const data = Number(nodes[i].querySelector('.ll-data').textContent);
        nodes[i].classList.add('active');
        message.textContent = `Checking node ${i}... data: ${data}`;
        setTimeout(() => {
            nodes[i].classList.remove('active');
            if (data === value) {
                nodes[i].classList.add('found');
                message.textContent = `Element ${value} found at node ${i}!`;
                return;
            }
            i++;
            step();
        }, 600);
    }
    step();
}