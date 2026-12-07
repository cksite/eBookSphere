import React, { useEffect, useState } from 'react';

function AdAlert() {
  const offerEndTimeUTC = new Date('2025-06-16T03:05:10Z').getTime();
  const [isVisible, setIsVisible] = useState(offerEndTimeUTC - new Date().getTime() > 0);
  const [timeLeft, setTimeLeft] = useState(Math.max(offerEndTimeUTC - new Date().getTime(), 0));

  useEffect(() => {
    const calculateRemainingTime = () => {
      const timeRemaining = offerEndTimeUTC - new Date().getTime();
      if (timeRemaining <= 0) {
        setIsVisible(false);
        setTimeLeft(0);
      } else {
        setTimeLeft(timeRemaining);
      }
    };

    calculateRemainingTime();
    const interval = setInterval(calculateRemainingTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (milliseconds) => {
    const seconds = Math.floor((milliseconds / 1000) % 60);
    const minutes = Math.floor((milliseconds / 1000 / 60) % 60);
    const hours = Math.floor((milliseconds / (1000 * 60 * 60)) % 24);
    const days = Math.floor(milliseconds / (1000 * 60 * 60 * 24));
    return `${days}d ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  if (!isVisible) return null;

  return (
    <div className="border-b border-clay/20 bg-[#fff1e8] text-night">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold">Limited time offer</p>
          <p className="text-sm text-stone-700">50% off the next purchase. Ends in {formatTime(timeLeft)}.</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://example.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white"
          >
            Check it out
          </a>
          <button type="button" className="text-sm text-stone-500" onClick={() => setIsVisible(false)}>
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdAlert;
