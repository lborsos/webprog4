import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task';

@Pipe({
  name: 'titleFilter',
  standalone: true,
})
export class TitleFilterPipe implements PipeTransform {
  transform(tasks: Task[], search: string): Task[] {
    if (!tasks) return [];
    if (!search) return tasks;

    const term = search.toLowerCase();
    return tasks.filter(task =>
      task.title.toLowerCase().includes(term)
    );
  }
}
