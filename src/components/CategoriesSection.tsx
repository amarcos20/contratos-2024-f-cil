import { 
  Building2, 
  Laptop, 
  Truck, 
  Wrench, 
  Heart, 
  GraduationCap,
  ArrowRight
} from "lucide-react";

const categories = [
  {
    icon: Building2,
    name: "Obras Públicas",
    count: 12453,
    description: "Construção e infraestruturas",
  },
  {
    icon: Laptop,
    name: "TI & Tecnologia",
    count: 8234,
    description: "Software, hardware e serviços",
  },
  {
    icon: Truck,
    name: "Transportes",
    count: 5621,
    description: "Veículos e logística",
  },
  {
    icon: Wrench,
    name: "Manutenção",
    count: 9845,
    description: "Serviços de manutenção",
  },
  {
    icon: Heart,
    name: "Saúde",
    count: 7432,
    description: "Equipamentos e serviços médicos",
  },
  {
    icon: GraduationCap,
    name: "Educação",
    count: 4567,
    description: "Material e serviços educativos",
  },
];

const CategoriesSection = () => {
  return (
    <section className="border-y border-border bg-muted/50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">
            Explore por Categoria
          </h2>
          <p className="mt-3 text-muted-foreground">
            Encontre contratos organizados por área de atuação
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <a
              key={index}
              href="#"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <category.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-1 inline-block text-xs font-medium text-primary">
                  {category.count.toLocaleString()} contratos
                </span>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
