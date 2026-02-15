
import React, { useState } from 'react';
import { MenuItem, Category } from '../../types';
import { GoogleGenAI } from "@google/genai";

interface EditItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onSave: (item: MenuItem) => void;
  onDelete: (id: string) => void;
}

const EditItemModal: React.FC<EditItemModalProps> = ({ item, onClose, onSave, onDelete }) => {
  const [formData, setFormData] = useState<MenuItem>(item || {
    id: `ITEM-${Math.floor(Math.random() * 9000) + 1000}`,
    name: '',
    description: '',
    price: 0,
    category: 'Main Course',
    status: 'In Stock',
    image: 'https://picsum.photos/400/400',
    dietaryTags: ['Vegetarian'],
    lastUpdated: 'Just now',
    availability: true
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const generateDescription = async () => {
    if (!formData.name) return alert("Please enter a dish name first!");
    
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Write a short, appetizing, 2-sentence description for a restaurant menu item called "${formData.name}" in the "${formData.category}" category. Focus on taste and key ingredients. Be punchy.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      if (response.text) {
        setFormData(prev => ({ ...prev, description: response.text.trim() }));
      }
    } catch (error) {
      console.error("AI Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const addTag = () => {
    const tag = prompt("Enter new tag:");
    if (tag) setFormData(prev => ({ ...prev, dietaryTags: [...prev.dietaryTags, tag] }));
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({ ...prev, dietaryTags: prev.dietaryTags.filter(t => t !== tag) }));
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col border border-primary/10 animate-in zoom-in-95 duration-200">
        <header className="flex items-center justify-between border-b border-primary/10 px-6 py-4 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined block">restaurant_menu</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 leading-tight">
                {item ? 'Edit Menu Item' : 'Add New Item'}
              </h2>
              <p className="text-xs text-gray-500">ID: #{formData.id} • Last updated {formData.lastUpdated}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row flex-1 overflow-y-auto">
          <div className="flex-1 p-6 space-y-6 border-r border-primary/5">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Dish Name</label>
              <input 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-medium" 
                placeholder="e.g. Classic Margherita" 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                  <input 
                    className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-mono" 
                    step="0.01" 
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Category</label>
                <select 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as Category }))}
                >
                  <option value="Appetizers">Appetizers</option>
                  <option value="Main Course">Main Course</option>
                  <option value="Desserts">Desserts</option>
                  <option value="Beverages">Beverages</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-semibold text-gray-700">Description</label>
                <button 
                  type="button"
                  onClick={generateDescription}
                  disabled={isGenerating || !formData.name}
                  className="text-xs font-bold text-primary flex items-center gap-1 hover:brightness-110 transition-all disabled:opacity-50 disabled:grayscale"
                >
                  <span className="material-symbols-outlined text-sm animate-pulse">auto_fix</span>
                  {isGenerating ? 'Optimizing...' : 'AI Generate'}
                </button>
              </div>
              <textarea 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none min-h-[120px]" 
                placeholder="Describe the flavors, ingredients, and preparation..." 
                rows={4}
                maxLength={300}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
              <div className="flex justify-end">
                <span className="text-[10px] text-gray-400 font-medium">{formData.description.length} / 300 characters</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Dietary Tags</label>
              <div className="flex flex-wrap gap-2">
                {formData.dietaryTags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                    {tag} 
                    <button type="button" onClick={() => removeTag(tag)} className="material-symbols-outlined text-sm hover:text-red-500 transition-colors">close</button>
                  </span>
                ))}
                <button type="button" onClick={addTag} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-sm font-medium border border-dashed border-gray-300 hover:bg-gray-200 transition-colors">
                  <span className="material-symbols-outlined text-sm">add</span> Add Tag
                </button>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[320px] bg-gray-50/50 p-6 space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Dish Image</label>
              <div className="relative group aspect-square rounded-xl overflow-hidden bg-gray-200 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-all">
                <img className="absolute inset-0 w-full h-full object-cover" src={formData.image} alt="Dish preview" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
                  <span className="material-symbols-outlined text-3xl mb-1">cloud_upload</span>
                  <span className="text-xs font-medium">Change Image</span>
                </div>
              </div>
              <p className="text-[10px] text-gray-500 text-center font-medium">Recommended size: 800x800px. Max 2MB.</p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Availability</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    className="sr-only peer" 
                    type="checkbox" 
                    checked={formData.availability}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      availability: e.target.checked,
                      status: e.target.checked ? 'In Stock' : 'Out of Stock'
                    }))}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <p className="text-xs text-gray-500 leading-snug">Currently visible to customers and available for ordering.</p>
            </div>

            <button type="button" className="w-full flex items-center justify-between p-3 rounded-lg text-sm text-gray-600 hover:bg-white transition-colors border border-transparent hover:border-primary/10">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">settings</span>
                Advanced Settings
              </span>
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </form>

        <footer className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-primary/10">
          <button 
            type="button" 
            onClick={() => { if(item) onDelete(item.id); onClose(); }}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-lg">delete</span>
            Delete Item
          </button>
          <div className="flex items-center gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              onClick={() => onSave(formData)}
              className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-[#0d1b11] font-black text-sm rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">save</span>
              Save Changes
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default EditItemModal;
