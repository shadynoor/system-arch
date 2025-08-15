import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TuiTabBar } from '@taiga-ui/addon-mobile';
import { TuiProgress } from '@taiga-ui/kit';
import { TuiAppBar } from '@taiga-ui/layout';
import { LanguageSwitcher } from '@ui/ui-components/language-switcher/language-switcher';
import { ThemeSwitcher } from '@ui/ui-components/theme-switcher/theme-switcher';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    TuiTabBar,
    TuiAppBar,
    TuiProgress,
    LanguageSwitcher,
    ThemeSwitcher,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  protected readonly routes: any = {};
}
