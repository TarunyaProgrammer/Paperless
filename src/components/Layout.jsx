import React from 'react';

const Layout = ({ children, sidebar }) => {
  return (
    <div className="flex w-full h-full relative overflow-hidden">
      {/* Background Decor - using CSS classes from index.css or inline styles for specific gradients if needed, 
          but body already has background. We can add overlay here. */}
      
      {/* Side - The Sidebar component handles its own width/glass effect now */}
      <aside className="h-full z-20">
        {sidebar}
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-hidden relative z-10 flex p-4 pl-0 lg:pl-4">
        {/* We wrap children in a container if needed, but App.jsx handles the split usually. 
            Let's just provide the flex container. */}
        <div className="w-full h-full flex gap-4 overflow-hidden">
            {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
