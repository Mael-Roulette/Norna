import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Observable } from 'rxjs';
import { UpdatePreferredThemeRequest, UserResponse } from '../models/user';
import { environment } from '../../environments/environment';
import { UserService } from './user/user.service';
import { AppTheme } from '../constants/app-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private http = inject(HttpClient);
  private userService = inject(UserService);
  private document = inject(DOCUMENT);

  private readonly storageKey = 'theme';
  private readonly mediaQuery =
    this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)') ?? null;

  private readonly systemDark = signal(this.mediaQuery?.matches ?? false);

  readonly preference = signal<AppTheme>(this.readStoredPreference());

  readonly resolvedTheme = computed<'dark' | 'light'>(() => {
    const pref = this.preference();
    if (pref === AppTheme.SYSTEM) return this.systemDark() ? 'dark' : 'light';
    return pref === AppTheme.DARK ? 'dark' : 'light';
  });

  constructor() {
    this.mediaQuery?.addEventListener('change', (e) => this.systemDark.set(e.matches));

    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.resolvedTheme() === 'dark');
    });

    effect(() => {
      this.writeStoredPreference(this.preference());
    });

    effect(() => {
      const user = this.userService.user();
      if (user) this.preference.set(user.preferredTheme);
    });
  }

  toggle(): void {
    this.setPreference(this.resolvedTheme() === 'dark' ? AppTheme.LIGHT : AppTheme.DARK);
  }

  setPreference(newPreferredTheme: AppTheme): void {
    const previousPreference = this.preference();
    this.preference.set(newPreferredTheme);

    const user = this.userService.user();
    if (!user || user.preferredTheme === newPreferredTheme) return;

    this.updatePreferredTheme({ newPreferredTheme }).subscribe({
      next: () => this.userService.refresh(), // garde user() à jour
      error: () => this.preference.set(previousPreference),
    });
  }

  updatePreferredTheme(request: UpdatePreferredThemeRequest): Observable<UserResponse> {
    return this.http.patch<UserResponse>(
      environment.apiUrl + '/me/preferred-theme',
      request,
      { withCredentials: true },
    );
  }

  private readStoredPreference(): AppTheme {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored === AppTheme.DARK || stored === AppTheme.LIGHT || stored === AppTheme.SYSTEM) {
        return stored;
      }
    } catch {}
    return AppTheme.SYSTEM;
  }

  private writeStoredPreference(pref: AppTheme): void {
    try {
      localStorage.setItem(this.storageKey, pref);
    } catch {}
  }
}