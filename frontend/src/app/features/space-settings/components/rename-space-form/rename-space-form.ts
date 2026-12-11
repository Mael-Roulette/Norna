import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SpaceService } from '../../../../service/space/space.service';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBox } from '@ng-icons/lucide';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [FormField, FormRoot, NgIcon],
  providers: [provideIcons({ lucideBox })],
  selector: 'app-rename-space-form',
  templateUrl: './rename-space-form.html',
})
export class RenameSpaceForm {
  private readonly route = inject(ActivatedRoute);
  private readonly spaceService = inject(SpaceService);

  private readonly spaceId = this.route.snapshot.paramMap.get('spaceId');
  readonly spaceName = input.required<string>();

  formError = signal<string | null>(null);
  readonly formModel = linkedSignal(() => ({
    name: this.spaceName(),
  }));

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
          const { name } = this.formModel();
          if (!this.spaceId) return;

          try {
            this.formError.set(null);
            await firstValueFrom(this.spaceService.updateSpace(this.spaceId, { name }));
            this.spaceService.refresh();
          } catch {
            this.formError.set('Could not rename the space. Try again.');
          }
        },
      }
    }
  )
}
