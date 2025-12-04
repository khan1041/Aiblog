

import React, { useState } from 'react';
// Assuming these imports are correct based on your file structure
import BlogTable from './BlogTable';
import Mixed from '../admin/Mixed'; 

// --- Component Mapping & Data Definitions ---

interface NavItem {
    name: string;
    key: 'dashboard' | 'createPost' | 'profile'; 
    icon: React.ReactNode; 
}

// Map the navigation keys to the respective components
const componentMap: Record<NavItem['key'], React.FC> = {
    dashboard: BlogTable,
    createPost: Mixed,
    profile: BlogTable, // Placeholder
};

const navigation: NavItem[] = [
    { 
        name: 'Dashboard', 
        key: 'dashboard', 
        icon: (
            <svg className="w-5 h-5 mr-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 001 1h3M12 10v10a1 1 0 001 1h3m-10-9h10v-3h-10v3z" />
            </svg>
        )
    },
    { 
        name: 'Create Post', 
        key: 'createPost', 
        icon: (
            <svg className="w-5 h-5 mr-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    
];

// --- Main Layout Component ---

const AdminLayout: React.FC = () => {
    // State to manage the currently active view
    const [activeView, setActiveView] = useState<NavItem['key']>('dashboard');
    // State to manage the sidebar open/closed state on mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Get the component to render dynamically
    const ActiveComponent = componentMap[activeView];

    // Handler to switch view and close sidebar on mobile
    const handleNavigationClick = (key: NavItem['key']) => {
        setActiveView(key);
        // Automatically close the sidebar when an item is clicked on mobile
        if (isSidebarOpen) {
            setIsSidebarOpen(false);
        }
    };
    
    return (
        // Main container: full screen height, hidden overflow
        <div className="flex h-screen bg-gray-100 mt-1.5">


            {/* Backdrop for Mobile Sidebar (when open) */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-gray-100 bg-opacity-70 z-30 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Sidebar Container (More Visual Design) */}
            <aside 
                className={`
                    flex-shrink-0 w-64 bg-white shadow-2xl transition-all duration-300 ease-in-out
                    h-full fixed md:relative z-40
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                    flex flex-col border-r border-gray-200
                `}
            >
                {/* 🚀 ENHANCEMENT: Sidebar Header/Branding Area */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 md:hidden">
                    <h2 className="text-xl font-bold text-indigo-600">Admin Panel</h2>
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                         {/* X Close Icon */}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
              

                {/* Navigation Links (Scrollable) */}
                <div className="flex flex-col flex-1 overflow-y-auto pt-6 px-2">
                    <nav className="space-y-1">
                        {navigation.map((item) => {
                            const isActive = activeView === item.key;

                            const buttonClasses = isActive 
                                ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm' // Enhanced Active state 
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'; // Enhanced Hover state 

                            return (
                                <button 
                                    key={item.key}
                                    onClick={() => handleNavigationClick(item.key)}
                                    className={`
                                        ${buttonClasses}
                                        group w-full text-left flex items-center p-3 text-sm rounded-lg
                                        transition duration-150 ease-in-out transform hover:scale-[1.01]
                                    `}
                                >
                                    {item.icon}
                                    {item.name}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-y-auto">

                {/* Top Bar for Mobile Toggle */}
                <header className="bg-white shadow h-16 flex items-center justify-between p-4 md:hidden sticky top-0 z-10">
                    <h1 className="text-lg font-semibold text-gray-800">{navigation.find(item => item.key === activeView)?.name}</h1>
                    {/* Hamburger Menu Button */}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                        {/* Hamburger Icon */}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isSidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                        </svg>
                    </button>
                </header>

                {/* Content Padding and Dynamic Component */}
                <main className="flex-1 p-4 md:p-8">
                    <ActiveComponent />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;