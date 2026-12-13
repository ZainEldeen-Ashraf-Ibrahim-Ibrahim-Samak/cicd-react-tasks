import { describe, expect, it } from 'vitest';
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

const sample = [{ id: 1, title: 'Learn CI', done: false }];

describe('tasks', () => {
  it('adds a trimmed task with the next id', () => {
    expect(addTask(sample, '  Learn CD ')[1]).toEqual({ id: 2, title: 'Learn CD', done: false });
  });

  it('ignores an empty title', () => {
    expect(addTask(sample, '   ')).toBe(sample);
  });

  it('toggles a task', () => {
    expect(toggleTask(sample, 1)[0].done).toBe(true);
  });

  it('removes a task', () => {
    expect(removeTask(sample, 1)).toEqual([]);
  });

  it('counts the unfinished tasks', () => {
    expect(countLeft(toggleTask(sample, 1))).toBe(0);
  });

  it('renames a task and ignores an empty name', () => {
    expect(editTask(sample, 1, ' Learn YAML ')[0].title).toBe('Learn YAML');
    expect(editTask(sample, 1, '  ')).toBe(sample);
  });

  it('filters by state', () => {
    const tasks = toggleTask(addTask(sample, 'Learn CD'), 1);
    expect(filterTasks(tasks, 'all')).toHaveLength(2);
    expect(filterTasks(tasks, 'active')[0].id).toBe(2);
    expect(filterTasks(tasks, 'done')[0].id).toBe(1);
  });

  it('clears the finished tasks', () => {
    expect(clearDone(toggleTask(sample, 1))).toEqual([]);
  });

  it('calculates the progress', () => {
    expect(progress([])).toBe(0);
    expect(progress(toggleTask(addTask(sample, 'Learn CD'), 1))).toBe(50);
  });
});
