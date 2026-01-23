import React from 'react';
import { Clock, Star, Trash2 } from 'lucide-react';

const NoteList = ({ notes, activeNoteId, onSelectNote, onDeleteNote, onToggleFavorite, isTrash }) => {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 p-8 text-center">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
          <Clock size={32} className="opacity-50" />
        </div>
        <p className="text-lg font-medium">No notes found</p>
        <p className="text-sm opacity-60 mt-1">Create a new note to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 overflow-y-auto max-h-full pb-20">
      {notes.map((note) => (
        <div
          key={note.id}
          onClick={() => onSelectNote(note)}
          className={`group relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1 ${
            activeNoteId === note.id
              ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30'
              : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-slate-100 truncate pr-8">
              {note.title || 'Untitled Note'}
            </h3>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute top-4 right-4">
               {!isTrash && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(note.id);
                    }}
                    className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors ${
                      note.isFavorite ? 'text-yellow-400 opacity-100' : 'text-slate-400'
                    }`}
                  >
                    <Star size={16} fill={note.isFavorite ? "currentColor" : "none"} />
                  </button>
               )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteNote(note.id);
                }}
                className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          <p className="text-sm text-slate-400 line-clamp-3 mb-4 min-h-[3.5em]">
            {note.content || <span className="italic opacity-50">No content</span>}
          </p>
          
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock size={12} />
            <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
