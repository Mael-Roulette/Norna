import { Component, computed, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCalendar, lucideCheck, lucideX } from '@ng-icons/lucide';
import { phosphorTextAlignLeftBold } from '@ng-icons/phosphor-icons/bold';
import { TaskResponse } from '../../../../models/task';
import { fromDateOnly } from '../../../../utils/date';

const MAX_AVATARS = 3;

@Component({
  imports: [NgIcon],
  providers: [
    provideIcons({ phosphorTextAlignLeftBold, lucideCheck, lucideX, lucideCalendar }),
  ],
  selector: 'app-task-card',
  templateUrl: './task-card.html',
})
export class TaskCard {
  readonly task = input.required<TaskResponse>();
  opened = output<TaskResponse>();

  private readonly dueDate = computed(() => fromDateOnly(this.task().dueDate));

  protected readonly formattedDueDate = computed(() => this.dueDate()?.toLocaleDateString() ?? '');

  protected readonly isOverdue = computed(() => {
    const date = this.dueDate();
    if (!date || this.task().completed) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  });

  protected readonly visibleUsers = computed(() => this.task().assignedUsers?.slice(0, MAX_AVATARS) ?? []);

  protected readonly extraUsers = computed(() =>
    Math.max(0, (this.task().assignedUsers?.length ?? 0) - MAX_AVATARS)
  );
}