const input = document.getElementById("todoinput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todolist");

addBtn.addEventListener("click", () => {
    const todotext = input.value;

    if (todotext === "") {
        alert("Please enter a todo item.");
        return;
    }

    const li = document.createElement("li");
    li.innerText = todotext;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    input.value = "";
});