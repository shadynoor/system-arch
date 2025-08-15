import { Component, inject } from '@angular/core';
import { TUI_DARK_MODE, TuiButton } from '@taiga-ui/core';

@Component({
  selector: 'app-theme-switcher',
  imports: [TuiButton],
  templateUrl: './theme-switcher.html',
  styleUrl: './theme-switcher.scss',
})
export class ThemeSwitcher {
  protected readonly darkMode = inject(TUI_DARK_MODE);
}
