import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { VehicleI, VehiclesResponseI } from '../models/vehicle';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  private baseUrl = 'http://localhost:8000/api/customers_vehicles/vehicles';
  private vehiclesSubject = new BehaviorSubject<VehiclesResponseI[]>([]);
  public vehicles$ = this.vehiclesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<VehiclesResponseI[]> {
    return this.getAllVehicles();
  }

  getAllVehicles(): Observable<VehiclesResponseI[]> {
    return this.http.get<VehiclesResponseI[]>(`${this.baseUrl}/`).pipe(
      tap(vehicles => this.vehiclesSubject.next(vehicles)),
      catchError(error => throwError(() => error))
    );
  }

  getVehicleById(id: number): Observable<VehiclesResponseI> {
    return this.http.get<VehiclesResponseI>(`${this.baseUrl}/${id}/`);
  }

  createVehicle(vehicle: VehicleI): Observable<VehiclesResponseI> {
    return this.http.post<VehiclesResponseI>(`${this.baseUrl}/`, vehicle).pipe(
      tap(() => this.refreshVehicles())
    );
  }

  updateVehicle(id: number, vehicle: Partial<VehicleI>): Observable<VehiclesResponseI> {
    return this.http.put<VehiclesResponseI>(`${this.baseUrl}/${id}/`, vehicle).pipe(
      tap(() => this.refreshVehicles())
    );
  }

  deleteVehicle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshVehicles())
    );
  }

  refreshVehicles(): void {
    this.getAllVehicles().subscribe({
      next: (vehicles) => this.vehiclesSubject.next(vehicles)
    });
  }
}
