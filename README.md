# 🚗 Semáforo Digital - Detector de Radares

> **Aplicativo móvel inteligente para alertas de radares de velocidade com assinatura mensal de R$ 2,00**

## 📋 Visão Geral

O **Semáforo Digital** é um aplicativo completo que alerta motoristas sobre radares de velocidade 400 metros antes de cada equipamento, exibindo o limite de velocidade permitido. Desenvolvido com tecnologias modernas e base de dados oficial da ANTT.

## ✨ Principais Funcionalidades

- 🎯 **Alertas Inteligentes** - Notificação 400m antes dos radares
- 📍 **Localização em Tempo Real** - GPS integrado com precisão
- 🗺️ **Mapa Interativo** - Visualização de radares próximos
- 💰 **Assinatura Acessível** - Apenas R$ 2,00/mês
- 📊 **Estatísticas Detalhadas** - Economia e multas evitadas
- 📱 **Interface Mobile** - Design responsivo e intuitivo

## 🏗️ Arquitetura

### Backend (Flask)
- **Framework**: Flask + SQLAlchemy
- **Banco de Dados**: SQLite com 961 radares reais
- **APIs REST**: Endpoints para radares, usuários e pagamentos
- **Dados**: Base oficial da ANTT (Agência Nacional de Transportes)

### Frontend (React)
- **Framework**: React + Vite
- **UI Library**: Tailwind CSS + shadcn/ui
- **Ícones**: Lucide React
- **Responsividade**: Mobile-first design

## 🚀 Como Executar

### Pré-requisitos
```bash
- Python 3.11+
- Node.js 20+
- npm ou pnpm
```

### 1. Backend
```bash
cd semaforo_digital_backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

### 2. Frontend (Desenvolvimento)
```bash
cd semaforo-digital-frontend
pnpm install
pnpm run dev
```

### 3. Aplicação Integrada
```bash
# Build do frontend
cd semaforo-digital-frontend
npm run build

