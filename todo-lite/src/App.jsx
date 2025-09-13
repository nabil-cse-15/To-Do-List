
import { useState } from 'react';
import './App.css'

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };
  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const clearTask = () => {
    setTasks([])
  };


  return (
    <div>
      <h1>Todo List Lite</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button className='add' onClick={addTask}>Add</button>
      <button className='clear' onClick={clearTask}>Clear</button>
      <ul>
        {tasks.map((t, index) => (
          <li key={index} onClick={() => removeTask(index)} style={{ cursor: "pointer" }}>
            {t}
          </li>
        ))}
      </ul>
    </div >
  );
}

export default App
