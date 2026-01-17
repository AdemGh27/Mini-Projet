import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import Filters from "./Filters";
import TaskList from "./TaskList";
import "./App.css";
function App() {
 const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
  const [filter, setFilter] = useState("all");

  // charger depuis localStorage
 

  // sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

const addTask = (text) => {
  setTasks((prevTasks) => [
    ...prevTasks,
    {
      id: Date.now(),
      text,
      completed: false,
    },
  ]);
};

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remaining = tasks.filter((task) => !task.completed).length;

  return (
    <div style={{ width: "400px", margin: "40px auto", fontFamily: "Arial" }}>
      <h2>To-Do List</h2>

      <TaskForm addTask={addTask} />
      <Filters setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

      <p>Tâches restantes : {remaining}</p>
    </div>
  );
}

export default App;