export interface Equipment {}
export type EquipmentStatus = 'available' | 'borrowed';

export interface Equipment {
  id: number;
  name: string;
  category: string;
  status: EquipmentStatus;
}
