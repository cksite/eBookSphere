import React, { useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Joingroup() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="border-b border-pine/15 bg-[#e7f4ec] text-pine">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold">Join the WhatsApp group</p>
          <p className="text-sm text-pine/80">Free Udemy courses and updates from the same student circle.</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://chat.whatsapp.com/HMBVXCYagpa5QoFpeIqgks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
          >
            <i className="fab fa-whatsapp mr-2" />
            Join now
          </a>
          <button type="button" className="text-sm font-medium text-pine/70" onClick={() => setOpen(false)}>
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

export default Joingroup;
