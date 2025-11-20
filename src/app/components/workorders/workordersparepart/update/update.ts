import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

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
  selector: 'app-update-workordersparepart',
  standalone: true,
  templateUrl: './update.html',
  styleUrls: ['./update.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    InputTextModule
  ],
  providers: [MessageService]
})
export class UpdateWorkorderSparepartComponent implements OnInit {

  form!: FormGroup;
  id!: number;
  workorders: any[] = [];
  spareparts: any[] = [];
  loading = true;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private workorderService: WorkorderService,
    private sparepartService: SparepartService,
    private wspService: WorkorderSparepartService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      workorder: ['', Validators.required],
      sparepart: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1)]]
    });

    this.loadData();
  }

  loadData() {
    // Cargar órdenes
    this.workorderService.getAllWorkorders()
      .subscribe(w => this.workorders = w);

    // Cargar repuestos
    this.sparepartService.getAllSpareparts()
      .subscribe(s => this.spareparts = s);

    // Cargar registro a actualizar
    this.wspService.getById(this.id)
      .subscribe({
        next: (data: any) => {
          this.form.patchValue({
            workorder: data.workorder,
            sparepart: data.sparepart.id,
            quantity: data.quantity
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
      sparepart: Number(this.form.value.sparepart),
      quantity: Number(this.form.value.quantity)
    };

    this.wspService.updateWorkorderSparepart(this.id, payload)
      .subscribe({
        next: () => {
          this.msg.add({
            severity: 'success',
            summary: 'Actualizado',
            detail: 'El repuesto fue actualizado correctamente'
          });

          setTimeout(() => {
            this.router.navigate(['/workorders/workorderspareparts']);
          }, 800);
        },
        error: () => {
          this.msg.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo actualizar el repuesto'
          });
        }
      });
  }
}
