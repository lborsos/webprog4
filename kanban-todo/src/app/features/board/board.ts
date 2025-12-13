import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../../services/tasks.service';
import { TitleFilterPipe } from '../../shared/title-filter-pipe';
import { PriorityBadgeDirective } from '../../shared/priority-badge';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [NgFor, FormsModule, TitleFilterPipe, PriorityBadgeDirective],
  templateUrl: './board.html',
  styleUrls: ['./board.css'],
})
export class BoardComponent {
  search = '';

  constructor(public tasksService: TasksService) {}

  get todoTasks() {
    return this.tasksService.getAll().filter(t => t.status === 'todo');
  }

  get inProgressTasks() {
    return this.tasksService.getAll().filter(t => t.status === 'in-progress');
  }

  get doneTasks() {
    return this.tasksService.getAll().filter(t => t.status === 'done');
  }
  toTodo(id: number) {
  this.tasksService.updateStatus(id, 'todo');
}

toDone(id: number) {
  this.tasksService.updateStatus(id, 'done');
}

toInProgress(id: number) {
  this.tasksService.updateStatus(id, 'in-progress');
}

deleteTask(id: number) {
  this.tasksService.delete(id);
}

}
