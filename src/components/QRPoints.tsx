/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, QrCode, Sparkles, Filter, Wrench, CircleAlert, Gift, Check, Flame } from 'lucide-react';
import { RewardItem, Vehicle } from '../types';
import { REWARD_ITEMS } from '../data';

interface QRPointsProps {
  vehicle: Vehicle;
  stampsCount: number;
  onIncrementStamps: () => void;
  onResetStamps: () => void;
  onRedeemReward: (reward: RewardItem) => void;
  viewMode?: 'all' | 'puntos_only' | 'qr_only';
}

export default function QRPoints({
  vehicle,
  stampsCount,
  onIncrementStamps,
  onResetStamps,
  onRedeemReward,
  viewMode = 'all',
}: QRPointsProps) {
  const [showScannerSimulator, setShowScannerSimulator] = useState(false);
  const [redeemedAlert, setRedeemedAlert] = useState<string | null>(null);

  const totalStampsGoal = 8;

  // Render stamps circles
  const renderStamps = () => {
    const stamps = [];
    for (let i = 1; i <= totalStampsGoal; i++) {
      const isStamped = i <= stampsCount;
      stamps.push(
        <div
          key={i}
          className={`relative w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
            isStamped
              ? 'border-slate-800 bg-amber-400 text-slate-800 scale-105 shadow-sm'
              : 'border-slate-300 border-dashed bg-slate-50 text-slate-400'
          }`}
        >
          {isStamped ? (
            <div className="flex flex-col items-center justify-center">
              <Flame className="w-5 h-5 text-slate-850 animate-bounce" />
              <span className="text-[8px] font-mono font-bold leading-none mt-0.5">Visita</span>
            </div>
          ) : (
            <span className="text-xs font-mono font-bold">{i}</span>
          )}

          {/* Connected lines in background */}
          {i < totalStampsGoal && (
            <div
              className={`absolute left-12 top-1/2 -translate-y-1/2 w-4 h-[2px] -z-10 ${
                i < stampsCount ? 'bg-amber-400' : 'bg-slate-200'
              }`}
            />
          )}
        </div>
      );
    }
    return stamps;
  };

  const handleRedeemClick = (reward: RewardItem) => {
    if (stampsCount >= reward.visitasRequeridas) {
      onRedeemReward(reward);
      setRedeemedAlert(`¡Felicidades! Has canjeado: "${reward.titulo}". Presenta tu código QR en caja para validarlo.`);
      setTimeout(() => setRedeemedAlert(null), 6000);
    }
  };

  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-5 shadow-sm">
      <div className="border-b-2 border-slate-100 pb-3 mb-4">
        <span className="text-[10px] font-mono uppercase bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-200 font-bold">
          {viewMode === 'qr_only' ? 'Identificación Digital' : 'Programa de Lealtad y Confianza'}
        </span>
        <h3 className="font-bold text-slate-800 text-lg mt-1 font-sans">
          {viewMode === 'qr_only' ? 'Mi QR Personal' : 'Sistema de Puntos & Visitas'}
        </h3>
      </div>

      {redeemedAlert && viewMode !== 'qr_only' && (
        <div className="mb-4 p-3 bg-amber-50 border-2 border-amber-400 text-amber-900 rounded-lg text-xs flex items-start gap-2 animate-bounce">
          <Gift className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Premio Canjeado con Éxito</p>
            <p className="mt-0.5 text-amber-800">{redeemedAlert}</p>
          </div>
        </div>
      )}

      <div className={viewMode === 'all' ? "grid grid-cols-1 md:grid-cols-12 gap-6 items-center" : "space-y-4"}>
        {/* Stamp loyalty card */}
        {(viewMode === 'all' || viewMode === 'puntos_only') && (
          <div className={viewMode === 'all' ? "md:col-span-8 space-y-4" : "space-y-4"}>
            <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Tu Tarjeta Digital de Cambios</h4>
                  <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider">
                    Patente: {vehicle.patente}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-800 bg-amber-300 px-2 py-1 rounded">
                    {stampsCount} / {totalStampsGoal} Visitas
                  </span>
                </div>
              </div>

              {/* Stamp Circles Grid */}
              <div className="flex flex-wrap gap-4 items-center justify-center py-4">
                {renderStamps()}
              </div>

              <p className="text-[10px] text-slate-500 text-center mt-2 font-medium">
                Cada cambio de aceite en Lubricentro Aranda suma 1 visita automática. ¡Sin papeles que perder!
              </p>
            </div>

            {/* List of Rewards */}
            <div className="space-y-2">
              <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-[10px]">
                Premios y Canjes Disponibles:
              </h5>

              <div className="grid grid-cols-1 gap-2">
                {REWARD_ITEMS.map((reward) => {
                  const canRedeem = stampsCount >= reward.visitasRequeridas;
                  const progressPercentage = Math.min((stampsCount / reward.visitasRequeridas) * 100, 100);

                  const getIcon = () => {
                    switch (reward.icono) {
                      case 'Wrench':
                        return <Wrench className="w-4 h-4" />;
                      case 'Filter':
                        return <Filter className="w-4 h-4" />;
                      default:
                        return <Sparkles className="w-4 h-4" />;
                    }
                  };

                  return (
                    <div
                      key={reward.id}
                      className={`border-2 rounded-lg p-3 transition-all text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                        canRedeem
                          ? 'border-emerald-600 bg-emerald-50/50'
                          : 'border-slate-100 bg-slate-50/50'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-slate-800">
                          <div className={`p-1 rounded ${canRedeem ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                            {getIcon()}
                          </div>
                          <span>{reward.titulo}</span>
                        </div>
                        <p className="text-slate-500 text-[11px] leading-snug">{reward.descripcion}</p>

                        {/* Micro progress bar */}
                        <div className="w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                          <div
                            className={`h-full rounded-full ${canRedeem ? 'bg-emerald-500' : 'bg-slate-400'}`}
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        <span className="text-[10px] font-mono text-slate-500">
                          {reward.visitasRequeridas} visitas
                        </span>
                        <button
                          onClick={() => handleRedeemClick(reward)}
                          disabled={!canRedeem}
                          className={`font-bold px-3 py-1.5 rounded-lg text-xs transition-all ${
                            canRedeem
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-sm'
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {canRedeem ? 'Canjear Ahora' : 'Bloqueado'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* QR Code generator box */}
        {(viewMode === 'all' || viewMode === 'qr_only') && (
          <div className={viewMode === 'all' ? "md:col-span-4 flex flex-col items-center justify-center text-center p-4 border-2 border-slate-800 rounded-xl bg-slate-50/50 relative" : "flex flex-col items-center justify-center text-center p-6 border-2 border-slate-800 rounded-xl bg-slate-50/50 relative max-w-md mx-auto"}>
            <p className="font-bold text-slate-800 text-xs mb-3">Mi QR de Cliente</p>

            {/* Visual QR Code Drawing with Tailwind CSS */}
            <div className="bg-white border-4 border-slate-800 p-3 rounded-lg shadow-sm relative">
              <div className="w-36 h-36 border-2 border-slate-200 p-1 flex flex-wrap justify-between items-between content-between relative">
                {/* Corner squares (QR Registration Marks) */}
                <div className="w-8 h-8 border-4 border-slate-800 bg-white flex items-center justify-center">
                  <div className="w-2 h-2 bg-slate-800" />
                </div>
                <div className="w-8 h-8 border-4 border-slate-800 bg-white flex items-center justify-center">
                  <div className="w-2 h-2 bg-slate-800" />
                </div>
                <div className="w-8 h-8 border-4 border-slate-800 bg-white flex items-center justify-center mt-20">
                  <div className="w-2 h-2 bg-slate-800" />
                </div>

                {/* Fake QR code pixels blocks */}
                <div className="absolute top-2 right-12 w-6 h-6 bg-slate-800 rounded-sm" />
                <div className="absolute top-12 left-2 w-4 h-8 bg-slate-800 rounded-sm" />
                <div className="absolute top-8 right-2 w-8 h-4 bg-slate-800 rounded-sm" />
                <div className="absolute top-16 left-16 w-4 h-4 bg-slate-800 rounded-sm" />
                <div className="absolute bottom-4 right-10 w-8 h-6 bg-slate-800 rounded-sm" />
                <div className="absolute bottom-12 right-2 w-6 h-6 bg-slate-800 rounded-sm" />
                <div className="absolute bottom-6 right-2 w-4 h-4 bg-slate-800 rounded-sm" />
                <div className="absolute bottom-2 left-12 w-8 h-4 bg-slate-800 rounded-sm" />
                <div className="absolute top-14 right-14 w-4 h-4 bg-slate-800 rounded-sm" />

                {/* Little custom logo overlay */}
                <div className="absolute inset-0 m-auto w-8 h-8 bg-white border-2 border-slate-850 rounded flex items-center justify-center shadow">
                  <span className="font-bold text-[10px] text-slate-800">A</span>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-500 mt-3 font-medium px-2 leading-relaxed">
              Escanea este código en el mesón de Lubricentro Aranda para sumar tu visita tras realizar el servicio.
            </p>

            {/* Simulator button */}
            <div className="mt-4 w-full border-t border-slate-200 pt-3">
              <button
                onClick={() => setShowScannerSimulator(!showScannerSimulator)}
                className="text-[10px] font-bold text-blue-600 hover:text-blue-800 underline block mx-auto cursor-pointer"
              >
                [Simulador de Escáner de Caja]
              </button>

              {showScannerSimulator && (
                <div className="mt-2 bg-white border border-blue-300 rounded p-2 text-[10px] animate-fade-in text-left w-full">
                  <p className="text-blue-800 font-semibold mb-1">Panel de Caja (Mecánico):</p>
                  <div className="flex gap-1">
                    <button
                      onClick={() => {
                        onIncrementStamps();
                        setShowScannerSimulator(false);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded tracking-wide text-[9px] w-full cursor-pointer"
                    >
                      + Registrar 1 Visita
                    </button>
                    <button
                      onClick={() => {
                        onResetStamps();
                        setShowScannerSimulator(false);
                      }}
                      className="border border-slate-300 hover:bg-slate-50 text-slate-600 py-1 px-1.5 rounded text-[9px] cursor-pointer"
                      title="Reiniciar Tarjeta"
                    >
                      Reiniciar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
