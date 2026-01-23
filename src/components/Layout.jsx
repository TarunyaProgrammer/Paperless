import React from 'react';

const Layout = ({ children, sidebar }) => {
  return (
    <div className="flex h-screen w-full overflow-hidden relative selection:bg-sky-500/30 selection:text-sky-200">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />
      
      {/* Glass Container */}
      <div className="z-10 flex w-full h-full glass">
        {/* Sidebar */}
        <aside className="w-20 lg:w-64 flex-shrink-0 border-r border-[var(--glass-border)] flex flex-col transition-all duration-300">
          {sidebar}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden relative flex flex-col">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
