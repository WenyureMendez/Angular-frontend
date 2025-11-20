// src/app/models/customer.ts

export type CustomerStatus = 'ACTIVE' | 'INACTIVE';

export interface CustomerI {
  id?: number;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  status: CustomerStatus;
}

export interface CustomersResponseI {
  name: any;
  id?: number;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  status: CustomerStatus;
}