let tasks = JSON.parse(localStorage.getItem("tasks"))||[];

displaytask();

function addtask() {
    let taskin = document.getElementById("task");
    let taskext = taskin.value;

    if (taskext === "") {
        alert("You must enter a task");
        return;
    }

    tasks.push(taskext);
    localStorage.setItem("tasks",JSON.stringify(tasks));

    taskin.value="";
    displaytask();
}

function displaytask() {
    let tasklist = document.getElementById('tasklist');
    tasklist.innerHTML="";

    tasks.forEach((task,index) => {
        let li = document.createElement('li');
        li.textContent = task;
        li.onclick = function() {
            li.style.textDecoration = 'line-through'
        };

        let deletebtn = document.createElement('button');
        deletebtn.textContent = "❌";
        deletebtn.onclick = function() {
            tasks.splice(index,1);
            localStorage.setItem("tasks",JSON.stringify(tasks));
            displaytask();
        }

        li.appendChild(deletebtn);
        tasklist.appendChild(li);

    });
}

