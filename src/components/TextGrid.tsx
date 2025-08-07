'use client';

import React from 'react';

const items = [
  { title: 'Email', text: 'Example@gmail.com' },
  { title: 'Timings', text: 'Mon-fri' },
];

const TextGrid = () => {
  const columns = 2; // change this if you update grid-cols
  const totalItems = items.length;
  const rows = Math.ceil(totalItems / columns);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-2">
        {items.map((item, idx) => {
          const col = (idx + 1) % columns === 0; // last column
          const row = Math.floor(idx / columns);
          const isLastCol = col;
          const isLastRow = row === rows - 1;

          const borderClasses = [];

          if (!isLastCol) borderClasses.push('border-r-[4px]');
          if (!isLastRow) borderClasses.push('border-b-[4px]');

          return (
            <div
              key={idx}
              className={`p-6 border-black flex flex-col items-center justify-center gap-4 text-center ${borderClasses.join(
                ' '
              )}`}
            >
              <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TextGrid;