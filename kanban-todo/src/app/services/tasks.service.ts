import { Injectable } from '@angular/core';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private tasks: Task[] = [];

  getAll(): Task[] {
    return this.tasks;
  }

  add(task: Task): void {
    this.tasks.push(task);
  }
  updateStatus(id: number, status: 'todo' | 'in-progress' | 'done'): void {
  const t = this.tasks.find(x => x.id === id);
  if (!t) return;
  t.status = status;
}

}

