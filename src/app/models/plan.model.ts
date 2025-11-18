export interface Plan {
  id: string;
  nombre: string;
  precio: number;
  segmento: string;
  publicoObjetivo: string;
  datosMoviles: string;
  minutosVoz: string;
  sms: string;
  velocidad4G: string;
  velocidad5G?: string;
  redesSociales: string;
  whatsapp: string;
  llamadasInternacionales: string;
  roaming: string;
  imagenUrl?: string;
}