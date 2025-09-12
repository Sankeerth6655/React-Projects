import { useState } from "react";
function Todolist(){
    var [todos,setTodos]=useState([])
    var [input,setInput]=useState("")
    function display(){
        if(input.trim()!==""){
            setTodos([...todos,input]);
            setInput("");
        }
    }
    function dlt(index){
        setTodos(todos.toSpliced(index,1))
    }
    return(
        <>
            <input type="text" style={{margin:'10px'}} id="ipt" onChange={e=>setInput(e.target.value)} value={input}/>
            <button onClick={()=>{display()}}>Add</button>
            <ul id="todosList">
                {
                    todos.map((data,index)=>{
                         return (<li style={{listStyle:'none', border:'1px solid lightgray', borderRadius:'4px', width:'20%', backgroundColor:'lightcoral', marginBottom:'7px', padding:'5px',display:'flex',justifyContent:'space-between'}}>{data} <button style={{borderRadius:'5px', backgroundColor:'gray',color:'white'}} onClick={()=>dlt(index)}>Delete</button></li>)
                })
                }
            </ul>
        </>
    );
}
export default Todolist;