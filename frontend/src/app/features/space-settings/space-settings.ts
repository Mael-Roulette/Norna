import { Component, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBox, lucideUserRoundGroup } from '@ng-icons/lucide';
import { ConfirmModal } from '../../components/global/confirm-modal/confirm-modal';
import { SpaceService } from '../../service/space/space.service';

@Component({
  imports: [NgIcon, ConfirmModal],
  providers: [provideIcons({ lucideBox, lucideUserRoundGroup })],
  selector: 'app-space-settings',
  templateUrl: './space-settings.html',
})
export class SpaceSettings {
  private readonly spaceService = inject(SpaceService)
  protected readonly showConfirmModal = signal(false);

  openDeleteModal() {
    this.showConfirmModal.set(true);
  }

  closeDeleteModal() {
    this.showConfirmModal.set(false);
  }

  deleteSpace() {
    
  }
}
