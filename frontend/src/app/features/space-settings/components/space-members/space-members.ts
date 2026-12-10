import { Component, input } from '@angular/core';
import { SpaceMemberWithDetails } from '../../../../models/space';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUserRoundGroup } from '@ng-icons/lucide';

@Component({
  imports: [NgIcon],
  providers: [provideIcons({ lucideUserRoundGroup })],
  selector: 'app-space-members',
  templateUrl: './space-members.html',
})
export class SpaceMembers {
  spaceMembers = input.required<SpaceMemberWithDetails[]>();
}
