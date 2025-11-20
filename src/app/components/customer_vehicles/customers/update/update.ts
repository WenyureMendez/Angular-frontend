import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { CustomerService } from '../../../../services/customer.service';
import { CustomerI } from '../../../../models/customer';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-update-customer',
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
export class UpdateCustomerComponent implements OnInit {

  customerForm!: FormGroup;
  customerId!: number;

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private router: Router,
    private route: ActivatedRoute,
    private messageService: MessageService
  ) {}

  async ngOnInit(): Promise<void> {
    this.customerId = Number(this.route.snapshot.paramMap.get('id'));

    this.customerForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      status: ['ACTIVE', Validators.required]
    });

    try {
      const customer = await firstValueFrom(this.customerService.getCustomerById(this.customerId));
      this.customerForm.patchValue(customer);
    } catch (err) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo cargar el cliente'
      });
      console.error(err);
    }
  }

  async submitForm(): Promise<void> {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    const updatedCustomer: CustomerI = this.customerForm.value;

    try {
      await firstValueFrom(this.customerService.updateCustomer(this.customerId, updatedCustomer));
      this.messageService.add({
        severity: 'success',
        summary: 'Cliente actualizado',
        detail: 'El cliente se ha actualizado correctamente'
      });

      setTimeout(() => {
        this.router.navigate(['/customers']);
      }, 1200);
    } catch (err) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo actualizar el cliente'
      });
      console.error(err);
    }
  }
}
