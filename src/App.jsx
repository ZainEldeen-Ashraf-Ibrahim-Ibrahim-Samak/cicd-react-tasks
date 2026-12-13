import { useEffect, useState } from 'react';
import { load, save } from './storage.js';
import {
  addTask,
  clearDone,
  countLeft,
  editTask,
  filterTasks,
  progress,
  removeTask,
  toggleTask,
} from './tasks.js';

// Filled by the workflow at build time, so the live page shows which run deployed it
const build = {
  env: import.meta.env.VITE_APP_ENV || 'local',
  sha: (import.meta.env.VITE_COMMIT_SHA || 'dev').slice(0, 7),
  run: import.meta.env.VITE_RUN_NUMBER || '0',
};

const FILTERS = ['all', 'active', 'done'];

export default function App() {
  // State: when one of these changes, React draws the page again
  const [tasks, setTasks] = useState(() => load('tasks', [{ id: 1, title: 'Push to GitHub', done: false }]));
  const [dark, setDark] = useState(() => load('dark', false));
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');

  // Effects: run after the change, here to remember it in the browser
  useEffect(() => save('tasks', tasks), [tasks]);
  useEffect(() => {
    save('dark', dark);
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  function submit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setTasks(addTask(tasks, title));
    setTitle('');
  }

  function rename(task) {
    const answer = window.prompt('New name', task.title);
    if (answer !== null) setTasks(editTask(tasks, task.id, answer));
  }

  const visible = filterTasks(tasks, filter);
  const percent = progress(tasks);

  return (
    <main>
      <header>
        <h1>CI/CD Tasks</h1>
        <button type="button" onClick={() => setDark(!dark)}>
          {dark ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <form onSubmit={submit}>
        <input aria-label="New task" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task" />
        <button type="submit" className="primary">Add</button>
      </form>

      <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ width: `${percent}%` }} />
      </div>
      <p>{percent}% done</p>

      <nav>
        {FILTERS.map((name) => (
          <button key={name} type="button" className={name === filter ? 'primary' : ''} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </nav>

      <ul>
        {visible.map((task) => (
          <li key={task.id}>
            <label className={task.done ? 'done' : ''}>
              <input type="checkbox" checked={task.done} onChange={() => setTasks(toggleTask(tasks, task.id))} />
              {task.title}
            </label>
            <span>
              <button type="button" onClick={() => rename(task)}>Edit</button>
              <button type="button" className="danger" onClick={() => setTasks(removeTask(tasks, task.id))}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="empty">No tasks here</p>}

      <div className="bar">
        <span>{countLeft(tasks)} task(s) left</span>
        <button type="button" onClick={() => setTasks(clearDone(tasks))}>Clear done</button>
      </div>

      <footer>
        Environment: {build.env} | Commit: {build.sha} | Run: #{build.run}
      </footer>
    </main>
  );
}
