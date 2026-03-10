import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import WhiteboardSidebar from './WhiteboardSidebar';
import WhiteboardPropertiesPanel from './WhiteboardPropertiesPanel';
import MiroToolbar from './MiroToolbar';
import EditableNode from './EditableNode';
import EditableShapeNode from './EditableShapeNode';
import EditableStickyNote from './EditableStickyNote';
import { v4 as uuidv4 } from 'uuid';

const nodeTypes = {
  text: EditableNode,
  shape: EditableShapeNode,
  sticky: EditableStickyNote,
};

const WhiteboardContent = () => {
  const reactFlowWrapper = useRef(null);

  // State management
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [toolMode, setToolMode] = useState('select');
  const [shapeType, setShapeType] = useState('rectangle');
  const [editingNodeId, setEditingNodeId] = useState(null);

  // Load board on mount
  useEffect(() => {
    const savedData = localStorage.getItem('whiteboard_data');
    if (savedData) {
      try {
        const { nodes: savedNodes, edges: savedEdges } = JSON.parse(savedData);
        setNodes(savedNodes);
        setEdges(savedEdges);
      } catch (e) {
        console.error('Error loading whiteboard:', e);
      }
    }
  }, []);

  // Auto-save board
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('whiteboard_data', JSON.stringify({ nodes, edges }));
    }, 1000);
    return () => clearTimeout(timer);
  }, [nodes, edges]);

  // Handle node selection
  const handleNodeClick = useCallback((event, node) => {
    event.stopPropagation();
    setSelectedNodeId(node.id);
    setEditingNodeId(null);
  }, []);

  // Handle double click for editing
  const handleNodeDoubleClick = useCallback((event, node) => {
    event.stopPropagation();
    setSelectedNodeId(node.id);
    setEditingNodeId(node.id);
  }, []);

  // Handle canvas click (deselect)
  const handleCanvasClick = useCallback(() => {
    if (toolMode === 'select') {
      setSelectedNodeId(null);
      setEditingNodeId(null);
    }
  }, [toolMode]);

  // Add new element
  const handleAddElement = useCallback((type, initialData = {}) => {
    const newNode = {
      id: uuidv4(),
      type,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: {
        label: `New ${type}`,
        ...initialData,
      },
    };

    setNodes((prevNodes) => [...prevNodes, newNode]);
    setSelectedNodeId(newNode.id);
  }, [setNodes]);

  // Add sticky note
  const handleAddSticky = useCallback(() => {
    handleAddElement('sticky', {
      content: 'New note',
      color: 'yellow',
      fontSize: 14,
    });
  }, [handleAddElement]);

  // Add text
  const handleAddText = useCallback(() => {
    handleAddElement('text', {
      text: 'Double-click to edit',
      fontSize: 16,
      fontFamily: 'Inter',
      fontWeight: 'normal',
      textColor: '#000000',
    });
  }, [handleAddElement]);

  // Add shape
  const handleAddShape = useCallback(() => {
    handleAddElement('shape', {
      shapeType,
      fillColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
      width: 120,
      height: 80,
    });
  }, [shapeType, handleAddElement]);

  // Update node
  const handleUpdateNode = useCallback((nodeId, updates) => {
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: { ...node.data, ...updates },
            }
            : node
      )
    );
  }, [setNodes]);

  // Delete node
  const handleDeleteNode = useCallback((nodeId) => {
    setNodes((prevNodes) => prevNodes.filter((n) => n.id !== nodeId));
    setEdges((prevEdges) =>
      prevEdges.filter((e) => e.source !== nodeId && e.target !== nodeId)
    );
    setSelectedNodeId(null);
    setEditingNodeId(null);
  }, [setNodes, setEdges]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setEditingNodeId(null);
        return;
      }

      if (editingNodeId) return; // Don't trigger shortcuts while editing text

      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId) {
          handleDeleteNode(selectedNodeId);
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        if (selectedNodeId) {
          e.preventDefault();
          const node = nodes.find((n) => n.id === selectedNodeId);
          if (node) {
            const newNode = {
              ...node,
              id: uuidv4(),
              position: {
                x: node.position.x + 20,
                y: node.position.y + 20,
              },
            };
            setNodes((prevNodes) => [...prevNodes, newNode]);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeId, editingNodeId, nodes, setNodes, handleDeleteNode]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black flex">
      {/* Left Sidebar - Tools */}
      <WhiteboardSidebar
        toolMode={toolMode}
        setToolMode={setToolMode}
        onAddText={handleAddText}
        onAddShape={handleAddShape}
        onAddSticky={handleAddSticky}
        shapeType={shapeType}
        setShapeType={setShapeType}
      />

      {/* Main Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <MiroToolbar onClear={() => {
          setNodes([]);
          setEdges([]);
        }} />

        {/* Canvas Area */}
        <div className="flex-1 relative overflow-hidden" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes.map((node) => ({
              ...node,
              selected: node.id === selectedNodeId,
              data: {
                ...node.data,
                isSelected: node.id === selectedNodeId,
                isEditing: editingNodeId === node.id,
                onUpdate: (updates) => handleUpdateNode(node.id, updates),
                onDelete: () => handleDeleteNode(node.id),
              },
            }))}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={(connection) =>
              setEdges((eds) => addEdge(connection, eds))
            }
            onNodeClick={handleNodeClick}
            onNodeDoubleClick={handleNodeDoubleClick}
            onPaneClick={handleCanvasClick}
            nodeTypes={nodeTypes}
            fitView
            minZoom={0.1}
            maxZoom={4}
          >
            <Background color="#333" gap={16} size={1} />
            <Controls />
            <MiniMap
              nodeColor={(n) => {
                if (n.type === 'sticky') return '#fbbf24';
                if (n.type === 'shape') return '#ef4444';
                if (n.type === 'text') return '#8b5cf6';
                return '#6b7280';
              }}
              style={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
              }}
            />
          </ReactFlow>
        </div>
      </div>

      {/* Right Sidebar - Properties */}
      {selectedNode && (
        <WhiteboardPropertiesPanel
          node={selectedNode}
          onUpdate={(updates) => handleUpdateNode(selectedNode.id, updates)}
          onDelete={() => handleDeleteNode(selectedNode.id)}
          isEditing={editingNodeId === selectedNode.id}
          onEditToggle={(isEditing) => {
            if (isEditing) {
              setEditingNodeId(selectedNode.id);
            } else {
              setEditingNodeId(null);
            }
          }}
        />
      )}
    </div>
  );
};

const Whiteboard = () => {
  return (
    <ReactFlowProvider>
      <WhiteboardContent />
    </ReactFlowProvider>
  );
};

export default Whiteboard;
