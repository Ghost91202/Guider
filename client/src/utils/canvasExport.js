/**
 * Canvas Export Utilities
 * Export roadmaps as PNG, PDF, JSON
 */

/**
 * Export canvas as JSON
 */
export const exportAsJSON = (nodes, edges, title = 'roadmap') => {
  const data = {
    title,
    timestamp: new Date().toISOString(),
    nodes,
    edges,
  };

  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title}-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export canvas as HTML (can be printed to PDF)
 */
export const exportAsHTML = (nodes, edges, title = 'roadmap') => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
      background: #f3f4f6;
      padding: 40px 20px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      padding: 40px;
    }

    h1 {
      color: #1f2937;
      margin-bottom: 30px;
      font-size: 28px;
    }

    h2 {
      color: #374151;
      margin-top: 30px;
      margin-bottom: 15px;
      font-size: 20px;
      border-bottom: 2px solid #3b82f6;
      padding-bottom: 10px;
    }

    .timestamp {
      color: #6b7280;
      font-size: 12px;
      margin-bottom: 20px;
    }

    .section {
      margin-bottom: 30px;
    }

    .nodes, .edges {
      display: grid;
      gap: 15px;
    }

    .node-card {
      border-left: 4px solid #3b82f6;
      padding: 15px;
      background: #f9fafb;
      border-radius: 6px;
    }

    .node-title {
      font-weight: bold;
      color: #1f2937;
      font-size: 14px;
      margin-bottom: 5px;
    }

    .node-info {
      color: #6b7280;
      font-size: 12px;
      margin-bottom: 8px;
    }

    .node-description {
      color: #374151;
      font-size: 13px;
      line-height: 1.4;
    }

    .badge {
      display: inline-block;
      background: #dbeafe;
      color: #1e40af;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
      margin-right: 5px;
      margin-top: 8px;
    }

    .edge-info {
      padding: 10px;
      background: #f3f4f6;
      border-radius: 6px;
      font-size: 12px;
      color: #374151;
      margin-bottom: 10px;
    }

    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 10px;
    }

    .skill-tag {
      background: #fef3c7;
      color: #92400e;
      padding: 3px 8px;
      border-radius: 3px;
      font-size: 11px;
    }

    @media print {
      body {
        padding: 0;
        background: white;
      }
      .container {
        box-shadow: none;
        max-width: 100%;
        padding: 20px;
      }
      .page-break {
        page-break-after: always;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>${title}</h1>
    <div class="timestamp">Generated on ${new Date().toLocaleString()}</div>

    ${nodes.length > 0 ? `
      <div class="section">
        <h2>Nodes (${nodes.length})</h2>
        <div class="nodes">
          ${nodes
            .map(
              (node) => `
            <div class="node-card">
              <div class="node-title">${node.data?.title || 'Untitled'}</div>
              <div class="node-info">ID: ${node.id} | Type: ${node.type}</div>
              ${node.data?.description ? `<div class="node-description">${node.data.description}</div>` : ''}
              ${node.data?.difficulty ? `<div class="badge">${node.data.difficulty}</div>` : ''}
              ${node.data?.estimatedHours ? `<div class="badge">${node.data.estimatedHours}h</div>` : ''}
              ${node.data?.skillsCovered?.length > 0 ? `
                <div class="skills">
                  ${node.data.skillsCovered.map((skill) => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    ` : ''}

    ${edges.length > 0 ? `
      <div class="section">
        <h2>Connections (${edges.length})</h2>
        <div class="edges">
          ${edges
            .map(
              (edge) => `
            <div class="edge-info">
              <strong>${edge.source}</strong> → <strong>${edge.target}</strong>
              ${edge.data?.connectionType ? `<br><small>Type: ${edge.data.connectionType}</small>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    ` : ''}

    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 11px;">
      <p>This document was generated by Career Roadmap Canvas</p>
      <p>Print this page to PDF for a shareable version (File → Print → Save as PDF)</p>
    </div>
  </div>
</body>
</html>
  `;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title}-${Date.now()}.html`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export canvas as PNG using html2canvas (requires library)
 * Fallback to HTML if html2canvas not available
 */
export const exportAsPNG = async (canvasElement, title = 'roadmap') => {
  try {
    // Try to use html2canvas if available
    const html2canvas = (await import('html2canvas')).default;

    const canvas = await html2canvas(canvasElement, {
      backgroundColor: '#000000',
      scale: 2,
      useCORS: true,
    });

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${title}-${Date.now()}.png`;
    link.click();
  } catch (err) {
    console.warn('html2canvas not available, exporting as HTML instead:', err);
    // Fallback to HTML export
    return 'html2canvas-not-available';
  }
};

/**
 * Export canvas as PDF using jsPDF (requires library)
 * Fallback to HTML if jsPDF not available
 */
export const exportAsPDF = async (canvasElement, nodes, edges, title = 'roadmap') => {
  try {
    // Try to use jsPDF if available
    const jsPDF = (await import('jspdf')).jsPDF;
    const html2canvas = (await import('html2canvas')).default;

    const canvas = await html2canvas(canvasElement, {
      backgroundColor: '#ffffff',
      scale: 1.5,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'l' : 'p',
      unit: 'px',
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${title}-${Date.now()}.pdf`);
  } catch (err) {
    console.warn('jsPDF not available, exporting as HTML instead:', err);
    // Fallback to HTML export (user can print to PDF from browser)
    return 'jspdf-not-available';
  }
};

/**
 * Generate summary statistics
 */
export const generateSummary = (nodes, edges) => {
  const nodeTypeCount = {};
  const skillsSet = new Set();

  nodes.forEach((node) => {
    nodeTypeCount[node.type] = (nodeTypeCount[node.type] || 0) + 1;
    if (node.data?.skillsCovered) {
      node.data.skillsCovered.forEach((skill) => skillsSet.add(skill));
    }
  });

  const totalHours = nodes.reduce((sum, node) => sum + (node.data?.estimatedHours || 0), 0);

  return {
    totalNodes: nodes.length,
    totalEdges: edges.length,
    totalHours,
    uniqueSkills: skillsSet.size,
    nodeTypes: nodeTypeCount,
    skills: Array.from(skillsSet),
  };
};
