import "./styles.css";
//import { newTodo } from './new_todo_item.js';
//import { newProject } from './new_project.js';

//ovdje ostaviti DOM kontroler a u drugi modul staviti kreiranje i vracanje newTodo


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
        listProjects();
    }
    document.getElementById("name").value = "";
})
//Delete Project

//Refresh Project Tree
function listProjects(){
    const projectList = document.getElementById("all-projects");
    for (let project of projects) {
        console.log("hello")
    }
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

    console.log(todoList);
})

function newTodo(title, description, dueDate, priorityLevel) {
    return { title, description, dueDate, priorityLevel }
}

/*
function newTodo(title, description, dueDate, priorityLevel){
    return {title, description, dueDate, priorityLevel}
}
todoList.push(newTodo("Oprati zube", 'Cetkicom za zube', "02.12.2019", 'max'));
console.log(todoList);

*/






