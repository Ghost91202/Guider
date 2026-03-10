import React from 'react';
import './TestResults.css';

const TestResults = ({ results }) => {
  if (!results) return null;

  const {
    success,
    testResults = [],
    totalTests = 0,
    passedTests = 0,
    runtime = 0,
    memory = 0,
    pointsEarned = 0,
    message = '',
    error = ''
  } = results;

  return (
    <div className={`test-results ${success ? 'success' : 'failed'}`}>
      <div className="results-header">
        <h3>{message || (success ? '✅ All Tests Passed!' : error ? '❌ Error' : '❌ Some Tests Failed')}</h3>
        {error && <span className="error-message">{error}</span>}
      </div>

      <div className="results-stats">
        <div className="stat">
          <span className="label">Tests Passed</span>
          <span className="value">{passedTests}/{totalTests || 0}</span>
        </div>
        <div className="stat">
          <span className="label">Runtime</span>
          <span className="value">{runtime || 0}ms</span>
        </div>
        <div className="stat">
          <span className="label">Memory</span>
          <span className="value">{memory || 0}MB</span>
        </div>
        <div className="stat">
          <span className="label">Points</span>
          <span className="value">{pointsEarned || 0}</span>
        </div>
      </div>

      {testResults && testResults.length > 0 && (
        <div className="results-details">
          <h4>Test Case Results</h4>
          <div className="test-cases">
            {testResults.map((result, idx) => (
              <div key={idx} className={`test-case ${result.passed ? 'passed' : 'failed'}`}>
                <div className="test-header">
                  <span className="test-status">{result.passed ? '✓' : '✗'} Test Case {idx + 1}</span>
                  <span className="test-runtime">{result.runtime || 0}ms</span>
                </div>

                {!result.passed && (
                  <div className="test-details">
                    {result.error && (
                      <div className="error">
                        <strong>Error:</strong> {result.error}
                      </div>
                    )}

                    <div className="test-io">
                      <div className="io-section">
                        <strong>Input:</strong>
                        <code>{result.input || 'N/A'}</code>
                      </div>
                      <div className="io-section">
                        <strong>Expected Output:</strong>
                        <code>{result.expectedOutput || 'N/A'}</code>
                      </div>
                      <div className="io-section">
                        <strong>Your Output:</strong>
                        <code className="incorrect">{result.actualOutput || 'No output'}</code>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TestResults;
