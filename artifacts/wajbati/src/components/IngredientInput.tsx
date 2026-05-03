import { useState, KeyboardEvent } from "react";

interface IngredientInputProps {
  onSearch: (ingredients: string[]) => void;
  isLoading: boolean;
}

export default function IngredientInput({ onSearch, isLoading }: IngredientInputProps) {
  const [input, setInput] = useState("");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [error, setError] = useState("");

  const addIngredient = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    if (ingredients.includes(trimmed)) {
      setError("هذا المكوّن مضاف مسبقاً");
      return;
    }
    setIngredients([...ingredients, trimmed]);
    setInput("");
    setError("");
  };

  const removeIngredient = (item: string) => {
    setIngredients(ingredients.filter((i) => i !== item));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
  };

  const handleSearch = () => {
    if (ingredients.length === 0) {
      setError("الرجاء إضافة مكون واحد على الأقل");
      return;
    }
    setError("");
    onSearch(ingredients);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">
          أضف المكونات المتوفرة لديك
        </label>
        <div className="flex gap-2">
          <input
            data-testid="input-ingredient"
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(""); }}
            onKeyDown={handleKeyDown}
            placeholder="مثال: بيض، طماطم، جبنة..."
            className="flex-1 px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
            disabled={isLoading}
          />
          <button
            data-testid="button-add-ingredient"
            onClick={addIngredient}
            disabled={isLoading || !input.trim()}
            className="w-12 h-12 rounded-xl bg-primary text-white font-bold text-xl flex items-center justify-center hover:bg-primary/90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex-shrink-0"
          >
            +
          </button>
        </div>
        {error && (
          <p data-testid="error-ingredient" className="text-destructive text-sm mt-1.5 font-medium">
            {error}
          </p>
        )}
      </div>

      {ingredients.length > 0 && (
        <div data-testid="ingredients-list" className="flex flex-wrap gap-2">
          {ingredients.map((item) => (
            <span
              key={item}
              data-testid={`tag-ingredient-${item}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm border border-primary/20"
            >
              {item}
              <button
                data-testid={`button-remove-${item}`}
                onClick={() => removeIngredient(item)}
                disabled={isLoading}
                className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors leading-none text-primary/70 hover:text-primary"
                aria-label={`حذف ${item}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <button
        data-testid="button-search-ingredients"
        onClick={handleSearch}
        disabled={isLoading || ingredients.length === 0}
        className="w-full py-3.5 px-6 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
      >
        اقترح وصفات 🍳
      </button>
    </div>
  );
}
