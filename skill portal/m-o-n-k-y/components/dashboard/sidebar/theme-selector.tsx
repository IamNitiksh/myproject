"use client";

import * as React from 'react';
import { useTheme } from 'next-themes';

export default function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex flex-col">
      <button onClick={() => setTheme('light')} className={`flex items-center px-4 py-2 text-sm hover:bg-accent text-left ${theme === 'light' ? 'font-semibold' : ''}`}>
        <span className="mr-2">☀️</span>
        Light
      </button>
      <button onClick={() => setTheme('soft')} className={`flex items-center px-4 py-2 text-sm hover:bg-accent text-left ${theme === 'soft' ? 'font-semibold' : ''}`}>
        <span className="mr-2">🌤️</span>
        Soft
      </button>
      <button onClick={() => setTheme('dark')} className={`flex items-center px-4 py-2 text-sm hover:bg-accent text-left ${theme === 'dark' ? 'font-semibold' : ''}`}>
        <span className="mr-2">🌙</span>
        Dark
      </button>
    </div>
  );
}
