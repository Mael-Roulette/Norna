import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { firstValueFrom } from 'rxjs';
import { BoardColumnRequest, BoardColumnResponse } from '../../../../models/column';
import { ColumnService } from '../../../../service/column/column.service';
import { getHttpErrorMessage } from '../../../../utils/http-errors';

@Component({
  imports: [FormRoot, FormField,  NgIcon],
  providers: [provideIcons({ lucideX })],
  selector: 'app-create-column',
  templateUrl: './create-column.html',
})
export class CreateColumn {
  private columnService = inject(ColumnService);

  readonly boardId = input<string | null>(null);
  readonly columns = input<BoardColumnResponse[]>([]);
  created = output<void>();

  private readonly nextPosition = computed(() => {
    const cols = this.columns();
    return cols.length === 0 ? 0 : Math.max(...cols.map((c) => c.position)) + 1;
  });

  protected readonly showModal = signal(false);
  open() {
    this.showModal.set(true);
  }

  protected close() {
    this.showModal.set(false);
  }

  private readonly INITIAL_MODEL = { name: '', position: 0 }
  formError = signal<string | null>(null);
  formModel = signal({...this.INITIAL_MODEL});

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.name, { message: 'Name is required' });
      minLength(schemaPath.name, 4, { message: 'Column name must be at least 4 chars.' });
      maxLength(schemaPath.name, 20, { message: 'Column name must be under 20 chars.' });
    },
    {
      submission: {
        action: async (form) => {
          try {
            const boardId = this.boardId();
            if (!boardId) {
              this.formError.set('Cannot determine the current board.');
              return;
            }

            const columnRequest: BoardColumnRequest = {
              name: this.formModel().name,
              position: this.nextPosition(),
            };

            await firstValueFrom(this.columnService.createColumn(boardId, columnRequest));
            this.created.emit()

            form().reset({...this.INITIAL_MODEL});

            this.close();
          } catch (error: unknown) {
            this.formError.set(getHttpErrorMessage(error, "You do not have permission to create column here."))
          }
        },
      },
    },
  );
}
