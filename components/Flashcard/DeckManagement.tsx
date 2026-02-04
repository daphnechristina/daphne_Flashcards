"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

export default function LessonPage() {
  const router = useRouter();
  const lessons = Array.from({ length: 10 }, (_, i) => i + 1);

  const container = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { staggerChildren: 0.05 } }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen w-full font-fredoka bg-[#F8F9FA]">
      <nav className="w-full bg-[#EC265F] py-3 px-8 flex items-center justify-between border-b-[3px] border-black/10 z-10 sticky top-0">
        <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        <button className="text-white font-bold flex items-center gap-2">
          Logout <span className="text-xl"></span>
        </button>
      </nav>

      <main 
        className="flex-grow flex flex-col items-center p-6 bg-repeat py-12"
        style={{ backgroundImage: "url('/bg.png')" }}
      >
        <div className="w-full max-w-[1200px] mb-4">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-[#EC265F] font-bold text-lg hover:underline"
          >
            <ChevronLeft size={24} /> Back to Deck
          </button>
        </div>

        <motion.div 
          variants={container} initial="hidden" animate="show"
          className="relative w-full max-w-[1200px] bg-white border-[3px] border-black rounded-[40px] p-8 md:p-14 shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-10 text-black">Select Lesson</h1>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {lessons.map((num) => (
              <motion.div
                key={num}
                variants={item}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push(`/flashcard/lesson/${num}`)}
                className="aspect-square bg-[#EC265F] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center cursor-pointer"
              >
                <span className="text-white text-5xl md:text-6xl font-bold">{num}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}