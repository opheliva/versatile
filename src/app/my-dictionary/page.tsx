"use client";

import React, { useState, useMemo } from "react";
import { Download, Plus, Trash2, Languages, Quote, Loader2, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import html2canvas from "html2canvas";

/**
 * Word Interface
 * Extended to match the Gemini API response structure
 */
interface Word {
  term: string;
  definition: string; // Vietnamese meaning
  partOfSpeech: string;
  example: string;
  isSelected: boolean; // Toggle for the export template
}

export default function WordListPage() {
  // --- STATE HOOKS (Inside the component body) ---
  const [searchTerm, setSearchTerm] = useState("");
  const [myDictionary, setMyDictionary] = useState<Word[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);

  // Default context for visual highlighting in the note
  const rawParagraph = "I would describe myself as someone who always tries to stay positive and organized, even when I have a lot on my plate. Keeping mental clarity helps me get through the day.";

  /**
   * API Handler: Calls your /api/gemini route
   * Fetches definition, part of speech, and example sentence
   */
  const handleAddWord = async () => {
    const trimmed = searchTerm.trim();
    if (!trimmed || loadingAI) return;

    // Prevent duplicates
    if (myDictionary.some(w => w.term.toLowerCase() === trimmed.toLowerCase())) {
      alert("This word is already in your collection.");
      return;
    }

    setLoadingAI(true);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: trimmed }),
      });
      
      const data = await response.json();

      if (data.error) throw new Error(data.error);

      const newWord: Word = {
        term: data.word || trimmed,
        definition: data.vietnameseMeaning,
        partOfSpeech: data.partOfSpeech,
        example: data.example,
        isSelected: true // Default to selected for the template
      };

      setMyDictionary(prev => [newWord, ...prev]);
      setSearchTerm("");
    } catch (error) {
      console.error("AI Fetch Error:", error);
      alert("Failed to fetch data from AI. Please check your API key.");
    } finally {
      setLoadingAI(false);
    }
  };

  /**
   * Toggles whether a word is included in the "Journal Note" template
   */
  const toggleSelection = (index: number) => {
    const updated = [...myDictionary];
    updated[index].isSelected = !updated[index].isSelected;
    setMyDictionary(updated);
  };

  const removeWord = (index: number) => {
    setMyDictionary(myDictionary.filter((_, i) => i !== index));
  };

  /**
   * Logic: Highlights only the "Selected" words within the sample paragraph
   */
  const highlightedParagraph = useMemo(() => {
    let text = rawParagraph;
    myDictionary.filter(w => w.isSelected).forEach((word) => {
      const regex = new RegExp(`(${word.term})`, "gi");
      text = text.replace(regex, `<b class="text-[#4B3621] border-b-2 border-orange-300">$1</b>`);
    });
    return text;
  }, [myDictionary, rawParagraph]);

  /**
   * Export Feature: Generates a high-res PNG of the note
   */
  const handleExport = async () => {
    const element = document.getElementById("journal-note");
    if (!element) return;
    try {
      const canvas = await html2canvas(element, { backgroundColor: "#FDFCFB", scale: 3 });
      const link = document.createElement("a");
      link.download = `vocab-studio-note-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFCFB] p-6 md:p-12 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <header className="mb-16 text-center">
             <h1 className="text-5xl font-black text-[#4B3621] tracking-tighter">
               Vocabulary <span className="text-[#7e8b43]">Studio</span>
             </h1>
             <p className="text-gray-400 font-bold uppercase tracking-[0.4em] text-[10px] mt-2 italic">
               Powered by Gemini AI
             </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: DICTIONARY MANAGEMENT */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Search Input Area */}
            <div className="relative group">
              <input 
                type="text"
                placeholder="Enter an English word..."
                className="w-full p-6 pl-8 pr-40 rounded-3xl border-2 border-transparent bg-white shadow-xl outline-none text-xl font-bold focus:border-[#7e8b43] transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddWord()}
              />
              <button 
                onClick={handleAddWord}
                disabled={loadingAI}
                className="absolute right-3 top-3 bottom-3 px-8 bg-[#4B3621] text-white rounded-2xl hover:bg-black transition-all flex items-center gap-2 font-bold disabled:opacity-70"
              >
                {loadingAI ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                {loadingAI ? "FETCHING..." : "ADD WORD"}
              </button>
            </div>

            {/* List of Saved Words */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
                <Languages className="text-[#7e8b43]" size={20} /> Personal Collection
              </h2>
              
              <div className="space-y-4">
                <AnimatePresence>
                  {myDictionary.map((item, index) => (
                    <motion.div 
                      key={item.term} 
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      className={`p-5 rounded-2xl border transition-all flex items-center gap-4 ${item.isSelected ? 'border-[#7e8b43] bg-orange-50/20' : 'border-gray-100 bg-white'}`}
                    >
                      {/* Selection Toggle */}
                      <button onClick={() => toggleSelection(index)} className="text-[#7e8b43]">
                        {item.isSelected ? <CheckCircle2 size={24} /> : <Circle size={24} className="text-gray-200" />}
                      </button>

                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-lg text-[#4B3621]">{item.term}</span>
                          <span className="text-[10px] font-bold text-gray-400 uppercase italic">({item.partOfSpeech})</span>
                        </div>
                        <p className="text-sm font-bold text-[#7e8b43]">{item.definition}</p>
                        <p className="text-xs text-gray-400 mt-1 italic">Example: {item.example}</p>
                      </div>

                      <button onClick={() => removeWord(index)} className="p-2 text-gray-200 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {myDictionary.length === 0 && (
                  <p className="text-center py-10 text-gray-300 font-bold uppercase text-xs tracking-widest">Your dictionary is empty</p>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: PREVIEW & EXPORT */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div 
              id="journal-note" 
              className="w-full max-w-[420px] aspect-[1/1.414] bg-white rounded-[2.5rem] shadow-2xl p-12 relative overflow-hidden border border-gray-100"
            >
              {/* Texture Overlay for a paper feel */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]" />
              
              <div className="relative z-10 h-full flex flex-col">
                {/* Note Header */}
                <div className="border-b-4 border-[#4B3621] pb-4 flex justify-between items-end mb-8">
                  <h3 className="font-black text-4xl tracking-tighter text-[#4B3621]">NOTES.</h3>
                  <div className="text-right">
                    <p className="text-[9px] font-black text-[#7e8b43]">JAN 2026</p>
                    <p className="text-[8px] font-black text-gray-300 uppercase">Ver. 2.0</p>
                  </div>
                </div>

                {/* Selected Vocabulary List */}
                <div className="flex-grow space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-4">Focus Vocabulary:</p>
                    <div className="grid grid-cols-1 gap-4">
                      {myDictionary.filter(w => w.isSelected).slice(0, 5).map((w, i) => (
                        <div key={i} className="text-[#4B3621]">
                          <p className="font-black text-sm capitalize"># {w.term}</p>
                          <p className="text-[10px] text-gray-500 font-medium leading-tight">{w.definition}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlighted Example Text */}
                  <div className="pt-8 border-t border-dashed border-gray-200 relative">
                    <Quote className="absolute -top-3 -left-2 text-orange-50 opacity-50" size={50} />
                    <p 
                      className="text-[16px] leading-relaxed text-gray-600 font-medium italic relative z-10"
                      dangerouslySetInnerHTML={{ __html: highlightedParagraph }}
                    />
                  </div>
                </div>

                {/* Footer Logo */}
                <div className="mt-auto pt-6 flex items-center gap-2">
                   <div className="w-6 h-6 bg-[#4B3621] rounded-full flex items-center justify-center text-[8px] text-white font-bold italic">V</div>
                   <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Versatile Vocabulary Studio</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleExport}
              className="mt-10 w-full max-w-[420px] flex items-center justify-center gap-4 py-5 bg-[#4B3621] text-white rounded-[2rem] font-black shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Download size={22} /> EXPORT ARTWORK
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}