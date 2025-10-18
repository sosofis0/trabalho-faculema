import React from "react";
import {
  TrendingUp,
  Users,
  MapPin,
  Activity,
  RefreshCw,
  Bus,
  AlertTriangle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Chart from "@/components/Chart";
import SimulatedMap from "@/components/SimulatedMap";
import { useMobility } from "@/contexts/MobilityContext";
import Footer from "@/components/Footer";

const Dashboard: React.FC = () => {
  const { trafficData, busOccupancyData, refreshData, loading } = useMobility();

  // Prepara dados para os gráficos
  const trafficChartData = trafficData.map((item) => ({
    time: item.time,
    speed: item.averageSpeed,
    congestion:
      item.congestionLevel === "low"
        ? 1
        : item.congestionLevel === "medium"
        ? 2
        : 3,
  }));

  const occupancyChartData = busOccupancyData.map((item) => ({
    name: item.lineName,
    percentage: item.percentage,
    level: item.occupancyLevel,
  }));

  const occupancyPieData = [
    {
      name: "Baixa Ocupação",
      value: busOccupancyData.filter((b) => b.occupancyLevel === "low").length,
    },
    {
      name: "Média Ocupação",
      value: busOccupancyData.filter((b) => b.occupancyLevel === "medium")
        .length,
    },
    {
      name: "Alta Ocupação",
      value: busOccupancyData.filter((b) => b.occupancyLevel === "high").length,
    },
  ];

  const averageSpeed = Math.round(
    trafficData.reduce((sum, item) => sum + item.averageSpeed, 0) /
      trafficData.length
  );
  const averageOccupancy = Math.round(
    busOccupancyData.reduce((sum, item) => sum + item.percentage, 0) /
      busOccupancyData.length
  );
  const highCongestionRoutes = trafficData.filter(
    (item) => item.congestionLevel === "high"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <div className="gradient-hero text-primary-foreground p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Painel de Mobilidade Urbana do BusTech
              </h1>
              <p className="text-lg opacity-90">
                Dashboard para Gestores do BusTech - Monitoramento em Tempo Real
              </p>
            </div>
            <Button
              onClick={refreshData}
              disabled={loading}
              variant="secondary"
              size="lg"
              className="shadow-medium hover:shadow-strong transition-smooth"
            >
              <RefreshCw
                className={`h-5 w-5 mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Atualizar Dados
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Cards de Métricas Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="shadow-medium hover:shadow-strong transition-smooth">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Velocidade Média
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {averageSpeed} km/h
              </div>
              <p className="text-xs text-muted-foreground">+5% desde ontem</p>
            </CardContent>
          </Card>

          <Card className="shadow-medium hover:shadow-strong transition-smooth">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Ocupação Média
              </CardTitle>
              <Users className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">
                {averageOccupancy}%
              </div>
              <p className="text-xs text-muted-foreground">-2% desde ontem</p>
            </CardContent>
          </Card>

          <Card className="shadow-medium hover:shadow-strong transition-smooth">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Linhas Ativas
              </CardTitle>
              <Bus className="h-4 w-4 text-info" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-info">
                {busOccupancyData.length}
              </div>
              <p className="text-xs text-muted-foreground">100% operacional</p>
            </CardContent>
          </Card>

          <Card className="shadow-medium hover:shadow-strong transition-smooth">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Alertas de Trânsito
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">
                {highCongestionRoutes}
              </div>
              <p className="text-xs text-muted-foreground">
                Rotas com congestionamento
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Gráficos Principais */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Chart
            type="line"
            data={trafficChartData}
            title="Velocidade Média do Tráfego"
            description="Variação da velocidade ao longo das últimas 24 horas"
            dataKey="speed"
            xAxisKey="time"
          />

          <Chart
            type="bar"
            data={occupancyChartData}
            title="Ocupação das Linhas de Ônibus"
            description="Percentual de ocupação por linha"
            dataKey="percentage"
            xAxisKey="name"
            colors={["hsl(var(--secondary))"]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gráfico de Pizza */}
          <Chart
            type="pie"
            data={occupancyPieData}
            title="Distribuição de Ocupação"
            description="Níveis de ocupação do transporte público"
            dataKey="value"
            colors={[
              "hsl(var(--success))",
              "hsl(var(--warning))",
              "hsl(var(--destructive))",
            ]}
          />

          {/* Mapa em Tempo Real */}
          <div className="lg:col-span-2">
            <SimulatedMap
              title="Monitoramento de Frota em Tempo Real"
              showVehicles={true}
              showStations={true}
            />
          </div>
        </div>

        {/* Tabela de Status das Linhas */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Status Detalhado das Linhas
            </CardTitle>
            <CardDescription>
              Monitoramento detalhado de todas as linhas de ônibus
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium">Linha</th>
                    <th className="text-left py-3 px-4 font-medium">
                      Ocupação
                    </th>
                    <th className="text-left py-3 px-4 font-medium">Status</th>
                    <th className="text-left py-3 px-4 font-medium">
                      Última Atualização
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {busOccupancyData.map((line) => (
                    <tr
                      key={line.lineId}
                      className="border-b border-border hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-3 px-4 font-medium">{line.lineName}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                line.occupancyLevel === "high"
                                  ? "bg-destructive"
                                  : line.occupancyLevel === "medium"
                                  ? "bg-warning"
                                  : "bg-success"
                              }`}
                              style={{ width: `${line.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">
                            {line.percentage}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            line.occupancyLevel === "high"
                              ? "bg-destructive/10 text-destructive"
                              : line.occupancyLevel === "medium"
                              ? "bg-warning/10 text-warning"
                              : "bg-success/10 text-success"
                          }`}
                        >
                          {line.occupancyLevel === "high"
                            ? "Alta"
                            : line.occupancyLevel === "medium"
                            ? "Média"
                            : "Baixa"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {line.lastUpdate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
