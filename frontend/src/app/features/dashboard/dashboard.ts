import { Component, ViewChild, inject } from '@angular/core';
import { GlobalHeader } from '../../components/layout/global-header/global-header';
import { SpaceService } from '../../service/space/space.service';
import { RouterLink } from '@angular/router';
import { lucidePlus } from '@ng-icons/lucide';
import { provideIcons, NgIcon } from '@ng-icons/core';
import { CreateSpace } from '../../components/layout/header/create-space/create-space';

@Component({
  imports: [GlobalHeader, RouterLink, NgIcon, CreateSpace],
  providers: [provideIcons({lucidePlus})],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly spaceService = inject(SpaceService);

  @ViewChild(CreateSpace)
  createSpaceModal!: CreateSpace;

  openCreateSpaceModal() {
    this.createSpaceModal.open();
  }
}
