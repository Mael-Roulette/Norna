import { Component, Injector, OnInit, computed, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormField, FormRoot, email, form, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorEyeBold, phosphorEyeClosedBold } from '@ng-icons/phosphor-icons/bold';
import { TimeoutError, filter, firstValueFrom, take, timeout } from 'rxjs';
import { AuthService } from '../../../service/auth/auth.service';
import { SpaceService } from '../../../service/space/space.service';
import { UserService } from '../../../service/user/user.service';
import { getHttpErrorMessage } from '../../../utils/http-errors';

@Component({
  imports: [FormField, FormRoot, RouterLink, NgIcon],
  providers: [provideIcons({ phosphorEyeBold, phosphorEyeClosedBold })],
  selector: 'app-signin',
  templateUrl: './signin.html',
})
export class Signin implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly spaceService = inject(SpaceService);
  private readonly injector = inject(Injector);

  protected readonly registered = signal(false);
  ngOnInit() {
    this.registered.set(this.route.snapshot.queryParams['registered'] === 'true');
  }

  protected readonly showPassword = signal(false);
  toggleShowPassword() {
    this.showPassword.update((v) => !v);
  }

  private readonly sessionStatus = computed(() => {
    const userReady = this.userService.isReady();
    const spacesReady = this.spaceService.isReady();
    const userError = this.userService.error();
    const spacesError = this.spaceService.error();

    if (userError) return { status: 'error' as const, error: userError };
    if (spacesError) return { status: 'error' as const, error: spacesError };
    if (userReady && spacesReady) return { status: 'ready' as const };
    return { status: 'pending' as const };
  });

  private async waitForSessionData(timeoutMs = 10000): Promise<void> {
    const status$ = toObservable(this.sessionStatus, { injector: this.injector }).pipe(
      filter((s) => s.status !== 'pending'),
      take(1),
      timeout(timeoutMs),
    );

    try {
      const s_1 = await firstValueFrom( status$ );
      if ( s_1.status === 'error' ) {
        throw s_1.error;
      }
    } catch ( err ) {
      if ( err instanceof TimeoutError ) {
        throw new Error( 'The session data has expired. Please try again.' );
      }
      throw err;
    }
  }

  formError = signal<string | null>(null);

  formModel = signal({
    email: '',
    password: '',
  });

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.email, { message: 'Email is required' });
      email(schemaPath.email, { message: 'Enter a valid email address' });
      required(schemaPath.password, { message: 'Password is required' });
    },
    {
      submission: {
        action: async () => {
          try {
            const userRequest = this.formModel();

            await firstValueFrom(this.authService.signinUser(userRequest));
            await this.waitForSessionData();

            const actualSpace = this.spaceService.actualSpace();

            if (!actualSpace) {
              this.formError.set('No space is available for this account.');
              return;
            }

            this.router.navigateByUrl(`/dashboard/${actualSpace.spaceId}`);
          } catch (error) {
            this.formError.set(getHttpErrorMessage(error, "Incorrect email address or password."))
          }
        },
      },
    },
  );
}
