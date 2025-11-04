// app/page.jsx (Next.js App Router style)
'use client';
import { useEffect, useState } from 'react';

const MENU_ITEMS = [
  { id: 'home', label: 'Menu 1' },
  { id: 'movies', label: 'Menu 2' },
  { id: 'series', label: 'Menu 3' },
  { id: 'kids', label: 'Experiences' },
  { id: 'settings', label: 'Whats On' },
  { id: 'about', label: 'Sleep' },
];

const COLS = 3;

export default function TvHome() {
  const [focusIndex, setFocusIndex] = useState(0);

  const maxIndex = MENU_ITEMS.length - 1;

  const move = (direction) => {
    let newIndex = focusIndex;

    if (direction === 'left') {
      newIndex = focusIndex % COLS === 0 ? focusIndex : focusIndex - 1;
    }

    if (direction === 'right') {
      newIndex = (focusIndex % COLS === COLS - 1 || focusIndex === maxIndex)
        ? focusIndex
        : focusIndex + 1;
    }

    if (direction === 'up') {
      newIndex = focusIndex - COLS >= 0 ? focusIndex - COLS : focusIndex;
    }

    if (direction === 'down') {
      newIndex = focusIndex + COLS <= maxIndex ? focusIndex + COLS : focusIndex;
    }

    setFocusIndex(newIndex);
  };

  const activate = () => {
    const item = MENU_ITEMS[focusIndex];
    if (!item) return;
    // Replace alert with real routing / action
    alert(`Selected: ${item.label}`);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowUp':
          move('up');
          e.preventDefault();
          break;
        case 'ArrowDown':
          move('down');
          e.preventDefault();
          break;
        case 'ArrowLeft':
          move('left');
          e.preventDefault();
          break;
        case 'ArrowRight':
          move('right');
          e.preventDefault();
          break;
        case 'Enter':
          activate();
          e.preventDefault();
          break;
        case 'Backspace':
        case 'Escape':
          // handle back (e.g. router.back())
          e.preventDefault();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusIndex]);

  return (
    <main className="min-h-screen bg-black flex items-center justify-center">
      <div className="grid grid-cols-3 gap-4 w-[90vw] max-w-5xl">
        {MENU_ITEMS.map((item, index) => (
          <div
            key={item.id}
            className={[
              'rounded-2xl border-2 p-6 text-center text-xl',
              'transition-transform duration-150',
              focusIndex === index
                ? 'border-white scale-105 shadow-lg'
                : 'border-zinc-700 opacity-70'
            ].join(' ')}
          >
            {item.label}
          </div>
        ))}
      </div>
    </main>
  );
}