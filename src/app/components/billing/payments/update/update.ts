import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { PaymentService } from '../../../../services/payment.service';
import { InvoiceService } from '../../../../services/invoice.service';

import { PaymentI } from '../../../../models/payment';
import { InvoiceResponseI } from '../../../../models/invoice';

import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-update-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ToastModule, ButtonModule, InputTextModule],
  providers: [MessageService],
  templateUrl: './update.html',
  styleUrls: ['./update.css']
})
export class UpdatePaymentComponent implements OnInit {

  paymentForm!: FormGroup;
  invoices: InvoiceResponseI[] = [];
  paymentId!: number;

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
    private route: ActivatedRoute,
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

    this.paymentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPayment(this.paymentId);
  }

  loadInvoices() {
    this.invoiceService.getAllInvoices().subscribe({
      next: data => this.invoices = data,
      error: err => console.error(err)
    });
  }

  loadPayment(id: number) {
    this.paymentService.getPaymentById(id).subscribe({
      next: data => this.paymentForm.patchValue({
        invoices: data.invoices,
        amount: data.amount,
        payment_date: data.payment_date,
        method: data.method
      }),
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

    this.paymentService.updatePayment(this.paymentId, payload).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Pago actualizado', detail: 'El pago se ha actualizado correctamente' });
        setTimeout(() => this.router.navigate(['/payments']), 800);
      },
      error: err => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el pago' });
      }
    });
  }
}
