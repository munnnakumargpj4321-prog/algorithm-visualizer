const arrayinput=document.querySelector("#arrayInput");
const startBtn =document.querySelector("#startBtn");
const arrayContainer=document.querySelector("#arrayContainer");
const h2=document.querySelector("#h2");
const max=document.querySelector("#max");
const message=document.querySelector("#message");
arrayinput.focus();
startBtn.addEventListener("click",function(){
    const input = arrayinput.value.trim();
    if(input==""){
        message.textContent = "Please enter array elements.";
        return;
    }
    const arr = input.split(",").map(Number);
    arrayContainer.innerHTML = "";
      const maxValue = Math.max(...arr.map(num => Math.abs(num)));
    arr.forEach((num, index) => {
        const item = document.createElement("div");
        item.classList.add("bar-item");
        const label = document.createElement("span");
        label.classList.add("bar-value");
        label.textContent = num;
        const box = document.createElement("div");
        box.className = "array-box";
        box.id = `element-${index}`;
        let height = maxValue === 0
            ? 0
            : Math.max((Math.abs(num) / maxValue) * 200, 8);
        box.style.height = height + "px";
        item.appendChild(label);
        item.appendChild(box);
        arrayContainer.appendChild(item);
    });
    message.textContent = "Finding maximum...";
    findMax(arr);
});
function findMax(arr) {
    let maxi = -Infinity;
    let maxIndex = -1;
    let i = 0;
    function step() {
        if (i >= arr.length) {
            max.textContent = maxi;
            message.textContent = `Maximum element is ${maxi} at index ${maxIndex}.`;
            document.getElementById(`element-${maxIndex}`).classList.add("max");
            const resetBtn = document.createElement("button");
            resetBtn.textContent = "Start Over";
            resetBtn.onclick = () => {
                arrayContainer.innerHTML = "";
                message.textContent = "";
                max.textContent = "";
                arrayinput.value = "";
            };
            message.appendChild(resetBtn);
            return;
        }
        const currentBox = document.getElementById(`element-${i}`);
        currentBox.classList.add("active");
        if (arr[i] > maxi) {
            maxi = arr[i];
            maxIndex = i;
            max.textContent = maxi;
        }
        i++;
        setTimeout(step, 300);
    }
    setTimeout(step, 300);
}