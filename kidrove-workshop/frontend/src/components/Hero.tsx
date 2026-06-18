import { Rocket, Star, Zap } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen bg-brand-navy relative overflow-hidden flex items-center pt-16">
      {/* Background blobs */}
      <div className="absolute top-20 -left-24 w-72 h-72 blob bg-brand-orange/20 blur-2xl" />
      <div className="absolute bottom-20 -right-24 w-96 h-96 blob bg-brand-teal/20 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blob bg-brand-yellow/5 blur-3xl" />

      {/* Floating decorative elements */}
      <div className="absolute top-28 right-12 float-anim text-brand-yellow opacity-70">
        <Star size={28} fill="currentColor" />
      </div>
      <div className="absolute top-48 left-8 float-anim text-brand-orange opacity-60" style={{ animationDelay: '1s' }}>
        <Zap size={22} fill="currentColor" />
      </div>
      <div className="absolute bottom-32 left-16 float-anim text-brand-teal opacity-60" style={{ animationDelay: '1.5s' }}>
        <Star size={18} fill="currentColor" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left content */}
        <div>
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/30 text-brand-orange px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            Summer 2026 · Registrations Open
          </div>

          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            AI & Robotics
            <br />
            <span className="text-brand-yellow">Summer</span>
            <br />
            Workshop
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-md">
            A hands-on 4-week journey where kids aged 8–14 build real robots, train AI models, and discover the future — from their own home.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo('register')}
              className="pulse-btn bg-brand-orange text-white font-display font-bold px-8 py-4 rounded-2xl text-lg hover:bg-orange-500 transition-colors shadow-lg shadow-brand-orange/30"
            >
              Enroll Now — ₹2,999
            </button>
            <button
              onClick={() => scrollTo('details')}
              className="border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl text-lg hover:bg-white/10 transition-colors"
            >
              View Details
            </button>
          </div>

          {/* Mini stats */}
          <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
            {[
              { value: '500+', label: 'Kids Enrolled' },
              { value: '4.9★', label: 'Rating' },
              { value: '100%', label: 'Online & Live' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-white font-display font-black text-xl">{value}</div>
                <div className="text-slate-400 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual card */}
        <div className="relative flex justify-center">
          {/* Main card */}
          <div className="relative bg-gradient-to-br from-brand-teal to-brand-navy border border-white/10 rounded-3xl p-8 w-full max-w-sm shadow-2xl">
            {/* Robot illustration placeholder */}
            <div className="w-full h-48 bg-gradient-to-br from-brand-yellow/20 to-brand-orange/20 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden">
              <div className="text-7xl float-anim">🤖</div>
              <div className="absolute top-3 right-3 text-2xl float-anim" style={{ animationDelay: '0.5s' }}>⚡</div>
              <div className="absolute bottom-3 left-3 text-xl float-anim" style={{ animationDelay: '1.2s' }}>🧠</div>
            </div>

            <div className="space-y-3">
              {[
                { icon: '📅', text: 'Starts 15 July 2026' },
                { icon: '👦', text: 'Ages 8–14 Years' },
                { icon: '🕒', text: '4 Weeks · Live Sessions' },
                { icon: '🌐', text: 'Online Mode' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-white/80 text-sm">
                  <span className="text-base">{icon}</span>
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-brand-orange/20 border border-brand-orange/30 rounded-xl p-3 text-center">
              <span className="text-brand-yellow font-display font-bold text-lg">₹2,999</span>
              <span className="text-white/60 text-sm ml-2">for full workshop</span>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 bg-brand-yellow text-brand-navy font-display font-black text-sm px-4 py-2 rounded-2xl shadow-lg rotate-6">
            🚀 New Batch!
          </div>

          {/* Rocket icon */}
          <div className="absolute -bottom-4 -left-4 bg-brand-orange rounded-2xl p-3 shadow-lg float-anim">
            <Rocket className="text-white" size={22} />
          </div>
        </div>
      </div>
    </section>
  );
}
