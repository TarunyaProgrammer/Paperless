import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const useNotes = () => {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('paperless-notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  useEffect(() => {
    localStorage.setItem('paperless-notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote = {
      id: uuidv4(),
      title: '',
      content: '',
      isFavorite: false,
      isTrash: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
    return newNote.id;
  };

  const updateNote = (updatedNote) => {
    const updatedNotesArray = notes.map((note) => {
      if (note.id === updatedNote.id) {
        return updatedNote;
      }
      return note;
    });
    setNotes(updatedNotesArray);
  };

  const deleteNote = (noteId) => {
    // If it's already in trash, delete permanently. If not, move to trash.
    const noteToDelete = notes.find(n => n.id === noteId);
    if (noteToDelete.isTrash) {
       setNotes(notes.filter((note) => note.id !== noteId));
    } else {
        updateNote({ ...noteToDelete, isTrash: true, updatedAt: Date.now() });
    }
  };

  const toggleFavorite = (noteId) => {
      const note = notes.find(n => n.id === noteId);
      if (note) {
          updateNote({ ...note, isFavorite: !note.isFavorite, updatedAt: Date.now() });
      }
  };
  
  const restoreNote = (noteId) => {
      const note = notes.find(n => n.id === noteId);
      if (note) {
          updateNote({ ...note, isTrash: false, updatedAt: Date.now() });
      }
  }

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    restoreNote
  };
};

export default useNotes;
