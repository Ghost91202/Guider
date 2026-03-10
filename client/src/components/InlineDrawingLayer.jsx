import React, { useRef, useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const InlineDrawingLayer = ({
  isActive,
  onSave,
  onCancel,
  strokeColor = '#ffffff',
  strokeWidth = 2,
  canvasWidth = 800,
  canvasHeight = 600,
}) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [context, setContext] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    // Set background to transparent for overlay
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setContext(ctx);

    // Save initial state
    setHistory([canvas.toDataURL()]);
  }, [isActive, canvasWidth, canvasHeight]);

  const startDrawing = (e) => {
    if (!context) return;
    setIsDrawing(true);

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    context.beginPath();
    context.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing || !context) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    context.strokeStyle = strokeColor;
    context.lineWidth = strokeWidth;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineTo(x, y);
    context.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (context) {
      context.closePath();
      // Save to history
      setHistory((prev) => [...prev, canvasRef.current.toDataURL()]);
    }
  };

  const undo = () => {
    if (history.length <= 1) return;

    const newHistory = history.slice(0, -1);
    setHistory(newHistory);

    const img = new Image();
    img.src = newHistory[newHistory.length - 1];
    img.onload = () => {
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(img, 0, 0);
    };
  };

  const clear = () => {
    if (!context) return;
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    setHistory([canvasRef.current.toDataURL()]);
  };

  const save = () => {
    if (onSave) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      onSave(dataUrl);
    }
  };

  if (!isActive) return null;

  return (
    <div className="absolute inset-0 bg-black bg-opacity-60 z-40 flex flex-col">
      {/* Header Controls */}
      <div className="bg-gray-900 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-white font-bold text-sm">✏️ Drawing Mode</h3>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Stroke:</span>
            <input
              type="color"
              value={strokeColor}
              disabled
              className="w-6 h-6 cursor-pointer"
            />
            <span className="ml-2">Width:</span>
            <span className="font-mono">{strokeWidth}px</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded transition-colors text-xs font-semibold"
            title="Undo (Ctrl+Z)"
          >
            ↶ Undo
          </button>
          <button
            onClick={clear}
            className="px-3 py-2 bg-red-900 hover:bg-red-800 text-white rounded transition-colors text-xs font-semibold"
            title="Clear"
          >
            🗑 Clear
          </button>
          <div className="w-px h-6 bg-gray-700"></div>
          <button
            onClick={save}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors text-xs font-semibold"
            title="Save and exit"
          >
            ✓ Done
          </button>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
            title="Cancel (Esc)"
          >
            <FiX size={18} />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 flex items-center justify-center p-4 bg-black bg-opacity-40">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="bg-gray-800 cursor-crosshair rounded-lg shadow-2xl border-2 border-gray-600"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        />
      </div>

      {/* Tip */}
      <div className="bg-gray-900 border-t border-gray-700 px-4 py-2 text-center text-xs text-gray-500">
        Click and drag to draw • Space to erase • Press ESC or click Done to finish
      </div>
    </div>
  );
};

export default InlineDrawingLayer;
