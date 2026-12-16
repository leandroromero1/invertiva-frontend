import { Component } from '@angular/core';
import { Portafolios } from './portafolios/portafolios';

@Component({
  imports: [Portafolios],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
