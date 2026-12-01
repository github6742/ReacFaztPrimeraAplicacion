import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
// import { useState, useEffect } from "react";

function App() {
  return (
    <>
      {/* <TaskForm createTask={createTask} />
      <TaskList tasks={tasks} deleteTask={deleteTask} /> */}
      <TaskForm />
      <TaskList />
    </>
  );
}

export default App;
