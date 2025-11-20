import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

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
  selector: 'app-update-workorderservice',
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
export class UpdateWorkorderServiceComponent implements OnInit {

  form!: FormGroup;
  id!: number;
  workorders: any[] = [];
  services: any[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private wsService: WorkorderServiceService,
    private workorderService: WorkorderService,
    private serviceService: ServiceService,
    private router: Router,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      workorder: ['', Validators.required],
      service: ['', Validators.required]
    });

    this.loadData();
  }

  loadData(): void {
    // Cargar órdenes
    this.workorderService.getAllWorkorders()
      .subscribe(w => this.workorders = w);

    // Cargar servicios
    this.serviceService.getAll()
      .subscribe(s => this.services = s);

    // Cargar WorkorderService a actualizar (YA NO PRODUCE ERROR)
    this.wsService.getById(this.id)
      .subscribe({
        next: (data: any) => {
          this.form.patchValue({
            workorder: data.workorder,
            service: data.service
          });
          this.loading = false;
        },
        error: () => {
          this.msg.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo cargar la información'
          });
          this.loading = false;
        }
      });
  }

  update(): void {
    if (this.form.invalid) return;

    const payload = {
      workorder: Number(this.form.value.workorder),
      service: Number(this.form.value.service)
    };

    this.wsService.updateWorkorderService(this.id, payload)
      .subscribe({
        next: () => {
          this.msg.add({
            severity: 'success',
            summary: 'Actualizado',
            detail: 'El servicio fue actualizado correctamente'
          });

          setTimeout(() => {
            this.router.navigate(['/workorderservices']);
          }, 800);
        },
        error: () => {
          this.msg.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo actualizar el servicio'
          });
        }
      });
  }
}
