import { useState } from 'react';
import { send } from '@emailjs/browser';
import { ArrowUpRight, Send } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const { email, phone } = resumeData.personalInfo;
const { VITE_EMAILJS_SERVICE_ID: serviceId, VITE_EMAILJS_TEMPLATE_ID: templateId, VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env;
const emptyForm = { name: '', email: '', subject: '', message: '' };
const canSend = Boolean(serviceId && templateId && publicKey);
const deliveryMessages = {
  authorization: 'Online sending is temporarily unavailable. Use “Open in email app” to send your message directly.',
  failed: 'Sending failed. Try again or use “Open in email app”.',
};

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const subject = form.subject.trim() || 'Portfolio inquiry';
  const body = [form.message.trim(), '', form.name.trim(), form.email.trim()].join('\r\n');
  const draft = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  function updateField(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    if (status === 'sent' || status === 'incomplete') setStatus('idle');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSend || status === 'sending' || status === 'authorization') return;
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('incomplete');
      return;
    }

    setStatus('sending');
    try {
      await send(serviceId, templateId, {
        name: form.name.trim(),
        email: form.email.trim(),
        title: form.subject.trim() || 'New message from portfolio',
        message: form.message.trim(),
      }, publicKey);
      setForm(emptyForm);
      setStatus('sent');
    } catch (error) {
      const needsReconnect = /invalid[ _]grant|reconnect your gmail account/i.test(error?.text ?? '');
      setStatus(needsReconnect ? 'authorization' : 'failed');
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="shell section contact-grid">
        <div>
          <h2>Let’s connect.</h2>
          <h3 className="eyebrow">What I’m looking for</h3>
          <p>I’m looking for entry-level, full-time roles in AI and machine learning and am open to relocating.</p>
          <p>I’m also open to internships, freelance projects, and collaborations.</p>
          <a className="direct-email" href={`mailto:${email}`}>{email} <ArrowUpRight size={17} /></a>
          <a className="direct-phone" href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
        </div>
        <form onSubmit={handleSubmit}>
          <fieldset disabled={status === 'sending'}>
            <div className="form-row">
              <label>Name<input name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={updateField} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={updateField} /></label>
            </div>
            <label>Subject<input name="subject" maxLength={160} value={form.subject} onChange={updateField} /></label>
            <label>Message<textarea name="message" rows={5} required maxLength={3000} value={form.message} onChange={updateField} /></label>
            <div className="contact-actions">
              {canSend && status !== 'authorization' && <button className="button primary" type="submit">{status === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} /></button>}
              {status !== 'sending' && <a className={canSend && status !== 'authorization' ? 'button outline' : 'button primary'} href={draft}>Open in email app <ArrowUpRight size={16} /></a>}
            </div>
          </fieldset>
          {status === 'sent' && <p role="status">Message sent. Thanks for reaching out!</p>}
          {status === 'incomplete' && <p role="alert">Please enter your name and a message.</p>}
          {deliveryMessages[status] && <p role="alert">{deliveryMessages[status]}</p>}
        </form>
      </div>
    </section>
  );
}
