
import "./styles.css";
//import { newTodo } from './new_todo_item.js';
//import { newProject } from './new_project.js';

//ovdje ostaviti DOM kontroler a u drugi modul staviti kreiranje i vracanje newTodo

document.getElementById("allProjectsButton").addEventListener("click", () => {
    for (let item of todoList) {
        appendTodo(item);
    }
});

//Project
const projects = []
//New Project
const new_project = document.getElementById("new_project");
document.getElementById("create_project").addEventListener("click", () => {
    new_project.showModal();
});
new_project.addEventListener("close", () => {
    let nameValue = document.getElementById("name").value;
    if (new_project.returnValue === "ok" && nameValue != "") {
        projects.push(nameValue);
        appendProjects(nameValue);
    }
    document.getElementById("name").value = "";
})


//Dodati projekat novi, delete dugme
function appendProjects(nameValue) {
    const new_list_item_div = document.createElement("div");
    new_list_item_div.id = "project";

    const new_list_item_button = document.createElement("button");
    new_list_item_button.classList = "projectButton";
    new_list_item_button.innerText = nameValue;
    new_list_item_div.append(new_list_item_button);
    new_list_item_button.addEventListener("click", () => {
        for (let item of todoList) {
            appendTodo(item);
        }
    });

    const new_list_item_buttonRM = document.createElement("button");
    new_list_item_buttonRM.id = "removeProjet";
    new_list_item_buttonRM.innerText = "X";
    new_list_item_div.append(new_list_item_buttonRM);
    new_list_item_buttonRM.addEventListener("click", () => {
        new_list_item_buttonRM.parentElement.remove()
    });

    document.getElementById("all-projects").append(new_list_item_div);
};






//New Todo
//dodati checklist
const todoList = []
const new_todo = document.getElementById("new_todo");
document.getElementById("create-todo").addEventListener("click", () => {
    new_todo.showModal();
});
new_todo.addEventListener("close", () => {
    let todoTitle = document.getElementById("title").value;
    let todoDescription = document.getElementById("description").value;
    let todoDueDate = document.getElementById("dueDate").value;
    let todoPriorityLevel = document.getElementById("priorityLevel").value;

    if (new_todo.returnValue === "ok" && todoTitle != "") {
        todoList.push(newTodo(todoTitle, todoDescription, todoDueDate, todoPriorityLevel));
    }

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priorityLevel").value = "";
})

function newTodo(title, description, dueDate, priorityLevel) {
    return { title, description, dueDate, priorityLevel }
}

//logika ide za svaki todo koji je u tom projectu appendaj na listu
function appendTodo(todo) {
    const newTodoDiv = document.createElement("div");
    newTodoDiv.classList = "todo-item";

    const newTodoDivtitle = document.createElement("div");
    newTodoDivtitle.classList = "title";
    newTodoDivtitle.innerText = todo.title;

    const newTodoDivdescription = document.createElement("div");
    newTodoDivdescription.classList = "description";
    newTodoDivdescription.innerText = todo.description;

    const newTodoDivdueDate = document.createElement("div");
    newTodoDivdueDate.classList = "dueDate";
    newTodoDivdueDate.innerText = todo.dueDate;

    const newTodoDivpriorityLevel = document.createElement("div");
    newTodoDivpriorityLevel.classList = "priorityLevel";
    newTodoDivpriorityLevel.innerText = todo.priorityLevel;

    newTodoDiv.append(newTodoDivtitle);
    newTodoDiv.append(newTodoDivdescription);
    newTodoDiv.append(newTodoDivdueDate);
    newTodoDiv.append(newTodoDivpriorityLevel);

    document.getElementById("create-todo").before(newTodoDiv);

}


/* 
<div class="todo-item">
        <div class="title">Oprati zube</div>
        <div class="description">Cetkicom za zube</div>
        <div class="dueDate">02.12.2019</div>
        <div class="priorityLevel">2</div>
      </div>

*/

