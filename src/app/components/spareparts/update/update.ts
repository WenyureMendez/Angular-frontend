import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SparepartService } from '../../../services/sparepart.service';
import { SparepartI } from '../../../models/sparepart';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-spareparts-update',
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
export class UpdateSparepartComponent implements OnInit {

  sparepartForm!: FormGroup;
  sparepartId!: number;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private sparepartService: SparepartService,
    private fb: FormBuilder,
    private router: Router,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.sparepartId = Number(this.route.snapshot.paramMap.get('id'));

    this.sparepartForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1)]],
      stock: ['', [Validators.required, Validators.min(1)]]
    });

    this.loadSparepart();
  }

  loadSparepart(): void {
    this.sparepartService.getAllSpareparts().subscribe({
      next: (data) => {
        const spare = data.find(x => x.id === this.sparepartId);
        if (spare) this.sparepartForm.patchValue(spare);
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  updateSparepart(): void {
    if (this.sparepartForm.invalid) return;

    const updated: SparepartI = this.sparepartForm.value;

    this.sparepartService.updateSparepart(this.sparepartId, updated).subscribe({
      next: () => {
        this.msg.add({severity:'success', summary:'Éxito', detail:'Repuesto actualizado'});
        this.router.navigate(['/spareparts']);
      },
      error: () => {
        this.msg.add({severity:'error', summary:'Error', detail:'No se pudo actualizar el repuesto'});
      }
    });
  }
}
