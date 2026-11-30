import { useState, useEffect } from "react";

function TaskForm({createTask}) {
  const [title, setTitle] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    // const newTask = {
    //     title,
    //     id: 4,
    //     description: 'nuevo'
    // }
    // //console.log(newTask)
    // createTask(newTask)
    createTask(title);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Escribe tu tarea"
        onChange={(e) => setTitle(e.target.value)}
      ></input>

      <button>Guardar</button>
    </form>
  );
}

export default TaskForm;
