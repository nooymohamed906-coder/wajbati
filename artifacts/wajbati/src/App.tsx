import { useState } from "react";
import SearchTabs from "@/components/SearchTabs";
import IngredientInput from "@/components/IngredientInput";
import NameSearch from "@/components/NameSearch";
import RecipeCard from "@/components/RecipeCard";
import LoadingSpinner from "@/components/LoadingSpinner";

interface Recipe {
  name: string;
  description: string;
  steps: string[];
  time: string;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

async function fetchByIngredients(ingredients: string[]): Promise<Recipe[]> {
  const res = await fetch(`${BASE}/api/recipes/by-ingredients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "حدث خطأ، حاول مرة ثانية");
  }
  const data = await res.json();
  return data.recipes;
}

async function fetchByName(name: string): Promise<Recipe[]> {
  const res = await fetch(`${BASE}/api/recipes/by-name`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "حدث خطأ، حاول مرة ثانية");
  }
  const data = await res.json();
  return data.recipes;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<"ingredients" | "name">("ingredients");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTabChange = (tab: "ingredients" | "name") => {
    setActiveTab(tab);
    setRecipes([]);
    setError("");
  };

  const handleIngredientsSearch = async (ingredients: string[]) => {
    setIsLoading(true);
    setError("");
    setRecipes([]);
    try {
      const results = await fetchByIngredients(ingredients);
      setRecipes(results);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "حدث خطأ، حاول مرة ثانية");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameSearch = async (name: string) => {
    setIsLoading(true);
    setError("");
    setRecipes([]);
    try {
      const results = await fetchByName(name);
      setRecipes(results);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "حدث خطأ، حاول مرة ثانية");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-2xl">
            🍳
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-primary leading-tight">وجبتي</h1>
            <p className="text-xs text-muted-foreground font-medium">مساعدك الذكي في المطبخ</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-foreground">
            أدخل ما عندك... أو ابحث عن وصفتك!
          </h2>
          <p className="text-muted-foreground text-sm">
            بدّل بين طريقتين للبحث وجد الوصفة المثالية لك
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-md border border-border p-6">
          <SearchTabs activeTab={activeTab} onTabChange={handleTabChange} />

          <div className="transition-all duration-200">
            {activeTab === "ingredients" ? (
              <IngredientInput onSearch={handleIngredientsSearch} isLoading={isLoading} />
            ) : (
              <NameSearch onSearch={handleNameSearch} isLoading={isLoading} />
            )}
          </div>
        </div>

        {/* Results */}
        {isLoading && <LoadingSpinner />}

        {error && !isLoading && (
          <div
            data-testid="error-message"
            className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-5 py-4 text-sm font-medium text-center"
          >
            {error}
          </div>
        )}

        {!isLoading && recipes.length > 0 && (
          <div data-testid="recipes-results" className="space-y-4">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-sm">✨</span>
              الوصفات المقترحة
            </h3>
            {recipes.map((recipe, index) => (
              <RecipeCard key={index} recipe={recipe} index={index} />
            ))}
          </div>
        )}

        {!isLoading && recipes.length === 0 && !error && (
          <div className="text-center py-12 space-y-3">
            <div className="text-6xl">🥘</div>
            <p className="text-muted-foreground font-medium">
              {activeTab === "ingredients"
                ? "أضف المكونات التي لديك واضغط «اقترح وصفات»"
                : "اكتب اسم الوصفة واضغط «ابحث»"}
            </p>
          </div>
        )}
      </main>

      <footer className="mt-16 border-t border-border bg-white">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center">
          <p className="text-xs text-muted-foreground">
            وجبتي 🍳 — مدعوم بذكاء اصطناعي
          </p>
        </div>
      </footer>
    </div>
  );
}
