import React from 'react';
import { Card, Badge, Button } from '../design-system';

export default function JobCard({ job, onSave, onApply }) {
  return (
    <Card className="p-6 flex flex-col gap-4 hover:shadow-card transition-shadow duration-150">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold text-secondary font-heading mb-1">{job.title}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted font-medium">{job.company?.name || job.company}</span>
            {job.isRemote && <Badge type="remote">Remote</Badge>}
            {job.isNew && <Badge type="new">New</Badge>}
          </div>
        </div>
        <Button variant="outline" onClick={() => onSave(job._id)}>
          {job.isSaved ? 'Saved' : 'Save'}
        </Button>
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-muted">
        <span>{job.location}</span>
        <span>{job.salary}</span>
        <span>{job.jobType}</span>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {job.skills && job.skills.split(',').slice(0, 4).map((skill, idx) => (
          <Badge key={idx} type="default">{skill.trim()}</Badge>
        ))}
      </div>
      <div className="flex gap-3 mt-4">
        <Button variant="primary" onClick={() => onApply(job._id)} className="flex-1">Apply</Button>
        <Button variant="secondary" className="flex-1" as="a" href={`/job/${job._id}`}>Details</Button>
      </div>
    </Card>
  );
}
