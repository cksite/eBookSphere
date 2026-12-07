import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import departmentsData from '../data/departments.json';
import Joingroup from './alert/Joingroup';
import Ads from './alert/AdAlert';

const blurbs = {
  CSE: 'Computer Science and Engineering',
  IT: 'Information Technology',
  CSBS: 'Computer Science and Business Systems',
  CSDS: 'Computer Science and Data Science',
  AIML: 'Artificial Intelligence and Machine Learning',
  ECE: 'Electronics and Communication',
  Electrical: 'Electrical Engineering',
  Mechanical: 'Mechanical Engineering',
  Civil: 'Civil Engineering',
  'Food Technology': 'Food Technology',
  Biotechnology: 'Biotechnology',
  'Chemical Engineering': 'Chemical Engineering',
  'Aerospace Engineering': 'Aerospace Engineering',
  'Automobile Engineering': 'Automobile Engineering',
};

const Home = () => {
  const [query, setQuery] = useState('');
  const departments = Object.keys(departmentsData);
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return departments;
    return departments.filter((dept) => {
      const blurb = blurbs[dept] || '';
      return dept.toLowerCase().includes(needle) || blurb.toLowerCase().includes(needle);
    });
  }, [departments, query]);

  return (
    <div>
      <Joingroup />
      <Ads />

      <section className="relative overflow-hidden bg-night text-paper">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-clay/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-40 w-40 rounded-full bg-pine/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay">Study organizers</p>
            <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-tight sm:text-6xl">
              Every semester, sorted by department.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-paper/75">
              Pick a branch, open the semester you need, and get the organizer. Fourteen departments, eight semesters each.
            </p>
          </div>
          <div className="self-end rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <p className="text-sm text-paper/70">Browse departments</p>
            <p className="mt-1 font-display text-4xl">{departments.length}</p>
            <label className="mt-4 block text-sm text-paper/70" htmlFor="dept-search">
              Search
            </label>
            <input
              id="dept-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="CSE, Civil, Aerospace…"
              className="mt-2 w-full rounded-2xl border border-white/15 bg-night px-4 py-3 text-paper outline-none ring-clay placeholder:text-paper/40 focus:ring-2"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl text-night">Departments</h2>
          <p className="text-sm text-stone-500">{visible.length} shown</p>
        </div>

        {visible.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center text-stone-500">
            No department matches “{query}”.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((dept) => (
              <article key={dept} className="group overflow-hidden rounded-3xl border border-mist bg-white shadow-card">
                <div className="relative h-36 overflow-hidden bg-mist">
                  <img
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    src={`/assets/branch/${dept.toLowerCase()}.jpg`}
                    alt=""
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-night">
                    {dept}
                  </span>
                </div>
                <div className="flex flex-col gap-4 p-5">
                  <div>
                    <h3 className="font-display text-2xl text-night">{blurbs[dept] || dept}</h3>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      Eight semester organizers for {dept}.
                    </p>
                  </div>
                  <Link
                    to={`/department/${encodeURIComponent(dept)}`}
                    className="inline-flex w-fit items-center rounded-full bg-night px-4 py-2 text-sm font-semibold text-paper transition hover:bg-clay"
                  >
                    Open organizers
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
