import { Injectable, ComponentRef, ComponentFactoryResolver, Injector, ApplicationRef, EmbeddedViewRef } from '@angular/core';
import { DialogComponent1 } from './dialog/dialog.component';
import { DialogConfig, DialogRef } from './dialog-config';
import { DialogInjector } from './dialog-injector';

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  dialogComponentRef: ComponentRef<DialogComponent1>

  constructor(private componentFactoryResolver: ComponentFactoryResolver, private injector: Injector, private appRef: ApplicationRef) { }

  private createDialog(config: DialogConfig) {

    const map = new WeakMap();
    map.set(DialogConfig, config);

    const dialogRef = new DialogRef();
    map.set(DialogRef, dialogRef);

    const sub = dialogRef.afterClosed.subscribe(() =>{
      this.disposeDialog();
      sub.unsubscribe();
    })

    const cFactory = this.componentFactoryResolver.resolveComponentFactory(DialogComponent1);
    const cRef = cFactory.create(new DialogInjector(this.injector, map));
    this.appRef.attachView(cRef.hostView);

    const domElem = (cRef.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;
    document.body.append(domElem);

    this.dialogComponentRef = cRef;

    return dialogRef;

  }

  private disposeDialog() {
    this.appRef.detachView(this.dialogComponentRef.hostView);
    this.dialogComponentRef.destroy();
  }

  showDialog(config: DialogConfig) {
    const dRef = this.createDialog(config);
    return dRef;
  }

  closeDialog() {
    this.disposeDialog();
  }
}
