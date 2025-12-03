import { Calendar, Building2, Euro, Tag, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ContractCardProps {
  title: string;
  entity: string;
  value: string;
  date: string;
  category: string;
  status: "aberto" | "fechado" | "em_curso";
}

const statusConfig = {
  aberto: { label: "Aberto", className: "bg-green-100 text-green-800 border-green-200" },
  fechado: { label: "Fechado", className: "bg-muted text-muted-foreground border-border" },
  em_curso: { label: "Em Curso", className: "bg-amber-100 text-amber-800 border-amber-200" },
};

const ContractCard = ({ title, entity, value, date, category, status }: ContractCardProps) => {
  const statusInfo = statusConfig[status];

  return (
    <article className="group relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Status Badge */}
      <div className="mb-4 flex items-center justify-between">
        <Badge variant="outline" className={statusInfo.className}>
          {statusInfo.label}
        </Badge>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          {date}
        </span>
      </div>

      {/* Title */}
      <h3 className="mb-3 font-display text-lg font-semibold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
        {title}
      </h3>

      {/* Entity */}
      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Building2 className="h-4 w-4 flex-shrink-0" />
        <span className="line-clamp-1">{entity}</span>
      </div>

      {/* Meta info */}
      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Euro className="h-4 w-4 text-primary" />
          {value}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Tag className="h-4 w-4" />
          {category}
        </div>
      </div>

      {/* Action */}
      <Button variant="ghost" className="mt-4 w-full justify-between group-hover:bg-secondary">
        Ver detalhes
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </article>
  );
};

export default ContractCard;
