// types/api.ts
export interface Puskesmas {
  puskesmas_id: string;
  name: string;
  address: string;
  province: string;
  city: string;
  district: string;
  village: string;
  phone_number?: string;
  created_at?: Date;
}

export interface Parents {
  nik_parents: string;
  puskesmas_id?: string;
  full_name: string;
  province: string;
  city: string;
  district: string;
  village: string;
  email: string;
  username: string;
  password_hash: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Children {
  nik_anak: string;
  nik_parents: string;
  name: string;
  date_of_birth: Date;
  gender: 'Laki_laki' | 'Perempuan';
  created_at?: Date;
  updated_at?: Date;
}

export interface GrowthRecord {
  record_id: string;
  nik_anak: string;
  record_date: Date;
  weight_kg: number;
  height_cm: number;
  notes?: string;
  created_at?: Date;
}

export type PuskesmasEmployeeRole = 'ADMIN' | 'KEPALA_PUSKESMAS' | 'DOKTER' | 'STAFF' | 'PERAWAT';

export interface PuskesmasEmployee {
  employee_id: string;
  puskesmas_id: string;
  full_name: string;
  email: string;
  password_hash: string;
  role: PuskesmasEmployeeRole;
  is_active: boolean;
  created_at?: Date;
  updated_at?: Date;
}