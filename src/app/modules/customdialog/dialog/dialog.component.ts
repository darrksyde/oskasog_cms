import { Component, OnInit, ElementRef, Input } from '@angular/core';
import { ModaldialogService } from '../modaldialog.service';

@Component({
  selector: 'modal-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent implements OnInit {
  @Input() id: string;
  private element: any;

  showDialog = false;

  constructor(private modalService: ModaldialogService, private el: ElementRef) {
    this.element = el.nativeElement;
  }

  ngOnInit(): void {

    let modal = this;

    // ensure id attribute exists
    if (!this.id) {
      console.error('modal must have an id');
      return;
    }

    // move element to bottom of page (just before </body>) so it can be displayed above everything else
    document.body.appendChild(this.element);

    // close modal on background click
    this.element.addEventListener('click', function (e: any) {
      if (e.target.className === 'modal-dialogs') {
        modal.close();
      }
      //else {
        //console.log('Class is: '+e.target.className)
      //}
    });

    // add self (this modal instance) to the modal service so it's accessible from controllers
    this.modalService.add(this);
  }

  // remove self from modal service when component is destroyed
  ngOnDestroy(): void {
    this.modalService.remove(this.id);
    this.element.remove();
  }

  // open modal
  open(): void {
    //this.element.style.display = 'block';
    document.body.classList.add('modal-dialog-open');
    this.showDialog = true;
  }

  // close modal
  close(): void {
    //this.element.style.display = 'none';
    document.body.classList.remove('modal-dialog-open');
    this.showDialog = false;
  }

}
