import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { EquipmentList } from './equipment-list/equipment-list';

@Component({
  imports: [Navbar, EquipmentList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
