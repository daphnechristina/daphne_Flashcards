'use client'; 

import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { JLPTLevel } from '@/lib/types';

const levels: JLPTLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];

export default function LevelsList() {
  const router = useRouter();

  const handleLevelSelect = (level: JLPTLevel) => {
    router.push(`/flashcard/deck-menu`);
  };

  const container = {
    hidden: { opacity: 0.5, scale: 0.95 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { staggerChildren: 0.1, duration: 0.4 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen w-full font-fredoka overflow-y-auto bg-[#F8F9FA]">
      
      <nav className="w-full bg-[#EC265F] py-3 px-8 flex items-center border-b-[3px] border-black/10 z-10 sticky top-0">
        <img src="/logo.png" alt="KonnichiWow Logo" className="h-10 w-auto" />
      </nav>

      <main 
        className="flex-grow flex items-center justify-center p-6 bg-repeat py-12"
        style={{ 
          backgroundImage: "url('/bg.png')",
        }} 
      >
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="
            relative w-full max-w-[1200px] 
            /* changed aspect ratio to auto on mobile so it doesn't squash */
            aspect-auto md:aspect-[1200/450] 
            bg-white border-[3px] border-black rounded-[40px] 
            px-10 py-10 md:px-14 flex flex-col justify-center
            shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]
          "
        >
          <motion.h1 
            variants={item}
            className="text-3xl md:text-5xl font-black mb-10 text-black italic"
          >
            Select JLPT Level
          </motion.h1>

          <div className="flex flex-wrap md:flex-nowrap w-full gap-4 md:gap-6 justify-between">
            {levels.map((level) => (
              <motion.button
                key={level}
                variants={item}
                onClick={() => handleLevelSelect(level)} // 4. Attach the click handler
                whileHover={{ 
                  y: -4,
                  boxShadow: "8px 8px 0px 0px rgba(0,0,0,1)", 
                }}
                whileTap={{ 
                  y: 5, 
                  x: 5, 
                  boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)" 
                }}
                className="
                  flex-1 min-w-[120px] aspect-[3/4.2] max-h-64
                  bg-[#EC265F] text-white 
                  text-4xl md:text-6xl font-black rounded-2xl

                  shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]
                  transition-colors duration-75
                "
              >
                {level}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}