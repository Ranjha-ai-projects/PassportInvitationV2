
import React, { useState, useEffect, useCallback } from 'react';
import PassportBook from './components/PassportBook';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [scale, setScale] = useState(1);
  const [currentPage, setCurrentPage] = useState(0);

  const updateScale = useCallback((page: number) => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Passport dimensions
    const targetWidth = 400; // Single page width
    const targetHeight = 550;

    // Calculate total layout width based on page
    // If cover (page 0), width is single. If open (>0), width is double (800)
    const currentTargetWidth = page > 0 ? targetWidth * 2 : targetWidth;

    let finalScale = 1;

    if (windowWidth < 768) { // Mobile & small tablets
      // Aim for 92% of screen width to allow some breathing room
      const widthScale = (windowWidth * 0.92) / currentTargetWidth;
      // But don't let it get so tall it cuts off (85% height max)
      const heightScale = (windowHeight * 0.85) / targetHeight;
      finalScale = Math.min(widthScale, heightScale);
    } else {
      // Desktop/Tablet scaling
      const widthScale = (windowWidth * 0.85) / (targetWidth * 2.2); // Extra margin for spread
      const heightScale = (windowHeight * 0.8) / targetHeight;
      finalScale = Math.min(widthScale, heightScale, 1.1);
    }

    setScale(finalScale);
  }, []);

  useEffect(() => {
    const handleResize = () => updateScale(currentPage);

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentPage, updateScale]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#050b14] overflow-hidden fixed inset-0">
      <LoadingScreen />

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900 rounded-full blur-[120px]" />
      </div>

      <main className="w-full flex flex-col items-center justify-center z-10 p-4">
        <header className="text-center mb-6 sm:mb-8">
          <h1 className="text-amber-500/40 font-['Cinzel'] text-[10px] sm:text-xs tracking-[0.3em] mb-2 uppercase">
            A Journey of Love Awaits
          </h1>
          <div className="h-[1px] w-12 bg-amber-500/20 mx-auto" />
        </header>

        <div className="perspective-1500 w-full flex items-center justify-center relative">
          <div
            style={{
              transform: `scale(${scale})`,
              transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transformOrigin: 'center center'
            }}
          >
            <PassportBook currentPage={currentPage} onPageChange={handlePageChange} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
