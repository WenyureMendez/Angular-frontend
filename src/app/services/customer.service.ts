// src/app/services/customer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { CustomerI, CustomersResponseI } from '../models/customer';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  
 private baseUrl = 'http://127.0.0.1:8000/api/customers_vehicles/customers/';

  private customersSubject = new BehaviorSubject<CustomersResponseI[]>([]);
  public customers$ = this.customersSubject.asObservable();

  constructor(private http: HttpClient) {}

  // 🔥 Método corregido (antes generaba error)
  getCustomer(id: number): Observable<CustomersResponseI> {
    return this.getCustomerById(id);
  }

  getAllCustomers(): Observable<CustomersResponseI[]> {
    return this.http.get<CustomersResponseI[]>(this.baseUrl).pipe(
      tap(customers => this.customersSubject.next(customers)),
      catchError(error => throwError(() => error))
    );
  }

  getCustomerById(id: number): Observable<CustomersResponseI> {
    return this.http.get<CustomersResponseI>(`${this.baseUrl}${id}/`).pipe(
      catchError(error => throwError(() => error))
    );
  }

  createCustomer(customer: CustomerI): Observable<CustomersResponseI> {
    return this.http.post<CustomersResponseI>(this.baseUrl, customer).pipe(
      tap(() => this.refreshCustomers()),
      catchError(error => throwError(() => error))
    );
  }

  updateCustomer(id: number, customer: Partial<CustomerI>): Observable<CustomersResponseI> {
    return this.http.put<CustomersResponseI>(`${this.baseUrl}${id}/`, customer).pipe(
      tap(() => this.refreshCustomers()),
      catchError(error => throwError(() => error))
    );
  }

  partialUpdateCustomer(id: number, customer: Partial<CustomerI>): Observable<CustomersResponseI> {
    return this.http.patch<CustomersResponseI>(`${this.baseUrl}${id}/`, customer).pipe(
      tap(() => this.refreshCustomers()),
      catchError(error => throwError(() => error))
    );
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${id}/`).pipe(
      tap(() => this.refreshCustomers()),
      catchError(error => throwError(() => error))
    );
  }

  refreshCustomers(): void {
    this.getAllCustomers().subscribe();
  }
}