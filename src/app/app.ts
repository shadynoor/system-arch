import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TUI_DARK_MODE, TuiRoot } from '@taiga-ui/core';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TuiRoot],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  // providers: [postsStore],
})
export class App {
  protected readonly title = signal('angular-structure');
  protected readonly darkMode = inject(TUI_DARK_MODE);
}
