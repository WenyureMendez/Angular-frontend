// src/app/services/appointment.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { AppointmentI, AppointmentResponseI } from '../models/appointment';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  getAll() {
    throw new Error('Method not implemented.');
  }
  private baseUrl = 'http://127.0.0.1:8000/api/appointments_insurances/appointments';
  private appointmentsSubject = new BehaviorSubject<AppointmentResponseI[]>([]);
  public appointments$ = this.appointmentsSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Obtener todos los appointments (citas)
   * Compatible con respuesta paginada o lista simple
   */
  getAllAppointments(): Observable<AppointmentResponseI[]> {
    return this.http.get<any>(`${this.baseUrl}/`)
      .pipe(
        map(response => {
          if (Array.isArray(response)) {
            return response;
          } else if (response && Array.isArray(response.results)) {
            return response.results;
          } else {
            console.warn('Formato de respuesta inesperado:', response);
            return [];
          }
        }),
        tap(appointments => {
          console.log('Fetched appointments:', appointments);
          this.appointmentsSubject.next(appointments);
        }),
        catchError(error => {
          console.error('Error fetching appointments:', error);
          return throwError(() => error);
        })
      );
  }

 
  getAppointmentById(id: number): Observable<AppointmentResponseI> {
    return this.http.get<AppointmentResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching appointment:', error);
          return throwError(() => error);
        })
      );
  }

  
  createAppointment(appointment: AppointmentI): Observable<AppointmentResponseI> {
    return this.http.post<AppointmentResponseI>(`${this.baseUrl}/`, appointment)
      .pipe(
        tap(response => {
          console.log('Appointment created:', response);
          this.refreshAppointments();
        }),
        catchError(error => {
          console.error('Error creating appointment:', error);
          return throwError(() => error);
        })
      );
  }


  updateAppointment(id: number, appointment: Partial<AppointmentI>): Observable<AppointmentResponseI> {
    return this.http.put<AppointmentResponseI>(`${this.baseUrl}/${id}/`, appointment)
      .pipe(
        tap(response => {
          console.log('Appointment updated:', response);
          this.refreshAppointments();
        }),
        catchError(error => {
          console.error('Error updating appointment:', error);
          return throwError(() => error);
        })
      );
  }


  partialUpdateAppointment(id: number, appointment: Partial<AppointmentI>): Observable<AppointmentResponseI> {
    return this.http.patch<AppointmentResponseI>(`${this.baseUrl}/${id}/`, appointment)
      .pipe(
        tap(response => {
          console.log('Appointment partially updated:', response);
          this.refreshAppointments();
        }),
        catchError(error => {
          console.error('Error partially updating appointment:', error);
          return throwError(() => error);
        })
      );
  }

  
  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => {
          console.log('Appointment deleted:', id);
          this.refreshAppointments();
        }),
        catchError(error => {
          console.error('Error deleting appointment:', error);
          return throwError(() => error);
        })
      );
  }

  refreshAppointments(): void {
    this.getAllAppointments().subscribe({
      next: (appointments) => {
        this.appointmentsSubject.next(appointments);
      },
      error: (error) => {
        console.error('Error refreshing appointments:', error);
      }
    });
  }
}
