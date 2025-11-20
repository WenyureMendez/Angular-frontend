import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MechanicService } from '../../../../services/mechanic.service';
import { MechanicI, MechanicStatus } from '../../../../models/mechanic';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-mechanics-update',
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
export class UpdateMechanicComponent implements OnInit {

  mechanicForm!: FormGroup;
  mechanicId!: number;
  loading = true;
  statuses: MechanicStatus[] = ['ACTIVE', 'INACTIVE'];

  constructor(
    private route: ActivatedRoute,
    private mechanicService: MechanicService,
    private fb: FormBuilder,
    private router: Router,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.mechanicId = Number(this.route.snapshot.paramMap.get('id'));

    this.mechanicForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      specialty: ['', Validators.required],
      status: ['ACTIVE', Validators.required],
    });

    this.loadMechanic();
  }

  loadMechanic(): void {
    this.mechanicService.getMechanicById(this.mechanicId).subscribe({
      next: (data) => {
        this.mechanicForm.patchValue(data);
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  updateMechanic(): void {
    if (this.mechanicForm.invalid) return;

    const updatedMechanic: MechanicI = this.mechanicForm.value;

    this.mechanicService.updateMechanic(this.mechanicId, updatedMechanic).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Éxito', detail:'Mecánico actualizado'});
        this.router.navigate(['/mechanics']);
      },
      error: () => {
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo actualizar'});
      }
    });
  }
}
