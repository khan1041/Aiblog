

import React, { useState } from 'react';
import { useUser } from '../context/userContext';

// Define the type for the component's props (if any were needed)
// interface NavbarProps {
//   user: { name: string; avatarUrl: string };
//   onLogout: () => void;
// }

const Navbar: React.FC = () => {
    // State to toggle the mobile menu's visibility
    const [isMenuOpen, setIsMenuOpen] = useState(false);
        const{logout}=useUser()
    // Handler for the logout button (replace with actual logic)
    const handleLogout = () => {
        logout()
        // Add your actual logout logic here (e.g., calling an API, clearing tokens)
    };

    return (
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    {/* Logo Section (Left) */}
                    <div className="flex-shrink-0">
                        <a href="/" className="text-xl font-bold text-gray-800">
                            Your Logo
                        </a>
                    </div>
                    
                    {/* Desktop Menu & Logout Button (Right) */}
                    <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
                        {/* Navigation Links (Optional) */}
                        <a href="/" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Home</a>
                        
                        {/* Logout Button */}
                        <button 
                            onClick={handleLogout}
                            className="bg-red-600 text-white hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out"
                        >
                            Logout
                        </button>
                    </div>

                    {/* Mobile Menu Button (Hamburger) - Visible on small screens */}
                    <div className="sm:hidden">
                        <button 
                            type="button" 
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500" 
                            aria-controls="mobile-menu" 
                            aria-expanded={isMenuOpen}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <span className="sr-only">Open main menu</span>
                            
                            {/* Icon when menu is closed (Hamburger) */}
                            <svg 
                                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`} 
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            
                            {/* Icon when menu is open (X) */}
                            <svg 
                                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`} 
                                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Shown/Hidden based on isMenuOpen state */}
            <div className={`${isMenuOpen ? 'block' : 'hidden'} sm:hidden`}>
                <div className="px-2 pt-2 pb-3 space-y-1">
                    <a href="/" className="text-gray-800 hover:bg-gray-200 block px-3 py-2 rounded-md text-base font-medium">Home</a>
                    
                    {/* Logout Button for Mobile */}
                    <button 
                        onClick={handleLogout}
                        className="w-full text-left bg-red-600 text-white hover:bg-red-700 block px-3 py-2 rounded-md text-base font-medium mt-2 transition duration-150 ease-in-out"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

