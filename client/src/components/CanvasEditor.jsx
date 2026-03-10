import React, { useCallback, useRef, useState, useEffect } from 'react';
import ReactFlow, {
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
  NodeTypes,
  Edge,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useCanvasStore } from '../store/canvasStore';
import RoadmapNode from './RoadmapNode';
import TextNode from './TextNode';
import StickyNode from './StickyNode';
import SkillNode from './SkillNode';
import ProjectNode from './ProjectNode';
import ShapeNode from './ShapeNode';
import FormattedTextNode from './FormattedTextNode';
import EnhancedShapeNode from './EnhancedShapeNode';
import EnhancedStickyNote from './EnhancedStickyNote';
import CanvasToolbar from './CanvasToolbar';
import NodePropertiesSidebar from './NodePropertiesSidebar';
import ElementContextMenu from './ElementContextMenu';
import { v4 as uuidv4 } from 'uuid';

const nodeTypes = {
  roadmap: RoadmapNode,
  text: TextNode,
  formattedText: FormattedTextNode,
  sticky: StickyNode,
  enhancedSticky: EnhancedStickyNote,
  skill: SkillNode,
  project: ProjectNode,
  shape: ShapeNode,
  enhancedShape: EnhancedShapeNode,
};

const CanvasEditorContent = ({ onSave, roadmapData = null }) => {
  const reactFlowInstance = useReactFlow();
  const {
    nodes: storeNodes,
    edges: storeEdges,
    addNode,
    updateNode,
    deleteNode,
    moveNode,
    addEdge: addStoreEdge,
    deleteEdge,
    selectNode,
    deselectAll,
    copyNodes,
    pasteNodes,
    selectedNodeId,
    loadRoadmap,
  } = useCanvasStore();

  const [nodes, setNodes, onNodesChange] = useNodesState(storeNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges);
  const [toolMode, setToolMode] = useState('select');
  const [connectionMode, setConnectionMode] = useState(false);
  const [sourceNodeId, setSourceNodeId] = useState(null);
  const [selectionBox, setSelectionBox] = useState(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const reactFlowWrapper = useRef(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [contextMenuNodeId, setContextMenuNodeId] = useState(null);
  const [editingNodeId, setEditingNodeId] = useState(null);
  const [selectedNodeForProperties, setSelectedNodeForProperties] = useState(null);

  // Load roadmap data on mount
  useEffect(() => {
    if (roadmapData?.nodes && roadmapData?.edges) {
      loadRoadmap(roadmapData.nodes, roadmapData.edges);
      setNodes(roadmapData.nodes);
      setEdges(roadmapData.edges);
    }
  }, [roadmapData, loadRoadmap, setNodes, setEdges]);

  // Sync store with React Flow state
  useEffect(() => {
    setNodes(storeNodes);
  }, [storeNodes, setNodes]);

  useEffect(() => {
    setEdges(storeEdges);
  }, [storeEdges, setEdges]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Tool shortcuts
      if (e.key === 'v' || e.key === 'V') {
        setToolMode('select');
        e.preventDefault();
      }
      if (e.key === 'a' || e.key === 'A') {
        setToolMode('addNode');
        e.preventDefault();
      }
      if (e.key === 't' || e.key === 'T') {
        setToolMode('addText');
        e.preventDefault();
      }
      if (e.key === 's' || e.key === 'S') {
        if (e.ctrlKey || e.metaKey) {
          // Prevent browser save
          return;
        }
        setToolMode('addSticky');
        e.preventDefault();
      }
      if (e.key === 'r' || e.key === 'R') {
        setToolMode('addShape');
        e.preventDefault();
      }
      if (e.key === 'c' || e.key === 'C') {
        setToolMode('connect');
        e.preventDefault();
      }
      if (e.key === 'd' || e.key === 'D') {
        setToolMode('delete');
        e.preventDefault();
      }

      // Action shortcuts
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        useCanvasStore.getState().undo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        useCanvasStore.getState().redo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        if (selectedNodeId) {
          duplicateNode(selectedNodeId);
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        if (selectedNodeId) {
          copyNodes([selectedNodeId]);
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        // Paste at center of viewport
        const position = reactFlowInstance.getPosition?.() || { x: 100, y: 100 };
        pasteNodes(position);
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        // Only delete if not editing text
        const activeElement = document.activeElement;
        const isTextInput = activeElement?.tagName === 'INPUT' ||
                           activeElement?.tagName === 'TEXTAREA' ||
                           activeElement?.contentEditable === 'true';

        if (!isTextInput) {
          e.preventDefault();
          if (selectedNodeId) {
            deleteNode(selectedNodeId);
            deselectAll();
          }
        }
      }


    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeId, deleteNode, deselectAll, copyNodes, pasteNodes, reactFlowInstance]);

  // Handle node changes
  const handleNodesChange = useCallback(
    (changes) => {
      onNodesChange(changes);

      changes.forEach((change) => {
        if (change.type === 'position' && change.position) {
          moveNode(change.id, change.position);
        }
        if (change.type === 'select') {
          if (change.selected) {
            selectNode(change.id);
          }
        }
      });
    },
    [onNodesChange, moveNode, selectNode]
  );

  // Handle edge connections
  const handleConnect = useCallback(
    (connection) => {
      if (toolMode === 'connect') {
        addStoreEdge(connection.source, connection.target);
        setEdges((eds) => addEdge(connection, eds));
        setConnectionMode(false);
        setSourceNodeId(null);
      } else {
        addStoreEdge(connection.source, connection.target);
        setEdges((eds) => addEdge(connection, eds));
      }
    },
    [toolMode, addStoreEdge, setEdges]
  );

  // Handle canvas mouse down for selection box
  const handleCanvasMouseDown = useCallback(
    (e) => {
      if (toolMode !== 'select' || e.button !== 0) return;

      // Check if clicking on a node
      const target = e.target;
      if (target && (target.classList.contains('react-flow__node') || target.closest('.react-flow__node'))) {
        return;
      }

      setIsSelecting(true);
      const rect = reactFlowWrapper.current.getBoundingClientRect();
      setSelectionBox({
        startX: e.clientX - rect.left,
        startY: e.clientY - rect.top,
        endX: e.clientX - rect.left,
        endY: e.clientY - rect.top,
      });
    },
    [toolMode]
  );

  // Handle canvas mouse move for selection box
  const handleCanvasMouseMove = useCallback(
    (e) => {
      if (!isSelecting || !selectionBox) return;

      const rect = reactFlowWrapper.current.getBoundingClientRect();
      setSelectionBox((prev) => ({
        ...prev,
        endX: e.clientX - rect.left,
        endY: e.clientY - rect.top,
      }));
    },
    [isSelecting, selectionBox]
  );

  // Handle canvas mouse up for selection box
  const handleCanvasMouseUp = useCallback(() => {
    if (!isSelecting || !selectionBox) return;

    setIsSelecting(false);

    // Calculate bounds
    const minX = Math.min(selectionBox.startX, selectionBox.endX);
    const maxX = Math.max(selectionBox.startX, selectionBox.endX);
    const minY = Math.min(selectionBox.startY, selectionBox.endY);
    const maxY = Math.max(selectionBox.startY, selectionBox.endY);

    // Find nodes within selection
    const selectedNodes = nodes.filter((node) => {
      const nodeX = node.position.x;
      const nodeY = node.position.y;
      return nodeX >= minX && nodeX + 256 <= maxX && nodeY >= minY && nodeY + 100 <= maxY;
    });

    // Update selection
    const newNodes = nodes.map((node) => ({
      ...node,
      selected: selectedNodes.some((n) => n.id === node.id),
    }));
    setNodes(newNodes);

    setSelectionBox(null);
  }, [isSelecting, selectionBox, nodes, setNodes]);

  // Handle canvas context menu - improved for node-specific menus
  const handleCanvasContextMenu = useCallback(
    (e) => {
      e.preventDefault();

      // Check if right-clicked on a node
      const target = e.target;
      const nodeElement = target?.closest?.('.react-flow__node');

      if (nodeElement) {
        // Right-clicked on a node - open node context menu
        const nodeId = nodeElement.getAttribute('data-id');
        if (nodeId) {
          setContextMenu({
            x: e.clientX,
            y: e.clientY,
          });
          setContextMenuNodeId(nodeId);
          return;
        }
      }

      // Right-clicked on canvas - open canvas context menu
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
      });
      setContextMenuNodeId(null);
    },
    []
  );

  // Handle adding node via context menu
  const handleAddNodeFromMenu = (type) => {
    if (contextMenu) {
      const rect = reactFlowWrapper.current.getBoundingClientRect();
      const position = {
        x: (contextMenu.x - rect.left) / (reactFlowInstance.getZoom?.() || 1),
        y: (contextMenu.y - rect.top) / (reactFlowInstance.getZoom?.() || 1),
      };
      addNode(type, `New ${type}`, position);
      setContextMenu(null);
    }
  };

  // Duplicate node
  const duplicateNode = (nodeId) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (node) {
      const newNode = {
        ...node,
        id: uuidv4(),
        position: {
          x: node.position.x + 20,
          y: node.position.y + 20,
        },
      };
      addNode(node.type, node.data.title, newNode.position, node.data);
    }
  };

  // Handle tool-specific canvas click
  const handleCanvasClick = useCallback(
    (e) => {
      setContextMenu(null);

      if (toolMode === 'addNode') {
        const rect = reactFlowWrapper.current.getBoundingClientRect();
        const position = {
          x: (e.clientX - rect.left) / (reactFlowInstance.getZoom?.() || 1),
          y: (e.clientY - rect.top) / (reactFlowInstance.getZoom?.() || 1),
        };
        addNode('roadmap', 'New Node', position);
      } else if (toolMode === 'addText') {
        const rect = reactFlowWrapper.current.getBoundingClientRect();
        const position = {
          x: (e.clientX - rect.left) / (reactFlowInstance.getZoom?.() || 1),
          y: (e.clientY - rect.top) / (reactFlowInstance.getZoom?.() || 1),
        };
        addNode('formattedText', 'Text', position, {
          text: 'Click to edit',
          fontSize: 16,
          fontFamily: 'sans-serif',
          textColor: '#ffffff',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
        });
      } else if (toolMode === 'addShape') {
        const rect = reactFlowWrapper.current.getBoundingClientRect();
        const position = {
          x: (e.clientX - rect.left) / (reactFlowInstance.getZoom?.() || 1),
          y: (e.clientY - rect.top) / (reactFlowInstance.getZoom?.() || 1),
        };
        addNode('enhancedShape', 'Shape', position, {
          shapeType: 'rectangle',
          fillColor: '#3b82f6',
          borderColor: '#1e40af',
          borderWidth: 2,
        });
      } else if (toolMode === 'addSticky') {
        const rect = reactFlowWrapper.current.getBoundingClientRect();
        const position = {
          x: (e.clientX - rect.left) / (reactFlowInstance.getZoom?.() || 1),
          y: (e.clientY - rect.top) / (reactFlowInstance.getZoom?.() || 1),
        };
        addNode('enhancedSticky', 'Sticky Note', position, {
          content: 'New note',
          color: 'yellow',
          fontSize: 14,
        });
      }
    },
    [toolMode, addNode, reactFlowInstance]
  );


  return (
    <div className="w-full h-full flex flex-col bg-black">
      {/* Header Toolbar */}
      <CanvasToolbar
        toolMode={toolMode}
        setToolMode={setToolMode}
        onAddNode={(type) => addNode(type, `New ${type}`, { x: 100, y: 100 })}
        onReset={() => {
          deselectAll();
          reactFlowInstance.fitView?.();
        }}
        onSave={onSave}
        onDuplicate={() => selectedNodeId && duplicateNode(selectedNodeId)}
      />

      {/* Canvas Container */}
      <div
        className="flex-1 relative"
        ref={reactFlowWrapper}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={handleConnect}
          onNodeClick={(event, node) => {
            selectNode(node.id);
            setSelectedNodeForProperties(node);
          }}
          onNodeDoubleClick={(event, node) => {
            selectNode(node.id);
            setEditingNodeId(node.id);
            setSelectedNodeForProperties(node);
          }}
          nodeTypes={nodeTypes}
          onContextMenu={handleCanvasContextMenu}
          onClick={handleCanvasClick}
          fitView
          minZoom={0.1}
          maxZoom={4}
        >
          <Background color="#333" gap={16} size={1} />
          <Controls />
          <MiniMap
            nodeColor={(n) => {
              if (n.type === 'roadmap') return '#3b82f6';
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

        {/* Selection box */}
        {selectionBox && (
          <div
            className="absolute border-2 border-blue-500 bg-blue-500 bg-opacity-10 pointer-events-none"
            style={{
              left: Math.min(selectionBox.startX, selectionBox.endX),
              top: Math.min(selectionBox.startY, selectionBox.endY),
              width: Math.abs(selectionBox.endX - selectionBox.startX),
              height: Math.abs(selectionBox.endY - selectionBox.startY),
            }}
          />
        )}

        {/* Context Menu - Node-specific */}
        {contextMenu && contextMenuNodeId && (
          <ElementContextMenu
            position={contextMenu}
            onClose={() => {
              setContextMenu(null);
              setContextMenuNodeId(null);
            }}
            onEdit={() => {
              if (contextMenuNodeId) {
                selectNode(contextMenuNodeId);
                setEditingNodeId(contextMenuNodeId);
              }
            }}
            onDuplicate={() => {
              if (contextMenuNodeId) {
                const node = nodes.find((n) => n.id === contextMenuNodeId);
                if (node) {
                  const newNode = {
                    ...node,
                    id: uuidv4(),
                    position: {
                      x: node.position.x + 20,
                      y: node.position.y + 20,
                    },
                  };
                  addNode(node.type, node.data.title, newNode.position, node.data);
                }
              }
            }}
            onDelete={() => {
              if (contextMenuNodeId) {
                deleteNode(contextMenuNodeId);
                deselectAll();
              }
            }}
            onBringForward={() => {
              // TODO: Implement z-order management
            }}
            onSendBackward={() => {
              // TODO: Implement z-order management
            }}
          />
        )}

        {/* Context Menu - Canvas */}
        {contextMenu && !contextMenuNodeId && (
          <div
            className="fixed bg-gray-900 border-2 border-gray-700 rounded-lg shadow-2xl z-50 min-w-[220px] py-2"
            style={{
              left: `${contextMenu.x}px`,
              top: `${contextMenu.y}px`,
            }}
          >
            <button
              onClick={() => {
                handleAddNodeFromMenu('roadmap');
                setContextMenu(null);
              }}
              className="block w-full text-left px-4 py-2.5 text-white hover:bg-blue-600 transition-colors text-sm font-semibold"
            >
              ➕ Add Learning Node
            </button>
            <button
              onClick={() => {
                handleAddNodeFromMenu('text');
                setContextMenu(null);
              }}
              className="block w-full text-left px-4 py-2.5 text-white hover:bg-purple-600 transition-colors text-sm font-semibold"
            >
              📝 Add Text
            </button>
            <button
              onClick={() => {
                handleAddNodeFromMenu('sticky');
                setContextMenu(null);
              }}
              className="block w-full text-left px-4 py-2.5 text-white hover:bg-yellow-600 transition-colors text-sm font-semibold"
            >
              📌 Add Sticky Note
            </button>
            <button
              onClick={() => {
                handleAddNodeFromMenu('shape');
                setContextMenu(null);
              }}
              className="block w-full text-left px-4 py-2.5 text-white hover:bg-orange-600 transition-colors text-sm font-semibold"
            >
              🔷 Add Shape
            </button>
            <div className="border-t border-gray-700 my-1"></div>
            <button
              onClick={() => {
                if (window.confirm('Clear entire canvas?')) {
                  deselectAll();
                  // Clear all nodes
                }
                setContextMenu(null);
              }}
              className="block w-full text-left px-4 py-2.5 text-red-400 hover:bg-red-600/20 transition-colors text-sm font-semibold"
            >
              🗑 Clear Canvas
            </button>
          </div>
        )}

      </div>

      {/* Properties Sidebar */}
      {selectedNodeForProperties && (
        <NodePropertiesSidebar
          node={selectedNodeForProperties}
          onUpdate={(updates) => {
            updateNode(selectedNodeForProperties.id, updates);
            setSelectedNodeForProperties((prev) => ({
              ...prev,
              data: { ...prev.data, ...updates },
            }));
          }}
          onDelete={() => {
            deleteNode(selectedNodeForProperties.id);
            deselectAll();
            setSelectedNodeForProperties(null);
          }}
          onClose={() => setSelectedNodeForProperties(null)}
        />
      )}
    </div>
  );
};

const CanvasEditor = ({ onSave, roadmapData = null }) => {
  return (
    <ReactFlowProvider>
      <CanvasEditorContent onSave={onSave} roadmapData={roadmapData} />
    </ReactFlowProvider>
  );
};

export default CanvasEditor;
