import React from 'react';
import { Card, Button } from '../design-system';

export default function CompanyCard({ company }) {
  return (
    <Card className="p-6 flex flex-col gap-4 items-center hover:shadow-card transition-shadow duration-150">
      <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center text-3xl font-bold text-primary mb-2">
        {company.logo ? <img src={company.logo} alt={company.name} className="w-full h-full object-cover rounded-full" /> : company.name[0]}
      </div>
      <h3 className="text-lg font-bold text-secondary font-heading mb-1">{company.name}</h3>
      <div className="text-sm text-muted mb-2">{company.industry}</div>
      <div className="text-xs text-muted mb-4">{company.openJobs} open jobs</div>
      <Button variant="primary" as="a" href={`/company/${company._id}`}>View Profile</Button>
    </Card>
  );
}
