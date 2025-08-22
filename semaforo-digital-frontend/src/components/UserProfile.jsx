import React from 'react';
import { User, MapPin, AlertTriangle, Calendar, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

const UserProfile = ({ user, subscription, stats }) => {
  const mockUser = user || {
    name: 'João Silva',
    email: 'joao.silva@email.com',
    avatar: null
  };

  const mockSubscription = subscription || {
    status: 'ativo',
    valor: 2.00,
    dias_restantes: 23,
    data_vencimento: '2025-09-15'
  };

  const mockStats = stats || {
    alertas_recebidos: 127,
    distancia_percorrida: 2847.5,
    multas_evitadas: 8,
    economia_estimada: 1200.00
  };

  return (
    <div className="bg-gradient-to-br from-green-500 to-green-600 min-h-screen text-white">
      {/* Header com avatar */}
      <div className="text-center pt-8 pb-6">
        <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
          {mockUser.avatar ? (
            <img src={mockUser.avatar} alt="Avatar" className="w-full h-full rounded-full" />
          ) : (
            <User className="w-10 h-10 text-green-600" />
          )}
        </div>
        <h1 className="text-2xl font-bold">SEMÁFORO</h1>
        <p className="text-green-100">Digital</p>
      </div>

      {/* Informações do usuário */}
      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-20 min-h-screen">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">{mockUser.name}</h2>
          <p className="text-gray-600">{mockUser.email}</p>
        </div>

        {/* Status da assinatura */}
        <div className="bg-green-500 rounded-lg p-4 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-1">
                <User className="w-4 h-4 mr-2" />
                <span className="font-semibold">
                  {mockSubscription.status === 'ativo' ? 'Ativo' : 'Inativo'} - R$ {mockSubscription.valor.toFixed(2)}/mês
                </span>
              </div>
              <p className="text-sm text-green-100">
                {mockSubscription.dias_restantes} dias restantes
              </p>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Estatísticas de Uso</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <AlertTriangle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{mockStats.alertas_recebidos}</div>
              <div className="text-sm text-gray-600">Alertas Recebidos</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{mockStats.distancia_percorrida.toLocaleString('pt-BR')}</div>
              <div className="text-sm text-gray-600">Km Percorridos</div>
            </div>
          </div>
        </div>

        {/* Economia */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-800 mb-2">💰 Economia Estimada</h4>
          <div className="text-2xl font-bold text-blue-600 mb-1">
            R$ {mockStats.economia_estimada.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-sm text-blue-600">
            {mockStats.multas_evitadas} multas evitadas
          </p>
        </div>

        {/* Menu de opções */}
        <div className="space-y-3 mb-6">
          <Button variant="outline" className="w-full justify-start">
            <User className="w-4 h-4 mr-3" />
            Configurações da Conta
          </Button>
          
          <Button variant="outline" className="w-full justify-start">
            <Calendar className="w-4 h-4 mr-3" />
            Histórico de Pagamentos
          </Button>
          
          <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-3" />
            Sair
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

