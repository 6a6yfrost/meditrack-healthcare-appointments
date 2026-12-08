export function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} MediTrack · Aligned with UN SDG 3 — Good Health and Well-being
      </div>
    </footer>
  );
}