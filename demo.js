
function loadTodos() {
    const todos = JSON.parse(localStorage.getItem("todos")) || {"todoList":[]};
    console.log(todos);

    return todos;
}

/// any input and store the local storage 

function addtodoLocalStorage(todotext)
{
 const todos=loadTodos();
  todos.todoList.push(todotext);
  localStorage.setItem("todos",JSON.stringify(todos));
    
}
// it appends the text in htlm 
function appendTodoInhtml(todotext)
{
     const Todolist=document.getElementById("todolist");
     const todo=document.createElement("li")
     todo.textContent=todotext;
     Todolist.appendChild(todo);

}


document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById("todoinput");
    console.log(todoInput);

    const submitbutton=document.getElementById("btodo")
   // console.log(submitbutton)

   const Todolist=document.getElementById("todolist");

   // add event listener
   submitbutton.addEventListener("click",(event)=>{
     
       const todotext=todoInput.value;

       if(todotext=='')
       {
        alert("please wtite somthing here ")
       }
       else{
           addtodoLocalStorage(todotext);
           appendTodoInhtml(todotext);
           todoInput.value=''
       }
   })

    todoInput.addEventListener("change", (event) => {
       // console.log("something changed",event.target.value);
       const todotext=event.target.value;
       event.target.value=todotext.trim();

       console.log(event.target.value)
    });

   const todos= loadTodos();
   todos.todoList.forEach(todo=>{
    const newTodoItem=document.createElement("li");
        newTodoItem.textContent=todo;
        Todolist.appendChild(newTodoItem);
   })
});










