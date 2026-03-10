import React from 'react';

export default function Badge({ type = 'default', children }) {
  const base = 'px-3 py-1 rounded-full text-xs font-medium';
  const variants = {
    default: `${base} bg-background text-primary border border-border`,
    remote: `${base} bg-[#E0E7FF] text-primary`,
    fulltime: `${base} bg-[#D1FAE5] text-success`,
    new: `${base} bg-[#FDE68A] text-warning`,
  };
  return <span className={variants[type]}>{children}</span>;
}
