import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import NoteList from './components/NoteList';
import NoteEditor from './components/NoteEditor';
import useNotes from './hooks/useNotes';

function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { notes, addNote, updateNote, deleteNote, toggleFavorite, restoreNote } = useNotes();
  const [activeNoteId, setActiveNoteId] = useState(null);

  const filteredNotes = useMemo(() => {
    let filtered = notes;

    // Filter by Tab
    if (activeTab === 'favorites') {
      filtered = filtered.filter(note => note.isFavorite && !note.isTrash);
    } else if (activeTab === 'trash') {
      filtered = filtered.filter(note => note.isTrash);
    } else {
      filtered = filtered.filter(note => !note.isTrash);
    }

    // Filter by Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        note =>
          (note.title && note.title.toLowerCase().includes(query)) ||
          (note.content && note.content.toLowerCase().includes(query))
      );
    }

    return filtered.sort((a, b) => b.updatedAt - a.updatedAt);
  }, [notes, activeTab, searchQuery]);

  const activeNote = notes.find((note) => note.id === activeNoteId);

  const handleNewNote = () => {
    const newNoteId = addNote();
    setActiveNoteId(newNoteId);
    setActiveTab('all'); // Switch to 'all' to see the new note
  };

  const handleDelete = (id) => {
    deleteNote(id);
    if (activeNoteId === id) {
        setActiveNoteId(null);
    }
  }

  return (
    <Layout
      sidebar={
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
              setActiveTab(tab);
              setActiveNoteId(null); // Clear selection when switching tabs
          }}
          onNewNote={handleNewNote}
        />
      }
    >
      {/* List Panel */}
      <div 
        className={`
          flex-col h-full glass-panel rounded-3xl overflow-hidden transition-all duration-500 ease-in-out
          ${activeNoteId ? 'hidden lg:flex lg:w-[350px]' : 'flex w-full lg:w-[350px]'}
        `}
      >
         <div className="p-6 border-b border-light flex flex-col gap-4 bg-white/5 backdrop-blur-xl z-10 sticky top-0">
            <h2 className="text-2xl font-bold capitalize bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              {activeTab} Notes
            </h2>
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
         </div>
         
         <div className="flex-1 overflow-hidden">
            <NoteList 
               notes={filteredNotes}
               activeNoteId={activeNoteId}
               onSelectNote={(note) => setActiveNoteId(note.id)}
               onDeleteNote={handleDelete}
               onToggleFavorite={toggleFavorite}
               isTrash={activeTab === 'trash'}
            />
         </div>
      </div>

      {/* Editor Panel */}
      <div 
        className={`
          flex-1 flex-col h-full glass-panel rounded-3xl overflow-hidden relative transition-all duration-500
          ${!activeNoteId ? 'hidden lg:flex opacity-50 blur-[2px]' : 'flex opacity-100 blur-none'}
        `}
      >
          {/* Mobile Back Button */}
          <div className="lg:hidden p-4 absolute top-0 left-0 z-50">
               <button onClick={() => setActiveNoteId(null)} className="flex items-center gap-2 text-primary font-medium p-2 bg-black/20 rounded-lg backdrop-blur-md">
                   &larr; Back
               </button>
          </div>

          {activeTab === 'trash' && activeNoteId ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center opacity-70">
                  <p className="mb-6 text-xl text-muted">This note is in the trash.</p>
                  <div className="flex gap-4">
                      <button onClick={() => restoreNote(activeNoteId)} className="btn btn-primary px-6">Restore Note</button>
                      <button onClick={() => handleDelete(activeNoteId)} className="btn btn-danger px-6">Delete Forever</button>
                  </div>
              </div>
          ) : (
              <NoteEditor 
                activeNote={activeNote}
                onUpdateNote={updateNote}
              />
          )}
      </div>
    </Layout>
  );
}

export default App;
