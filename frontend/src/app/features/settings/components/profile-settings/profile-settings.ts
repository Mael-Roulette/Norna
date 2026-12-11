import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { UserService } from '../../../../service/user/user.service';
import { getHttpErrorMessage } from '../../../../utils/http-errors';
import { DeleteAccountModal } from '../delete-account-modal/delete-account-modal';

@Component({
  imports: [FormRoot, FormField, DeleteAccountModal],
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.html',
})
export class ProfileSettings {
  protected userService = inject(UserService);
  protected readonly showUsernameEdit = signal<boolean>( false );
  private initialModel() {
    return { username: this.userService.requireUser().username };
  }

  formError = signal<string | null>(null);
  formModel = signal(this.initialModel());

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.username, { message: 'Username is required' });
      minLength(schemaPath.username, 3, { message: 'Username must be at least 3 chars.' });
      maxLength(schemaPath.username, 50, { message: 'Username must be under 50 chars.' });
    },
    {
      submission: {
        action: async(form) => {
          try {
            await firstValueFrom(this.userService.updateUsername(this.formModel()));
            this.userService.refresh();
            this.showUsernameEdit.set(false);
            this.formError.set(null);
          } catch (error) {
            this.formError.set(getHttpErrorMessage(error));
          }
        }
      }
    }
  )

  /* --------------------------------------- */
  /* ---------- Delete user modal ---------- */
  @ViewChild(DeleteAccountModal)
  deleteAccountModal!: DeleteAccountModal;

  openDeleteAccountModal() {
    this.deleteAccountModal.open();
  }
}
