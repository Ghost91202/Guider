import React, { useState, useEffect } from 'react';
import { FiBookOpen, FiCheckCircle, FiClock, FiRefreshCw } from 'react-icons/fi';
import learningAPI from '../services/learningAPI';

function StudyPlanWrapper() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudyPlan();
  }, []);

  const fetchStudyPlan = async () => {
    try {
      setLoading(true);
      const res = await learningAPI.getStudyPlan();
      setPlan(res.studyPlan || res.plan);
      setError('');
    } catch (err) {
      setError('Failed to load study plan');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generatePlan = async () => {
    try {
      setLoading(true);
      const jobRole = 'Backend Developer';
      const res = await learningAPI.generateStudyPlan(jobRole, 12);
      setPlan(res.studyPlan || res.plan);
      setError('');
    } catch (err) {
      setError('Failed to generate study plan');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const completeTask = async (taskId) => {
    try {
      if (!plan) return;
      const updatedTasks = plan.tasks.map(t =>
        t.taskId === taskId ? { ...t, completed: true, completedDate: new Date() } : t
      );
      const completedCount = updatedTasks.filter(t => t.completed).length;
      const completionPercentage = Math.round((completedCount / updatedTasks.length) * 100);

      setPlan({
        ...plan,
        tasks: updatedTasks,
        completionPercentage
      });
    } catch (err) {
      console.error('Error completing task:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your study plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {!plan ? (
        <div className="bg-white rounded-lg shadow border border-slate-200 p-8 text-center">
          <FiBookOpen className="w-16 h-16 mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">No Study Plan Yet</h3>
          <p className="text-slate-600 mb-6">Generate a personalized study plan to get started</p>
          <button
            onClick={generatePlan}
            className="bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 flex items-center gap-2 mx-auto"
          >
            <FiRefreshCw /> Generate Study Plan
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-6">
            <FiBookOpen size={28} />
            Your {plan.jobRole} Study Plan
          </h2>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Overall Progress</span>
              <span className="text-sm font-bold text-cyan-600">{plan.completionPercentage || 0}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-cyan-600 transition-all"
                style={{ width: `${plan.completionPercentage || 0}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-6">
            {plan.tasks && plan.tasks.map((task) => (
              <div key={task.taskId} className="border-b pb-6 last:border-b-0">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900">{task.name}</h3>
                  <button
                    onClick={() => completeTask(task.taskId)}
                    className={`px-3 py-1 rounded text-sm ${
                      task.completed
                        ? 'bg-green-100 text-green-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {task.completed ? '✓ Completed' : 'Mark Done'}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  {task.completed && <FiCheckCircle className="text-green-600" size={16} />}
                  <span>{task.completed ? 'Completed' : 'In Progress'}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-cyan-50 rounded-lg">
            <p className="text-sm text-slate-700">
              <strong>Completion Date:</strong> {plan.endDate ? new Date(plan.endDate).toLocaleDateString() : 'N/A'}
            </p>
            <p className="text-sm text-slate-700 mt-2">
              <strong>Duration:</strong> {plan.duration} weeks
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudyPlanWrapper;
