/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Wrench, ShieldAlert, Award, Camera, PlusCircle, BellRing, Settings, RefreshCw, CheckCircle } from 'lucide-react';
import { Vehicle, TransparencyImage, PushNotification } from '../types';

interface MechanicPanelProps {
  vehicle: Vehicle;
  images: TransparencyImage[];
  onAddOilRecord: (brand: string, viscosity: string, km: number, filterOil: string, filterAir: string) => void;
  onUpdateTransparencyImage: (id: string, notes: string, verified: boolean) => void;
  onAddTransparencyImage: (piece: string, oldImg: string, newImg: string, notes: string) => void;
  onTriggerPushNotification: (title: string, msg: string, type: 'alerta' | 'puntos' | 'servicio' | 'promocion') => void;
  onIncrementStamps: () => void;
}

export default function MechanicPanel({
  vehicle,
  images,
  onAddOilRecord,
  onUpdateTransparencyImage,
  onAddTransparencyImage,
  onTriggerPushNotification,
  onIncrementStamps,
}: MechanicPanelProps) {
  // Service Log state
  const [oilBrand, setOilBrand] = useState('Shell Helix Ultra');
  const [viscosity, setViscosity] = useState('5W-30');
  const [serviceKm, setServiceKm] = useState(vehicle.kilometraje + 10000);
  const [filterOil, setFilterOil] = useState('Original Toyota OEM');
  const [filterAir, setFilterAir] = useState('Mann Filter Premium');

  // Push notification custom state
  const [customNotifTitle, setCustomNotifTitle] = useState('Recordatorio de Afinamiento');
  const [customNotifMsg, setCustomNotifMsg] = useState(`Estimado cliente, tu Toyota RAV4 patente ${vehicle.patente} se acerca a los 55,000 km. Te recordamos reservar tu hora.`);

  // New photo comparison upload simulator state
  const [selectedPiece, setSelectedPiece] = useState('Pastillas de Freno');
  const [selectedScenario, setSelectedScenario] = useState('frenos'); // brake scenario
  const [customPhotoNotes, setCustomPhotoNotes] = useState('Pastillas anteriores desgastadas con 1.5mm de espesor útil (al borde del disco). Reemplazadas por pastillas cerámicas de alto rendimiento con rectificado de discos completo.');

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    onAddOilRecord(oilBrand, viscosity, Number(serviceKm), filterOil, filterAir);
    // Also trigger automated success notification
    onTriggerPushNotification(
      '¡Servicio Completado!',
      `Se registró tu cambio de aceite con ${oilBrand} a los ${Number(serviceKm).toLocaleString()} km. ¡Gracias por confiar en Aranda!`,
      'servicio'
    );
  };

  const handleSendCustomNotif = () => {
    onTriggerPushNotification(customNotifTitle, customNotifMsg, 'alerta');
  };

  const handleUploadNewEvidence = () => {
    let urlAntes = '';
    let urlDespues = '';

    if (selectedScenario === 'frenos') {
      urlAntes = 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80'; // metal disc wear
      urlDespues = 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=600&q=80'; // shine disc clean
    } else {
      urlAntes = 'https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?auto=format&fit=crop&w=600&q=80'; // engine dirt fluid
      urlDespues = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80'; // clean fluid
    }

    onAddTransparencyImage(selectedPiece, urlAntes, urlDespues, customPhotoNotes);
    
    onTriggerPushNotification(
      'Nueva evidencia de trabajo',
      `El mecánico subió una foto de: "${selectedPiece}" para tu revisión.`,
      'servicio'
    );
  };

  return (
    <div className="bg-slate-900 text-slate-100 border-2 border-slate-800 rounded-xl p-5 shadow-lg font-sans relative overflow-hidden">
      {/* Mechanic Shop Caution Stripes Accent */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-stripes bg-amber-400" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fbbf24, #fbbf24 10px, #1e293b 10px, #1e293b 20px)' }} />

      <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4 mt-1.5">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-amber-400" />
          <div>
            <span className="text-[9px] font-mono tracking-widest text-amber-400 uppercase font-bold">
              Panel del Operador Técnico
            </span>
            <h3 className="font-bold text-white text-base font-sans">Terminal de Taller Lubricentro Aranda</h3>
          </div>
        </div>
        <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
          ID: MEC-901
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-5 leading-relaxed">
        Usa este panel simulador para interactuar como si fueras el técnico en la fosa del taller. Al ingresar datos aquí, verás cómo se actualiza la <strong className="text-white">"Vista del Cliente"</strong> al instante, demostrando la arquitectura y el flujo de confianza.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Add New Maintenance Record */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <PlusCircle className="w-4 h-4 text-emerald-500" />
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              1. Registrar Nuevo Cambio de Aceite
            </h4>
          </div>

          <form onSubmit={handleAddService} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Marca de Aceite</label>
                <select
                  value={oilBrand}
                  onChange={(e) => setOilBrand(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-400"
                >
                  <option value="Shell Helix Ultra">Shell Helix Ultra</option>
                  <option value="Mobil 1 Super Synthetic">Mobil 1 Super Synthetic</option>
                  <option value="Castrol Magnatec">Castrol Magnatec</option>
                  <option value="Liqui Moly Synthoil">Liqui Moly Synthoil</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Viscosidad</label>
                <input
                  type="text"
                  value={viscosity}
                  onChange={(e) => setViscosity(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-1">
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Kilometraje</label>
                <input
                  type="number"
                  value={serviceKm}
                  onChange={(e) => setServiceKm(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Filtro Aceite</label>
                <input
                  type="text"
                  value={filterOil}
                  onChange={(e) => setFilterOil(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Filtro Aire</label>
                <input
                  type="text"
                  value={filterAir}
                  onChange={(e) => setFilterAir(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Registrar Servicio en la Nube</span>
            </button>
          </form>
        </div>

        {/* Step 2: Push Transparency Evidence */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <Camera className="w-4 h-4 text-amber-500" />
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              2. Subir Evidencia "Vieja vs Nueva"
            </h4>
          </div>

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Pieza/Parte Reemplazada</label>
                <select
                  value={selectedPiece}
                  onChange={(e) => setSelectedPiece(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none"
                >
                  <option value="Pastillas de Freno Delanteras">Pastillas de Freno</option>
                  <option value="Líquido de Frenos Dot4">Líquido de Frenos</option>
                  <option value="Bujías de Iridio">Bujías de Iridio</option>
                  <option value="Filtro de Polen A/C">Filtro de Polen A/C</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Caso Foto</label>
                <select
                  value={selectedScenario}
                  onChange={(e) => setSelectedScenario(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none"
                >
                  <option value="frenos">Desgaste Mecánico (Frenos)</option>
                  <option value="fluidos">Líquido Turbio vs Dorado (Fluidos)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Nota Técnica de Inspección</label>
              <textarea
                value={customPhotoNotes}
                onChange={(e) => setCustomPhotoNotes(e.target.value)}
                rows={2}
                className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded p-2 focus:outline-none text-[11px]"
              />
            </div>

            <button
              onClick={handleUploadNewEvidence}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 rounded transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Subir Foto Comparativa</span>
            </button>
          </div>
        </div>

        {/* Step 3: Trigger Customer Alerts (Push Notifications) */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4 lg:col-span-2">
          <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <BellRing className="w-4 h-4 text-rose-500" />
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              3. Simulador de Notificaciones Push Proactivas
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-3">
              <div>
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Título de Notificación</label>
                <input
                  type="text"
                  value={customNotifTitle}
                  onChange={(e) => setCustomNotifTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded px-2.5 py-1.5 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1 text-[10px] uppercase">Mensaje (Body)</label>
                <textarea
                  value={customNotifMsg}
                  onChange={(e) => setCustomNotifMsg(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-900 border border-slate-750 text-slate-100 rounded p-2 focus:outline-none text-[11px]"
                />
              </div>

              <button
                onClick={handleSendCustomNotif}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 rounded transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
              >
                <BellRing className="w-4 h-4" />
                <span>Enviar Alerta Personalizada</span>
              </button>
            </div>

            {/* Ready Quick templates */}
            <div className="space-y-2.5 bg-slate-900/50 p-3 rounded-lg border border-slate-800">
              <p className="font-bold text-slate-400 text-[10px] uppercase">Notificaciones Automatizadas del Negocio (Triggers):</p>
              
              <div className="grid grid-cols-1 gap-1.5">
                <button
                  onClick={() => onTriggerPushNotification(
                    '¡Próximo cambio requerido!',
                    `Hola, tu vehículo patente ${vehicle.patente} se estima que llegará al límite de 46,000 km pronto. Agende su visita con 10% de descuento.`,
                    'alerta'
                  )}
                  className="text-left bg-slate-900 border border-slate-800 hover:border-slate-600 p-2 rounded text-[11px] transition-colors flex justify-between items-center"
                >
                  <div>
                    <span className="font-bold block text-slate-200">⏱️ Recordatorio Preventivo Aceite</span>
                    <span className="text-slate-500 text-[10px]">Triggers automáticos a los 10,000 km</span>
                  </div>
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 rounded uppercase font-bold font-mono">Disparar</span>
                </button>

                <button
                  onClick={() => {
                    onIncrementStamps();
                    onTriggerPushNotification(
                      '¡Sumaste una visita!',
                      `Felicidades. Has registrado un cambio de aceite hoy. Llevas un sello más en tu tarjeta de puntos digital.`,
                      'puntos'
                    );
                  }}
                  className="text-left bg-slate-900 border border-slate-800 hover:border-slate-600 p-2 rounded text-[11px] transition-colors flex justify-between items-center"
                >
                  <div>
                    <span className="font-bold block text-slate-200">🎟️ Sello Loyalty de Check-in</span>
                    <span className="text-slate-500 text-[10px]">Suma visita y envía alerta de fidelidad</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 rounded uppercase font-bold font-mono">Disparar</span>
                </button>

                <button
                  onClick={() => onTriggerPushNotification(
                    '⚠️ Alerta: Líquido de freno bajo',
                    `Nuestro equipo reportó que el líquido de freno está por debajo del rango de seguridad. Recomendamos cambio urgente.`,
                    'alerta'
                  )}
                  className="text-left bg-slate-900 border border-slate-800 hover:border-slate-600 p-2 rounded text-[11px] transition-colors flex justify-between items-center"
                >
                  <div>
                    <span className="font-bold block text-slate-200">🔴 Notificación Crítica de Seguridad</span>
                    <span className="text-slate-500 text-[10px]">Alerta para incidentes mecánicos urgentes</span>
                  </div>
                  <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-1.5 rounded uppercase font-bold font-mono">Disparar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
