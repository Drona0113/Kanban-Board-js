let tasksData={}


const todo=document.querySelector("#todo");
const progress=document.querySelector("#progress");
const done=document.querySelector('#done');
let dragElement=null;

const columns=[todo,progress,done];

function addTask(title,desc,column){
    const div =document.createElement('div');
    div.classList.add('task');
    div.setAttribute("draggable","true");
    div.innerHTML=`
    <h2>${title}</h2>
    <p>${desc}</p>
    <button>Delete</button>
    `

    column.appendChild(div);


    div.addEventListener('drag',(e)=>{
        dragElement=div;
    })

    const deleteButton=div.querySelector('button');
    deleteButton.addEventListener("click",()=>{
        div.remove();
        updateTaskCount();
    })

    return div;
}

function updateTaskCount(){
    columns.forEach(col=>{
        const tasks=col.querySelectorAll('.task');
        const count = col.querySelector('.right');

        tasksData[col.id]=Array.from(tasks).map(t=>{
            return {
                title:t.querySelector('h2').innerText,
                desc:t.querySelector('p').innerText
            }
         })

         localStorage.setItem('tasks',JSON.stringify(tasksData))
        //console.log(tasksData);
        count.innerText=tasks.length;
    })

}


if(localStorage.getItem('tasks')){
    const data=JSON.parse(localStorage.getItem('tasks'));

    //console.log(data);
    for(const col in data){
        //console.log(col,data[col]);
        const column=document.querySelector(`#${col}`);

        data[col].forEach(task=>{
           addTask(task.title,task.desc,column)
        })

    }
    updateTaskCount();
}

const tasks=document.querySelectorAll('.task');


tasks.forEach((task)=>{
    task.addEventListener('drag',(e)=>{
       // console.log("dragging",e);
        dragElement=task;
    })
})

function addDragEventOnColumn(column){
    column.addEventListener('dragenter',(e)=>{
        e.preventDefault();
        column.classList.add('hover-over');
    })

    column.addEventListener('dragleave',(e)=>{
        e.preventDefault();
        column.classList.remove('hover-over')
    })

    column.addEventListener('dragover',(e)=>{
        e.preventDefault();
    })
    column.addEventListener('drop',(e)=>{
        e.preventDefault();
        //console.log("dropped" ,dragElement,column);

        column.appendChild(dragElement);
        column.classList.remove('hover-over');
        updateTaskCount();
    })
}

addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);
/*
progress.addEventListener("dragenter",function(e){
    //console.log(e);

    this.classList.add("hover-over")
})

progress.addEventListener('dragleave',function(){
    this.classList.remove('hover-over');
})

todo.addEventListener('dragenter',function(){
    this.classList.add('hover-over');
})

todo.addEventListener('dragleave',function(e){
    this.classList.remove('hover-over');
})

done.addEventListener('dragenter',function(e){
    this.classList.add('hover-over');
});
done.addEventListener('dragleave',function(e){
    this.classList.remove('hover-over');
});
*/


//Modal related logic

const toggleModelButton=document.querySelector('#toggle-modal');
const modalBg=document.querySelector('.modal .bg');
const modal=document.querySelector('.modal');
const addTaskButton=document.querySelector('#add-new-task');
const cancelTaskButton=document.querySelector('#cancel-new-task');
const taskTitleInput=document.querySelector('#task-title-input');
const taskDescInput=document.querySelector('#task-desc-input');

function clearTaskInputs(){
    taskTitleInput.value = '';
    taskDescInput.value = '';
}

function openModal(){
    clearTaskInputs();
    modal.classList.add('active');
}

function closeModal(){
    modal.classList.remove('active');
    clearTaskInputs();
}

toggleModelButton.addEventListener('click', openModal);

modalBg.addEventListener('click', closeModal);

cancelTaskButton.addEventListener('click', closeModal);

addTaskButton.addEventListener('click',()=>{
    const taskTitle=taskTitleInput.value.trim();
    const taskDesc=taskDescInput.value.trim();

    if (!taskTitle && !taskDesc) {
        return;
    }

    addTask(taskTitle,taskDesc,todo);
    updateTaskCount();
    closeModal();
})





