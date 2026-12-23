import { Component, input, output } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Equipment } from '../models/equipment';
import { StatusLabelPipe } from '../pipes/status-label-pipe';

@Component({
  imports: [UpperCasePipe, StatusLabelPipe],
  selector: 'app-equipment-card',
  styleUrl: './equipment-card.css',
  templateUrl: './equipment-card.html',
})
export class EquipmentCard {
  item = input.required<Equipment>();
  inCart = input(false);
  add = output<Equipment>();
}
