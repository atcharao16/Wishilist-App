let todoInput = document.querySelector(".input");
let addTodoButton = document.querySelector(".button");
let showTodos = document.querySelector(".todos-container");

let todo;

let localData = JSON.parse(localStorage.getItem("todo"));
let todolist = localData || [];


//createing a function to get unique id
function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0; // random number 0-15
    const v = c === 'x' ? r : (r & 0x3 | 0x8); 
    return v.toString(16); // convert to hexadecimal
  });
}

addTodoButton.addEventListener("click", (event) => {
    event.preventDefault();
    todo = todoInput.value;
    todoInput.value = "";
    if(todo.trim().length > 0){
        todolist.push({id : uuid(), todo, isCompleted : false});
    }
    renderTodoList(todolist);
    //to store on local storage
    localStorage.setItem("todo", JSON.stringify(todolist));
});

showTodos.addEventListener("click", (event) => {
    let key = event.target.dataset.key;
    let deleteKey = event.target.dataset.todokey;
    //to mark as completed
    todolist = todolist.map(todo => todo.id === key ? {...todo, isCompleted : !todo.isCompleted} : todo);
    //to delte from the todos 
    todolist = todolist.filter(todo => todo.id !== deleteKey)
    renderTodoList(todolist);
      //to store on local storage
    localStorage.setItem("todo", JSON.stringify(todolist));
})


function renderTodoList(todolist){
    showTodos.innerHTML = todolist.map(({id, todo, isCompleted}) => `<div class = "relative" >
                                                                        <input type = "checkbox" class = "custom-checkbox" id = "item-${id}" data-key = ${id} ${isCompleted ? "checked" : ""}>
                                                                             <label class = "todo todo-text t-pointer ${isCompleted ? "checked-todo": ""}"  for = "item-${id}" data-key = ${id}> ${todo} </label>
                                                                             <button class = "button cursor del-btn"  ><svg xmlns="http://www.w3.org/2000/svg" data-todokey = ${id} height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
                                                                    </div>`);
}

renderTodoList(todolist)