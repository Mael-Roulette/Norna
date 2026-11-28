import { Component, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { UserService } from '../../../../service/user/user.service';
import { Router } from '@angular/router';

@Component({
  imports: [NgIcon],
  providers: [provideIcons({lucideX})],
  selector: 'app-delete-account-modal',
  templateUrl: './delete-account-modal.html',
})
export class DeleteAccountModal {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  showModal = signal<boolean>(false);

  open() {
    this.showModal.set(true);
  }

  close() {
    this.showModal.set(false);
  }

  deleteUser() {
    this.userService.deleteUser().subscribe({
      next: () => {
        this.router.navigate(['/auth/sign-in']);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }
}
