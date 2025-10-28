function addTask() {
    // getting input from html
    let textInput = document.getElementById("taskInput");

    // trimmed Text
    let trimmedInput = textInput.value.trim();

    // checking the input is there or not 

    if(trimmedInput ===""){
        alert("Please Enter Some Task");
        return;
    }

    // getting the task div from html name "taskList"
    let taskList = document.getElementById("taskList");
    // taskList.classList = "task"

    // creting a new div (tick+ text +delBtn);
    let div = document.createElement("div");
    div.className = "task"
    // creting mark icon
    // let doneBtn = document.createElement("div");
    // doneBtn.innerHTML = `<i class = "fa-solid fa-check"></i>`
    // doneBtn.onclick = function(){
    //     doneBtn.classList.toggle = "done";
    // }

    let doneBtn = document.createElement("div");
    doneBtn.className = "check-btn";
    doneBtn.innerHTML = `<i class="fa-solid fa-check"></i>`;
    doneBtn.style.display = "flex";

    doneBtn.onclick = function () {
    div.classList.toggle("done");
    doneBtn.classList.toggle("active");
};


    // creating + adding task to span
    let span = document.createElement("span");
    span.className = "task-text"
    span.textContent = textInput.value;

    // creting del button

    let delBtn = document.createElement("div");
    delBtn.classList = "del-btn";
    delBtn.innerHTML = `<i class = "fa-solid fa-xmark"></i>`;
    delBtn.onclick = function(){
        taskList.removeChild(div);
    }

    div.appendChild(doneBtn);
    div.appendChild(span);
    div.appendChild(delBtn);

    // adding div to tasklist div
    taskList.appendChild(div);

    textInput.value = "";
}