import { DatePipe } from '@angular/common';
import { Component, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { TaskResponse } from '../../../../models/task';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX, lucideUsers, lucideCalendar } from '@ng-icons/lucide';
import { fluentDelete } from '@ng-icons/fluent-ui';
import { TaskService } from '../../../../service/task/task.service';
import { firstValueFrom } from 'rxjs';
import { getHttpErrorMessage } from '../../../../utils/http-errors';

@Component({
  imports: [DatePipe, NgIcon],
  providers: [provideIcons({lucideX, lucideUsers, lucideCalendar, fluentDelete})],
  selector: 'app-task-modal',
  styleUrl: './task-modal.css',
  templateUrl: './task-modal.html',
})
export class TaskModal {
  private readonly taskService = inject(TaskService);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly task = signal<TaskResponse | null>(null);

  readonly deleted = output<string>();
  protected readonly error = signal<string | null>(null);

  open(task: TaskResponse) {
    this.task.set(task);
    this.dialog().nativeElement.showModal();
  }

  close() {
    this.dialog().nativeElement.close();
  }

  protected async deleteTask() {
    const task = this.task();
    if (!task) return;

    this.error.set(null);
    try {
      await firstValueFrom(this.taskService.deleteTask(task.id));
      this.deleted.emit(task.id);
      this.close();
    } catch (e) {
      this.error.set(getHttpErrorMessage(e, 'You do not have permission to delete this task.'));
    }
  }
}