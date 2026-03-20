export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-20 border-t border-primary/8 bg-white/60 backdrop-blur-sm px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Logo + name */}
        <div className="flex items-center gap-3">
          <img src="/mts-logo.png" alt="MTS" className="h-7 w-auto opacity-70" />
          <span className="font-heading font-bold text-sm tracking-widest uppercase text-primary/60">
            Messina Technology Solutions
          </span>
        </div>

        {/* Status + copyright */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[10px] text-textDark/35 tracking-widest uppercase">System Operational</span>
          </div>
          <span className="font-body text-xs text-textDark/30">
            &copy; {year} Messina Technology Solutions
          </span>
        </div>
      </div>
    </footer>
  );
}
