import React, { useState, useEffect } from 'react';
import { AlertTriangle, Settings, ToggleLeft, ToggleRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MapView from './components/MapView';
import AlertModal from './components/AlertModal';
import BottomNavigation from './components/BottomNavigation';
import SubscriptionCard from './components/SubscriptionCard';
import UserProfile from './components/UserProfile';
import { useRadarAPI, useSubscriptionAPI } from './hooks/useRadarAPI';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentAlert, setCurrentAlert] = useState(null);
  const [userLocation, setUserLocation] = useState({ lat: -23.401335, lon: -46.575964 });
  const [currentSpeed, setCurrentSpeed] = useState(65);
  const [radares, setRadares] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [settings, setSettings] = useState({
    alertasVisuais: true,
    alertasSonoros: true,
    alertasVibração: true,
    distanciaAlerta: 400
  });

  const { fetchRadaresProximos, verificarAlerta } = useRadarAPI();
  const { criarAssinatura, verificarStatus } = useSubscriptionAPI();

  // Carregar radares próximos quando a localização mudar
  useEffect(() => {
    const loadRadares = async () => {
      const result = await fetchRadaresProximos(userLocation.lat, userLocation.lon, 2000);
      if (result.success) {
        setRadares(result.radares);
      }
    };
    
    loadRadares();
  }, [userLocation, fetchRadaresProximos]);

  // Verificar alertas periodicamente
  useEffect(() => {
    const checkAlerts = async () => {
      const result = await verificarAlerta(userLocation.lat, userLocation.lon, currentSpeed);
      if (result.success && result.tem_alerta && result.alertas.length > 0) {
        setCurrentAlert(result.alertas[0]);
      }
    };

    const interval = setInterval(checkAlerts, 5000); // Verificar a cada 5 segundos
    return () => clearInterval(interval);
  }, [userLocation, currentSpeed, verificarAlerta]);

  const handleLocationUpdate = (newLocation, speed) => {
    setUserLocation(newLocation);
    setCurrentSpeed(speed);
  };

  const handleSubscribe = async () => {
    const result = await criarAssinatura(1, 'cartao', {});
    if (result.success) {
      setSubscription(result.assinatura);
      alert('Assinatura criada com sucesso!');
    }
  };

  const toggleSetting = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex flex-col min-h-screen">
            {/* Header */}
            <div className="bg-green-600 text-white p-4 text-center">
              <h1 className="text-xl font-bold">Semáforo Digital</h1>
              <p className="text-green-100 text-sm">Detector de Radares</p>
            </div>

            {/* Mapa */}
            <div className="flex-1 p-4" style={{ minHeight: '400px' }}>
              <MapView 
                currentLocation={userLocation}
                radares={radares}
                onLocationUpdate={handleLocationUpdate}
              />
            </div>

            {/* Informações de radar próximo */}
            {radares.length > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mx-4 mb-4 rounded">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">
                      Radar {Math.round(radares[0].distancia)}m à frente
                    </p>
                    <p className="text-xs text-yellow-600">
                      {radares[0].rodovia} - Limite: {radares[0].velocidade_leve} km/h
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'map':
        return (
          <div className="h-full">
            <MapView 
              currentLocation={userLocation}
              radares={radares}
              onLocationUpdate={handleLocationUpdate}
            />
          </div>
        );

      case 'settings':
        return (
          <div className="p-4 pb-20">
            <h2 className="text-xl font-bold mb-6">Configurações</h2>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <h3 className="font-semibold mb-4">Alertas</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Alertas Visuais</span>
                    <button onClick={() => toggleSetting('alertasVisuais')}>
                      {settings.alertasVisuais ? 
                        <ToggleRight className="w-6 h-6 text-green-600" /> : 
                        <ToggleLeft className="w-6 h-6 text-gray-400" />
                      }
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span>Alertas Sonoros</span>
                    <button onClick={() => toggleSetting('alertasSonoros')}>
                      {settings.alertasSonoros ? 
                        <ToggleRight className="w-6 h-6 text-green-600" /> : 
                        <ToggleLeft className="w-6 h-6 text-gray-400" />
                      }
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span>Vibração</span>
                    <button onClick={() => toggleSetting('alertasVibração')}>
                      {settings.alertasVibração ? 
                        <ToggleRight className="w-6 h-6 text-green-600" /> : 
                        <ToggleLeft className="w-6 h-6 text-gray-400" />
                      }
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <h3 className="font-semibold mb-4">Distância de Alerta</h3>
                <div className="flex items-center justify-between">
                  <span>Alertar a</span>
                  <span className="font-semibold">{settings.distanciaAlerta}m</span>
                </div>
                <input 
                  type="range" 
                  min="200" 
                  max="800" 
                  step="100"
                  value={settings.distanciaAlerta}
                  onChange={(e) => setSettings(prev => ({...prev, distanciaAlerta: parseInt(e.target.value)}))}
                  className="w-full mt-2"
                />
              </div>

              {!subscription && (
                <div className="mt-6">
                  <SubscriptionCard onSubscribe={handleSubscribe} />
                </div>
              )}
            </div>
          </div>
        );

      case 'profile':
        return <UserProfile subscription={subscription} />;

      default:
        return <div>Página não encontrada</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Conteúdo principal */}
      <div className="pb-16 min-h-screen">
        {renderContent()}
      </div>

      {/* Modal de alerta */}
      {currentAlert && (
        <AlertModal 
          alert={currentAlert} 
          onClose={() => setCurrentAlert(null)} 
        />
      )}

      {/* Navegação inferior */}
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
    </div>
  );
}

export default App;
