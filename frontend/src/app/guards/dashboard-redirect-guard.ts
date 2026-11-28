import { computed, inject, Injector } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { SpaceService } from '../service/space/space.service';
import { UserService } from '../service/user/user.service';

export const dashboardRedirectGuard: CanActivateFn = async () => {
  console.log('[guard] start');
  const router = inject(Router);
  const injector = inject(Injector);
  const userService = inject(UserService);
  const spaceService = inject(SpaceService);

  const waitUntil = (cond: () => boolean) =>
    firstValueFrom(toObservable(computed(cond), { injector }).pipe(filter(Boolean)));

  console.log('[guard] waiting user, ready =', userService.isReady());
  await waitUntil(() => userService.isReady());
  console.log('[guard] user ready, user =', userService.user());

  const user = userService.user();
  if (!user) return router.createUrlTree(['/auth/sign-in']);

  console.log('[guard] waiting spaces, ready =', spaceService.isReady());
  await waitUntil(() => spaceService.isReady());
  console.log('[guard] spaces ready', spaceService.spaces());

  const spaces = spaceService.spaces();
  const space = spaces.find((s) => s.spaceId === user.lastVisitedSpace) ?? spaces[0];

  console.log('user ready', userService.isReady(), 'space ready', spaceService.isReady());
  console.log( spaces )
  return space
    ? router.createUrlTree(['/space', space.spaceId, 'dashboard'])
    : router.createUrlTree(['']);
};