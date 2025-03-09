let currentColumn = '';

// to open
function openModal(columnId){
    currentColumn = columnId;
    const model = document.getElementById("taskModel");
    model.style.display = "flex";
    document.getElementById("overlay").style.display = "block";
}

// to close
function closeModel(){
    document.getElementById("taskModel").style.display = "none";
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("overlay").style.display = "none";

}

// add task
function addTask(){
    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;
    const priority = document.getElementById("taskPriority").value;
    const dueDate = document.getElementById("taskDueDate").value;

    if(!title || !description){
        alert("Please fill all the fields");
        return;
    }

    // format time like "1hr ago"
    const createdAt = new Date().getTime();



    // color based on priority
    let priorityColor = "";
    if(priority === "Urgent") priorityColor = "#f87171";  // Red
    else if(priority === "Medium") priorityColor = "#fbbf24";  // Orange
    else if(priority === "Low") priorityColor = "#34d399";  // Green

    // console.log(`Priority: ${priority}, Color: ${priorityColor}`);


    // unique id for task
    const taskId = "task-"+createdAt;

    // create new task card
    const taskCard = document.createElement("div");
    taskCard.className = "task-card";
    taskCard.setAttribute("draggable", true);

    taskCard.setAttribute("data-id", taskId); // Unique ID to update time later

    taskCard.innerHTML = `
        <h4>${title}</h4>
        <p>${description}</p>
        <div class="task-footer">
            <span class="priority-tag" 
                    style="background-color: ${priorityColor};">
                    ${priority}</span>
            <span class="due-date">
                <i class="fas fa-clock"></i> 
                ${dueDate}</span>
            <span class="time-ago"
                data-time="${createdAt}">
                ${timeSince(createdAt)}</span>
        </div>
        <div class="task-actions">
            <button class="delete-btn">Delete</button>
        </div>
    `;

    //append tast to selected column
    document.getElementById(currentColumn).appendChild(taskCard);

    // remove empty task messag
    const emptyMsg = document.querySelector(`#${currentColumn} .empty-msg`);
    if(emptyMsg){
        emptyMsg.remove();
    }

    taskCard.addEventListener("dragstart", dragStart);
    
    // Add event listener to delete button
    taskCard.querySelector(".delete-btn").addEventListener("click", function () {
    taskCard.remove();
    checkEmptyColumn(); // Check if column is empty after deletion
});

    //colse model
    closeModel();
}
// function to update timago
function updateTimeAgo(){
    const timeElements = document.querySelectorAll(".time-ago");
    timeElements.forEach(el => {
        const createdAt = el.getAttribute("data-time");
        if(createdAt){
            el.textContent = timeSince(parseInt(createdAt));
        }
    });
}
setInterval(updateTimeAgo, 60000); // Update every minute

function timeSince(timestamp){
    const now = new Date().getTime();
    const seconds = Math.floor((now-timestamp)/1000);

    if(seconds<60) return "Just now!";
    
    const minutes = Math.floor(seconds/60);
    if(minutes<60) return minutes + " min ago";

    const hours = Math.floor(minutes/60);
    if(hours<24) return hours + " hr ago";

    const days = Math.floor(hours/24);
    if(days<=30) return days + " days ago";
}


// Close modal when clicking outside

// window.addEventListener("click", function(event) {
//     const modal = document.getElementById("modal");
//     if (event.target === modal) {
//         closeModal();
//     }
// });

window.onclick = (event) => {
    const model = document.getElementById("taskModel");
    if(event.target === model) {
        closeModel();
    }
}

// Drag and Drop
function dragStart(event){
    event.dataTransfer.setData("text/plain", event.target.outerHTML);

    setTimeout(() => event.target.remove(), 0); // Delay to prevent disappearance
}

function allowDrop(event){
    event.preventDefault();

    // for highlighting the drop area
    const taskList = event.target.closest('.task-list');
    if(taskList) taskList.classList.add('dragover');
}

function drop(event, columnId){
    event.preventDefault();
    const data = event.dataTransfer.getData("text/plain");
    const column = document.getElementById(columnId);

    
    //If the column is empty, remove the "empty-msg" text
    const emptyMsg = column.querySelector(".empty-msg");
        if(emptyMsg){ 
            emptyMsg.remove();
        }

    // column.innerHTML += data; /// to add the task card to the column

    const tempContainer = document.createElement("div");
    tempContainer.innerHTML = data;
    const task_Card = tempContainer.firstElementChild;
    column.appendChild(task_Card);

    // reassign event listener to the newly dropped card
    const taskCards = document.querySelectorAll(".task-card");
    taskCards.forEach(card => {
        card.addEventListener("dragstart", dragStart);
    });

    //check the colum is emoty or not
    checkEmptyColumn();
    updateTimeAgo();
    // Remove drag highlight effect
    // const taskList = event.target.closest('.task-list');
    // if(taskList) taskList.classList.remove('dragover');
    document.querySelectorAll(".task-list").forEach( list => {
        list.classList.remove("dragover");
    })

    const taskCard = document.querySelector(".task-card");
    taskCard.querySelector(".delete-btn").addEventListener("click", function () {
        taskCard.remove();
        checkEmptyColumn();
    });
}

function dragLeave(event){
    const taskList = event.target.closest('.task-list');
    if(taskList) taskList.classList.remove('dragover');
}

function checkEmptyColumn(){
    const columns = document.querySelectorAll(".task-list");

    columns.forEach( column => {
        // If column is empty, show the empty message again
        if(column.children.length === 0){
            column.innerHTML = `<p class="empty-msg">No tasks here yet</p>`;
        }
    })
}
