import { Component, inject, input, output, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minDate, minLength, required } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideChevronUp, lucideX } from '@ng-icons/lucide';
import { firstValueFrom } from 'rxjs';
import { DatePicker } from '../../../../components/global/date-picker/date-picker';
import { UserSelection } from '../../../../components/global/user-selection/user-selection';
import { SpaceMemberWithDetails } from '../../../../models/space';
import { TaskFormModel, TaskRequest, TaskResponse } from '../../../../models/task';
import { TaskService } from '../../../../service/task/task.service';
import { toDateOnly } from '../../../../utils/date';
import { getHttpErrorMessage } from '../../../../utils/http-errors';

@Component({
  imports: [NgIcon, FormField, FormRoot, DatePicker, UserSelection],
  providers: [provideIcons({ lucideX, lucideChevronDown, lucideChevronUp })],
  selector: 'app-create-task',
  templateUrl: './create-task.html',
})
export class CreateTask {
  private readonly taskService = inject(TaskService);
  readonly spaceMembers = input.required<SpaceMemberWithDetails[]>();

  readonly columnId = input.required<string>();
  readonly created = output<TaskResponse>();

  protected readonly showModal = signal(false);
  protected readonly showAdvancedProps = signal(false);

  open() {
    this.showModal.set(true);
  }

  protected close() {
    this.showModal.set(false);
    this.showAdvancedProps.set(false);
    this.formError.set(null);
    this.form().reset(this.createInitialModel());
  }

  protected toggleShowAdvancedProps() {
    this.showAdvancedProps.update((v) => !v);
  }

  private createInitialModel(): TaskFormModel {
    return { title: '', description: '', dueDate: null, assignedUserIds: [] };
  }

  protected readonly formError = signal<string | null>(null);
  private readonly formModel = signal<TaskFormModel>(this.createInitialModel());

  protected form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.title, { message: 'Title is required' });
      minLength(schemaPath.title, 4, { message: 'Task title must be at least 4 chars.' });
      maxLength(schemaPath.title, 30, { message: 'Task title must be under 30 chars.' });

      maxLength(schemaPath.description, 500, { message: 'Task description must be under 500 chars.' });

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      minDate(schemaPath.dueDate, today, { message: 'Due date cannot be in the past.'});
    },
    {
      submission: {
        action: async () => {
          this.formError.set(null);

          try {
            const columnId = this.columnId();
            const model = this.formModel();

            const taskRequest: TaskRequest = {
              ...model,
              dueDate: toDateOnly(model.dueDate),
            };

            const created = await firstValueFrom(this.taskService.createTask(columnId, taskRequest));

            this.created.emit(created);
            this.close();
          } catch (error) {
            this.formError.set(getHttpErrorMessage(error, 'You do not have permission to create tasks here.'));
          }
        }
      }
    }
  );
}
