import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [time, setTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format date: Tue Jan 23 10:13 PM
  const formattedDate = time.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="flex justify-between items-center bg-gray-800/80 backdrop-blur-md text-white py-1 px-4 text-sm font-medium">
        
        {/* Left Side */}
        <div className="flex items-center gap-5">
          <img 
            src="./icons/apple.svg" 
            alt="logo" 
            className="w-4 h-4 cursor-pointer hover:opacity-70 transition-opacity" 
          />
          <button className="hover:bg-white/20 px-2 rounded cursor-default">File</button>
          <button className="hover:bg-white/20 px-2 rounded cursor-default">Window</button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <img 
            src="./icons/wifi.svg" 
            alt="wifi" 
            className="w-4 h-4" 
          />
          <p className="tabular-nums">{formattedDate}</p>
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;