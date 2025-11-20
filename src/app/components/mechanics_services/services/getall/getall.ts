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
import { ServiceService } from '../../../../services/service.service';
import { ServiceResponseI } from '../../../../models/service';

@Component({
  selector: 'app-service-getall',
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
  styleUrl: './getall.css'
})
export class Getall implements OnInit, OnDestroy {
  services: ServiceResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private serviceService: ServiceService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadServices();

    this.subscription.add(
      this.serviceService.services$.subscribe(services => {
        this.services = services;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadServices(): void {
    this.loading = true;

    this.subscription.add(
      this.serviceService.getAll().subscribe({
        next: (services: ServiceResponseI[]) => {
          this.services = services;
          this.loading = false;
        },
        error: (error: any) => {
          console.error('Error loading services:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los servicios'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(service: ServiceResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar el servicio ${service.name}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteService(service.id!);
      }
    });
  }

  deleteService(id: number): void {
    this.subscription.add(
      this.serviceService.deleteService(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Servicio eliminado correctamente'
          });
        },
        error: (error: any) => {
          console.error('Error deleting service:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el servicio'
          });
        }
      })
    );
  }
}
