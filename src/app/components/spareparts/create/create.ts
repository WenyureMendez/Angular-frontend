import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { SparepartService } from '../../../services/sparepart.service';
import { SparepartI } from '../../../models/sparepart';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-spareparts-create',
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
export class CreateSparepartComponent implements OnInit {

  sparepartForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private sparepartService: SparepartService,
    private router: Router,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.sparepartForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1)]],
      stock: ['', [Validators.required, Validators.min(1)]]
    });
  }

  submitForm(): void {
    if (this.sparepartForm.invalid) {
      this.sparepartForm.markAllAsTouched();
      return;
    }

    const sparepartData: SparepartI = this.sparepartForm.value;

    this.sparepartService.createSparepart(sparepartData).subscribe({
      next: () => {
        this.msg.add({
          severity: 'success',
          summary: 'Repuesto creado',
          detail: 'El repuesto ha sido registrado exitosamente'
        });

        setTimeout(() => {
          this.router.navigate(['/spareparts']);
        }, 1200);
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear el repuesto'
        });
      }
    });
  }
}
