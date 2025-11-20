// src/app/services/service.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { ServiceI, ServiceResponseI } from '../models/service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  getAllServices() {
    throw new Error('Method not implemented.');
  }

  private apiUrl = 'http://localhost:8000/api/services/';

  private servicesSubject = new BehaviorSubject<ServiceResponseI[]>([]);
  services$ = this.servicesSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Obtener todos los servicios (CORREGIDO)
  getAll(): Observable<ServiceResponseI[]> {
    return this.http.get<ServiceResponseI[]>(this.apiUrl).pipe(
      tap((data) => this.servicesSubject.next(data)),
      catchError((err) => {
        console.error('Error en getAll:', err);
        return throwError(() => err);
      })
    );
  }

  // Obtener un servicio por ID
  getServiceById(id: number): Observable<ServiceResponseI> {
    return this.http.get<ServiceResponseI>(`${this.apiUrl}${id}/`).pipe(
      catchError((err) => {
        console.error('Error en getServiceById:', err);
        return throwError(() => err);
      })
    );
  }

  // Crear servicio
  createService(data: ServiceI): Observable<ServiceResponseI> {
    return this.http.post<ServiceResponseI>(this.apiUrl, data).pipe(
      tap((newService) => {
        const current = this.servicesSubject.value;
        this.servicesSubject.next([...current, newService]);
      }),
      catchError((err) => {
        console.error('Error en createService:', err);
        return throwError(() => err);
      })
    );
  }

  // Actualizar servicio (PUT)
  updateService(id: number, data: Partial<ServiceI>): Observable<ServiceResponseI> {
    return this.http.put<ServiceResponseI>(`${this.apiUrl}${id}/`, data).pipe(
      tap((updated) => {
        const updatedList = this.servicesSubject.value.map(s =>
          (s as any).id === id ? updated : s
        );
        this.servicesSubject.next(updatedList);
      }),
      catchError((err) => {
        console.error('Error en updateService:', err);
        return throwError(() => err);
      })
    );
  }

  // Actualización parcial (PATCH)
  partialUpdateService(id: number, data: Partial<ServiceI>): Observable<ServiceResponseI> {
    return this.http.patch<ServiceResponseI>(`${this.apiUrl}${id}/`, data).pipe(
      tap((updated) => {
        const updatedList = this.servicesSubject.value.map(s =>
          (s as any).id === id ? updated : s
        );
        this.servicesSubject.next(updatedList);
      }),
      catchError((err) => {
        console.error('Error en partialUpdateService:', err);
        return throwError(() => err);
      })
    );
  }

  // Eliminar servicio
  deleteService(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => {
        const filtered = this.servicesSubject.value.filter(s => (s as any).id !== id);
        this.servicesSubject.next(filtered);
      }),
      catchError((err) => {
        console.error('Error en deleteService:', err);
        return throwError(() => err);
      })
    );
  }
}
