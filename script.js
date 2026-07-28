let title = document.getElementById("title");
let taskInput = document.getElementById("taskInput");
let addbtn = document.getElementById("addbtn");
let message = document.getElementById("message");
let taskcount = document.getElementById("taskCount");
let taskList = document.getElementById("taskList");

let count = 0;

addbtn.addEventListener("click", function() {
     if (taskInput.value === "") {
           message.textContent = "Please Enter a Task";
          return;
     }
     let li = document.createElement("li");
     li.textContent = taskInput.value;

     let taskspan = document.createElement("span");
     taskspan.textContent = " Task";
     
     let noteInput = document.createElement("input");
     noteInput.type = "text";
     noteInput.placeholder = "Add a Note";

     let deleteBtn = document.createElement("button");
     deleteBtn.textContent = "Delete";
     
     li.appendChild(taskspan);
     li.appendChild(noteInput);
     li.appendChild(deleteBtn);
     taskList.appendChild(li);
     
     count++;
     taskcount.textContent = count;
     message.textContent = "New Task Added : " + taskInput.value;
    
     deleteBtn.addEventListener("click", function() {
          li.remove();
          count--;
          taskcount.textContent = count;
          message.textContent = "Task Deleted ";
     });
});
