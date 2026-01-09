let count = 0;
let counterElement = document.querySelector(".counter");
function increase() {
    count = count+1;
    counterElement.innerText = count;
}
function decrease() {
    count = count-1;
    counterElement.innerText = count;
}
function reset() {
    count = 0;
    counterElement.innerText = count;
}