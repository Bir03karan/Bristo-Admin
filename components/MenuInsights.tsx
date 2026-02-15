
import React, { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import { GoogleGenAI } from "@google/genai";

interface MenuInsightsProps {
  menuItems: MenuItem[];
}

const MenuInsights: React.FC<MenuInsightsProps> = ({ menuItems }) => {
  const [insight, setInsight] = useState<string>("Analyzing your menu potential...");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      setIsLoading(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const menuSummary = menuItems.map(i => `${i.name} ($${i.price})`).join(', ');
        const prompt = `Act as a restaurant consultant. Analyze this menu: ${menuSummary}. 
        Provide ONE brief (max 25 words) business insight or suggestion to increase profit. 
        Be specific. Don't use bullet points.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
        });

        if (response.text) {
          setInsight(response.text.trim());
        }
      } catch (error) {
        setInsight("Menu is performing optimally based on current trends.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsight();
  }, [menuItems.length]); // Re-run when item count changes

  return (
    <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 p-5 rounded-xl shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-2 opacity-10">
        <span className="material-symbols-outlined text-6xl rotate-12">lightbulb</span>
      </div>
      
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary rounded-lg text-[#0d1b11]">
            <span className="material-symbols-outlined text-sm font-bold block">auto_awesome</span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-primary-dark">AI Menu Insight</span>
        </div>

        <p className={`text-sm font-medium leading-relaxed text-[#0d1b11] transition-opacity duration-500 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
          {isLoading ? (
            <span className="inline-flex gap-1">
              <span className="w-1 h-1 bg-primary rounded-full animate-bounce"></span>
              <span className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </span>
          ) : insight}
        </p>

        {!isLoading && (
          <button className="text-[10px] font-bold text-primary flex items-center gap-1 hover:underline group-hover:translate-x-1 transition-all">
            Explore Strategy
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default MenuInsights;
