import React from 'react';
import { Card } from '../design-system';

export default function StatsCard({ title, value, icon }) {
  return (
    <Card className="p-6 flex items-center gap-4">
      {icon && <div className="text-primary text-2xl">{icon}</div>}
      <div>
        <div className="text-sm text-muted font-medium mb-1">{title}</div>
        <div className="text-2xl font-bold text-secondary font-heading">{value}</div>
      </div>
    </Card>
  );
}
