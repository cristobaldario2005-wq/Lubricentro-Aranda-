/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Bell, Info, CheckCircle2, Award, Calendar, AlertTriangle, Eye, ArrowRight } from 'lucide-react';
import { PushNotification } from '../types';

interface NotificationCenterProps {
  notifications: PushNotification[];
  onMarkAllAsRead: () => void;
  onClearNotifications: () => void;
  onTriggerMockNotification: (notif: Partial<PushNotification>) => void;
}

export default function NotificationCenter({
  notifications,
  onMarkAllAsRead,
  onClearNotifications,
}: NotificationCenterProps) {
  const unreadCount = notifications.filter(n => !n.leido).length;

  return (
    <div className="bg-white border-2 border-slate-800 rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-800" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-4 h-4 flex items-center justify-center border border-white animate-pulse">
                {unreadCount}
              </span>
            )}
          </div>
          <h3 className="font-bold text-slate-800 text-base font-sans">Alertas & Recordatorios</h3>
        </div>
        <div className="flex gap-3 text-xs">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="text-amber-600 hover:underline font-semibold"
            >
              Marcar todo leído
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
        {notifications.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-sm">
            <p>No tienes notificaciones pendientes.</p>
          </div>
        ) : (
          notifications.map((notif) => {
            const getIcon = () => {
              switch (notif.tipo) {
                case 'alerta':
                  return <AlertTriangle className="w-4 h-4 text-amber-500" />;
                case 'puntos':
                  return <Award className="w-4 h-4 text-emerald-500" />;
                case 'servicio':
                  return <CheckCircle2 className="w-4 h-4 text-blue-500" />;
                default:
                  return <Info className="w-4 h-4 text-slate-500" />;
              }
            };

            const getBg = () => {
              if (!notif.leido) return 'bg-amber-50/75 border-amber-200';
              return 'bg-slate-50 border-slate-200';
            };

            return (
              <div
                key={notif.id}
                className={`p-3 rounded-lg border-2 text-xs transition-all ${getBg()}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    {getIcon()}
                    <span>{notif.titulo}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{notif.fecha}</span>
                </div>
                <p className="text-slate-600 leading-relaxed font-sans">{notif.mensaje}</p>
                {!notif.leido && (
                  <div className="mt-1 flex justify-end">
                    <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-mono uppercase tracking-wider">
                      Nuevo
                    </span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4 pt-4 border-t-2 border-dashed border-slate-100">
        <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-xs">
          <div className="flex items-start gap-2">
            <Calendar className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-amber-900">Próximo Cambio de Aceite Estimado</p>
              <p className="text-amber-800 mt-0.5">
                Estimado a los <strong className="font-mono">50,200 km</strong> o el <strong className="font-mono">15 de Noviembre, 2026</strong>. El motor requiere cuidado preventivo cada 10,000 km.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
