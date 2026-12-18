import { Component } from '@angular/core';
import { Portafolios } from './portafolios/portafolios';
import { Activos } from './activos/activos';

@Component({
  imports: [Portafolios, Activos],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
