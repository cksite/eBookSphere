import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night/95 text-paper backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <img src="/assets/logom.jpg" alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-clay/70" />
          <span className="font-display text-xl font-semibold tracking-tight">eBookSphere</span>
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-4 flex-col gap-1">
            <span className={`h-0.5 bg-paper transition ${isOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
            <span className={`h-0.5 bg-paper transition ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-paper transition ${isOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
          </span>
        </button>

        <nav className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-4 top-16 flex-col gap-1 rounded-2xl border border-white/10 bg-night p-3 shadow-card md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-paper text-night' : 'text-paper/80 hover:bg-white/10 hover:text-paper'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
