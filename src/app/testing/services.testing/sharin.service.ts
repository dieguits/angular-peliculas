import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  private sharedValue = new BehaviorSubject<string>('Diego');

  set value(val: string) {
    this.sharedValue.next(val);
  }

  get value(): Observable<string> {
    return this.sharedValue.asObservable();
  }

  private _signalValue = signal<string>('Diego');

  get signalValue() {
    return this._signalValue();
  }

  set signalValue(value: string) {
    this._signalValue.update((val) => (val = value));
  }
}
