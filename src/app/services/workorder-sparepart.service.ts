import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, catchError, throwError, tap } from 'rxjs';
import { WorkorderSparepartI, WorkorderSparepartResponseI } from '../models/workorder-sparepart';

@Injectable({
  providedIn: 'root'
})
export class WorkorderSparepartService {

  private baseUrl = 'http://127.0.0.1:8000/api/workorders/workorderspareparts';
  private workorderSparepartsSubject = new BehaviorSubject<WorkorderSparepartResponseI[]>([]);
  public workorderSpareparts$ = this.workorderSparepartsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllWorkorderSpareparts(): Observable<WorkorderSparepartResponseI[]> {
    return this.http.get<WorkorderSparepartResponseI[]>(`${this.baseUrl}/`).pipe(
      tap(data => this.workorderSparepartsSubject.next(data)),
      catchError(error => throwError(() => error))
    );
  }

  /** 🔥 ESTE ES EL CORRECTO */
  getById(id: number): Observable<WorkorderSparepartResponseI> {
    return this.http.get<WorkorderSparepartResponseI>(`${this.baseUrl}/${id}/`).pipe(
      catchError(error => throwError(() => error))
    );
  }

  createWorkorderSparepart(data: WorkorderSparepartI): Observable<WorkorderSparepartResponseI> {
    return this.http.post<WorkorderSparepartResponseI>(`${this.baseUrl}/`, data).pipe(
      tap(() => this.refreshWorkorderSpareparts()),
      catchError(error => throwError(() => error))
    );
  }

  updateWorkorderSparepart(id: number, data: Partial<WorkorderSparepartI>): Observable<WorkorderSparepartResponseI> {
    return this.http.put<WorkorderSparepartResponseI>(`${this.baseUrl}/${id}/`, data).pipe(
      tap(() => this.refreshWorkorderSpareparts()),
      catchError(error => throwError(() => error))
    );
  }

  deleteWorkorderSparepart(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshWorkorderSpareparts()),
      catchError(error => throwError(() => error))
    );
  }

  refreshWorkorderSpareparts(): void {
    this.getAllWorkorderSpareparts().subscribe();
  }
}
