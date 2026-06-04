import { useEffect, useState } from 'react';

export default function Intro() {
  const [hideIntro, setHideIntro] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHideIntro(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed inset-0 z-[100] bg-gray-950/95 backdrop-blur-sm flex flex-col items-center justify-center transition-all duration-1000 ${hideIntro ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'}`}>
      <div className="text-center animate-float">
        <div className="w-32 h-32 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin-slow mx-auto mb-8"></div>
        <p className="text-gray-400 text-sm animate-pulse">
          Entering Portfolio...
        </p>
      </div>
    </div>
  );

}

