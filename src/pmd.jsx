import { useEffect, useRef, useState } from "react"

function MyComponent(){

    const pomodoro=25*60*1000  //25 min
    const short_break=5*60*1000  //5min
    const long_break=10*60*1000  //10min

    const [task,setTask]=useState([])  //for the task list
    const [newTask,setnewTask]=useState("") //for the new tasks
    const[inputInvisible,setInputInvisible]=useState(false)
    const [isRunning,setisRunning]=useState(false)  //to check whether the timer is running
    const[timePassed,settimePassed]=useState(pomodoro)  //to keep track of the time passed
    const[mode,setMode]=useState("pomodoro")  //"pomodoro" | "short" | "long"
    const startRef=useRef(0)  //to keep track of the starting time
    const intervalIdRef=useRef(0)  //contains the id of the interval
    

    useEffect(()=>{ //needed to run the timer
        if(isRunning){ //if it is true
            intervalIdRef.current=setInterval(() => {
                 settimePassed((prev)=>{
                    if (prev<=1000){  //if prev is less than or equal to 1 sec
                        clearInterval(intervalIdRef.current); //make the time zero
                        setisRunning(false) 
                    }
                    return prev-1000  //else one sec will decrease from 'prev'
                 })
                
            }, 1000); //it will update 'settimePassed' every second
        }

        return()=>{  //clean up function:reset or stop won't work without the clean up function
            clearInterval(intervalIdRef.current)
        }
    },[isRunning])  //dependency array,the hook will only function if the dependency array is true


    useEffect(() => { //for the color change when the mode changes
  if (mode === "pomodoro") {
    document.body.style.backgroundColor = "#a23e3eff"; // red
  } else if (mode === "short") {
    document.body.style.backgroundColor = "#2f6f31ff"; // green
  } else if (mode === "long") {
    document.body.style.backgroundColor = "#346893ff"; // blue
  }
}, [mode]);



    function handleInputChange(event){ //updates the state when the user types in the input field
        setnewTask(event.target.value)
    }

    function showInputForm(){  //to show the task input form when the 'add' button is clicked
        setInputInvisible(true)
    }

    function startTime(){  //to start the timer
        setisRunning(true)
        startRef.current=Date.now()-timePassed
    }

    function stopTime(){  //to stop the timer
        setisRunning(false)

    }

    function AddTask(){  //to add new tasks to the list
        if(newTask!==""){
            setTask([...task,newTask])  //using state operator to add new tasks to the list
            setnewTask("")  //to keep the input empty after adding the new task
        }
        setInputInvisible(!inputInvisible)  //toggle visibilty   

    }


    function DeleteTask(index){ //to delete tasks
        const updatedTask=task.filter((task,i)=>i!==index);
        setTask(updatedTask)

    }

    function resetTimer(duration,newMode){  //to change the modes
        setisRunning(false)
        setMode(newMode)
        settimePassed(duration)
    }

    function formatTime(){ //to show time
        let mins=Math.floor(timePassed/(1000*60))
        let secs=Math.floor((timePassed/1000)%60)

        //padding a zero before the min,sec and milisec
        mins=String(mins).padStart(2,"0")  
        secs=String(secs).padStart(2,"0")


        return `${mins}:${secs}`;

    }

    return(
        <div className="pomodoro">
            <div className="nav">
                <div className="name">Pomodoro By LunarSeeker</div>
            </div>

            <div className="progress1"></div> 

            <div className="main"> 

                <div className={`cont ${mode}`}>

                    <button onClick={()=>resetTimer(pomodoro,"pomodoro")} id="pomo">Pomodoro</button> 
                    <button onClick={()=>resetTimer(short_break,"short")} id="short">Short break</button>
                    <button onClick={()=>resetTimer(long_break,"long")} id="long">Long break</button>

                    <div className="timer">{formatTime()}</div>

                    {!isRunning? ( 
                        <button onClick={startTime} id="start">Start</button> //if the timer is not running then this line will be executed

                    ):(
                        <button onClick={stopTime} id="stop">Stop</button> //if the timer is running then this line will be executed
                    )}  

                </div>

            </div>

            <div className="tasks">
                <div className="op">
                    <div className="title">Tasks:</div>
                </div>
                
                <div className="progress2"></div> 
                
                <div className="lists">
                    {task.length > 0 &&( //rendering to make the task container disappear when there no tasks
                        <ol>
                            {task.map((task,index)=>(
                                <li key={index}>
                                    <span>{task}</span>
                                    <button id="del" onClick={()=>DeleteTask(index)}>Delete</button>

                                </li>
                            ))}

                        </ol>
                    )

                    }
                     
                </div>

                {inputInvisible?( //as inputInvisible is set to false, when 'add' button will be clicked and it'll be set to true so it'll show the input 

                    
                        <div className="inp_form">
                            <input type="text" id="inp" placeholder="Enter the task" value={newTask} onChange={handleInputChange}/>
                            <button id="save" onClick={AddTask}>Save</button>
                            <button id="cancel" onClick={()=>setInputInvisible(false)}>Cancel</button>

                        </div>
                        
                         
                    
                    

                ):(
                    <button id="add" onClick={showInputForm} >Add Tasks</button>
                )}

                 

                

            </div>

            <div className="footer"></div>
        </div>

    )

}

export default MyComponent