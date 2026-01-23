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
      <div className="flex h-full">
        {/* List Panel */}
        <div className={`w-full md:w-80 lg:w-96 flex flex-col border-r border-[var(--glass-border)] transition-all duration-300 ${activeNoteId ? 'hidden md:flex' : 'flex'}`}>
           <div className="p-4 border-b border-[var(--glass-border)]">
              <h2 className="text-xl font-bold text-slate-100 mb-4 capitalize">{activeTab} Notes</h2>
              <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
           </div>
           
           <NoteList 
              notes={filteredNotes}
              activeNoteId={activeNoteId}
              onSelectNote={(note) => setActiveNoteId(note.id)}
              onDeleteNote={handleDelete}
              onToggleFavorite={toggleFavorite}
              isTrash={activeTab === 'trash'}
           />
        </div>

        {/* Editor Panel */}
        <div className={`flex-1 flex flex-col ${!activeNoteId ? 'hidden md:flex' : 'flex'}`}>
            <div className="md:hidden p-2">
                 <button onClick={() => setActiveNoteId(null)} className="text-blue-400 font-medium p-2">
                     &larr; Back to List
                 </button>
            </div>
            {activeTab === 'trash' && activeNoteId ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center opacity-70">
                    <p className="mb-4 text-slate-300">This note is in the trash.</p>
                    <div className="flex gap-4">
                        <button onClick={() => restoreNote(activeNoteId)} className="bg-blue-600 px-4 py-2 rounded-lg text-white">Restore</button>
                        <button onClick={() => handleDelete(activeNoteId)} className="bg-red-600 px-4 py-2 rounded-lg text-white">Delete Forever</button>
                    </div>
                </div>
            ) : (
                <NoteEditor 
                  activeNote={activeNote}
                  onUpdateNote={updateNote}
                />
            )}
        </div>
      </div>
    </Layout>
  );
}

export default App;
