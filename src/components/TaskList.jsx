import TaskCard from '../components/TaskCard'
import { useContext, useEffect } from 'react'
import { TaskContext } from '../context/TaskContext'

function TaskList() {
    const {tasks} = useContext(TaskContext)
    if (tasks.length===0){
        return <h1>No hay tareas aun</h1>
    }
  return( <div>
    {
        tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
            )
        )
    }</div>  
   )
}

export default TaskList