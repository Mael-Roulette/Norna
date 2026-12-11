import { Component, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { tablerAlertTriangle } from '@ng-icons/tabler-icons';

@Component({
  imports: [NgIcon],
  providers: [provideIcons({ tablerAlertTriangle })],
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.html',
})
export class ConfirmModal {
  readonly show = input<boolean>(false);
  readonly variant = input<'default' | 'danger'>('default');

  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly confirmText = input.required<string>();
  readonly cancelText = input<string>('Cancel');

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}