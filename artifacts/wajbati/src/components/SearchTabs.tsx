interface SearchTabsProps {
  activeTab: "ingredients" | "name";
  onTabChange: (tab: "ingredients" | "name") => void;
}

export default function SearchTabs({ activeTab, onTabChange }: SearchTabsProps) {
  return (
    <div className="flex gap-2 mb-6" data-testid="search-tabs">
      <button
        data-testid="tab-ingredients"
        onClick={() => onTabChange("ingredients")}
        className={`flex-1 py-3 px-4 rounded-xl font-semibold text-base transition-all duration-200 border-2 ${
          activeTab === "ingredients"
            ? "bg-primary text-white border-primary shadow-md"
            : "bg-white text-primary border-primary/30 hover:border-primary/60 hover:bg-primary/5"
        }`}
      >
        🥕 بحث بالمكونات
      </button>
      <button
        data-testid="tab-name"
        onClick={() => onTabChange("name")}
        className={`flex-1 py-3 px-4 rounded-xl font-semibold text-base transition-all duration-200 border-2 ${
          activeTab === "name"
            ? "bg-primary text-white border-primary shadow-md"
            : "bg-white text-primary border-primary/30 hover:border-primary/60 hover:bg-primary/5"
        }`}
      >
        🔍 بحث بالاسم
      </button>
    </div>
  );
}
