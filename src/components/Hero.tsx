import { Search, ArrowRight, TrendingUp, FileCheck, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Hero = () => {
  return (
    <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground backdrop-blur-sm animate-fade-in">
            <TrendingUp className="h-4 w-4" />
            <span>Atualizado em tempo real</span>
          </div>

          {/* Title */}
          <h1 className="mb-6 font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Contratos Públicos
            <span className="block text-primary-foreground/80">Portugal 2024</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/80 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Aceda facilmente a todos os contratos públicos portugueses. 
            Pesquise, analise e acompanhe oportunidades de negócio de forma simples e transparente.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mb-10 max-w-2xl animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Pesquisar contratos, entidades ou palavras-chave..."
                  className="h-14 w-full rounded-xl border-0 bg-background pl-12 pr-4 text-base shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <Button size="xl" className="rounded-xl shadow-lg">
                Pesquisar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="flex flex-col items-center gap-2 rounded-xl bg-primary-foreground/10 p-4 backdrop-blur-sm">
              <FileCheck className="h-6 w-6 text-primary-foreground/80" />
              <span className="font-display text-2xl font-bold text-primary-foreground">125.432</span>
              <span className="text-sm text-primary-foreground/70">Contratos</span>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl bg-primary-foreground/10 p-4 backdrop-blur-sm">
              <Building2 className="h-6 w-6 text-primary-foreground/80" />
              <span className="font-display text-2xl font-bold text-primary-foreground">8.547</span>
              <span className="text-sm text-primary-foreground/70">Entidades</span>
            </div>
            <div className="col-span-2 flex flex-col items-center gap-2 rounded-xl bg-primary-foreground/10 p-4 backdrop-blur-sm sm:col-span-1">
              <TrendingUp className="h-6 w-6 text-primary-foreground/80" />
              <span className="font-display text-2xl font-bold text-primary-foreground">€4.2B</span>
              <span className="text-sm text-primary-foreground/70">Volume Total</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
