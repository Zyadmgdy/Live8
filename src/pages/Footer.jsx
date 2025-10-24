import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Heart, 
  Star, 
  Gift,
  ArrowUp,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  CreditCard,
  Shield,
  Truck,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'New Arrivals', icon: Sparkles, href: '/new' },
    { name: 'Best Sellers', icon: Star, href: '/bestsellers' },
    { name: 'Sale', icon: Gift, href: '/sale' },
    { name: 'Wishlist', icon: Heart, href: '/wishlist' }
  ];

  const customerService = [
    { name: 'Contact Support', href: '/contact' },
    { name: 'Shipping Info', href: '/shipping' },
    { name: 'Returns & Exchanges', href: '/returns' },
    { name: 'Size Guide', href: '/size-guide' },
    { name: 'Track Order', href: '/track' }
  ];

  const company = [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Press Kit', href: '/press' },
    { name: 'Affiliate Program', href: '/affiliates' }
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { icon: Youtube, href: '#', color: 'hover:text-red-500' }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '1M+', label: 'Products Delivered' },
    { number: '24/7', label: 'Support' },
    { number: '98%', label: 'Satisfaction' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-pink-500/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
      <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-purple-500/10 rounded-full blur-xl"></div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Stats Banner */}
        <div className="border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Sections */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <ShoppingBag className="h-6 w-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-slate-900"></div>
                </div>
                <div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    ShopStyle
                  </div>
                  <div className="text-pink-400 text-sm font-medium">Premium Shopping</div>
                </div>
              </div>
              
              <p className="text-white/70 mb-8 leading-relaxed">
                Your ultimate fashion destination. We blend style with technology to bring you 
                an unforgettable shopping experience.
              </p>

              {/* Contact Quick Actions */}
              <div className="space-y-3 mb-8">
                <a 
                  href="tel:+201070795098"
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Call Us</div>
                    <div className="text-white/60 text-sm">+20 107 079 5098</div>
                  </div>
                </a>
                
                <a 
                  href="https://wa.me/201070795098"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-white/60 text-sm">Instant Chat</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-pink-400" />
                Shop Fast
              </h3>
              <div className="space-y-4">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="flex items-center gap-3 text-white/70 hover:text-white transition-all duration-200 group hover:translate-x-1"
                  >
                    <link.icon className="h-4 w-4 text-pink-400" />
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-400" />
                Support
              </h3>
              <div className="space-y-3">
                {customerService.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-white/70 hover:text-white transition-colors duration-200 hover:underline"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Business Hours */}
              <div className="mt-6 p-4 bg-white/5 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-green-400" />
                  <span className="font-semibold text-sm">24/7 Available</span>
                </div>
                <div className="text-white/60 text-xs">Always here to help you</div>
              </div>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h3 className="font-bold text-lg mb-6">Stay in Style</h3>
              <p className="text-white/70 mb-4 text-sm">
                Get the latest trends and exclusive offers delivered to your inbox.
              </p>
              
              <form className="space-y-3 mb-6">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-white placeholder-white/40 text-sm transition-all duration-200"
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Subscribe Now
                </button>
              </form>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 ${social.color}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-white/10 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Security & Payments */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-white/60">
                  <Shield className="h-5 w-5 text-green-400" />
                  <span className="text-sm">Secure SSL Encryption</span>
                </div>
                <div className="flex items-center gap-3">
                  {['💳', '💰', '📱'].map((icon, index) => (
                    <div key={index} className="text-lg" title="Secure Payments">
                      {icon}
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Info */}
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Truck className="h-4 w-4 text-blue-400" />
                <span>Free shipping on orders over $50</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 bg-black/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Copyright */}
              <div className="text-white/50 text-sm">
                © {currentYear} ShopStyle. Crafted with ❤️ in Hurghada, Egypt
              </div>

              {/* Legal Links */}
              <div className="flex items-center gap-6 text-sm">
                {company.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Scroll to Top */}
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-200 group"
              >
                <span className="text-sm">Back to Top</span>
                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-pink-500 transition-colors duration-200">
                  <ArrowUp className="h-4 w-4" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Live Support Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <a
            href="https://wa.me/201070795098"
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200"
          >
            <MessageCircle className="h-6 w-6 text-white" />
          </a>
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-400 rounded-full border-2 border-slate-900 animate-ping"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;