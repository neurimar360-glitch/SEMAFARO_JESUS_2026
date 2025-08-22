import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AlertModal = ({ alert, onClose }) => {
  if (!alert) return null;

  const getUrgencyColor = (urgencia) => {
    switch (urgencia) {
      case 'alta': return 'bg-red-500';
      case 'media': return 'bg-orange-500';
      case 'baixa': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getUrgencyText = (urgencia) => {
    switch (urgencia) {
      case 'alta': return 'ATENÇÃO!';
      case 'media': return 'Cuidado!';
      case 'baixa': return 'Radar à frente';
      default: return 'Alerta';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className={`${getUrgencyColor(alert.urgencia)} rounded-lg p-6 max-w-sm w-full text-white relative animate-pulse`}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="absolute top-2 right-2 text-white hover:bg-white/20"
        >
          <X className="w-4 h-4" />
        </Button>

        <div className="text-center">
          <AlertTriangle className="w-12 h-12 mx-auto mb-4" />
          
          <h2 className="text-xl font-bold mb-2">
            {getUrgencyText(alert.urgencia)}
          </h2>
          
          <p className="text-lg mb-4">
            CÂMERA DE VELOCIDADE À FRENTE!
          </p>

          <div className="bg-white/20 rounded-lg p-4 mb-4">
            <div className="flex justify-center items-center mb-2">
              <div className="bg-white text-black rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
                {alert.limite_velocidade}
              </div>
            </div>
            <p className="text-sm">km/h</p>
          </div>

          <div className="flex justify-between text-sm mb-4">
            <div>
              <span className="block font-semibold">Distância</span>
              <span>{Math.round(alert.distancia)}m</span>
            </div>
            <div>
              <span className="block font-semibold">Sua velocidade</span>
              <span className={alert.excesso ? 'text-red-200 font-bold' : ''}>
                {alert.velocidade_atual} km/h
              </span>
            </div>
          </div>

          {alert.excesso && (
            <div className="bg-red-700 rounded p-2 mb-4">
              <p className="text-sm font-bold">⚠️ VELOCIDADE ACIMA DO LIMITE!</p>
            </div>
          )}

          <div className="text-xs opacity-75">
            {alert.radar.rodovia} - KM {alert.radar.km}
            <br />
            {alert.radar.municipio}/{alert.radar.uf}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;

