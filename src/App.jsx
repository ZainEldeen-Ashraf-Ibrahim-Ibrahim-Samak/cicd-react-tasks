import { useState } from 'react';
import { addTask, countLeft, removeTask, toggleTask } from './tasks.js';

// Filled by the workflow at build time, so the live page shows which run deployed it
const build = {
  env: import.meta.env.VITE_APP_ENV || 'local',
  sha: (import.meta.env.VITE_COMMIT_SHA || 'dev').slice(0, 7),
  run: import.meta.env.VITE_RUN_NUMBER || '0',
};

export default function App() {
  const [tasks, setTasks] = useState([{ id: 1, title: 'Push to GitHub', done: false }]);
  const [title, setTitle] = useState('');

  function submit(event) {
    event.preventDefault();
    setTasks(addTask(tasks, title));
    setTitle('');
  }

  return (
    <main>
      <h1>CI/CD Tasks</h1>
      <form onSubmit={submit}>
        <input aria-label="New task" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label className={task.done ? 'done' : ''}>
              <input type="checkbox" checked={task.done} onChange={() => setTasks(toggleTask(tasks, task.id))} />
              {task.title}
            </label>
            <button type="button" onClick={() => setTasks(removeTask(tasks, task.id))}>Delete</button>
          </li>
        ))}
      </ul>
      <p>{countLeft(tasks)} task(s) left</p>
      <footer>
        Environment: {build.env} | Commit: {build.sha} | Run: #{build.run}
      </footer>
    </main>
  );
}
