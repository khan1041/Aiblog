


import  { useEffect, useState } from 'react'
import useGetMyBlogs from '../hook/useGetmyblogs'

export default function BlogTable() {
  const initial = useGetMyBlogs() || []
  const [blogs, setBlogs] = useState<any[]>(initial)
  const [isLoading, setIsLoading] = useState(false) // State to manage loading/deletion

  useEffect(() => {
    setBlogs(initial)
  }, [initial])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post? This action cannot be undone.')) return

    setIsLoading(true)
    const token = localStorage.getItem('token')
    try {
      const res = await fetch(`https://aiapp-ewdt.onrender.com/api/blog/delete/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        }
      })

      const payload = await res.json().catch(() => ({}))
      if (!res.ok) {
        console.error('Delete failed', payload)
        alert(payload.message || 'Failed to delete post')
        return
      }

      // remove deleted blog from local state (real-time update)
      setBlogs(prev => prev.filter(b => b._id !== id))
    } catch (err) {
      console.error('Error deleting blog', err)
      alert('Error deleting blog')
    } finally {
      setIsLoading(false)
    }
  }
  
  // Custom Status Badge Generator (Always showing Published as requested previously)
  const getStatusBadge = () => {
    const className = 'bg-green-100 text-green-800' // Always green badge
    const text = 'Published' // Always "Published" text

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider ${className}`}>
        {text}
      </span>
    )
  }

  // Helper component for mobile view (Card)
  const MobileBlogCard = ({ blog }: { blog: any }) => {
    const blogData = blog as any
    const imgSrc = blogData.image || blogData.imageUrl || blogData.cloudinary_url || ''
    const date = blog.createdAt ? new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'

    return (
      <div className="bg-white p-4 mb-4 rounded-xl shadow-lg border border-gray-100">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{blog.title}</h3>
          {getStatusBadge()} 
        </div>
        
        <div className="flex items-center space-x-4 mb-4">
          {imgSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img 
              src={imgSrc} 
              alt={blog.title} 
              className="w-16 h-16 object-cover rounded-lg flex-shrink-0" 
            />
          ) : (
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center text-sm text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-9-2h.01M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
            </div>
          )}
          <div>
            <p className="text-sm text-gray-500">
              Created: <span className="font-medium text-gray-600">{date}</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">ID: {blog._id.substring(0, 8)}...</p>
          </div>
        </div>

        {/* 💡 ACTIONS SECTION: ONLY DELETE BUTTON REMAINS */}
        <div className="flex justify-end pt-3 border-t border-gray-100">
          <button
            onClick={() => handleDelete(blog._id)}
            className="text-sm font-medium text-red-600 hover:text-red-800 transition duration-150 px-3 py-1 rounded-md bg-red-50 hover:bg-red-100"
            type="button"
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete Post'}
          </button>
        </div>
      </div>
    )
  }

  // --- MAIN RENDER ---
  return (
    <div className="p-4 sm:p-6 lg:p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 pb-2">
        My All Posts
      </h1>
      
      {/* Mobile View - Cards (visible on screens < sm) */}
      <div className="sm:hidden">
        {blogs.length === 0 ? (
          <div className="p-6 text-center text-gray-500 bg-white rounded-xl shadow">No posts found.</div>
        ) : (
          blogs.map(blog => <MobileBlogCard key={blog._id} blog={blog} />)
        )}
      </div>

      {/* Desktop View - Table (visible on screens >= sm) */}
      <div className="hidden sm:block overflow-x-auto shadow-2xl rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-20">Preview</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Title</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
              <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">Status</th>
              {/* 💡 REMOVED EDIT BUTTON HEADER */}
              <th className="py-3 px-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {blogs.length === 0 ? (
                <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-sm text-gray-500">
                        No blog posts found. Time to create something great!
                    </td>
                </tr>
            ) : (
              blogs.map((blog) => {
                const blogData = blog as any
                const imgSrc = blogData.image || blogData.imageUrl || blogData.cloudinary_url || ''
                const date = blog.createdAt ? new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'
                
                return (
                  <tr key={blog._id} className="hover:bg-indigo-50/20 transition duration-150 ease-in-out">
                    
                    {/* Image Preview */}
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {imgSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={imgSrc} 
                          alt={blog.title} 
                          className="w-14 h-14 object-cover rounded-md border border-gray-200" 
                        />
                      ) : (
                        <div className="w-14 h-14 bg-gray-100 rounded-md flex items-center justify-center text-xs text-gray-400">
                           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-9-2h.01M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                        </div>
                      )}
                    </td>
                    
                    {/* Title */}
                    <td className="py-3 px-4 text-sm font-semibold text-gray-800 max-w-xs truncate">
                        {blog.title}
                    </td>
                    
                    {/* Date */}
                    <td className="py-3 px-4 text-sm text-gray-500">
                        {date}
                    </td>
                    
                    {/* Status Badge */}
                    <td className="py-3 px-4 text-sm">
                        {getStatusBadge()}
                    </td>
                    
                    {/* 💡 ACTIONS: ONLY DELETE BUTTON REMAINS */}
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(blog._id)}
                        className="text-red-600 hover:text-red-800 font-medium text-sm transition duration-150 ease-in-out px-3 py-1 rounded-md bg-red-50 hover:bg-red-100"
                        type="button"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Wait...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

