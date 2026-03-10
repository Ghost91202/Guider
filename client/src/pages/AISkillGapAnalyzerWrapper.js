// @ts-nocheck
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import SkillGapAnalyzer from '../components/SkillGapAnalyzer';

export default function AISkillGapAnalyzerWrapper() {
  const { user } = useOutletContext() || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Skill Gap Analyzer</h1>
        <p className="text-slate-600">Identify skill gaps and get personalized recommendations to improve</p>
      </div>
      <SkillGapAnalyzer />
    </div>
  );
}
