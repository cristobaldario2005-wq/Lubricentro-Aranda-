/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle, TransparencyImage, RewardItem, PushNotification } from './types';

export const INITIAL_VEHICLE: Vehicle = {
  id: 'veh-1',
  patente: 'GR-TL-82',
  marca: 'Toyota',
  modelo: 'RAV4 SUV',
  anio: 2021,
  kilometraje: 45200,
  tipoAceiteRecomendado: '5W-30 Sintético Premium',
  historialAceites: [
    {
      id: 'rec-1',
      fecha: '2025-11-12',
      kilometraje: 35100,
      marcaAceite: 'Mobil 1 Super Synthetic',
      viscosidad: '5W-30',
      filtroAceite: 'Original Toyota 90915-YZZN1',
      filtroAire: 'Mann Filter C28010',
      mecanico: 'Gabriel Aranda'
    },
    {
      id: 'rec-2',
      fecha: '2025-05-04',
      kilometraje: 25050,
      marcaAceite: 'Castrol Edge Gold',
      viscosidad: '5W-30',
      filtroAceite: 'Original Toyota 90915-YZZN1',
      filtroAire: 'No requiere cambio',
      mecanico: 'Esteban Aranda'
    }
  ]
};

export const INITIAL_TRANSPARENCY_IMAGES: TransparencyImage[] = [
  {
    id: 'tr-1',
    pieza: 'Filtro de Aceite',
    fechaHora: 'Hoy, 10:24 AM',
    urlAntes: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80', // old mechanic part / engine
    urlDespues: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=600&q=80', // clean mechanic shop or new parts
    notaMecanico: 'El filtro antiguo presentaba saturación de sedimentos metálicos normales de uso. Reemplazado por filtro original Toyota con sello de goma lubricado.',
    verificado: true
  },
  {
    id: 'tr-2',
    pieza: 'Filtro de Aire de Motor',
    fechaHora: 'Hoy, 10:15 AM',
    urlAntes: 'https://images.unsplash.com/photo-1552819213-39bc1efd3bc6?auto=format&fit=crop&w=600&q=80', // dirty engine area
    urlDespues: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=600&q=80', // clean filter area
    notaMecanico: 'Filtro anterior obstruido con insectos y polvo de carretera de tierra. El nuevo filtro permitirá un flujo de aire 35% más limpio, reduciendo el consumo de combustible.',
    verificado: true
  },
  {
    id: 'tr-3',
    pieza: 'Aceite de Motor (Desbaste)',
    fechaHora: 'Hoy, 09:50 AM',
    urlAntes: 'https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?auto=format&fit=crop&w=600&q=80', // dark dirty fluids
    urlDespues: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80', // golden fresh fluid
    notaMecanico: 'Drenado completo del aceite viscoso negro quemado a temperatura de trabajo para asegurar remoción de depósitos flotantes.',
    verificado: true
  }
];

export const REWARD_ITEMS: RewardItem[] = [
  {
    id: 'rew-1',
    visitasRequeridas: 3,
    titulo: 'Revisión de Niveles y Presión Gratis',
    descripcion: 'Chequeo completo de líquido de frenos, refrigerante, dirección hidráulica y presión de neumáticos.',
    icono: 'Wrench'
  },
  {
    id: 'rew-2',
    visitasRequeridas: 5,
    titulo: 'Filtro de Aceite GRATIS',
    descripcion: 'En tu próximo cambio de aceite, el filtro de aceite original o equivalente corre por nuestra cuenta.',
    icono: 'Filter'
  },
  {
    id: 'rew-3',
    visitasRequeridas: 8,
    titulo: 'Lavado de Motor Premium',
    descripcion: 'Lavado al detalle de vano motor con productos dieléctricos y abrillantado protector de gomas.',
    icono: 'Sparkles'
  }
];

export const INITIAL_NOTIFICATIONS: PushNotification[] = [
  {
    id: 'not-1',
    titulo: 'Bienvenido al Club de Confianza Aranda',
    mensaje: 'Tu cuenta ha sido activada con la patente GR-TL-82. Cada servicio suma puntos automáticos.',
    fecha: 'Ayer, 15:30',
    tipo: 'promocion',
    leido: true
  },
  {
    id: 'not-2',
    titulo: 'Visita Registrada',
    mensaje: 'Sumaste 1 visita por el cambio de aceite de hoy. Estás a sólo 1 visita de tu próximo premio.',
    fecha: 'Hoy, 10:45 AM',
    tipo: 'puntos',
    leido: false
  }
];
