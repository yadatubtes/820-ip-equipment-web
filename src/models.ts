export type EquipmentStatus = "available" | "borrowed";
export interface Equipment {
id: number;
name: string;
category: string;
status: EquipmentStatus;
}

export interface ApiResponse<T> {
data: T | null;
error: string | null;
}