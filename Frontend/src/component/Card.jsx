import React from 'react';

export function Card({ title, value }) {
  return (
    <div className="p-[2px] rounded-xl bg-gradient-to-br from-[#3f5efb] via-[#fc466b] to-[#3f5efb] z-50">
      <div className="bg-black bg-opacity-20 backdrop-blur rounded-xl p-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-3xl font-bold mt-2 text-white">{value}</p>
      </div>
    </div>
  );
}
