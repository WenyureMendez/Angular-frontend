import { WorkorderResponseI } from './workorder';
import { ServiceResponseI } from './service';

export interface WorkorderServiceI {
  id?: number;
  workorder: number; 
  service: number;
}

export interface WorkorderServiceResponseI {
  id: number;
  workorder: WorkorderResponseI;
  service: ServiceResponseI;

  mechanic: {
    id: number;
    name: string;
    phone?: string;
  };

  vehicle: {
    id: number;
    plate: string;
    brand: string;
    model?: string;
  };
}

