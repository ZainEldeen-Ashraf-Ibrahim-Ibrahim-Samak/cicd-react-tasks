// Pure functions: easy to test inside the pipeline
export function addTask(tasks, title) {
  const clean = title.trim();
  if (!clean) return tasks;
  const id = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  return [...tasks, { id, title: clean, done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function countLeft(tasks) {
  return tasks.filter((task) => !task.done).length;
}

// Rename a task; an empty title keeps the old one
export function editTask(tasks, id, title) {
  const clean = title.trim();
  if (!clean) return tasks;
  return tasks.map((task) => (task.id === id ? { ...task, title: clean } : task));
}

// filter is 'all', 'active' or 'done'
export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.done);
  if (filter === 'done') return tasks.filter((task) => task.done);
  return tasks;
}

export function clearDone(tasks) {
  return tasks.filter((task) => !task.done);
}

// Percentage of finished tasks, 0 to 100
export function progress(tasks) {
  if (tasks.length === 0) return 0;
  return Math.round(((tasks.length - countLeft(tasks)) / tasks.length) * 100);
}
