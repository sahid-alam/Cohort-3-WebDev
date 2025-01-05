
function addToDo() {
    const value = document.querySelector("input").value;
    const newToDoEl = document.querySelector(".toDo").appendChild("div");
    newToDoEl.innerHTML = value;
}