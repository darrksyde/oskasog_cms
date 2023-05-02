import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-inlineditor',
  templateUrl: './inlineditor.component.html',
  styleUrls: ['./inlineditor.component.css']
})
export class InlineditorComponent implements OnInit {

  @ViewChild('eText') textBox: ElementRef;

  @Input() defaultText: string = "Enter Text Text";
  @Input() placeholderText: string = "Enter Text here";
  @Input() inputModel: string;
  @Input() name: string = "inlineModel";
  @Input() labelClass: string;
  //@Input() onSubmit: any;

  private previousContent: string;

  isEditing: boolean = false;
  private isContentChanged: boolean = false;

  @Output() messageEvent = new EventEmitter<boolean>();
  @Output() inputData = new EventEmitter<string>();


  constructor() { }

  ngOnInit() {
  }

  edit() {
    //this.inputModel =
    this.isEditing = true;
    if (this.inputModel !== null) this.previousContent = this.inputModel.toString();
    if(this.isEditing) this.textBox.nativeElement.focus()
  }

  checkBlur() {
    if ((this.inputModel == "") || (this.inputModel == null)) {
      this.inputModel = this.previousContent;
    }
    else {
      this.isContentChanged = true;
      this.sendIsEdit();
      this.sendEditData();
    }
    this.isEditing = false;
  }

  sendIsEdit() {
    this.messageEvent.emit(this.isContentChanged);
    this.isContentChanged = false;
  }

  sendEditData() {
    this.inputData.emit(this.inputModel);
  }

}
