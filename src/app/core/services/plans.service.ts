import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { Plan } from '../../models/plan.model';

@Injectable({ providedIn: 'root' })
export class PlansService {
  private supabase = createClient('https://YOUR_PROJECT.supabase.co', 'YOUR_ANON_KEY');

  async getPlanes(): Promise<Plan[]> {
    const { data, error } = await this.supabase.from('planes_moviles').select('*');
    if (error) throw error;
    return data as Plan[];
  }

  async createPlan(plan: Plan) {
    const { data, error } = await this.supabase.from('planes_moviles').insert(plan);
    if (error) throw error;
    return data;
  }

  async updatePlan(id: string, plan: Partial<Plan>) {
    const { data, error } = await this.supabase.from('planes_moviles').update(plan).eq('id', id);
    if (error) throw error;
    return data;
  }

  async deletePlan(id: string) {
    const { error } = await this.supabase.from('planes_moviles').delete().eq('id', id);
    if (error) throw error;
  }
}