import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { WorkorderServiceI, WorkorderServiceResponseI } from '../models/workorder-service';

@Injectable({
  providedIn: 'root'
})
export class WorkorderServiceService {

  private baseUrl = 'http://localhost:8000/api/workorders/workorderservices/';

  constructor(private http: HttpClient) {}

  // ✔ Método corregido para que el componente pueda usar .subscribe()
  getById(id: number): Observable<WorkorderServiceResponseI> {
    return this.http
      .get<WorkorderServiceResponseI>(`${this.baseUrl}${id}/`)
      .pipe(catchError(error => throwError(() => error)));
  }

  getAllWorkorderServices(): Observable<WorkorderServiceResponseI[]> {
    return this.http.get<WorkorderServiceResponseI[]>(this.baseUrl)
      .pipe(catchError(error => throwError(() => error)));
  }

  getWorkorderServiceById(id: number): Observable<WorkorderServiceResponseI> {
    return this.http.get<WorkorderServiceResponseI>(`${this.baseUrl}${id}/`)
      .pipe(catchError(error => throwError(() => error)));
  }

  createWorkorderService(ws: WorkorderServiceI): Observable<WorkorderServiceResponseI> {
    return this.http.post<WorkorderServiceResponseI>(this.baseUrl, ws)
      .pipe(catchError(error => throwError(() => error)));
  }

  updateWorkorderService(id: number, ws: Partial<WorkorderServiceI>): Observable<WorkorderServiceResponseI> {
    return this.http.put<WorkorderServiceResponseI>(`${this.baseUrl}${id}/`, ws)
      .pipe(catchError(error => throwError(() => error)));
  }

  deleteWorkorderService(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${id}/`)
      .pipe(catchError(error => throwError(() => error)));
  }
}
