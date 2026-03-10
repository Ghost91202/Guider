import React, { useEffect, useRef } from 'react';
import { FiTrash2, FiCopy, FiArrowUp, FiArrowDown, FiEdit3 } from 'react-icons/fi';

const ElementContextMenu = ({
  position,
  onClose,
  onDelete,
  onDuplicate,
  onEdit,
  onBringForward,
  onSendBackward,
  nodeType,
}) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="fixed bg-gray-900 border-2 border-gray-700 rounded-lg shadow-2xl z-50 min-w-[200px] py-2"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {onEdit && (
        <button
          onClick={() => {
            onEdit();
            onClose();
          }}
          className="w-full text-left px-4 py-2.5 text-white hover:bg-blue-600 transition-colors flex items-center gap-3 text-sm font-semibold"
        >
          <FiEdit3 size={16} />
          Edit
        </button>
      )}

      {onDuplicate && (
        <button
          onClick={() => {
            onDuplicate();
            onClose();
          }}
          className="w-full text-left px-4 py-2.5 text-white hover:bg-green-600 transition-colors flex items-center gap-3 text-sm font-semibold"
        >
          <FiCopy size={16} />
          Duplicate
        </button>
      )}

      {(onBringForward || onSendBackward) && (
        <div className="border-t border-gray-700 my-1"></div>
      )}

      {onBringForward && (
        <button
          onClick={() => {
            onBringForward();
            onClose();
          }}
          className="w-full text-left px-4 py-2.5 text-white hover:bg-purple-600 transition-colors flex items-center gap-3 text-sm font-semibold"
        >
          <FiArrowUp size={16} />
          Bring Forward
        </button>
      )}

      {onSendBackward && (
        <button
          onClick={() => {
            onSendBackward();
            onClose();
          }}
          className="w-full text-left px-4 py-2.5 text-white hover:bg-purple-600 transition-colors flex items-center gap-3 text-sm font-semibold"
        >
          <FiArrowDown size={16} />
          Send Backward
        </button>
      )}

      {onDelete && (
        <>
          <div className="border-t border-gray-700 my-1"></div>
          <button
            onClick={() => {
              onDelete();
              onClose();
            }}
            className="w-full text-left px-4 py-2.5 text-red-400 hover:bg-red-600/20 transition-colors flex items-center gap-3 text-sm font-semibold"
          >
            <FiTrash2 size={16} />
            Delete
          </button>
        </>
      )}
    </div>
  );
};

export default ElementContextMenu;
