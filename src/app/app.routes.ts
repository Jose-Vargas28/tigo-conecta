import { Routes } from '@angular/router';

// Páginas
import { CatalogPage } from './pages/catalog/catalog.page';
import { PlanDetailPage } from './pages/plan-detail/plan-detail.page';
import { LoginPage } from './pages/auth/login/login.page';
import { RegisterPage } from './pages/auth/register/register.page';
import { ChatPage } from './pages/chat/chat.page';
import { ContratacionesPage } from './pages/contrataciones/contrataciones.page';
import { DashboardPage } from './pages/dashboard/dashboard.page';
import { ProfilePage } from './pages/profile/profile.page';

// Guards
import { AuthGuard } from './core/guards/auth-guard';
import { RoleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'catalog', pathMatch: 'full' },

  // Catálogo y detalle (público)
  { path: 'catalog', component: CatalogPage },
  { path: 'plan-detail/:id', component: PlanDetailPage },

  // Autenticación
  { path: 'auth/login', component: LoginPage },
  { path: 'auth/register', component: RegisterPage },

  // Funcionalidades protegidas
  { path: 'chat', component: ChatPage, canActivate: [AuthGuard] }, // Solo usuarios autenticados
  { path: 'contrataciones', component: ContratacionesPage, canActivate: [AuthGuard] }, // Solo usuarios autenticados
  { path: 'dashboard', component: DashboardPage, canActivate: [RoleGuard] }, // Solo asesores
  { path: 'profile', component: ProfilePage, canActivate: [AuthGuard] } // Perfil autenticado
];
