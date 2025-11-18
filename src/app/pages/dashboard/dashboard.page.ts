import { Component, OnInit } from '@angular/core';
import { PlansService } from '../../core/services/plans.service';
import { Plan } from '../../models/plan.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss']
})
export class DashboardPage implements OnInit {
  planes: Plan[] = [];

  constructor(private plansService: PlansService) {}

  async ngOnInit() {
    this.planes = await this.plansService.getPlanes();
  }

  async deletePlan(id: string) {
    await this.plansService.deletePlan(id);
    this.planes = this.planes.filter(p => p.id !== id);
  }
}