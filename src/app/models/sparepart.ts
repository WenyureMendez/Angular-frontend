// src/app/models/sparepart.ts

export interface SparepartI {
  id?: number;
  name: string;
  price: number | string;  
  stock: number;
}

export interface SparepartResponseI {
  id?: number;
  name: string;
  price: number | string;   
  stock: number;
}

