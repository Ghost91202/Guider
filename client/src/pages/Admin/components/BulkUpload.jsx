import React, { useState } from 'react';
import './BulkUpload.css';

const BulkUpload = () => {
  const [file, setFile] = useState(null);
  const [dataType, setDataType] = useState('problems');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      const ext = selectedFile.name.split('.').pop().toLowerCase();
      if (!['json', 'csv'].includes(ext)) {
        setError('Please upload a JSON or CSV file');
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file || !dataType) {
      setError('Please select a file and data type');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const formData = new FormData();
      formData.append('dataType', dataType);
      formData.append('file', file);

      const response = await fetch('http://localhost:5000/api/admin/bulk-upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        if (data.errors) {
          setResult({ errors: data.errors, validCount: data.validCount });
        }
        return;
      }

      setResult(data);
      setFile(null);
      setError(null);
      setLoading(false);
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to upload file');
      setLoading(false);
    }
  };

  const downloadTemplate = async (type, format = 'json') => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(
        `http://localhost:5000/api/admin/bulk-upload/template/${type}?format=${format}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `template-${type}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError('Failed to download template');
    }
  };

  return (
    <div className="bulk-upload-container">
      <h2>Bulk Data Upload</h2>

      <div className="bulk-upload-content">
        {/* Instructions */}
        <div className="upload-instructions">
          <h3>📋 Instructions</h3>
          <ul>
            <li>Upload JSON or CSV files to bulk import data</li>
            <li>Each file can contain multiple records</li>
            <li>Invalid records will be reported but won't stop the import</li>
            <li>Download templates below for correct format</li>
          </ul>
        </div>

        {/* Upload Form */}
        <div className="upload-form-card">
          <h3>Upload File</h3>
          <form onSubmit={handleUpload} className="upload-form">
            <div className="form-group">
              <label>Data Type *</label>
              <select
                value={dataType}
                onChange={(e) => setDataType(e.target.value)}
                required
              >
                <option value="problems">Coding Problems</option>
                <option value="questions">Interview Questions</option>
                <option value="content">Learning Content</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select File (JSON or CSV) *</label>
              <div className="file-input-wrapper">
                <input
                  type="file"
                  accept=".json,.csv"
                  onChange={handleFileChange}
                  required
                  id="file-input"
                />
                <label htmlFor="file-input" className="file-input-label">
                  {file ? `✓ ${file.name}` : '📁 Click to select or drag & drop'}
                </label>
              </div>
            </div>

            <button type="submit" className="btn-upload" disabled={loading}>
              {loading ? 'Uploading...' : 'Upload & Import'}
            </button>
          </form>
        </div>

        {/* Templates */}
        <div className="templates-card">
          <h3>📥 Download Templates</h3>
          <div className="templates-grid">
            <div className="template-option">
              <h4>Coding Problems</h4>
              <div className="template-buttons">
                <button
                  onClick={() => downloadTemplate('problems', 'json')}
                  className="btn-template"
                >
                  JSON
                </button>
                <button
                  onClick={() => downloadTemplate('problems', 'csv')}
                  className="btn-template"
                >
                  CSV
                </button>
              </div>
            </div>

            <div className="template-option">
              <h4>Interview Questions</h4>
              <div className="template-buttons">
                <button
                  onClick={() => downloadTemplate('questions', 'json')}
                  className="btn-template"
                >
                  JSON
                </button>
                <button
                  onClick={() => downloadTemplate('questions', 'csv')}
                  className="btn-template"
                >
                  CSV
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className={`result-card ${result.errors && result.errors.length > 0 ? 'has-errors' : 'success'}`}>
            <h3>📊 Upload Results</h3>
            {result.summary && (
              <div className="result-summary">
                <div className="result-stat">
                  <span className="stat-label">Inserted:</span>
                  <span className="stat-value inserted">{result.summary.insertedCount}</span>
                </div>
                <div className="result-stat">
                  <span className="stat-label">Failed:</span>
                  <span className="stat-value failed">{result.summary.errorCount}</span>
                </div>
                <div className="result-stat">
                  <span className="stat-label">Total:</span>
                  <span className="stat-value total">{result.summary.totalCount}</span>
                </div>
              </div>
            )}

            {result.errors && result.errors.length > 0 && (
              <div className="result-errors">
                <h4>❌ Errors ({result.errors.length})</h4>
                <ul>
                  {result.errors.slice(0, 10).map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                  {result.errors.length > 10 && (
                    <li>+ {result.errors.length - 10} more errors</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error-card">
            <h3>❌ Error</h3>
            <p>{error}</p>
            <button onClick={() => setError(null)} className="btn-close">
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkUpload;
