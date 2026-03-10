// Shape library with configurable options
export const SHAPE_LIBRARY = {
  rectangle: {
    name: 'Rectangle',
    icon: '⬜',
    defaultSize: { width: 140, height: 100 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
      borderRadius: '8px',
    },
  },
  circle: {
    name: 'Circle',
    icon: '⭕',
    defaultSize: { width: 120, height: 120 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
      borderRadius: '50%',
    },
  },
  diamond: {
    name: 'Diamond',
    icon: '💎',
    defaultSize: { width: 140, height: 100 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
      transform: 'rotate(45deg)',
    },
  },
  triangle: {
    name: 'Triangle',
    icon: '▲',
    defaultSize: { width: 140, height: 120 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
    },
  },
  roundedRectangle: {
    name: 'Rounded Rect',
    icon: '▬',
    defaultSize: { width: 140, height: 100 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
      borderRadius: '20px',
    },
  },
  line: {
    name: 'Line',
    icon: '─',
    defaultSize: { width: 200, height: 2 },
    defaultStyle: {
      backgroundColor: '#ffffff',
      borderColor: '#ffffff',
      borderWidth: 2,
    },
  },
  arrow: {
    name: 'Arrow',
    icon: '→',
    defaultSize: { width: 200, height: 30 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
    },
  },
  star: {
    name: 'Star',
    icon: '⭐',
    defaultSize: { width: 120, height: 120 },
    defaultStyle: {
      backgroundColor: '#fbbf24',
      borderColor: '#d97706',
      borderWidth: 2,
    },
  },
  hexagon: {
    name: 'Hexagon',
    icon: '⬡',
    defaultSize: { width: 140, height: 120 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
    },
  },
  ellipse: {
    name: 'Ellipse',
    icon: '⭕',
    defaultSize: { width: 180, height: 100 },
    defaultStyle: {
      backgroundColor: '#3b82f6',
      borderColor: '#1e40af',
      borderWidth: 2,
      borderRadius: '50%',
    },
  },
};

export const getShapeStyle = (shapeType, customStyle = {}) => {
  const shape = SHAPE_LIBRARY[shapeType];
  if (!shape) return customStyle;

  return {
    ...shape.defaultStyle,
    ...customStyle,
  };
};

export const getShapeSize = (shapeType) => {
  const shape = SHAPE_LIBRARY[shapeType];
  return shape?.defaultSize || { width: 140, height: 100 };
};

export const getShapeName = (shapeType) => {
  const shape = SHAPE_LIBRARY[shapeType];
  return shape?.name || shapeType;
};

export const getShapeIcon = (shapeType) => {
  const shape = SHAPE_LIBRARY[shapeType];
  return shape?.icon || '⬜';
};

export const getAllShapes = () => {
  return Object.keys(SHAPE_LIBRARY).map((key) => ({
    id: key,
    ...SHAPE_LIBRARY[key],
  }));
};
