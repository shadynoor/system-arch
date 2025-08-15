import { Component, Inject, inject, Injector } from '@angular/core';
import { TestBase } from '@core/logic/bases/test.base';
import { postsStore } from '@core/store/store';
import { TuiDialogService } from '@taiga-ui/core';
import { Navbar } from '@ui/layout/navbar/navbar';
import { ConfirmDialog } from '@ui/ui-components/confirm-dialog/confirm-dialog';
import { GenericSheet } from '@ui/ui-components/generic-sheet/generic-sheet';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-body',
  imports: [GenericSheet, ConfirmDialog, Navbar, Footer],
  templateUrl: './body.html',
  styleUrl: './body.scss',
})
export class Body {
  protected readonly postsStore = inject(postsStore);
  public testService = inject(TestBase);
  public dialog = inject(TuiDialogService);
  confirmDialog = new ConfirmDialog();

  addPost(title: string, index: number) {
    this.postsStore.addPost({ id: index++, title });
  }
  removePost(index: number) {
    // this.dialog.open(new PolymorpheusComponent(ConfirmDialog), {
    //   data: { index },
    // });
    // this.dialog
    //   .open(new PolymorpheusComponent(ConfirmDialog, this.injector), {
    //     dismissible: true,
    //     label: 'Custom Component Dialog',
    //     data: {
    //       /* optional data to pass to dialog component */
    //     },
    //   })
    //   .subscribe({
    //     next: (result) => {
    //       // Handle dialog close result if needed
    //     },
    //     complete: () => {
    //       // Dialog closed
    //     },
    //   });

    this.confirmDialog.onClick();
    this.confirmDialog.confirmAction.subscribe((res) => {
      console.log(res);
    });

    // this.postsStore.removePost(index);
  }

  // Taiga
  protected open = false;

  constructor(@Inject(Injector) private readonly injector: Injector) {}
}
