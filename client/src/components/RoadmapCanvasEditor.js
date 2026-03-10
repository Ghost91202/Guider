import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  FiPlus, FiTrash2, FiEdit2, FiZoomIn, FiZoomOut, FiMove, FiDownload,
  FiShare2, FiX, FiCheck, FiDollarSign, FiAlignCenter, FiGrid, FiSave
} from 'react-icons/fi';
import '../styles/RoadmapCanvasEditor.css';

function RoadmapCanvasEditor({ roadmapId, nodes: initialNodes, connections: initialConnections, onNodesChange, onConnectionsChange, readOnly = false }) {
  // Canvas state
  const canvasRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [nodes, setNodes] = useState(initialNodes || []);
  const [connections, setConnections] = useState(initialConnections || []);

  // Interaction state
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [draggingNode, setDraggingNode] = useState(null);
  const [draggingOffset, setDraggingOffset] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [creatingConnection, setCreatingConnection] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);

  // Scale and align
  const [gridSnap, setGridSnap] = useState(true);
  const gridSize = 20;

  // Update nodes when props change
  useEffect(() => {
    if (initialNodes && initialNodes.length > 0) {
      setNodes(initialNodes);
    }
  }, [initialNodes]);

  // Update connections when props change
  useEffect(() => {
    if (initialConnections && initialConnections.length > 0) {
      setConnections(initialConnections);
    }
  }, [initialConnections]);

  // Handle zoom in/out
  const handleZoom = useCallback((direction) => {
    const newZoom = direction === 'in'
      ? Math.min(zoom + 0.1, 3)
      : Math.max(zoom - 0.1, 0.5);
    setZoom(newZoom);
  }, [zoom]);

  // Handle pan with mouse
  const handleCanvasMouseDown = (e) => {
    if (e.button === 2 || (e.button === 0 && e.metaKey)) { // Right click or cmd+click
      setPanning(true);
      setPanStart({ x: e.clientX - panX, y: e.clientY - panY });
    }
  };

  const handleCanvasMouseMove = (e) => {
    if (panning) {
      setPanX(e.clientX - panStart.x);
      setPanY(e.clientY - panStart.y);
    }

    // Update dragging node position
    if (draggingNode) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - panX) / zoom;
      const y = (e.clientY - rect.top - panY) / zoom;

      let snappedX = gridSnap ? Math.round(x / gridSize) * gridSize : x;
      let snappedY = gridSnap ? Math.round(y / gridSize) * gridSize : y;

      const updatedNodes = nodes.map(n =>
        n.nodeId === draggingNode
          ? { ...n, positionX: snappedX, positionY: snappedY }
          : n
      );
      setNodes(updatedNodes);
      onNodesChange && onNodesChange(updatedNodes);
    }
  };

  const handleCanvasMouseUp = (e) => {
    setPanning(false);
    setDraggingNode(null);
  };

  // Handle node interaction
  const handleNodeMouseDown = (e, nodeId) => {
    if (e.button === 0) {
      e.stopPropagation();
      setSelectedNode(nodeId);
      setDraggingNode(nodeId);
    }
  };

  const handleNodeRightClick = (e, nodeId) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      nodeId,
      type: 'node'
    });
  };

  // Connection handling
  const handleCreateConnection = (fromNodeId) => {
    setCreatingConnection(fromNodeId);
  };

  const handleCompleteConnection = (toNodeId) => {
    if (creatingConnection && creatingConnection !== toNodeId) {
      const newConnection = {
        connectionId: `conn_${Date.now()}`,
        fromNodeId: creatingConnection,
        toNodeId,
        connectionType: 'prerequisite',
        strength: 3,
        curveType: 'curved',
        color: '#999999'
      };

      const updatedConnections = [...connections, newConnection];
      setConnections(updatedConnections);
      onConnectionsChange && onConnectionsChange(updatedConnections);
    }
    setCreatingConnection(null);
  };

  // Canvas rendering with SVG
  const renderCanvas = () => {
    return (
      <svg
        ref={canvasRef}
        className="roadmap-canvas"
        width="100%"
        height="100%"
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: '0 0',
          cursor: panning ? 'grabbing' : 'default'
        }}
      >
        {/* Grid background */}
        <defs>
          <pattern id="grid" width={gridSize} height={gridSize} patternUnits="userSpaceOnUse">
            <path d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`} fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Connections */}
        <g className="connections">
          {connections.map(conn => {
            const fromNode = nodes.find(n => n.nodeId === conn.fromNodeId);
            const toNode = nodes.find(n => n.nodeId === conn.toNodeId);

            if (!fromNode || !toNode) return null;

            const fromX = fromNode.positionX + fromNode.width / 2;
            const fromY = fromNode.positionY + fromNode.height / 2;
            const toX = toNode.positionX + toNode.width / 2;
            const toY = toNode.positionY + toNode.height / 2;

            const path = conn.curveType === 'curved'
              ? `M ${fromX} ${fromY} Q ${(fromX + toX) / 2} ${(fromY + toY) / 2 - 30} ${toX} ${toY}`
              : `M ${fromX} ${fromY} L ${toX} ${toY}`;

            return (
              <g key={conn.connectionId} className="connection-group">
                <path
                  d={path}
                  stroke={conn.color}
                  strokeWidth={conn.strokeWidth}
                  fill="none"
                  markerEnd="url(#arrowhead)"
                  style={{
                    opacity: selectedConnection === conn.connectionId ? 1 : 0.6,
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedConnection(conn.connectionId)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setContextMenu({
                      x: e.clientX,
                      y: e.clientY,
                      connectionId: conn.connectionId,
                      type: 'connection'
                    });
                  }}
                />
              </g>
            );
          })}

          {/* Creating connection preview */}
          {creatingConnection && selectedNode && (() => {
            const fromNode = nodes.find(n => n.nodeId === creatingConnection);
            if (!fromNode) return null;

            return (
              <line
                x1={fromNode.positionX + fromNode.width / 2}
                y1={fromNode.positionY + fromNode.height / 2}
                x2={fromNode.positionX + 100}
                y2={fromNode.positionY + 100}
                stroke="#0ea5e9"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            );
          })()}
        </g>

        {/* Nodes */}
        <g className="nodes">
          {nodes.map(node => (
            <g
              key={node.nodeId}
              className={`node ${selectedNode === node.nodeId ? 'selected' : ''}`}
              transform={`translate(${node.positionX}, ${node.positionY})`}
            >
              {/* Node background */}
              <rect
                width={node.width}
                height={node.height}
                rx="8"
                fill={node.color || '#ffffff'}
                stroke={selectedNode === node.nodeId ? '#0ea5e9' : node.borderColor || '#000000'}
                strokeWidth={selectedNode === node.nodeId ? '2' : '1'}
                onMouseDown={(e) => handleNodeMouseDown(e, node.nodeId)}
                onMouseUp={() => setDraggingNode(null)}
                onContextMenu={(e) => handleNodeRightClick(e, node.nodeId)}
                style={{ cursor: 'move' }}
              />

              {/* Difficulty indicator */}
              <circle
                cx={node.width - 12}
                cy="12"
                r="6"
                fill={getDifficultyColor(node.difficulty)}
                style={{ opacity: 0.8 }}
              />

              {/* Node content */}
              <foreignObject x="8" y="8" width={node.width - 16} height={node.height - 16}>
                <div className="node-content">
                  <div className="node-title">{node.title}</div>
                  <div className="node-time">{node.estimatedHours}h</div>
                </div>
              </foreignObject>

              {/* Connection ports */}
              {!readOnly && (
                <>
                  {/* Output port */}
                  <circle
                    cx={node.width / 2}
                    cy={node.height}
                    r="4"
                    fill="#0ea5e9"
                    style={{ cursor: 'crosshair' }}
                    onMouseDown={() => handleCreateConnection(node.nodeId)}
                  />
                  {/* Input port */}
                  <circle
                    cx={node.width / 2}
                    cy="0"
                    r="4"
                    fill="#10b981"
                    style={{ cursor: 'crosshair' }}
                    onMouseUp={() => handleCompleteConnection(node.nodeId)}
                  />
                </>
              )}
            </g>
          ))}
        </g>

        {/* Arrow marker definition */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#999999" />
          </marker>
        </defs>
      </svg>
    );
  };

  return (
    <div className="roadmap-canvas-editor">
      {/* Toolbar */}
      <div className="canvas-toolbar">
        <div className="toolbar-group">
          <button onClick={() => handleZoom('in')} title="Zoom In" className="toolbar-btn">
            <FiZoomIn /> +
          </button>
          <button onClick={() => handleZoom('out')} title="Zoom Out" className="toolbar-btn">
            <FiZoomOut /> −
          </button>
          <span className="zoom-indicator">{Math.round(zoom * 100)}%</span>
        </div>

        <div className="toolbar-group">
          <button
            onClick={() => setGridSnap(!gridSnap)}
            title="Toggle Grid Snap"
            className={`toolbar-btn ${gridSnap ? 'active' : ''}`}
          >
            <FiGrid />
          </button>
        </div>

        {!readOnly && (
          <div className="toolbar-group">
            <button className="toolbar-btn primary" title="Save Changes">
              <FiSave /> Save
            </button>
          </div>
        )}
      </div>

      {/* Canvas */}
      {renderCanvas()}

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          type={contextMenu.type}
          onDelete={() => {
            if (contextMenu.type === 'node') {
              setNodes(nodes.filter(n => n.nodeId !== contextMenu.nodeId));
              setConnections(connections.filter(c =>
                c.fromNodeId !== contextMenu.nodeId && c.toNodeId !== contextMenu.nodeId
              ));
            } else if (contextMenu.type === 'connection') {
              setConnections(connections.filter(c => c.connectionId !== contextMenu.connectionId));
            }
            setContextMenu(null);
          }}
          onEdit={() => {
            if (contextMenu.type === 'node') {
              setSelectedNode(contextMenu.nodeId);
            }
            setContextMenu(null);
          }}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  );
}

function ContextMenu({ x, y, type, onDelete, onEdit, onClose }) {
  useEffect(() => {
    const handleClick = () => onClose();
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [onClose]);

  return (
    <div className="context-menu" style={{ top: y, left: x }}>
      <button className="context-menu-item" onClick={onEdit}>
        <FiEdit2 /> Edit
      </button>
      <button className="context-menu-item delete" onClick={onDelete}>
        <FiTrash2 /> Delete
      </button>
    </div>
  );
}

function getDifficultyColor(difficulty) {
  const colors = {
    beginner: '#10b981',
    intermediate: '#f59e0b',
    advanced: '#ef4444',
    expert: '#8b5cf6'
  };
  return colors[difficulty] || '#gray-400';
}

export default RoadmapCanvasEditor;