# Copiar para Flask
cp -r dist/* ../semaforo_digital_backend/src/static/

# Executar aplicação completa
cd ../semaforo_digital_backend
source venv/bin/activate
python src/main.py
```

**Acesse**: `http://localhost:5000`

## 📊 Base de Dados

### Radares Oficiais
- **Fonte**: ANTT (Agência Nacional de Transportes Terrestres)
- **Quantidade**: 961 radares ativos
- **Cobertura**: Rodovias federais brasileiras
- **Informações**: Localização, velocidade, tipo de radar

### Estrutura do Banco
```sql
-- Usuários
users: id, username, email

-- Radares  
radares: id, concessionaria, tipo_radar, rodovia, uf, km, 
         municipio, latitude, longitude, velocidade_leve, velocidade_pesado

-- Assinaturas
assinaturas: id, usuario_id, status, data_inicio, data_vencimento, 
             valor, metodo_pagamento
```

## 🔌 APIs Disponíveis

### Radares
- `GET /api/radares/proximos` - Busca radares próximos
- `POST /api/radares/alerta` - Verifica alertas por localização
- `GET /api/radares/estatisticas` - Estatísticas gerais

### Assinaturas
- `POST /api/assinatura/criar` - Nova assinatura
- `GET /api/assinatura/status/{id}` - Status da assinatura
- `POST /api/assinatura/renovar` - Renovação

### Pagamentos
- `GET /api/pagamento/metodos` - Métodos disponíveis
- `POST /api/pagamento/simular` - Simulação de pagamento

## 🎨 Interface do Usuário

### Telas Principais
1. **Início** - Mapa com radares e alertas em tempo real
2. **Mapa** - Visualização expandida com todos os radares
3. **Configurações** - Ajustes de alertas e assinatura premium
4. **Perfil** - Dados do usuário e estatísticas de uso

### Recursos de UX
- ⚡ **Navegação Rápida** - Abas na parte inferior
- 🎯 **Alertas Visuais** - Cores diferenciadas por urgência
- 📊 **Feedback Visual** - Animações e indicadores
- 🔧 **Configuração Flexível** - Personalização completa

## 💳 Modelo de Negócio

### Plano Premium - R$ 2,00/mês
- ✅ **Alertas Ilimitados**
- ✅ **Atualizações em Tempo Real**
- ✅ **Sem Anúncios**
- ✅ **Suporte Prioritário**

### Métodos de Pagamento
- 💳 Cartão de Crédito
- 📱 PIX
- 📄 Boleto Bancário

## 📈 Métricas e Estatísticas

### Para o Usuário
- 🎯 **127 alertas** recebidos
- 🛣️ **2.847,5 km** percorridos
- 💰 **R$ 1.200,00** economia estimada
- 🚫 **8 multas** evitadas

### Para o Negócio
- 📊 Taxa de conversão gratuito → premium
- 📉 Taxa de cancelamento (churn)
- 💎 Lifetime Value (LTV)
- 🎯 Custo de Aquisição (CAC)

## 🛡️ Segurança e Privacidade

- 🔐 **Criptografia** de dados sensíveis
- 📋 **Conformidade LGPD** - Lei Geral de Proteção de Dados
- 🚫 **Não compartilhamento** de dados pessoais
- 🔒 **Tokenização** de informações de pagamento

## 🗂️ Estrutura do Projeto

```
semaforo-digital/
├── semaforo_digital_backend/     # Backend Flask
│   ├── src/
│   │   ├── models/              # Modelos de dados
│   │   ├── routes/              # Rotas da API
│   │   ├── scripts/             # Scripts utilitários
│   │   ├── static/              # Frontend integrado
│   │   └── main.py              # Aplicação principal
│   └── requirements.txt
├── semaforo-digital-frontend/    # Frontend React
│   ├── src/
│   │   ├── components/          # Componentes React
│   │   ├── hooks/               # Hooks customizados
│   │   └── App.jsx              # App principal
│   └── package.json
├── dados_radares_utf8.csv       # Base de dados dos radares
├── documentacao_semaforo_digital.md  # Documentação técnica
├── manual_usuario_semaforo_digital.md # Manual do usuário
└── README.md                    # Este arquivo
```

## 🔮 Roadmap Futuro

### Versão 2.0
- [ ] Integração com Waze/Google Maps
- [ ] Alertas de trânsito em tempo real
- [ ] Comunidade de usuários
- [ ] Relatórios detalhados de viagem

### Versão 3.0
- [ ] IA para predição de multas
- [ ] Integração com seguradoras
- [ ] Gamificação com pontuações
- [ ] API para desenvolvedores terceiros

## 📞 Suporte

- 📧 **Email**: suporte@semaforodigital.com
- 📱 **WhatsApp**: (11) 99999-9999
- 🌐 **Site**: www.semaforodigital.com.br
- ⏰ **Horário**: Segunda a Sexta, 8h às 18h

## 📄 Licença

Este projeto foi desenvolvido como uma solução completa para detecção de radares de velocidade. Todos os dados de radares são provenientes de fontes oficiais públicas.

## 🏆 Tecnologias Utilizadas

### Backend
- ![Python](https://img.shields.io/badge/Python-3.11-blue)
- ![Flask](https://img.shields.io/badge/Flask-2.3-green)
- ![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0-orange)
- ![SQLite](https://img.shields.io/badge/SQLite-3.0-lightblue)

### Frontend
- ![React](https://img.shields.io/badge/React-18-blue)
- ![Vite](https://img.shields.io/badge/Vite-5.0-purple)
- ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-cyan)
- ![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

### Dados
- ![ANTT](https://img.shields.io/badge/ANTT-Oficial-green)
- ![CSV](https://img.shields.io/badge/CSV-UTF8-lightgray)

---

## 🎯 Conclusão

O **Semáforo Digital** representa uma solução completa e inovadora para a prevenção de multas de trânsito no Brasil. Com uma base sólida de dados oficiais, arquitetura moderna e foco na experiência do usuário, o aplicativo está pronto para impactar positivamente a vida dos motoristas brasileiros.

**Desenvolvido com ❤️ para tornar o trânsito brasileiro mais seguro e econômico.**

---

*© 2025 Semáforo Digital. Todos os direitos reservados.*

