const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');

arrayInput.focus();

const delay = ms => new Promise(r => setTimeout(r, ms));

let items = [];

startBtn.addEventListener('click', async function() {
    const input = arrayInput.value.trim();
    if (input === '') {
        message.textContent = 'Please enter array elements.';
        return;
    }

    const arr = input.split(',').map(Number);
    if (arr.some(n => !Number.isFinite(n))) {
        message.textContent = 'Please enter valid numbers separated by commas.';
        return;
    }

    renderBars(arr);
    message.textContent = 'Sorting array with Bubble Sort...';
    await bubbleSort(arr);
});

function barHeight(value, maxVal) {
    return Math.max((Math.abs(value) / maxVal) * 200, 8) + 'px';
}

function renderBars(arr) {
    arrayContainer.innerHTML = '';
    items = [];
    const maxVal = Math.max(...arr.map(n => Math.abs(n)), 1);

    arr.forEach((num) => {
        const item = document.createElement('div');
        item.classList.add('bar-item');

        const label = document.createElement('span');
        label.classList.add('bar-value');
        label.textContent = num;

        const box = document.createElement('div');
        box.className = 'array-box';
        box.style.height = barHeight(num, maxVal);

        item.appendChild(label);
        item.appendChild(box);
        arrayContainer.appendChild(item);
        items.push(item);
    });
}

function getBox(i) {
    return items[i].querySelector('.array-box');
}

async function bubbleSort(arr) {
    const n = arr.length;
    let swapped;

    for (let i = 0; i < n - 1; i++) {
        swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            const boxJ = getBox(j);
            const boxJ1 = getBox(j + 1);
            const itemJ = items[j];
            const itemJ1 = items[j + 1];

            boxJ.classList.add('active');
            boxJ1.classList.add('active');
            message.textContent = `Comparing arr[${j}] = ${arr[j]}  and  arr[${j + 1}] = ${arr[j + 1]}`;
            await delay(450);

            if (arr[j] > arr[j + 1]) {
                // Real swap: bars slide past each other, then trade DOM positions
                const dx = itemJ1.offsetLeft - itemJ.offsetLeft;
                itemJ.classList.add('swap-move');
                itemJ1.classList.add('swap-move');
                itemJ.style.transform = `translateX(${dx}px)`;
                itemJ1.style.transform = `translateX(${-dx}px)`;
                boxJ.classList.add('swap');
                boxJ1.classList.add('swap');
                message.textContent = `Swapped! ${arr[j]} and ${arr[j + 1]} trade places`;
                await delay(380);

                itemJ.parentNode.insertBefore(itemJ1, itemJ);
                itemJ.style.transform = '';
                itemJ1.style.transform = '';
                itemJ.classList.remove('swap-move');
                itemJ1.classList.remove('swap-move');
                boxJ.classList.remove('swap');
                boxJ1.classList.remove('swap');

                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                [items[j], items[j + 1]] = [items[j + 1], items[j]];
                swapped = true;
                await delay(200);
            } else {
                // In order — green pulse
                boxJ.classList.add('noswap');
                boxJ1.classList.add('noswap');
                message.textContent = `No swap — ${arr[j]} <= ${arr[j + 1]}`;
                await delay(350);
                boxJ.classList.remove('noswap');
                boxJ1.classList.remove('noswap');
            }

            boxJ.classList.remove('active');
            boxJ1.classList.remove('active');
        }

        const settled = items[n - 1 - i].querySelector('.array-box');
        items[n - 1 - i].classList.add('settled');
        message.textContent = `Pass ${i + 1} done — ${arr[n - 1 - i]} is in its final position.`;
        await delay(500);

        if (!swapped) break;
    }

    message.textContent = `Sorted! [${arr.join(', ')}]`;

    const resetBtn = document.createElement('button');
    resetBtn.className = 'reset-btn';
    resetBtn.textContent = 'Start Over';
    resetBtn.onclick = () => {
        arrayContainer.innerHTML = '';
        items = [];
        message.textContent = '';
        arrayInput.value = '';
    };
    message.appendChild(resetBtn);
}
