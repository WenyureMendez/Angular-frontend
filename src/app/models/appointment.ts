// src/app/models/appointment.ts

import { CustomersResponseI } from './customer';
import { VehiclesResponseI } from './vehicle';
import { MechanicsResponseI } from './mechanic';

export interface AppointmentI {
  id?: number;
  appointment_date: string;  
  reason: string;
  customer: number;   
  vehicle: number;    
  mechanic: number;  
}

export interface AppointmentResponseI {
  id?: number;
  appointment_date: string;
  reason: string;
  customer: CustomersResponseI;
  vehicle: VehiclesResponseI;
  mechanic: MechanicsResponseI;
}
