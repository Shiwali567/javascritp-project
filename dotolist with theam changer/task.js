const input = document.getElementById("todolist");
const addbtn = document.getElementById("addbtn");
const  todotask = document.getElementById("todotask");
const  theambtn = document.getElementById("theam")
const body = document.body;

let darkMode = false;

addbtn.addEventListener("click", () => {
     const todotaxt  = input.value;
     if(todotaxt === ""){
        alert("enter your task")
        return;
     }
const li = document.createElement("li")
     li.innerText = todotaxt;

     const deletebtn = document.createElement("button")
 deletebtn.innerText = "delete"
 
 deletebtn.addEventListener("click", ()=>{
    li.remove();
 });
const completebtn = document.createElement("button")
 completebtn.innerText = "complete"
 
completebtn.addEventListener("click", () => {
    li.style.textDecoration ="line-through"
    li.style.color = "red"
    li.complete();
});
li.appendChild(deletebtn)
todotask.appendChild(li)
todotask.appendChild(completebtn)
    input.value = "";

    theambtn.addEventListener("click", () => {
    if (darkMode === false) {
        body.style.backgroundColor = "#121212";
        body.style.color = "white";
        darkMode = true;
    } else {
        body.style.backgroundColor = "white";
        body.style.color = "black";
        darkMode = false;
    }
});
});