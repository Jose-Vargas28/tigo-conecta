export interface User {
  id: string;
  email: string;
  rol: 'usuario_registrado' | 'asesor_comercial';
  nombre?: string;
}