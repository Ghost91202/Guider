// @ts-nocheck
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import RoadmapGenerator from '../components/RoadmapGenerator';

export default function AIRoadmapGeneratorWrapper() {
  const { user } = useOutletContext() || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Roadmap Generator</h1>
        <p className="text-slate-600">Generate personalized learning roadmaps with AI assistance</p>
      </div>
      <RoadmapGenerator />
    </div>
  );
}
