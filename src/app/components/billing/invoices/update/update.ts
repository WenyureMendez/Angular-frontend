import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { InvoiceService } from '../../../../services/invoice.service';
import { WorkorderService } from '../../../../services/workorder.service';
import { WorkorderResponseI } from '../../../../models/workorder';
import { InvoiceI, InvoiceResponseI } from '../../../../models/invoice';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-update-invoice',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    InputTextModule
  ],
  providers: [MessageService],
  templateUrl: './update.html',
  styleUrls: ['./update.css']
})
export class UpdateInvoiceComponent implements OnInit {

  invoiceForm!: FormGroup;
  workorders: WorkorderResponseI[] = [];
  invoiceId!: number;

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private workorderService: WorkorderService,
    private router: Router,
    private route: ActivatedRoute,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.invoiceId = Number(this.route.snapshot.paramMap.get('id'));

    this.invoiceForm = this.fb.group({
      date: ['', Validators.required],
      total: ['', [Validators.required, Validators.min(0.01)]],
      workorder: [null, Validators.required]
    });

    this.loadWorkorders();
    this.loadInvoice();
  }

  loadWorkorders() {
    this.workorderService.getAllWorkorders().subscribe({
      next: (data: WorkorderResponseI[]) => this.workorders = data,
      error: (err: any) => console.error(err)
    });
  }

  loadInvoice() {
    this.invoiceService.getInvoiceById(this.invoiceId).subscribe({
      next: (invoice: InvoiceResponseI) => {
        this.invoiceForm.patchValue({
          date: invoice.date,
          total: invoice.total,
          workorder: invoice.workorder
        });
      },
      error: (err) => {
        console.error(err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar la factura' });
      }
    });
  }

  submitForm(): void {
    if (this.invoiceForm.invalid) {
      this.invoiceForm.markAllAsTouched();
      return;
    }

    const data: InvoiceI = {
      date: this.invoiceForm.value.date,
      total: this.invoiceForm.value.total,
      workorder: Number(this.invoiceForm.value.workorder)
    };

    this.invoiceService.updateInvoice(this.invoiceId, data).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Factura actualizada', detail: 'La factura se ha actualizado correctamente' });
        setTimeout(() => this.router.navigate(['/invoices']), 1000);
      },
      error: (err) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar la factura' });
        console.error(err);
      }
    });
  }
}
