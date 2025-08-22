# Documentação Completa - Aplicativo Semáforo Digital

## Visão Geral

O **Semáforo Digital** é um aplicativo móvel desenvolvido para alertar motoristas sobre radares de velocidade, exibindo o limite de velocidade permitido 400 metros antes de cada radar. O aplicativo possui um modelo de negócio baseado em assinatura mensal de R$ 2,00.

## Características Principais

### 🎯 Funcionalidades Core
- **Detecção de Radares**: Localiza radares próximos em um raio de 5km
- **Alertas Inteligentes**: Notifica motoristas 400m antes dos radares
- **Limites de Velocidade**: Exibe velocidade permitida para cada radar
- **Rastreamento GPS**: Monitoramento em tempo real da localização
- **Interface Mobile**: Design responsivo otimizado para dispositivos móveis

### 💰 Modelo de Negócio
- **Assinatura Premium**: R$ 2,00/mês
- **Métodos de Pagamento**: Cartão de Crédito, PIX, Boleto
- **Recursos Premium**: Alertas ilimitados, atualizações em tempo real, sem anúncios

### 📊 Base de Dados
- **961 radares reais** importados dos dados oficiais da ANTT
- Cobertura nacional com foco em rodovias federais
- Informações detalhadas: localização, velocidade permitida, tipo de radar

## Arquitetura Técnica

### Backend (Flask)
```
semaforo_digital_backend/
├── src/
│   ├── models/          # Modelos de dados
│   │   ├── user.py      # Modelo de usuário
│   │   ├── radar.py     # Modelo de radar
│   │   └── assinatura.py # Modelo de assinatura
│   ├── routes/          # Rotas da API
│   │   ├── user.py      # Rotas de usuário
│   │   ├── radar.py     # Rotas de radar
│   │   └── assinatura.py # Rotas de assinatura
│   ├── scripts/         # Scripts utilitários
│   │   └── importar_radares.py # Importação de dados
│   ├── static/          # Frontend integrado
│   ├── database/        # Banco de dados SQLite
│   └── main.py          # Aplicação principal
└── requirements.txt     # Dependências
```

### Frontend (React)
```
semaforo-digital-frontend/
├── src/
│   ├── components/      # Componentes React
│   │   ├── MapView.jsx  # Visualização do mapa
│   │   ├── AlertModal.jsx # Modal de alerta
│   │   ├── BottomNavigation.jsx # Navegação
│   │   ├── SubscriptionCard.jsx # Assinatura
│   │   └── UserProfile.jsx # Perfil do usuário
│   ├── hooks/           # Hooks customizados
│   │   └── useRadarAPI.js # API de radares
│   ├── assets/          # Recursos estáticos
│   └── App.jsx          # Componente principal
└── package.json         # Dependências
```

## APIs Desenvolvidas

### 🔍 API de Radares
- `GET /api/radares/proximos` - Busca radares próximos
- `POST /api/radares/alerta` - Verifica alertas baseados na localização
- `GET /api/radares/estatisticas` - Estatísticas gerais dos radares
- `GET /api/radares` - Lista paginada de radares

### 💳 API de Assinaturas
- `POST /api/assinatura/criar` - Cria nova assinatura
- `GET /api/assinatura/status/{id}` - Status da assinatura
- `POST /api/assinatura/renovar` - Renova assinatura
- `POST /api/assinatura/cancelar` - Cancela assinatura
- `GET /api/assinatura/historico/{id}` - Histórico de pagamentos

### 💰 API de Pagamentos
- `GET /api/pagamento/metodos` - Métodos disponíveis
- `POST /api/pagamento/simular` - Simulação de pagamento

## Funcionalidades Implementadas

### 🗺️ Mapa Interativo
- Visualização simulada de mapa com ruas
- Localização do usuário em tempo real
- Radares próximos com distância
- Indicadores visuais de velocidade

### ⚠️ Sistema de Alertas
- Alertas visuais com cores diferenciadas
- Distância até o radar (350m, 850m)
- Velocidade atual vs. limite permitido
- Urgência baseada na proximidade

### ⚙️ Configurações
- Controle de alertas visuais, sonoros e vibração
- Ajuste de distância de alerta (200m-800m)
- Interface de configuração intuitiva

### 👤 Perfil do Usuário
- Informações pessoais
- Status da assinatura
- Estatísticas de uso:
  - 127 alertas recebidos
  - 2.847,5 km percorridos
  - R$ 1.200,00 economia estimada
  - 8 multas evitadas

### 💎 Sistema de Assinatura
- Plano Premium R$ 2,00/mês
- Recursos premium claramente definidos
- Interface de pagamento integrada
- Múltiplos métodos de pagamento

## Tecnologias Utilizadas

