import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { InvoiceService } from '../../../../services/invoice.service';
import { WorkorderService } from '../../../../services/workorder.service';
import { WorkorderResponseI } from '../../../../models/workorder';
import { InvoiceI } from '../../../../models/invoice';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-invoice',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    InputTextModule
  ],
  providers: [MessageService],
  templateUrl: './create.html',
  styleUrls: ['./create.css']
})
export class CreateInvoiceComponent implements OnInit {

  invoiceForm!: FormGroup;
  workorders: WorkorderResponseI[] = [];

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private workorderService: WorkorderService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.invoiceForm = this.fb.group({
      date: ['', Validators.required],
      total: ['', [Validators.required, Validators.min(0.01)]],
      workorder: [null, Validators.required]
    });

    this.loadWorkorders();
  }

  loadWorkorders() {
    this.workorderService.getAllWorkorders().subscribe({
      next: (data) => this.workorders = data,
      error: (err) => console.error(err)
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

    this.invoiceService.createInvoice(data).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Factura creada', detail: 'La factura se ha registrado correctamente' });
        setTimeout(() => this.router.navigate(['/invoices']), 1000);
      },
      error: err => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar la factura' });
        console.error(err);
      }
    });
  }
}
