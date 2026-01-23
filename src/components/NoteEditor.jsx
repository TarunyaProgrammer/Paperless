import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NoteEditor = ({ activeNote, onUpdateNote }) => {
  const titleRef = useRef(null);

  if (!activeNote) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="empty-state glass-panel rounded-3xl m-4 border-none"
      >
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="empty-icon-bg"
        >
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
        </motion.div>
        <p className="text-xl font-medium" style={{color: 'var(--text-main)'}}>Select a note to view</p>
        <p className="text-sm opacity-60 mt-2 max-w-xs text-center">Choose a note from the list or create a new one to start writing.</p>
      </motion.div>
    );
  }

  const onEditField = (field, value) => {
    onUpdateNote({
      ...activeNote,
      [field]: value,
      updatedAt: Date.now(),
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full relative z-10">
      <AnimatePresence mode="wait">
        <motion.div
           key={activeNote.id}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: -20 }}
           transition={{ duration: 0.3, ease: "easeOut" }}
           className="editor-container custom-scrollbar"
        >
          <div className="editor-info">
              <Clock size={12} />
              <span>Last edited {new Date(activeNote.updatedAt).toLocaleString()}</span>
          </div>

          <motion.input
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            ref={titleRef}
            type="text"
            value={activeNote.title}
            onChange={(e) => onEditField('title', e.target.value)}
            placeholder="Note Title"
            className="editor-title-input"
          />
          
          <motion.textarea
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            value={activeNote.content}
            onChange={(e) => onEditField('content', e.target.value)}
            placeholder="Start typing your thoughts..."
            className="editor-content-input"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default NoteEditor;
