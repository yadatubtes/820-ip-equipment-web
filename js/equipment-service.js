export class EquipmentService {
    url;
    constructor(url) {
        this.url = url;
    }
    async getAll() {
        try {
            const response = await fetch(this.url);
            if (!response.ok) {
                throw new Error(`โหลดข้อมูลไม่สำเร็จ (HTTP ${response.status})`);
            }
            const data = await response.json();
            return { data, error: null };
        }
        catch (error) {
            const text = error instanceof Error ? error.message : String(error);
            return { data: null, error: text };
        }
    }
}
