import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowLeft, lucideHelpCircle, lucideLayoutDashboard } from '@ng-icons/lucide';
import { map } from 'rxjs';
import { UserMenu } from '../header/user-menu/user-menu';

@Component({
  imports: [RouterLink, RouterLinkActive, NgIcon, UserMenu],
  providers: [provideIcons({ lucideLayoutDashboard, lucideArrowLeft, lucideHelpCircle  })],
  selector: 'app-global-header',
  templateUrl: './global-header.html',
})
export class GlobalHeader {
  private route = inject(ActivatedRoute);

  private returnTo = toSignal(
    this.route.queryParamMap.pipe(map((p) => p.get('returnTo'))),
    { initialValue: null },
  );

  protected backLink = computed(() => {
    const url = this.returnTo();
    return url && url.startsWith('/space/') ? url : null;
  });
}