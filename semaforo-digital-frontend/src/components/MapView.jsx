import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MapView = ({ currentLocation, radares, onLocationUpdate }) => {
  const [userLocation, setUserLocation] = useState(currentLocation || { lat: -23.401335, lon: -46.575964 });
  const [currentSpeed, setCurrentSpeed] = useState(65);
  const [isTracking, setIsTracking] = useState(false);

  // Simular movimento do usuário para demonstração
  useEffect(() => {
    if (isTracking) {
      const interval = setInterval(() => {
        setUserLocation(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lon: prev.lon + (Math.random() - 0.5) * 0.001
        }));
        setCurrentSpeed(Math.floor(Math.random() * 40) + 40); // 40-80 km/h
        
        if (onLocationUpdate) {
          onLocationUpdate(userLocation, currentSpeed);
        }
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isTracking, userLocation, onLocationUpdate]);

  const toggleTracking = () => {
    setIsTracking(!isTracking);
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg overflow-hidden border-2 border-gray-200">
      {/* Ruas simuladas */}
      <div className="absolute top-1/2 left-0 right-0 h-8 bg-gray-400 transform -translate-y-1/2 opacity-60"></div>
      <div className="absolute top-0 bottom-0 left-1/2 w-8 bg-gray-400 transform -translate-x-1/2 opacity-60"></div>
      
      {/* Localização do usuário */}
      <div 
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
        style={{ 
          left: '50%', 
          top: '50%'
        }}
      >
        <div className="relative">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
          {isTracking && (
            <div className="absolute inset-0 w-4 h-4 bg-blue-500 rounded-full animate-ping opacity-75"></div>
          )}
        </div>
      </div>

      {/* Radares próximos */}
      <div 
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
        style={{ left: '65%', top: '35%' }}
      >
        <div className="flex flex-col items-center">
          <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />
          <div className="text-xs bg-red-500 text-white px-1 rounded mt-1">
            350m
          </div>
        </div>
      </div>

      <div 
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
        style={{ left: '30%', top: '70%' }}
      >
        <div className="flex flex-col items-center">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <div className="text-xs bg-orange-500 text-white px-1 rounded mt-1">
            850m
          </div>
        </div>
      </div>

      {/* Informações de velocidade */}
      <div className="absolute top-4 left-4 z-30">
        <div className="bg-white rounded-full p-3 shadow-lg">
          <div className="text-center">
            <div className="text-xl font-bold text-red-500 border-2 border-red-500 rounded-full w-12 h-12 flex items-center justify-center">
              80
            </div>
            <div className="text-xs text-gray-600 mt-1">km/h</div>
          </div>
        </div>
      </div>

      {/* Velocidade atual */}
      <div className="absolute top-4 right-4 z-30">
        <div className="bg-white rounded-lg p-2 shadow-lg">
          <div className="text-xs text-gray-600">Atual</div>
          <div className="text-lg font-bold">{currentSpeed}</div>
          <div className="text-xs text-gray-600">km/h</div>
        </div>
      </div>

      {/* Controles */}
      <div className="absolute bottom-4 left-4 right-4 z-30">
        <div className="flex justify-center">
          <Button 
            onClick={toggleTracking}
            variant={isTracking ? "destructive" : "default"}
            className="flex items-center gap-2"
            size="sm"
          >
            <Navigation className="w-4 h-4" />
            {isTracking ? 'Parar' : 'Iniciar'}
          </Button>
        </div>
      </div>

      {/* Coordenadas para debug */}
      <div className="absolute bottom-2 left-2 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
        {userLocation.lat.toFixed(4)}, {userLocation.lon.toFixed(4)}
      </div>
    </div>
  );
};

export default MapView;

