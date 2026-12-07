import React, { useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Uploadorganiser() {
  const [open, setOpen] = useState(true);

  const openWhatsApp = () => {
    window.open('https://wa.me/+918107034555', '_blank');
  };

  if (!open) return null;

  return (
    <div className="rounded-3xl border border-mist bg-white p-5 shadow-card sm:flex sm:items-center sm:justify-between">
      <div>
        <p className="font-display text-2xl text-night">Have an organizer to share?</p>
        <p className="mt-1 text-sm text-stone-600">Upload it so other students in this department can use it.</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
        <a
          href="https://forms.gle/vt5U54dQL7NMNRjc6"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full bg-night px-4 py-2 text-sm font-semibold text-paper"
        >
          Upload
        </a>
        <button
          type="button"
          className="inline-flex items-center rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
          onClick={openWhatsApp}
        >
          <i className="fab fa-whatsapp mr-2" />
          WhatsApp
        </button>
        <button type="button" className="px-2 text-sm text-stone-500" onClick={() => setOpen(false)}>
          Dismiss
        </button>
      </div>
    </div>
  );
}

export default Uploadorganiser;
