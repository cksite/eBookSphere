import React from 'react';
import { Link, useParams } from 'react-router-dom';
import departmentsData from '../data/departments.json';
import Uploadorganiser from './alert/Uploadorganiser';
import Price from './Price';

const Department = () => {
  const { deptName } = useParams();
  const department = departmentsData[deptName];

  if (!department) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h2 className="font-display text-4xl text-night">Department not found</h2>
        <p className="mt-3 text-stone-600">That branch is not in the catalog.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-night px-4 py-2 text-sm font-semibold text-paper">
          Back to departments
        </Link>
      </div>
    );
  }

  const semesters = Object.keys(department.semesters);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
      <Link to="/" className="text-sm font-medium text-clay hover:underline">
        All departments
      </Link>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Department</p>
          <h1 className="font-display text-4xl text-night sm:text-5xl">{deptName}</h1>
        </div>
        <p className="text-sm text-stone-500">{semesters.length} semesters</p>
      </div>

      <div className="mt-6">
        <Uploadorganiser />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {semesters.map((sem) => {
          const semesterLink = department.semesters[sem];
          const available = semesterLink && semesterLink.length > 0;

          return (
            <article key={sem} className="flex flex-col rounded-3xl border border-mist bg-white p-4 shadow-card">
              <img
                src={`/assets/${deptName.toLowerCase()}/${deptName.toLowerCase()}.jpg`}
                alt={`${deptName} semester ${sem} organizer`}
                className="mb-4 h-36 w-full rounded-2xl object-cover"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Organizer</p>
              <h2 className="font-display text-2xl text-night">Semester {sem}</h2>
              <div className="mt-auto pt-4">
                {available ? (
                  <>
                    <Price discountedPrice={0} originalPrice={199} discountPercentage={100} />
                    <a href={semesterLink} target="_blank" rel="noopener noreferrer">
                      <span className="inline-flex w-full items-center justify-center rounded-full bg-clay px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a84b1c]">
                        Buy now
                      </span>
                    </a>
                  </>
                ) : (
                  <span className="text-sm text-stone-500">Organizer not available</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Department;
