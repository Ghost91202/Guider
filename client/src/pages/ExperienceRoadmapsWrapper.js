// @ts-nocheck
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ExperienceRoadmap from '../components/ExperienceRoadmap';

export default function ExperienceRoadmapsWrapper() {
  const { user } = useOutletContext() || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Experience Roadmaps</h1>
        <p className="text-slate-600">Learn structured career paths based on your experience level</p>
      </div>
      <ExperienceRoadmap />
    </div>
  );
}
