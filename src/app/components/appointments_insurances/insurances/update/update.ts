import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { InsuranceService } from '../../../../services/insurance.service';
import { VehicleService } from '../../../../services/vehicle.service';
import { VehiclesResponseI } from '../../../../models/vehicle';
import { InsuranceCreateI, InsuranceI } from '../../../../models/insurance';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-update-insurance',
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
export class UpdateInsuranceComponent implements OnInit {

  insuranceForm!: FormGroup;
  vehicles: VehiclesResponseI[] = [];
  insuranceId!: number;

  constructor(
    private fb: FormBuilder,
    private insuranceService: InsuranceService,
    private vehicleService: VehicleService,
    private router: Router,
    private route: ActivatedRoute,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.insuranceForm = this.fb.group({
      company_name: ['', Validators.required],
      policy_number: ['', Validators.required],
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      vehicle: [null, Validators.required]
    });

    // Tomamos el id desde la ruta
    this.insuranceId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadVehicles();
    this.loadInsurance(); // <-- aquí cargamos los datos existentes
  }

  loadVehicles() {
    this.vehicleService.getAllVehicles().subscribe({
      next: (data: VehiclesResponseI[]) => this.vehicles = data,
      error: (err: any) => console.error(err)
    });
  }

  loadInsurance() {
    this.insuranceService.getById(this.insuranceId).subscribe({
      next: (insurance: InsuranceI) => {
        // Aquí rellenamos el formulario con los datos existentes
        this.insuranceForm.patchValue({
          company_name: insurance.company_name,
          policy_number: insurance.policy_number,
          start_date: insurance.start_date,
          end_date: insurance.end_date,
          vehicle: insurance.vehicle?.id ?? null
        });
      },
      error: (err: any) => console.error(err)
    });
  }

  submitForm(): void {
    if (this.insuranceForm.invalid) {
      this.insuranceForm.markAllAsTouched();
      return;
    }

    const data: InsuranceCreateI = {
      company_name: this.insuranceForm.value.company_name,
      policy_number: this.insuranceForm.value.policy_number,
      start_date: this.insuranceForm.value.start_date,
      end_date: this.insuranceForm.value.end_date,
      vehicle: Number(this.insuranceForm.value.vehicle)
    };

    this.insuranceService.updateInsurance(this.insuranceId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Seguro actualizado',
          detail: 'El seguro se ha modificado correctamente'
        });
        setTimeout(() => this.router.navigate(['/insurances']), 1000);
      },
      error: (err: any) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar el seguro'
        });
        console.error(err);
      }
    });
  }
}
