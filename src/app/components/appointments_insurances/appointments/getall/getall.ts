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
import { AppointmentService } from '../../../../services/appointment.service';
import { AppointmentResponseI } from '../../../../models/appointment';

@Component({
  selector: 'app-appointment-getall',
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
  styleUrls: ['./getall.css']
})
export class Getall implements OnInit, OnDestroy {
  appointments: AppointmentResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private appointmentService: AppointmentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.subscription.add(
      this.appointmentService.getAllAppointments().subscribe({
        next: (apps) => {
          console.log('Citas cargadas desde backend:', apps);
        },
        error: (error) => {
          console.error('Error cargando citas:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las citas'
          });
          this.loading = false;
        }
      })
    );


    this.subscription.add(
      this.appointmentService.appointments$.subscribe(apps => {
        console.log('Citas actualizadas en el BehaviorSubject:', apps);
        this.appointments = apps;
        this.loading = false;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  confirmDelete(app: AppointmentResponseI): void {
    const label = app.reason ?? `#${app.id}`;
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar la cita "${label}"?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteAppointment(app.id!);
      }
    });
  }

  deleteAppointment(id: number): void {
    this.subscription.add(
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Cita eliminada correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando cita:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la cita'
          });
        }
      })
    );
  }
}
