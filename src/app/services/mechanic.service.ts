// src/app/services/mechanic.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { MechanicI, MechanicsResponseI } from '../models/mechanic';

@Injectable({
  providedIn: 'root'
})
export class MechanicService {

  private apiUrl = 'http://localhost:8000/api/mechanics/';

  private mechanicsSubject = new BehaviorSubject<MechanicsResponseI[]>([]);
  mechanics$ = this.mechanicsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // 🔹 FIX: compatibilidad con tus componentes
  getAll(): Observable<MechanicsResponseI[]> {
    return this.getAllMechanics();
  }

  // Obtener todos los mecánicos
  getAllMechanics(): Observable<MechanicsResponseI[]> {
    return this.http.get<MechanicsResponseI[]>(this.apiUrl).pipe(
      tap((data) => this.mechanicsSubject.next(data)),
      catchError((err) => throwError(() => err))
    );
  }

  // Obtener mecánico por ID
  getMechanicById(id: number): Observable<MechanicsResponseI> {
    return this.http.get<MechanicsResponseI>(`${this.apiUrl}${id}/`);
  }

  // Crear mecánico
  createMechanic(data: MechanicI): Observable<MechanicsResponseI> {
    return this.http.post<MechanicsResponseI>(this.apiUrl, data).pipe(
      tap((newMechanic) => {
        const current = this.mechanicsSubject.value;
        this.mechanicsSubject.next([...current, newMechanic]);
      })
    );
  }

  // Actualizar mecánico (PUT)
  updateMechanic(id: number, data: Partial<MechanicI>): Observable<MechanicsResponseI> {
    return this.http.put<MechanicsResponseI>(`${this.apiUrl}${id}/`, data).pipe(
      tap((updated) => {
        const updatedList = this.mechanicsSubject.value.map(m =>
          m.id === id ? updated : m
        );
        this.mechanicsSubject.next(updatedList);
      })
    );
  }

  // Actualización parcial (PATCH)
  partialUpdateMechanic(id: number, data: Partial<MechanicI>): Observable<MechanicsResponseI> {
    return this.http.patch<MechanicsResponseI>(`${this.apiUrl}${id}/`, data);
  }

  // Eliminar mecánico
  deleteMechanic(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => {
        const filtered = this.mechanicsSubject.value.filter(m => m.id !== id);
        this.mechanicsSubject.next(filtered);
      })
    );
  }
}
