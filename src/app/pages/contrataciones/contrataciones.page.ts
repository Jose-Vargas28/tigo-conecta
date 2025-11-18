import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contrataciones',
  templateUrl: './contrataciones.page.html',
  styleUrls: ['./contrataciones.page.scss']
})
export class ContratacionesPage implements OnInit {
  contrataciones = [
    { plan: 'Smart 5GB', fecha: '2025-11-18' },
    { plan: 'Premium 15GB', fecha: '2025-11-10' }
  ];

  ngOnInit() {}
}