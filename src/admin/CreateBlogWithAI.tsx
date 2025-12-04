

// CreateBlogWithAI.tsx
import React, { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import axios from 'axios';

// A simple SVG icon for the Gemini Logo



interface ApiResponse {
  success: boolean;
  message: string;
}

// Adjust this endpoint to match your server's address if needed
const API_ENDPOINT = 'https://aiapp-ewdt.onrender.com/api/blog/create'; 

export const CreateBlogWithAI: React.FC = () => {
  const [title, setTitle] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    } else {
      setFile(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    if (!title) {
      setResponse({ success: false, message: 'Blog title/prompt is required for AI generation.' });
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    // Flag to tell the backend to use the generateContent helper
    formData.append('generateWithAI', 'true'); 
    if (file) {
      // The key 'file' must match what your Multer/file handling middleware expects
      formData.append('file', file); 
    }

    try {
      const token = localStorage.getItem('token'); // Get token once
      const res = await axios.post<ApiResponse>(API_ENDPOINT, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          // **IMPORTANT**: Include your auth token here if the route is protected
          'Authorization': token ? `Bearer ${token}` : '', 
        },
      });
      setResponse({ success: true, message: res.data.message });
      setTitle('');
      setFile(null);
      // Note: Clearing file input in a controlled way requires a ref or re-rendering trick
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message || 'AI blog creation failed due to network or server error.'
        : 'An unexpected error occurred.';
      setResponse({ success: false, message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto my-10 p-10 bg-white rounded-3xl shadow-[0_30px_60px_rgba(40,40,90,0.1)] border border-gray-100">
      
      {/* --- Header with Gemini Logo and Gradient Text --- */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-extrabold text-gray-900 pb-2 flex items-center justify-center">
          <span className="ml-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-700">
            Intelligent Blog Creator
          </span>
        </h2>
        <p className="text-gray-500 mt-2 text-lg">
          Powered by Gemini: Generate a full blog post from a simple prompt.
        </p>
      </div>
      
      {/* --- Response Message --- */}
      {response && (
        <div 
          className={`p-4 mb-6 rounded-xl text-base font-semibold transition-all duration-300 ${
            response.success 
              ? 'bg-green-50 border border-green-300 text-green-800' 
              : 'bg-red-50 border border-red-300 text-red-800'
          }`}
        >
          {response.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* --- Title Input (The Prompt) --- */}
        <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-200">
          <label htmlFor="title" className="block text-lg font-bold text-indigo-800 mb-2">
            ✨ Blog Topic / Primary Prompt <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full px-5 py-3 border border-indigo-300 rounded-xl shadow-sm focus:ring-purple-500 focus:border-purple-500 text-gray-800 placeholder-gray-400 transition duration-150 text-base"
            placeholder="e.g., Explain the concept of Zero-Shot Learning in simple terms (2000 words)"
            required
          />
          <p className="mt-3 text-sm text-indigo-600">
            <span className="font-semibold">Tip:</span> Be specific! Include desired length, style, or key points.
          </p>
        </div>
        
        {/* --- Image Upload --- */}
        <div>
          <label htmlFor="image" className="block text-lg font-bold text-gray-700 mb-2">
            Featured Image (Photo must be provided)
          </label>
          <input
            id="image"
            type="file"
            onChange={handleFileChange}
            accept="image/*"
            className="mt-1 block w-full text-sm text-gray-600
                       file:mr-4 file:py-3 file:px-6
                       file:rounded-full file:border-0
                       file:text-base file:font-semibold
                       file:bg-purple-100 file:text-purple-700
                       hover:file:bg-purple-200 cursor-pointer transition duration-150"
          />
          {file && <p className="mt-2 text-sm text-gray-500">Selected file: <span className="font-medium text-gray-700">{file.name}</span></p>}
        </div>

        {/* --- AI Content Preview (Read-Only/Placeholder) --- */}
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <label className="block text-lg font-bold text-gray-700">
              📝 AI-Generated Summary 
            </label>
          
          </div>
          
          <div className="space-y-2">
            <label className="block text-lg font-bold text-gray-700">
              📖 AI-Generated Content Preview
            </label>
           
            <p className="text-sm text-gray-500">
              *The final content is generated on the server after you click the button. These are placeholders.
            </p>
          </div>
        </div>

        {/* --- Submit Button --- */}
        <button
          type="submit"
          disabled={loading || !title}
          className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-xl shadow-xl text-lg font-extrabold text-white 
                     bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                     focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-offset-2 
                     disabled:opacity-50 disabled:cursor-not-allowed transition duration-300"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Content... Please wait.
            </>
          ) : (
            '🚀 Generate and Create Blog Post'
          )}
        </button>
      </form>
      
    </div>
  );
};