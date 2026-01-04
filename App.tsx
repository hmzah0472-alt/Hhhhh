
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import OrderPage from './pages/Order';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { storage } from './services/storage';
import { Product, AppSettings } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(storage.getProducts());
  const [settings, setSettings] = useState<AppSettings>(storage.getSettings());

  useEffect(() => {
    storage.saveProducts(products);
  }, [products]);

  useEffect(() => {
    storage.saveSettings(settings);
  }, [settings]);

  const appStyle = {
    fontFamily: `'${settings.fontFamily}', sans-serif`,
    '--primary-color': settings.primaryColor
  } as React.CSSProperties;

  return (
    <Router>
      <div className="flex flex-col min-h-screen transition-all duration-700" style={appStyle}>
        <Navbar restaurantName={settings.restaurantName} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home products={products} settings={settings} />} />
            <Route path="/menu" element={<Menu products={products} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact settings={settings} />} />
            <Route path="/order" element={<OrderPage settings={settings} />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/admin" 
              element={
                <Admin 
                  products={products} 
                  setProducts={setProducts} 
                  settings={settings} 
                  setSettings={setSettings} 
                />
              } 
            />
          </Routes>
        </main>
        <Footer restaurantName={settings.restaurantName} contact={settings.contact} />
      </div>
    </Router>
  );
};

export default App;
