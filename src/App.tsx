/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Share2, Pin, ChevronDown, Volume2, Check } from 'lucide-react';
import { thaiAlphabet, thaiConsonants, thaiVowels, ThaiLetter } from './data/thaiAlphabet';

type MainTab = 'alphabet' | 'consonants' | 'vowels';
type SubTab = 'ipa' | 'example' | 'translation';

export default function App() {
  const [activeMainTab, setActiveMainTab] = useState<MainTab>('alphabet');
  const [activeSubTabs, setActiveSubTabs] = useState<SubTab[]>(['ipa', 'example', 'translation']);

  const toggleSubTab = (tab: SubTab) => {
    setActiveSubTabs(prev => {
      if (prev.includes(tab)) {
        if (prev.length === 1) return prev; // At least one must be selected
        return prev.filter(t => t !== tab);
      }
      return [...prev, tab];
    });
  };

  const mainTabs = [
    { id: 'alphabet', label: '字母表' },
    { id: 'consonants', label: '辅音表' },
    { id: 'vowels', label: '元音表' },
  ];

  const subTabs = [
    { id: 'ipa', label: '发音' },
    { id: 'example', label: '示例' },
    { id: 'translation', label: '翻译' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 pb-12 selection:bg-red-100 selection:text-red-600">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button className="p-2 hover:bg-slate-100 rounded-full transition-all active:scale-90">
          <ChevronLeft className="w-6 h-6 text-slate-600" />
        </button>
        
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-[10px] text-white font-bold shadow-sm shadow-red-200">
            ★
          </div>
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">泰语学习</h1>
          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-all active:scale-90">
            <Pin className="w-5 h-5 text-slate-600" />
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-full transition-all active:scale-90">
            <Share2 className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 mt-6">
        {/* Main Tabs */}
        <div className="bg-slate-200/50 p-1 rounded-2xl flex mb-6">
          {mainTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveMainTab(tab.id as MainTab)}
              className={`relative flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-500 ${
                activeMainTab === tab.id ? 'text-white' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {activeMainTab === tab.id && (
                <motion.div
                  layoutId="activeMainTab"
                  className="absolute inset-0 bg-[#FF1F5A] rounded-xl shadow-lg shadow-red-200"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Sub Tabs (Secondary Controls) - Only for Consonants and Vowels */}
        {activeMainTab !== 'alphabet' && (
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
            {subTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => toggleSubTab(tab.id as SubTab)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                  activeSubTabs.includes(tab.id as SubTab)
                    ? 'bg-red-50 border-red-200 text-red-600 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
                }`}
              >
                {activeSubTabs.includes(tab.id as SubTab) && <Check className="w-3 h-3" />}
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeMainTab === 'alphabet' ? (
            <motion.div
              key="alphabet"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-4 gap-3"
            >
              {thaiAlphabet.map((letter, index) => (
                <motion.div
                  key={letter}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.01 }}
                  className="aspect-square bg-white rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-700 shadow-sm border border-slate-100 hover:border-red-200 hover:text-red-500 transition-all cursor-pointer active:scale-90"
                >
                  {letter}
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={activeMainTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-3 gap-3"
            >
              {(activeMainTab === 'consonants' ? thaiConsonants : thaiVowels).map((item, index) => (
                <DetailCard 
                  key={item.id} 
                  item={item} 
                  index={index} 
                  activeSubTabs={activeSubTabs} 
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function DetailCard({ 
  item, 
  index, 
  activeSubTabs 
}: { 
  item: ThaiLetter; 
  index: number; 
  activeSubTabs: SubTab[];
  key?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03 }}
      className="flex flex-col gap-2"
    >
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden group hover:border-red-100 transition-all">
        {/* Top Section: Letter & IPA */}
        <div className="py-3 flex flex-col items-center justify-center border-b border-slate-50">
          <span className="text-xl font-bold text-slate-800 leading-none mb-1">
            {item.letter}
          </span>
          {activeSubTabs.includes('ipa') && (
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              {item.ipa}
            </span>
          )}
        </div>

        {/* Middle Section: Example Word (Gray background like image) */}
        <div className="bg-slate-50/80 py-3 flex items-center justify-center min-h-[44px]">
          {activeSubTabs.includes('example') ? (
            <span className="text-sm font-bold text-[#FF1F5A] group-hover:scale-110 transition-transform duration-300">
              {item.example}
            </span>
          ) : (
            <div className="h-4 w-8 bg-slate-200/50 rounded-full animate-pulse" />
          )}
        </div>
      </div>

      {/* Bottom Section: Translation (OUTSIDE the card) */}
      <div className="flex items-center justify-center min-h-[20px]">
        {activeSubTabs.includes('translation') ? (
          <span className="text-[11px] font-medium text-slate-400 text-center px-1 leading-tight">
            {item.exampleTranslation}
          </span>
        ) : (
          <div className="h-2 w-8 bg-slate-100 rounded-full" />
        )}
      </div>
    </motion.div>
  );
}
