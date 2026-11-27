import { useState } from "react";

const initialTasks = [
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Practice Node.js", completed: true },
  { id: 3, title: "Prepare for interview", completed: false }
];

export default function MyComponent() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");

  // Derived data — no separate search state needed
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  function addTask() {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      completed: false
    };

    setTasks(prev => [...prev, newTask]);
    setTitle("");
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  function toggleCompletion(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <div>
      <h1>Task Manager</h1>

      {/* Add task */}
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Task title"
      />

      <button onClick={addTask}>Add Task</button>

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search tasks..."
      />

      {/* Render filtered tasks */}
      {filteredTasks.map(task => (
        <div key={task.id}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none"
            }}
          >
            {task.title}
          </span>

          <button onClick={() => toggleCompletion(task.id)}>
            Toggle
          </button>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}

      {filteredTasks.length === 0 && <p>No tasks found.</p>}
    </div>
  );
}