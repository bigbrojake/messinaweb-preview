import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lightbulb, Users, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Lightbulb,
    label: 'IT Consulting',
    headline: 'Strategy to Execution',
    body: 'Architecture assessments, technology roadmaps, and advisory services that help organizations modernize infrastructure and align IT investments with business goals.',
    tags: ['Assessments', 'Architecture', 'Roadmaps', 'Advisory'],
  },
  {
    icon: Users,
    label: 'Resource Staffing',
    headline: 'Flexible Talent Models',
    body: 'Contract-to-hire, direct hire, and dedicated staffing-as-a-service built around your timeline and team structure. Onshore and offshore capabilities across the US and India.',
    tags: ['Contract-to-Hire', 'Direct Hire', 'Staffing-as-a-Service', 'Onshore / Offshore'],
  },
  {
    icon: Zap,
    label: 'Managed Delivery',
    headline: 'End-to-End Execution',
    body: 'Automation, migrations, version upgrades, and governance programs delivered with measurable outcomes. We deploy, measure, and adapt until the job is done.',
    tags: ['Automation', 'Migrations', 'Upgrades', 'Governance'],
  },
];

export default function ServicesOverview() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.svc-header',
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 82%' },
        }
      );
      gsap.fromTo('.svc-card',
        { opacity: 0, y: 48 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.14, ease: 'power3.out',
          scrollTrigger: { trigger: '.svc-card', start: 'top 88%' },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  function scrollToContact(e) {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section ref={containerRef} id="services" className="relative z-20 py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="svc-header mb-16 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-px h-8 bg-gradient-to-b from-accent to-primary/50" />
            <span className="font-mono text-[11px] tracking-[0.28em] text-accent uppercase">What We Do</span>
          </div>
          <h2
            className="font-heading font-black text-textDark leading-none"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
          >
            Built for Enterprise.<br />
            <span style={{
              WebkitTextStroke: '1.5px rgba(10,52,138,0.45)',
              color: 'transparent',
            }}>
              Delivered with Precision.
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, label, headline, body, tags }) => (
            <div
              key={label}
              className="svc-card card-inertia group relative bg-white/88 backdrop-blur-md rounded-[2rem] p-8 border border-primary/8
                shadow-[0_4px_32px_rgba(10,52,138,0.06),0_0_0_1px_rgba(10,52,138,0.04)]
                hover:shadow-[0_12px_56px_rgba(10,52,138,0.13),0_0_0_1px_rgba(30,196,247,0.14)]
                transition-shadow duration-500"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-accent/60 via-primary/40 to-transparent rounded-full
                opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex flex-col gap-5">
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-primary/6 border border-primary/10 flex items-center justify-center
                  group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors duration-300">
                  <Icon size={20} className="text-primary group-hover:text-accent transition-colors duration-300" strokeWidth={1.8} />
                </div>

                {/* Label + headline */}
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-accent uppercase block mb-2">{label}</span>
                  <h3 className="font-heading font-bold text-textDark text-xl leading-tight">{headline}</h3>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-primary/10 to-transparent" />

                {/* Body */}
                <p className="font-body text-gray-500 text-sm leading-relaxed">{body}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wide uppercase
                        bg-primary/5 border border-primary/8 text-primary/55
                        group-hover:bg-accent/8 group-hover:border-accent/15 group-hover:text-primary/75
                        transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 px-2">
          <p className="font-body text-gray-400 text-sm max-w-sm text-center sm:text-left">
            Not sure where to start? Our team can scope a solution in a single conversation.
          </p>
          <a
            href="#contact"
            onClick={scrollToContact}
            className="magnetic-btn shrink-0 px-7 py-3.5 bg-primary text-white text-sm font-semibold rounded-[2rem]
              shadow-brand hover:shadow-brand-md border border-primary/20 transition-shadow duration-300"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
