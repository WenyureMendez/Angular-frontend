import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// Services
import { WorkorderService } from '../../../../services/workorder.service';
import { SparepartService } from '../../../../services/sparepart.service';
import { WorkorderSparepartService } from '../../../../services/workorder-sparepart.service';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-workorder-sparepart-create',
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
export class WorkorderSparepartCreateComponent implements OnInit {

  form!: FormGroup;
  workorders: any[] = [];
  spareparts: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private workorderService: WorkorderService,
    private sparepartService: SparepartService,
    private wspService: WorkorderSparepartService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      workorder: ['', Validators.required],
      sparepart: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1)]],
    });

    this.loadWorkorders();
    this.loadSpareparts();
  }

  loadWorkorders(): void {
    this.workorderService.getAllWorkorders().subscribe({
      next: (data) => (this.workorders = data),
      error: () => this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar las órdenes de trabajo',
      })
    });
  }

  loadSpareparts(): void {
    this.sparepartService.getAllSpareparts().subscribe({
      next: (data) => (this.spareparts = data),
      error: () => this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar los repuestos',
      })
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.wspService.createWorkorderSparepart(this.form.value).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Asignación creada',
          detail: 'El repuesto fue asignado correctamente',
        });

        setTimeout(() => this.router.navigate(['/workorders/workorderspareparts']), 1000);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo asignar el repuesto',
        });
      }
    });
  }
}
