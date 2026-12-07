import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { NEWSLETTER_POINTS, SITE } from '../data/site';

export default function NewsletterCard() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Podaj poprawny adres e-mail.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:p-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-semibold text-signal-dark ring-1 ring-orange-200">
            <Mail className="h-3.5 w-3.5" />
            Przeprogramowany Newsletter · Każdy piątek
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Cotygodniowa dawka wiedzy w formacie 3-2-1
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
            Zero szumu i clickbaitów. W każdy piątek rano wysyłamy wyselekcjonowane materiały dla ambitnych programistów oraz wcześniejszy dostęp do naszych programów.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {NEWSLETTER_POINTS.map((item) => (
              <div
                key={item.count}
                className="rounded-2xl border border-slate-200/80 bg-paper p-4"
              >
                <span className="font-mono text-2xl font-extrabold text-signal">
                  {item.count}
                </span>
                <h3 className="mt-1 font-display text-sm font-bold text-slate-950">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-obsidian p-6 text-white shadow-xl sm:p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-signal">
              Dołącz za darmo
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Odbierz najbliższe wydanie w piątek
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Wypiszesz się jednym kliknięciem w dowolnym momencie.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Dzięki! Przekieruj subskrypcję na Substack
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Adres <span className="font-mono text-emerald-300">{email}</span> jest gotowy. Dokończ potwierdzenie na oficjalnym Substacku Przeprogramowanych:
                    </p>
                    <a
                      href={SITE.socials.substack}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                    >
                      Potwierdź na przeprogramowani.substack.com
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
                <div>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Twój adres e-mail
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="twoj@email.pl"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/30"
                  />
                  {error && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-signal/20 transition-colors hover:bg-signal-dark"
                >
                  <span>Zapisz się za darmo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
              <span>Archiwum wydań</span>
              <a
                href={SITE.socials.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-slate-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                przeprogramowani.substack.com ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
