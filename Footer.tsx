
import React from 'react';
import { ContactInfo } from '../types';

interface FooterProps {
  restaurantName: string;
  contact: ContactInfo;
}

const Footer: React.FC<FooterProps> = ({ restaurantName, contact }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-amber-500 mb-4">{restaurantName}</h3>
          <p className="text-gray-400">نقدم أجود وأشهى المأكولات الشرقية والغربية بلمسة عصرية وجودة لا تضاهى.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">روابط سريعة</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#/menu" className="hover:text-amber-500 transition">قائمة الطعام</a></li>
            <li><a href="#/about" className="hover:text-amber-500 transition">من نحن</a></li>
            <li><a href="#/contact" className="hover:text-amber-500 transition">اتصل بنا</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4">تواصل معنا</h3>
          <ul className="space-y-2 text-gray-400">
            <li>{contact.address}</li>
            <li>هاتف: {contact.phone}</li>
            <li>واتساب: {contact.whatsapp}</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
        &copy; {new Date().getFullYear()} {restaurantName}. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
};

export default Footer;
