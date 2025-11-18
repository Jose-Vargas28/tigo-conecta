import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {
  email = '';
  password = '';

  constructor(private authService: AuthService) {}

 
  async register() {
    try {
      await this.authService.signUp(this.email, this.password);
      alert('Registro exitoso');
    } catch (error: any) {
      console.error(error);
      alert('Error al registrarse: ' + error.message);
    }
  }
  }
