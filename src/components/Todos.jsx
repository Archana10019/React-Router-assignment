import {useEffect,useState} from "react";

const Todos=()=>{
    const[todos,setTodos]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then((Response)=>Response.json())
        .then((data)=>setTodos(data.slice(0,10)));
    },[]);
    return(
        <div className="todos-container">
            {todos.map((todo)=>(
                <div className="todo-card" key={todo.id}>
                    <h3>{todo.title}</h3>
                    <p>
                        status:{""}
                        <strong>
                            {todo.completed ? "Completed" : "not Completed"}
                        </strong>
                    </p>
                </div>  
            ))}

        </div>
    )
}
export default Todos;