
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  restaurantName: string;
}

const Navbar: React.FC<NavbarProps> = ({ restaurantName }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-amber-600">
              {restaurantName}
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link to="/" className="text-gray-700 hover:text-amber-600 transition">الرئيسية</Link>
            <Link to="/menu" className="text-gray-700 hover:text-amber-600 transition">القائمة</Link>
            <Link to="/about" className="text-gray-700 hover:text-amber-600 transition">من نحن</Link>
            <Link to="/contact" className="text-gray-700 hover:text-amber-600 transition">اتصل بنا</Link>
            <Link to="/admin" className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition">لوحة التحكم</Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2">
          <Link to="/" className="block text-gray-700 py-2" onClick={() => setIsOpen(false)}>الرئيسية</Link>
          <Link to="/menu" className="block text-gray-700 py-2" onClick={() => setIsOpen(false)}>القائمة</Link>
          <Link to="/about" className="block text-gray-700 py-2" onClick={() => setIsOpen(false)}>من نحن</Link>
          <Link to="/contact" className="block text-gray-700 py-2" onClick={() => setIsOpen(false)}>اتصل بنا</Link>
          <Link to="/admin" className="block bg-amber-600 text-white text-center py-2 rounded-lg" onClick={() => setIsOpen(false)}>لوحة التحكم</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
