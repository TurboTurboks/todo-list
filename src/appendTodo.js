export function appendTodo(todo, deleteToDo) {
    const newTodoDiv = document.createElement("div");
    newTodoDiv.classList = "todo-item";

    const newTodoDivtitle = document.createElement("div");
    newTodoDivtitle.classList = "title";
    newTodoDivtitle.innerText = todo.title;




    const newTodoDivdescription = document.createElement("div");
    newTodoDivdescription.classList = "description";

    const details = document.createElement("details");
    const summary = document.createElement("summary");

    
    summary.innerText = "Info";
    details.innerText = todo.description;

    const newParagraph = document.createElement("p");

    details.append(summary);
    details.append(newParagraph);
    newTodoDivdescription.append(details)

    /*
    const expendButton = document.createElement("button");
    expendButton.innerText = "+";
    expendButton.id = "expand-button"
    newTodoDivdescription.append(expendButton)
*/



    const newTodoDivdueDate = document.createElement("div");
    newTodoDivdueDate.classList = "dueDate";
    newTodoDivdueDate.innerText = todo.dueDate;

    const newTodoDivpriorityLevel = document.createElement("div");
    newTodoDivpriorityLevel.classList = "priorityLevel";
    newTodoDivpriorityLevel.innerText = todo.priorityLevel;
    if (todo.priorityLevel == "High") {
        newTodoDivpriorityLevel.style.backgroundColor = "#e05353"
    }
    if (todo.priorityLevel == "Middle") {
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
    let elementList = [newTodoDivtitle, newTodoDivdescription, newTodoDivdueDate, newTodoDivpriorityLevel, newTodoDivprojectCategory, newTodoDivpDeleteButton]

    for (let item of elementList){
        if(item.innerText != ""){
            newTodoDiv.append(item);
        }
    }
   
    document.getElementById("create-todo").before(newTodoDiv);
}