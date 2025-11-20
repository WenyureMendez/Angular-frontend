import { Routes } from '@angular/router';

// === Customer Vehicles ===
import { Getall as CustomersGetall } from './components/customer_vehicles/customers/getall/getall';
import { CreateCustomerComponent as CustomersCreate } from './components/customer_vehicles/customers/create/create';
import { UpdateCustomerComponent as CustomersUpdate } from './components/customer_vehicles/customers/update/update';
import { Delete as CustomersDelete } from './components/customer_vehicles/customers/delete/delete';

import { Getall as VehiclesGetall } from './components/customer_vehicles/vehicles/getall/getall';
import { CreateVehicleComponent as VehiclesCreate } from './components/customer_vehicles/vehicles/create/create';
import { UpdateVehicleComponent as VehiclesUpdate } from './components/customer_vehicles/vehicles/update/update';
import { Delete as VehiclesDelete } from './components/customer_vehicles/vehicles/delete/delete';

// === Appointments & Insurances ===
import { Getall as AppointmentsGetall } from './components/appointments_insurances/appointments/getall/getall';
import { CreateAppointmentComponent as AppointmentsCreate } from './components/appointments_insurances/appointments/create/create';
import { UpdateAppointmentComponent as AppointmentsUpdate } from './components/appointments_insurances/appointments/update/update';
import { Delete as AppointmentsDelete } from './components/appointments_insurances/appointments/delete/delete';

import { Getall as InsurancesGetall } from './components/appointments_insurances/insurances/getall/getall';
import { CreateInsuranceComponent } from './components/appointments_insurances/insurances/create/create';
import { UpdateInsuranceComponent as InsurancesUpdate } from './components/appointments_insurances/insurances/update/update';
import { Delete as InsurancesDelete } from './components/appointments_insurances/insurances/delete/delete';

// === Billing (Invoices & Payments) ===
import { Getall as InvoicesGetall } from './components/billing/invoices/getall/getall';
import { CreateInvoiceComponent } from './components/billing/invoices/create/create';
import { UpdateInvoiceComponent as InvoicesUpdate } from './components/billing/invoices/update/update';
import { Delete as InvoicesDelete } from './components/billing/invoices/delete/delete';

import { Getall as PaymentsGetall } from './components/billing/payments/getall/getall';
import { CreatePaymentComponent } from './components/billing/payments/create/create';
import { UpdatePaymentComponent as PaymentsUpdate } from './components/billing/payments/update/update';
import { Delete as PaymentsDelete } from './components/billing/payments/delete/delete';

// === Mechanics & Services ===
import { Getall as MechanicsGetall } from './components/mechanics_services/mechanics/getall/getall';
import { Create as MechanicsCreate } from './components/mechanics_services/mechanics/create/create';
import { UpdateMechanicComponent as MechanicsUpdate } from './components/mechanics_services/mechanics/update/update';
import { Delete as MechanicsDelete } from './components/mechanics_services/mechanics/delete/delete';

import { Getall as ServicesGetall } from './components/mechanics_services/services/getall/getall';
import { Create as ServicesCreate } from './components/mechanics_services/services/create/create';
import { Update as ServicesUpdate } from './components/mechanics_services/services/update/update';
import { Delete as ServicesDelete } from './components/mechanics_services/services/delete/delete';

// === Spareparts ===
import { Getall as SparepartsGetall } from './components/spareparts/getall/getall';
import { CreateSparepartComponent } from './components/spareparts/create/create';
import { UpdateSparepartComponent as SparepartsUpdate } from './components/spareparts/update/update';

import { Delete as SparepartsDelete } from './components/spareparts/delete/delete';

// === Workorders ===
import { Getall as WorkordersGetall } from './components/workorders/workorders/getall/getall';
import { UpdateWorkorderComponent as WorkordersUpdate } from './components/workorders/workorders/update/update';
import { Delete as WorkordersDelete } from './components/workorders/workorders/delete/delete';

import { WorkorderServiceGetall } from './components/workorders/workorderservice/getall/getall';
import { WorkorderServiceCreateComponent } from './components/workorders/workorderservice/create/create';
import { UpdateWorkorderServiceComponent } from './components/workorders/workorderservice/update/update';
import { Delete as WorkorderServiceDelete } from './components/workorders/workorderservice/delete/delete';

