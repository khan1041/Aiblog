

// Hero.tsx
import React from 'react';
import { ArrowRight, Zap } from 'lucide-react'; 
import { Link } from 'react-router-dom';

const Hero: () => React.ReactElement = () => {
    const token = localStorage.getItem("token");

    // Define the category list as a strongly-typed string array
    // const categories: string[] = ['All', 'Technology', 'Startup', 'Lifestyle', 'Finance'];

    return (
        // Main container with light gradient background matching the image
        // Gradient: from-blue-50 (very light blue) via-indigo-50 (light lavender) to-white
        <div className="min-h-screen pt-8 pb-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* --- Header/Nav Section --- */}
                <header className="flex justify-between items-center mb-16">
                    <div className="flex items-center space-x-2">
                        {/* Logo/Icon */}
                        <Zap className="h-8 w-8 text-indigo-600" />
                        <span className="text-2xl font-bold text-gray-800">Quickblog</span>
                    </div>

                    {/* Admin Login/Dashboard Button */}
                    {token ? (
                        <Link to={`/dashboard`} className="flex items-center bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-lg">
                            DashBoard
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    ) : (
                        <Link to={`/login`} className="flex items-center bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-lg">
                            Login
                        </Link>
                    )}
                </header>
                {/* --------------------------- */}

                {/* --- Main Content --- */}
                <div className="text-center mt-20">

                    {/* AI Feature Badge */}
                    <div className="inline-flex items-center text-sm font-medium text-indigo-600 bg-indigo-100 rounded-full px-4 py-1.5 mb-8 shadow-sm">
                        New: AI feature integrated <span className="ml-2">✨</span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
                        Your own <span className="text-indigo-600">blogging</span> platform.
                    </h1>

                    {/* Subtitle/Description */}
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
                        This is your space to think out loud, to share what matters, and to write without filters. Whether it's one word or a thousand, your story starts right here.
                    </p>

                    {/* Search Bar and Button */}
                    <div className="flex justify-center mb-12">
                        <div className="flex w-full max-w-lg shadow-xl rounded-xl">
                            <input
                                type="text"
                                placeholder="search for blogs"
                                className="flex-grow p-4 text-base border-2 border-gray-200 rounded-l-xl focus:outline-none focus:border-indigo-500 transition duration-150"
                                style={{ backgroundColor: '#fff' }}
                            />
                            <button className="bg-indigo-600 text-white font-semibold py-4 px-8 rounded-r-xl hover:bg-indigo-700 transition duration-300">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Category Filters */}
                    {/* (Category filters section is commented out in the original code) */}

                </div>
                {/* ---------------------- */}

            </div>
        </div>
    );
};

export default Hero;