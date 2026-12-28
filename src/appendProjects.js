
export function appendProjects(nameValue, deleteProject, selectProject) {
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
        //izbrisati kao opciju pri novom todo
        document.querySelectorAll("option").forEach(optionElement => {
            if (optionElement.innerText == nameValue) {
                optionElement.remove();
            }
        })


        //izbrisati sve todove sa tim projektom
        //odradjeno u index.js

        //izbrisati sa browsera
        document.querySelectorAll(".todo-item").forEach(todoDiv => {
            const category = todoDiv.querySelector(".projectCategory")?.innerText;
            if (category === nameValue) {
                todoDiv.remove();
            }
        });

        //izbrisati iz spiska projekat
        deleteProject(nameValue);
        new_list_item_buttonRM.parentElement.remove()

    });

    document.getElementById("all-projects").append(new_list_item_div);

    const newOption = document.createElement("option");
    newOption.innerText = nameValue;

    document.getElementById("projectCategory").append(newOption);
};