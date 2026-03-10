import React, { useState } from 'react';
import './CodingEditor.css';
import TestResults from './TestResults';

const CodingEditor = ({ problem, onSubmit, submitting, testResults }) => {
  const [code, setCode] = useState('// Write your solution here\n');
  const [language, setLanguage] = useState('JavaScript');
  const [activeTab, setActiveTab] = useState('description');
  const [showHints, setShowHints] = useState(false);
  const [expandedExample, setExpandedExample] = useState(0);
  const [resizeMode, setResizeMode] = useState(false);
  const [dividerPos, setDividerPos] = useState(50);

  const languages = ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'TypeScript'];

  const handleMouseDown = () => {
    setResizeMode(true);
  };

  const handleMouseUp = () => {
    setResizeMode(false);
  };

  const handleMouseMove = (e) => {
    if (!resizeMode) return;
    const container = document.querySelector('.editor-container');
    if (!container) return;

    const newPos = (e.clientX / container.clientWidth) * 100;
    if (newPos > 30 && newPos < 70) {
      setDividerPos(newPos);
    }
  };

  const handleSubmit = () => {
    onSubmit(code, language);
  };

  const handleRun = () => {
    // Run code against visible test cases
    onSubmit(code, language);
  };

  const codeTemplates = {
    JavaScript: 'function solution(nums) {\n  // Write your logic here\n  return result;\n}',
    Python: 'def solution(nums):\n    # Write your logic here\n    return result',
    Java: 'class Solution {\n    public int[] solution(int[] nums) {\n        // Write your logic here\n        return result;\n    }\n}',
    'C++': '#include <vector>\nusing namespace std;\nvector<int> solution(vector<int>& nums) {\n    // Write your logic here\n    return result;\n}',
    Go: 'func solution(nums []int) []int {\n    // Write your logic here\n    return result\n}',
    TypeScript: 'function solution(nums: number[]): number[] {\n    // Write your logic here\n    return result;\n}'
  };

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(codeTemplates[newLang] || '');
  };

  if (!problem) {
    return (
      <div className="editor-container">
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <p>Select a problem to start coding</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="editor-container"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ userSelect: resizeMode ? 'none' : 'auto' }}
    >
      {/* Problem Description Panel */}
      <div className="problem-panel" style={{ width: `${dividerPos}%` }}>
        <div className="panel-tabs">
          <button
            className={`panel-tab ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            className={`panel-tab ${activeTab === 'examples' ? 'active' : ''}`}
            onClick={() => setActiveTab('examples')}
          >
            Examples
          </button>
          <button
            className={`panel-tab ${activeTab === 'discussion' ? 'active' : ''}`}
            onClick={() => setActiveTab('discussion')}
          >
            Discussion
          </button>
        </div>

        <div className="panel-content">
          {activeTab === 'description' && (
            <div className="description-content">
              <h2>{problem.title}</h2>

              <div className="metadata-section">
                <span className="difficulty-badge" style={{
                  backgroundColor: problem.difficulty === 'Hard' ? '#ef4444' :
                                   problem.difficulty === 'Medium' ? '#f59e0b' : '#10b981'
                }}>
                  {problem.difficulty}
                </span>
                <span className="category-badge">{problem.category}</span>
              </div>

              <div className="description-section">
                <h3>Description</h3>
                <p>{problem.description}</p>
              </div>

              <div className="constraints-section">
                <h3>Constraints</h3>
                <ul>
                  {problem.constraints?.map((constraint, idx) => (
                    <li key={idx}>{constraint}</li>
                  ))}
                </ul>
              </div>

              {problem.hints && problem.hints.length > 0 && (
                <div className="hints-section">
                  <button
                    className="hints-toggle"
                    onClick={() => setShowHints(!showHints)}
                  >
                    {showHints ? '▼ Hide Hints' : '▶ Show Hints'}
                  </button>
                  {showHints && (
                    <div className="hints-list">
                      {problem.hints.map((hint, idx) => (
                        <div key={idx} className="hint">
                          <strong>Hint {idx + 1}:</strong> {hint}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'examples' && (
            <div className="examples-content">
              <h3>Examples</h3>
              {problem.examples?.map((example, idx) => (
                <div key={idx} className="example-item">
                  <button
                    className="example-header"
                    onClick={() => setExpandedExample(expandedExample === idx ? -1 : idx)}
                  >
                    Example {idx + 1}
                    <span>{expandedExample === idx ? '▼' : '▶'}</span>
                  </button>
                  {expandedExample === idx && (
                    <div className="example-details">
                      <div className="example-section">
                        <strong>Input:</strong>
                        <code>{example.input}</code>
                      </div>
                      <div className="example-section">
                        <strong>Output:</strong>
                        <code>{example.output}</code>
                      </div>
                      {example.explanation && (
                        <div className="example-section">
                          <strong>Explanation:</strong>
                          <p>{example.explanation}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'discussion' && (
            <div className="discussion-content">
              <h3>Community Discussions</h3>
              <p className="coming-soon">💬 Discussion section coming soon!</p>
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div
        className="divider"
        onMouseDown={handleMouseDown}
        style={{ cursor: resizeMode ? 'col-resize' : 'default' }}
      />

      {/* Code Editor Panel */}
      <div className="editor-panel" style={{ width: `${100 - dividerPos}%` }}>
        <div className="editor-header">
          <div className="language-selector">
            {languages.map(lang => (
              <button
                key={lang}
                className={`lang-btn ${language === lang ? 'active' : ''}`}
                onClick={() => handleLanguageChange(lang)}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="editor-actions">
            <button
              className="run-btn"
              onClick={handleRun}
              disabled={submitting}
            >
              ▶️ Run Code
            </button>
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : '✅ Submit'}
            </button>
          </div>
        </div>

        <div className="code-editor">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="code-textarea"
            placeholder="Write your solution here..."
            spellCheck="false"
          />
          <pre className="code-line-numbers">
            {code.split('\n').map((_, i) => i + 1).join('\n')}
          </pre>
        </div>

        {testResults && (
          <div className="test-results-panel">
            <TestResults results={testResults} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CodingEditor;
