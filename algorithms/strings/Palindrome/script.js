const arrayInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const arrayContainer = document.getElementById('arrayContainer');
const message = document.getElementById('message');
const stringElement = document.getElementById('string');
arrayInput.focus();
startBtn.addEventListener('click', () => {
    const input = arrayInput.value.trim();
    if (input === '') {
        message.textContent = 'Please enter a string.';
        return;
    }
    stringElement.textContent = input;
    arrayContainer.innerHTML = '';
    message.textContent = 'Checking if palindrome...';
    const chars = input.split('');
    chars.forEach((char, i) => {
        const box = document.createElement('div');
        box.className = 'array-box';
        box.id = `char-${i}`;
        box.textContent = char;
        arrayContainer.appendChild(box);
    });
    checkPalindrome(chars);
});
function checkPalindrome(chars) {
    let left = 0;
    let right = chars.length - 1;
    function step() {
        if (left >= right) {
            message.textContent = 'Palindrome! 🎉';
            finish();
            return;
        }
        const leftBox = document.getElementById(`char-${left}`);
        const rightBox = document.getElementById(`char-${right}`);
        leftBox.classList.add('active');
        rightBox.classList.add('active');
        message.textContent = `Comparing '${chars[left]}' (index ${left}) with '${chars[right]}' (index ${right})`;
        setTimeout(() => {
            if (chars[left] === chars[right]) {
                leftBox.classList.remove('active');
                rightBox.classList.remove('active');
                leftBox.classList.add('max');
                rightBox.classList.add('max');
                message.textContent = `'${chars[left]}' === '${chars[right]}' — match!`;
            } else {
                leftBox.classList.remove('active');
                rightBox.classList.remove('active');
                leftBox.style.backgroundColor = '#dc3545';
                rightBox.style.backgroundColor = '#dc3545';
                leftBox.style.color = 'white';
                rightBox.style.color = 'white';
                message.textContent = `'${chars[left]}' !== '${chars[right]}' — not a palindrome!`;
                finish();
                return;
            }
            left++;
            right--;
            setTimeout(step, 600);
        }, 700);
    }
    setTimeout(step, 400);
}
function finish() {
    const resetBtn = document.createElement('button');
    resetBtn.className = 'reset-btn';
    resetBtn.textContent = 'Start Over';
    resetBtn.onclick = () => {
        arrayContainer.innerHTML = '';
        message.textContent = '';
        stringElement.textContent = '';
        arrayInput.value = '';
    };
    message.appendChild(resetBtn);
}