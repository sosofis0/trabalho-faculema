# Plataforma de Mobilidade Urbana Inteligente

Uma solução completa desenvolvida em **React + TypeScript** para monitoramento e gestão de mobilidade urbana em tempo real. A plataforma oferece duas interfaces distintas: um dashboard avançado para gestores e um aplicativo mobile-first para usuários finais.

## 🚀 Características Principais

### ✨ **Interfaces Duais**
- **Dashboard de Gestores**: Painel completo com gráficos interativos, análises em tempo real e monitoramento de frota
- **Aplicativo do Usuário**: Interface mobile-first para consulta de horários, lotação e transportes alternativos

### 📊 **Visualização de Dados**
- Gráficos de linha, barra e pizza usando **Recharts**
- Mapas simulados com movimento em tempo real
- Métricas de velocidade média, ocupação e alertas de trânsito
- Atualização automática a cada 5 segundos

### 🗺️ **Sistema de Mapas Simulado**
- Representação visual de ônibus, bicicletas e estações
- Movimento dinâmico dos veículos
- Legenda interativa e indicadores de status
- Visualização de disponibilidade em tempo real

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Shadcn/ui
- **Gráficos**: Recharts
- **Roteamento**: React Router DOM
- **Estado**: Context API + React Hooks
- **Ícones**: Lucide React
- **Animações**: CSS Animations + Tailwind

## 🏗️ Arquitetura do Projeto

```
src/
├── components/
│   ├── ui/                     # Componentes Shadcn/ui
│   ├── Chart.tsx               # Componente de gráficos reutilizável
│   └── SimulatedMap.tsx        # Mapa simulado com movimento
├── contexts/
│   └── MobilityContext.tsx     # Context para dados de mobilidade
├── pages/
│   ├── Index.tsx               # Página inicial com seleção de interface
│   ├── Dashboard.tsx           # Dashboard para gestores
│   ├── UserApp.tsx             # Aplicativo para usuários
│   └── NotFound.tsx            # Página 404
└── hooks/                      # Hooks customizados
```

## 📱 Funcionalidades por Interface

### 🏢 **Dashboard de Gestores** (`/dashboard`)
- **Métricas em Tempo Real**: Velocidade média, ocupação, linhas ativas, alertas
- **Gráfico de Tráfego**: Velocidade média ao longo de 24 horas
- **Análise de Ocupação**: Percentual de lotação por linha de ônibus
- **Distribuição por Nível**: Gráfico pizza com níveis de ocupação
- **Mapa de Frota**: Monitoramento visual da frota em movimento
- **Tabela Detalhada**: Status completo de todas as linhas
- **Atualização Manual**: Botão para refresh dos dados

### 📱 **Aplicativo do Usuário** (`/app`)
- **Busca Inteligente**: Filtro por linhas e destinos
- **Mapa Compacto**: Visualização de transporte próximo
- **Acesso Rápido**: Botões para rotas, horários, favoritos e pontos
- **Informações de Linhas**: Horários, lotação, atrasos e preços
- **Transportes Alternativos**: Bicicletas, patinetes e metrô
- **Disponibilidade**: Indicadores visuais de ocupação
- **Interface Responsiva**: Otimizada para mobile

## 🔄 Sistema de Dados Simulados

### **APIs Simuladas**
A plataforma simula as seguintes APIs REST:

```javascript
// Dados de tráfego para gestores
GET /api/gestores/dados-trafego
GET /api/gestores/dados-lotacao

// Dados para usuários
GET /api/usuarios/linhas
GET /api/usuarios/transportes-alternativos
```

### **Dados Dinâmicos**
- **Atualização**: A cada 5 segundos automaticamente
- **Variação**: Dados aleatórios simulando condições reais
- **Tipos**: Tráfego, ocupação de ônibus, posições de veículos, disponibilidade

### **Estrutura dos Dados**

