export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-senja-cream dark:bg-senja-brown">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-senja-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-senja-brown dark:text-senja-cream italic" style={{ fontFamily: "var(--font-cormorant)" }}>
          Loading...
        </p>
      </div>
    </div>
  );
}