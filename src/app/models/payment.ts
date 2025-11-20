export type PaymentMethod = 'CASH' | 'CARD' | 'TRANSFER' | 'OTHER';

export interface PaymentI {
  id?: number;
  invoices: number;         // SOLO EL ID cuando se crea
  amount: number;
  payment_date: string;
  method: PaymentMethod;
}

export interface PaymentResponseI {
  id: number;
  amount: number | string;
  payment_date: string;
  method: PaymentMethod;

  invoices: {               // Objeto completo (depth = 1)
    id: number;
    date: string;
    total: string;
    workorder: number;
  };
}
