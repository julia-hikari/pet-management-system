import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  text: string;
  type: ToastType;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly toastsState = new BehaviorSubject<ToastMessage[]>([]);
  readonly toasts$ = this.toastsState.asObservable();

  show(text: string, type: ToastType = 'info', timeoutMs = 2600): void {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const next = [...this.toastsState.value, { id, text, type }];
    this.toastsState.next(next);

    setTimeout(() => this.dismiss(id), timeoutMs);
  }

  dismiss(id: number): void {
    this.toastsState.next(this.toastsState.value.filter((toast) => toast.id !== id));
  }
}
