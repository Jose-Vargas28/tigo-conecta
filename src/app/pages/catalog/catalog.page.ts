import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { PlansService } from '../../core/services/plans.service'; // ✅ Ruta corregida
import { Plan } from '../../models/plan.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  templateUrl: './catalog.page.html',
  styleUrls: ['./catalog.page.scss']
})
export class CatalogPage implements OnInit {
  planes: Plan[] = [];

  constructor(private plansService: PlansService) {}

  async ngOnInit() {
    try {
      this.planes = await this.plansService.getPlanes();
    } catch (error) {
      console.error('Error al cargar los planes:', error);
    }
  }
}