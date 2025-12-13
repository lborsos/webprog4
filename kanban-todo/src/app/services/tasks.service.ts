// import { Injectable } from '@angular/core';
// import { Task } from '../models/task';

// @Injectable({
//   providedIn: 'root'
// })
// export class TasksService {
//   private tasks: Task[] = [];

//   getAll(): Task[] {
//     return this.tasks;
//   }

//   add(task: Task): void {
//     this.tasks.push(task);
//   }
//   updateStatus(id: number, status: 'todo' | 'in-progress' | 'done'): void {
//   const t = this.tasks.find(x => x.id === id);
//   if (!t) return;
//   t.status = status;
// }

// }

import { Injectable } from '@angular/core';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private readonly storageKey = 'kanban_tasks';
  private tasks: Task[] = [];

  constructor() {
    const saved = localStorage.getItem(this.storageKey);
    this.tasks = saved ? JSON.parse(saved) : [];
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }

  getAll(): Task[] {
    return this.tasks;
  }

  add(task: Task): void {
    this.tasks.push(task);
    this.save();
  }

  updateStatus(id: number, status: 'todo' | 'in-progress' | 'done'): void {
    const t = this.tasks.find(x => x.id === id);
    if (!t) return;
    t.status = status;
    this.save();
  }

  delete(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }
}
