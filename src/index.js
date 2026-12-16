
import "./styles.css";
//import { newTodo } from './new_todo_item.js';
//import { newProject } from './new_project.js';

//ovdje ostaviti DOM kontroler a u drugi modul staviti kreiranje i vracanje newTodo
function selectProject(project) {
    const container = document.getElementById('tasks');
    container.querySelectorAll('div').forEach(div => div.remove());
    if (project == "all") {
        for (let item of todoList) {
            appendTodo(item);
        }
    }
    else {
        for (let item of todoList) {
            if (item.projectCategory == project) {
                appendTodo(item);
            }
        }
    }
}


document.getElementById("allProjectsButton").addEventListener("click", () => {
    selectProject("all")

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
        selectProject(nameValue)
    });

    const new_list_item_buttonRM = document.createElement("button");
    new_list_item_buttonRM.id = "removeProjet";
    new_list_item_buttonRM.innerText = "X";
    new_list_item_div.append(new_list_item_buttonRM);
    new_list_item_buttonRM.addEventListener("click", () => {
        //izbrisati iz spiska
        //izbrisati sve todove sa tim projektom
        new_list_item_buttonRM.parentElement.remove()
    });


    document.getElementById("all-projects").append(new_list_item_div);

    const newOption = document.createElement("option");
    newOption.innerText = nameValue;

    document.getElementById("projectCategory").append(newOption);
    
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
    let todoprojectCategory = document.getElementById("projectCategory").value;

    if (new_todo.returnValue === "ok" && todoTitle != "") {
        todoList.push(newTodo(todoTitle, todoDescription, todoDueDate, todoPriorityLevel, todoprojectCategory));
    }

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priorityLevel").value = "";
    document.getElementById("projectCategory").value = "";

    selectProject("all");
})

function newTodo(title, description, dueDate, priorityLevel, projectCategory) {
    return { title, description, dueDate, priorityLevel, projectCategory }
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

    const newTodoDivprojectCategory = document.createElement("div");
    newTodoDivprojectCategory.classList = "projectCategory";
    newTodoDivprojectCategory.innerText = todo.projectCategory;

    newTodoDiv.append(newTodoDivtitle);
    newTodoDiv.append(newTodoDivdescription);
    newTodoDiv.append(newTodoDivdueDate);
    newTodoDiv.append(newTodoDivpriorityLevel);
    newTodoDiv.append(newTodoDivprojectCategory);

    document.getElementById("create-todo").before(newTodoDiv);
}

todoList.push(newTodo("Oprati Kosu", "Neki testni opis", "23.02.2023", "Middle", ""));
todoList.push(newTodo("Oprati Auto", "Neki polutestni opis", "16.6.2023", "High", ""));
todoList.push(newTodo("Oprati Psa", "Neki sareni glupi opis", "22.9.2023", "Low", ""));
selectProject("all");

/* 
<div class="todo-item">
        <div class="title">Oprati zube</div>
        <div class="description">Cetkicom za zube</div>
        <div class="dueDate">02.12.2019</div>
        <div class="priorityLevel">2</div>
      </div>

*/

