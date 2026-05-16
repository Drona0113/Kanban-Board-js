const todo=document.querySelector("#todo");
const progress=document.querySelector("#progress");
const done=document.querySelector('#done');
let dragElement=null;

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
        console.log("dropped" ,dragElement,column);

        column.appendChild(dragElement);
        column.classList.remove('hover-over');

        [todo,progress,done].forEach(col=>{
            const tasks=col.querySelectorAll(".task");
            const count=col.querySelector('.right');

            count.innerText=tasks.length;
        })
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



toggleModelButton.addEventListener('click',()=>{
    modal.classList.toggle('active');
})

modalBg.addEventListener('click',()=>{
    modal.classList.remove('active');
})

addTaskButton.addEventListener('click',()=>{
    const taskTitle=document.querySelector('#task-title-input').value;
    const taskDesc=document.querySelector('#task-desc-input').value;

    const div=document.createElement('div');
    div.classList.add('task');

    div.setAttribute('draggable',"true");
    div.innerHTML=`
                    <h2>${taskTitle}</h2>
                    <p>${taskDesc}</p>
                    <button>Delete</button>`
    
    todo.appendChild(div);
    div.addEventListener("drag",()=>{
        dragElement=div;
    })
    modal.classList.remove('active');
})





