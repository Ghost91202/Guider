import React, { useRef, useState, useEffect } from 'react';

const DrawingCanvas = ({
  width = 800,
  height = 600,
  onSave,
  onClose,
  strokeColor = '#ffffff',
  strokeWidth = 2,
}) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [context, setContext] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(0, 0, width, height);
    setContext(ctx);

    // Save initial state
    setHistory([canvas.toDataURL()]);
  }, [width, height]);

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
      context.clearRect(0, 0, width, height);
      context.drawImage(img, 0, 0);
    };
  };

  const clear = () => {
    if (!context) return;
    context.fillStyle = '#1f2937';
    context.fillRect(0, 0, width, height);
    setHistory([canvasRef.current.toDataURL()]);
  };

  const save = () => {
    if (onSave) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      onSave(dataUrl);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-900 border-2 border-gray-700 rounded-lg shadow-2xl p-4 max-w-2xl w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-lg">Drawing Canvas</h2>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Stroke Color:</span>
            <input
              type="color"
              value={strokeColor}
              onChange={(e) => {}}
              className="w-8 h-8 cursor-pointer"
            />
            <span>Stroke Width:</span>
            <input
              type="range"
              min="1"
              max="20"
              value={strokeWidth}
              onChange={(e) => {}}
              className="w-24"
            />
          </div>
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="w-full border border-gray-700 bg-gray-800 cursor-crosshair rounded mb-4"
        />

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={undo}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded transition-colors text-sm"
            >
              ↶ Undo
            </button>
            <button
              onClick={clear}
              className="px-4 py-2 bg-red-900 hover:bg-red-800 text-white rounded transition-colors text-sm"
            >
              🗑 Clear
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={save}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors font-semibold"
            >
              Save Drawing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawingCanvas;
