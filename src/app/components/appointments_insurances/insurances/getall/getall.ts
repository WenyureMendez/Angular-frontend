// src/app/components/appointments_insurances/insurances/getall/getall.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ConfirmationService, MessageService } from 'primeng/api';

import { InsuranceService } from '../../../../services/insurance.service';
import { InsuranceI } from '../../../../models/insurance';

@Component({
  selector: 'app-insurances-getall',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html'
})
export class Getall implements OnInit {

  insurances: InsuranceI[] = [];
  loading = true;

  constructor(
    private insuranceService: InsuranceService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.insuranceService.insurances$.subscribe((list: InsuranceI[]) => {
      this.insurances = list;
      this.loading = false;
    });

    this.insuranceService.getAllInsurances().subscribe();
  }

  editInsurance(ins: InsuranceI) {
    this.router.navigate(['/insurances/edit', ins.id]);
  }

  confirmDelete(ins: InsuranceI) {
    this.confirmationService.confirm({
      message: `¿Seguro que quieres eliminar la póliza ${ins.policy_number}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.insuranceService.deleteInsurance(ins.id).subscribe(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Eliminado',
            detail: 'Seguro eliminado correctamente'
          });
          this.insuranceService.getAllInsurances().subscribe();
        });
      }
    });
  }
}
