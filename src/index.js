import "./styles.css";
//import { newTodo } from './new_todo_item.js';
//import { newProject } from './new_project.js';

const todoList = []
const projects = []



//dodati checklist





//New Project
const new_project = document.getElementById("new_project");
document.getElementById("create_project").addEventListener("click", () => {
    new_project.showModal();
});
new_project.addEventListener("close", () => {
    let nameValue = document.getElementById("name").value;
    if (new_project.returnValue === "ok" && nameValue != "") {
        projects.push(nameValue);
    }
    document.getElementById("name").value = "";
    console.log(projects);
})



//New Todo
function newTodo(title, description, dueDate, priorityLevel){
    return {title, description, dueDate, priorityLevel}
}
todoList.push(newTodo("Oprati zube", 'Cetkicom za zube', "02.12.2019", 'max'));
console.log(todoList);


//ovdje ostaviti DOM kontroler a u drugi modul staviti kreiranje i vracanje newTodo


//odvojiti u new_project.js



