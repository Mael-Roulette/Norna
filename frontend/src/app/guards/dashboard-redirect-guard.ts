import { computed, inject, Injector } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { SpaceService } from '../service/space/space.service';
import { UserService } from '../service/user/user.service';

export const dashboardRedirectGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const injector = inject(Injector);
  const userService = inject(UserService);
  const spaceService = inject(SpaceService);

  const waitUntil = (cond: () => boolean) =>
    firstValueFrom(toObservable(computed(cond), { injector }).pipe(filter(Boolean)));

  await waitUntil(() => userService.isReady());

  const user = userService.user();
  if (!user) return router.createUrlTree(['/auth/sign-in']);

  await waitUntil(() => spaceService.isReady());

  const spaces = spaceService.spaces();
  const space = spaces.find((s) => s.spaceId === user.lastVisitedSpace) ?? spaces[0];

  return space
    ? router.createUrlTree(['/space', space.spaceId, 'dashboard'])
    : router.createUrlTree(['']);
};