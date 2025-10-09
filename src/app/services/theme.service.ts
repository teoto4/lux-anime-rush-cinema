import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class ThemeService {
  private readonly key = 'theme';
  private _isDark = false;

  constructor() {
    const saved = localStorage.getItem(this.key);
    this._isDark = saved === 'dark';
    this.applyTheme();
  }

  get isDark(): boolean {
    return this._isDark;
  }

  toggleTheme(): void {
    this._isDark = !this._isDark;
    localStorage.setItem(this.key, this._isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    if (this._isDark) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }
}
