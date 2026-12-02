let rangeInuts = document.querySelectorAll('.rangeInput');
let rangeValue = document.querySelectorAll('.rangeValue');
let target = document.querySelector('.target');
let hiddenInput = document.querySelector('.hidden');
const btn = document.querySelectorAll('button');

let currentColor = () => {
    return `rgba(${rangeInuts[0].value}, ${rangeInuts[1].value}, ${rangeInuts[2].value}, ${rangeInuts[3].value})`;
}

let setUpLocalStorage = () => {
    let r = localStorage.getItem('r');
    let g = localStorage.getItem('g');
    let b = localStorage.getItem('b');
    let a = localStorage.getItem('a');

    rangeInuts[0].value = r;
    rangeInuts[1].value = g;
    rangeInuts[2].value = b;
    rangeInuts[3].value = a;

    setRanges();
}

setUpLocalStorage();

function setRanges() {

    rangeValue.forEach((item, index) => {
        item.innerHTML = rangeInuts[index].value;
    })

    let color = `rgba(${rangeInuts[0].value}, ${rangeInuts[1].value}, ${rangeInuts[2].value}, ${rangeInuts[3].value})`;

    target.style.backgroundColor = color;

    localStorage.setItem('r', rangeInuts[0].value);
    localStorage.setItem('g', rangeInuts[1].value);
    localStorage.setItem('b', rangeInuts[2].value);
    localStorage.setItem('a', rangeInuts[3].value);

    hiddenInput.value = color;
}

rangeInuts.forEach((item) => {
    item.addEventListener('input', () => {
        setRanges();
    })
})

btn[0].addEventListener('click', () => {
    let rndmRed = Math.floor(Math.random() * 255) + 1;
    let rndmGreen = Math.floor(Math.random() * 255) + 1;
    let rndmBlue = Math.floor(Math.random() * 255) + 1;

    rangeInuts[0].value = rndmRed;
    rangeInuts[1].value = rndmGreen;
    rangeInuts[2].value = rndmBlue;

    setRanges();
})

let deselect = () => {
    return hiddenInput.selectionStart = hiddenInput.selectionEnd;
}

btn[1].addEventListener('click', () => {
    hiddenInput.select();
    // navigator.clipboard.writeText(hiddenInput.value); // u can us this for copy
    // document.execCommand('copy'); //also u can us this to copy too / but it is deprecated now
    navigator.clipboard.writeText(hiddenInput.value);
    setTimeout(() => hiddenInput.blur(), 1)
})