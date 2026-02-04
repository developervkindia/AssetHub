/**
 * Landing Page
 * Air.inc inspired design - Exact structure match
 * Scroll-triggered animations, parallax effects, and cycling showcase
 */

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Logo } from '../components/ui/Logo';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimatedSection({ 
  children, 
  delay = 0, 
  className = '',
  direction = 'up',
  withShadow = false
}: { 
  children: React.ReactNode; 
  delay?: number; 
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  withShadow?: boolean;
}) {
  const { ref, isVisible } = useScrollAnimation({ 
    threshold: 0.1, 
    rootMargin: '0px 0px -100px 0px',
    delay 
  });
  
  const directionClasses = {
    up: isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12',
    down: isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12',
    left: isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12',
    right: isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12',
    scale: isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90',
  };

  const shadowClass = withShadow && isVisible 
    ? 'shadow-[0_10px_40px_rgba(59,130,246,0.3)] shadow-glow' 
    : '';
  
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        directionClasses[direction]
      } ${shadowClass} ${className}`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        filter: isVisible ? 'blur(0px)' : 'blur(10px)',
      }}
    >
      {children}
    </div>
  );
}

export function Landing() {
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    companySize: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // Sticky nav scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsNavScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax effect on hero
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-cycle showcase
  useEffect(() => {
    const interval = setInterval(() => {
      setShowcaseIndex((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const showcaseItems = [
    {
      title: 'Track',
      description: 'Intuitively organize your inventory with everything from procurement to retirement in one place.',
      icon: '📦'
    },
    {
      title: 'Assign',
      description: 'Efficiently move assets forward with your whole team collaborating and tracking in one place.',
      icon: '👥'
    },
    {
      title: 'Optimize',
      description: 'Getting insights has never been easier. Your inventory is visible across all metrics.',
      icon: '📊'
    }
  ];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // TODO: Implement form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you! We\'ll be in touch soon.');
      setFormData({ firstName: '', lastName: '', email: '', companySize: '', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-air-blue-900">
      {/* Sticky Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isNavScrolled 
          ? 'bg-air-blue-900/95 backdrop-blur-md border-b border-air-blue-700 shadow-[0_4px_20px_rgba(59,130,246,0.2)]' 
          : 'bg-air-blue-900/80 backdrop-blur-sm'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Logo to="/" size="lg" className="hover:scale-105 transition-transform duration-300" />
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <a href="#features" className="text-air-gray-300 hover:text-white transition-all duration-300 text-sm font-medium hover:scale-105">
                Features
              </a>
              <a href="#pricing" className="text-air-gray-300 hover:text-white transition-all duration-300 text-sm font-medium hover:scale-105">
                Pricing
              </a>
              <a href="#resources" className="text-air-gray-300 hover:text-white transition-all duration-300 text-sm font-medium hover:scale-105">
                Resources
              </a>
              <a href="#about" className="text-air-gray-300 hover:text-white transition-all duration-300 text-sm font-medium hover:scale-105">
                About
              </a>
              <Link
                to="/login"
                className="text-air-gray-300 hover:text-white transition-all duration-300 text-sm font-medium hover:scale-105"
              >
                Login
              </Link>
              <Link to="/register">
                <Button
                  variant="primary"
                  className="bg-air-blue-500 text-white hover:bg-air-blue-400 px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                >
                  Start for free
                </Button>
              </Link>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Button
                  variant="ghost"
                  className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/20 px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book a demo
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-air-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 space-y-3 animate-fade-in">
              <a href="#features" className="block text-air-gray-300 hover:text-white transition-colors text-sm font-medium py-2">
                Features
              </a>
              <a href="#pricing" className="block text-air-gray-300 hover:text-white transition-colors text-sm font-medium py-2">
                Pricing
              </a>
              <a href="#resources" className="block text-air-gray-300 hover:text-white transition-colors text-sm font-medium py-2">
                Resources
              </a>
              <a href="#about" className="block text-air-gray-300 hover:text-white transition-colors text-sm font-medium py-2">
                About
              </a>
              <Link to="/login" className="block text-air-gray-300 hover:text-white transition-colors text-sm font-medium py-2">
                Login
              </Link>
              <div className="flex flex-col gap-2 pt-2">
                <Link to="/register">
                  <Button variant="primary" className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                    Start for free
                  </Button>
                </Link>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Button variant="ghost" className="w-full bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/20 shadow-lg hover:shadow-xl">
                    Book a demo
                  </Button>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-air-blue-900 via-air-blue-800 to-air-blue-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        
        <div ref={heroRef} className="relative z-10 container mx-auto max-w-6xl">
          <div className="text-center">
            <AnimatedSection delay={0}>
              <p className="text-lg md:text-xl text-air-blue-300 mb-4 animate-fade-in">
                Don't let good assets get lost in bad systems
              </p>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                One platform to <span className="italic text-air-blue-300">seamlessly</span> manage
                <br />
                and scale asset operations
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={400}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button
                    variant="primary"
                    className="bg-air-blue-500 text-white hover:bg-air-blue-400 px-8 py-4 text-lg font-medium rounded-md shadow-[0_10px_40px_rgba(59,130,246,0.4)] hover:shadow-[0_15px_50px_rgba(59,130,246,0.6)] transition-all duration-300 transform hover:scale-[1.05] animate-pulse-slow"
                  >
                    Get some AssetHub
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Animated floating elements with glow */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-air-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-float shadow-[0_0_100px_rgba(59,130,246,0.5)]"></div>
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-air-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-float shadow-[0_0_100px_rgba(99,102,241,0.5)]" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-air-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-float shadow-[0_0_150px_rgba(59,130,246,0.3)]" style={{ animationDelay: '4s' }}></div>
      </section>

      {/* Showcase Section - Track/Assign/Optimize */}
      <section className="py-24 bg-air-blue-800/50 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-air-blue-700/20 to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex items-center justify-center gap-4 md:gap-8 max-w-7xl mx-auto">
            {showcaseItems.map((item, index) => (
              <AnimatedSection
                key={index}
                delay={index * 150}
                direction="scale"
                withShadow={showcaseIndex === index}
                className={`flex-1 text-center transition-all duration-700 hover-lift ${
                  showcaseIndex === index 
                    ? 'opacity-100 scale-100 shadow-[0_20px_60px_rgba(59,130,246,0.4)]' 
                    : 'opacity-50 scale-95'
                } bg-air-blue-900/50 backdrop-blur-sm rounded-2xl p-8 border border-air-blue-700/50`}
              >
                <div className="mb-4 text-5xl animate-float" style={{ animationDelay: `${index * 0.5}s` }}>{item.icon}</div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">{item.title}</h3>
                <p className="text-air-gray-300 text-sm md:text-base max-w-xs mx-auto">{item.description}</p>
              </AnimatedSection>
            ))}
          </div>
          
          {/* Indicator dots */}
          <div className="flex justify-center gap-2 mt-12">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => setShowcaseIndex(index)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  showcaseIndex === index 
                    ? 'bg-white w-8 shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
                    : 'bg-air-blue-600 w-2 hover:bg-air-blue-500'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Supporting asset ops section */}
      <section id="features" className="py-24 bg-air-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection delay={0}>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                Supporting asset ops for <span className="italic text-air-blue-300">real</span> teams
              </h2>
              <p className="text-xl text-air-gray-300 max-w-2xl mx-auto">
                Don't let good assets get lost in bad systems
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <AnimatedSection delay={0} withShadow>
              <div className="group hover-lift bg-air-blue-800/50 backdrop-blur-sm rounded-2xl p-8 border border-air-blue-700/50 hover:border-air-blue-500 transition-all duration-500 h-full min-h-[320px] flex flex-col">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-air-blue-700/50 rounded-2xl flex items-center justify-center group-hover:bg-air-blue-600 transition-all duration-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">See clearly, think <span className="italic text-air-blue-300">creatively</span></h3>
                <p className="text-air-gray-300 leading-relaxed flex-grow">
                  Visual, comprehensive registry shows what's inside your hardware inventory—making it easy to spot what you're looking for.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150} withShadow>
              <div className="group hover-lift bg-air-blue-800/50 backdrop-blur-sm rounded-2xl p-8 border border-air-blue-700/50 hover:border-air-blue-500 transition-all duration-500 h-full min-h-[320px] flex flex-col">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-air-blue-700/50 rounded-2xl flex items-center justify-center group-hover:bg-air-blue-600 transition-all duration-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">Search that thinks the way <span className="italic text-air-blue-300">you</span> do</h3>
                <p className="text-air-gray-300 leading-relaxed flex-grow">
                  Filter by category, status, employee, or condition to locate hardware in seconds.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={300} withShadow>
              <div className="group hover-lift bg-air-blue-800/50 backdrop-blur-sm rounded-2xl p-8 border border-air-blue-700/50 hover:border-air-blue-500 transition-all duration-500 h-full min-h-[320px] flex flex-col">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-air-blue-700/50 rounded-2xl flex items-center justify-center group-hover:bg-air-blue-600 transition-all duration-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">One tool, <span className="italic text-air-blue-300">infinite</span> use cases</h3>
                <p className="text-air-gray-300 leading-relaxed flex-grow">
                  No more jumping between tools: consolidate assignments, approvals, and lifecycle tracking all in AssetHub.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* AssetHub unblocks operations section */}
      <section className="py-24 bg-air-blue-800/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(59,130,246,0.15),transparent_50%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection delay={0}>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                AssetHub unblocks operations <span className="italic text-air-blue-300">at scale</span>
              </h2>
              <p className="text-xl text-air-gray-300 max-w-2xl mx-auto">
                Free your assets from spreadsheets and manual tracking. Light them up with real-time tracking 
                so your team can manage, assign, and scale them at speed.
              </p>
            </div>
          </AnimatedSection>

          {/* Feature cards grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'Role-Based Access', desc: 'Admin, IT Staff, and Employee roles with granular permissions' },
              { title: 'State Machine Logic', desc: 'Automated status transitions ensure inventory accuracy' },
              { title: 'Data Integrity', desc: 'Uniqueness constraints and validation prevent duplicate entries' },
              { title: 'Lifecycle Tracking', desc: 'Complete audit trail from procurement to retirement' },
              { title: 'Real-time Dashboard', desc: 'Instant visibility into asset availability and status' },
              { title: 'Mobile Responsive', desc: 'Fully responsive design for warehouse audits on any device' },
            ].map((feature, idx) => (
              <AnimatedSection key={idx} delay={idx * 80} withShadow>
                <div className="p-6 rounded-xl border border-air-blue-700/50 hover:border-air-blue-500 transition-all duration-500 hover-lift bg-air-blue-900/50 backdrop-blur-sm hover:bg-air-blue-900/70 h-full min-h-[180px] flex flex-col">
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-air-gray-300 text-sm leading-relaxed flex-grow">{feature.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-air-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection delay={0}>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                Simple, transparent pricing
              </h2>
              <p className="text-xl text-air-gray-300 max-w-2xl mx-auto">
                Choose the plan that works for your team
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Starter', price: 'Free', features: ['Up to 100 assets', 'Basic tracking', 'Email support'] },
              { name: 'Professional', price: '$29/mo', features: ['Unlimited assets', 'Advanced analytics', 'Priority support', 'Role-based access'] },
              { name: 'Enterprise', price: 'Custom', features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'SLA guarantee'] },
            ].map((plan, idx) => (
              <AnimatedSection key={idx} delay={idx * 150} withShadow>
                <div className="bg-air-blue-800/50 backdrop-blur-sm border-2 border-air-blue-700/50 rounded-2xl p-8 hover:border-air-blue-500 hover:bg-air-blue-800/70 transition-all duration-500 hover-lift flex flex-col h-full min-h-[500px]">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-air-blue-300 mb-6">{plan.price}</div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-air-gray-300">
                        <svg className="w-5 h-5 text-air-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300 mt-auto">
                    Get started
                  </Button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-24 bg-air-blue-800/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <AnimatedSection delay={0}>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                Resources to help you succeed
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'Documentation', desc: 'Complete guides and API references', link: '#' },
              { title: 'Blog', desc: 'Tips, best practices, and industry insights', link: '#' },
              { title: 'Support', desc: 'Get help from our team and community', link: '#' },
            ].map((resource, idx) => (
              <AnimatedSection key={idx} delay={idx * 150} withShadow>
                <a href={resource.link} className="block p-6 bg-air-blue-900/50 backdrop-blur-sm rounded-xl border border-air-blue-700/50 hover:border-air-blue-500 hover:bg-air-blue-900/70 transition-all duration-500 hover-lift h-full min-h-[180px] flex flex-col">
                  <h3 className="text-xl font-semibold text-white mb-2">{resource.title}</h3>
                  <p className="text-air-gray-300 flex-grow">{resource.desc}</p>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-air-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <AnimatedSection delay={0}>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                About AssetHub
              </h2>
              <p className="text-xl text-air-gray-300">
                Built for modern teams who value clarity and efficiency
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="prose prose-lg max-w-none text-center">
              <p className="text-air-gray-300 leading-relaxed mb-6">
                AssetHub is a strategic internal solution designed to bring operational clarity and professional-grade lifecycle tracking to company hardware. Beyond its primary function as a resource management tool, AssetHub serves as a blueprint application demonstrating the power of AI-assisted rapid development.
              </p>
              <p className="text-air-gray-300 leading-relaxed">
                By providing a single source of truth for resource allocation, the system allows organizations to optimize inventory usage, minimize capital loss, and maintain strict accountability from procurement to retirement.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-24 bg-air-blue-800/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.15),transparent_50%)]"></div>
        <div className="container mx-auto px-6 max-w-2xl relative z-10">
          <AnimatedSection delay={0}>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                Give your assets space to <span className="italic text-air-blue-300">breathe</span>
              </h2>
              <p className="text-xl text-air-gray-300">
                Book a free consultation with our workflow experts, and get a personalized product walkthrough tailored to your needs.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200} withShadow>
            <form onSubmit={handleFormSubmit} className="bg-air-blue-900/50 backdrop-blur-sm rounded-2xl p-8 shadow-[0_20px_60px_rgba(59,130,246,0.3)] border border-air-blue-700/50">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Input
                  type="text"
                  label="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="John"
                  required
                />
                <Input
                  type="text"
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Doe"
                  required
                />
              </div>
              
              <div className="mb-6">
                <Input
                  type="email"
                  label="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-air-gray-300 mb-1.5">
                  Company Size
                </label>
                <select
                  value={formData.companySize}
                  onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                  className="w-full px-4 py-3 rounded-md border border-air-blue-700/50 focus:outline-none focus:ring-2 focus:ring-air-blue-400 focus:border-air-blue-400 bg-air-blue-900/50 text-white"
                  required
                >
                  <option value="">Select company size</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-100">51-100</option>
                  <option value="101-500">101-500</option>
                  <option value="501-1000">501-1000</option>
                  <option value="1001+">1001+</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-air-gray-300 mb-1.5">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your asset management needs..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-md border border-air-blue-700/50 focus:outline-none focus:ring-2 focus:ring-air-blue-400 focus:border-air-blue-400 bg-air-blue-900/50 text-white placeholder-air-gray-500 resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                isLoading={isSubmitting}
                className="w-full bg-air-blue-500 text-white hover:bg-air-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] rounded-md transition-all duration-300"
                disabled={isSubmitting}
              >
                Submit
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-air-blue-900 border-t border-air-blue-700/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-air-gray-400 text-sm">
              AssetHub © {new Date().getFullYear()} All rights reserved
            </div>
            <div className="flex items-center gap-6 text-sm text-air-gray-400 flex-wrap justify-center">
              <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Terms of Service</a>
              <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Careers</a>
              <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Status</a>
              <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Help Center</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
