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
import { MechanicService } from '../../../../services/mechanic.service';
import { MechanicsResponseI } from '../../../../models/mechanic';

@Component({
  selector: 'app-mechanic-getall',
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
  mechanics: MechanicsResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  // 🟢 DICCIONARIO NUEVO PARA MOSTRAR ESTADO EN ESPAÑOL
  mechanicStatusLabels: any = {
    ACTIVE: 'Activo',
    INACTIVE: 'Inactivo'
  };

  constructor(
    private mechanicService: MechanicService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadMechanics();

    this.subscription.add(
      this.mechanicService.mechanics$.subscribe(mechanics => {
        this.mechanics = mechanics;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadMechanics(): void {
    this.loading = true;
    this.subscription.add(
      this.mechanicService.getAllMechanics().subscribe({
        next: (mechanics) => {
          this.mechanics = mechanics;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading mechanics:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los mecánicos'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(mechanic: MechanicsResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar al mecánico ${mechanic.first_name} ${mechanic.last_name}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteMechanic(mechanic.id!);
      }
    });
  }

  deleteMechanic(id: number): void {
    this.subscription.add(
      this.mechanicService.deleteMechanic(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Mecánico eliminado correctamente'
          });
        },
        error: (error) => {
          console.error('Error deleting mechanic:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el mecánico'
          });
        }
      })
    );
  }
}
