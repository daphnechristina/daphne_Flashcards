"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Deck } from '@/lib/types';

const decks: Deck[] = [
  { id: 'deck1', title: 'Vocabulary', image: '/vocabulary.png' },
  { id: 'deck2', title: 'Kanji Characters', image: '/kanji.png' },
];
