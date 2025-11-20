import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Servicios
import { WorkorderService } from '../../../../services/workorder.service';
import { VehicleService } from '../../../../services/vehicle.service';
import { MechanicService } from '../../../../services/mechanic.service';

// Modelos
import { WorkorderI } from '../../../../models/workorder';
import { VehiclesResponseI } from '../../../../models/vehicle';
import { MechanicsResponseI } from '../../../../models/mechanic';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-update-workorder',
  standalone: true,
  templateUrl: './update.html',
  styleUrls: ['./update.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    InputTextModule,
    ButtonModule
  ],
  providers: [MessageService]
})
export class UpdateWorkorderComponent implements OnInit {

  form!: FormGroup;
  workorderId!: number;
  loading = true;

  vehicles: VehiclesResponseI[] = [];
  mechanics: MechanicsResponseI[] = [];

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private workorderService: WorkorderService,
    private vehicleService: VehicleService,
    private mechanicService: MechanicService,
    private router: Router,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.workorderId = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      vehicle: [null, Validators.required],
      mechanic: [null, Validators.required],
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      status: ['ACTIVE', Validators.required]
    });

    this.loadData();
  }

  loadData(): void {
    // Cargar vehículos
    this.vehicleService.getAll().subscribe(v => this.vehicles = v);

    // Cargar mecánicos
    this.mechanicService.getAll().subscribe(m => this.mechanics = m);

    // Cargar datos de la orden
    this.workorderService.getById(this.workorderId).subscribe({
      next: (order) => {
        this.form.patchValue({
          vehicle: order.vehicle.id,
          mechanic: order.mechanic.id,
          start_date: order.start_date,
          end_date: order.end_date,
          status: order.status
        });
        this.loading = false;
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la orden'
        });
        this.loading = false;
      }
    });
  }

  update(): void {
    if (this.form.invalid) return;

    const updated: WorkorderI = {
      start_date: this.form.value.start_date,
      end_date: this.form.value.end_date,
      status: this.form.value.status,
      vehicle_id: Number(this.form.value.vehicle),
      mechanic_id: Number(this.form.value.mechanic)
    };

    this.workorderService.updateWorkorder(this.workorderId, updated).subscribe({
      next: () => {
        this.msg.add({
          severity: 'success',
          summary: 'Actualizada',
          detail: 'La orden fue actualizada correctamente'
        });
        this.router.navigate(['/workorders']);
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar la orden'
        });
      }
    });
  }
}
