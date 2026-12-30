//CSS stilovi
import "./styles.css";

//Dodati novi ToDo na page (samo HTML i CSS izmjene)
import { appendTodo } from './appendTodo.js';

//Dodati projekat novi na page (samo HTML i CSS izmjene)
import { appendProjects } from './appendProjects.js';

//odaberi koji projekat da se prikazuje
function selectProject(project) {
    const container = document.getElementById('tasks');
    container.querySelectorAll('div').forEach(div => div.remove());
    if (project == "all") {
        for (let item of todoList) {
            appendTodo(item, deleteToDo, editToDo, save);
        }
    }
    else {
        for (let item of todoList) {
            if (item.projectCategory == project) {
                appendTodo(item, deleteToDo, editToDo, save);
            }
        }
    }
}

function newTodo(title, description, dueDate, priorityLevel, projectCategory, completed) {
    return { title, description, dueDate, priorityLevel, projectCategory, completed }
}

document.getElementById("allProjectsButton").addEventListener("click", () => {
    selectProject("all")
});

//Funkcija za brisanje todo predmeta
function deleteToDo(todoName) {
    for (let item of todoList) {
        if (item.title == todoName) {
            const indexOfItem = todoList.indexOf(item);
            if (indexOfItem !== -1) {
                todoList.splice(indexOfItem, 1);
            }
        }
    }
    save();
}
//

//funkcija za brisanje projekta i njegovih todoova
function deleteProject(projectName) {
    const indexProject = projects.indexOf(projectName);
    if (indexProject !== -1) {
        projects.splice(indexProject, 1);
    }
    todoList = todoList.filter(item => item.projectCategory !== projectName);
    save();
};



//Project
let projects = []
//New Project
const new_project = document.getElementById("new_project");
document.getElementById("create_project").addEventListener("click", () => {
    new_project.showModal();
});
new_project.addEventListener("close", () => {
    let nameValue = document.getElementById("name").value;
    if (new_project.returnValue === "ok" && nameValue != "") {
        projects.push(nameValue);
        appendProjects(nameValue, deleteProject, selectProject);
    }
    document.getElementById("name").value = "";
    save();
})

let todoList = []
let editingTodo = null;
const new_todo = document.getElementById("new_todo");
document.getElementById("create-todo").addEventListener("click", () => {
    new_todo.showModal();
});


new_todo.addEventListener("close", () => {

    if (new_todo.returnValue === "ok" && document.getElementById("title").value != "") {

        let nameDouble = true;
        for (let item of todoList) {
            if (item != editingTodo && item.title == document.getElementById("title").value) {
                alert("Duplikat po imenu!");
                nameDouble = false;
            }
        }
        if (nameDouble) {
            if (editingTodo != null) {
                editingTodo.title = document.getElementById("title").value;
                editingTodo.description = document.getElementById("description").value;
                editingTodo.dueDate = document.getElementById("dueDate").value;
                editingTodo.priorityLevel = document.getElementById("priorityLevel").value;
                editingTodo.projectCategory = document.getElementById("projectCategory").value;
      
            }
            else {
                makeToDoItem();
            }
        }
    }
    clear();
    editingTodo = null;

    selectProject("all");
    save();
})



function editToDo(todo) {


    editingTodo = todo;

    new_todo.showModal();
    document.getElementById("title").value = editingTodo.title;
    document.getElementById("description").value = editingTodo.description;
    document.getElementById("dueDate").value = editingTodo.dueDate;
    document.getElementById("priorityLevel").value = editingTodo.priorityLevel;
    document.getElementById("projectCategory").value = editingTodo.projectCategory;

};


function makeToDoItem() {
    let todoTitle = document.getElementById("title").value;
    let todoDescription = document.getElementById("description").value;
    let todoDueDate = document.getElementById("dueDate").value;
    let todoPriorityLevel = document.getElementById("priorityLevel").value;
    let todoprojectCategory = document.getElementById("projectCategory").value;


    todoList.push(newTodo(todoTitle, todoDescription, todoDueDate, todoPriorityLevel, todoprojectCategory, false));

    clear();

};


function clear() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priorityLevel").value = "";
    document.getElementById("projectCategory").value = "";
}


const firstRun = localStorage.getItem("todoList") == null;

setup();

projects.forEach(element => {
    appendProjects(element, deleteProject, selectProject)
});

if (firstRun){
        todoList.push(newTodo("Oprati Kosu", "Neki testni opis", "2026-02-23", "Medium", "", false));
        todoList.push(newTodo("Oprati Auto", "Neki polutestni opis Neki polutestni opis Nekiopis Neki polutestni opis Neki polutestni opis Neki polutestni opis Neki polutestniopis Neki polutestni opis Neki polutestni opis Neki polutestni opis Neki polutestniopis Neki polutestni opis Neki polutestni opis Neki polutestni opis Neki polutestni polutestni opis Neki polutestni opis Neki polutestni opis Neki polutestni opis Neki polutestni opis", "2026-06-16", "High", "", false));
        todoList.push(newTodo("Oprati Psa", "Neki sareni glupi opis", "2026-09-22", "Low", "", false));
        appendProjects("Testni projekat", deleteProject, selectProject);
        projects.push("Testni projekat");
        todoList.push(newTodo("Zadatak SPec", "Spec opis zadatka", "2026-09-22", "High", "Testni projekat", false));
    save();
}

selectProject("all");




function save() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
    localStorage.setItem("projects", JSON.stringify(projects));
}


function setup() {
    const currentTodoList = localStorage.getItem("todoList");
    if (currentTodoList !== null) {
        todoList = JSON.parse(currentTodoList);
    } 

    const currentProjects = localStorage.getItem("projects");
    if (currentProjects !== null) {
        projects = JSON.parse(currentProjects);
    } 
}



//dodati checklist, da se todoovi mogu cekirati
// testni projekat opciju izbaciti iz padajuceg menija kad pravim novi todo