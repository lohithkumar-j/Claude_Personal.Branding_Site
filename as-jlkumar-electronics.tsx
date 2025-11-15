import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, Moon, Sun, ChevronRight, Star, Zap, Shield, Truck, Heart, User } from 'lucide-react';

export default function ASJLKumarWebsite() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { name: 'Mobiles', icon: '📱', count: 156 },
    { name: 'Laptops', icon: '💻', count: 89 },
    { name: 'Audio', icon: '🎧', count: 234 },
    { name: 'Smart Devices', icon: '⌚', count: 112 },
    { name: 'Gaming', icon: '🎮', count: 178 },
    { name: 'Accessories', icon: '🔌', count: 456 }
  ];

  const products = [
    {
      id: 1,
      name: 'AS Ultra Pro Max',
      category: 'Mobiles',
      price: '₹89,999',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      rating: 4.9,
      tag: 'New',
      desc: '6.7" AMOLED, 200MP Camera, 5G'
    },
    {
      id: 2,
      name: 'JLK PowerBook Elite',
      category: 'Laptops',
      price: '₹1,24,999',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      rating: 4.8,
      tag: 'Bestseller',
      desc: 'M3 Pro Chip, 32GB RAM, 14" Retina'
    },
    {
      id: 3,
      name: 'AS AirBuds Pro',
      category: 'Audio',
      price: '₹18,999',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      rating: 4.7,
      tag: 'Hot',
      desc: 'Active Noise Cancellation, 48hr Battery'
    },
    {
      id: 4,
      name: 'JLK Watch Ultra',
      category: 'Smart Devices',
      price: '₹45,999',
      image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      rating: 4.9,
      tag: 'New',
      desc: 'Titanium Build, Health Tracking, GPS'
    },
    {
      id: 5,
      name: 'AS Gaming Beast',
      category: 'Gaming',
      price: '₹2,15,999',
      image: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      rating: 5.0,
      tag: 'Pro',
      desc: 'RTX 4090, i9-14900K, 165Hz Display'
    },
    {
      id: 6,
      name: 'JLK Charge Station',
      category: 'Accessories',
      price: '₹5,999',
      image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      rating: 4.6,
      tag: 'Trending',
      desc: '4-in-1 Wireless Charging Hub'
    }
  ];

  const features = [
    { icon: <Truck className="w-8 h-8" />, title: 'Free Delivery', desc: 'On orders above ₹50,000' },
    { icon: <Shield className="w-8 h-8" />, title: '2 Year Warranty', desc: 'Extended protection' },
    { icon: <Zap className="w-8 h-8" />, title: '24/7 Support', desc: 'Always here to help' }
  ];

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const ProductCard = ({ product }) => (
    <div 
      onClick={() => setSelectedProduct(product)}
      className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:scale-105 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      } shadow-lg hover:shadow-2xl`}
    >
      <div className="absolute top-4 right-4 z-10">
        <Heart className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      {product.tag && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full">
          {product.tag}
        </div>
      )}
      <div 
        className="h-64 flex items-center justify-center text-white text-4xl font-bold"
        style={{ background: product.image }}
      >
        {product.category === 'Mobiles' && '📱'}
        {product.category === 'Laptops' && '💻'}
        {product.category === 'Audio' && '🎧'}
        {product.category === 'Smart Devices' && '⌚'}
        {product.category === 'Gaming' && '🎮'}
        {product.category === 'Accessories' && '🔌'}
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{product.rating}</span>
        </div>
        <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {product.name}
        </h3>
        <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {product.desc}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {product.price}
          </span>
          <button className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white hover:scale-110 transition-transform">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const ProductDetailModal = ({ product, onClose }) => {
    if (!product) return null;
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75 backdrop-blur-sm" onClick={onClose}>
        <div 
          className={`max-w-4xl w-full rounded-3xl overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-white'} shadow-2xl`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div 
              className="h-96 rounded-2xl flex items-center justify-center text-white text-6xl"
              style={{ background: product.image }}
            >
              {product.category === 'Mobiles' && '📱'}
              {product.category === 'Laptops' && '💻'}
              {product.category === 'Audio' && '🎧'}
              {product.category === 'Smart Devices' && '⌚'}
              {product.category === 'Gaming' && '🎮'}
              {product.category === 'Accessories' && '🔌'}
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full">
                    {product.tag}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{product.rating}</span>
                  </div>
                </div>
                <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {product.name}
                </h2>
                <p className={`text-lg mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {product.desc}
                </p>
                <p className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {product.price}
                </p>
                <ul className={`space-y-2 mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-purple-600" />
                    Premium build quality
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-purple-600" />
                    2-year warranty included
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-purple-600" />
                    Free shipping and easy returns
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <button 
                  onClick={() => setCartCount(cartCount + 1)}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:shadow-lg transition-all"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={onClose}
                  className={`w-full py-4 ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'} font-bold rounded-full hover:shadow-lg transition-all`}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'}`}>
      <nav className={`fixed w-full z-40 transition-all duration-300 ${
        scrolled 
          ? darkMode 
            ? 'bg-black/90 backdrop-blur-lg shadow-lg' 
            : 'bg-white/90 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8">
              <div className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                AS JLKUMAR
              </div>
              <div className="hidden md:flex items-center gap-6">
                <button onClick={() => setCurrentPage('home')} className="hover:text-purple-600 transition-colors font-medium">Home</button>
                <button onClick={() => setCurrentPage('products')} className="hover:text-purple-600 transition-colors font-medium">Products</button>
                <button onClick={() => setCurrentPage('about')} className="hover:text-purple-600 transition-colors font-medium">About</button>
                <button onClick={() => setCurrentPage('support')} className="hover:text-purple-600 transition-colors font-medium">Support</button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button onClick={toggleDarkMode} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-xs flex items-center justify-center text-white">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className={`fixed inset-0 z-30 pt-20 ${darkMode ? 'bg-black' : 'bg-white'}`}>
          <div className="flex flex-col items-center gap-6 p-8">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="text-2xl font-bold">Home</button>
            <button onClick={() => { setCurrentPage('products'); setMobileMenuOpen(false); }} className="text-2xl font-bold">Products</button>
            <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="text-2xl font-bold">About</button>
            <button onClick={() => { setCurrentPage('support'); setMobileMenuOpen(false); }} className="text-2xl font-bold">Support</button>
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      {currentPage === 'home' && (
        <>
          <section className="pt-32 pb-20 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-transparent"></div>
            <div className="max-w-7xl mx-auto text-center relative z-10">
              <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white text-sm font-bold">
                Introducing Next-Gen Technology
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                Innovation Meets
                <br />
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Perfection
                </span>
              </h1>
              <p className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Experience the future of electronics with AS JLKUMAR. Premium devices crafted for those who demand excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
                >
                  Explore Products
                </button>
                <button className={`px-8 py-4 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'} font-bold rounded-full border-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-all transform hover:scale-105`}>
                  Watch Video
                </button>
              </div>
            </div>
          </section>

          <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl font-black text-center mb-12">Shop by Category</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {categories.map((cat, idx) => (
                  <div 
                    key={idx}
                    className={`group relative overflow-hidden rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'
                    } shadow-lg hover:shadow-2xl`}
                  >
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{cat.icon}</div>
                    <h3 className="font-bold text-lg mb-1">{cat.name}</h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{cat.count} products</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-4xl font-black">Featured Products</h2>
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="flex items-center gap-2 text-purple-600 font-bold hover:gap-4 transition-all"
                >
                  View All <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                  <div 
                    key={idx}
                    className={`text-center p-8 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}
                  >
                    <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 p-12 md:p-20 text-center text-white">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-black mb-4">Join AS JLKUMAR Family</h2>
                  <p className="text-xl mb-8 max-w-2xl mx-auto">Get exclusive access to new launches, special offers, and tech insights.</p>
                  <button className="px-8 py-4 bg-white text-purple-600 font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105">
                    Sign Up Now
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {currentPage === 'products' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-black mb-12">All Products</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {currentPage === 'about' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-black mb-8">About AS JLKUMAR</h1>
            <div className={`rounded-3xl p-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg space-y-6`}>
              <p className="text-lg leading-relaxed">
                Founded in 2020, AS JLKUMAR has revolutionized the electronics industry by combining cutting-edge technology with minimalist design philosophy.
              </p>
              <p className="text-lg leading-relaxed">
                Our mission is simple: create premium electronic devices that inspire creativity, boost productivity, and deliver unmatched performance.
              </p>
              <div className="grid md:grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">5M+</div>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Happy Customers</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">200+</div>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Products</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">50+</div>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Countries</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {currentPage === 'support' && (
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-black mb-12">Support Center</h1>
            <div className="grid md:grid-cols-2 gap-8">
              <div className={`rounded-3xl p-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className={`w-full p-4 rounded-xl ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100'} border-0 focus:ring-2 focus:ring-purple-600 outline-none`}
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className={`w-full p-4 rounded-xl ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100'} border-0 focus:ring-2 focus:ring-purple-600 outline-none`}
                  />
                  <textarea 
                    placeholder="Your Message" 
                    rows={4}
                    className={`w-full p-4 rounded-xl ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100'} border-0 focus:ring-2 focus:ring-purple-600 outline-none`}
                  ></textarea>
                  <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:shadow-lg transition-all">
                    Send Message
                  </button>
                </div>
              </div>
              <div className={`rounded-3xl p-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <h3 className="text-2xl font-bold mb-6">Quick Help</h3>
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <h4 className="font-bold mb-1">Warranty Policy</h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>2-year comprehensive warranty</p>
                  </div>
                  <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <h4 className="font-bold mb-1">Returns</h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>30-day hassle-free returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className={`py-12 px-4 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-black mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AS JLKUMAR
          </h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
            Redefining technology with innovation and elegance
          </p>
          <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            © 2025 AS JLKUMAR. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}