// src/app/services/insurance.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { InsuranceI, InsuranceCreateI } from '../models/insurance';

@Injectable({
  providedIn: 'root'
})
export class InsuranceService {
  private apiUrl = 'http://127.0.0.1:8000/api/insurances/';
  private _insurances = new BehaviorSubject<InsuranceI[]>([]);
  insurances$ = this._insurances.asObservable();

  constructor(private http: HttpClient) {}

  // Obtener todos los seguros
  getAllInsurances(): Observable<InsuranceI[]> {
    return this.http.get<InsuranceI[]>(this.apiUrl).pipe(
      tap(list => this._insurances.next(list))
    );
  }

  // Obtener un seguro por ID
  getById(id: number): Observable<InsuranceI> {
    return this.http.get<InsuranceI>(`${this.apiUrl}${id}/`);
  }

  // Crear un seguro
  create(data: InsuranceCreateI): Observable<InsuranceI> {
    return this.http.post<InsuranceI>(this.apiUrl, data).pipe(
      tap(() => this.getAllInsurances().subscribe())
    );
  }

  // Actualizar un seguro
  updateInsurance(id: number, data: InsuranceCreateI): Observable<InsuranceI> {
    return this.http.put<InsuranceI>(`${this.apiUrl}${id}/`, data).pipe(
      tap(() => this.getAllInsurances().subscribe())
    );
  }

  // Eliminar un seguro
  deleteInsurance(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => this.getAllInsurances().subscribe())
    );
  }
}
