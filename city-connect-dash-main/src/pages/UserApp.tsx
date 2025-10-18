import React, { useState } from "react";
import {
  Search,
  Clock,
  Users,
  MapPin,
  Bike,
  Car,
  Train,
  Navigation,
  Star,
  RefreshCw,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import SimulatedMap from "@/components/SimulatedMap";
import { useMobility } from "@/contexts/MobilityContext";
import Footer from "@/components/Footer";

const UserApp: React.FC = () => {
  const { busLines, alternativeTransports, refreshData, loading } =
    useMobility();
  const [searchQuery, setSearchQuery] = useState("");

  const getOccupancyColor = (occupancy: string) => {
    switch (occupancy) {
      case "low":
        return "bg-success text-success-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "high":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getOccupancyIcon = (occupancy: string) => {
    switch (occupancy) {
      case "low":
        return "●";
      case "medium":
        return "●●";
      case "high":
        return "●●●";
      default:
        return "○";
    }
  };

  const getTransportIcon = (type: string) => {
    switch (type) {
      case "bike":
        return <Bike className="h-5 w-5" />;
      case "scooter":
        return <Car className="h-5 w-5" />;
      case "metro":
        return <Train className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  const filteredBusLines = busLines.filter(
    (line) =>
      line.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      line.route.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header Mobile-First */}
      <div className="gradient-hero text-primary-foreground p-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">BusTech</h1>
              <p className="text-sm md:text-base opacity-90">
                Inove seu jeito de se mover pela cidade
              </p>
            </div>
            <Button
              onClick={refreshData}
              disabled={loading}
              variant="secondary"
              size="sm"
              className="shadow-medium"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
            </Button>
          </div>

          {/* Barra de Busca */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar rotas, linhas ou destinos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/90 backdrop-blur-sm border-0 shadow-medium"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Mapa Compacto */}
        <SimulatedMap
          title="Transporte Próximo"
          showVehicles={true}
          showStations={true}
          className="h-64"
        />

        {/* Acesso Rápido */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft hover:shadow-medium transition-smooth cursor-pointer">
            <CardContent className="p-4 text-center">
              <Navigation className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Rotas</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-smooth cursor-pointer">
            <CardContent className="p-4 text-center">
              <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
              <p className="text-sm font-medium">Horários</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-smooth cursor-pointer">
            <CardContent className="p-4 text-center">
              <Star className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-sm font-medium">Favoritos</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-smooth cursor-pointer">
            <CardContent className="p-4 text-center">
              <MapPin className="h-8 w-8 text-info mx-auto mb-2" />
              <p className="text-sm font-medium">Pontos</p>
            </CardContent>
          </Card>
        </div>

        {/* Linhas de Ônibus */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Users className="h-5 w-5" />
              Linhas de Ônibus
            </CardTitle>
            <CardDescription>
              Informações em tempo real sobre horários e lotação
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredBusLines.map((line) => (
              <div
                key={line.id}
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{line.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {line.route}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">
                      R$ {line.price.toFixed(2)}
                    </p>
                    <Badge className={getOccupancyColor(line.occupancy)}>
                      {getOccupancyIcon(line.occupancy)}{" "}
                      {line.occupancy === "low"
                        ? "Vazio"
                        : line.occupancy === "medium"
                        ? "Meio"
                        : "Lotado"}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Próximo: {line.nextArrival}</span>
                  </div>

                  {line.delay > 0 && (
                    <div className="flex items-center gap-2 text-warning">
                      <Clock className="h-4 w-4" />
                      <span>Atraso: {line.delay}min</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>Lotação atual</span>
                  </div>
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {line.schedule.slice(0, 4).map((time, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="whitespace-nowrap"
                    >
                      {time}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Transportes Alternativos */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-secondary flex items-center gap-2">
              <Bike className="h-5 w-5" />
              Transportes Alternativos
            </CardTitle>
            <CardDescription>
              Bicicletas, Motoristas de aplicativos e outras opções próximas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {alternativeTransports.map((transport) => (
              <div
                key={transport.id}
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      {getTransportIcon(transport.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold">{transport.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{transport.distance}m de distância</span>
                        <span>~{transport.estimatedTime} min</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold text-secondary">
                      {transport.price === 0
                        ? "Grátis"
                        : `R$ ${transport.price.toFixed(2)}`}
                    </p>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-success font-medium">
                        {transport.available}
                      </span>
                      <span className="text-muted-foreground">
                        / {transport.total}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="h-2 bg-secondary rounded-full transition-all"
                      style={{
                        width: `${
                          (transport.available / transport.total) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Disponibilidade:{" "}
                    {Math.round((transport.available / transport.total) * 100)}%
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default UserApp;
