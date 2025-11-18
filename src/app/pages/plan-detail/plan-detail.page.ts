import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PlansService } from '../../core/services/plans.service'; // ✅ Ruta correcta
import { Plan } from '../../models/plan.model';

@Component({
  selector: 'app-plan-detail',
  templateUrl: './plan-detail.page.html',
  styleUrls: ['./plan-detail.page.scss']
})
export class PlanDetailPage implements OnInit {
  plan?: Plan;

  constructor(private route: ActivatedRoute, private plansService: PlansService) {} // ✅ Nombre corregido

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      try {
        const planes = await this.plansService.getPlanes();
        this.plan = planes.find(p => p.id === id);
      } catch (error) {
        console.error('Error al cargar el detalle del plan:', error);
      }
    }
  }
}