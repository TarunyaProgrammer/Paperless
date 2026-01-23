import React from 'react';
import { Clock } from 'lucide-react';

const NoteEditor = ({ activeNote, onUpdateNote }) => {
  if (!activeNote) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-500 h-full">
        <p>Select a note to view or edit</p>
      </div>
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
    <div className="flex-1 flex flex-col h-full bg-white/5 backdrop-blur-3xl animate-fade-in">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-8 md:p-12">
        <div className="mb-6 flex items-center justify-between text-xs text-slate-500">
             <div className="flex items-center gap-2">
                <Clock size={12} />
                <span>Last edited {new Date(activeNote.updatedAt).toLocaleString()}</span>
             </div>
        </div>

        <input
          type="text"
          value={activeNote.title}
          onChange={(e) => onEditField('title', e.target.value)}
          placeholder="Note Title"
          className="bg-transparent text-4xl font-bold text-slate-100 placeholder-slate-600 border-none outline-none w-full mb-6"
        />
        
        <textarea
          value={activeNote.content}
          onChange={(e) => onEditField('content', e.target.value)}
          placeholder="Start typing..."
          className="flex-1 bg-transparent text-lg text-slate-300 placeholder-slate-700 border-none outline-none resize-none leading-relaxed"
        />
      </div>
    </div>
  );
};

export default NoteEditor;
