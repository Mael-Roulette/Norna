import { Component, computed, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBox, lucideUserRoundGroup, lucideLinkInterlocked } from '@ng-icons/lucide';
import { ConfirmModal } from '../../components/global/confirm-modal/confirm-modal';
import { SpaceService } from '../../service/space/space.service';
import { ActivatedRoute, Router } from '@angular/router';
import { RenameSpaceForm } from './components/rename-space-form/rename-space-form';
import { SpaceMembers } from './components/space-members/space-members';
import { spaceRole } from '../../constants/roles';
import { HasRoleDirective } from '../../directives/has-role-directive/has-role-directive';

@Component({
  imports: [NgIcon, ConfirmModal, RenameSpaceForm, SpaceMembers, HasRoleDirective],
  providers: [provideIcons({ lucideBox, lucideUserRoundGroup, lucideLinkInterlocked })],
  selector: 'app-space-settings',
  templateUrl: './space-settings.html',
})
export class SpaceSettings {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly spaceService = inject(SpaceService);
  protected readonly spaceRole = spaceRole;

  protected readonly showConfirmModal = signal(false);
  private readonly isDeleting = signal(false);

  private readonly spaceId = this.route.snapshot.paramMap.get('spaceId');
  protected space = this.spaceService.spaceResource(()  => this.spaceId);
  protected spaceMembers = computed(() => this.space.value()?.members ?? []);

  openDeleteModal() {
    this.showConfirmModal.set(true);
  }

  closeDeleteModal() {
    this.showConfirmModal.set(false);
  }

  deleteSpace() {
    if (!this.spaceId || this.isDeleting()) return;

    this.isDeleting.set(true);

    this.spaceService.deleteSpace(this.spaceId).subscribe({
      next: () => {
        this.showConfirmModal.set(false);
        this.spaceService.refresh();
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => {
        console.error(err);
        this.isDeleting.set(false);
      },
    });
  }
}
