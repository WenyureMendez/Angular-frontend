import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { InsuranceService } from '../../../../services/insurance.service';
import { VehicleService } from '../../../../services/vehicle.service';
import { VehiclesResponseI } from '../../../../models/vehicle';
import { InsuranceCreateI } from '../../../../models/insurance';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-insurance',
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
export class CreateInsuranceComponent implements OnInit {

  insuranceForm!: FormGroup;
  vehicles: VehiclesResponseI[] = [];

  constructor(
    private fb: FormBuilder,
    private insuranceService: InsuranceService,
    private vehicleService: VehicleService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.insuranceForm = this.fb.group({
      company_name: ['', Validators.required],
      policy_number: ['', Validators.required],
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      vehicle: [null, Validators.required]   // inicializamos como null
    });

    this.loadVehicles();
  }

  loadVehicles() {
    this.vehicleService.getAllVehicles().subscribe({
      next: (data) => this.vehicles = data,
      error: (err) => console.error(err)
    });
  }

  submitForm(): void {
    if (this.insuranceForm.invalid) {
      this.insuranceForm.markAllAsTouched();
      return;
    }

    const vehicleId = Number(this.insuranceForm.value.vehicle);
    if (!vehicleId) {
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Debe seleccionar un vehículo' });
      return;
    }

    const data: InsuranceCreateI = {
      company_name: this.insuranceForm.value.company_name,
      policy_number: this.insuranceForm.value.policy_number,
      start_date: this.insuranceForm.value.start_date,
      end_date: this.insuranceForm.value.end_date,
      vehicle: vehicleId
    };

    this.insuranceService.create(data).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Seguro creado', detail: 'El seguro se ha registrado correctamente' });
        setTimeout(() => this.router.navigate(['/insurances']), 1000);
      },
      error: err => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar el seguro' });
        console.error(err);
      }
    });
  }
}
