



import { useState, useEffect } from 'react';

// Define the interfaces (same as the previous answer)
interface Author {
    _id: string;
    username: string;
    email: string;
}

interface BlogPost {
    _id: string;
    title: string;
    content: string;
    author: Author;
    createdAt: string;
    updatedAt: string;
}

interface ApiResponse {
    success: boolean;
    count: number;
    data: BlogPost[];
}

const API_URL = 'https://aiapp-ewdt.onrender.com/api/blog/getall'; // Your API endpoint

const useAllBlogsFetch = () => {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBlogs = async () => {
            // 1. Retrieve the token from localStorage
            const token = localStorage.getItem('token'); 
            
            if (!token) {
                // Handle the case where the user isn't logged in/token is missing
                setError('Authentication token not found. Please log in.');
                setLoading(false);
                return;
            }

            try {
                // 2. Configure the request with the Authorization header
                const response = await fetch(API_URL, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        // IMPORTANT: Add the Bearer Token to the Authorization header
                        'Authorization': `Bearer ${token}` 
                    },
                });

                // 3. Handle HTTP errors (401, 403, 500 etc.)
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
                }

                // 4. Parse the successful JSON response
                const result: ApiResponse = await response.json();

                if (result.success) {
                    setBlogs(result.data);
                } else {
                    setError('Failed to fetch blogs: API reported failure.');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unknown error occurred.');
                console.error('Fetching blogs error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []); 

    return { blogs, loading, error };
};

export default useAllBlogsFetch;















