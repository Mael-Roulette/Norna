import { Injector, computed, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { AuthService } from '../service/auth/auth.service';
import { UserService } from '../service/user/user.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const userService = inject(UserService);
  const router = inject(Router);
  const injector = inject(Injector);

  const waitUntil = (cond: () => boolean) =>
    firstValueFrom(toObservable(computed(cond), { injector }).pipe(filter(Boolean)));

  if (!authService.isLoggedIn()) {
    let restored = false;
    try {
      restored = await firstValueFrom(authService.restoreSession());
    } catch {
      restored = false;
    }

    if (!restored) {
      return router.createUrlTree(['/auth/sign-in']);
    }
  }

  await waitUntil(() => userService.isReady());
  return true;
};