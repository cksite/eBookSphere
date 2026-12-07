import React from 'react';
import { Link } from 'react-router-dom';

const points = [
  {
    title: 'Explore books',
    body: 'Browse organizers and reading material arranged by engineering department.',
  },
  {
    title: 'Rate eBooks',
    body: 'Your feedback matters. Rate and review the eBooks you have read.',
  },
  {
    title: 'Ask questions',
    body: 'Have a question about a book, a semester, or an author? Ask anytime.',
  },
  {
    title: 'More eBooks',
    body: 'Discover more titles across the categories already on the site.',
  },
  {
    title: 'Download eBooks',
    body: 'Keep reading on your own device after you pick a semester organizer.',
  },
  {
    title: 'Access online',
    body: 'Open the catalog in the browser whenever you need the next semester.',
  },
];

const About = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">About</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl text-night sm:text-5xl">
        A quieter way to find the right organizer.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
        eBookSphere collects semester organizers and study material so students can move from a department to a download without hunting through scattered links.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((point) => (
          <article key={point.title} className="rounded-3xl border border-mist bg-white p-6 shadow-card">
            <h2 className="font-display text-2xl text-night">{point.title}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">{point.body}</p>
          </article>
        ))}
      </div>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-paper"
      >
        Browse departments
      </Link>
    </div>
  );
};

export default About;
