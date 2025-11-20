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
import { WorkorderService } from '../../../../services/workorder.service';
import { WorkorderResponseI } from '../../../../models/workorder';

@Component({
  selector: 'app-workorder-getall',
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
  workorders: WorkorderResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private workorderService: WorkorderService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadWorkorders();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadWorkorders(): void {
    this.loading = true;
    this.subscription.add(
      this.workorderService.getAllWorkorders().subscribe({
        next: (data: WorkorderResponseI[]) => {
          this.workorders = data;
          this.loading = false;
        },
        error: (error: any) => {
          console.error('Error loading workorders:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las órdenes de trabajo'
          });
          this.loading = false;
        }
      })
    );
  }

  // ✅ Convertir estado inglés → español
  translateStatus(status: string): string {
    const map: any = {
      'ACTIVE': 'Activa',
      'INACTIVE': 'Inactiva',
      'FINISHED': 'Finalizada'
    };
    return map[status] ?? status;
  }

  confirmDelete(workorder: WorkorderResponseI): void {
    this.confirmationService.confirm({
      message: `¿Desea eliminar la orden de trabajo #${workorder.id}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteWorkorder(workorder.id!);
      }
    });
  }

  deleteWorkorder(id: number): void {
    this.subscription.add(
      this.workorderService.delete(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Orden de trabajo eliminada correctamente'
          });
          this.loadWorkorders();
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la orden de trabajo'
          });
        }
      })
    );
  }
}