### Backend
- **Flask** - Framework web Python
- **SQLAlchemy** - ORM para banco de dados
- **SQLite** - Banco de dados
- **Flask-CORS** - Suporte a CORS
- **Pandas** - Processamento de dados

### Frontend
- **React** - Framework JavaScript
- **Vite** - Build tool
- **Tailwind CSS** - Framework CSS
- **Lucide React** - Ícones
- **shadcn/ui** - Componentes UI

### Dados
- **ANTT** - Agência Nacional de Transportes Terrestres
- **CSV** - Formato de dados dos radares
- **Geolocalização** - Coordenadas latitude/longitude

## Como Executar

### Pré-requisitos
- Python 3.11+
- Node.js 20+
- npm ou pnpm

### Backend
```bash
cd semaforo_digital_backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

### Frontend (Desenvolvimento)
```bash
cd semaforo-digital-frontend
pnpm install
pnpm run dev
```

### Aplicação Integrada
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

Acesse: `http://localhost:5000`

## Estrutura do Banco de Dados

### Tabela: users
- `id` - Identificador único
- `username` - Nome de usuário
- `email` - Email do usuário

### Tabela: radares
- `id` - Identificador único
- `concessionaria` - Empresa responsável
- `tipo_radar` - Tipo do equipamento
- `rodovia` - Rodovia (ex: BR-381)
- `uf` - Estado
- `km` - Quilometragem
- `municipio` - Cidade
- `latitude/longitude` - Coordenadas
- `velocidade_leve/pesado` - Limites de velocidade

### Tabela: assinaturas
- `id` - Identificador único
- `usuario_id` - Referência ao usuário
- `status` - Status da assinatura
- `data_inicio/vencimento` - Datas
- `valor` - Valor mensal (R$ 2,00)
- `metodo_pagamento` - Forma de pagamento

## Recursos de UX/UI

### Design Mobile-First
- Interface otimizada para smartphones
- Navegação por abas na parte inferior
- Gestos touch-friendly
- Responsividade completa

### Paleta de Cores
- **Verde Principal**: #22C55E (confiança, segurança)
- **Vermelho Alerta**: #EF4444 (urgência, atenção)
- **Laranja Aviso**: #F97316 (cuidado, moderado)
- **Azul Informação**: #3B82F6 (informativo, calmo)

### Tipografia
- **Títulos**: 24px-36px, peso bold
- **Corpo**: 16px-20px, peso normal
- **Legendas**: 12px-14px, peso light

## Métricas e KPIs

### Métricas de Uso
- **Alertas Enviados**: Quantidade de notificações
- **Distância Monitorada**: Quilômetros rastreados
- **Multas Evitadas**: Estimativa baseada em alertas
- **Economia Gerada**: Valor estimado economizado

### Métricas de Negócio
- **Taxa de Conversão**: Usuários gratuitos → Premium
- **Churn Rate**: Taxa de cancelamento mensal
- **LTV**: Lifetime Value dos usuários
- **CAC**: Custo de Aquisição de Cliente

## Roadmap Futuro

### Versão 2.0
- [ ] Integração com Waze/Google Maps
- [ ] Alertas de trânsito em tempo real
- [ ] Comunidade de usuários
- [ ] Relatórios detalhados de viagem

### Versão 3.0
- [ ] IA para predição de multas
- [ ] Integração com seguradoras
- [ ] Gamificação com pontuações
- [ ] API para terceiros

## Considerações de Segurança

### Dados Pessoais
- Criptografia de dados sensíveis
- Conformidade com LGPD
- Opt-out de coleta de dados
- Anonimização de estatísticas

### Pagamentos
- Integração com gateways seguros
- Tokenização de cartões
- Auditoria de transações
- Prevenção a fraudes

## Suporte e Manutenção

### Canais de Suporte
- FAQ integrada no aplicativo
- Chat em tempo real
- Email: suporte@semaforodigital.com
- Telefone: 0800-123-4567

### Atualizações
- **Dados de Radares**: Atualização mensal
- **Aplicativo**: Releases quinzenais
- **Segurança**: Patches imediatos
- **Funcionalidades**: Releases trimestrais

## Conclusão

O **Semáforo Digital** representa uma solução completa e inovadora para a prevenção de multas de trânsito no Brasil. Com uma base sólida de dados oficiais, arquitetura moderna e foco na experiência do usuário, o aplicativo está pronto para impactar positivamente a vida dos motoristas brasileiros.

A combinação de tecnologia avançada, modelo de negócio sustentável e compromisso com a segurança no trânsito posiciona o Semáforo Digital como uma ferramenta essencial para motoristas conscientes e responsáveis.

---

**Desenvolvido com ❤️ para tornar o trânsito brasileiro mais seguro e consciente.**

