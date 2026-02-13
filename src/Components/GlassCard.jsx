export default function GlassCard({ children }) {
  return (
    <div className="bg-white/10 dark:bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-6 transition-all duration-300 hover:scale-105">
      {children}
    </div>
  );
}
