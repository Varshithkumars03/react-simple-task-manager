import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    const storedTasks = localStorage.getItem("tasks");

    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }

  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {

    if (taskInput.trim() === "") return;

    const newTask = {
      text: taskInput,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");

  };

  const completeTask = (index) => {

    const updatedTasks = [...tasks];
    updatedTasks[index].completed = true;
    setTasks(updatedTasks);

  };

  const undoTask = (index) => {

    const updatedTasks = [...tasks];
    updatedTasks[index].completed = false;
    setTasks(updatedTasks);

  };

  const deleteTask = (index) => {

    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);

  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (

    <div className="page">

      <div className="card">

        <h1>Task Manager</h1>

        <div className="input-section">

          <input
            type="text"
            placeholder="Enter new task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />

          <button className="add-btn" onClick={addTask}>
            Add
          </button>

        </div>

        <div className="stats">

          <span>Total: {tasks.length}</span>
          <span>Completed: {completedCount}</span>

        </div>

        <ul className="task-list">

          {tasks.map((task, index) => (

            <li key={index} className={task.completed ? "done" : ""}>

              <span>{task.text}</span>

              <div className="buttons">

                {!task.completed && (
                  <button
                    className="complete-btn"
                    onClick={() => completeTask(index)}
                  >
                    Complete
                  </button>
                )}

                {task.completed && (
                  <button
                    className="undo-btn"
                    onClick={() => undoTask(index)}
                  >
                    Undo
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>

              </div>

            </li>

          ))}

        </ul>

      </div>

    </div>

  );
}

export default App;