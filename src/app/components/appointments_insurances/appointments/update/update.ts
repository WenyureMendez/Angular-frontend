// src/app/components/appointments_insurances/appointments/update/update.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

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
  selector: 'app-update-appointment',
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
export class UpdateAppointmentComponent implements OnInit {

  appointmentForm!: FormGroup;
  customers: CustomersResponseI[] = [];
  vehicles: VehiclesResponseI[] = [];
  mechanics: MechanicsResponseI[] = [];
  appointmentId!: number;

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private customerService: CustomerService,
    private vehicleService: VehicleService,
    private mechanicService: MechanicService,
    private router: Router,
    private route: ActivatedRoute,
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

    this.appointmentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadSelectData();
    this.loadAppointment();
  }

  loadSelectData() {
    this.customerService.getAllCustomers().subscribe({
      next: (data) => this.customers = data,
      error: (err) => console.error(err)
    });

    this.vehicleService.getAllVehicles().subscribe({
      next: (data) => this.vehicles = data,
      error: (err) => console.error(err)
    });

    this.mechanicService.getAllMechanics().subscribe({
      next: (data) => this.mechanics = data,
      error: (err) => console.error(err)
    });
  }

  loadAppointment() {
    this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
      next: (appointment) => {
        this.appointmentForm.patchValue({
          appointment_date: appointment.appointment_date,
          reason: appointment.reason,
          customer: typeof appointment.customer === 'number' ? appointment.customer : appointment.customer.id,
          vehicle: typeof appointment.vehicle === 'number' ? appointment.vehicle : appointment.vehicle.id,
          mechanic: typeof appointment.mechanic === 'number' ? appointment.mechanic : appointment.mechanic.id
        });
      },
      error: (err) => console.error(err)
    });
  }

  submitForm(): void {
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    const appointmentData: Partial<AppointmentI> = this.appointmentForm.value;

    this.appointmentService.updateAppointment(this.appointmentId, appointmentData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Cita actualizada',
          detail: 'La cita se ha modificado correctamente'
        });

        setTimeout(() => {
          this.router.navigate(['/appointments']);
        }, 1200);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar la cita'
        });
        console.error(err);
      }
    });
  }
}
