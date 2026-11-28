import { Component, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { firstValueFrom } from 'rxjs';
import { BoardService } from '../../../../service/board/board.service';
import { getHttpErrorMessage } from '../../../../utils/http-errors';

@Component({
  imports: [NgIcon, FormField, FormRoot],
  providers: [provideIcons({ lucideX })],
  selector: 'app-create-board',
  templateUrl: './create-board.html',
})
export class CreateBoard {
  private boardService = inject(BoardService);
  readonly spaceId = input<string | null>(null);

  protected readonly showModal = signal(false);
  open() {
    this.showModal.set(true);
  }

  close() {
    this.showModal.set(false);
  }

  private readonly INITIAL_MODEL = { name: '', description: '' }
  formError = signal<string | null>(null);
  formModel = signal({...this.INITIAL_MODEL});

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.name, { message: 'Name is required' });
      minLength(schemaPath.name, 4, { message: 'Board name must be at least 4 chars.' });
      maxLength(schemaPath.name, 20, { message: 'Board name must be under 20 chars.' });
    },
    {
      submission: {
        action: async (form) => {
          try {
            const spaceId = this.spaceId();
            if (!spaceId) {
              this.formError.set('Cannot determine the current space.');
              return;
            }

            const boardRequest = this.formModel();

            await firstValueFrom(this.boardService.createBoard(spaceId, boardRequest));
            this.boardService.refresh();

            this.close();

            form().reset({...this.INITIAL_MODEL});
          } catch (error) {
            this.formError.set(getHttpErrorMessage(error, "You do not have permission to create a board here."))
          }
        },
      },
    },
  );
}
