import { Component } from '@angular/core';
import { Equipment } from '../models/equipment';
import { EquipmentCard } from '../equipment-card/equipment-card';

@Component({
  imports: [EquipmentCard],
  selector: 'app-equipment-list',
  styleUrl: './equipment-list.css',
  templateUrl: './equipment-list.html',
})
export class EquipmentList {
  title = 'อุปกรณ์ทั้งหมด';

  equipments: Equipment[] = [
    { id: 1, name: 'กล้อง Canon EOS R50', category: 'กล้อง', status: 'available' },
    { id: 2, name: 'ขาตั้งกล้อง', category: 'กล้อง', status: 'borrowed' },
    { id: 3, name: 'โปรเจกเตอร์ Epson', category: 'นำเสนอ', status: 'available' },
    { id: 4, name: 'ไมโครโฟนไร้สาย', category: 'เสียง', status: 'available' },
    { id: 5, name: 'Arduino Uno Kit', category: 'อิเล็กทรอนิกส์', status: 'borrowed' },
    { id: 6, name: 'โน้ตบุ๊ก', category: 'คอมพิวเตอร์', status: 'available' },
  ];

  keyword = '';

  get filtered(): Equipment[] {
    const text = this.keyword.trim().toLowerCase();
    return this.equipments.filter((item) => item.name.toLowerCase().includes(text));
  }

  get availableCount(): number {
    return this.equipments.filter((item) => item.status === 'available').length;
  }

  onAdd(item: Equipment): void {
    console.log('เพิ่มในรายการยืม:', item.name);
  }
}
