'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentSchoolIndex, setCurrentSchoolIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredSchools = [
    {
      id: 1,
      name: 'Greenwood Academy',
      location: 'London, UK',
      tags: ['IB', 'Boarding', 'STEM'],
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Riverside International',
      location: 'Manchester, UK',
      tags: ['A-Levels', 'Arts', 'Sports'],
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Cambridge Prep School',
      location: 'Cambridge, UK',
      tags: ['GCSE', 'Academic Excellence'],
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Oxford Grammar',
      location: 'Oxford, UK',
      tags: ['Grammar', 'Traditional'],
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop',
    },
  ];

  const benefits = [
    {
      icon: '🔍',
      title: 'Discover Top Schools',
      description: 'Explore hundreds of leading schools all in one place, with detailed profiles and programs.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    },
    {
      icon: '📊',
      title: 'Compare Easily',
      description: 'Side-by-side comparisons of curriculum, facilities, fees, and admission requirements.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
    },
    {
      icon: '🤝',
      title: 'Meet Representatives',
      description: 'Connect directly with school admissions teams and get answers to your questions.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop',
    },
    {
      icon: '💼',
      title: 'Expert Guidance',
      description: 'Access educational consultants and advisors to help make the right choice.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    },
    {
      icon: '🎯',
      title: 'Save Time',
      description: 'Visit multiple schools in one day instead of scheduling individual campus tours.',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
    },
    {
      icon: '🎁',
      title: 'Exclusive Offers',
      description: 'Special discounts and early application benefits available only at the expo.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    },
  ];

  const expoImages = [
    'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop',
  ];

  const faqs = [
    {
      question: 'When and where is the Schools Expo?',
      answer: 'The Schools Expo takes place on March 15-16, 2025 at the London ExCeL Centre, from 10:00 AM to 6:00 PM daily. Free entry tickets are available online or at the door.',
    },
    {
      question: 'Do I need to register in advance?',
      answer: 'While walk-ins are welcome, we highly recommend pre-registering online to skip queues, receive event updates, and access exclusive resources. Registration is completely free.',
    },
    {
      question: 'What types of schools will be represented?',
      answer: 'The expo features a diverse range of schools including independent schools, international schools, boarding schools, grammar schools, and specialized institutions covering all age groups from primary to secondary education.',
    },
    {
      question: 'Is there parking available?',
      answer: 'Yes, there is ample parking available at the venue. Pre-booked parking passes are available at a discounted rate. The venue is also easily accessible via public transport.',
    },
    {
      question: 'Can I bring my children?',
      answer: 'Absolutely! Children are welcome and encouraged to attend. Many schools offer interactive activities and campus tours suitable for families. We recommend bringing your child to help them get excited about their educational journey.',
    },
    {
      question: 'Are there any costs involved?',
      answer: 'Entry to the expo is completely free for parents and students. Some schools may charge application fees if you decide to apply, but attending the expo itself has no cost.',
    },
  ];

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSchoolIndex((prev) => (prev + 1) % featuredSchools.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredSchools.length]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-[#2b2d42]">
                Schools Expo
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#schools" className="text-[#2b2d42] hover:text-[#ef233c] transition-colors font-medium">
                Schools
              </a>
              <a href="#why-attend" className="text-[#2b2d42] hover:text-[#ef233c] transition-colors font-medium">
                Why Attend
              </a>
              <a href="#how-it-works" className="text-[#2b2d42] hover:text-[#ef233c] transition-colors font-medium">
                How It Works
              </a>
              <a href="#faq" className="text-[#2b2d42] hover:text-[#ef233c] transition-colors font-medium">
                FAQ
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="#register"
                className="hidden sm:inline-block px-4 py-2 text-[#2b2d42] hover:text-[#ef233c] transition-colors font-medium"
              >
                For Schools
              </a>
              <a
                href="#register"
                className="px-6 py-2.5 bg-[#ef233c] text-white rounded-full font-semibold hover:bg-[#d90429] hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                Register
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1920&h=1080&fit=crop&q=80"
            alt="Bright colorful education expo with students and parents"
            fill
            className="object-cover"
            priority
          />
          {/* 
            This div overlays a multi-stop gradient over the hero image.
            Here's the breakdown of each stop in the TailwindCSS gradient utility:

            - from-[#2b2d42]/90: The gradient starts with a deep blue (#2b2d42) at 90% opacity in the top-left corner.
            - via-[#2b2d42]/60 via-50%: In the middle (at 50% of the gradient line), it transitions to the same deep blue but with only 60% opacity (making it lighter/more transparent).
            - to-[#ef233c]/85 to-80%: At the end (80% across the diagonal gradient), the color shifts to a bold red (#ef233c) at 85% opacity.

            The effect is a diagonal (bottom-right) gradient that starts dark/opaque, becomes more subtle in the middle, and finally blends into a vibrant red for dramatic emphasis and contrast over the hero background.
          */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2b2d42]/90 via-[#2b2d42]/60 via-50% to-[#ef233c]/85 to-100%"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-[#2b2d42] leading-tight">
              Find Your Perfect School
            </h1>
            <p className="text-xl sm:text-2xl text-[#8d99ae] mb-10 max-w-2xl mx-auto leading-relaxed">
              Connect with top schools, compare programs, and make informed decisions about your child's education—all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#schools"
                className="px-8 py-4 bg-[#ef233c] text-white rounded-full font-semibold text-lg hover:bg-[#d90429] hover:shadow-xl hover:scale-105 transition-all duration-200 w-full sm:w-auto"
              >
                Find Schools
              </a>
              <a
                href="#register"
                className="px-8 py-4 bg-white text-[#2b2d42] rounded-full font-semibold text-lg border-2 border-[#2b2d42] hover:bg-[#edf2f4] hover:scale-105 transition-all duration-200 w-full sm:w-auto"
              >
                Register Now
              </a>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[#8d99ae]" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Featured Schools Section */}
      <section id="schools" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2b2d42] mb-4">
              Featured Schools
            </h2>
            <p className="text-xl text-[#8d99ae] max-w-2xl mx-auto">
              Explore some of the leading educational institutions participating in this year's expo
            </p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredSchools.map((school) => (
              <div
                key={school.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-[#8d99ae] hover:-translate-y-2"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={school.image}
                    alt={school.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2b2d42] mb-2 text-center">
                    {school.name}
                  </h3>
                  <p className="text-[#8d99ae] mb-4 text-center text-sm">
                    📍 {school.location}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {school.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[#edf2f4] text-[#2b2d42] rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-full py-2.5 bg-[#ef233c] text-white rounded-lg font-semibold hover:bg-[#d90429] hover:shadow-lg transition-all duration-200">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSchoolIndex * 100}%)` }}
              >
                {featuredSchools.map((school) => (
                  <div key={school.id} className="min-w-full px-4">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                      <div className="relative h-48 w-full">
                        <Image
                          src={school.image}
                          alt={school.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#2b2d42] mb-2 text-center">
                          {school.name}
                        </h3>
                        <p className="text-[#8d99ae] mb-4 text-center text-sm">
                          📍 {school.location}
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center mb-4">
                          {school.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-[#edf2f4] text-[#2b2d42] rounded-full text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="w-full py-2.5 bg-[#ef233c] text-white rounded-lg font-semibold hover:bg-[#d90429] hover:shadow-lg transition-all duration-200">
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center mt-6 space-x-2">
              {featuredSchools.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSchoolIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentSchoolIndex === idx ? 'bg-[#ef233c] w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expo Gallery Section */}
      <section className="py-20 bg-[#edf2f4]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2b2d42] mb-4">
              Experience the Expo
            </h2>
            <p className="text-xl text-[#8d99ae] max-w-2xl mx-auto">
              See what makes our education expo the premier event for families and schools
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {expoImages.map((image, index) => (
              <div key={index} className="relative h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <Image
                  src={image}
                  alt={`Expo event ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Attend Section */}
      <section id="why-attend" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2b2d42] mb-4">
              Why Attend Schools Expo?
            </h2>
            <p className="text-xl text-[#8d99ae] max-w-2xl mx-auto">
              Discover the benefits of joining thousands of parents and students at the UK's premier education event
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-[#8d99ae] hover:-translate-y-2"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={benefit.image}
                    alt={benefit.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="text-5xl mb-4">{benefit.icon}</div>
                  <h3 className="text-2xl font-bold text-[#2b2d42] mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-[#8d99ae] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Details Band */}
      <section className="py-16 bg-[#2b2d42] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1920&h=600&fit=crop"
            alt="Event venue"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl mb-3">📅</div>
              <h3 className="text-xl font-bold mb-2">Event Date</h3>
              <p className="text-[#8d99ae]">March 15-16, 2025</p>
            </div>
            <div>
              <div className="text-4xl mb-3">📍</div>
              <h3 className="text-xl font-bold mb-2">Venue</h3>
              <p className="text-[#8d99ae]">London ExCeL Centre</p>
            </div>
            <div>
              <div className="text-4xl mb-3">🕐</div>
              <h3 className="text-xl font-bold mb-2">Opening Hours</h3>
              <p className="text-[#8d99ae]">10:00 AM - 6:00 PM</p>
            </div>
            <div>
              <div className="text-4xl mb-3">🎫</div>
              <h3 className="text-xl font-bold mb-2">Free Entry</h3>
              <p className="text-[#8d99ae]">Register online or at door</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2b2d42] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-[#8d99ae] max-w-2xl mx-auto">
              Your journey to finding the perfect school in four simple steps
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* Connection Line - Desktop */}
              <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-[#8d99ae]" style={{ top: '3rem' }}></div>

              {[
                { icon: '🔍', title: 'Discover', description: 'Browse hundreds of schools and explore their programs, facilities, and achievements.' },
                { icon: '📊', title: 'Compare', description: 'Use our comparison tools to evaluate schools side-by-side based on your priorities.' },
                { icon: '🤝', title: 'Meet', description: 'Connect with school representatives, ask questions, and attend presentations.' },
                { icon: '📝', title: 'Apply', description: 'Submit applications directly or schedule follow-up campus visits with your chosen schools.' },
              ].map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-[#8d99ae] text-center relative z-10">
                    <div className="text-5xl mb-4">{step.icon}</div>
                    <div className="w-12 h-12 bg-[#ef233c] rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-[#2b2d42] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#8d99ae] text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-[#edf2f4]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2b2d42] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-[#8d99ae] max-w-2xl mx-auto">
              Everything you need to know about the Schools Expo
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md mb-4 overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-[#2b2d42] pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-[#8d99ae] flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-[#8d99ae] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2b2d42] text-[#8d99ae] py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div>
              <div className="text-2xl font-bold text-[#edf2f4] mb-4">
                Schools Expo
              </div>
              <p className="text-[#8d99ae] mb-4">
                Connecting families with the best educational opportunities across the UK.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#ef233c] transition-colors">
                  <span className="text-lg">📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#ef233c] transition-colors">
                  <span className="text-lg">🐦</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#ef233c] transition-colors">
                  <span className="text-lg">📷</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#ef233c] transition-colors">
                  <span className="text-lg">💼</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#schools" className="hover:text-[#ef233c] transition-colors">Featured Schools</a></li>
                <li><a href="#why-attend" className="hover:text-[#ef233c] transition-colors">Why Attend</a></li>
                <li><a href="#how-it-works" className="hover:text-[#ef233c] transition-colors">How It Works</a></li>
                <li><a href="#faq" className="hover:text-[#ef233c] transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* For Schools */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">For Schools</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#ef233c] transition-colors">Register Your School</a></li>
                <li><a href="#" className="hover:text-[#ef233c] transition-colors">Pricing & Packages</a></li>
                <li><a href="#" className="hover:text-[#ef233c] transition-colors">Exhibitor Resources</a></li>
                <li><a href="#" className="hover:text-[#ef233c] transition-colors">Contact Sales</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Stay Updated</h3>
              <p className="text-[#8d99ae] mb-4 text-sm">
                Subscribe to get the latest updates and exclusive offers.
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#ef233c] transition-colors"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 bg-[#ef233c] text-white rounded-lg font-semibold hover:bg-[#d90429] hover:shadow-lg transition-all duration-200"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-[#8d99ae] pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-[#8d99ae] text-sm mb-4 md:mb-0">
                © 2025 Schools Expo. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="hover:text-[#ef233c] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#ef233c] transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-[#ef233c] transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
