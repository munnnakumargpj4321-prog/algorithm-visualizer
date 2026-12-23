const vowelBtn = document.getElementById('vowelBtn');
const consonentBtn = document.getElementById('consonentBtn');
const stringInput = document.getElementById('arrayInput');
const startBtn = document.getElementById('startBtn');
const message = document.getElementById('message');
const arrayContainer = document.getElementById('arrayContainer');
const stringDisplay = document.getElementById('string');
stringInput.focus();
let mode = null;

vowelBtn.addEventListener('click', () => {
    mode = 'vowel';
    message.textContent = 'Vowel mode selected. Click Start.';
});
consonentBtn.addEventListener('click', () => {
    mode = 'consonent';
    message.textContent = 'Consonent mode selected. Click Start.';
});
const vowels = ['a', 'e', 'i', 'o', 'u'];
function isVowel(char) {
    return vowels.includes(char.toLowerCase());
}
startBtn.addEventListener('click', () => {
    const string = stringInput.value.trim();
    if (string === '') {
        message.textContent = 'Please enter a string.';
        return;
    }
    if (mode === null) {
        message.textContent = 'Please select Vowel or Consonent first.';
        return;
    }
    stringDisplay.textContent = string;
    arrayContainer.innerHTML = '';
    const chars = string.split('');
    chars.forEach((char, i) => {
        const box = document.createElement('div');
        box.className = 'array-box';
        box.id = `char-${i}`;
        box.textContent = char;
        arrayContainer.appendChild(box);
    });
    scan(chars, mode);
});
function scan(chars, mode) {
    let count = 0;
    let i = 0;
    function step() {
        if (i >= chars.length) {
            const label = mode === 'vowel' ? 'Vowels' : 'Consonents';
            message.textContent = `${label}: ${count}`;
            const resetBtn = document.createElement('button');
            resetBtn.className = 'reset-btn';
            resetBtn.textContent = 'Start Over';
            resetBtn.onclick = () => {
                arrayContainer.innerHTML = '';
                message.textContent = '';
                mode = null;
                stringInput.value = '';
                stringDisplay.textContent = 'NAN';
                stringInput.focus();
            };
            message.appendChild(resetBtn);
            return;
        }
        const box = document.getElementById(`char-${i}`);
        box.classList.add('active');
        message.textContent = `Checking '${chars[i]}'...`;
        setTimeout(() => {
            const match = mode === 'vowel' ? isVowel(chars[i]) : !isVowel(chars[i]);
            box.classList.remove('active');
            if (match) {
                count++;
                box.classList.add('max');
            }
            message.textContent = `'${chars[i]}' is ${isVowel(chars[i]) ? 'a vowel' : 'a consonant'} — ${mode === 'vowel' ? 'Vowels' : 'Consonents'}: ${count}`;
            i++;
            setTimeout(step, 200);
        }, 200);
    }
    setTimeout(step, 200);
}