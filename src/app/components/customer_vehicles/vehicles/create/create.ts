import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { VehicleService } from '../../../../services/vehicle.service';
import { CustomerService } from '../../../../services/customer.service';

import { VehicleI } from '../../../../models/vehicle';
import { CustomersResponseI } from '../../../../models/customer';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-vehicle',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    InputTextModule,
    ButtonModule
  ],
  providers: [MessageService],
  templateUrl: './create.html',
  styleUrls: ['./create.css']
})
export class CreateVehicleComponent implements OnInit {

  vehicleForm!: FormGroup;
  customers: CustomersResponseI[] = [];

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private customerService: CustomerService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.vehicleForm = this.fb.group({
      brand: ['', Validators.required],
      model: ['', Validators.required],
      plate: ['', Validators.required],
      status: ['AVAILABLE', Validators.required],
      customer: ['', Validators.required],
    });

    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getAllCustomers().subscribe({
      next: (res) => this.customers = res,
      error: (err) => console.error(err)
    });
  }

  submitForm(): void {
    if (this.vehicleForm.invalid) {
      this.vehicleForm.markAllAsTouched();
      return;
    }
    const vehicleData: VehicleI = {
      ...this.vehicleForm.value,
      customer: Number(this.vehicleForm.value.customer)
    };

    this.vehicleService.createVehicle(vehicleData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Vehículo creado',
          detail: 'El vehículo se ha registrado correctamente'
        });

        setTimeout(() => {
          this.router.navigate(['/vehicles']);
        }, 1000);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo registrar el vehículo'
        });
        console.error(err);
      }
    });
  }
}