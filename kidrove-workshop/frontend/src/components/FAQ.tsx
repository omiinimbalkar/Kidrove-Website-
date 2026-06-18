import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Does my child need any prior coding experience?',
    answer:
      'No prior experience is needed at all! The workshop is designed for complete beginners. We start from scratch and build up step-by-step, making sure every child feels comfortable and confident right from Day 1.',
  },
  {
    question: 'What equipment or software does my child need?',
    answer:
      "All you need is a laptop or desktop computer with a stable internet connection. All the software tools used in the workshop are free, browser-based, and we'll guide you through setting everything up in the first session.",
  },
  {
    question: 'What are the session timings and how many sessions per week?',
    answer:
      'Sessions are held 3 days a week (Monday, Wednesday, Friday) for 90 minutes each, typically in the late afternoon. The exact time slot will be shared upon enrollment. All sessions are recorded so your child never misses out.',
  },
  {
    question: 'Is there a certificate at the end of the workshop?',
    answer:
      'Yes! Every child who completes the workshop receives a digital certificate of completion from Kidrove. Students who present a capstone project also receive a special Project Completion badge.',
  },
  {
    question: 'What if my child misses a session?',
    answer:
      'No worries — every live session is recorded and made available in your student portal within 24 hours. Our mentors also hold weekly doubt-clearing sessions to help kids catch up on anything they missed.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border-2 rounded-2xl overflow-hidden transition-colors ${
        open ? 'border-brand-orange/40 bg-brand-light' : 'border-slate-200 bg-white'
      }`}
    >
      <button
        className="w-full flex items-start justify-between gap-4 p-5 sm:p-6 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="font-display font-bold text-brand-navy text-base sm:text-lg leading-snug">{question}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 mt-0.5 text-brand-orange transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 sm:px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
          <div className="pt-4">{answer}</div>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-brand-teal font-semibold text-sm uppercase tracking-widest">FAQ</span>
          <h2 className="font-display font-black text-brand-navy text-3xl sm:text-4xl mt-2">
            Questions? We've Got Answers
          </h2>
          <p className="text-slate-500 mt-3">
            Still have something on your mind? Reach out at{' '}
            <a href="mailto:hello@kidrove.com" className="text-brand-orange hover:underline">
              hello@kidrove.com
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
