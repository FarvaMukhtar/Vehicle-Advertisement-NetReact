import { useEffect, useState } from 'react';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  unitType: '2BR',
  message: '',
};

export default function Enquire() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [availability, setAvailability] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/availability')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!cancelled && data) setAvailability(data);
      })
      .catch(() => {
        if (!cancelled) {
          setAvailability({
            status: 'limited',
            label: 'Limited residences currently available',
            residencesRemaining: 11,
            totalResidences: 48,
            units: [],
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || result.title || 'Please check your details and try again.');
      }

      setStatus('success');
      setFeedback(result.message);
      setForm(initialForm);

      const availabilityResponse = await fetch('/api/availability');
      if (availabilityResponse.ok) {
        setAvailability(await availabilityResponse.json());
      }
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'We could not send your enquiry. Please try again.');
    }
  };

  return (
    <section id="enquire" className="bg-charcoal py-28 text-bone md:py-40">
      <div className="section-shell grid gap-20 lg:grid-cols-2">
        <div className="h-fit lg:sticky lg:top-28">
          <p className="eyebrow text-gold">06 — Private enquiries</p>
          <h2 className="font-display mt-5 text-6xl leading-[0.88] md:text-8xl">
            Your place
            <br />
            above the city.
          </h2>
          <p className="mt-8 max-w-lg text-sm leading-7 text-bone/55">
            Register your interest for priority access to private previews, floor plans and current
            availability.
          </p>

          <div className="mt-14 inline-flex items-center gap-3 border border-gold/35 px-4 py-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            <span className="eyebrow text-[0.58rem] text-bone/75">
              {availability?.label || 'Limited residences currently available'}
            </span>
          </div>

          {availability?.units?.length > 0 && (
            <div className="mt-10 space-y-4 border-t border-white/10 pt-8">
              <p className="eyebrow text-bone/40">Current availability</p>
              {availability.units.map((unit) => (
                <div key={unit.unitType} className="flex items-center justify-between text-sm">
                  <span className="text-bone/70">{unit.unitType}</span>
                  <span className="text-bone/45">
                    {unit.available} left · {unit.priceFrom}
                  </span>
                </div>
              ))}
              <p className="pt-2 text-[0.62rem] tracking-[0.14em] text-bone/35 uppercase">
                {availability.residencesRemaining} of {availability.totalResidences} residences remaining
              </p>
            </div>
          )}
        </div>

        <form onSubmit={submit} className="border-t border-gold/45 pt-4" noValidate={false}>
          <div className="grid gap-x-8 sm:grid-cols-2">
            <label className="py-3">
              <span className="eyebrow text-[0.55rem] text-bone/45">Full name</span>
              <input
                className="luxury-input"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>
            <label className="py-3">
              <span className="eyebrow text-[0.55rem] text-bone/45">Email address</span>
              <input
                className="luxury-input"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </label>
            <label className="py-3">
              <span className="eyebrow text-[0.55rem] text-bone/45">Phone</span>
              <input
                className="luxury-input"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={updateField}
                placeholder="+92 300 000 0000"
                autoComplete="tel"
                required
              />
            </label>
            <label className="py-3">
              <span className="eyebrow text-[0.55rem] text-bone/45">Residence type</span>
              <select className="luxury-input" name="unitType" value={form.unitType} onChange={updateField}>
                <option className="bg-charcoal" value="1BR">
                  1 Bedroom
                </option>
                <option className="bg-charcoal" value="2BR">
                  2 Bedroom
                </option>
                <option className="bg-charcoal" value="3BR">
                  3 Bedroom
                </option>
                <option className="bg-charcoal" value="Penthouse">
                  Penthouse
                </option>
              </select>
            </label>
          </div>

          <label className="mt-3 block py-3">
            <span className="eyebrow text-[0.55rem] text-bone/45">Message</span>
            <textarea
              className="luxury-input min-h-28 resize-y"
              name="message"
              value={form.message}
              onChange={updateField}
              placeholder="Tell us how we may assist"
              maxLength={1000}
            />
          </label>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-[0.62rem] leading-5 text-bone/35">
              By submitting, you agree to be contacted regarding Aurelia Private Residences.
            </p>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group flex items-center justify-center gap-10 bg-bone px-7 py-4 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase transition hover:bg-gold disabled:cursor-wait disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <>
                  Sending <LoaderCircle className="animate-spin" size={16} />
                </>
              ) : (
                <>
                  Send enquiry <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>

          {feedback && (
            <div
              className={`mt-7 flex items-center gap-3 border px-4 py-3 text-sm ${
                status === 'success'
                  ? 'border-gold/50 bg-gold/10 text-bone'
                  : 'border-red-400/40 bg-red-400/10 text-red-100'
              }`}
              role="status"
            >
              {status === 'success' && <Check size={16} className="text-gold" />}
              {feedback}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
