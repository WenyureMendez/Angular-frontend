// src/app/models/vehicle.ts

import { CustomersResponseI } from "./customer";

export type VehicleStatus = 'ACTIVE' | 'INACTIVE';

export interface VehicleI {
  id?: number;
  brand: string;
  model: string;
  plate: string;
  status: VehicleStatus;
  customer: number;
}

export interface VehiclesResponseI {
  id: number;
  brand: string;
  model: string;
  plate: string;
  status: VehicleStatus;
  customer: number | CustomersResponseI;
}
