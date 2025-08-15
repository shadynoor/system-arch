import { Component } from '@angular/core';
import { TuiSheetDialog, TuiSheetDialogOptions } from '@taiga-ui/addon-mobile';
import { TuiButton } from '@taiga-ui/core';
import { TuiFloatingContainer } from '@taiga-ui/kit';

@Component({
  selector: 'app-generic-sheet',
  imports: [TuiFloatingContainer, TuiSheetDialog, TuiButton],
  templateUrl: './generic-sheet.html',
  styleUrl: './generic-sheet.scss',
})
export class GenericSheet {
  protected open: boolean = false;
  protected readonly options: Partial<TuiSheetDialogOptions> = {
    label: 'Alexander Inkin',
    closeable: true,
  };
}
