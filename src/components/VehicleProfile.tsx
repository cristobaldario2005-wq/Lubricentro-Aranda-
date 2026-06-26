/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Car, FileText, Calendar, Compass, Edit2, Check, User, ShieldCheck, HelpCircle } from 'lucide-react';
import { Vehicle, OilRecord } from '../types';

interface VehicleProfileProps {
  vehicle: Vehicle;
  onUpdateVehicle: (updated: Vehicle) => void;
}

export function formatPatente(patente: string): string {
  const cleaned = patente.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (cleaned.length === 6) {
    return `${cleaned.slice(0, 2)}-${cleaned.slice(2, 4)}-${cleaned.slice(4)}`;
  }
  return patente.toUpperCase();
}

export default function VehicleProfile({ vehicle, onUpdateVehicle }: VehicleProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMarca, setEditedMarca] = useState(vehicle.marca);
  const [editedModelo, setEditedModelo] = useState(vehicle.modelo);
  const [editedAnio, setEditedAnio] = useState(vehicle.anio);
  const [editedKilometraje, setEditedKilometraje] = useState(vehicle.kilometraje);
  const [editedPatente, setEditedPatente] = useState(vehicle.patente);
  const [editedAceite, setEditedAceite] = useState(vehicle.tipoAceiteRecomendado);

  const handleSave = () => {
    onUpdateVehicle({
      ...vehicle,
      marca: editedMarca,
      modelo: editedModelo,
      anio: Number(editedAnio),
      kilometraje: Number(editedKilometraje),
      patente: formatPatente(editedPatente),
      tipoAceiteRecomendado: editedAceite,
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-5 shadow-sm relative overflow-hidden">

      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
            Ficha del Vehículo
          </span>
          <h3 className="font-bold text-slate-800 text-lg mt-1 font-sans flex items-center gap-2">
            <Car className="w-5 h-5 text-slate-600 shrink-0" />
            <span>Perfil del Vehículo</span>
          </h3>
        </div>

        <button
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className="flex items-center gap-1.5 text-xs font-bold border-2 border-slate-800 bg-white hover:bg-slate-50 text-slate-800 px-3 py-1.5 rounded-lg transition-all"
        >
          {isEditing ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Guardar</span>
            </>
          ) : (
            <>
              <Edit2 className="w-3.5 h-3.5" />
              <span>Editar Datos</span>
            </>
          )}
        </button>
      </div>

      {isEditing ? (
        <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 p-4 rounded-lg border-2 border-dashed border-slate-200 text-xs">
          <div>
            <label className="block text-slate-500 font-bold mb-1 uppercase tracking-wider text-[10px]">Patente</label>
            <input
              type="text"
              value={editedPatente}
              onChange={(e) => setEditedPatente(e.target.value)}
              className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 font-mono text-slate-800 focus:outline-none"
              placeholder="e.g. GR-TL-82"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1 uppercase tracking-wider text-[10px]">Marca</label>
            <input
              type="text"
              value={editedMarca}
              onChange={(e) => setEditedMarca(e.target.value)}
              className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 text-slate-800 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1 uppercase tracking-wider text-[10px]">Modelo</label>
            <input
              type="text"
              value={editedModelo}
              onChange={(e) => setEditedModelo(e.target.value)}
              className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 text-slate-800 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1 uppercase tracking-wider text-[10px]">Año</label>
            <input
              type="number"
              value={editedAnio}
              onChange={(e) => setEditedAnio(Number(e.target.value))}
              className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 text-slate-800 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1 uppercase tracking-wider text-[10px]">Kilometraje Actual</label>
            <input
              type="number"
              value={editedKilometraje}
              onChange={(e) => setEditedKilometraje(Number(e.target.value))}
              className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 font-mono text-slate-800 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1 uppercase tracking-wider text-[10px]">Aceite Recomendado</label>
            <input
              type="text"
              value={editedAceite}
              onChange={(e) => setEditedAceite(e.target.value)}
              className="w-full bg-white border-2 border-slate-800 rounded px-2.5 py-1.5 text-slate-800 focus:outline-none"
            />
          </div>
        </div>
      ) : (
        <div className="mb-6 grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* License Plate Graphic */}
          <div className="md:col-span-4 flex flex-col justify-center items-center p-4 bg-slate-50 border-2 border-slate-200 rounded-xl relative">
            {/* Real Chilean Plate Graphic */}
            <div className="w-full bg-white border-[3px] border-slate-900 rounded-md py-1 px-3 shadow-md relative flex flex-col items-center">
              {/* Thin inner border line */}
              <div className="absolute inset-0.5 border border-slate-400 rounded pointer-events-none" />
              
              {/* Top blue header for "CHILE" */}
              <div className="w-full flex justify-between items-center px-1.5 pt-0.5 z-10">
                <span className="text-[7px] font-black font-sans text-blue-800 tracking-widest uppercase">
                  CHILE
                </span>
                <div className="w-2 h-2 rounded-full bg-slate-300 border border-slate-400" title="Sello de Registro de Patente" />
              </div>

              {/* Bold centered license numbers */}
              <div className="font-mono font-black text-2xl text-slate-900 tracking-widest uppercase py-1.5 z-10 leading-none">
                {formatPatente(vehicle.patente)}
              </div>
            </div>
            
            <div className="w-full mt-2 text-center text-[10px] text-slate-500 font-sans font-medium">
              Patente Oficial Vinculada
            </div>
          </div>

          {/* Vehicle Attributes */}
          <div className="md:col-span-8 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <div className="border-b border-slate-100 pb-1.5">
              <span className="text-slate-400 font-medium block">Marca y Modelo</span>
              <span className="font-bold text-slate-800">{vehicle.marca} {vehicle.modelo}</span>
            </div>
            <div className="border-b border-slate-100 pb-1.5">
              <span className="text-slate-400 font-medium block">Año Fabricación</span>
              <span className="font-bold text-slate-800 font-mono">{vehicle.anio}</span>
            </div>
            <div className="border-b border-slate-100 pb-1.5">
              <span className="text-slate-400 font-medium block">Kilometraje Actual</span>
              <span className="font-bold text-slate-800 font-mono">{vehicle.kilometraje.toLocaleString()} km</span>
            </div>
            <div className="border-b border-slate-100 pb-1.5">
              <span className="text-slate-400 font-medium block">Aceite Recomendado</span>
              <span className="font-bold text-blue-700">{vehicle.tipoAceiteRecomendado}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
