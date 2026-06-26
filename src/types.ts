/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Vehicle {
  id: string;
  patente: string; // e.g. "XX-YY-11"
  marca: string;
  modelo: string;
  anio: number;
  kilometraje: number;
  tipoAceiteRecomendado: string;
  historialAceites: OilRecord[];
}

export interface OilRecord {
  id: string;
  fecha: string;
  kilometraje: number;
  marcaAceite: string;
  viscosidad: string;
  filtroAceite: string;
  filtroAire: string;
  mecanico: string;
}

export interface TransparencyImage {
  id: string;
  pieza: string; // e.g., "Filtro de Aceite", "Filtro de Aire", "Aceite de Motor"
  fechaHora: string;
  urlAntes: string;
  urlDespues: string;
  notaMecanico: string;
  verificado: boolean;
}

export interface RewardItem {
  id: string;
  visitasRequeridas: number;
  titulo: string;
  descripcion: string;
  icono: string;
}

export interface PushNotification {
  id: string;
  titulo: string;
  mensaje: string;
  fecha: string;
  tipo: 'alerta' | 'puntos' | 'servicio' | 'promocion';
  leido: boolean;
}

export interface UXAnnotation {
  id: string;
  elementoId: string;
  titulo: string;
  descripcion: string;
  posicion: 'top' | 'bottom' | 'left' | 'right';
}

export interface Appointment {
  id: string;
  servicio: string;
  fecha: string;
  hora: string;
  comentarios: string;
  estado: 'confirmado' | 'pendiente';
}
