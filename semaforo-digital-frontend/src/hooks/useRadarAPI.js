import { useState, useEffect, useCallback } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

export const useRadarAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRadaresProximos = useCallback(async (lat, lon, raio = 5000) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${API_BASE_URL}/radares/proximos?lat=${lat}&lon=${lon}&raio=${raio}`
      );
      
      if (!response.ok) {
        throw new Error('Erro ao buscar radares próximos');
      }
      
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      // Retornar dados mock em caso de erro
      return {
        success: true,
        radares: [
          {
            id: 1,
            rodovia: 'BR-381',
            km: 78.2,
            municipio: 'São Paulo',
            uf: 'SP',
            latitude: -23.401335,
            longitude: -46.575964,
            velocidade_leve: 80,
            distancia: 350
          },
          {
            id: 2,
            rodovia: 'BR-381',
            km: 76.4,
            municipio: 'São Paulo',
            uf: 'SP',
            latitude: -23.387687,
            longitude: -46.569328,
            velocidade_leve: 80,
            distancia: 850
          }
        ],
        total: 2
      };
    }
  }, []);

  const verificarAlerta = useCallback(async (lat, lon, velocidade, direcao = 'Norte') => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/radares/alerta`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lat,
          lon,
          velocidade,
          direcao
        })
      });
      
      if (!response.ok) {
        throw new Error('Erro ao verificar alertas');
      }
      
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      
      // Simular alerta para demonstração
      const shouldAlert = Math.random() > 0.7; // 30% de chance de alerta
      
      if (shouldAlert) {
        return {
          success: true,
          alertas: [
            {
              radar: {
                id: 1,
                rodovia: 'BR-381',
                km: 78.2,
                municipio: 'São Paulo',
                uf: 'SP',
                velocidade_leve: 80
              },
              distancia: Math.floor(Math.random() * 300) + 100, // 100-400m
              limite_velocidade: 80,
              velocidade_atual: velocidade,
              excesso: velocidade > 80,
              urgencia: velocidade > 80 ? 'alta' : 'media'
            }
          ],
          total: 1,
          tem_alerta: true
        };
      }
      
      return {
        success: true,
        alertas: [],
        total: 0,
        tem_alerta: false
      };
    }
  }, []);

  const obterEstatisticas = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/radares/estatisticas`);
      
      if (!response.ok) {
        throw new Error('Erro ao obter estatísticas');
      }
      
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      
      // Dados mock
      return {
        success: true,
        total_radares: 961,
        por_uf: [
          { uf: 'SP', total: 245 },
          { uf: 'MG', total: 189 },
          { uf: 'RJ', total: 156 },
          { uf: 'PR', total: 134 }
        ],
        por_tipo: [
          { tipo: 'Controlador', total: 587 },
          { tipo: 'Fixo', total: 374 }
        ]
      };
    }
  }, []);

  return {
    loading,
    error,
    fetchRadaresProximos,
    verificarAlerta,
    obterEstatisticas
  };
};

export const useSubscriptionAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const criarAssinatura = useCallback(async (usuarioId, metodoPagamento, dadosPagamento) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/assinatura/criar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          usuario_id: usuarioId,
          metodo_pagamento: metodoPagamento,
          dados_pagamento: dadosPagamento
        })
      });
      
      if (!response.ok) {
        throw new Error('Erro ao criar assinatura');
      }
      
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      
      // Simular sucesso para demonstração
      return {
        success: true,
        message: 'Assinatura criada com sucesso',
        assinatura: {
          id: 1,
          usuario_id: usuarioId,
          status: 'ativo',
          valor: 2.00,
          dias_restantes: 30,
          is_ativa: true
        }
      };
    }
  }, []);

  const verificarStatus = useCallback(async (usuarioId) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/assinatura/status/${usuarioId}`);
      
      if (!response.ok) {
        throw new Error('Erro ao verificar status da assinatura');
      }
      
      const data = await response.json();
      setLoading(false);
      return data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      
      // Dados mock
      return {
        success: true,
        tem_assinatura: true,
        assinatura: {
          id: 1,
          usuario_id: usuarioId,
          status: 'ativo',
          valor: 2.00,
          dias_restantes: 23,
          is_ativa: true
        }
      };
    }
  }, []);

  return {
    loading,
    error,
    criarAssinatura,
    verificarStatus
  };
};

