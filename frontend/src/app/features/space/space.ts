import { Component, inject } from '@angular/core';
import { UserService } from '../../service/user/user.service';
import { SpaceService } from '../../service/space/space.service';

@Component({
  imports: [],
  selector: 'app-space',
  templateUrl: './space.html',
})
export class Space {
  protected readonly userService = inject(UserService);
  protected readonly spaceService = inject(SpaceService);
}
