import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { firstValueFrom } from 'rxjs';
import { SpaceService } from '../../../../service/space/space.service';
import { getHttpErrorMessage } from '../../../../utils/http-errors';
import { Router } from '@angular/router';
import { UserService } from '../../../../service/user/user.service';

@Component({
  imports: [NgIcon, FormField, FormRoot],
  providers: [provideIcons({ lucideX })],
  selector: 'app-create-space',
  templateUrl: './create-space.html',
})
export class CreateSpace {
  private spaceService = inject(SpaceService);
  private userService = inject(UserService);
  protected readonly showModal = signal(false);
  private router = inject(Router);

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
            const newSpace = await firstValueFrom(this.spaceService.createSpace(this.formModel()));

            this.spaceService.refresh();
            this.close();

            this.userService.updateLastVisitedSpace( { spaceId: newSpace.spaceId} ).subscribe({
              next: () => {
                this.userService.refresh();
                this.router.navigateByUrl(`/dashboard/${newSpace.spaceId}`);
              },
            });
          } catch (error) {
            console.error(error);
            this.formError.set(getHttpErrorMessage(error));
          }
        },
      },
    },
  );
}
