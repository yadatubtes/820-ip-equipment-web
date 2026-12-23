import type { ApiResponse, Equipment } from "./models.js";

export class EquipmentService {
private url: string;

constructor(url: string) {
this.url = url;
}

async getAll(): Promise<ApiResponse<Equipment[]>> {
try {
const response = await fetch(this.url);
if (!response.ok) {
throw new Error(`โหลดข้อมูลไม่สำเร็จ (HTTP ${response.status})`);
}

const data: Equipment[] = await response.json();
return { data, error: null };
} catch (error) {
const text = error instanceof Error ? error.message : String(error);
return { data: null, error: text };
}
}
}
