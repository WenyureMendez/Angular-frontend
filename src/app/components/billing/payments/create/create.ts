import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { PaymentService } from '../../../../services/payment.service';
import { InvoiceService } from '../../../../services/invoice.service';

import { PaymentI } from '../../../../models/payment';
import { InvoiceResponseI } from '../../../../models/invoice';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-payment',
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
export class CreatePaymentComponent implements OnInit {

  paymentForm!: FormGroup;
  invoices: InvoiceResponseI[] = [];

  // Métodos de pago en español (backend recibe inglés)
  paymentMethods = [
    { label: 'Efectivo', value: 'CASH' },
    { label: 'Tarjeta', value: 'CARD' },
    { label: 'Transferencia', value: 'TRANSFER' },
    { label: 'Otro', value: 'OTHER' }
  ];

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private invoiceService: InvoiceService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.paymentForm = this.fb.group({
      invoices: [null, Validators.required],
      amount: ['', Validators.required],
      payment_date: ['', Validators.required],
      method: ['CASH', Validators.required],
    });

    this.loadInvoices();
  }

  loadInvoices() {
    this.invoiceService.getAllInvoices().subscribe({
      next: data => this.invoices = data,
      error: err => console.error(err)
    });
  }

  submitForm(): void {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    const payload: PaymentI = {
      invoices: Number(this.paymentForm.value.invoices),
      amount: Number(this.paymentForm.value.amount),
      payment_date: this.paymentForm.value.payment_date,
      method: this.paymentForm.value.method,
    };

    console.log("PAYLOAD enviado:", payload);

    this.paymentService.createPayment(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Pago registrado',
          detail: 'El pago se ha creado correctamente'
        });

        setTimeout(() => this.router.navigate(['/payments']), 800);
      },
      error: err => {
        console.error("ERROR:", err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo registrar el pago'
        });
      }
    });
  }
}
