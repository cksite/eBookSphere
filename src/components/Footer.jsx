import React from 'react';
import { Link } from 'react-router-dom';

const links = [
  { to: '/privacy-policy', label: 'Privacy' },
  { to: '/terms-of-use', label: 'Terms' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/shipping-policy', label: 'Delivery' },
  { to: '/refund-policy', label: 'Refunds' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-mist bg-night text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl">eBookSphere</p>
            <p className="mt-1 max-w-sm text-sm text-paper/70">
              Semester organizers for engineering departments, ready to open in one place.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-paper/75 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-1 border-t border-white/10 pt-4 text-sm text-paper/60 sm:flex-row sm:justify-between">
          <p>&copy; 2024 eBookSphere. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a
              className="text-paper underline-offset-4 hover:underline"
              href="https://www.linkedin.com/in/chandan-kumar-saw-031845220?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            >
              Chandan Shah
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
