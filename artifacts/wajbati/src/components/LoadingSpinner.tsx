export default function LoadingSpinner() {
  return (
    <div
      data-testid="loading-spinner"
      className="flex flex-col items-center justify-center py-16 gap-5"
    >
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-primary/40 animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
      </div>
      <p className="text-lg font-semibold text-primary animate-pulse">
        جاري البحث عن وصفاتك... 🍳
      </p>
    </div>
  );
}
