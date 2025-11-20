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
import { PaymentService } from '../../../../services/payment.service';
import { PaymentResponseI } from '../../../../models/payment';

@Component({
  selector: 'app-payment-getall',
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

  payments: PaymentResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  // 🟢 DICCIONARIO NUEVO
  paymentMethodLabels: any = {
    CASH: 'Efectivo',
    TRANSFER: 'Transferencia',
    CARD: 'Tarjeta'
  };

  constructor(
    private paymentService: PaymentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPayments();
    this.subscription.add(
      this.paymentService.payments$.subscribe(list => {
        this.payments = list;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadPayments(): void {
    this.loading = true;
    this.subscription.add(
      this.paymentService.getAllPayments().subscribe({
        next: (data) => {
          this.payments = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading payments:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los pagos'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(payment: PaymentResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar el pago #${payment.id}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deletePayment(payment.id!);
      }
    });
  }

  deletePayment(id: number): void {
    this.subscription.add(
      this.paymentService.deletePayment(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Pago eliminado correctamente'
          });
        },
        error: (err) => {
          console.error('Error deleting payment:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el pago'
          });
        }
      })
    );
  }
}
