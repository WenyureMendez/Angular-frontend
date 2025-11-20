// src/app/services/invoice.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, throwError } from 'rxjs';
import { InvoiceI, InvoiceResponseI } from '../models/invoice';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  // CORRECCIÓN AQUÍ ↓↓↓
  private apiUrl = 'http://localhost:8000/api/billing/invoices/';

  private invoicesSubject = new BehaviorSubject<InvoiceResponseI[]>([]);
  invoices$ = this.invoicesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllInvoices(): Observable<InvoiceResponseI[]> {
    return this.http.get<InvoiceResponseI[]>(this.apiUrl).pipe(
      tap((data) => this.invoicesSubject.next(data)),
      catchError((err) => throwError(() => err))
    );
  }

  getInvoiceById(id: number): Observable<InvoiceResponseI> {
    return this.http.get<InvoiceResponseI>(`${this.apiUrl}${id}/`).pipe(
      catchError((err) => throwError(() => err))
    );
  }

  createInvoice(data: InvoiceI): Observable<InvoiceResponseI> {
    return this.http.post<InvoiceResponseI>(this.apiUrl, data).pipe(
      tap((newInvoice) => {
        const current = this.invoicesSubject.value;
        this.invoicesSubject.next([...current, newInvoice]);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  updateInvoice(id: number, data: InvoiceI): Observable<InvoiceResponseI> {
    return this.http.put<InvoiceResponseI>(`${this.apiUrl}${id}/`, data).pipe(
      catchError((err) => throwError(() => err))
    );
  }

  deleteInvoice(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}/`).pipe(
      catchError((err) => throwError(() => err))
    );
  }
}
