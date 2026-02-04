"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Shuffle, Star } from 'lucide-react';

export default function CardViewPage() {
  const router = useRouter();
  const [view, setView] = useState('all'); // 'all' or 'starred'
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalCards = 15;

  return (
    <div className="flex flex-col min-h-screen w-full font-fredoka bg-[#F8F9FA]">
      <nav className="w-full bg-[#EC265F] py-3 px-8 flex items-center justify-between border-b-[3px] border-black/10 z-10 sticky top-0">
        <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        <button className="text-white font-bold flex items-center gap-2">Logout</button>
      </nav>

      <main className="flex-grow flex flex-col items-center p-6 bg-repeat py-12" style={{ backgroundImage: "url('/bg.png')" }}>
        <div className="w-full max-w-[1100px] mb-4">
          <button onClick={() => router.back()} className="flex items-center text-[#EC265F] font-bold text-lg"><ChevronLeft /> Back to Module</button>
        </div>

        <div className="w-full max-w-[1100px] bg-white border-[3px] border-black rounded-[40px] p-6 md:p-12 shadow-[14px_14px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center">
          
          {/* View Toggle */}
          <div className="flex bg-white border-2 border-black rounded-full p-1 mb-8">
            <button 
              onClick={() => setView('all')}
              className={`px-6 py-1 rounded-full font-bold transition-colors ${view === 'all' ? 'bg-[#EC265F] text-white' : 'text-gray-500'}`}
            >
              All Cards
            </button>
            <button 
              onClick={() => setView('starred')}
              className={`px-6 py-1 rounded-full font-bold transition-colors ${view === 'starred' ? 'bg-[#EC265F] text-white' : 'text-gray-500'}`}
            >
              Starred
            </button>
          </div>

          {/* Flashcard */}
          <motion.div 
            className="w-full aspect-[16/9] max-h-[500px] border-[3px] border-black rounded-[40px] shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] flex items-center justify-center relative bg-white cursor-pointer"
            whileTap={{ scale: 0.98 }}
          >
            <button className="absolute top-6 right-8 text-slate-400 hover:text-yellow-400 transition-colors">
              <Star size={32} fill="currentColor" />
            </button>
            <h2 className="text-4xl md:text-6xl font-bold text-black">Front Side</h2>
          </motion.div>

          {/* Controls */}
          <div className="w-full flex items-center justify-between mt-10 px-4 md:px-20">
            <button className="text-slate-400 hover:text-black transition-colors">
              <Shuffle size={32} />
            </button>
            
            <div className="flex items-center gap-8">
              <button className="text-[#EC265F]"><ChevronLeft size={48} strokeWidth={3} /></button>
              <span className="text-2xl font-bold text-slate-400">
                <span className="text-black">{currentIndex + 1}</span> / {totalCards}
              </span>
              <button className="text-[#EC265F]"><ChevronRight size={48} strokeWidth={3} /></button>
            </div>

            <div className="w-[32px]"></div> {/* Spacer for symmetry */}
          </div>
        </div>
      </main>
    </div>
  );
}