import { Component, OnInit, AfterViewInit, OnDestroy, Type } from '@angular/core';
import { DialogConfig, DialogRef } from '../dialog-config';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent1 implements OnInit {
  message: string | null = null;
  title: string | null = null;
  response: boolean = false;
  constructor(public d: DialogConfig, public dialog: DialogRef) { }

  //childComponentType: Type<any>


  ngOnInit() {
  }

  onOverlayClicked(evt: MouseEvent) {
    // close the dialog
    this.dialog.close(false);
  }

  onDialogClicked(evt: MouseEvent) {
    evt.stopPropagation();
  }

  onDismiss() {
    this.dialog.close(false)
  }

  onConfirm() {
    this.dialog.close(true);
  }

}
