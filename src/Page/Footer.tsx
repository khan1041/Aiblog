
// Import a suitable icon from lucide-react to use as the "Quickblog" logo.
// 'Feather' is a good, clean choice for a blog/writing-related logo.
import { Feather } from 'lucide-react'; 

const footerLinks = {
  'Quick Links': ['Home', 'Best Sellers', 'Offers & Deals', 'Contact Us', 'FAQs'],
  'Need Help?': ['Delivery Information', 'Return & Refund Policy', 'Payment Methods', 'Track your Order', 'Contact Us'],
  'Follow Us': ['Instagram', 'Twitter', 'Facebook', 'YouTube'],
};

// Component definition remains without React.FC, as requested.
const Footer = () => { 
  // Common style for links
  const linkStyle = "text-sm text-gray-600 hover:text-indigo-600 transition-colors duration-200";

  return (
    <footer className="bg-white py-12 md:py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 lg:gap-16">
          
          {/* Column 1: Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              {/* Using the Lucide icon here */}
              <Feather 
                size={32} // Sets the size (equivalent to w-8 h-8)
                className="text-indigo-700" 
              /> 
              <span className="text-xl font-bold text-gray-900">Quickblog</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum unde quaerat eveniet cumque accusamus atque qui error quo enim fugiat?
            </p>
          </div>

          {/* Columns 2, 3, 4: Quick Links, Need Help?, Follow Us */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="md:col-span-1">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className={linkStyle}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <hr className="my-8 border-gray-200" />
        
        {/* Copyright Section */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Copyright 2025 &copy; QuickBlog GreatStack - All Right Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;