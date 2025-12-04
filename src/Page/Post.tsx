

import useAllBlogsFetch from '../hook/getAllblogs'; 
import { Link } from 'react-router-dom';

// **1. Define the Blog interface**
// This is essential for type safety (TypeScript).
interface Blog {
  _id: string;
  image?: string;  // Optional property
  title: string;
  summary?: string; // Optional property
  // Add other properties if your blog object has them, e.g., author, date
}

// Assuming useAllBlogsFetch returns this shape:
// { blogs: Blog[], loading: boolean, error: string | null }

function Post() {
  // Use the defined interface for the hook's return type
  const { 
    blogs, 
    loading, 
    error 
  }: { blogs: Blog[]; loading: boolean; error: string | null } = useAllBlogsFetch();

  // 1. Loading State
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  // 2. Error State (Robust TypeScript Handling)
  if (error) {
    let errorMessage: string = 'An unknown error occurred';

    if (typeof error === 'string') {
      errorMessage = error;
    } else if (
        error && 
        typeof error === 'object' && 
        'message' in error && 
        typeof (error as { message: string }).message === 'string'
    ) {
      // Type assertion is used here to safely access the 'message' property
      errorMessage = (error as { message: string }).message; 
    }

    return (
      <div className="text-center p-8 text-red-600 font-semibold">
        Error loading posts: {errorMessage}
      </div>
    );
  }
  
  // 3. Empty State
  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center p-8 text-gray-500 font-semibold">
        No posts found.
      </div>
    );
  }


  // 4. Success State (Rendering the Grid)
  return (
    // Responsive Grid Wrapper
    <div className='bg-gray-50 min-h-screen'>
      <div  className='flex justify-center'>
        {/* Responsive Grid: 1 column on small, 2 on medium, 3 on large, 3 on extra-large */}
        <div className='grid grid-cols-1 w-[950px] justify-center 
                        sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 p-4 md:p-8'>
          
          {blogs.map((blog: Blog) => (
            <Link 
              to={`/details/${blog._id}`} 
              key={blog._id} 
              className="block w-full rounded-lg overflow-hidden shadow-xl 
                         hover:shadow-2xl transition duration-300 ease-in-out 
                         bg-white border border-gray-100"  
            >
              {/* Blog Image Section */}
              <div className="relative">
                <img 
                  // **FIX 1: Safely handle 'image' being undefined (string | undefined)**
                  src={blog.image || ''} 
                  alt={blog.title} 
                  // Responsive Image: fixed height, object-cover for consistency
                  className="w-full h-48 object-cover" 
                />
              </div>

              {/* Blog Content Section */}
              <div className="p-4 flex flex-col justify-between h-full">
                {/* Title */}
                <h2 className="font-bold text-xl mb-2 text-gray-800 line-clamp-2">
                  {blog.title}
                </h2>

                {/* Summary/Excerpt */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {/* **FIX 2 & 3: Safely call substring/length on 'summary' (string | undefined)** */}
                  {blog.summary
                    ? (
                        typeof blog.summary === 'string'
                          ? `${blog.summary.substring(0, 150)}${blog.summary.length > 150 ? '...' : ''}`
                          : 'No summary available.'
                      )
                    : 'No summary available.'
                  }
                </p>
                
                {/* "Read More" link indicator */}
                <div className="text-blue-600 font-semibold hover:text-blue-800 transition duration-150 mt-auto">
                  Read More &rarr;
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Post;