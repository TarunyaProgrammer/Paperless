import React from 'react';
import { Clock, Star, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const NoteList = ({ notes, activeNoteId, onSelectNote, onDeleteNote, onToggleFavorite, isTrash }) => {
  if (notes.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="empty-state"
      >
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, repeatDelay: 2 }}
          className="empty-icon-bg"
        >
          <Clock size={32} className="opacity-50" />
        </motion.div>
        <p className="text-xl font-medium" style={{color: 'var(--text-main)'}}>No notes found</p>
        <p className="text-sm opacity-60 mt-2">Create a new note to get started</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="note-list-container custom-scrollbar"
    >
      <AnimatePresence mode="popLayout">
        {notes.map((note) => (
          <motion.div
            layout
            variants={item}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            key={note.id}
            onClick={() => onSelectNote(note)}
            className={`note-card ${activeNoteId === note.id ? 'active' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ originX: 0.5 }}
          >
            <div className="flex justify-between items-start mb-2" style={{marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between'}}>
              <h3 className="note-title">
                {note.title || 'Untitled Note'}
              </h3>
              
              <div className="note-actions">
                 {!isTrash && (
                    <motion.button
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      whileTap={{ scale: 0.8 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(note.id);
                      }}
                      className={`action-btn ${note.isFavorite ? 'favorite' : ''}`}
                    >
                      <Star size={16} fill={note.isFavorite ? "currentColor" : "none"} />
                    </motion.button>
                 )}
                <motion.button
                  whileHover={{ scale: 1.2, rotate: -15, color: '#ef4444' }}
                  whileTap={{ scale: 0.8 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNote(note.id);
                  }}
                  className="action-btn delete"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </div>
            
            <p className="note-preview">
              {note.content || <span className="italic opacity-50">No content</span>}
            </p>
            
            <div className="flex items-center gap-2 text-xs text-muted" style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)'}}>
              <Clock size={12} />
              <span>{new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default NoteList;