import { Getall as WorkorderSparepartGetall } from './components/workorders/workordersparepart/getall/getall';
import { WorkorderSparepartCreateComponent } from './components/workorders/workordersparepart/create/create';
import { UpdateWorkorderSparepartComponent } from './components/workorders/workordersparepart/update/update';
import { Delete as WorkorderSparepartDelete } from './components/workorders/workordersparepart/delete/delete';
import { WorkorderCreate } from './components/workorders/workorders/create/create';

export const routes: Routes = [
  { path: '', redirectTo: '/customers', pathMatch: 'full' },

  // Customer Vehicles
  { path: 'customers', component: CustomersGetall },
  { path: 'customers/new', component: CustomersCreate },
  { path: 'customers/edit/:id', component: CustomersUpdate },
  { path: 'customers/delete/:id', component: CustomersDelete },

  { path: 'vehicles', component: VehiclesGetall },
  { path: 'vehicles/new', component: VehiclesCreate },
  { path: 'vehicles/edit/:id', component: VehiclesUpdate },
  { path: 'vehicles/delete/:id', component: VehiclesDelete },

  // Appointments & Insurances
  { path: 'appointments', component: AppointmentsGetall },
  { path: 'appointments/new', component: AppointmentsCreate },
  { path: 'appointments/edit/:id', component: AppointmentsUpdate },
  { path: 'appointments/delete/:id', component: AppointmentsDelete },

  { path: 'insurances', component: InsurancesGetall },
  { path: 'insurances/new', component: CreateInsuranceComponent },
  { path: 'insurances/edit/:id', component: InsurancesUpdate },
  { path: 'insurances/delete/:id', component: InsurancesDelete },

  // Billing
  { path: 'invoices', component: InvoicesGetall },
  { path: 'invoices/new', component: CreateInvoiceComponent },
  { path: 'invoices/edit/:id', component: InvoicesUpdate },
  { path: 'invoices/delete/:id', component: InvoicesDelete },
  { path: 'payments', component: PaymentsGetall },
  { path: 'payments/create', component: CreatePaymentComponent },
  { path: 'payments/edit/:id', component: PaymentsUpdate },
  { path: 'payments/delete/:id', component: PaymentsDelete },

  // Mechanics & Services
  { path: 'mechanics', component: MechanicsGetall },
  { path: 'mechanics/new', component: MechanicsCreate },
  { path: 'mechanics/edit/:id', component: MechanicsUpdate },
  { path: 'mechanics/delete/:id', component: MechanicsDelete },

  { path: 'services', component: ServicesGetall },
  { path: 'services/new', component: ServicesCreate },
  { path: 'services/edit/:id', component: ServicesUpdate },
  { path: 'services/delete/:id', component: ServicesDelete },

  // Spareparts
  { path: 'spareparts', component: SparepartsGetall },
  { path: 'spareparts/new', component: CreateSparepartComponent },
  { path: 'spareparts/edit/:id', component: SparepartsUpdate },
  { path: 'spareparts/delete/:id', component: SparepartsDelete },

  // Workorders
  { path: 'workorders', component: WorkordersGetall },
  { path: 'workorders/new', component: WorkorderCreate },  
  { path: 'workorders/edit/:id', component: WorkordersUpdate },
  { path: 'workorders/delete/:id', component: WorkordersDelete },

  // Workorder Services
{ path: 'workorderservices', component: WorkorderServiceGetall },
{ path: 'workorderservices/new', component: WorkorderServiceCreateComponent },
{ path: 'workorderservices/edit/:id', component: UpdateWorkorderServiceComponent },
{ path: 'workorderservices/delete/:id', component: WorkorderServiceDelete },

// Workorder Spareparts
{ path: 'workorderspareparts', component: WorkorderSparepartGetall },
{ path: 'workorderspareparts/new', component: WorkorderSparepartCreateComponent },
{ path: 'workorderspareparts/edit/:id', component: UpdateWorkorderSparepartComponent },


{ path: 'workorderspareparts/delete/:id', component: WorkorderSparepartDelete },

  // Default fallback
  { path: '**', redirectTo: '/customers' }
];
