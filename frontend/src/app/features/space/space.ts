import { Component, inject } from '@angular/core';
import { UserService } from '../../service/user/user.service';

@Component({
  imports: [],
  selector: 'app-space',
  templateUrl: './space.html',
})
export class Space {
  protected userService = inject(UserService);
}
