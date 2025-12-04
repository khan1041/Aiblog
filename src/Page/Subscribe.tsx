



import React, { useState } from 'react';

const Subscribe: React.FC = () => {
    // State for the email input (optional, but good practice for handling input)
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Add your subscription logic here (e.g., API call)
        console.log('Subscribing with email:', email);
        alert(`Thank you for subscribing with ${email}!`);
        setEmail(''); // Clear the input after submission
    };

    return (
        // Main container: Centered content, light background for contrast
        <div className="py-20 px-4 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center">

                {/* Main Heading */}
                <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                    Never Miss a Blog!
                </h2>

                {/* Subtitle/Description */}
                <p className="text-lg sm:text-xl text-gray-600 mb-10">
                    Subscribe to get the latest blog, new tech, and exclusive news.
                </p>

                {/* Subscription Form */}
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        
                        {/* Email Input Field */}
                        <input
                            type="email"
                            placeholder="Enter your email id"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full sm:w-2/3 md:w-3/5 lg:w-4/5 px-6 py-4 
                                       text-lg border border-gray-300 rounded-lg 
                                       focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                                       shadow-md transition duration-200"
                        />

                        {/* Subscribe Button */}
                        <button
                            type="submit"
                            className="w-full sm:w-1/3 md:w-2/5 lg:w-1/5 px-6 py-4 
                                       text-lg font-semibold text-white 
                                       bg-indigo-500 rounded-lg 
                                       shadow-md hover:bg-indigo-600 
                                       focus:outline-none focus:ring-2 focus:ring-indigo-500 
                                       focus:ring-offset-2 transition duration-200"
                        >
                            Subscribe
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Subscribe;














