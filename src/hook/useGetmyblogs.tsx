




//my posts api call with global undifind error with out refesh page and data show in real time
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../context/userContext';

interface Blog {

    id: number;
    title: string;
    content: string;
    author: string;
    createdAt: string;
    updatedAt: string;
}

const useGetMyBlogs = () => {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const { user } = useUser();
    console.log("User in useGetMyBlogs:", user);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await axios.get(`https://aiapp-ewdt.onrender.com/api/blog/myblogs`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                });
                
                setBlogs(response.data);
            } catch (error) {
                console.error('Error fetching blogs:', error);
            }
        };

        if (user) {
            fetchBlogs();
        }
    }, [user]);

    return blogs;
};

export default useGetMyBlogs;













