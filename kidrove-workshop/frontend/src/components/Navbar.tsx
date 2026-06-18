import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
          <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center">
            <span className="text-white font-display font-black text-sm">K</span>
          </div>
          <span className="font-display font-black text-brand-navy text-xl">
            kid<span className="text-brand-orange">rove</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {['details', 'outcomes', 'faq', 'register'].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="hover:text-brand-orange transition-colors capitalize"
            >
              {id === 'outcomes' ? "What You'll Learn" : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
          <button
            onClick={() => scrollTo('register')}
            className="bg-brand-orange text-white px-4 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
          >
            Enroll Now
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden text-brand-navy" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 flex flex-col gap-3 text-sm font-medium text-slate-700">
          {[
            { id: 'details', label: 'Details' },
            { id: 'outcomes', label: "What You'll Learn" },
            { id: 'faq', label: 'FAQ' },
          ].map(({ id, label }) => (
            <button key={id} onClick={() => scrollTo(id)} className="text-left hover:text-brand-orange py-1">
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('register')}
            className="bg-brand-orange text-white px-4 py-2 rounded-full font-semibold mt-1"
          >
            Enroll Now
          </button>
        </div>
      )}
    </nav>
  );
}
