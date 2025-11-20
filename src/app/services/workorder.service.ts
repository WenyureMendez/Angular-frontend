import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { WorkorderI, WorkorderResponseI } from '../models/workorder';

@Injectable({
  providedIn: 'root'
})
export class WorkorderService {

  private apiUrl = 'http://localhost:8000/api/workorders/workorders/';

  constructor(private http: HttpClient) {}

  // Obtener todas las órdenes
  getAllWorkorders(): Observable<WorkorderResponseI[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map((response: any) => response.results ?? response)
    );
  }

  // Obtener una por ID
  getById(id: number): Observable<WorkorderResponseI> {
    return this.http.get<WorkorderResponseI>(`${this.apiUrl}${id}/`);
  }

  // Crear
  create(data: WorkorderI): Observable<WorkorderResponseI> {
    return this.http.post<WorkorderResponseI>(this.apiUrl, data);
  }

  // Actualizar
  updateWorkorder(id: number, data: WorkorderI): Observable<WorkorderResponseI> {
    return this.http.put<WorkorderResponseI>(`${this.apiUrl}${id}/`, data);
  }

  // Eliminar
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}/`);
  }
}
