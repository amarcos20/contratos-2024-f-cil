import { Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContractCard from "./ContractCard";

const contracts = [
  {
    title: "Fornecimento de equipamentos informáticos para escolas do concelho",
    entity: "Câmara Municipal de Lisboa",
    value: "€245.000",
    date: "28 Nov 2024",
    category: "TI & Tecnologia",
    status: "aberto" as const,
  },
  {
    title: "Construção e reabilitação de infraestruturas viárias",
    entity: "Infraestruturas de Portugal",
    value: "€1.250.000",
    date: "25 Nov 2024",
    category: "Obras Públicas",
    status: "aberto" as const,
  },
  {
    title: "Serviços de consultoria jurídica especializada",
    entity: "Ministério da Justiça",
    value: "€89.500",
    date: "22 Nov 2024",
    category: "Serviços",
    status: "em_curso" as const,
  },
  {
    title: "Aquisição de viaturas elétricas para frota municipal",
    entity: "Câmara Municipal do Porto",
    value: "€520.000",
    date: "20 Nov 2024",
    category: "Veículos",
    status: "fechado" as const,
  },
  {
    title: "Manutenção de sistemas de climatização em edifícios públicos",
    entity: "Administração Regional de Saúde Norte",
    value: "€175.000",
    date: "18 Nov 2024",
    category: "Manutenção",
    status: "aberto" as const,
  },
  {
    title: "Serviços de limpeza e higienização hospitalar",
    entity: "Centro Hospitalar de São João",
    value: "€340.000",
    date: "15 Nov 2024",
    category: "Serviços",
    status: "em_curso" as const,
  },
];

const ContractsSection = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Contratos Recentes
            </h2>
            <p className="mt-2 text-muted-foreground">
              Últimos contratos publicados no portal
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button variant="outline" className="gap-2">
              Ordenar
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Contracts Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {contracts.map((contract, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ContractCard {...contract} />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            Carregar mais contratos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContractsSection;
