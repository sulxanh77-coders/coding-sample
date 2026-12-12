const toDoList = [];
function addToDo() {
const inputel =  document.querySelector('.js-name-input')
 const name = inputel.value
 toDoList.push(name)
 console.log(toDoList)
 inputel.value = ''
}