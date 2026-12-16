const toDoList = [
  {
    name: 'make dinner',
    duedate: '2022-12-22',
  },
  {
    name: 'wash dishes',
    duedate: '2022-12-22',
  },
];

function renderTodolist() {
  let tolistHtml = '';

  toDoList.forEach(function (todoObj, index) {
    const { name, duedate } = todoObj;
    const html = `
      <div>${name}</div>
      <div>${duedate}</div>
      <button onclick="
        toDoList.splice(${index}, 1);
        renderTodolist();
      " class="delete-todo-button">Delete</button>
    `;
    tolistHtml += html;
  });

  document.querySelector('.js-todo-list').innerHTML = tolistHtml;
}

function addToDo() {
  const inputel = document.querySelector('.js-name-input');
  const dateinputel = document.querySelector('.js-date-input');
  const name = inputel.value;
  const duedate = dateinputel.value;

  toDoList.push({
    name,
    duedate,
  });

  inputel.value = '';
  renderTodolist();
}

renderTodolist();
