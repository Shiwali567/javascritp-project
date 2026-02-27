const counter1 = document.getElementsById("counter");
const incrementbtn = document.getElementById("increment");
const decrementbtn = document.getElementById("decrement");
const resetbtn = document.getElementById("reset");

let count =0

incrementbtn.addEventListener("click", () => {
    count ++;
   counter1.innerHTML = count;
})

decrementbtn.addEventListener("click", () => {
    count --;
   counter1.innerHTML = count;
})

resetbtn.addEventListener("click", () => {
    count =0;
   counter1.innerHTML = count;
})