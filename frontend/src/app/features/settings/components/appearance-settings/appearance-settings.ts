import { Component, inject } from '@angular/core';
import { AppTheme, appThemes } from '../../../../constants/app-theme';
import { ThemeService } from '../../../../service/theme.service';

@Component({
  imports: [],
  selector: 'app-appearance-settings',
  templateUrl: './appearance-settings.html',
})
export class AppearanceSettings {
  protected themeService = inject(ThemeService);
  protected readonly appThemes = appThemes;

  /* ---------------------------------- */
  /* ---------- Update theme ---------- */
  updatePreferredTheme(theme: AppTheme) {
    this.themeService.setPreference(theme);
  }
}
