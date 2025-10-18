import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Tipos de dados da plataforma de mobilidade
export interface TrafficData {
  id: string;
  time: string;
  averageSpeed: number;
  congestionLevel: 'low' | 'medium' | 'high';
  mainRoutes: string[];
}

export interface BusOccupancy {
  lineId: string;
  lineName: string;
  occupancyLevel: 'low' | 'medium' | 'high';
  percentage: number;
  lastUpdate: string;
}

export interface BusLine {
  id: string;
  name: string;
  route: string;
  schedule: string[];
  occupancy: 'low' | 'medium' | 'high';
  delay: number; // em minutos
  nextArrival: string;
  price: number;
}

export interface AlternativeTransport {
  id: string;
  type: 'bike' | 'scooter' | 'metro';
  name: string;
  available: number;
  total: number;
  distance: number; // em metros
  estimatedTime: number; // em minutos
  price: number;
}

export interface VehiclePosition {
  id: string;
  type: 'bus' | 'bike' | 'scooter';
  lat: number;
  lng: number;
  status: 'active' | 'maintenance' | 'occupied';
}

interface MobilityContextType {
  // Dados para gestores
  trafficData: TrafficData[];
  busOccupancyData: BusOccupancy[];
  
  // Dados para usuários
  busLines: BusLine[];
  alternativeTransports: AlternativeTransport[];
  vehiclePositions: VehiclePosition[];
  
  // Métodos
  refreshData: () => void;
  loading: boolean;
}

const MobilityContext = createContext<MobilityContextType | undefined>(undefined);

// Função para gerar dados simulados
const generateMockData = () => {
  const currentTime = new Date();
  
  // Dados de tráfego simulados
  const trafficData: TrafficData[] = Array.from({ length: 24 }, (_, i) => ({
    id: `traffic-${i}`,
    time: `${i.toString().padStart(2, '0')}:00`,
    averageSpeed: Math.floor(Math.random() * 40) + 20,
    congestionLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high',
    mainRoutes: ['Rua XV de Novembro', 'Av. Paulista', 'Marginal Tietê'].slice(0, Math.floor(Math.random() * 3) + 1),
  }));

  // Dados de ocupação de ônibus
  const busOccupancyData: BusOccupancy[] = [
    { lineId: '001', lineName: 'Centro-Bairro', occupancyLevel: 'high', percentage: 85, lastUpdate: currentTime.toLocaleTimeString() },
    { lineId: '002', lineName: 'Shopping Rio Anil-Universidade Ceuma', occupancyLevel: 'medium', percentage: 60, lastUpdate: currentTime.toLocaleTimeString() },
    { lineId: '003', lineName: 'Terminal de Integração Cohab', occupancyLevel: 'low', percentage: 30, lastUpdate: currentTime.toLocaleTimeString() },
    { lineId: '004', lineName: 'Aeroporto Express', occupancyLevel: 'medium', percentage: 70, lastUpdate: currentTime.toLocaleTimeString() },
  ];

  // Linhas de ônibus para usuários
  const busLines: BusLine[] = [
    {
      id: '001',
      name: 'Linha Centro-Bairro',
      route: 'Centro → Shopping → Bairro Novo',
      schedule: ['06:00', '06:30', '07:00', '07:30'],
      occupancy: 'high',
      delay: Math.floor(Math.random() * 15),
      nextArrival: '5 min',
      price: 4.40,
    },
    {
      id: '002',
      name: 'Shopping-Universidade',
      route: 'Shopping → Campus → Centro Universitário',
      schedule: ['06:15', '06:45', '07:15', '07:45'],
      occupancy: 'medium',
      delay: Math.floor(Math.random() * 10),
      nextArrival: '12 min',
      price: 4.40,
    },
    {
      id: '003',
      name: 'Terminal de integração cohab',
      route: 'Terminal Rodoviário → Zona Sul → Parque Industrial',
      schedule: ['05:30', '06:00', '06:30', '07:00'],
      occupancy: 'low',
      delay: Math.floor(Math.random() * 5),
      nextArrival: '8 min',
      price: 4.40,
    },
  ];

  // Transportes alternativos
  const alternativeTransports: AlternativeTransport[] = [
    {
      id: 'bike-01',
      type: 'bike',
      name: 'Estação Bike Centro',
      available: Math.floor(Math.random() * 20) + 5,
      total: 25,
      distance: 150,
      estimatedTime: 2,
      price: 0,
    },
    {
      id: 'scooter-01',
      type: 'scooter',
      name: 'Motorista de aplicativos',
      available: Math.floor(Math.random() * 15) + 3,
      total: 18,
      distance: 200,
      estimatedTime: 3,
      price: 2.50,
    },
    {
      id: 'metro-01',
      type: 'metro',
      name: 'Terminal de ônibus',
      available: 1,
      total: 1,
      distance: 300,
      estimatedTime: 15,
      price: 5.00,
    },
  ];

  // Posições dos veículos no mapa simulado
  const vehiclePositions: VehiclePosition[] = [
    { id: 'bus-001', type: 'bus', lat: 23.5505, lng: 46.6333, status: 'active' },
    { id: 'bus-002', type: 'bus', lat: 23.5515, lng: 46.6343, status: 'active' },
    { id: 'bike-003', type: 'bus', lat: 23.5495, lng: 46.6323, status: 'occupied' },
    { id: 'transporte alternativo', type: 'scooter', lat: 23.5525, lng: 46.6353, status: 'active' },
  ];

  return {
    trafficData,
    busOccupancyData,
    busLines,
    alternativeTransports,
    vehiclePositions,
  };
};

export const MobilityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState(generateMockData());
  const [loading, setLoading] = useState(false);

  // Atualiza os dados a cada 5 segundos para simular tempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateMockData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      setData(generateMockData());
      setLoading(false);
    }, 1000);
  };

  const value: MobilityContextType = {
    trafficData: data.trafficData,
    busOccupancyData: data.busOccupancyData,
    busLines: data.busLines,
    alternativeTransports: data.alternativeTransports,
    vehiclePositions: data.vehiclePositions,
    refreshData,
    loading,
  };

  return (
    <MobilityContext.Provider value={value}>
      {children}
    </MobilityContext.Provider>
  );
};

export const useMobility = () => {
  const context = useContext(MobilityContext);
  if (context === undefined) {
    throw new Error('useMobility deve ser usado dentro de um MobilityProvider');
  }
  return context;
};