import { Component, OnInit, computed, effect, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Equipment } from '../models/equipment';
import { EquipmentCard } from '../equipment-card/equipment-card';

const CART_KEY = 'borrow-cart';

@Component({
  imports: [EquipmentCard, DatePipe],
  selector: 'app-equipment-list',
  styleUrl: './equipment-list.css',
  templateUrl: './equipment-list.html',
})
export class EquipmentList implements OnInit {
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
  cart = signal<Equipment[]>([]);
  cartCount = computed(() => this.cart().length);
  today = new Date();

  constructor() {
    effect(() => {
      localStorage.setItem(CART_KEY, JSON.stringify(this.cart()));
    });
  }

  ngOnInit(): void {
    const saved = localStorage.getItem(CART_KEY);
    if (saved !== null) {
      this.cart.set(JSON.parse(saved));
    }
  }

  get filtered(): Equipment[] {
    const text = this.keyword.trim().toLowerCase();
    return this.equipments.filter((item) => item.name.toLowerCase().includes(text));
  }

  get availableCount(): number {
    return this.equipments.filter((item) => item.status === 'available').length;
  }

  isInCart(item: Equipment): boolean {
    return this.cart().some((equipment) => equipment.id === item.id);
  }

  onAdd(item: Equipment): void {
    if (this.isInCart(item)) return;
    this.cart.update((list) => [...list, item]);
  }

  remove(item: Equipment): void {
    this.cart.update((list) => list.filter((equipment) => equipment.id !== item.id));
  }

  clear(): void {
    this.cart.set([]);
  }
}
