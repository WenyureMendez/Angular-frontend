import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { PaymentI, PaymentResponseI } from '../models/payment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private API_URL = 'http://127.0.0.1:8000/api/billing/payments/';
  private _payments$ = new BehaviorSubject<PaymentResponseI[]>([]);
  payments$ = this._payments$.asObservable();

  constructor(private http: HttpClient) {}

  getAllPayments() {
    return this.http.get<PaymentResponseI[]>(this.API_URL).pipe(
      tap(data => this._payments$.next(data))
    );
  }

  getPaymentById(id: number) {
    return this.http.get<PaymentResponseI>(`${this.API_URL}${id}/`);
  }

  createPayment(data: PaymentI) {
    return this.http.post<PaymentResponseI>(this.API_URL, data).pipe(
      tap(newPayment => {
        const current = this._payments$.value;
        this._payments$.next([...current, newPayment]);
      })
    );
  }

  updatePayment(id: number, data: PaymentI) {
    return this.http.put<PaymentResponseI>(`${this.API_URL}${id}/`, data).pipe(
      tap(updated => {
        const list = this._payments$.value.map(p =>
          p.id === id ? updated : p
        );
        this._payments$.next(list);
      })
    );
  }

  deletePayment(id: number) {
    return this.http.delete(`${this.API_URL}${id}/`).pipe(
      tap(() => {
        const list = this._payments$.value.filter(p => p.id !== id);
        this._payments$.next(list);
      })
    );
  }
}

