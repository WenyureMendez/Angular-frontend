import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { CustomerService } from '../../../../services/customer.service';
import { CustomerI } from '../../../../models/customer';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-customer',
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
export class CreateCustomerComponent implements OnInit {

  customerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.customerForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      status: ['ACTIVE', Validators.required]
    });
  }

  submitForm(): void {
  if (this.customerForm.invalid) {
    this.customerForm.markAllAsTouched();
    return;
  }

  console.log("FORM SEND:", this.customerForm.value); // 👈 Agregar esto

  const customerData: CustomerI = this.customerForm.value;

  this.customerService.createCustomer(customerData).subscribe({
    next: () => {
      this.messageService.add({
        severity: 'success',
        summary: 'Cliente creado',
        detail: 'El cliente se ha registrado correctamente'
      });

      setTimeout(() => {
        this.router.navigate(['/customers']);
      }, 1200);
    },
    error: (err) => {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo crear el cliente'
      });
      console.error("ERROR BACKEND:", err.error);   // 👈 Importante
    }
  });
}
}