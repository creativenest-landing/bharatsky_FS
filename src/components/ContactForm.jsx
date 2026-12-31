import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui';
import { SERVICE_TOPICS, SITE } from '../data/site';

const field =
  'w-full rounded-xl border-[1.5px] border-transparent bg-panel px-4 py-3.5 text-sm text-ink outline-none transition focus:border-brand focus:bg-white';
const label = 'mb-2 block text-[13px] font-medium';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  // No backend yet: compose the enquiry as an email to the company inbox.
  function handleSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Website enquiry: ${d.get('topic')} – ${d.get('name')}`;
    const body = [
      `Name: ${d.get('name')}`,
      `Email: ${d.get('email')}`,
      `Phone: ${d.get('phone') || '-'}`,
      `Client type: ${d.get('clientType')}`,
      `Topic: ${d.get('topic')}`,
      '',
      d.get('message'),
    ].join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="rounded-card border border-line bg-white p-5 sm:p-8">
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name *</label>
          <input id="name" name="name" required minLength={2} placeholder="Your full name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email address *</label>
          <input id="email" name="email" type="email" required placeholder="name@example.com" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone number</label>
          <input id="phone" name="phone" type="tel" placeholder="+971 5X XXX XXXX" className={field} />
        </div>
        <div>
          <label htmlFor="clientType" className={label}>I am enquiring as</label>
          <select id="clientType" name="clientType" className={field}>
            <option>An individual</option>
            <option>A business</option>
            <option>An institution</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="topic" className={label}>Enquiry type *</label>
          <select id="topic" name="topic" required defaultValue="" className={field}>
            <option value="" disabled>Select a topic</option>
            {SERVICE_TOPICS.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>How can we help? *</label>
          <textarea id="message" name="message" required minLength={10} rows={5} placeholder="Tell us what you are looking for. No documents needed at this stage." className={`${field} min-h-[130px] resize-y`} />
        </div>
        <label className="flex items-start gap-2.5 text-xs leading-normal text-grey sm:col-span-2">
          <input type="checkbox" required className="mt-[3px] accent-brand" />
          <span>
            I have read and agree to the <Link to="/privacy" className="underline">Privacy Policy</Link>,{' '}
            <Link to="/terms" className="underline">Terms &amp; Conditions</Link> and{' '}
            <Link to="/risk-disclosure" className="underline">Risk Disclosure</Link>, and consent to {SITE.name} contacting me about my enquiry.
          </span>
        </label>
        <div className="sm:col-span-2">
          <Button type="submit">Send enquiry</Button>
          {sent && (
            <p className="mt-3.5 text-[13px] text-[#29a35a]">
              Your email app should now open with your enquiry ready to send. If it doesn’t, please email us directly at {SITE.email}.
            </p>
          )}
        </div>
      </form>
      <p className="mt-[18px] rounded-xl bg-[#fff6e0] px-4 py-3.5 text-xs leading-normal text-[#7a5b00]">
        For your security, never send account passwords, authentication codes or money through this form. We do not accept client funds.
      </p>
    </div>
  );
}
