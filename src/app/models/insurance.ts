import { VehiclesResponseI } from './vehicle';

// Para enviar datos en el POST o PUT (solo id de vehicle)
export interface InsuranceCreateI {
  company_name: string;
  policy_number: string;
  start_date: string;
  end_date: string;
  vehicle: number; 
}

// Para recibir datos del backend
export interface InsuranceI {
  id: number;
  company_name: string;
  policy_number: string;
  start_date: string;
  end_date: string;
  vehicle: VehiclesResponseI; 
}

// Para BehaviorSubject interno
export interface InsuranceResponseI extends InsuranceI {}
