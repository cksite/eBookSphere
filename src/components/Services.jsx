import React from 'react';

const services = [
  {
    title: 'Udemy free courses',
    body: 'Discover free courses in programming, design, marketing, and more.',
    href: 'https://chat.whatsapp.com/HMBVXCYagpa5QoFpeIqgks',
    action: 'Connect now',
  },
  {
    title: 'Upload organizer',
    body: 'Share your organizer with other students.',
    href: 'https://forms.gle/vt5U54dQL7NMNRjc6',
    action: 'Upload now',
  },
  {
    title: 'E-book collection',
    body: 'Access educational e-books curated for coursework.',
  },
  {
    title: 'Study materials',
    body: 'Download study materials that sit alongside the organizers.',
  },
  {
    title: 'Personalized support',
    body: 'Get help with academic questions through the contact form.',
  },
  {
    title: 'Online tutorials',
    body: 'Join interactive tutorials when a new batch opens.',
  },
  {
    title: 'Resource sharing',
    body: 'Share useful notes and pick up what other students have posted.',
  },
  {
    title: 'Feedback',
    body: 'Tell us what to add next so the catalog stays useful.',
  },
];

const Services = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">Services</p>
      <h1 className="mt-2 font-display text-4xl text-night sm:text-5xl">What you can do here</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <article key={service.title} className="flex flex-col rounded-3xl border border-mist bg-white p-5 shadow-card">
            <h2 className="font-display text-2xl text-night">{service.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">{service.body}</p>
            {service.href && (
              <a
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white"
              >
                {service.action}
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default Services;
