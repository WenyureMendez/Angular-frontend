import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { WorkorderSparepartService } from '../../../../services/workorder-sparepart.service';
import { WorkorderSparepartResponseI } from '../../../../models/workorder-sparepart';

@Component({
  selector: 'app-workorder-sparepart-getall',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, Button, ConfirmDialog, Toast],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html',
  styleUrls: ['./getall.css']
})
export class Getall implements OnInit, OnDestroy {
  workorderSpareparts: WorkorderSparepartResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private workorderSparepartService: WorkorderSparepartService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadWorkorderSpareparts();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadWorkorderSpareparts(): void {
    this.loading = true;
    this.subscription.add(
      this.workorderSparepartService.getAllWorkorderSpareparts().subscribe({
        next: (data) => {
          this.workorderSpareparts = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando repuestos:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los repuestos'
          });
          this.loading = false;
        }
      })
    );
  }

  getWorkorderId(ws: WorkorderSparepartResponseI): number {
    return typeof ws.workorder === 'number' ? ws.workorder : ws.workorder.id!;
  }

  confirmDelete(ws: WorkorderSparepartResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el repuesto "${ws.sparepart.name}" de la orden #${this.getWorkorderId(ws)}?`,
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
      this.workorderSparepartService.deleteWorkorderSparepart(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Repuesto eliminado correctamente'
          });
          this.loadWorkorderSpareparts();
        },
        error: (error) => {
          console.error('Error eliminando repuesto:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el repuesto'
          });
        }
      })
    );
  }
}
