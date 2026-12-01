import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { createTask } = useContext(TaskContext);

  // const valor = useContext(TaskContext)
  // console.log("Desde TaskForm: " + valor)

  const handleSubmit = (e) => {
    e.preventDefault();
    // const newTask = {
    //     title,
    //     id: 4,
    //     description: 'nuevo'
    // }
    // //console.log(newTask)
    // createTask(newTask)
    createTask({ title, description });
    setDescription("");
    setTitle("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Escribe tu tarea"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        autoFocus
      />
      <textarea
        placeholder="Escribe la descripcion de la tarea"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
      ></textarea>
      <button>Guardar</button>
    </form>
  );
}

export default TaskForm;
