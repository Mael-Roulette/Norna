import { Component, inject, signal } from '@angular/core';
import {
  FormField,
  FormRoot,
  email,
  form,
  maxLength,
  minLength,
  pattern,
  required,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorEyeBold, phosphorEyeClosedBold } from '@ng-icons/phosphor-icons/bold';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../service/auth/auth.service';
import { getHttpErrorMessage } from '../../../utils/http-errors';

@Component({
  imports: [FormField, FormRoot, RouterLink, NgIcon],
  providers: [provideIcons({phosphorEyeBold, phosphorEyeClosedBold})],
  selector: 'app-signup',
  templateUrl: './signup.html',
})
export class Signup {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected readonly showPassword = signal(false);

  toggleShowPassword () {
    this.showPassword.update(v => !v);
  }

  formError = signal<string | null>(null);

  formModel = signal({
    username: '',
    email: '',
    password: '',
  });

  form = form(
    this.formModel,
    (schemaPath) => {
      required(schemaPath.username, { message: 'Username is required' });
      minLength(schemaPath.username, 3, { message: 'Username must be at least 3 chars.' });
      maxLength(schemaPath.username, 50, { message: 'Username must be under 50 chars.' });

      required(schemaPath.email, { message: 'Email is required' });
      email(schemaPath.email, { message: 'Enter a valid email address' });

      required(schemaPath.password, { message: 'Password is required' });
      minLength(schemaPath.password, 8, { message: 'Password must be at least 8 chars.' });
      pattern(schemaPath.password, /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).*$/, {
        message: 'Must contain at least one number and one uppercase and lowercase letter',
      });
    },
    {
      submission: {
        action: async () => {
          try {
            const userRequest = this.formModel();

            await firstValueFrom(this.authService.signupUser(userRequest));

            this.router.navigate(
              ['/auth/sign-in'],
              { queryParams: { registered: true } }
            );
          } catch (error: unknown) {
            this.formError.set(getHttpErrorMessage(error));
          }
        },
      },
    },
  );
}
