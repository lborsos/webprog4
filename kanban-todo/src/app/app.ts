import { Component } from '@angular/core';
import { BoardComponent } from './features/board/board';
import { TaskFormComponent } from './features/task-form/task-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BoardComponent, TaskFormComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {}
