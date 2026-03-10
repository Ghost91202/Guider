// @ts-nocheck
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import StudyPlanGenerator from '../components/StudyPlanGenerator';

export default function AIStudyPlanWrapper() {
  const { user } = useOutletContext() || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Study Plan Generator</h1>
        <p className="text-slate-600">Create customized study plans tailored to your goals</p>
      </div>
      <StudyPlanGenerator />
    </div>
  );
}
