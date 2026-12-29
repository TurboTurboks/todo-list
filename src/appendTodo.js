import { format, parseISO, isValid } from "date-fns";


export function appendTodo(todo, deleteToDo, editToDo) {
    const newTodoDiv = document.createElement("div");
    newTodoDiv.classList = "todo-item";

    //tododic
    const newTodoDivCheck = document.createElement("input");
    newTodoDivCheck.classList = "input";
    newTodoDivCheck.type = "checkbox";

    newTodoDivCheck.addEventListener("click", () => {
        todo.completed = !todo.completed;
        console.log(todo.completed);
        if(todo.completed){
            newTodoDivtitle.style.textDecoration = "line-through";
        } else{ newTodoDivtitle.style.textDecoration = "none";}
    });

    newTodoDivCheck.checked = todo.completed;
    newTodoDiv.append(newTodoDivCheck);
    //radna zona

    const newTodoDivtitle = document.createElement("div");
    newTodoDivtitle.classList = "title";
    newTodoDivtitle.innerText = todo.title;

    const newTodoDivdescription = document.createElement("div");
    newTodoDivdescription.classList = "description";
    const details = document.createElement("details");
    const summary = document.createElement("summary");

    summary.innerText = "Info";
    details.innerText = todo.description;
    details.append(summary);
    newTodoDivdescription.append(details)

    const newTodoDivdueDate = document.createElement("div");
    newTodoDivdueDate.classList = "dueDate";
    const date = parseISO(todo.dueDate)
    newTodoDivdueDate.innerText = isValid(date) ? format(date, "dd-MMM-yyyy") : "";

    const newTodoDivpriorityLevel = document.createElement("div");
    newTodoDivpriorityLevel.classList = "priorityLevel";
    newTodoDivpriorityLevel.innerText = todo.priorityLevel;
    if (todo.priorityLevel == "High") {
        newTodoDivpriorityLevel.style.backgroundColor = "#e05353"
    }
    if (todo.priorityLevel == "Medium") {
        newTodoDivpriorityLevel.style.backgroundColor = "#e0d753"
    }
    if (todo.priorityLevel == "Low") {
        newTodoDivpriorityLevel.style.backgroundColor = "#53e05a"
    }

    const newTodoDivprojectCategory = document.createElement("div");
    newTodoDivprojectCategory.classList = "projectCategory";
    newTodoDivprojectCategory.innerText = todo.projectCategory;

    const newTodoDivpDeleteButton = document.createElement("button");
    newTodoDivpDeleteButton.classList = "deleteButton";
    newTodoDivpDeleteButton.innerText = "Delete";

    newTodoDivpDeleteButton.addEventListener("click", () => {
        // pronadji todoList sa newTodoDivtitle.innerText
        deleteToDo(newTodoDivtitle.innerText);
        newTodoDivpDeleteButton.parentElement.remove()
    });


    const newTodoDivpEditButton = document.createElement("button");
    newTodoDivpEditButton.classList = "editButton";
    newTodoDivpEditButton.innerText = "Edit";

    newTodoDivpEditButton.addEventListener("click", () => {
        editToDo(todo);
    });

    let elementList = [newTodoDivtitle, newTodoDivdescription, newTodoDivdueDate, newTodoDivpriorityLevel, newTodoDivprojectCategory, newTodoDivpDeleteButton, newTodoDivpEditButton]

    for (let item of elementList) {
        if (item.innerText != "") {
            newTodoDiv.append(item);
        }
    }
    document.getElementById("create-todo").before(newTodoDiv);
}