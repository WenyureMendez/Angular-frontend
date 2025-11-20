import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { ServiceService } from '../../../../services/service.service';
import { ServiceI } from '../../../../models/service';

import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-services-update',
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
export class Update implements OnInit {


  serviceForm!: FormGroup;
  serviceId!: number;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private serviceService: ServiceService,
    private fb: FormBuilder,
    private router: Router,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.serviceId = Number(this.route.snapshot.paramMap.get('id'));

    this.serviceForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1)]]
    });

    this.loadService();
  }

  loadService(): void {
    this.serviceService.getServiceById(this.serviceId).subscribe({
      next: (data) => {
        this.serviceForm.patchValue(data);
        this.loading = false;
      }
    });
  }

  updateService(): void {
    if (this.serviceForm.invalid) return;

    const updated: ServiceI = this.serviceForm.value;

    this.serviceService.updateService(this.serviceId, updated).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Éxito', detail:'Servicio actualizado'});
        this.router.navigate(['/services']);
      },
      error: () => {
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo actualizar el servicio'});
      }
    });
  }
}
