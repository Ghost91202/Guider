import React, { useState, useEffect } from 'react';
import { healthCheck } from '../utils/api';

const ConnectionStatus = () => {
  const [status, setStatus] = useState('checking'); // 'checking', 'connected', 'disconnected'
  const [showDetails, setShowDetails] = useState(false);
  const [lastCheckTime, setLastCheckTime] = useState(0);

  useEffect(() => {
    const checkConnection = async () => {
      // Avoid redundant checks - only check if last check was more than 60 seconds ago
      const now = Date.now();
      if (lastCheckTime && now - lastCheckTime < 60000) {
        return;
      }

      try {
        const health = await healthCheck();
        setStatus(health.status === 'ok' ? 'connected' : 'disconnected');
        setLastCheckTime(now);
      } catch (error) {
        setStatus('disconnected');
        setLastCheckTime(now);
      }
    };

    // Initial check after short delay to avoid race conditions
    const initialCheckTimeout = setTimeout(checkConnection, 500);

    // Check every 60 seconds (not 30)
    const interval = setInterval(checkConnection, 60000);

    return () => {
      clearTimeout(initialCheckTimeout);
      clearInterval(interval);
    };
  }, [lastCheckTime]);

  const getStatusColor = () => {
    switch (status) {
      case 'connected':
        return 'bg-green-500';
      case 'disconnected':
        return 'bg-red-500';
      default:
        return 'bg-yellow-500';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected':
        return 'Connected';
      case 'disconnected':
        return 'Disconnected';
      default:
        return 'Checking...';
    }
  };

  // Only show if there's an issue
  if (status === 'connected') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white rounded-lg shadow-lg border p-3 max-w-sm">
        <div className="flex items-center space-x-2 mb-2">
          <div className={`w-3 h-3 rounded-full ${getStatusColor()}`}></div>
          <span className="text-sm font-medium text-slate-900">
            API Status: {getStatusText()}
          </span>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-slate-400 hover:text-slate-600"
          >
            {showDetails ? '▲' : '▼'}
          </button>
        </div>

        {showDetails && (
          <div className="text-xs text-slate-600 space-y-1">
            <p>• Server may be temporarily unavailable</p>
            <p>• Some features may not work properly</p>
            <p>• Please try refreshing the page</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 bg-cyan-600 text-white px-3 py-1 rounded text-xs hover:bg-cyan-700"
            >
              Refresh Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConnectionStatus;
