interface Recipe {
  name: string;
  description: string;
  steps: string[];
  time: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

export default function RecipeCard({ recipe, index }: RecipeCardProps) {
  return (
    <div
      data-testid={`recipe-card-${index}`}
      className="bg-white rounded-2xl shadow-md border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="bg-gradient-to-l from-primary/10 to-accent px-6 py-4 border-b border-border">
        <h3
          data-testid={`recipe-name-${index}`}
          className="text-xl font-bold text-foreground"
        >
          {recipe.name}
        </h3>
        <div className="flex items-center gap-1.5 mt-1.5">
          <span className="text-base">⏱️</span>
          <span
            data-testid={`recipe-time-${index}`}
            className="text-sm font-medium text-primary"
          >
            {recipe.time}
          </span>
        </div>
      </div>

      <div className="px-6 py-5">
        <p
          data-testid={`recipe-description-${index}`}
          className="text-muted-foreground text-sm leading-relaxed mb-5"
        >
          {recipe.description}
        </p>

        <div>
          <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-primary text-xs">📝</span>
            خطوات التحضير
          </h4>
          <ol className="space-y-2.5">
            {recipe.steps.map((step, i) => (
              <li
                key={i}
                data-testid={`recipe-step-${index}-${i}`}
                className="flex gap-3 items-start"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-foreground leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
