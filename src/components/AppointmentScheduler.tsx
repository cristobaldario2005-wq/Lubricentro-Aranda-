/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, MapPin, Phone, AlertTriangle, Trash2, CalendarDays } from 'lucide-react';
import { Appointment } from '../types';

interface AppointmentSchedulerProps {
  appointments: Appointment[];
  onAddAppointment: (appointment: Appointment) => void;
  onCancelAppointment: (id: string) => void;
}

export default function AppointmentScheduler({
  appointments,
  onAddAppointment,
  onCancelAppointment,
}: AppointmentSchedulerProps) {
  const [selectedService, setSelectedService] = useState('Cambio de Aceite');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('08:00 AM');
  const [selectedOil, setSelectedOil] = useState('Liqui Moly Leichtlauf High Tech 5W-40');
  const [selectedBrakeOption, setSelectedBrakeOption] = useState('Frenos de disco delanteros');
  const [comments, setComments] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const availableServices = [
    { name: 'Cambio de Aceite' },
    { name: 'Revisión del Tren Delantero' },
    { name: 'Mantención al Sistema de Frenos' },
    { name: 'Revisión de Niveles y Seguridad' }
  ];

  const brakeOptions = [
    'Frenos de disco delanteros',
    'Frenos de discos traseros',
    'Frenos de tambor traseros',
    'Frenos de disco delanteros y traseros',
    'Frenos de disco delanteros y frenos de tambor traseros'
  ];

  // 2-hour difference, skipping 1:00 PM to 3:00 PM (no 13:00, 14:00 options)
  // 06:00 PM is restricted to services that say "Revisar" or "Revisión"
  const isRevision = selectedService.toLowerCase().includes('revisar') || selectedService.toLowerCase().includes('revisión') || selectedService.toLowerCase().includes('revis');
  const filteredTimeSlots = isRevision
    ? ['08:00 AM', '10:00 AM', '12:00 PM', '04:00 PM', '06:00 PM']
    : ['08:00 AM', '10:00 AM', '12:00 PM', '04:00 PM'];

  const availableOils = [
    {
      brand: 'Liqui Moly',
      name: 'Leichtlauf High Tech 5W-40',
      description: 'Sintético premium de ingeniería alemana. Máxima protección contra el desgaste y óptimo arranque en frío.',
      recommended: true,
      badge: 'Más Recomendado'
    },
    {
      brand: 'Mobil 1',
      name: 'Super 3000 5W-30',
      description: 'Sintético de alta tecnología. Excelente limpieza y control del desgaste a temperaturas extremas.',
      recommended: false,
    },
    {
      brand: 'Castrol',
      name: 'EDGE 5W-30',
      description: 'Sintético avanzado reforzado con titanio líquido. Soporta la máxima presión del motor.',
      recommended: false,
    },
    {
      brand: 'Shell',
      name: 'Helix Ultra 5W-40',
      description: 'Sintético premium formulado a partir de gas natural con tecnología PurePlus.',
      recommended: false,
    }
  ];

  // Suggest tomorrow's date by default if empty
  const getTomorrowString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dateToUse = selectedDate || getTomorrowString();
    
    // Include oil selection or brake option in the service name
    let serviceName = selectedService;
    if (selectedService === 'Cambio de Aceite') {
      serviceName = `Cambio de Aceite (${selectedOil})`;
    } else if (selectedService === 'Mantención al Sistema de Frenos') {
      serviceName = `Mantención al Sistema de Frenos (${selectedBrakeOption})`;
    }

    const newAppointment: Appointment = {
      id: `app-${Date.now()}`,
      servicio: serviceName,
      fecha: dateToUse,
      hora: selectedTime,
      comentarios: comments,
      estado: 'confirmado'
    };

    onAddAppointment(newAppointment);
    setSuccessMsg(true);
    setComments('');
    
    // Auto clear success feedback message after 4.5 seconds
    setTimeout(() => {
      setSuccessMsg(false);
    }, 4500);
  };

  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-5 shadow-sm space-y-5">
      <div className="border-b-2 border-slate-100 pb-3">
        <span className="text-[10px] font-mono uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200 font-bold">
          Servicios y Reserva Online
        </span>
        <h3 className="font-bold text-slate-800 text-lg mt-1 font-sans">Agendar una Cita</h3>
        <p className="text-xs text-slate-500">
          Evita esperas. Reserva tu bloque de atención preferencial en nuestro taller de Curicó.
        </p>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border-2 border-emerald-400 text-emerald-900 rounded-lg text-xs flex items-start gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">¡Cita Agendada con Éxito!</p>
            <p className="mt-0.5 text-emerald-800">
              Tu hora ha sido reservada y confirmada de inmediato en nuestro sistema. Te esperamos.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left: Form to Book */}
        <div className="md:col-span-7 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4 text-indigo-600" />
            Nueva Reserva
          </h4>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {/* Service Select */}
            <div>
              <label className="block text-slate-600 font-bold mb-1 uppercase tracking-wider text-[10px]">
                Selecciona el Servicio
              </label>
              <select
                value={selectedService}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedService(val);
                  const isRev = val.toLowerCase().includes('revisar') || val.toLowerCase().includes('revisión') || val.toLowerCase().includes('revis');
                  if (!isRev && selectedTime === '06:00 PM') {
                    setSelectedTime('08:00 AM');
                  }
                }}
                className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 font-sans text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800"
              >
                {availableServices.map((service) => (
                  <option key={service.name} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            {/* If Mantención al Sistema de Frenos is selected, show sub-options & recommendation note */}
            {selectedService === 'Mantención al Sistema de Frenos' && (
              <div className="p-3.5 bg-amber-50/50 border-2 border-amber-400/30 rounded-xl space-y-3.5">
                <div>
                  <label className="block text-slate-700 font-bold mb-1 uppercase tracking-wider text-[10px]">
                    Especificación del Servicio de Frenos
                  </label>
                  <select
                    value={selectedBrakeOption}
                    onChange={(e) => setSelectedBrakeOption(e.target.value)}
                    className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 font-sans text-xs text-slate-800 focus:outline-none"
                  >
                    {brakeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-start gap-2 bg-amber-100/60 border border-amber-300 p-3 rounded-lg text-[11px] text-amber-950 leading-relaxed font-medium shadow-sm">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p>
                    <span className="font-bold block text-amber-900 mb-0.5">Nota de Recomendación:</span>
                    "Al cambiar Pastillas o Balatas de freno es recomendable rectificar o cambiar Discos/Tambores de freno"
                  </p>
                </div>
              </div>
            )}

            {/* If Cambio de Aceite is selected, show available oils */}
            {selectedService === 'Cambio de Aceite' && (
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                <span className="text-[9px] font-mono uppercase bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200 font-bold block w-fit">
                  🛢️ Aceites Disponibles en Lubricentro Aranda
                </span>
                <p className="text-[10px] text-slate-500 leading-tight">
                  Selecciona el lubricante que deseas aplicar en tu vehículo. Contamos con stock verificado para servicio inmediato:
                </p>
                
                <div className="space-y-1.5 mt-2">
                  {availableOils.map((oil) => {
                    const isSelected = selectedOil === `${oil.brand} ${oil.name}`;
                    return (
                      <div
                        key={oil.name}
                        onClick={() => setSelectedOil(`${oil.brand} ${oil.name}`)}
                        className={`p-2 rounded border transition-all cursor-pointer text-left relative ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/30 ring-1 ring-indigo-600/20'
                            : 'border-slate-200 hover:border-slate-400 bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">
                            {oil.brand} <span className="text-indigo-600 font-sans font-medium">{oil.name}</span>
                          </span>
                          {oil.recommended && (
                            <span className="bg-amber-100 text-amber-800 font-mono text-[8px] font-bold px-1.5 py-0.5 rounded border border-amber-300">
                              ⭐ {oil.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[9px] text-slate-500 mt-0.5 leading-snug">
                          {oil.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Date and Hour Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 font-bold mb-1 uppercase tracking-wider text-[10px]">
                  Fecha
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 font-mono text-slate-800 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-600 font-bold mb-1 uppercase tracking-wider text-[10px]">
                  Bloque de Hora (Intervalos de 2 hrs)
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 font-sans text-slate-800 focus:outline-none"
                >
                  {filteredTimeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className="block text-slate-600 font-bold mb-1 uppercase tracking-wider text-[10px]">
                Comentarios / Síntomas del auto
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={2}
                placeholder="Ej: Siento un chillido al frenar despacio, o requiero algún filtro específico..."
                className="w-full bg-white border-2 border-slate-800 rounded p-2 text-slate-800 focus:outline-none text-[11px]"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg transition-colors uppercase tracking-wider text-[11px] flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Confirmar Mi Cita de Confianza</span>
            </button>
          </form>
        </div>

        {/* Right: Upcoming Appointments & Branch Data */}
        <div className="md:col-span-5 space-y-4">
          {/* Active Appointments */}
          <div className="space-y-2">
            <h5 className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">
              Tus Citas Programadas ({appointments.length})
            </h5>

            {appointments.length === 0 ? (
              <div className="bg-slate-50 border border-dashed border-slate-200 rounded-lg p-4 text-center text-xs text-slate-400">
                <p>No tienes citas pendientes para este vehículo.</p>
                <p className="text-[10px] text-slate-405 mt-1">¡Reserva una arriba para agilizar tu mantención!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {appointments.map((app) => (
                  <div
                    key={app.id}
                    className="border-2 border-slate-800 bg-indigo-50/20 rounded-lg p-3 text-xs relative"
                  >
                    <button
                      onClick={() => onCancelAppointment(app.id)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-red-600 p-0.5 transition-colors cursor-pointer"
                      title="Cancelar Cita"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="font-bold text-slate-800 pr-5 truncate">{app.servicio}</div>
                    
                    <div className="flex flex-wrap gap-2 text-[10px] text-slate-500 mt-1 font-mono">
                      <span className="bg-slate-100 border border-slate-200 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {app.fecha}
                      </span>
                      <span className="bg-slate-100 border border-slate-200 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {app.hora}
                      </span>
                    </div>

                    {app.comentarios && (
                      <p className="text-[10px] text-slate-600 mt-2 bg-white/70 p-1.5 rounded border border-slate-100 italic">
                        "{app.comentarios}"
                      </p>
                    )}

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 px-1.5 rounded uppercase font-mono">
                        CONFIRMADA
                      </span>
                      <span className="text-[9px] text-slate-400 italic font-sans">
                        Atención preferente
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Branch Details */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3 border-2 border-slate-950">
            <h5 className="font-bold text-amber-400 uppercase tracking-widest text-[9px] border-b border-slate-800 pb-1.5 flex items-center gap-1">
              🏠 Sucursal de Atención
            </h5>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-white text-[11px]">Lubricentro Aranda Curicó</p>
                  <p className="text-slate-300 font-sans leading-tight mt-0.5 text-[11px]">
                    Santa Fe 1256, 3340000<br />
                    Curicó, Región del Maule
                  </p>
                  <span className="text-[9px] text-slate-400 block mt-1">
                    📍 Distancia: &lt; 1 km de tu ubicación registrada
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-slate-800/60 pt-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400">Fono / WhatsApp Taller</p>
                  <p className="font-mono font-bold text-slate-200 text-xs">9 4260 0232</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
