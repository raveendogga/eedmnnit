import Hero from '@/components/home/Hero';

export default function Home() {
  return (
    <>
      <Hero />

      {/* Quick Links Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative z-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-800 dark:text-white mb-4">Department Highlights</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quick Link Card 1 */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-brand-blue dark:text-brand-cyan mb-6 text-2xl font-bold">A</div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">Academic Excellence</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Offering B.Tech, M.Tech, and Ph.D. programs with a rigorous, modern curriculum aligned with industry needs.</p>
              <a href="/academics" className="text-brand-blue dark:text-brand-cyan font-semibold flex items-center gap-2 hover:gap-3 transition-all">Learn more <span>→</span></a>
            </div>

            {/* Quick Link Card 2 */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-full bg-cyan-100 dark:bg-cyan-900/40 flex items-center justify-center text-brand-cyan dark:text-cyan-400 mb-6 text-2xl font-bold">R</div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">Cutting-edge Research</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Pioneering research in Power Systems, Control Systems, Power Electronics, and Smart Grids supported by high-tech labs.</p>
              <a href="/research" className="text-brand-cyan dark:text-cyan-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">View Research <span>→</span></a>
            </div>

            {/* Quick Link Card 3 */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-full bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center text-brand-orange mb-6 text-2xl font-bold">F</div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">Distinguished Faculty</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Learn from top-tier professors and researchers recognized globally for their academic and industrial contributions.</p>
              <a href="/faculty" className="text-brand-orange font-semibold flex items-center gap-2 hover:gap-3 transition-all">Meet Faculty <span>→</span></a>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
