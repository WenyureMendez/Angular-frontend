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
import { SparepartService } from '../../../services/sparepart.service';
import { SparepartResponseI } from '../../../models/sparepart';

@Component({
  selector: 'app-sparepart-getall',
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

  spareparts: SparepartResponseI[] = [];
  loading = false;

  private subscription = new Subscription();

  constructor(
    private sparepartService: SparepartService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadSpareparts();
    this.subscription.add(
      this.sparepartService.spareparts$.subscribe((spareparts) => {
        this.spareparts = spareparts;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  loadSpareparts(): void {
    this.loading = true;

    this.subscription.add(
      this.sparepartService.getAllSpareparts().subscribe({
        next: (spareparts) => {
          console.log("DATOS RECIBIDOS:", spareparts);
          this.spareparts = spareparts;
          this.loading = false;
        },
        error: () => {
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
  confirmDelete(sparepart: SparepartResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar el repuesto "${sparepart.name}"?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteSparepart(sparepart.id!);
      }
    });
  }
  deleteSparepart(id: number): void {
    this.subscription.add(
      this.sparepartService.deleteSparepart(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Repuesto eliminado correctamente'
          });
        },
        error: () => {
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
