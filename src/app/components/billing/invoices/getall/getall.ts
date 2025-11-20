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
import { InvoiceService } from '../../../../services/invoice.service';
import { InvoiceResponseI } from '../../../../models/invoice';

@Component({
  selector: 'app-invoice-getall',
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
  invoices: InvoiceResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private invoiceService: InvoiceService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadInvoices();
    this.subscription.add(
      this.invoiceService.invoices$.subscribe(data => {
        this.invoices = data;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadInvoices(): void {
    this.loading = true;
    this.subscription.add(
      this.invoiceService.getAllInvoices().subscribe({
        next: (data) => {
          this.invoices = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading invoices:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las facturas'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(invoice: InvoiceResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar la factura #${invoice.id}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteInvoice(invoice.id!);
      }
    });
  }

  deleteInvoice(id: number): void {
    this.subscription.add(
      this.invoiceService.deleteInvoice(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Factura eliminada correctamente'
          });
        },
        error: (err) => {
          console.error('Error deleting invoice:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la factura'
          });
        }
      })
    );
  }
}
