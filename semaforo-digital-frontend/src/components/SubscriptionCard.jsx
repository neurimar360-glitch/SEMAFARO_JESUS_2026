import React from 'react';
import { Check, CreditCard, Smartphone, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SubscriptionCard = ({ onSubscribe }) => {
  const features = [
    'Alertas ilimitados',
    'Atualizações em tempo real',
    'Sem anúncios',
    'Suporte prioritário'
  ];

  const paymentMethods = [
    { id: 'cartao', name: 'Cartão de Crédito', icon: CreditCard },
    { id: 'pix', name: 'PIX', icon: Smartphone },
    { id: 'boleto', name: 'Boleto', icon: FileText }
  ];

  return (
    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white max-w-sm mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Assinatura Premium</h2>
        <div className="text-4xl font-bold mb-1">R$ 2,00</div>
        <div className="text-green-100">/mês</div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-3">Recursos Premium:</h3>
        <div className="space-y-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center">
              <Check className="w-4 h-4 mr-2 text-green-200" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-3">Métodos de Pagamento:</h3>
        <div className="grid grid-cols-3 gap-2">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <div key={method.id} className="bg-white/20 rounded-lg p-3 text-center">
                <Icon className="w-6 h-6 mx-auto mb-1" />
                <div className="text-xs">{method.name}</div>
              </div>
            );
          })}
        </div>
      </div>

      <Button 
        onClick={onSubscribe}
        className="w-full bg-white text-green-600 hover:bg-green-50 font-semibold py-3"
      >
        ASSINAR AGORA
      </Button>

      <div className="text-center mt-4">
        <div className="text-xs text-green-100">
          • • • • • • • • • •
        </div>
        <div className="text-xs text-green-100 mt-2">
          Cancele a qualquer momento
        </div>
      </div>
    </div>
  );
};

export default SubscriptionCard;

