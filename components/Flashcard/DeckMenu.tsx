"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Deck } from '@/lib/types';
import { img } from 'framer-motion/m';

const decks: Deck[] = [
  { id: 'deck1', title: 'Vocabulary', image: '/vocabulary.png' },
  { id: 'deck2', title: 'Kanji Characters', image: '/kanji.png' },
];

export default function DeckPage() {
    const router = useRouter();
    const handleDeckSelect = (deckId: string) => {
        router.push(`/flashcard/deck/${deckId}`);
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
              initial="hidden"
              variants={container}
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
                className="text-3xl md:text-5xl font-bold mb-10 text-black"
                variants={item}
              >
                Select Deck
              </motion.h1>

                <div className="grid md:grid-cols-2 gap-6">
                    {decks.map((deck) => (
                        <motion.div
                            key={deck.id}
                            variants={item}
                            whileHover={{boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)"}}
                            whileTap={{ scale: 0.95 }}
                            className="
                                cursor-pointer
                                flex flex-col items-center
                                bg-white border-[3px] border-black
                                rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]
                                p-4 transition-transform duration-150
                            "
                            onClick={() => handleDeckSelect(deck.id)}
                        >
                            {deck.image && (
                                <img
                                    src={deck.image}
                                    alt={deck.title}
                                    className="w-auto h-50 mb-4"
                                />
                            )}
                            <h2 className="text-2xl font-semibold text-black">
                                {deck.title}
                            </h2>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
          </main>
        </div>
      );

}
