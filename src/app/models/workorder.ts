export type WorkorderStatus = 'ACTIVE' | 'INACTIVE' | 'FINISHED';

export interface WorkorderI {
  start_date: string;
  end_date: string;
  status: WorkorderStatus;
  vehicle_id: number;
  mechanic_id: number;
}


export interface WorkorderResponseI {
  mechanic: any;
  vehicle: any;
  id: number;
  start_date: string;
  end_date: string;
  status: WorkorderStatus;
  vehicle_id: number;
  mechanic_id: number;
}

