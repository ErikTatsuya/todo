const tasksDivision = document.getElementById("tasks-division");
const buttonCreateTodo = document.getElementById("button-create-todo");
const inputCreateTodo = document.getElementById("input-create-todo");

function createTaskElement() {
	const taskTitle = inputCreateTodo.value;
	const taskElement = document.createElement("div");
	taskElement.className = "task";
	taskElement.textContent = `${taskTitle}`;

	tasksDivision.appendChild(taskElement);
}

buttonCreateTodo.addEventListener("click", createTaskElement);
