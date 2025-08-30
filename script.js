const inputEl = document.querySelector(".input-task")
const ulEl = document.querySelector(".task-list")
const inputBtn = document.querySelector(".add-task")
const delBtn = document.querySelector(".delete-all")
const taskFromLocalStorage = JSON.parse( localStorage.getItem("myTask") )

let myTask = []

if (taskFromLocalStorage) {
    myTask = taskFromLocalStorage
    renderTask()
}

inputBtn.addEventListener("click", function() {
    myTask.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myTask", JSON.stringify(myTask))
    renderTask()
})

delBtn.addEventListener("click", function() {
    localStorage.clear()
    myTask = []
    renderTask()
})

function renderTask() {
    let listTask = ""
    for (let i = 0; i < myTask.length; i++){
        listTask += `<li>${myTask[i]}</li>`
    }
    ulEl.innerHTML = listTask
}

console.log(localStorage)
console.log(myTask)