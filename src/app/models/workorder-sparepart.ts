import { WorkorderResponseI } from './workorder';
import { SparepartResponseI } from './sparepart';

export interface WorkorderSparepartI {
  id?: number;
  workorder: number;  
  sparepart: number; 
  quantity: number;
}

export interface WorkorderSparepartResponseI {
  id?: number;
  workorder: number | WorkorderResponseI;  
  sparepart: SparepartResponseI;            
  quantity: number;
}

