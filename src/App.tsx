/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Users,
  Bell,
  Sparkles,
  HelpCircle,
  Car,
  QrCode,
  ShieldCheck,
  Award,
  ChevronRight,
  Info,
  Layers,
  Heart,
  Phone,
  MapPin,
  Flame,
  CheckCircle,
  Clock,
  X,
  Home,
  Calendar,
  Camera,
  Gift,
  User
} from 'lucide-react';
import { Vehicle, TransparencyImage, PushNotification, RewardItem, Appointment } from './types';
import {
  INITIAL_VEHICLE,
  INITIAL_TRANSPARENCY_IMAGES,
  INITIAL_NOTIFICATIONS,
  REWARD_ITEMS
} from './data';
import VehicleProfile from './components/VehicleProfile';
import TransparencyModule from './components/TransparencyModule';
import QRPoints from './components/QRPoints';
import NotificationCenter from './components/NotificationCenter';
import MechanicPanel from './components/MechanicPanel';
import TrustArchitecture from './components/TrustArchitecture';
import AppointmentScheduler from './components/AppointmentScheduler';
import UserProfile from './components/UserProfile';

export default function App() {
  // Application state with localStorage persistence for full interactive prototyping!
  const [vehicle, setVehicle] = useState<Vehicle>(() => {
    const saved = localStorage.getItem('aranda_vehicle');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLE;
  });

  const [transparencyImages, setTransparencyImages] = useState<TransparencyImage[]>(() => {
    const saved = localStorage.getItem('aranda_transparency');
    return saved ? JSON.parse(saved) : INITIAL_TRANSPARENCY_IMAGES;
  });

  const [notifications, setNotifications] = useState<PushNotification[]>(() => {
    const saved = localStorage.getItem('aranda_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [stampsCount, setStampsCount] = useState<number>(() => {
    const saved = localStorage.getItem('aranda_stamps');
    return saved ? Number(saved) : 3; // Starts at 3 out of 8 to show progress
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('aranda_appointments');
    return saved ? JSON.parse(saved) : [];
  });

  // UX Roles & Visual toggles
  const [activeRole, setActiveRole] = useState<'cliente' | 'mecanico' | 'arquitectura'>('cliente');
  const [activeClientTab, setActiveClientTab] = useState<'inicio' | 'citas' | 'evidencia' | 'puntos' | 'cuenta'>('inicio');
  const [showAnnotations, setShowAnnotations] = useState<boolean>(false);

  // Simulated push notification toast
  const [activeToast, setActiveToast] = useState<PushNotification | null>(null);

  // Persist states to localStorage
  useEffect(() => {
    localStorage.setItem('aranda_vehicle', JSON.stringify(vehicle));
  }, [vehicle]);

  useEffect(() => {
    localStorage.setItem('aranda_transparency', JSON.stringify(transparencyImages));
  }, [transparencyImages]);

  useEffect(() => {
    localStorage.setItem('aranda_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('aranda_stamps', stampsCount.toString());
  }, [stampsCount]);

  useEffect(() => {
    localStorage.setItem('aranda_appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Handle vehicle modifications
  const handleUpdateVehicle = (updated: Vehicle) => {
    setVehicle(updated);
  };

  const handleAddAppointment = (newApp: Appointment) => {
    setAppointments([newApp, ...appointments]);
    handleTriggerPushNotification(
      '📅 Cita Agendada con Éxito',
      `Tu cita de "${newApp.servicio}" para el ${newApp.fecha} a las ${newApp.hora} en nuestra sucursal de Curicó fue confirmada.`,
      'servicio'
    );
  };

  const handleCancelAppointment = (id: string) => {
    const appToCancel = appointments.find((a) => a.id === id);
    setAppointments(appointments.filter((a) => a.id !== id));
    if (appToCancel) {
      handleTriggerPushNotification(
        '❌ Cita Cancelada',
        `Has cancelado tu cita de "${appToCancel.servicio}" para el ${appToCancel.fecha}.`,
        'alerta'
      );
    }
  };

  // Mechanic: Adds an oil change record to history
  const handleAddOilRecord = (
    brand: string,
    viscosity: string,
    km: number,
    filterOil: string,
    filterAir: string
  ) => {
    const newRecord = {
      id: `rec-${Date.now()}`,
      fecha: new Date().toLocaleDateString('es-CL'),
      kilometraje: km,
      marcaAceite: brand,
      viscosidad: viscosity,
      filtroAceite: filterOil,
      filtroAire: filterAir,
      mecanico: 'Gabriel Aranda'
    };

    const updatedVehicle = {
      ...vehicle,
      kilometraje: km, // Update vehicle current mileage as well
      historialAceites: [newRecord, ...vehicle.historialAceites],
    };

    setVehicle(updatedVehicle);
  };

  // Mechanic: Adds new transparency image
  const handleAddTransparencyImage = (
    piece: string,
    oldImg: string,
    newImg: string,
    notes: string
  ) => {
    const newEvidence: TransparencyImage = {
      id: `tr-${Date.now()}`,
      pieza: piece,
      fechaHora: 'Hoy, ' + new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
      urlAntes: oldImg,
      urlDespues: newImg,
      notaMecanico: notes,
      verificado: true
    };

    setTransparencyImages([newEvidence, ...transparencyImages]);
  };

  // Mechanic: Updates existing transparency image notes
  const handleUpdateTransparencyImage = (id: string, notes: string, verified: boolean) => {
    setTransparencyImages(
      transparencyImages.map((img) =>
        img.id === id ? { ...img, notaMecanico: notes, verificado: verified } : img
      )
    );
  };

  // Loyalty Program: Increment stamp count
  const handleIncrementStamps = () => {
    setStampsCount((prev) => (prev < 8 ? prev + 1 : 1));
  };

  // Loyalty Program: Reset stamp count
  const handleResetStamps = () => {
    setStampsCount(0);
  };

  // Loyalty Program: Redeem reward
  const handleRedeemReward = (reward: RewardItem) => {
    // Subtract visitas required
    setStampsCount((prev) => Math.max(0, prev - reward.visitasRequeridas));
  };

  // Trigger simulated push notification
  const handleTriggerPushNotification = (
    title: string,
    msg: string,
    type: 'alerta' | 'puntos' | 'servicio' | 'promocion'
  ) => {
    const newNotif: PushNotification = {
      id: `not-${Date.now()}`,
      titulo: title,
      mensaje: msg,
      fecha: 'Hoy, ' + new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
      tipo: type,
      leido: false,
    };

    setNotifications([newNotif, ...notifications]);
    
    // Play sound simulation and show toast
    setActiveToast(newNotif);
    
    // Auto-dismiss toast after 6 seconds
    setTimeout(() => {
      setActiveToast((current) => (current?.id === newNotif.id ? null : current));
    }, 6500);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, leido: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleResetPrototype = () => {
    if (confirm('¿Deseas reiniciar los datos del prototipo a su estado inicial?')) {
      localStorage.removeItem('aranda_vehicle');
      localStorage.removeItem('aranda_transparency');
      localStorage.removeItem('aranda_notifications');
      localStorage.removeItem('aranda_stamps');
      setVehicle(INITIAL_VEHICLE);
      setTransparencyImages(INITIAL_TRANSPARENCY_IMAGES);
      setNotifications(INITIAL_NOTIFICATIONS);
      setStampsCount(3);
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 ${activeRole === 'cliente' ? 'pb-28 md:pb-12' : 'pb-12'} font-sans relative`}>
      
      {/* 📱 Real-Time Animated Push Notification Toast Simulation */}
      {activeToast && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto sm:w-[380px] z-50 bg-slate-900 text-white rounded-xl border-2 border-slate-750 p-4 shadow-2xl transition-all duration-300 animate-slide-down-up">
          <div className="flex justify-between items-start mb-1.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 bg-amber-400 text-slate-950 font-bold text-[10px] rounded flex items-center justify-center shadow-xs">
                A
              </span>
              <span className="text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                LUBRICENTRO ARANDA PUSH
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
              <span>Ahora</span>
              <button
                onClick={() => setActiveToast(null)}
                className="text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <p className="font-bold text-xs text-amber-300 flex items-center gap-1">
            <Bell className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            {activeToast.titulo}
          </p>
          <p className="text-[11px] text-slate-200 mt-1 leading-snug">{activeToast.mensaje}</p>
          <div className="mt-2 text-[9px] text-slate-500 italic text-right">
            Desliza para ver detalles en la app
          </div>
        </div>
      )}

      {/* Main Workspace Layout */}
      <main className="max-w-7xl mx-auto px-4 mt-6">

        {/* 1. Vista Cliente (The Trust-Building Customer-Facing Application) */}
        {activeRole === 'cliente' && (
          <div className="space-y-6">
            
            {/* Sub-header Navigation Tabs for Desktop */}
            <div className="hidden md:flex justify-center border-2 border-slate-800 bg-white p-1 rounded-xl shadow-sm">
              <div className="flex space-x-1 w-full">
                <button
                  onClick={() => setActiveClientTab('inicio')}
                  className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeClientTab === 'inicio' ? 'bg-slate-900 text-amber-400 border border-slate-850 shadow' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Inicio</span>
                </button>
                <button
                  onClick={() => setActiveClientTab('citas')}
                  className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeClientTab === 'citas' ? 'bg-slate-900 text-amber-400 border border-slate-850 shadow' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Citas</span>
                </button>
                <button
                  onClick={() => setActiveClientTab('evidencia')}
                  className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeClientTab === 'evidencia' ? 'bg-slate-900 text-amber-400 border border-slate-850 shadow' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>Evidencia</span>
                </button>
                <button
                  onClick={() => setActiveClientTab('puntos')}
                  className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeClientTab === 'puntos' ? 'bg-slate-900 text-amber-400 border border-slate-850 shadow' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <Gift className="w-4 h-4" />
                  <span>Puntos</span>
                </button>
                <button
                  onClick={() => setActiveClientTab('cuenta')}
                  className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeClientTab === 'cuenta' ? 'bg-slate-900 text-amber-400 border border-slate-850 shadow' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Cuenta</span>
                </button>
              </div>
            </div>

            {/* Rendered Tab Content Area */}
            <div className="space-y-6">
              
              {/* 1. INICIO TAB */}
              {activeClientTab === 'inicio' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                  <div className="lg:col-span-8 space-y-6">
                    <div className="relative">
                      {showAnnotations && (
                        <span className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs animate-ping shadow">💡</span>
                      )}
                      <VehicleProfile vehicle={vehicle} onUpdateVehicle={handleUpdateVehicle} />
                    </div>

                    {/* Lubricentro Aranda Elegant Contact & Location Card */}
                    <div className="bg-slate-900 text-white border-2 border-slate-950 rounded-xl p-5 shadow-sm space-y-4">
                      <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-mono uppercase bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded border border-amber-500/25 font-bold">
                            📍 Sucursal de Atención Primaria
                          </span>
                          <h4 className="font-bold text-white text-base mt-1">Lubricentro Aranda Curicó</h4>
                        </div>
                        <div className="bg-slate-800 px-2.5 py-1 rounded text-[10px] font-mono text-amber-300 border border-slate-700">
                          ID: 3340000
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                        <div className="space-y-3.5">
                          <div className="flex items-start gap-2.5">
                            <MapPin className="w-4.5 h-4.5 text-amber-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-bold text-slate-200 text-xs">Dirección</p>
                              <p className="text-slate-300 font-sans mt-0.5 leading-relaxed">
                                Santa Fe 1256<br />
                                Curicó, Región del Maule
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2.5">
                            <Phone className="w-4.5 h-4.5 text-amber-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-bold text-slate-200 text-xs">Contacto Telefónico</p>
                              <p className="text-slate-300 font-mono mt-0.5 font-bold text-sm">9 4260 0232</p>
                              <a
                                href="https://wa.me/56942600232"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 mt-2 text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm"
                              >
                                <span>📱 Enviar WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3.5 border-t border-slate-800 pt-4 md:border-t-0 md:pt-0">
                          <div className="flex items-start gap-2.5">
                            <Clock className="w-4.5 h-4.5 text-amber-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-bold text-slate-200 text-xs">Horarios de Atención</p>
                              <div className="text-slate-300 mt-1.5 space-y-1.5 text-[11px] font-mono">
                                <div className="flex justify-between gap-4 border-b border-slate-800/50 pb-1">
                                  <span>Lunes a Viernes:</span>
                                  <span className="font-semibold text-slate-100">09:00 - 19:00</span>
                                </div>
                                <div className="flex justify-between gap-4 border-b border-slate-800/50 pb-1">
                                  <span>Sábados:</span>
                                  <span className="font-semibold text-slate-100">09:00 - 14:00</span>
                                </div>
                                <div className="flex justify-between gap-4 text-slate-500">
                                  <span>Dom y Feriados:</span>
                                  <span className="font-semibold italic">Cerrado</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <div className="relative">
                      {showAnnotations && (
                        <span className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs animate-ping shadow">💡</span>
                      )}
                      <NotificationCenter
                        notifications={notifications}
                        onMarkAllAsRead={handleMarkAllAsRead}
                        onClearNotifications={handleClearNotifications}
                        onTriggerMockNotification={(notif) => handleTriggerPushNotification(notif.titulo || '', notif.mensaje || '', notif.tipo || 'alerta')}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 2. CITAS TAB */}
              {activeClientTab === 'citas' && (
                <div className="relative animate-fade-in">
                  {showAnnotations && (
                    <span className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs animate-ping shadow">💡</span>
                  )}
                  <AppointmentScheduler
                    appointments={appointments}
                    onAddAppointment={handleAddAppointment}
                    onCancelAppointment={handleCancelAppointment}
                  />
                </div>
              )}

              {/* 3. EVIDENCIA TAB */}
              {activeClientTab === 'evidencia' && (
                <div className="relative animate-fade-in">
                  {showAnnotations && (
                    <span className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs animate-ping shadow">💡</span>
                  )}
                  <TransparencyModule images={transparencyImages} />
                </div>
              )}

              {/* 4. PUNTOS TAB */}
              {activeClientTab === 'puntos' && (
                <div className="relative animate-fade-in">
                  {showAnnotations && (
                    <span className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs animate-ping shadow">💡</span>
                  )}
                  <QRPoints
                    vehicle={vehicle}
                    stampsCount={stampsCount}
                    onIncrementStamps={handleIncrementStamps}
                    onResetStamps={handleResetStamps}
                    onRedeemReward={handleRedeemReward}
                    viewMode="puntos_only"
                  />
                </div>
              )}

              {/* 5. CUENTA TAB */}
              {activeClientTab === 'cuenta' && (
                <div className="relative animate-fade-in">
                  {showAnnotations && (
                    <span className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs animate-ping shadow">💡</span>
                  )}
                  <UserProfile
                    vehicle={vehicle}
                    stampsCount={stampsCount}
                    onIncrementStamps={handleIncrementStamps}
                    onResetStamps={handleResetStamps}
                  />
                </div>
              )}

            </div>

            {/* Bottom Navigation Bar for Mobile (Matches mock style requested by client) */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t-2 border-slate-950 px-2 py-2.5 z-50 shadow-2xl flex justify-around items-center">
              <button
                onClick={() => setActiveClientTab('inicio')}
                className={`flex flex-col items-center justify-center py-1 flex-1 transition-all cursor-pointer ${
                  activeClientTab === 'inicio' ? 'text-amber-400 scale-105 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Home className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-sans">Inicio</span>
              </button>
              <button
                onClick={() => setActiveClientTab('citas')}
                className={`flex flex-col items-center justify-center py-1 flex-1 transition-all cursor-pointer ${
                  activeClientTab === 'citas' ? 'text-amber-400 scale-105 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Calendar className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-sans">Citas</span>
              </button>
              <button
                onClick={() => setActiveClientTab('evidencia')}
                className={`flex flex-col items-center justify-center py-1 flex-1 transition-all cursor-pointer ${
                  activeClientTab === 'evidencia' ? 'text-amber-400 scale-105 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Camera className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-sans">Evidencia</span>
              </button>
              <button
                onClick={() => setActiveClientTab('puntos')}
                className={`flex flex-col items-center justify-center py-1 flex-1 transition-all cursor-pointer ${
                  activeClientTab === 'puntos' ? 'text-amber-400 scale-105 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Gift className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-sans">Puntos</span>
              </button>
              <button
                onClick={() => setActiveClientTab('cuenta')}
                className={`flex flex-col items-center justify-center py-1 flex-1 transition-all cursor-pointer ${
                  activeClientTab === 'cuenta' ? 'text-amber-400 scale-105 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-sans">Cuenta</span>
              </button>
            </div>

          </div>
        )}

        {/* 2. Vista Mecánico (The technician panel used to simulate updating database) */}
        {activeRole === 'mecanico' && (
          <div className="space-y-6">
            <div className="bg-amber-500 text-slate-950 p-4 rounded-xl border border-amber-600 flex items-center gap-3">
              <Info className="w-5 h-5 shrink-0" />
              <p className="text-xs font-semibold leading-relaxed">
                <strong>Simulador Activo:</strong> Estás actuando como el mecánico del taller. Agrega un servicio, simula tomar una foto comparativa "antes/después" o gatilla notificaciones push para ver cómo cambian en tiempo real los datos en la "Vista Cliente".
              </p>
            </div>

            <MechanicPanel
              vehicle={vehicle}
              images={transparencyImages}
              onAddOilRecord={handleAddOilRecord}
              onUpdateTransparencyImage={handleUpdateTransparencyImage}
              onAddTransparencyImage={handleAddTransparencyImage}
              onTriggerPushNotification={handleTriggerPushNotification}
              onIncrementStamps={handleIncrementStamps}
            />
          </div>
        )}

        {/* 3. Vista de Arquitectura y Estrategia de Confianza (Whiteboard breakdown) */}
        {activeRole === 'arquitectura' && (
          <TrustArchitecture />
        )}

      </main>

      {/* Persistent Footer with UX credits */}
      <footer className="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-400 font-mono">
        <p>Prototipo de Baja/Media Fidelidad - Diseñado por Consultor de UX/UI para Lubricentro Aranda</p>
        <p className="mt-1">© 2026 Lubricentro Aranda Ltda. Tecnología de Confianza Digital.</p>
      </footer>
    </div>
  );
}
