import React from 'react';

function Price({ discountedPrice, originalPrice, discountPercentage }) {
  return (
    <div className="mb-4 flex flex-wrap items-baseline gap-2">
      <span className="font-display text-3xl font-semibold text-night">₹{discountedPrice}</span>
      <span className="text-sm text-stone-400 line-through">₹{originalPrice}</span>
      <span className="rounded-full bg-pine/10 px-2 py-0.5 text-xs font-semibold text-pine">
        {discountPercentage}% off
      </span>
    </div>
  );
}

export default Price;
