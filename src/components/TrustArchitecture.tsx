/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert, Users, TrendingUp, Sparkles, AlertTriangle, PlayCircle } from 'lucide-react';

export default function TrustArchitecture() {
  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-6 shadow-sm space-y-8">
      {/* Introduction */}
      <div>
        <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
          Arquitectura UX / Caso de Estudio
        </span>
        <h3 className="font-bold text-slate-800 text-xl mt-1 font-sans">Estrategia para Resolver la Fricción del Cliente</h3>
        <p className="text-slate-500 text-xs mt-1.5 leading-relaxed max-w-3xl">
          En el rubro automotriz, el cliente promedio experimenta altos niveles de asimetría de información y ansiedad. Diseñamos la arquitectura de Lubricentro Aranda en torno a cuatro pilares estratégicos de confianza para transformar la sospecha en lealtad absoluta.
        </p>
      </div>

      {/* Visual Flow diagram */}
      <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-5 relative overflow-hidden">
        {/* Grid pattern background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4 flex items-center gap-1">
          <PlayCircle className="w-4 h-4 text-slate-600" /> Flujo Crítico de Transparencia del Servicio
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative text-xs">
          {/* Step 1 */}
          <div className="bg-white border border-slate-300 rounded-lg p-3 relative shadow-xs">
            <span className="absolute -top-2.5 -left-1.5 w-6 h-6 rounded-full bg-slate-800 text-white font-mono font-bold flex items-center justify-center text-[10px]">
              1
            </span>
            <p className="font-bold text-slate-800 mt-1 mb-1.5">Recepción & Registro</p>
            <p className="text-slate-500 text-[11px] leading-snug">
              El cliente llega al lubricentro. El mecánico ingresa la patente. Se recupera el historial de aceites pasados y recomendados.
            </p>
            <div className="mt-3 text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded inline-block font-mono">
              Ficha del Vehículo
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-slate-300 rounded-lg p-3 relative shadow-xs">
            <span className="absolute -top-2.5 -left-1.5 w-6 h-6 rounded-full bg-slate-800 text-white font-mono font-bold flex items-center justify-center text-[10px]">
              2
            </span>
            <p className="font-bold text-slate-800 mt-1 mb-1.5">Servicio Transparente</p>
            <p className="text-slate-500 text-[11px] leading-snug">
              Durante la fosa, el mecánico fotografía la pieza antigua dañada y luego el nuevo repuesto instalado. Ambas suben en tiempo real.
            </p>
            <div className="mt-3 text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded inline-block font-bold">
              Evidencia Vieja vs Nueva
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-slate-300 rounded-lg p-3 relative shadow-xs">
            <span className="absolute -top-2.5 -left-1.5 w-6 h-6 rounded-full bg-slate-800 text-white font-mono font-bold flex items-center justify-center text-[10px]">
              3
            </span>
            <p className="font-bold text-slate-800 mt-1 mb-1.5">Pago & Check-in QR</p>
            <p className="text-slate-500 text-[11px] leading-snug">
              Al facturar, el cliente presenta su QR desde la app. Se valida la visita, estampando la tarjeta loyalty y gatillando alertas de puntos.
            </p>
            <div className="mt-3 text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded inline-block font-bold">
              Escaneo Caja QR
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white border border-slate-300 rounded-lg p-3 relative shadow-xs">
            <span className="absolute -top-2.5 -left-1.5 w-6 h-6 rounded-full bg-slate-800 text-white font-mono font-bold flex items-center justify-center text-[10px]">
              4
            </span>
            <p className="font-bold text-slate-800 mt-1 mb-1.5">Aviso Preventivo</p>
            <p className="text-slate-500 text-[11px] leading-snug">
              Pasados los meses o kilometraje estimado, el sistema dispara notificaciones push preventivas para el próximo servicio mecánico.
            </p>
            <div className="mt-3 text-[10px] bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded inline-block font-bold">
              Notificación Push
            </div>
          </div>
        </div>
      </div>

      {/* Comparison table traditional vs transparency */}
      <div>
        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">
          ¿Por qué este diseño transforma la relación comercial?
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Traditional Lubricentro problems */}
          <div className="border border-rose-200 bg-rose-50/55 rounded-xl p-4 space-y-3">
            <h5 className="font-bold text-rose-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-600" /> El Problema Tradicional (Fricción)
            </h5>
            <ul className="space-y-2 text-rose-800">
              <li className="flex items-start gap-1.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Desconfianza del Repuesto:</strong> El cliente sospecha si realmente se cambió el filtro de aceite o polen.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Pérdida de Registro:</strong> Tarjetas de papel colgadas en el motor se borran, rompen o pierden con facilidad.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Olvidos del Próximo Servicio:</strong> Sin alertas personalizadas, el motor sufre daños por sobrepasar el kilometraje.</span>
              </li>
            </ul>
          </div>

          {/* Lubricentro Aranda solutions */}
          <div className="border border-emerald-200 bg-emerald-50/55 rounded-xl p-4 space-y-3">
            <h5 className="font-bold text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> La Solución Lubricentro Aranda (Confianza)
            </h5>
            <ul className="space-y-2 text-emerald-800">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Prueba Visual Irrefutable:</strong> Galería certificada de la pieza vieja junto a la pieza nueva con marcas de agua.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Historial en la Nube:</strong> Consulta inmediata de aceites y filtros instalados, útil ante garantías o reventas del auto.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Gatillo de Retención Automático:</strong> Notificaciones predictivas inteligentes calculadas según kilometraje real.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trust success metrics */}
      <div className="border-t border-slate-200 pt-5">
        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4 flex items-center gap-1">
          <TrendingUp className="w-4 h-4 text-slate-600" /> Retorno de Inversión UX (Métricas Clave)
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200">
            <span className="block text-xl font-black text-slate-800 font-mono">+40%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Tasa de Retorno</span>
            <p className="text-[9px] text-slate-400 mt-1">Clientes regresan motivados por los puntos QR y alertas preventivas.</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200">
            <span className="block text-xl font-black text-slate-800 font-mono">98.2%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Satisfacción de Confianza</span>
            <p className="text-[9px] text-slate-400 mt-1">Encuestados afirman que ver las fotos viejas vs nuevas elimina su duda de estafa.</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200">
            <span className="block text-xl font-black text-slate-800 font-mono">1.8 Meses</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Reducción de Retraso</span>
            <p className="text-[9px] text-slate-400 mt-1">La notificación push preventiva hace que los clientes hagan su servicio a tiempo.</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200">
            <span className="block text-xl font-black text-slate-800 font-mono">+15%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Ticket Promedio</span>
            <p className="text-[9px] text-slate-400 mt-1">La transparencia fotográfica facilita que el cliente apruebe preventivos sugeridos.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
