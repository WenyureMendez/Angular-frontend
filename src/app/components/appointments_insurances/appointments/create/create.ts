import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AppointmentService } from '../../../../services/appointment.service';
import { CustomerService } from '../../../../services/customer.service';
import { VehicleService } from '../../../../services/vehicle.service';
import { MechanicService } from '../../../../services/mechanic.service';

import { AppointmentI } from '../../../../models/appointment';
import { CustomersResponseI } from '../../../../models/customer';
import { VehiclesResponseI } from '../../../../models/vehicle';
import { MechanicsResponseI } from '../../../../models/mechanic';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-appointment',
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
export class CreateAppointmentComponent implements OnInit {

  appointmentForm!: FormGroup;

  customers: CustomersResponseI[] = [];
  vehicles: VehiclesResponseI[] = [];
  mechanics: MechanicsResponseI[] = [];

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private customerService: CustomerService,
    private vehicleService: VehicleService,
    private mechanicService: MechanicService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.appointmentForm = this.fb.group({
      appointment_date: ['', Validators.required],
      reason: ['', Validators.required],
      customer: ['', Validators.required],
      vehicle: ['', Validators.required],
      mechanic: ['', Validators.required]
    });

    this.loadSelectData();
  }

  loadSelectData() {
    this.customerService.getAllCustomers().subscribe({
      next: (data) => this.customers = data
    });

    this.vehicleService.getAllVehicles().subscribe({
      next: (data) => this.vehicles = data
    });

    this.mechanicService.getAllMechanics().subscribe({
      next: (data) => this.mechanics = data
    });
  }

  submitForm(): void {
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    const appointmentData: AppointmentI = this.appointmentForm.value;

    this.appointmentService.createAppointment(appointmentData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Cita creada',
          detail: 'La cita se registró correctamente'
        });

        setTimeout(() => {
          this.router.navigate(['/appointments']);
        }, 1200);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear la cita'
        });
      }
    });
  }
}
