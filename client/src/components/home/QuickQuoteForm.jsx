import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { SLOW_START, wakeServer } from '../../services/api';
import { BRAND, SERVICE_OPTIONS } from '../../utils/constants';

const EMPTY = { fullName: '', phone: '', email: '', service: '', bedrooms: '', suburb: '', preferredDate: '' };
const today = () => new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd

// `estimate` is an optional summary from the price calculator, sent along with the enquiry.
const QuickQuoteForm = ({ estimate = '', defaultService = '', defaultBedrooms = '' }) => {
  const [typed, setForm] = useState(EMPTY);
  const form = { ...typed, service: typed.service || defaultService, bedrooms: typed.bedrooms || String(defaultBedrooms) };
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [apiError, setApiError] = useState('');

  const change = ({ target: { name, value } }) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: '' }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = {};
    if (!form.fullName.trim()) found.fullName = 'Enter your name';
    if (!form.phone.trim()) found.phone = 'Enter your phone number';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = 'Enter a valid email';
    if (!form.service) found.service = 'Choose a service';
    if (form.preferredDate && form.preferredDate < today()) found.preferredDate = 'Choose today or a later date';
    if (Object.keys(found).length) {
      setErrors(found);
      document.getElementById(`quick-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    setApiError('');
    try {
      const { suburb, preferredDate, ...details } = form;
      await api.post('/quotes', {
        ...details,
        email: form.email.trim(),
        address: suburb,
        preferredDate: preferredDate || undefined,
        // The server needs a property type; the short form doesn't ask for one.
        propertyType: 'other',
        message: ['Sent from the quick quote form (property type not asked).', estimate].filter(Boolean).join('\n'),
      }, SLOW_START);
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setApiError(err.response?.data?.message || `Sorry, that did not send. Please call or WhatsApp us on ${BRAND.phone.primary}.`);
      setStatus('idle');
    }
  };

  const field = (name, label, input, width = 'lg:col-span-4') => (
    <div className={width}>
      <label className="form-label" htmlFor={`quick-${name}`}>{label}</label>
      {input({
        id: `quick-${name}`,
        name,
        value: form[name],
        onChange: change,
        'aria-invalid': errors[name] ? true : undefined,
        'aria-describedby': errors[name] ? `quick-${name}-error` : undefined,
      })}
      {errors[name] && <p id={`quick-${name}-error`} className="form-error">{errors[name]}</p>}
    </div>
  );

  return (
    <section className="section bg-orange-50 scroll-mt-20" id="quick-quote" aria-labelledby="quick-quote-heading">
      <div className="container-custom max-w-5xl">
        <div className="rounded-3xl bg-white border border-orange-200 shadow-soft p-6 md:p-10">
          <h2 id="quick-quote-heading" className="text-2xl md:text-3xl font-bold text-neutral-900">Get a quick quote</h2>
          {status === 'sent' ? (
            <div role="status" className="mt-4">
              <p className="text-lg font-semibold text-green-700">Thanks, we&apos;ve got your request.</p>
              <p className="mt-2 text-neutral-600">
                We&apos;ll be in touch within 2 business hours. Need it sooner? Call{' '}
                <a href={BRAND.phoneHref.primary} className="font-semibold text-orange-700 underline">{BRAND.phone.primary}</a>.
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-outline-primary mt-5">Send another request</button>
            </div>
          ) : (
            <form onSubmit={submit} onFocus={wakeServer} noValidate className="mt-2">
              <p className="text-neutral-600">Tell us the basics and we&apos;ll reply with your price. It&apos;s free, with no obligation.</p>
              {estimate && <p className="mt-4 p-4 rounded-xl bg-orange-50 text-sm text-neutral-700">{estimate}</p>}
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-12 gap-4">
                {field('fullName', 'Name *', (p) => <input {...p} type="text" autoComplete="name" maxLength={100} className="form-input" />)}
                {field('phone', 'Phone *', (p) => <input {...p} type="tel" autoComplete="tel" maxLength={20} className="form-input" />)}
                {field('email', 'Email *', (p) => <input {...p} type="email" autoComplete="email" className="form-input" />)}
                {field('service', 'Service *', (p) => (
                  <select {...p} className="form-select">
                    <option value="">Choose a service</option>
                    {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                ))}
                {field('bedrooms', 'Bedrooms', (p) => (
                  <select {...p} className="form-select">
                    <option value="">Choose</option>
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                    <option value="7">7 or more</option>
                  </select>
                ), 'lg:col-span-2')}
                {field('suburb', 'Suburb', (p) => <input {...p} type="text" autoComplete="address-level2" maxLength={100} className="form-input" />, 'lg:col-span-3')}
                {field('preferredDate', 'Preferred date', (p) => (
                  <input {...p} type="date" onFocus={(e) => { e.target.min = today(); }} className="form-input" />
                ), 'sm:col-span-2 lg:col-span-3')}
              </div>
              {apiError && <p role="alert" className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{apiError}</p>}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <button type="submit" disabled={status === 'sending'} className="btn-primary btn-lg">
                  {status === 'sending' ? 'Sending…' : 'Get my quote'}
                </button>
                <p className="text-sm text-neutral-600">
                  Want to add more detail? <Link to="/request-quote" className="text-orange-700 underline underline-offset-4">Use the full form</Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuickQuoteForm;
