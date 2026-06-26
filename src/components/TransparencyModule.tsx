/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, ShieldAlert, Sparkles, Award, Camera, CheckSquare, Clock, ArrowRight, CornerDownRight } from 'lucide-react';
import { TransparencyImage } from '../types';

interface TransparencyModuleProps {
  images: TransparencyImage[];
}

export default function TransparencyModule({ images }: TransparencyModuleProps) {
  const [selectedImage, setSelectedImage] = useState<TransparencyImage | null>(images[0] || null);
  const [activeTab, setActiveTab] = useState<'comparador' | 'explicacion'>('comparador');

  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3 mb-4">
        <div>
          <span className="text-[10px] font-mono uppercase bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-bold">
            Módulo de Transparencia Real-Time
          </span>
          <h3 className="font-bold text-slate-800 text-lg mt-1 font-sans">Evidencia de Trabajo (Vieja vs Nueva)</h3>
        </div>
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('comparador')}
            className={`px-3 py-1 text-xs font-bold rounded ${
              activeTab === 'comparador'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Galería
          </button>
          <button
            onClick={() => setActiveTab('explicacion')}
            className={`px-3 py-1 text-xs font-bold rounded ${
              activeTab === 'explicacion'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            ¿Cómo Funciona?
          </button>
        </div>
      </div>

      {activeTab === 'explicacion' ? (
        <div className="space-y-4 text-xs text-slate-600 py-2 leading-relaxed">
          <div className="bg-emerald-50/75 border border-emerald-100 rounded-lg p-4">
            <h4 className="font-bold text-emerald-900 flex items-center gap-1.5 mb-1 text-sm">
              <Award className="w-4 h-4 text-emerald-600" /> El Sello de Confianza Aranda
            </h4>
            <p>
              La mayor fuente de desconfianza en los lubricentros es la incertidumbre: ¿Realmente cambiaron el filtro? ¿Era de la marca acordada? ¿Vaciaron el aceite viejo por completo?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="border border-slate-200 rounded-lg p-3 bg-slate-50">
              <div className="font-bold text-slate-800 mb-1 flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px]">1</span>
                <span>Registro In-situ</span>
              </div>
              <p className="text-slate-500">
                El mecánico toma fotos directas desde la app de taller al desmontar la pieza vieja y al instalar la pieza nueva.
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3 bg-slate-50">
              <div className="font-bold text-slate-800 mb-1 flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px]">2</span>
                <span>Metadatos GPS e Hito</span>
              </div>
              <p className="text-slate-500">
                Cada foto lleva marca de agua con la hora exacta, coordenadas y la firma digital del técnico asignado, evitando fotos recicladas.
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3 bg-slate-50">
              <div className="font-bold text-slate-800 mb-1 flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px]">3</span>
                <span>Garantía Física</span>
              </div>
              <p className="text-slate-500">
                Al final del servicio, el cliente puede pedir que le entreguen las piezas viejas en una bolsa sellada ecológica de Lubricentro Aranda.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* List of items replaced */}
          <div className="md:col-span-4 space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
              Componentes Inspeccionados
            </p>
            {images.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className={`w-full text-left p-3 rounded-lg border-2 text-xs transition-all flex justify-between items-center ${
                  selectedImage?.id === item.id
                    ? 'border-slate-800 bg-slate-50 font-bold'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  <p className="text-slate-800 font-semibold">{item.pieza}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{item.fechaHora}</p>
                </div>
                {item.verificado && (
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full shrink-0" title="Verificado" />
                )}
              </button>
            ))}
          </div>

          {/* Detailed side-by-side image viewer */}
          <div className="md:col-span-8 bg-slate-50 border-2 border-slate-200 rounded-xl p-4">
            {selectedImage ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-slate-600" />
                    Inspección: <strong className="text-slate-950 underline">{selectedImage.pieza}</strong>
                  </span>
                  <div className="flex items-center gap-1 text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono">
                    <Clock className="w-3 h-3" /> {selectedImage.fechaHora}
                  </div>
                </div>

                {/* Old vs New Image container */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Before (Old part) */}
                  <div className="flex flex-col">
                    <div className="relative border-2 border-slate-800 rounded-lg overflow-hidden h-[180px] bg-slate-200 group">
                      <img
                        src={selectedImage.urlAntes}
                        alt="Pieza Vieja"
                        className="w-full h-full object-cover grayscale brightness-90"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 bg-rose-600 text-white text-[9px] font-bold px-2 py-0.5 rounded font-mono shadow">
                        PIEZA VIEJA (ANTES)
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-black/50 text-white text-[10px] p-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Desmontado</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1.5 text-center italic">
                      Estado al desmontar la pieza usada
                    </p>
                  </div>

                  {/* After (New part) */}
                  <div className="flex flex-col">
                    <div className="relative border-2 border-slate-800 rounded-lg overflow-hidden h-[180px] bg-slate-200 group">
                      <img
                        src={selectedImage.urlDespues}
                        alt="Pieza Nueva"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded font-mono shadow">
                        PIEZA NUEVA (INSTALADA)
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-black/50 text-white text-[10px] p-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Reemplazado verificado</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1.5 text-center italic">
                      Repuesto nuevo instalado verificado
                    </p>
                  </div>
                </div>

                {/* Mechanic's report notes */}
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-lg p-3 text-xs">
                  <div className="flex items-start gap-2">
                    <CornerDownRight className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-700">Informe del Especialista:</p>
                      <p className="text-slate-600 mt-0.5">{selectedImage.notaMecanico}</p>
                    </div>
                  </div>
                </div>

                {/* Security and confidence signature badge */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg p-3 text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      Verificación digital exitosa. Encriptado con ID único de motor de Lubricentro Aranda.
                    </span>
                  </div>
                  <span className="font-mono bg-emerald-150 text-emerald-900 px-2 py-0.5 rounded border border-emerald-200 font-bold tracking-wider">
                    Sello: TRUST-ARANDA-OK
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-sm">
                <p>No hay evidencias fotográficas registradas para este vehículo aún.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
