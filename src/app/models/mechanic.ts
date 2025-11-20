// src/app/models/mechanic.ts
export type MechanicStatus = 'ACTIVE' | 'INACTIVE';

export interface MechanicI {
  id?: number;
  first_name: string;
  last_name: string;
  specialty: string;
  status: MechanicStatus;
}

export interface MechanicsResponseI {
  id?: number;
  first_name: string;
  last_name: string;
  specialty: string;
  status: MechanicStatus;
}
