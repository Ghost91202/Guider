// @ts-nocheck
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import MockInterviewUI from '../components/MockInterviewUI';

export default function AIMockInterviewWrapper() {
  const { user } = useOutletContext() || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Mock Interview</h1>
        <p className="text-slate-600">Practice with AI-powered mock interviews and get real-time feedback</p>
      </div>
      <MockInterviewUI />
    </div>
  );
}
