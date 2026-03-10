import React from 'react';

export default function MainContainer({ children }) {
  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12">
      {children}
    </main>
  );
}
