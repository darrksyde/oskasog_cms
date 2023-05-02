import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InlineditorComponent } from './inlineditor/inlineditor.component';
import { UploaderComponent } from './uploader/uploader.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    InlineditorComponent,
    UploaderComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [InlineditorComponent, UploaderComponent]
})
export class UtilitiesModule { }
