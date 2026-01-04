'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, MapPin, Award, Calendar, Mail, Phone, Globe, Instagram, Twitter, Youtube, ExternalLink, Heart, Share2, Eye, ChevronLeft, ChevronRight, X, Play, Download, Briefcase, Trophy, Newspaper, Users } from 'lucide-react';
import Link from 'next/link';

export default function PortfolioPage({ params }: { params: { id: string } }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data - in real app, this would come from API based on params.id
  const portfolio = {
    id: params.id,
    name: 'Emma Rodriguez',
    category: 'actor',
    tagline: 'Award-winning actress breaking boundaries in cinema',
    bio: 'Emma Rodriguez is a versatile actress known for her powerful performances in both independent films and major blockbusters. With over a decade in the industry, she has captivated audiences worldwide with her compelling storytelling and emotional depth. Emma is passionate about diverse representation in Hollywood and actively supports emerging filmmakers through her production company.',
    location: 'Los Angeles, CA',
    email: 'emma@management.com',
    phone: '+1 (555) 123-4567',
    website: 'https://emmarodriguez.com',
    avatarUrl: '/Emma Rodriguez.png',
    coverImageUrl: 'https://images.unsplash.com/photo-1489599511320-73b3b3c6c1c4?w=1200&h=400&fit=crop',
    followers: '2.1M',
    rating: 4.9,
    achievements: [
      {
        id: 1,
        title: 'Academy Award for Best Actress',
        description: 'For outstanding performance in "Breaking Chains"',
        date: '2024-03-10',
        category: 'award',
        organization: 'Academy of Motion Picture Arts and Sciences',
        imageUrl: 'https://images.unsplash.com/photo-1489599511320-73b3b3c6c1c4?w=200&h=200&fit=crop'
      },
      {
        id: 2,
        title: 'Golden Globe Winner',
        description: 'Best Actress in a Motion Picture Drama',
        date: '2024-01-15',
        category: 'award',
        organization: 'Hollywood Foreign Press Association'
      },
      {
        id: 3,
        title: 'BAFTA Nomination',
        description: 'Nominated for Best Leading Actress',
        date: '2023-12-08',
        category: 'nomination',
        organization: 'British Academy of Film and Television Arts'
      }
    ],
    gallery: [
      {
        id: 1,
        title: 'Red Carpet - Oscars 2024',
        imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=800&h=1000&fit=crop',
        category: 'event',
        description: 'Oscar night glamour'
      },
      {
        id: 2,
        title: 'Behind the Scenes - Breaking Chains',
        imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=600&fit=crop',
        category: 'behind-scenes',
        description: 'On set during filming'
      },
      {
        id: 3,
        title: 'Headshot - Professional',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
        category: 'headshot',
        description: 'Professional headshot'
      },
      {
        id: 4,
        title: 'Personal Moment',
        imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=1000&fit=crop',
        category: 'personal',
        description: 'Off-duty moments'
      }
    ],
    pressMentions: [
      {
        id: 1,
        title: 'Emma Rodriguez: The New Face of Independent Cinema',
        publication: 'Variety',
        date: '2024-02-15',
        excerpt: 'Rodriguez delivers a career-defining performance that showcases her incredible range and emotional depth.',
        url: '#'
      },
      {
        id: 2,
        title: 'Breaking Boundaries: Emma Rodriguez\'s Journey',
        publication: 'The Hollywood Reporter',
        date: '2024-01-20',
        excerpt: 'From humble beginnings to Oscar glory, Rodriguez\'s story inspires a new generation of actors.',
        url: '#'
      },
      {
        id: 3,
        title: 'Emma Rodriguez Named Variety\'s Breakthrough Award Winner',
        publication: 'Variety',
        date: '2023-11-10',
        excerpt: 'The actress receives recognition for her groundbreaking work in diverse storytelling.',
        url: '#'
      }
    ],
    experience: [
      {
        id: 1,
        company: 'Breaking Chains Productions',
        position: 'Lead Actress',
        description: 'Starred in the critically acclaimed film that won multiple awards at major film festivals.',
        startDate: '2023-06-01',
        endDate: '2024-02-28',
        location: 'Los Angeles, CA'
      },
      {
        id: 2,
        company: 'Midnight Studios',
        position: 'Supporting Actress',
        description: 'Played a complex character in this psychological thriller that premiered at Sundance.',
        startDate: '2022-09-01',
        endDate: '2023-03-15',
        location: 'Vancouver, Canada'
      }
    ],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/emma_rodriguez', username: '@emma_rodriguez', followers: '2.1M' },
      { platform: 'twitter', url: 'https://twitter.com/emma_rodriguez', username: '@emma_rodriguez', followers: '850K' },
      { platform: 'youtube', url: 'https://youtube.com/emma_rodriguez', username: 'Emma Rodriguez', followers: '1.2M' },
      { platform: 'imdb', url: 'https://imdb.com/name/nm1234567', username: 'nm1234567' }
    ]
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % portfolio.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + portfolio.gallery.length) % portfolio.gallery.length);
  };

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-xl border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Discover</span>
            </Link>
            <div className="flex items-center space-x-4">
              <button className="px-6 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="px-6 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-12">
        <div className="absolute inset-0">
          <img
            src={portfolio.coverImageUrl}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-end gap-8 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0"
            >
              <img
                src={portfolio.avatarUrl}
                alt={portfolio.name}
                className="w-32 h-40 lg:w-48 lg:h-64 object-cover rounded-2xl shadow-2xl border-4 border-white/20"
              />
            </motion.div>

            <div className="flex-grow">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-4"
              >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium capitalize">
                    {portfolio.category.replace('-', ' ')}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white text-sm">{portfolio.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-300 text-sm">
                    <Eye className="w-4 h-4" />
                    <span>2.3K views</span>
                  </div>
                </div>

                <h1 className="text-4xl lg:text-6xl font-bold mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>
                  {portfolio.name}
                </h1>

                <p className="text-xl text-gray-300 mb-4 max-w-2xl">
                  {portfolio.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-6 text-gray-300 mb-6">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{portfolio.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{portfolio.followers} followers</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button className="btn-primary px-6 py-2">
                    Hire / Contact Management
                  </button>
                  <button className="btn-secondary px-6 py-2">
                    Download Portfolio
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-gray-800 mb-8">
            <nav className="flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: Users },
                { id: 'gallery', label: 'Gallery', icon: Globe },
                { id: 'achievements', label: 'Achievements', icon: Trophy },
                { id: 'press', label: 'Press', icon: Newspaper },
                { id: 'experience', label: 'Experience', icon: Briefcase }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-400'
                      : 'border-transparent text-gray-400 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div className="lg:col-span-2">
                  <div className="glass-card p-8 mb-8">
                    <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                      About {portfolio.name}
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {portfolio.bio}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <Mail className="w-5 h-5 text-purple-400" />
                          <span>{portfolio.email}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Phone className="w-5 h-5 text-purple-400" />
                          <span>{portfolio.phone}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <Globe className="w-5 h-5 text-purple-400" />
                          <a href={portfolio.website} className="hover:text-purple-400 transition-colors">
                            Website
                          </a>
                        </div>
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 text-purple-400" />
                          <span>{portfolio.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="glass-card p-6 mb-6">
                    <h4 className="text-lg font-semibold mb-4">Social Media</h4>
                    <div className="space-y-3">
                      {portfolio.socialLinks.map((social) => (
                        <a
                          key={social.platform}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            {social.platform === 'instagram' && <Instagram className="w-5 h-5 text-pink-400" />}
                            {social.platform === 'twitter' && <Twitter className="w-5 h-5 text-blue-400" />}
                            {social.platform === 'youtube' && <Youtube className="w-5 h-5 text-red-400" />}
                            {social.platform === 'imdb' && <Award className="w-5 h-5 text-yellow-400" />}
                            <span className="capitalize">{social.platform}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-400">{social.followers}</span>
                            <ExternalLink className="w-4 h-4 text-gray-400" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'gallery' && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {portfolio.gallery.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="celebrity-card cursor-pointer group"
                      onClick={() => openLightbox(index)}
                    >
                      <div className="relative overflow-hidden rounded-t-2xl">
                        <img
                          src={image.imageUrl}
                          alt={image.title}
                          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="text-center text-white">
                            <Play className="w-12 h-12 mx-auto mb-2" />
                            <p className="text-sm font-medium">View Full Size</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold mb-1">{image.title}</h4>
                        <p className="text-sm text-gray-400 capitalize">{image.category.replace('-', ' ')}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'achievements' && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {portfolio.achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="glass-card p-6"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-semibold mb-2">{achievement.title}</h4>
                        <p className="text-sm text-gray-400 mb-2">{achievement.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{achievement.organization}</span>
                          <span>{new Date(achievement.date).getFullYear()}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'press' && (
              <motion.div
                key="press"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {portfolio.pressMentions.map((mention, index) => (
                  <motion.div
                    key={mention.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="glass-card p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <h4 className="font-semibold mb-2">{mention.title}</h4>
                        <p className="text-gray-400 text-sm mb-3">{mention.excerpt}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="font-medium">{mention.publication}</span>
                          <span>{new Date(mention.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <a
                        href={mention.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 text-purple-400" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'experience' && (
              <motion.div
                key="experience"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {portfolio.experience.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="glass-card p-6"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-semibold mb-1">{exp.position}</h4>
                        <p className="text-purple-400 mb-2">{exp.company}</p>
                        <p className="text-sm text-gray-400 mb-3">{exp.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{exp.location}</span>
                          <span>
                            {new Date(exp.startDate).toLocaleDateString()} - {
                              exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'Present'
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Advertisement Section */}
      <section className="py-12 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gray-400 text-sm uppercase tracking-wider">Sponsored</p>
            <h3 className="text-2xl font-bold">Partner Brands</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <h4 className="font-semibold mb-2">Luxury Fashion Brand</h4>
              <p className="text-gray-400 text-sm">Exclusive partnerships with premium brands</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <h4 className="font-semibold mb-2">Tech Innovation</h4>
              <p className="text-gray-400 text-sm">Cutting-edge technology collaborations</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <h4 className="font-semibold mb-2">Beverage Partner</h4>
              <p className="text-gray-400 text-sm">Refreshing brand endorsements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            <div className="relative max-w-4xl max-h-screen p-4" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative">
                <img
                  src={portfolio.gallery[currentImageIndex].imageUrl}
                  alt={portfolio.gallery[currentImageIndex].title}
                  className="max-w-full max-h-screen object-contain rounded-lg"
                />

                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-4 text-center">
                <h4 className="text-xl font-semibold mb-2">{portfolio.gallery[currentImageIndex].title}</h4>
                <p className="text-gray-400">{portfolio.gallery[currentImageIndex].description}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
