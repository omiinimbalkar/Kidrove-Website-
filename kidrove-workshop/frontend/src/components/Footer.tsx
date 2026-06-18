export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center">
                <span className="text-white font-display font-black text-sm">K</span>
              </div>
              <span className="font-display font-black text-xl">
                kid<span className="text-brand-orange">rove</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Inspiring young minds through technology — workshops, camps, and courses for children aged 6–16.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['Details', "What You'll Learn", 'FAQ', 'Register'].map((label) => (
                <li key={label}>
                  <button
                    onClick={() =>
                      document.getElementById(label === 'Register' ? 'register' : label === "What You'll Learn" ? 'outcomes' : label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="hover:text-brand-orange transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>📧 hello@kidrove.com</li>
              <li>📞 +91 98765 43210</li>
              <li>🌐 www.kidrove.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 Kidrove. All rights reserved.</p>
          <p>AI & Robotics Summer Workshop · Starts 15 July 2026</p>
        </div>
      </div>
    </footer>
  );
}
