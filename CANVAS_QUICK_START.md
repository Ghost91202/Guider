# 🚀 React Flow Canvas - Quick Start Guide

## Installation & Setup

### ✅ Already Done

```bash
npm install reactflow zustand uuid --save
# 57 packages installed
# Build: SUCCESSFUL ✅
```

## Component Usage

### Start Your Development Server

```bash
cd /Users/xom/Documents/Projects/Guider/client
npm start
# Opens on http://localhost:3000
```

### Access the Canvas

1. **From Career Intelligence Dashboard**:
   - Click "Build Roadmap" button in header
   - Or use "Launch Roadmap Builder" in Roadmaps tab

2. **Direct URL**:
   - New roadmap: `http://localhost:3000/advanced-career-roadmap-builder`
   - Edit existing: `http://localhost:3000/advanced-career-roadmap-builder/{roadmapId}`

---

## Canvas Controls

### Mouse/Trackpad

| Action            | Method                     |
| ----------------- | -------------------------- |
| **Drag node**     | Click + drag               |
| **Select node**   | Left-click                 |
| **Zoom in**       | Scroll up                  |
| **Zoom out**      | Scroll down                |
| **Pan canvas**    | Right-click + drag         |
| **Connect nodes** | Drag from handle to handle |
| **Edit node**     | Click node → Panel appears |

### Toolbar Buttons

- **Select** (V): Move mode
- **Add Node** (A): Create new node
- **Add Text** (T): Add text label
- **Add Shape** (R): Add rectangle
- **Connect** (C): Link nodes
- **Delete** (D): Remove nodes
- **Undo/Redo**: History navigation
- **Reset**: Zoom/pan to default
- **Save**: Persist to database
- **Clear**: Empty canvas (with confirmation)

### Right-Click Context Menu

```
Add Roadmap Node
Add Text
Add Sticky Note
Add Skill
Add Project
```

---

## Node Types & Their Use Cases

### 1. **Roadmap Node** (Recommended for main steps)

Best for: Learning phases, major milestones

- Title: "Learn React Fundamentals"
- Difficulty: beginner/intermediate/advanced
- Hours: Estimated learning time
- Skills: What you'll learn

### 2. **Text Node** (For labels/notes)

Best for: Annotations, section headers

- Simple text labels
- Minimal styling

### 3. **Sticky Note** (For reminders)

Best for: Quick notes, reminders, ideas

- Yellow rotated design (Miro-style)
- Casual, informal notes

### 4. **Skill Node** (For skill tracking)

Best for: Individual skills to master

- Title: "JavaScript"
- Proficiency: beginner/intermediate/expert
- Years of experience tracker
- Progress bar visualization

### 5. **Project Node** (For hands-on work)

Best for: Practical projects, assignments

- Title: "Build a Chat App"
- Required skills list
- Difficulty level

---

## Workflow Examples

### Example 1: Frontend Dev Roadmap

```
1. HTML Fundamentals (Roadmap Node)
   ↓ [prerequisite edge]
2. CSS & Styling (Roadmap Node)
   ↓
3. JavaScript Basics (Roadmap Node)
   ├─ Learn ES6 (Skill Node)
   ├─ Learn DOM (Skill Node)
   └─ First JavaScript Project (Project Node)
   ↓
4. React Framework (Roadmap Node)
   └─ Build Todo App (Project Node)
```

### Example 2: Data Science Path

```
1. Python Basics (Roadmap Node)
   ├─ [Sticky] "Install Anaconda"
   └─ [Skill] Python Programming
   ↓
2. Data Analysis (Roadmap Node)
   ├─ [Skill] Pandas
   ├─ [Skill] NumPy
   └─ [Text] "Join Kaggle competitions"
   ↓
3. Machine Learning (Roadmap Node)
   └─ [Project] Iris Classification
```

---

## Saving & Exporting

### Save to Database

```javascript
// Click Save button in toolbar
// → Sends to API
// → Creates/updates roadmap document
// → Enables editing later
```

### Export as JSON

```javascript
// Click Export button
// → Downloads roadmap-{timestamp}.json
// → Contains all nodes & edges
// → Can be imported later or shared
```

### JSON Format

```json
{
  "nodes": [
    {
      "id": "uuid-here",
      "type": "roadmap",
      "data": {
        "title": "Learn React",
        "description": "Master React fundamentals",
        "difficulty": "beginner",
        "estimatedHours": 20,
        "skillsCovered": ["React", "JSX", "State"]
      },
      "position": { "x": 100, "y": 100 }
    }
  ],
  "edges": [
    {
      "id": "uuid-here",
      "source": "node-1",
      "target": "node-2",
      "data": { "connectionType": "prerequisite" }
    }
  ]
}
```

---

## Keyboard Shortcuts (Coming Soon)

| Key    | Action               |
| ------ | -------------------- |
| V      | Select tool          |
| A      | Add node             |
| T      | Add text             |
| C      | Connect nodes        |
| D      | Delete selected      |
| Z      | Undo                 |
| Y      | Redo                 |
| Delete | Remove selected node |
| Escape | Deselect             |

---

## Troubleshooting

### Canvas Not Loading

```
✓ Check auth: Must be logged in as jobseeker
✓ Check browser console for errors
✓ Try refreshing page
✓ Clear browser cache
```

### Nodes Not Saving

