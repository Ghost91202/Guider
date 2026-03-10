import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export const useCanvasStore = create((set, get) => ({
  // Nodes and Edges
  nodes: [],
  edges: [],

  // UI State
  selectedNodeId: null,
  selectedNodes: [],
  editingNodeId: null,
  clipboard: null,
  zoom: 1,
  pan: { x: 0, y: 0 },

  // History for undo/redo
  history: [],
  historyIndex: -1,

  // Node Actions
  addNode: (type = 'roadmap', title = 'New Node', position = { x: 0, y: 0 }, initialData = {}) => {
    const defaultData = {
      title,
      description: '',
      skillsCovered: [],
      resources: [],
      projects: [],
      difficulty: 'beginner',
      estimatedHours: 10,
      thumbnail: null,
      tags: [],
      links: [],
      notes: '',
    };

    const newNode = {
      id: uuidv4(),
      type,
      data: { ...defaultData, ...initialData },
      position,
      selected: false,
    };

    set((state) => {
      const newNodes = [...state.nodes, newNode];
      return {
        nodes: newNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });

    return newNode.id;
  },

  updateNode: (nodeId, updates) => {
    set((state) => {
      const newNodes = state.nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...updates } } : node
      );
      return {
        nodes: newNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  deleteNode: (nodeId) => {
    set((state) => {
      const newNodes = state.nodes.filter((node) => node.id !== nodeId);
      const newEdges = state.edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      );

      return {
        nodes: newNodes,
        edges: newEdges,
        selectedNodeId: null,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  moveNode: (nodeId, position) => {
    set((state) => {
      const newNodes = state.nodes.map((node) =>
        node.id === nodeId ? { ...node, position } : node
      );
      return { nodes: newNodes };
    });
  },

  // Edge Actions
  addEdge: (sourceId, targetId, connectionType = 'prerequisite') => {
    const newEdge = {
      id: uuidv4(),
      source: sourceId,
      target: targetId,
      type: 'default',
      data: { connectionType },
      animated: true,
    };

    set((state) => {
      const newEdges = [...state.edges, newEdge];
      return {
        edges: newEdges,
      };
    });

    return newEdge.id;
  },

  deleteEdge: (edgeId) => {
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== edgeId),
    }));
  },

  // Selection
  selectNode: (nodeId) => {
    set((state) => {
      const newNodes = state.nodes.map((node) => ({
        ...node,
        selected: node.id === nodeId,
      }));
      return {
        nodes: newNodes,
        selectedNodeId: nodeId,
        editingNodeId: nodeId,
      };
    });
  },

  deselectAll: () => {
    set((state) => ({
      nodes: state.nodes.map((node) => ({ ...node, selected: false })),
      selectedNodeId: null,
      editingNodeId: null,
    }));
  },

  // Multi-selection
  toggleSelectMultiple: (nodeId) => {
    set((state) => {
      const isSelected = state.selectedNodes.includes(nodeId);
      const newSelectedNodes = isSelected
        ? state.selectedNodes.filter((id) => id !== nodeId)
        : [...state.selectedNodes, nodeId];

      return {
        selectedNodes: newSelectedNodes,
      };
    });
  },

  selectMultiple: (nodeIds) => {
    set(() => ({
      selectedNodes: nodeIds,
    }));
  },

  deleteMultiple: (nodeIds) => {
    set((state) => {
      const newNodes = state.nodes.filter((node) => !nodeIds.includes(node.id));
      const newEdges = state.edges.filter(
        (edge) => !nodeIds.includes(edge.source) && !nodeIds.includes(edge.target)
      );

      return {
        nodes: newNodes,
        edges: newEdges,
        selectedNodes: [],
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  // Copy/Paste
  copyNodes: (nodeIds) => {
    set((state) => {
      const nodesToCopy = state.nodes.filter((node) => nodeIds.includes(node.id));
      return { clipboard: { nodes: nodesToCopy, timestamp: Date.now() } };
    });
  },

  pasteNodes: (position) => {
    set((state) => {
      if (!state.clipboard || !state.clipboard.nodes) return {};

      const offset = 20;
      const newNodes = state.clipboard.nodes.map((node) => ({
        ...node,
        id: uuidv4(),
        position: {
          x: position.x + offset,
          y: position.y + offset,
        },
      }));

      const updatedNodes = [...state.nodes, ...newNodes];
      return {
        nodes: updatedNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), updatedNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  // Canvas Navigation
  setZoom: (zoom) => set({ zoom }),
  setPan: (pan) => set({ pan }),
  resetZoomPan: () => set({ zoom: 1, pan: { x: 0, y: 0 } }),

  // History
  undo: () => {
    set((state) => {
      if (state.historyIndex <= 0) return {};
      const newIndex = state.historyIndex - 1;
      return {
        nodes: state.history[newIndex],
        historyIndex: newIndex,
      };
    });
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return {};
      const newIndex = state.historyIndex + 1;
      return {
        nodes: state.history[newIndex],
        historyIndex: newIndex,
      };
    });
  },

  // Data management
  loadRoadmap: (nodes, edges) => {
    set({
      nodes: nodes || [],
      edges: edges || [],
      history: [nodes || []],
      historyIndex: 0,
    });
  },

  clearCanvas: () => {
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      selectedNodes: [],
      editingNodeId: null,
      history: [[]],
      historyIndex: 0,
    });
  },

  getCanvasState: () => {
    const state = get();
    return {
      nodes: state.nodes,
      edges: state.edges,
    };
  },

  // Style and appearance updates
  updateNodeStyle: (nodeId, styleUpdates) => {
    set((state) => {
      const newNodes = state.nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: { ...node.data, ...styleUpdates },
              style: { ...node.style, ...styleUpdates },
            }
          : node
      );
      return {
        nodes: newNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  // Batch operations
  moveMultipleNodes: (nodeIds, position) => {
    set((state) => {
      const newNodes = state.nodes.map((node) => {
        if (nodeIds.includes(node.id)) {
          const offset = { x: 20, y: 20 };
          return {
            ...node,
            position: {
              x: node.position.x + offset.x,
              y: node.position.y + offset.y,
            },
          };
        }
        return node;
      });
      return {
        nodes: newNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  // Lock/unlock nodes
  toggleNodeLock: (nodeId) => {
    set((state) => {
      const newNodes = state.nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, locked: !node.data.locked } } : node
      );
      return {
        nodes: newNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  // Alignment helpers
  alignNodes: (nodeIds, direction) => {
    set((state) => {
      if (nodeIds.length < 2) return {};

      const selectedNodes = state.nodes.filter((n) => nodeIds.includes(n.id));
      const newNodes = state.nodes.map((node) => {
        if (!nodeIds.includes(node.id)) return node;

        switch (direction) {
          case 'left':
            const minX = Math.min(...selectedNodes.map((n) => n.position.x));
            return { ...node, position: { ...node.position, x: minX } };
          case 'right':
            const maxX = Math.max(...selectedNodes.map((n) => n.position.x));
            return { ...node, position: { ...node.position, x: maxX } };
          case 'top':
            const minY = Math.min(...selectedNodes.map((n) => n.position.y));
            return { ...node, position: { ...node.position, y: minY } };
          case 'bottom':
            const maxY = Math.max(...selectedNodes.map((n) => n.position.y));
            return { ...node, position: { ...node.position, y: maxY } };
          default:
            return node;
        }
      });

      return {
        nodes: newNodes,
        history: [...state.history.slice(0, state.historyIndex + 1), newNodes],
        historyIndex: state.historyIndex + 1,
      };
    });
  },
}));
