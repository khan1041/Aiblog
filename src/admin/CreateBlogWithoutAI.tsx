

// CreateBlogWithoutAI.tsx
import React, { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import axios from 'axios';

// Icon for the Editor (Feather icon)
const EditorIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="text-teal-500 w-6 h-6"
    >
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
    </svg>
);

interface ApiResponse {
  success: boolean;
  message: string;
}

// Adjust this endpoint to match your server's address if needed
const API_ENDPOINT = 'https://aiapp-ewdt.onrender.com/api/blog/manual'; 

export const CreateBlogWithoutAI: React.FC = () => {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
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

    if (!title || !content) { 
      setResponse({ success: false, message: 'Title and Main Content are required.' });
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('summary', summary);
    // Explicitly set flag to 'false' to ensure the backend uses manual mode
    formData.append('generateWithAI', 'false'); 
    
    if (file) {
      // Note: Changed key from 'file' to 'image' for consistency with common conventions 
      // and the AI component, ensure your backend middleware handles this key.
      formData.append('image', file);
    }

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post<ApiResponse>(API_ENDPOINT, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          // **IMPORTANT**: Include your auth token here if the route is protected
          'Authorization': token ? `Bearer ${token}` : '', 
        },
      });
      setResponse({ success: true, message: res.data.message });
      setTitle('');
      setContent('');
      setSummary('');
      setFile(null);
      // Optional: Reset file input visual if needed
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message || 'Blog creation failed due to network or server error.'
        : 'An unexpected error occurred.';
      setResponse({ success: false, message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-3xl shadow-[0_20px_50px_rgba(20,184,166,0.1)] border border-teal-100">
      
      {/* --- Header Section --- */}
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 border-b border-teal-200 pb-4 flex items-center">
        <EditorIcon />
        <span className="ml-3 text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-green-600">
          Manual Content Editor
        </span>
      </h2>
      
      {/* --- Response Message --- */}
      {response && (
        <div 
          className={`p-4 mb-6 rounded-xl text-base font-semibold transition-all duration-300 ${
            response.success 
              ? 'bg-teal-50 border border-teal-200 text-teal-700' 
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}
        >
          {response.message}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* --- Title Input --- */}
        <div>
          <label htmlFor="title-manual" className="block text-sm font-medium text-gray-700 mb-1">
            📌 Blog Title
          </label>
          <input
            id="title-manual"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-teal-500 focus:border-teal-500 transition duration-150"
            required
            placeholder="Your captivating post headline..."
          />
        </div>
        
        {/* --- Main Content Textarea --- */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
            📝 Main Content
          </label>
          <textarea
            id="content"
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-teal-500 focus:border-teal-500 transition duration-150"
            required
            placeholder="Start writing your detailed blog post here..."
          />
        </div>
        
        {/* --- Summary Input --- */}
        <div>
          <label htmlFor="summary" className="block text-sm font-medium text-gray-700 mb-1">
             Summary (Meta Description)
          </label>
          <input
            id="summary"
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-teal-500 focus:border-teal-500 transition duration-150"
            placeholder="A short, SEO-friendly description (optional)"
          />
        </div>
        
        {/* --- Image Upload --- */}
        <div>
          <label htmlFor="image-manual" className="block text-sm font-medium text-gray-700 mb-1">
            Featured Image (Photo must be provided)
          </label>
          <input
            id="image-manual"
            type="file"
            onChange={handleFileChange}
            accept="image/*"
            className="mt-1 block w-full text-sm text-gray-600
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-full file:border-0
                       file:text-sm file:font-semibold
                       file:bg-teal-50 file:text-teal-700
                       hover:file:bg-teal-100 cursor-pointer transition duration-150"
          />
        </div>
        
        {/* --- Submit Button --- */}
        <button
          type="submit"
          disabled={loading || !title || !content}
          className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-base font-bold text-white 
                     bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 
                     focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-offset-2 
                     disabled:opacity-50 disabled:cursor-not-allowed transition duration-300 mt-8"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating Post...
            </>
          ) : (
            '✅ Publish Blog Post Manually'
          )}
        </button>
      </form>
    </div>
  );
};