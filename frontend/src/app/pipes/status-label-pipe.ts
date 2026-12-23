import { Pipe, PipeTransform } from '@angular/core';
import { EquipmentStatus } from '../models/equipment';

@Pipe({
  name: 'statusLabel',
})
export class StatusLabelPipe implements PipeTransform {
  transform(value: EquipmentStatus): string {
    return value === 'available' ? 'ว่าง' : 'ถูกยืม';
  }
}
