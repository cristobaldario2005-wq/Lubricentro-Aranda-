import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, Sparkles, Edit2, Check, QrCode } from 'lucide-react';
import { Vehicle } from '../types';
import { formatPatente } from './VehicleProfile';

interface UserProfileProps {
  vehicle: Vehicle;
  stampsCount: number;
  onIncrementStamps: () => void;
  onResetStamps: () => void;
}

export default function UserProfile({
  vehicle,
  stampsCount,
  onIncrementStamps,
  onResetStamps,
}: UserProfileProps) {
  // Load or initialize user details
  const [nombre, setNombre] = useState(() => {
    return localStorage.getItem('aranda_user_name') || 'Cristóbal Darío';
  });
  const [genero, setGenero] = useState(() => {
    return localStorage.getItem('aranda_user_gender') || 'Masculino';
  });
  const [correo, setCorreo] = useState(() => {
    return localStorage.getItem('aranda_user_email') || 'cristobaldario2005@gmail.com';
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempNombre, setTempNombre] = useState(nombre);
  const [tempGenero, setTempGenero] = useState(genero);
  const [tempCorreo, setTempCorreo] = useState(correo);

  const [showScannerSimulator, setShowScannerSimulator] = useState(false);

  // Save details when saved
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setNombre(tempNombre);
    setGenero(tempGenero);
    setCorreo(tempCorreo);
    localStorage.setItem('aranda_user_name', tempNombre);
    localStorage.setItem('aranda_user_gender', tempGenero);
    localStorage.setItem('aranda_user_email', tempCorreo);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempNombre(nombre);
    setTempGenero(genero);
    setTempCorreo(correo);
    setIsEditing(false);
  };

  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-6 shadow-sm max-w-4xl mx-auto">
      <div className="border-b-2 border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-200 font-bold">
            Perfil de Cliente Frecuente
          </span>
          <h3 className="font-bold text-slate-800 text-xl mt-1 font-sans">Mi Cuenta Digital</h3>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-300 transition-colors cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Editar Datos</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Personal Data details */}
        <div className="lg:col-span-7 space-y-6">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  value={tempNombre}
                  onChange={(e) => setTempNombre(e.target.value)}
                  className="w-full text-xs font-medium border-2 border-slate-300 focus:border-slate-800 focus:outline-none rounded-lg p-2.5 transition-all bg-slate-50"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Género
                </label>
                <select
                  value={tempGenero}
                  onChange={(e) => setTempGenero(e.target.value)}
                  className="w-full text-xs font-medium border-2 border-slate-300 focus:border-slate-800 focus:outline-none rounded-lg p-2.5 transition-all bg-slate-50"
                >
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                  <option value="Otro">Otro / No especificar</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={tempCorreo}
                  onChange={(e) => setTempCorreo(e.target.value)}
                  className="w-full text-xs font-medium border-2 border-slate-300 focus:border-slate-800 focus:outline-none rounded-lg p-2.5 transition-all bg-slate-50"
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Guardar Cambios</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 border-2 border-slate-300 hover:bg-slate-50 text-slate-600 font-bold text-xs py-2 px-4 rounded-lg transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Profile Card Summary Header */}
              <div className="flex items-center gap-4 bg-slate-50 p-4 border border-slate-200 rounded-xl">
                <div className="w-14 h-14 bg-slate-900 text-amber-400 border-2 border-slate-800 rounded-full flex items-center justify-center font-bold text-xl uppercase shadow-sm shrink-0">
                  {nombre.charAt(0) || 'U'}
                </div>
                <div>
                  <h4 className="font-bold text-slate-850 text-base leading-snug">{nombre}</h4>
                  <p className="text-slate-400 text-[11px] font-mono tracking-wider mt-0.5">
                    Cliente Preferencial • ID 4260
                  </p>
                </div>
              </div>

              {/* Read Only Details List */}
              <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100 bg-white">
                <div className="p-3.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">Género</span>
                  </div>
                  <span className="font-bold text-slate-800">{genero}</span>
                </div>

                <div className="p-3.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">Correo Electrónico</span>
                  </div>
                  <span className="font-mono font-bold text-slate-800">{correo}</span>
                </div>

                <div className="p-3.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Shield className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">Patente Vinculada</span>
                  </div>
                  <span className="font-mono font-bold text-slate-800 bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                    {formatPatente(vehicle.patente)}
                  </span>
                </div>

                <div className="p-3.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Sparkles className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">Visitas Acumuladas</span>
                  </div>
                  <span className="font-bold text-slate-800">{stampsCount} visitas</span>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-800 leading-relaxed">
                <p className="font-bold mb-1">🔐 Seguridad y Privacidad Garantizada</p>
                Tus datos de contacto están vinculados de manera segura e inteligente a la patente de tu vehículo. En el mesón de Lubricentro Aranda, solo requieres que escaneen tu código QR para sincronizar tu historial de servicio.
              </div>
            </div>
          )}
        </div>

        {/* Right Column: QR display & simulation */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-6 border-2 border-slate-800 rounded-xl bg-slate-50/50 relative">
          <p className="font-bold text-slate-850 text-xs mb-3 flex items-center gap-1">
            <QrCode className="w-4 h-4 text-slate-800" />
            <span>Mi QR de Cliente Personal</span>
          </p>

          {/* Visual QR Code Drawing */}
          <div className="bg-white border-4 border-slate-800 p-4 rounded-lg shadow-sm relative">
            <div className="w-40 h-40 border-2 border-slate-100 p-1 flex flex-wrap justify-between items-between content-between relative">
              {/* Corner squares (QR Registration Marks) */}
              <div className="w-9 h-9 border-4 border-slate-800 bg-white flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-slate-800" />
              </div>
              <div className="w-9 h-9 border-4 border-slate-800 bg-white flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-slate-800" />
              </div>
              <div className="w-9 h-9 border-4 border-slate-800 bg-white flex items-center justify-center mt-22">
                <div className="w-2.5 h-2.5 bg-slate-800" />
              </div>

              {/* Fake QR code pixels blocks */}
              <div className="absolute top-2 right-14 w-6 h-6 bg-slate-800 rounded-sm" />
              <div className="absolute top-14 left-2 w-4 h-8 bg-slate-800 rounded-sm" />
              <div className="absolute top-10 right-2 w-8 h-4 bg-slate-800 rounded-sm" />
              <div className="absolute top-16 left-16 w-4 h-4 bg-slate-800 rounded-sm" />
              <div className="absolute bottom-5 right-12 w-8 h-6 bg-slate-800 rounded-sm" />
              <div className="absolute bottom-14 right-2 w-6 h-6 bg-slate-800 rounded-sm" />
              <div className="absolute bottom-7 right-2 w-4 h-4 bg-slate-800 rounded-sm" />
              <div className="absolute bottom-2 left-14 w-8 h-4 bg-slate-800 rounded-sm" />
              <div className="absolute top-16 right-16 w-4 h-4 bg-slate-800 rounded-sm" />

              {/* Little custom logo overlay */}
              <div className="absolute inset-0 m-auto w-10 h-10 bg-white border-2 border-slate-800 rounded-lg flex items-center justify-center shadow">
                <span className="font-extrabold text-[11px] text-slate-800 tracking-wider">LA</span>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 mt-4 font-medium px-2 leading-relaxed">
            Presenta este código en el mesón para identificarte automáticamente y sumar tu visita sin trámites manuales.
          </p>

          {/* Simulator button */}
          <div className="mt-5 w-full border-t border-slate-200 pt-3">
            <button
              onClick={() => setShowScannerSimulator(!showScannerSimulator)}
              className="text-[10px] font-bold text-blue-600 hover:text-blue-800 underline block mx-auto cursor-pointer"
            >
              [Simulador de Escáner de Caja]
            </button>

            {showScannerSimulator && (
              <div className="mt-2 bg-white border border-blue-300 rounded p-2.5 text-[10px] animate-fade-in text-left w-full">
                <p className="text-blue-800 font-semibold mb-1">Estatus del Lector en Caja:</p>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      onIncrementStamps();
                      setShowScannerSimulator(false);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 px-2 rounded tracking-wide text-[9px] w-full cursor-pointer transition-colors"
                  >
                    + Registrar 1 Visita para {nombre.split(' ')[0]}
                  </button>
                  <button
                    onClick={() => {
                      onResetStamps();
                      setShowScannerSimulator(false);
                    }}
                    className="border border-slate-300 hover:bg-slate-50 text-slate-600 py-1.5 px-2 rounded text-[9px] cursor-pointer transition-colors"
                    title="Reiniciar Tarjeta"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
