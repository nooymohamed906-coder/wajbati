import { useState, KeyboardEvent } from "react";

interface NameSearchProps {
  onSearch: (name: string) => void;
  isLoading: boolean;
}

export default function NameSearch({ onSearch, isLoading }: NameSearchProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("الرجاء إدخال اسم الوصفة");
      return;
    }
    setError("");
    onSearch(trimmed);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">
          اكتب اسم الوصفة التي تريدها
        </label>
        <input
          data-testid="input-recipe-name"
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(""); }}
          onKeyDown={handleKeyDown}
          placeholder="مثال: منسف، مقلوبة، شاورما..."
          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
          disabled={isLoading}
        />
        {error && (
          <p data-testid="error-name" className="text-destructive text-sm mt-1.5 font-medium">
            {error}
          </p>
        )}
      </div>

      <button
        data-testid="button-search-name"
        onClick={handleSearch}
        disabled={isLoading || !name.trim()}
        className="w-full py-3.5 px-6 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
      >
        ابحث عن الوصفة 🔍
      </button>
    </div>
  );
}
