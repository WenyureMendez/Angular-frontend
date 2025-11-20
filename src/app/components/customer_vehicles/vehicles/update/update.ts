import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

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
  selector: 'app-update-vehicle',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    InputTextModule,
    ButtonModule
  ],
  providers: [MessageService],
  templateUrl: './update.html',
  styleUrls: ['./update.css']
})
export class UpdateVehicleComponent implements OnInit {

  vehicleForm!: FormGroup;
  customers: CustomersResponseI[] = [];
  vehicleId!: number;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private customerService: CustomerService,
    private router: Router,
    private route: ActivatedRoute,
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

    this.vehicleId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCustomers();
    this.loadVehicle();
  }

  loadCustomers() {
    this.customerService.getAllCustomers().subscribe({
      next: res => this.customers = res,
      error: err => console.error(err)
    });
  }

  loadVehicle() {
    this.vehicleService.getVehicleById(this.vehicleId).subscribe({
      next: vehicle => {
        this.vehicleForm.patchValue({
          brand: vehicle.brand,
          model: vehicle.model,
          plate: vehicle.plate,
          status: vehicle.status,
          customer: typeof vehicle.customer === 'number' ? vehicle.customer : vehicle.customer.id
        });
      },
      error: err => console.error(err)
    });
  }

  submitForm(): void {
    if (this.vehicleForm.invalid) {
      this.vehicleForm.markAllAsTouched();
      return;
    }

    const vehicleData: Partial<VehicleI> = this.vehicleForm.value;

    this.vehicleService.updateVehicle(this.vehicleId, vehicleData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Vehículo actualizado',
          detail: 'El vehículo se ha modificado correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/vehicles']);
        }, 1000);
      },
      error: err => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar el vehículo'
        });
        console.error(err);
      }
    });
  }
}
