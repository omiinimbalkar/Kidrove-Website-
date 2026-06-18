const outcomes = [
  {
    emoji: '🤖',
    title: 'Build Real Robots',
    description:
      'Assemble and program simulated robots using block-based and Python coding — from basic movers to path-following bots.',
  },
  {
    emoji: '🧠',
    title: 'Train AI Models',
    description:
      'Teach a machine to recognize images, speech, and patterns using beginner-friendly AI platforms designed for kids.',
  },
  {
    emoji: '💡',
    title: 'Problem-Solve Like an Engineer',
    description:
      'Tackle real-world challenges using design thinking — identify problems, brainstorm, prototype, and iterate.',
  },
  {
    emoji: '🐍',
    title: 'Intro to Python Programming',
    description:
      'Write your first lines of Python code in a fun, guided environment — loops, functions, and simple algorithms.',
  },
  {
    emoji: '🌐',
    title: 'Understand How AI Works',
    description:
      'Demystify AI: learn about machine learning, neural networks, and how everyday apps like voice assistants work.',
  },
  {
    emoji: '🎓',
    title: 'Present Your Own Project',
    description:
      'Finish the workshop by building and presenting a capstone project — your very own AI or robotics creation.',
  },
];

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="py-20 bg-brand-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="text-brand-teal font-semibold text-sm uppercase tracking-widest">Learning Outcomes</span>
          <h2 className="font-display font-black text-brand-navy text-3xl sm:text-4xl mt-2">
            What Your Child Will Learn
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Every session is designed to deliver a tangible skill. By the end, students leave with confidence, code, and a completed project.
          </p>
        </div>

        {/* Outcomes grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {outcomes.map(({ emoji, title, description }, i) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-brand-orange/30 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-cream flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                  {emoji}
                </div>
                <div>
                  <div className="text-xs text-brand-orange font-bold uppercase tracking-wider mb-1">
                    Week {Math.ceil((i + 1) / 2)} topic
                  </div>
                  <h3 className="font-display font-bold text-brand-navy text-lg leading-snug mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-12 bg-gradient-to-r from-brand-orange to-orange-400 rounded-3xl p-8 text-center text-white">
          <h3 className="font-display font-black text-2xl mb-2">Ready to start your AI journey?</h3>
          <p className="text-orange-100 mb-6">Join 500+ young innovators who've already enrolled.</p>
          <button
            onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-brand-orange font-display font-bold px-8 py-3 rounded-2xl hover:bg-orange-50 transition-colors"
          >
            Secure Your Spot
          </button>
        </div>
      </div>
    </section>
  );
}
