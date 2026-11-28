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
  private readonly INITIAL_MODEL = { username: this.userService.requireUser().username };

  toggleShowUsernameEdit() {
    if (this.showUsernameEdit()) {
      this.formModel.set({ username: this.userService.requireUser().username });
      this.form().reset();
    }

    this.showUsernameEdit.update( v => !v );
  }

  formError = signal<string | null>(null);
  formModel = signal({ ...this.INITIAL_MODEL })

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
            const updateUsernameRequest = this.formModel();

            await firstValueFrom(this.userService.updateUsername(updateUsernameRequest));
            this.userService.refresh();
            this.showUsernameEdit.set(false);
          } catch ( error ) {
            this.formError.set(getHttpErrorMessage(error));
          }finally {
            form().reset({...this.INITIAL_MODEL});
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
