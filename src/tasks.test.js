import { describe, expect, it } from 'vitest';
import { addTask, countLeft, removeTask, toggleTask } from './tasks.js';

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
});
