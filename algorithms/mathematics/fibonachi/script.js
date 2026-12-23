
const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
arrayInput.focus();
startBtn.addEventListener('click', () => {
    const terms = parseInt(arrayInput.value.trim());
    if (isNaN(terms) || terms <= 0) {
        message.textContent = 'Please enter a valid positive number.';
        return;
    }
    arrayContainer.innerHTML = '';
    arrayContainer.style.flexDirection = '';
    message.textContent = 'Generating Fibonacci sequence...';
    const fibonacci = [0, 1];
    for (let i = 2; i < terms; i++) {
        fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }
    visualize(fibonacci);
});
function createBox(value, extraClass) {
    const box = document.createElement('div');
    box.className = 'array-box' + (extraClass ? ' ' + extraClass : '');
    box.textContent = value;
    return box;
}
function createOp(symbol) {
    const op = document.createElement('span');
    op.className = 'fib-op';
    op.textContent = symbol;
    return op;
}
function visualize(fibonacci) {
    let i = 0;
    function step() {
        if (i >= fibonacci.length) {
            message.textContent = `Done! Fibonacci sequence: ${fibonacci.join(', ')}`;
            const resetBtn = document.createElement('button');
            resetBtn.className = 'reset-btn';
            resetBtn.textContent = 'Start Over';
            resetBtn.onclick = () => {
                arrayContainer.innerHTML = '';
                message.textContent = '';
                arrayInput.value = '';
            };
            message.appendChild(resetBtn);
            return;
        }
        if (i < 2) {
            const row = document.createElement('div');
            row.className = 'fib-row';
            row.appendChild(createBox(fibonacci[i]));
            arrayContainer.appendChild(row);
            message.textContent = `Term ${i}: ${fibonacci[i]}`;
            i++;
            setTimeout(step, 700);
            return;
        }
        const a = fibonacci[i - 2];
        const b = fibonacci[i - 1];
        const c = fibonacci[i];
        const row = document.createElement('div');
        row.className = 'fib-row';
        const boxA = createBox(a, 'active');
        const boxB = createBox(b, 'active');
        const boxC = createBox('', '');
        boxC.style.visibility = 'hidden';

        row.appendChild(boxA);
        row.appendChild(createOp('+'));
        row.appendChild(boxB);
        row.appendChild(createOp('='));
        row.appendChild(boxC);
        arrayContainer.appendChild(row);
        message.textContent = `${a} + ${b} = ?`;
        setTimeout(() => {
            boxA.style.transform = 'translateX(28px)';
            boxB.style.transform = 'translateX(-28px)';
        }, 400);
        setTimeout(() => {
            boxC.textContent = c;
            boxC.style.visibility = 'visible';
            boxC.classList.add('max');
            boxA.style.transform = '';
            boxB.style.transform = '';
            message.textContent = `${a} + ${b} = ${c}`;
            i++;
            setTimeout(step, 800);
        }, 500);
    }
    setTimeout(step, 400);
}