import React, { useEffect, useState } from 'react';
import { Bus, Bike, Car, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useMobility } from '@/contexts/MobilityContext';

interface MapMarker {
  id: string;
  type: 'bus' | 'bike' | 'scooter' | 'station';
  x: number;
  y: number;
  status: 'active' | 'maintenance' | 'occupied';
  label: string;
}

interface SimulatedMapProps {
  title?: string;
  showVehicles?: boolean;
  showStations?: boolean;
  className?: string;
}

export const SimulatedMap: React.FC<SimulatedMapProps> = ({
  title = "Mapa de Mobilidade",
  showVehicles = true,
  showStations = true,
  className = "",
}) => {
  const { vehiclePositions } = useMobility();
  const [markers, setMarkers] = useState<MapMarker[]>([]);

  useEffect(() => {
    // Converte as posições dos veículos para coordenadas do mapa simulado
    const vehicleMarkers: MapMarker[] = vehiclePositions.map((vehicle, index) => ({
      id: vehicle.id,
      type: vehicle.type,
      x: Math.random() * 80 + 10, // Posição X aleatória entre 10% e 90%
      y: Math.random() * 70 + 15, // Posição Y aleatória entre 15% e 85%
      status: vehicle.status,
      label: vehicle.type === 'bus' ? `Ônibus ${vehicle.id.split('-')[1]}` : `${vehicle.type} ${vehicle.id.split('-')[1]}`,
    }));

    // Adiciona estações fixas
    const stationMarkers: MapMarker[] = [
      { id: 'station-1', type: 'station', x: 20, y: 30, status: 'active', label: 'Terminal de Integração Cohab' },
      { id: 'station-2', type: 'station', x: 70, y: 50, status: 'active', label: 'Universidade Ceuma' },
      { id: 'station-3', type: 'station', x: 50, y: 70, status: 'active', label: 'Shopping Rio Anil' },
    ];

    setMarkers([
      ...(showVehicles ? vehicleMarkers : []),
      ...(showStations ? stationMarkers : []),
    ]);
  }, [vehiclePositions, showVehicles, showStations]);

  // Atualiza posições dos veículos para simular movimento
  useEffect(() => {
    const interval = setInterval(() => {
      setMarkers(prev => prev.map(marker => {
        if (marker.type === 'station') return marker;
        
        return {
          ...marker,
          x: Math.max(5, Math.min(95, marker.x + (Math.random() - 0.5) * 3)),
          y: Math.max(10, Math.min(90, marker.y + (Math.random() - 0.5) * 3)),
        };
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string, status: string) => {
    const iconProps = {
      size: 20,
      className: `transition-smooth ${
        status === 'active' ? 'text-primary' :
        status === 'occupied' ? 'text-secondary' :
        'text-muted-foreground'
      }`
    };

    switch (type) {
      case 'bus':
        return <Bus {...iconProps} />;
      case 'bike':
        return <Bike {...iconProps} />;
      case 'scooter':
        return <Car {...iconProps} />;
      case 'station':
        return <MapPin {...iconProps} className="text-accent" />;
      default:
        return <MapPin {...iconProps} />;
    }
  };

  const getMarkerColor = (type: string, status: string) => {
    if (type === 'station') return 'bg-accent/20 border-accent';
    
    switch (status) {
      case 'active':
        return 'bg-primary/20 border-primary';
      case 'occupied':
        return 'bg-secondary/20 border-secondary';
      case 'maintenance':
        return 'bg-destructive/20 border-destructive';
      default:
        return 'bg-muted/20 border-muted';
    }
  };

  return (
    <Card className={`shadow-medium transition-smooth hover:shadow-strong ${className}`}>
      <CardHeader>
        <CardTitle className="text-primary flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-96 gradient-card rounded-lg border overflow-hidden">
          {/* Fundo do mapa simulado */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" viewBox="0 0 100 100" className="text-muted-foreground">
              {/* Ruas simuladas */}
              <line x1="0" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="0.5" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
              <line x1="0" y1="70" x2="100" y2="70" stroke="currentColor" strokeWidth="0.5" />
              <line x1="20" y1="0" x2="20" y2="100" stroke="currentColor" strokeWidth="0.5" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
              <line x1="80" y1="0" x2="80" y2="100" stroke="currentColor" strokeWidth="0.5" />
              
              {/* Quadras simuladas */}
              <rect x="10" y="10" width="15" height="15" fill="currentColor" opacity="0.1" />
              <rect x="30" y="35" width="15" height="10" fill="currentColor" opacity="0.1" />
              <rect x="60" y="20" width="20" height="20" fill="currentColor" opacity="0.1" />
              <rect x="25" y="55" width="30" height="10" fill="currentColor" opacity="0.1" />
              <rect x="65" y="75" width="25" height="15" fill="currentColor" opacity="0.1" />
            </svg>
          </div>

          {/* Marcadores dos veículos e estações */}
          {markers.map((marker) => (
            <div
              key={marker.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out`}
              style={{
                left: `${marker.x}%`,
                top: `${marker.y}%`,
              }}
            >
              <div 
                className={`
                  w-8 h-8 rounded-full border-2 flex items-center justify-center 
                  ${getMarkerColor(marker.type, marker.status)}
                  shadow-soft animate-pulse-glow cursor-pointer
                  hover:scale-110 transition-transform
                `}
                title={marker.label}
              >
                {getIcon(marker.type, marker.status)}
              </div>
              
              {/* Label do marcador */}
              <div className="absolute top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs bg-card border rounded px-2 py-1 shadow-soft">
                  {marker.label}
                </span>
              </div>
            </div>
          ))}

          {/* Legenda */}
          <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 border shadow-soft">
            <div className="text-xs space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary border border-primary"></div>
                <span>Ônibus Ativo</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary border border-secondary"></div>
                <span>Ocupado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent border border-accent"></div>
                <span>Estação</span>
              </div>
            </div>
          </div>

          {/* Indicador de tempo real */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-2 bg-success/10 border border-success rounded-lg px-3 py-1">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span className="text-xs text-success font-medium">TEMPO REAL</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SimulatedMap;