// src/app/models/invoice.ts
import { WorkorderResponseI } from './workorder';

export interface InvoiceI {
  id?: number;
  date: string;      
  total: number;
  workorder: number; 
}

export interface InvoiceResponseI {
  id: number;
  date: string;
  total: number | string;
  workorder: number;
}
 