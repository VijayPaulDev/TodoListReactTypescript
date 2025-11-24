import { type ChangeEvent, type FC } from 'react';
import { useState } from 'react'
import './App.css'
import { type ITask } from './interfaces/interface.tsx';
import TodoTask from './interfaces/TodoTask.tsx';

const App: FC = () => {
  const [task, setTask] = useState<string>("");
  const [deadline, setDeadline] = useState<number>(0);
  const [addtask, setAddtask] = useState<ITask[]>([]);

  const handleTask = (event: ChangeEvent<HTMLInputElement>): void =>{
    if(event.target.name === "task")
      {
        setTask(event.target.value);
      }
      else{
        setDeadline(Number(event.target.value));
      }
  };
  const mapTask = (): void => {
      const newTask = {taskName: task, deadline: deadline};
      setAddtask([...addtask, newTask]);
      setTask("");
      setDeadline(0);
  }
  const completeTask = (taskNameToDelete: string): void =>
  {
    setAddtask(addtask.filter((task) => {
        return (task.taskName != taskNameToDelete)
    }))
  }
  return (
    <div className= 'container'>
      <div className='title'>
        <h1>TodoList</h1>
        <div className='inputContainer'>
          <div className='inputtext'>
          <input type= "text" placeholder='enter task' name= 'task' onChange={handleTask} value={task}></input>
          <input type= "number" placeholder='enter deadline' name= 'deadline' onChange={handleTask} value={deadline}></input>
          </div>
        <button onClick={mapTask}>Add Task</button>
        </div>
      </div>
        <div className='tasklist'>
          {addtask.map((task: ITask, key: number)=>{
            return <TodoTask key={key} task={task} completeTask={completeTask}/>;
         })}
        </div>
     </div>
  )
}

export default App
