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
import { WorkorderServiceService } from '../../../../services/workorder-service.service';
import { WorkorderServiceResponseI } from '../../../../models/workorder-service';

@Component({
  selector: 'app-workorder-service-getall',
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
export class WorkorderServiceGetall implements OnInit, OnDestroy {

  workorderServices: WorkorderServiceResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private workorderServiceService: WorkorderServiceService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadWorkorderServices();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadWorkorderServices(): void {
    this.loading = true;
    this.subscription.add(
      this.workorderServiceService.getAllWorkorderServices().subscribe({
        next: (data) => {
          console.log("DATA RECIBIDA:", data);
          this.workorderServices = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading workorder services:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los servicios de órdenes'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(ws: WorkorderServiceResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el servicio "${ws.service.name}" de la orden #${ws.workorder.id}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.delete(ws.id!)
    });
  }

  delete(id: number): void {
    this.subscription.add(
      this.workorderServiceService.deleteWorkorderService(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Servicio eliminado correctamente'
          });
          this.loadWorkorderServices();
        },
        error: (error) => {
          console.error('Error deleting workorder service:', error);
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
