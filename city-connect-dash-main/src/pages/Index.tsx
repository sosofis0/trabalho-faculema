import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Smartphone,
  MapPin,
  TrendingUp,
  Users,
  Bus,
  Bike,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Footer from "@/components/Footer";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-hero">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center text-primary-foreground mb-16">
          <div className="animate-float mb-8">
            <div className="w-20 h-20 mx-auto gradient-secondary rounded-2xl flex items-center justify-center shadow-glow">
              <MapPin className="h-12 w-12 text-secondary-foreground" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            BusTech: Plataforma de Mobilidade Urbana Inteligente
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            Monitore, gerencie e otimize o transporte urbano em tempo real com
            nossa solução inteligente
          </p>
        </div>

        {/* Interfaces Principais */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Dashboard para Gestores */}
          <Card
            className="shadow-strong hover:shadow-glow transition-all duration-300 hover:scale-105 cursor-pointer group"
            onClick={() => navigate("/dashboard")}
          >
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 mx-auto gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:animate-pulse-glow">
                <BarChart3 className="h-10 w-10 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl text-primary">
                Dashboard de Gestores
              </CardTitle>
              <CardDescription className="text-lg">
                Painel completo para monitoramento e análise da mobilidade
                urbana
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Análise de tráfego em tempo real</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-secondary" />
                  <span>Monitoramento de lotação</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span>Visualização de frota no mapa</span>
                </div>
              </div>
              <Button className="w-full gradient-primary shadow-medium hover:shadow-strong group">
                Acessar Dashboard
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* App para Usuários */}
          <Card
            className="shadow-strong hover:shadow-glow transition-all duration-300 hover:scale-105 cursor-pointer group"
            onClick={() => navigate("/app")}
          >
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 mx-auto gradient-secondary rounded-xl flex items-center justify-center mb-4 group-hover:animate-pulse-glow">
                <Smartphone className="h-10 w-10 text-secondary-foreground" />
              </div>
              <CardTitle className="text-2xl text-secondary">
                Aplicativo do Usuário
              </CardTitle>
              <CardDescription className="text-lg">
                Interface mobile-first para consulta de horários e rotas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Bus className="h-5 w-5 text-primary" />
                  <span>Horários e lotação de ônibus</span>
                </div>
                <div className="flex items-center gap-3">
                  <Bike className="h-5 w-5 text-secondary" />
                  <span>Transportes alternativos</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span>Localização de pontos próximos</span>
                </div>
              </div>
              <Button className="w-full gradient-secondary shadow-medium hover:shadow-strong group">
                Abrir Aplicativo
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Características Principais */}
        <div className="text-center text-primary-foreground mb-12">
          <h2 className="text-3xl font-bold mb-8">Recursos da Plataforma</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Dados em Tempo Real</h3>
              <p className="opacity-80">
                Monitoramento contínuo com atualização automática a cada 5
                segundos
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-secondary/20 rounded-xl flex items-center justify-center">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Mapeamento Inteligente</h3>
              <p className="opacity-80">
                Visualização interativa da frota e estações com simulação de
                movimento
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-accent/20 rounded-xl flex items-center justify-center">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Interface Dupla</h3>
              <p className="opacity-80">
              Controle para gestores, praticidade para usuários. Conectando quem administra e quem se desloca.
              </p>
            </div>
          </div>
        </div>

        <Footer variant="opaque" />
      </div>
    </div>
  );
};

export default Index;
