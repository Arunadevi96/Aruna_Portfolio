import { Compass, ShieldCheck, Sparkles } from 'lucide-react';

export default function Philosophy() {
  return (
    <section id="philosophy" className="border-t border-slate-100 bg-slate-50/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-16">
        
        {/* Monospace tag */}
        <div className="mb-6 font-mono text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase">
          01 // ENGINEERING_PRINCIPLES
        </div>

        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-16 max-w-[600px]">
          Architecting systems with zero waste and high reliability.
        </h2>

        {/* Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Card 1 */}
          <div className="flex flex-col items-start">
            <div className="p-3 bg-white border border-slate-200 rounded-sm mb-6 text-primary-container">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-sans text-lg font-semibold text-slate-900 mb-3">Math & Order</h3>
            <p className="font-sans text-sm text-slate-600 leading-relaxed">
              Every layout, padding, and UI component is mapped to an 8px grid scale. 
              Mathematical alignment creates a layout that feels structurally sound and visual harmony.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-start">
            <div className="p-3 bg-white border border-slate-200 rounded-sm mb-6 text-primary-container">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-sans text-lg font-semibold text-slate-900 mb-3">Type Integrity</h3>
            <p className="font-sans text-sm text-slate-600 leading-relaxed">
              Using strict type safety guarantees that software errors are caught at compile-time. 
              We prioritize type integrity, strict linting, and explicit data flow definitions.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-start">
            <div className="p-3 bg-white border border-slate-200 rounded-sm mb-6 text-primary-container">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-sans text-lg font-semibold text-slate-900 mb-3">Code as Art</h3>
            <p className="font-sans text-sm text-slate-600 leading-relaxed">
              Clean source code should read like high-quality literature. 
              Refactoring, eliminating legacy baggage, and documenting API contracts are key aspects of our craft.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
