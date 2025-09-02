import { Injectable, effect, signal } from '@angular/core';

type Mode = 'light' | 'dark' | 'system';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  // store only 'light' | 'dark'; we auto-detect on first load if nothing saved
  mode = signal<'light' | 'dark'>('light');

  constructor() {
    this.init();

    // Reflect to <html class="dark"> for Tailwind & PrimeNG
    effect(() => {
      const isDark = this.mode() === 'dark';
      const root = document.documentElement;
      root.classList.toggle('dark', isDark);
      localStorage.setItem('bb.theme', this.mode());
    });
  }

  init() {
    const saved = localStorage.getItem('bb.theme') as 'light' | 'dark' | null;
    if (saved === 'light' || saved === 'dark') {
      this.mode.set(saved);
    } else {
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      this.mode.set(prefersDark ? 'dark' : 'light');
    }
  }

  toggle() {
    this.mode.update(m => (m === 'dark' ? 'light' : 'dark'));
  }
}
