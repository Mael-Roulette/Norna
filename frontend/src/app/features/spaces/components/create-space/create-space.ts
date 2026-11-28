import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { SpaceService } from '../../../../service/space/space.service';
import { getHttpErrorMessage } from '../../../../utils/http-errors';

@Component({
  imports: [NgIcon, FormField, FormRoot],
  providers: [provideIcons({ lucideX })],
  selector: 'app-create-space',
  templateUrl: './create-space.html',
})
export class CreateSpace {
  private spaceService = inject(SpaceService);
  protected readonly showModal = signal(false);

  open() {
    this.showModal.set(true);
  }

  close() {
    this.showModal.set(false);
  }

  formError = signal<string | null>(null);
  formModel = signal({
    name: '',
  });

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.name, { message: 'Name is required' });
      minLength(schemaPath.name, 4, { message: 'Space name must be at least 4 chars.' });
      maxLength(schemaPath.name, 20, { message: 'Space name must be under 20 chars.' });
    },
    {
      submission: {
        action: async () => {
          try {
            const spaceRequest = this.formModel();

            await firstValueFrom(this.spaceService.createSpace(spaceRequest));

            this.close();
          } catch (error) {
            this.formError.set(getHttpErrorMessage( error ));
          }
        },
      },
    },
  );
}
