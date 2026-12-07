import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open('https://forms.gle/dWK6mw1cA2M9aG1j9', '_blank');
  };

  const fieldClass =
    'w-full rounded-2xl border border-mist bg-white px-4 py-3 text-ink outline-none ring-clay placeholder:text-stone-400 focus:ring-2';

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">Contact</p>
        <h1 className="mt-2 font-display text-4xl text-night sm:text-5xl">Send a note</h1>
        <p className="mt-4 max-w-md text-base leading-7 text-stone-600">
          Questions, missing organizers, or feedback all go to the same form. Submitting opens it in a new tab.
        </p>
      </div>
      <form className="rounded-3xl border border-mist bg-white p-6 shadow-card" onSubmit={handleSubmit}>
        <div className="grid gap-4">
          <input className={fieldClass} type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} />
          <input className={fieldClass} type="email" name="email" placeholder="Your email" value={formData.email} onChange={handleChange} />
          <input className={fieldClass} type="tel" name="mobile" placeholder="Your mobile number" value={formData.mobile} onChange={handleChange} />
          <textarea className={`${fieldClass} min-h-32`} name="message" placeholder="Your message" value={formData.message} onChange={handleChange} />
          <button type="submit" className="rounded-full bg-night px-5 py-3 text-sm font-semibold text-paper transition hover:bg-clay">
            Send message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactUs;
