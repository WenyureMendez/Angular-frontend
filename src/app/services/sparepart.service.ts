import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { SparepartI, SparepartResponseI } from '../models/sparepart';

@Injectable({
  providedIn: 'root'
})
export class SparepartService {

  private sparepartsSubject = new BehaviorSubject<SparepartResponseI[]>([]);
  spareparts$ = this.sparepartsSubject.asObservable();

  private apiUrl = 'http://localhost:8000/api/spareparts/spareparts/';

  constructor(private http: HttpClient) {}

  // === GET ALL ===
  getAllSpareparts(): Observable<SparepartResponseI[]> {
    return this.http.get<SparepartResponseI[]>(this.apiUrl);
  }

  // === CREATE ===
  createSparepart(sparepartData: SparepartI): Observable<any> {
    return this.http.post(this.apiUrl, sparepartData);
  }

  // === UPDATE ===
  updateSparepart(sparepartId: number, data: SparepartI): Observable<any> {
    return this.http.put(`${this.apiUrl}${sparepartId}/`, data);
  }

  // === DELETE ===
  deleteSparepart(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}/`);
  }
}
