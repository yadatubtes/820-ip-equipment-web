import { Component, input, output } from '@angular/core';
import { Equipment } from '../models/equipment';

@Component({
  imports: [],
  selector: 'app-equipment-card',
  styleUrl: './equipment-card.css',
  templateUrl: './equipment-card.html',
})
export class EquipmentCard {
  item = input.required<Equipment>();
  inCart = input(false);
  add = output<Equipment>();
}
