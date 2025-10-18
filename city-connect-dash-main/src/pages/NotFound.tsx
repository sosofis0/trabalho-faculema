import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center">
      <div className="text-center text-primary-foreground max-w-md mx-auto p-6">
        <div className="animate-float mb-8">
          <div className="w-24 h-24 mx-auto bg-destructive/20 rounded-2xl flex items-center justify-center">
            <AlertTriangle className="h-12 w-12 text-destructive" />
          </div>
        </div>
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Página Não Encontrada</h2>
        <p className="text-lg opacity-80 mb-8">
          A página que você está procurando não existe ou foi movida.
        </p>
        <Button 
          onClick={() => window.location.href = '/'}
          className="gradient-primary shadow-medium hover:shadow-strong"
          size="lg"
        >
          <Home className="mr-2 h-5 w-5" />
          Voltar ao Início
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
