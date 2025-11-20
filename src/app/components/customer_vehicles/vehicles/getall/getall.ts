import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { VehicleService } from '../../../../services/vehicle.service';
import { VehiclesResponseI } from '../../../../models/vehicle';

@Component({
  selector: 'app-vehicle-getall',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
    Tooltip
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html',
  styleUrls: ['./getall.css'] // 👈 debía ser plural (styleUrls)
})
export class Getall implements OnInit, OnDestroy {
  vehiculos: VehiclesResponseI[] = [];
  cargando = false;
  private subscripcion = new Subscription();

  constructor(
    private vehicleService: VehicleService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.cargarVehiculos();

    // Suscribirse al BehaviorSubject para actualizaciones automáticas
    this.subscripcion.add(
      this.vehicleService.vehicles$.subscribe(vehiculos => {
        this.vehiculos = vehiculos;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscripcion.unsubscribe();
  }

  cargarVehiculos(): void {
    this.cargando = true;
    this.subscripcion.add(
      this.vehicleService.getAllVehicles().subscribe({
        next: (vehiculos) => {
          this.vehiculos = vehiculos;
          this.cargando = false;
          console.log('Vehículos cargados:', this.vehiculos);
        },
        error: (error) => {
          console.error('Error al cargar vehículos:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los vehículos'
          });
          this.cargando = false;
        }
      })
    );
  }

  confirmarEliminacion(vehiculo: VehiclesResponseI): void {
    const label = vehiculo.plate ?? `#${vehiculo.id}`; // 👈 propiedad correcta según tu backend
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar el vehículo "${label}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.eliminarVehiculo(vehiculo.id!);
      }
    });
  }

  eliminarVehiculo(id: number): void {
    this.subscripcion.add(
      this.vehicleService.deleteVehicle(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Vehículo eliminado correctamente'
          });
          this.vehicleService.refreshVehicles();
        },
        error: (error) => {
          console.error('Error al eliminar vehículo:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el vehículo'
          });
        }
      })
    );
  }
}
