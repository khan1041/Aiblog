

// src/pages/Details.tsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // Use useNavigate for better navigation control
import axios from 'axios';
import { ArrowLeft, Quote } from 'lucide-react'; // Added Quote icon for the summary block

// --- Type Definition ---
interface BlogPost {
  _id: string;
  title: string;
  content: string;
  summary: string; // The field to be specially styled
  author: { _id: string, username: string };
  createdAt: string;
  // Assuming an image field exists for a feature image (optional, but good practice)
  image?: string; 
}

// Set your backend API base URL
const API_BASE_URL = 'https://aiapp-ewdt.onrender.com/api/blog/singale';

// --- Component ---
const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate(); // Hook for programmatic navigation

  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // --- Data Fetching Logic (Unchanged) ---
  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) {
        setError("Blog ID is missing from the URL.");
        setLoading(false);
        return;
      }

      const token = localStorage.getItem('token');

      try {
        const response = await axios.get(`${API_BASE_URL}/${id}`, {
          headers: {
            ...(token && { 'Authorization': `Bearer ${token}` })
          }
        });

        setBlog(response.data);
        setError(null);

      } catch (err: any) {
        console.error('Error fetching blog post:', err);
        const errorMessage = err.response?.data?.message || 'Failed to fetch blog post.';
        setError(errorMessage);
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  // --- Rendering States (Unchanged) ---
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-2xl font-semibold text-indigo-500 animate-pulse">Loading Blog Post...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-red-50 p-4">
        <div className="p-8 max-w-lg mx-auto bg-white rounded-xl shadow-2xl text-center border-t-4 border-red-500">
          <p className="text-2xl font-bold text-red-600 mb-2">Error</p>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => navigate(-1)} // Use navigate(-1)
            className="mt-4 px-4 py-2 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!blog) return null;

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // --- Successful Render (Blog Data Found) ---
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-xl">
        
        {/* Optional: Feature Image */}
        {blog.image && (
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-80 object-cover rounded-t-xl mb-8"
          />
        )}
        
        {/* Main Content Container */}
        <div className='p-8 md:p-12 lg:p-16'>

          {/* Back to Posts Button */}
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition duration-150 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to posts
          </button>
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            {blog.title}
          </h1>
          
          {/* Metadata */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-md text-gray-500 mb-10 pb-4 border-b">
            <p className="mb-2 sm:mb-0">
              By <span className="font-bold text-indigo-700">{blog.author?.username || 'Unknown Author'}</span>
            </p>
            <p>
              Published on <time dateTime={blog.createdAt} className="font-bold">{formattedDate}</time>
            </p>
          </div>

          {/* 1. **SPECIAL DESIGN: SUMMARY SECTION** */}
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 md:p-8 mb-12 rounded-lg shadow-inner">
            <h3 className="flex items-center text-2xl font-bold text-indigo-800 mb-4">
              <Quote className="w-6 h-6 mr-3 text-indigo-500 transform rotate-180" /> 
              Key Takeaway
            </h3>
            <div className="text-xl italic text-gray-700 leading-relaxed">
              {/* Ensure summary is parsed correctly */}
              {blog.summary.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-3">{paragraph}</p>
              ))}
            </div>
          </div>
          
          {/* A visual divider for the main content */}
          <hr className="border-gray-200 mb-12" />

          {/* 2. **CONTENT SECTION** */}
          <div className="text-lg text-gray-800 leading-relaxed prose prose-indigo max-w-none">
            {/* The 'prose' class from @tailwindcss/typography enhances the styling of HTML content 
                (e.g., paragraphs, lists, headers) for better reading experience. 
                If you are using plain text with line breaks, the split('\n') is still necessary. */}
            
            {blog.content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-6 first-letter:text-3xl first-letter:font-bold first-letter:mr-1 first-letter:text-indigo-600">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Back Button at the bottom */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center px-6 py-3 bg-indigo-500 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-600 transition duration-300 transform hover:scale-105"
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Back to posts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;