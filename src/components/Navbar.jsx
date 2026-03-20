import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [pastHero, setPastHero]   = useState(false);
  const [isMobile, setIsMobile]   = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setPastHero(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const onHeroGradient = !pastHero && !isMobile;

  function scrollToContact(e) {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 py-4 flex justify-center pointer-events-none">
      <nav
        className={`pointer-events-auto flex items-center justify-between px-7 py-3.5 rounded-[3rem] transition-all duration-500 ease-magnetic w-full max-w-5xl ${
          onHeroGradient
            ? 'bg-white/10 backdrop-blur-md border border-white/18 shadow-none'
            : scrolled
              ? 'bg-white/95 backdrop-blur-2xl border border-gray-200/80 shadow-[0_4px_32px_rgba(10,52,138,0.10),0_0_0_1px_rgba(10,52,138,0.04)]'
              : 'bg-white/88 backdrop-blur-xl border border-primary/10 shadow-[0_2px_24px_rgba(10,52,138,0.08)]'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <img src="/mts-logo.png" alt="Messina Technology Solutions" className="h-9 w-auto" />
          <span className={`text-base font-heading font-bold tracking-widest uppercase hidden sm:block ${onHeroGradient ? 'text-white' : 'text-primary'}`}>
            MTS
          </span>
        </a>

        {/* CTA */}
        <a
          href="#contact"
          onClick={scrollToContact}
          className={`magnetic-btn px-5 py-2.5 rounded-[2rem] text-sm font-semibold border transition-all duration-300 ${
            onHeroGradient
              ? 'bg-white/15 border-white/30 text-white hover:bg-white/25'
              : 'bg-primary text-white border-primary/20 shadow-brand hover:shadow-brand-md'
          }`}
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}
