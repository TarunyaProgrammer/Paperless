import React from 'react';
import { FileText, Star, Trash2, Plus, Github } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onNewNote }) => {
  const navItems = [
    { id: 'all', label: 'All Notes', icon: FileText },
    { id: 'favorites', label: 'Favorites', icon: Star },
    { id: 'trash', label: 'Trash', icon: Trash2 },
  ];

  return (
    <div className="flex flex-col h-full p-4">
      {/* Logo Area */}
      <div className="flex items-center gap-3 px-2 mb-8 mt-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <FileText size={18} className="text-white" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent hidden lg:block">
          PaperLess
        </h1>
      </div>

      {/* New Note Button */}
      <button
        onClick={onNewNote}
        className="mb-8 flex items-center justify-center lg:justify-start gap-3 w-full p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 active:from-blue-700 active:to-blue-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 group"
      >
        <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
        <span className="font-semibold hidden lg:block">New Note</span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center justify-center lg:justify-start gap-3 p-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
              activeTab === item.id
                ? 'bg-white/10 text-white shadow-inner'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <item.icon
              size={20}
              className={`transition-colors duration-200 ${
                activeTab === item.id ? 'text-blue-400' : 'group-hover:text-blue-300'
              }`}
            />
            <span className="font-medium hidden lg:block">{item.label}</span>
            
            {/* Active Indicator */}
            {activeTab === item.id && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
            )}
          </button>
        ))}
      </nav>

      {/* Footer / GitHub Link */}
      <a
        href="https://github.com/TarunyaProgrammer/Paperless"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex items-center justify-center lg:justify-start gap-3 p-3 text-slate-500 hover:text-slate-300 transition-colors"
      >
        <Github size={20} />
        <span className="text-sm font-medium hidden lg:block">GitHub</span>
      </a>
    </div>
  );
};

export default Sidebar;
