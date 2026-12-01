// import TaskContext from '../context/TaskContext'
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskCard({ task}) {

  const {deleteTask} = useContext(TaskContext)
  // const valor = useContext(TaskContext)
  // console.log(valor)

  return (
    // <TaskContext>
      <div>
        <h1>{task.title}</h1>
        <p>{task.description}</p>
        <button onClick={() => deleteTask(task.id)}>Eliminar Tarea</button>
      </div>
    // </TaskContext>
  );
}

export default TaskCard;
