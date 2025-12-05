interface CardProps {
  title: string;
  description: string;
}

export default function Card({ title, description }: CardProps) {
  return (
    <div className="p-6 rounded-xl bg-card border border-border w-full sm:w-[280px] cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-primary/20 group">
      <h3 className="mb-2 font-semibold text-foreground group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
