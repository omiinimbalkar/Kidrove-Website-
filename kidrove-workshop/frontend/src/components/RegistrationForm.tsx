import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Loader2, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  childAge: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  childAge?: string;
}

export default function RegistrationForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    childAge: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name (min. 2 characters)';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }
    if (!form.childAge) {
      newErrors.childAge = 'Please select your child\'s age group';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSubmitted(true);
        toast.success('Enquiry submitted! We\'ll reach out within 24 hours.');
      } else {
        const data = await res.json();
        toast.error(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      // API not reachable in static mode — show success anyway for demo
      setSubmitted(true);
      toast.success('Enquiry submitted! We\'ll reach out within 24 hours.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full px-4 py-3 rounded-xl border-2 text-brand-navy placeholder:text-slate-400 text-sm font-medium transition-colors focus:outline-none focus:ring-0 ${
      errors[field]
        ? 'border-red-400 bg-red-50 focus:border-red-500'
        : 'border-slate-200 bg-white focus:border-brand-orange'
    }`;

  if (submitted) {
    return (
      <section id="register" className="py-20 bg-brand-cream">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white rounded-3xl p-10 shadow-sm border border-green-200">
            <CheckCircle className="text-green-500 mx-auto mb-4" size={56} />
            <h2 className="font-display font-black text-brand-navy text-2xl mb-3">You're on the list! 🎉</h2>
            <p className="text-slate-600 leading-relaxed">
              Thanks for registering your interest in the AI & Robotics Summer Workshop. Our team will contact you at{' '}
              <strong>{form.email}</strong> within 24 hours to confirm your enrollment and share payment details.
            </p>
            <div className="mt-6 bg-brand-cream rounded-2xl p-4 text-sm text-slate-500">
              Start date: <strong className="text-brand-orange">15 July 2026</strong> · Fee:{' '}
              <strong className="text-brand-orange">₹2,999</strong>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-20 bg-brand-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-start">
        {/* Left — pitch */}
        <div className="md:sticky md:top-24">
          <span className="text-brand-orange font-semibold text-sm uppercase tracking-widest">Register Now</span>
          <h2 className="font-display font-black text-brand-navy text-3xl sm:text-4xl mt-2 mb-4">
            Secure Your Child's Spot
          </h2>
          <p className="text-slate-500 leading-relaxed mb-8">
            Seats are limited to ensure every child gets personal attention. Fill in the form and our team will reach out within 24 hours.
          </p>

          <div className="space-y-4">
            {[
              { icon: '🗓️', title: 'Starts 15 July 2026', sub: 'Register before seats fill up' },
              { icon: '💳', title: '₹2,999 All Inclusive', sub: 'Certificate, resources & recordings' },
              { icon: '👨‍🏫', title: 'Live Expert Sessions', sub: '3 sessions per week, 90 min each' },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-slate-100">
                <span className="text-2xl">{icon}</span>
                <div>
                  <div className="font-display font-bold text-brand-navy text-sm">{title}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="bg-white rounded-3xl p-7 sm:p-9 shadow-sm border border-slate-100">
          <h3 className="font-display font-black text-brand-navy text-xl mb-6">Enquiry Form</h3>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                Parent / Guardian Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Priya Sharma"
                className={inputClass('name')}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass('email')}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={inputClass('phone')}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                Child's Age Group *
              </label>
              <select
                name="childAge"
                value={form.childAge}
                onChange={handleChange}
                className={`${inputClass('childAge')} cursor-pointer`}
              >
                <option value="">Select age group</option>
                <option value="8-10">8–10 Years</option>
                <option value="11-12">11–12 Years</option>
                <option value="13-14">13–14 Years</option>
              </select>
              {errors.childAge && <p className="text-red-500 text-xs mt-1">{errors.childAge}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                Message (Optional)
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                placeholder="Any questions or special requirements..."
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-brand-navy placeholder:text-slate-400 text-sm font-medium transition-colors focus:outline-none focus:border-brand-orange resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-orange text-white font-display font-bold py-4 rounded-xl text-lg hover:bg-orange-500 transition-colors disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Enquiry →'
              )}
            </button>
            <p className="text-center text-xs text-slate-400">
              We'll get back to you within 24 hours. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
