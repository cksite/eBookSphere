import React from 'react';

function Button({ name }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a84b1c]">
      {name}
    </span>
  );
}

export default Button;
