import {Combobox, ComboboxPopup, ComboboxWidget} from '@angular/aria/combobox';
import {Listbox, Option} from '@angular/aria/listbox';
import {OverlayModule} from '@angular/cdk/overlay';
import {afterRenderEffect, Component, computed, signal, viewChild, effect, input, model} from '@angular/core';
import { provideIcons, NgIcon } from '@ng-icons/core';
import { lucideChevronDown, lucideCheck } from '@ng-icons/lucide';
import { SpaceMemberWithDetails } from '../../../models/space';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  imports: [Combobox, ComboboxPopup, ComboboxWidget, Listbox, Option, OverlayModule, NgIcon],
  providers: [provideIcons({lucideChevronDown, lucideCheck})],
  selector: 'app-user-selection',
  styleUrl: './user-selection.css',
  templateUrl: './user-selection.html',
})
export class UserSelection implements FormValueControl<string[]> {
  readonly users = input.required<SpaceMemberWithDetails[]>();

  readonly listbox = viewChild(Listbox);

  readonly value = model<string[]>([]);
  readonly selectedValues = signal<string[]>([]);

  readonly displayIcons = computed(() => {
    const values = this.selectedValues();
    return this.users().filter((user) => values.includes(user.userId));
  });

  readonly visibleIcons = computed(() => this.displayIcons().slice(0, 3));
  readonly extraCount = computed(() => Math.max(0, this.displayIcons().length - 3));

  readonly popupExpanded = signal(false);

  constructor() {
    afterRenderEffect(() => {
      this.listbox()?.scrollActiveItemIntoView();
    });
  }
}
