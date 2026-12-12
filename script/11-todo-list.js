const toDoList = ['make dinner', 'wash dishes'];
renderTodolist()
function renderTodolist() {
let tolistHtml = ''
for(let i=0; i<toDoList.length; i++) {
const todo = toDoList[i]
const html = `<p>${todo}</p>`
tolistHtml += html;
}
console.log(tolistHtml)
document.querySelector('.js-todo-list').innerHTML = tolistHtml;
}
function addToDo() {
const inputel =  document.querySelector('.js-name-input')
 const name = inputel.value
 toDoList.push(name)
 console.log(toDoList)
 inputel.value = ''
 renderTodolist()
}