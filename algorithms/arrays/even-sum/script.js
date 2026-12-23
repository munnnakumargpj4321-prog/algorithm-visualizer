
const arrayInput = document.getElementById('arrayInput');
const arrayContainer = document.getElementById('arrayContainer');
const minSpan = document.getElementById('min');
const message = document.getElementById('message');
const findEvenSumBtn = document.getElementById('findEvenSumBtn');
arrayInput.focus();
findEvenSumBtn.addEventListener('click', function () {
    if (arrayInput.value === '') {
        message.textContent = 'Please enter an array.';
        return;
    }
    const array = arrayInput.value.split(',').map(num => Number(num.trim()));
    arrayContainer.innerHTML = '';
    array.forEach(function (num, i) {
        const box = document.createElement('div');
        box.className = 'array-box';
        box.textContent = num;
        box.id = `element-${i}`;
        arrayContainer.appendChild(box);
    });
    renderArray(array);
});
function renderArray(array) {
    let evenSum = 0;
    let i = 0;
    function step() {
        if (i === array.length) {
            minSpan.textContent = evenSum;
            message.textContent = `Even sum: ${evenSum}`;
            const resetBtn = document.createElement('button');
            resetBtn.textContent = 'Start Over';
            resetBtn.className = 'reset-btn';   
            resetBtn.onclick = function () {
                arrayContainer.innerHTML = '';
                message.textContent = '';
                minSpan.textContent = '0';
                arrayInput.value = '';
            };
            message.appendChild(resetBtn);
            return;
        }
        const box = document.getElementById(`element-${i}`);
        box.classList.add('active');
        if (array[i] % 2 === 0) {
            evenSum += array[i];      
            minSpan.textContent = evenSum;
            box.classList.add('even');
        }
        message.textContent = `Checking ${array[i]}... Even sum: ${evenSum}`;
        i++;
        setTimeout(step, 300);
    }
    step();
}