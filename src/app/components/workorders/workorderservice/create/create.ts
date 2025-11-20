import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Servicios
import { WorkorderServiceService } from '../../../../services/workorder-service.service';
import { WorkorderService } from '../../../../services/workorder.service';
import { ServiceService } from '../../../../services/service.service';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';


@Component({
  selector: 'app-workorderservice-create',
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
export class WorkorderServiceCreateComponent implements OnInit {

  form!: FormGroup;
  workorders: any[] = [];
  services: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private wsService: WorkorderServiceService,
    private workorderService: WorkorderService,
    private serviceService: ServiceService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      workorder: ['', Validators.required],
      service: ['', Validators.required]
    });

    this.loadWorkorders();
    this.loadServices();
  }

  loadWorkorders(): void {
    this.workorderService.getAllWorkorders().subscribe({
      next: (data) => (this.workorders = data),
      error: () =>
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las órdenes de trabajo'
        })
    });
  }

  loadServices(): void {
    this.serviceService.getAll().subscribe({
      next: (data: any[]) => (this.services = data),
      error: () =>
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los servicios'
        })
    });
  }

 submit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const payload = {
    workorder: Number(this.form.value.workorder),
    service: Number(this.form.value.service)
  };

  this.wsService.createWorkorderService(payload).subscribe({
    next: () => {
      this.messageService.add({
        severity: 'success',
        summary: 'Servicio agregado',
        detail: 'El servicio fue asociado correctamente'
      });

      setTimeout(() => this.router.navigate(['/workorderservices']), 1000);
    },
    error: () =>
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo agregar el servicio'
      })
  });
}
}