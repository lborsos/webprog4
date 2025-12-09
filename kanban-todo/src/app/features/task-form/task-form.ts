import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css'],
})
export class TaskFormComponent {
  title = '';
  priority: 'low' | 'medium' | 'high' = 'medium';

  constructor(private tasksService: TasksService) {}

  addTask() {
    if (!this.title.trim()) return;

    this.tasksService.add({
      id: Date.now(),
      title: this.title,
      description: '',
      status: 'todo',
      priority: this.priority,
      createdAt: new Date().toISOString()
    });

    this.title = '';
  }
}
