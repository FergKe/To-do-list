

const displayTodos = () => {
    const table = document.getElementById("task-table");
    table.innerHTML = "";
    for ( let task of todoArr ) {
        const tr = document.createElement("tr");
        tr.id = `${task.id}`
        tr.innerHTML = `<td class="row1">${task.tName}</td>
                        <td class="row2">${task.tDate}</td>
                        <td class="row3">${task.tDes}</td>
                        <td class="row4"><input type="checkbox" class="delete-checkbox" /></td>`;
            
        table.appendChild(tr);
    }
}

const addTask = (todoArr) => {
    const taskName = document.getElementById("task-name").value;
    const taskDate = document.getElementById("task-date").value;
    const taskDescription = document.getElementById("task-description").value;
    const table = document.getElementById("task-table");
    const tr = document.createElement("tr");
    const idAssign = todoArr[todoArr.length -1].id + 1;

    todoArr.push({tName: taskName, tDate: taskDate, tDes: taskDescription, isCompleted: false, id: idAssign});

    tr.id = idAssign;

    tr.innerHTML = `<td class="row1">${taskName}</td>
                    <td class="row2">${taskDate}</td>
                    <td class="row3">${taskDescription}</td>
                    <td class="row4"><input type="checkbox" class="delete-checkbox" /></td>`;
    
    table.appendChild(tr);

    taskName.value = "";
    taskDate.value = "";
    taskDescription.value = "";

    displayTodos()
}

let todoArr = [
    {tName: "Clean Room", tDate: "2025-11-01", tDes: "I need to clean my room", isCompleted: false, id: 0},
    {tName: "Code Practice", tDate: "2025-11-01", tDes: "Do some coding practice", isCompleted: false, id: 1}
]


const deleteRow = () => {
    todoArr = todoArr.filter(task => !task.isCompleted);
    
    displayTodos()
}



document.addEventListener("DOMContentLoaded", displayTodos);

const tbody = document.getElementById("task-table");
const submitBtn = document.getElementById("submit-btn");
const deleteBtn = document.getElementById("delete-btn");

tbody.addEventListener("change", (event) => {
    if (event.target.classList.contains("delete-checkbox")) {
        const row = event.target.closest("tr");
        const id = Number(row.id);
        const isChecked = event.target.checked;

        todoArr = todoArr.map(todoArr => todoArr.id === id ? {...todoArr, isCompleted: isChecked } : todoArr)
    }
    console.log(todoArr)
})
submitBtn.addEventListener("click", () => addTask(todoArr));
deleteBtn.addEventListener("click", deleteRow)

console.log(todoArr)



