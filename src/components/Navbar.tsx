import { FileText, Menu, Search, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-semibold text-foreground">
                Contratos Públicos
              </span>
              <span className="text-xs text-muted-foreground">Portal 2024</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Início
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Pesquisar
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Categorias
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Estatísticas
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Sobre
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="sm">
              <User className="h-4 w-4 mr-2" />
              Entrar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-border py-4 md:hidden animate-fade-in">
            <div className="flex flex-col gap-3">
              <a href="#" className="px-2 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md">
                Início
              </a>
              <a href="#" className="px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-md">
                Pesquisar
              </a>
              <a href="#" className="px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-md">
                Categorias
              </a>
              <a href="#" className="px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-md">
                Estatísticas
              </a>
              <a href="#" className="px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-md">
                Sobre
              </a>
              <div className="mt-2 pt-3 border-t border-border">
                <Button variant="outline" className="w-full">
                  <User className="h-4 w-4 mr-2" />
                  Entrar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
