import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MechanicService } from '../../../../services/mechanic.service';
import { MechanicI } from '../../../../models/mechanic';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-mechanic',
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
export class Create implements OnInit {

  mechanicForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private mechanicService: MechanicService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.mechanicForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      specialty: ['', Validators.required],
      status: ['ACTIVE', Validators.required]
    });
  }

  submitForm(): void {
    if (this.mechanicForm.invalid) {
      this.mechanicForm.markAllAsTouched();
      return;
    }

    const mechanicData: MechanicI = this.mechanicForm.value;

    this.mechanicService.createMechanic(mechanicData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Mecánico creado',
          detail: 'El mecánico se ha registrado correctamente'
        });

        setTimeout(() => {
          this.router.navigate(['/mechanics']);
        }, 1200);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear el mecánico'
        });
        console.error(err);
      }
    });
  }
}

