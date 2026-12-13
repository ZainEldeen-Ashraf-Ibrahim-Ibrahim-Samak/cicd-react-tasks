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
