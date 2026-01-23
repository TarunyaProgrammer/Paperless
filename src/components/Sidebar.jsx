import React from 'react';
import { FileText, Star, Trash2, Plus, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ activeTab, setActiveTab, onNewNote }) => {
  const navItems = [
    { id: 'all', label: 'All Notes', icon: FileText },
    { id: 'favorites', label: 'Favorites', icon: Star },
    { id: 'trash', label: 'Trash', icon: Trash2 },
  ];

  return (
    <div className="sidebar">
      {/* Logo Area */}
      <div className="sidebar-header" style={{ flexDirection: 'row', alignItems: 'center', gap: '12px', paddingLeft: '4px', marginBottom: '2.5rem' }}>
        <motion.div 
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{ width: '32px', height: '32px', position: 'relative' }}
        >
           <div style={{ 
              position: 'absolute', 
              inset: 0, 
              background: 'linear-gradient(to top right, #22d3ee, #a855f7)', 
              borderRadius: '8px', 
              filter: 'blur(4px)', 
              opacity: 0.6 
           }} />
           <div style={{ 
              position: 'relative', 
              zIndex: 10, 
              width: '100%', 
              height: '100%', 
              background: 'rgba(0,0,0,0.4)', 
              backdropFilter: 'blur(12px)', 
              border: '1px solid rgba(255,255,255,0.1)', 
              borderRadius: '8px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              overflow: 'hidden'
           }}>
              <img src="/favicon.png" alt="" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
           </div>
        </motion.div>
        
        <div className="sidebar-label" style={{ display: 'block' }}>
           <h1 style={{ 
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '1.75rem', 
              fontWeight: '700', 
              lineHeight: '1',
              letterSpacing: '-0.04em',
              background: 'linear-gradient(to right, #ffffff, #94a3b8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              position: 'relative'
            }}>
            Paper<span style={{ color: '#8b5cf6', WebkitTextFillColor: '#8b5cf6' }}>Less</span>
            <div style={{ position: 'absolute', bottom: '-2px', left: '0', width: '20px', height: '2px', background: '#22d3ee', borderRadius: '4px' }} />
           </h1>
        </div>
      </div>

      {/* New Note Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNewNote}
        className="btn btn-primary w-full justify-center lg:justify-start group mb-8"
        style={{ marginBottom: '2rem' }}
      >
        <motion.div
           animate={{ rotate: 0 }}
           whileHover={{ rotate: 90 }}
           transition={{ duration: 0.2 }}
        >
             <Plus size={20} />
        </motion.div>
        <span className="sidebar-label">New Note</span>
      </motion.button>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
            style={{ position: 'relative' }}
          >
            {activeTab === item.id && (
               <motion.div 
                 layoutId="active-nav-indicator"
                 className="nav-indicator lg:hidden"
                 style={{ 
                    position: 'absolute', 
                    left: 0, 
                    top: '10%', 
                    bottom: '10%', 
                    width: '4px', 
                    height: '80%', 
                    borderRadius: '0 4px 4px 0', 
                    background: 'var(--primary)',
                    boxShadow: '0 0 10px var(--primary-glow)'
                 }}
               />
            )}

            {/* Desktop Magic Background */}
            {activeTab === item.id && (
               <motion.div 
                  layoutId="active-nav-bg"
                  className="absolute inset-0 rounded-xl bg-white/10 hidden lg:block"
                  style={{ zIndex: -1 }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
               />
            )}
            
            <item.icon
              size={22}
              className={`transition-colors duration-300 relative z-10`} 
              color={activeTab === item.id ? 'var(--primary)' : 'currentColor'}
            />
            <span className="sidebar-label relative z-10" style={{ color: activeTab === item.id ? 'var(--text-main)' : 'inherit' }}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <motion.a
        whileHover={{ scale: 1.05, color: 'var(--text-main)' }}
        href="https://github.com/TarunyaProgrammer/Paperless"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-btn mt-auto"
        style={{ marginTop: 'auto' }}
      >
        <Github size={20} />
        <span className="sidebar-label">GitHub</span>
      </motion.a>
    </div>
  );
};

export default Sidebar;
