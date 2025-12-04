


import  { useState } from 'react';
import { CreateBlogWithAI } from './CreateBlogWithAI';
import { CreateBlogWithoutAI } from './CreateBlogWithoutAI';

// Define the types for the current view state
type ViewMode = 'manual' | 'ai';

function Mixed() {
  // State to track which component is currently visible. Defaulting to 'ai' 
  // since AI generation is often the highlight.
  const [currentView, setCurrentView] = useState<ViewMode>('ai');

  return (
    // Outer container with a subtle background and padding
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* --- Card Header Section --- */}
        <header className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
            Content Create
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Choose your method: manual editing or powerful Gemini AI generation.
          </p>
        </header>

        {/* --- Main Content Card Container --- */}
        <div className="bg-white rounded-2xl shadow-[0_30px_60px_rgba(45,55,72,0.1)] p-6 sm:p-10 border border-gray-100">
          
          {/* --- Enhanced Tab Navigation Section (Pill Tabs) --- */}
          <div className="flex justify-center mb-10 p-2 bg-indigo-50 rounded-2xl">
            
            {/* AI Generation Button (Active Color: Indigo/Purple Gradient) */}
            <button
              onClick={() => setCurrentView('ai')}
              className={`
                px-8 py-3  font-bold rounded-xl  transition-all duration-300 w-full relative z-10
                ${
                  currentView === 'ai'
                    ? 'text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-200' // Active style with gradient
                    : 'text-gray-700 hover:bg-indigo-100' // Inactive style
                }
              `}
            >
              <span className="mr-2 ]">✨</span> AI Content Generator
            </button>

            {/* Manual Button (Active Color: Indigo/Purple Gradient) */}
            <button
              onClick={() => setCurrentView('manual')}
              className={`
                px-8 py-3  font-bold rounded-xl transition-all duration-300 w-full relative z-10
                ${
                  currentView === 'manual'
                    ? 'text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-lg shadow-purple-200' // Active style with gradient
                    : 'text-gray-700 hover:bg-indigo-100' // Inactive style
                }
              `}
            >
              <span className="mr-2">✍️</span> Manual Full Editor
            </button>
          </div>

          {/* --- Conditional Component Rendering --- */}
          {/* Ensure the components take up their full width for a cleaner look */}
          <div className="w-full pt-4"> 
            {currentView === 'manual' ? (
              <CreateBlogWithoutAI />
            ) : (
              <CreateBlogWithAI />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mixed;