'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Palette, Upload, Globe, Star, CheckCircle, Zap, Search, Filter, TrendingUp, Mail, Share2, Instagram, Twitter, Youtube, Award, Calendar, MapPin, ChevronLeft, ChevronRight, Eye, Heart } from 'lucide-react';
import Link from 'next/link';

export default function CelebrityPortfolios() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [theme, setTheme] = useState('dark');

  const categories = [
    { id: 'all', name: 'All Celebrities', count: 1247 },
    { id: 'actor', name: 'Actors', count: 423 },
    { id: 'musician', name: 'Musicians', count: 289 },
    { id: 'influencer', name: 'Influencers', count: 356 },
    { id: 'athlete', name: 'Athletes', count: 179 },
    { id: 'model', name: 'Models', count: 198 },
    { id: 'public-speaker', name: 'Public Speakers', count: 87 }
  ];

  const featuredCelebrities = [
    {
      id: 1,
      name: 'Emma Rodriguez',
      category: 'actor',
      tagline: 'Award-winning actress breaking boundaries',
      image: '/Emma Rodriguez.png',
      location: 'Los Angeles, CA',
      achievements: 12,
      followers: '2.1M',
      rating: 4.9,
      isFeatured: true,
      isTrending: true
    },
    {
      id: 2,
      name: 'Marcus Chen',
      category: 'musician',
      tagline: 'Grammy-nominated producer & DJ',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop',
      location: 'New York, NY',
      achievements: 8,
      followers: '1.8M',
      rating: 4.8,
      isFeatured: true,
      isTrending: false
    },
    {
      id: 3,
      name: 'Zara Khan',
      category: 'influencer',
      tagline: 'Fashion icon & lifestyle creator',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
      location: 'London, UK',
      achievements: 15,
      followers: '3.2M',
      rating: 4.9,
      isFeatured: true,
      isTrending: true
    },
    {
      id: 4,
      name: 'Jordan Williams',
      category: 'athlete',
      tagline: 'Olympic gold medalist & philanthropist',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
      location: 'Chicago, IL',
      achievements: 6,
      followers: '950K',
      rating: 4.7,
      isFeatured: true,
      isTrending: false
    }
  ];

  const celebrities = [
    {
      id: 5,
      name: 'Sophia Patel',
      category: 'actor',
      tagline: 'Versatile actress with global appeal',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop',
      location: 'Mumbai, India',
      achievements: 9,
      followers: '1.4M',
      rating: 4.6
    },
    {
      id: 6,
      name: 'Alex Thompson',
      category: 'musician',
      tagline: 'Indie rock sensation & songwriter',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop',
      location: 'Nashville, TN',
      achievements: 5,
      followers: '780K',
      rating: 4.5
    },
    {
      id: 7,
      name: 'Luna Martinez',
      category: 'model',
      tagline: 'Runway star & beauty entrepreneur',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=600&fit=crop',
      location: 'Paris, France',
      achievements: 11,
      followers: '2.8M',
      rating: 4.8
    },
    {
      id: 8,
      name: 'David Kim',
      category: 'public-speaker',
      tagline: 'TED speaker & leadership coach',
      image: '/David Kim.png',
      location: 'San Francisco, CA',
      achievements: 7,
      followers: '650K',
      rating: 4.9
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredCelebrities.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredCelebrities.length) % featuredCelebrities.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const CelebrityCard = ({ celebrity, featured = false }: { celebrity: any, featured?: boolean }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`celebrity-card group cursor-pointer ${featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={celebrity.image}
          alt={celebrity.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 left-4 flex gap-2">
          {celebrity.isFeatured && (
            <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </span>
          )}
          {celebrity.isTrending && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Trending
            </span>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span className="text-sm">1.2K</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span className="text-sm">89</span>
              </div>
            </div>
            <button className="px-6 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{celebrity.name}</h3>
            <p className="text-purple-400 text-sm capitalize">{celebrity.category.replace('-', ' ')}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white text-sm">{celebrity.rating}</span>
          </div>
        </div>
        <p className="text-gray-300 text-sm mb-4">{celebrity.tagline}</p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1 text-gray-400 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{celebrity.location}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-400 text-sm">
            <Award className="w-4 h-4" />
            <span>{celebrity.achievements} awards</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">
            <span className="text-purple-400 font-semibold">{celebrity.followers}</span> followers
          </div>
          <Link href={`/portfolio/${celebrity.id}`}>
            <button className="btn-accent text-sm px-6 py-2">
              View Portfolio
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white" data-theme={theme}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-xl border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-8">
              <div className="text-2xl font-bold text-gradient">Pfolios</div>
              <div className="hidden md:flex space-x-8">
                <a href="#discover" className="text-gray-300 hover:text-white transition-colors">Discover</a>
                <a href="#trending" className="text-gray-300 hover:text-white transition-colors">Trending</a>
                <a href="#categories" className="text-gray-300 hover:text-white transition-colors">Categories</a>
                <a href="#newsletter" className="text-gray-300 hover:text-white transition-colors">Newsletter</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
              <button className="btn-primary px-6 py-2">
                Join as Creator
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-10" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium mb-8 backdrop-blur-sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              Discover the next big star
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
              Premium Celebrity
              <span className="block text-gradient">
                Portfolios
              </span>
            </h1>
            <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Explore exclusive portfolios of actors, musicians, influencers, athletes, and industry leaders.
              Discover talent, book appearances, and connect with tomorrow's stars today.
            </p>
          </motion.div>

          {/* Search Bar */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg mx-auto mb-8"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search celebrities, categories, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12 pr-4 py-2 text-base w-full"
              />
            </div>
          </motion.div> */}

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Carousel */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Featured Celebrities
            </h2>
            <p className="text-gray-400 text-lg">Meet the stars making waves in entertainment</p>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.9 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
              >
                {featuredCelebrities.map((celebrity, index) => (
                  <CelebrityCard key={celebrity.id} celebrity={celebrity} featured={index === currentSlide} />
                ))}
              </motion.div>
            </AnimatePresence>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="flex justify-center mt-8 space-x-2">
              {featuredCelebrities.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-purple-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Celebrity Grid */}
      <section id="discover" className="py-20 px-4 sm:px-4 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Discover Talent
            </h2>
            <p className="text-gray-400 text-lg">Explore portfolios from rising stars and industry veterans</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {celebrities.map((celebrity) => (
              <CelebrityCard key={celebrity.id} celebrity={celebrity} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="btn-primary px-6 py-2">
              Load More Celebrities
            </button>
          </div>
        </div>
      </section>

      {/* Advertisement Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gray-400 text-sm uppercase tracking-wider">Sponsored</p>
            <h3 className="text-2xl font-bold mt-2">Premium Partnerships</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Brand Collaboration</h4>
              <p className="text-gray-400">Exclusive partnership opportunities with top celebrities</p>
            </div>
            <div className="glass-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Event Booking</h4>
              <p className="text-gray-400">Book celebrity appearances for your next big event</p>
            </div>
            <div className="glass-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Talent Management</h4>
              <p className="text-gray-400">Connect with celebrity management teams directly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12"
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Stay in the Spotlight
            </h2>

            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Get exclusive access to new celebrity portfolios, industry insights, and booking opportunities.
              Join our community of talent scouts and entertainment professionals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field flex-1"
              />
              <button className="btn-primary px-6 py-2 whitespace-nowrap">
                Subscribe
              </button>
            </div>

            <p className="text-sm text-gray-400 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <p className="text-gray-400 mb-6 max-w-md">
                Discover and connect with the world's most talented celebrities. Premium portfolios for premium talent.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Platform</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Browse Celebrities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Talent</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Brands</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Celebrity Portfolios. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