```
✓ Check internet connection
✓ Verify token in localStorage
✓ Check browser console for API errors
✓ Try Export → Download JSON (local backup)
```

### Performance Issues

```
✓ Zoom out to see big picture
✓ Close other heavy tabs
✓ Clear canvas if too many nodes (100+)
✓ Try different browser
```

### Icons Not Showing

```
✓ Check node type is correct
✓ Verify FiXxx icons imported from react-icons/fi
✓ Clear node cache
✓ Restart dev server: npm start
```

---

## API Integration

### Endpoints Used

```javascript
// Load roadmap
GET /api/roadmaps/:id

// Create new roadmap
POST /api/roadmaps
{ title, description, nodes, edges }

// Update roadmap
PUT /api/roadmaps/:id
{ title, description, nodes, edges }
```

### Error Handling

- **API Down**: Falls back to local state
- **Auth Failed**: Redirects to login
- **Network Error**: Shows alert, but canvas still works
- **Save Fails**: Alerts user, data preserved locally

---

## State Management

### Zustand Store Structure

```javascript
import { useCanvasStore } from "../store/canvasStore";

// Get state
const nodes = useCanvasStore((state) => state.nodes);
const edges = useCanvasStore((state) => state.edges);

// Dispatch actions
useCanvasStore.getState().addNode("roadmap", "Title", { x: 0, y: 0 });
useCanvasStore.getState().updateNode(id, { title: "New" });
useCanvasStore.getState().deleteNode(id);
useCanvasStore.getState().undo();
useCanvasStore.getState().redo();

// Get export-ready data
const { nodes, edges } = useCanvasStore.getState().getCanvasState();
```

### History Walking

```javascript
// Infinite undo/redo
store.undo(); // Go back 1 step
store.undo(); // Go back another step
store.redo(); // Go forward 1 step
store.redo(); // Go forward another step
```

---

## Component Architecture

```
AdvancedCareerRoadmapBuilder (Page)
├── CanvasEditor (Main Component)
│   ├── ReactFlow (Canvas Container)
│   │   ├── RoadmapNode
│   │   ├── TextNode
│   │   ├── StickyNode
│   │   ├── SkillNode
│   │   └── ProjectNode
│   ├── CanvasToolbar
│   └── NodeEditorPanel
└── useCanvasStore (Zustand)
```

---

## Customization Guide

### Add New Node Type

1. **Create component** (`src/components/CustomNode.jsx`):

```javascript
import { Handle, Position } from "reactflow";

const CustomNode = ({ data, selected }) => (
  <div className={selected ? "border-white" : "border-gray-700"}>
    {data?.title}
  </div>
);

export default CustomNode;
```

2. **Register in CanvasEditor.jsx**:

```javascript
const nodeTypes = {
  // ... existing types
  custom: CustomNode,
};
```

3. **Add to context menu** (CanvasEditor.jsx):

```javascript
<button onClick={() => handleAddNodeFromMenu("custom")}>Add Custom</button>
```

### Change Colors

Edit monochrome palette in components:

- Black → `#000000` or `bg-black`
- White → `#FFFFFF` or `bg-white`
- Grays → `gray-{50-900}`

### Modify Node Styling

Each node component uses Tailwind classes:

```javascript
// Update className to change appearance
<div className="bg-gradient-to-br from-gray-900 to-black border-white">
```

---

## Performance Tips

1. **Limit nodes**: 100-500 nodes for smooth interaction
2. **Batch updates**: Update multiple nodes at once
3. **Zoom out**: For bird's-eye view of large roadmaps
4. **Use MiniMap**: Navigate without panning
5. **Export regularly**: Save work frequently

---

## File Locations Reference

| File                                        | Purpose       |
| ------------------------------------------- | ------------- |
| `src/store/canvasStore.js`                  | Zustand state |
| `src/components/CanvasEditor.jsx`           | Main canvas   |
| `src/components/CanvasToolbar.jsx`          | Toolbar       |
| `src/components/NodeEditorPanel.jsx`        | Node editor   |
| `src/components/RoadmapNode.jsx`            | Node type 1   |
| `src/components/TextNode.jsx`               | Node type 2   |
| `src/components/StickyNode.jsx`             | Node type 3   |
| `src/components/SkillNode.jsx`              | Node type 4   |
| `src/components/ProjectNode.jsx`            | Node type 5   |
| `src/pages/AdvancedCareerRoadmapBuilder.js` | Page          |

---

## Next Features (Roadmap)

- [ ] AI roadmap generation from job description
- [ ] Export to PDF (professional layout)
- [ ] Export to PNG (visual snapshot)
- [ ] Collaboration (real-time multi-user)
- [ ] Templates (pre-built paths)
- [ ] Mobile app support
- [ ] Desktop app (Electron)
- [ ] Dark/Light theme toggle
- [ ] Node grouping & organization
- [ ] Analytics & progress tracking

---

## Support

### For Issues:

1. Check browser console (F12)
2. Check network tab for API calls
3. Verify localStorage auth data
4. Check file paths in imports
5. Restart dev server

### File a Bug:

Create issue with:

- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/OS version
- Console errors

---

## Deploy to Production

```bash
# Build for production
npm run build

# Output in /build
# Ready for deployment
# Sizes shown in console
```

---

**Happy building! 🎨🚀**

For detailed implementation docs, see: `CANVAS_IMPLEMENTATION_COMPLETE.md`
