import { Component, inject, output } from '@angular/core';
import { TuiResponsiveDialogService } from '@taiga-ui/addon-mobile';
import { TuiAlertService, TuiButton } from '@taiga-ui/core';
import type { TuiConfirmData } from '@taiga-ui/kit';
import { TUI_CONFIRM } from '@taiga-ui/kit';
import { take, tap } from 'rxjs';

@Component({
  selector: 'app-confirm-dialog',
  imports: [TuiButton],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss',
})
export class ConfirmDialog {
  private readonly dialogs = inject(TuiResponsiveDialogService);
  private readonly alerts = inject(TuiAlertService);
  public readonly confirmAction = output<boolean>();

  public onClick(): void {
    const data: TuiConfirmData = {
      content:
        'This is <code>PolymorpheusContent</code> so it can be template too!',
      yes: 'That is great!',
      no: 'Who cares?',
    };

    this.dialogs
      .open<boolean>(TUI_CONFIRM, {
        label: 'Do you like Taiga UI?',
        size: 's',
        data,
        closeable: false,
      })
      .pipe(
        tap((response) => {
          this.confirmAction.emit(response);
        }),
        take(1)
      )
      .subscribe();
  }
}
