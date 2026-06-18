import { Users, Calendar, Monitor, IndianRupee, Clock, Award } from 'lucide-react';

const details = [
  {
    icon: Users,
    label: 'Age Group',
    value: '8–14 Years',
    color: 'bg-purple-100 text-purple-700',
    accent: 'border-purple-200',
  },
  {
    icon: Clock,
    label: 'Duration',
    value: '4 Weeks',
    color: 'bg-blue-100 text-blue-700',
    accent: 'border-blue-200',
  },
  {
    icon: Monitor,
    label: 'Mode',
    value: 'Online (Live)',
    color: 'bg-teal-100 text-teal-700',
    accent: 'border-teal-200',
  },
  {
    icon: IndianRupee,
    label: 'Workshop Fee',
    value: '₹2,999',
    color: 'bg-orange-100 text-orange-700',
    accent: 'border-orange-200',
  },
  {
    icon: Calendar,
    label: 'Start Date',
    value: '15 July 2026',
    color: 'bg-green-100 text-green-700',
    accent: 'border-green-200',
  },
  {
    icon: Award,
    label: 'Certificate',
    value: 'Included',
    color: 'bg-yellow-100 text-yellow-700',
    accent: 'border-yellow-200',
  },
];

export default function WorkshopDetails() {
  return (
    <section id="details" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="text-brand-orange font-semibold text-sm uppercase tracking-widest">Workshop Details</span>
          <h2 className="font-display font-black text-brand-navy text-3xl sm:text-4xl mt-2">
            Everything You Need to Know
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Designed for curious young minds ready to step into the world of AI and robotics.
          </p>
        </div>

        {/* Detail cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {details.map(({ icon: Icon, label, value, color, accent }) => (
            <div
              key={label}
              className={`border-2 ${accent} rounded-2xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon size={18} />
              </div>
              <div>
                <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">{label}</div>
                <div className="text-brand-navy font-display font-bold text-lg mt-0.5">{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* About workshop */}
        <div className="mt-14 bg-brand-navy rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 blob bg-brand-orange/10 blur-3xl" />
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display font-black text-2xl sm:text-3xl mb-4">
                About This <span className="text-brand-yellow">Workshop</span>
              </h3>
              <p className="text-slate-300 leading-relaxed">
                This immersive online workshop is designed to spark curiosity and build real skills. Over 4 action-packed weeks, students will move from beginner to builder — creating AI projects and robotic simulations that actually work.
              </p>
              <p className="text-slate-300 leading-relaxed mt-3">
                All sessions are live and interactive, led by expert instructors who make complex topics fun, accessible, and hands-on for every age group.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {[
                '🎯 Project-based learning approach',
                '👩‍🏫 Expert instructors & mentors',
                '📁 Downloadable resource kit included',
                '🏅 Completion certificate for every student',
                '🔁 Session recordings available',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-sm text-slate-300">
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
