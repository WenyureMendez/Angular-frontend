import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Servicios
import { WorkorderService } from '../../../../services/workorder.service';
import { VehicleService } from '../../../../services/vehicle.service';
import { MechanicService } from '../../../../services/mechanic.service';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-workorder-create',
  standalone: true,
  templateUrl: './create.html',
  styleUrls: ['./create.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    InputTextModule
  ],
  providers: [MessageService]
})
export class WorkorderCreate implements OnInit {
  
  form!: FormGroup;
  mechanics: any[] = [];
  vehicles: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private workorderService: WorkorderService,
    private mechanicService: MechanicService,
    private vehicleService: VehicleService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      status: ['ACTIVE', Validators.required],
      vehicle_id: ['', Validators.required],
      mechanic_id: ['', Validators.required]
    });

    this.loadVehicles();
    this.loadMechanics();
  }

  loadVehicles(): void {
    this.vehicleService.getAll().subscribe({
      next: (data) => (this.vehicles = data),
      error: () => this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar los vehículos'
      })
    });
  }

  loadMechanics(): void {
    this.mechanicService.getAll().subscribe({
      next: (data) => (this.mechanics = data),
      error: () => this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar los mecánicos'
      })
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.workorderService.create(this.form.value).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Orden creada',
          detail: 'La orden de trabajo fue registrada correctamente'
        });

        setTimeout(() => this.router.navigate(['/workorders']), 1000);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear la orden'
        });
      }
    });
  }
}
