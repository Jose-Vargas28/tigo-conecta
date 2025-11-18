import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  email = '';
  password = '';

  constructor(private authService: AuthService) {}


async login() {
  try {
    await this.authService.signIn(this.email, this.password);
    alert('Inicio de sesión exitoso');
  } catch (error: any) {
    console.error(error);
    alert('Error al iniciar sesión: ' + error.message);
  }
}
}