```typescript
interface TrafficData {
  id: string;
  time: string;
  averageSpeed: number;
  congestionLevel: 'low' | 'medium' | 'high';
  mainRoutes: string[];
}

interface BusLine {
  id: string;
  name: string;
  route: string;
  schedule: string[];
  occupancy: 'low' | 'medium' | 'high';
  delay: number;
  nextArrival: string;
  price: number;
}
```

## 🎨 Sistema de Design

### **Paleta de Cores**
- **Primária**: Azul tecnológico (`hsl(217, 91%, 60%)`)
- **Secundária**: Verde sustentável (`hsl(142, 76%, 36%)`)
- **Accent**: Amarelo ênfase (`hsl(45, 93%, 47%)`)

### **Gradientes**
- **Hero**: Gradiente azul para verde
- **Primary**: Gradiente azul escuro/claro
- **Cards**: Gradiente sutil para profundidade

### **Animações**
- **Float**: Animação flutuante para ícones
- **Pulse Glow**: Efeito de brilho pulsante
- **Transitions**: Transições suaves em hover e interações

## 🚀 Como Executar

### **Pré-requisitos**
- Node.js 18+ 
- npm ou yarn

### **Instalação e Execução**
```bash
# 1. Clone o repositório
git clone <URL_DO_REPOSITORIO>

# 2. Navigate to the project directory
cd plataforma-mobilidade-urbana

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev

# 5. Acesse no navegador
# http://localhost:8080
```

### **Scripts Disponíveis**
```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview da build
```

## 🧭 Navegação da Plataforma

### **Página Inicial** (`/`)
- Apresentação da plataforma
- Seleção entre Dashboard e Aplicativo
- Características principais
- Design hero com animações

### **Rotas Disponíveis**
- `/` - Página inicial
- `/dashboard` - Dashboard para gestores
- `/app` - Aplicativo para usuários  
- `/*` - Página 404 personalizada

## 🔧 Customização e Extensão

### **Adicionando Novos Dados**
Edite `src/contexts/MobilityContext.tsx` para incluir novos tipos de dados:

```typescript
// Adicione novos tipos de interface
interface NovoTipoDado {
  // suas propriedades
}

// Atualize a função generateMockData()
const generateMockData = () => {
  // adicione sua lógica aqui
}
```

### **Novos Componentes de Gráfico**
Use o componente `Chart` para novos tipos de visualização:

```tsx
<Chart
  type="line|bar|pie"
  data={seusDados}
  title="Título do Gráfico"
  dataKey="chave_dos_dados"
  xAxisKey="chave_do_eixo_x"
/>
```

### **Personalizando o Mapa**
O componente `SimulatedMap` pode ser customizado:

```tsx
<SimulatedMap 
  title="Título Personalizado"
  showVehicles={true}
  showStations={true}
  className="classes-personalizadas"
/>
```

## 🎯 Próximos Passos

### **Melhorias Sugeridas**
- [ ] Integração com APIs reais (Mapbox, Google Transit)
- [ ] Notificações push para usuários
- [ ] Sistema de favoritos persistente
- [ ] Análise preditiva de tráfego
- [ ] Integração com pagamento digital
- [ ] Modo offline com cache
- [ ] Acessibilidade aprimorada
- [ ] Temas personalizáveis

### **Funcionalidades Avançadas**
- [ ] Machine Learning para previsão de lotação
- [ ] Otimização de rotas em tempo real
- [ ] Chatbot para atendimento
- [ ] Gamificação para usuários
- [ ] Dashboard de sustentabilidade
- [ ] Integração com redes sociais

## 📄 Licença

Este projeto é um protótipo desenvolvido para demonstração de conceitos de mobilidade urbana inteligente.

## 🤝 Contribuição

Desenvolvido como uma prova de conceito funcional para sistemas de mobilidade urbana. O código está estruturado para fácil extensão e personalização.

---

**Plataforma de Mobilidade Urbana Inteligente** - Transformando o transporte urbano através da tecnologia 🚌🚴‍♂️🗺️