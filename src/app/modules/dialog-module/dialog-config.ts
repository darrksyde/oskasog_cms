import { Subject, Observable } from 'rxjs'

export class DialogConfig<D = any> {
  data?: D
}

export class DialogRef {
  constructor() {}

  close(result?: any) {
    this._afterClosed.next(result);
  }

  private readonly _afterClosed = new Subject<any>()
  afterClosed: Observable<any> = this._afterClosed.asObservable();
}
