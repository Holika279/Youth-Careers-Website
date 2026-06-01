import { Phone, Mail, MapPin, CheckCircle, Users, Zap, Target, TrendingUp, Award, Clock, ArrowRight, Sparkles, Star, Quote, Building2, Menu, X } from 'lucide-react';
import logo from '../../imports/WhatsApp_Image_2026-04-22_at_6.42.17_PM__2_.jpeg';
import { useState } from 'react';

export function MinimalTheme() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="w-full bg-zinc-950 text-white">
      {/* Header */}
      <header className="bg-zinc-900/80 backdrop-blur-lg border-b border-cyan-900/30 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src={logo} alt="Youth Careers" className="h-12 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              <a href="#home" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors">Home</a>
              <a href="#about" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors">About Us</a>
              <a href="#services" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors">Services</a>
              <a href="#why-choose-us" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors">Why Choose Us</a>
              <a href="#testimonials" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors">Testimonials</a>
              <a href="#contact" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2.5 rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all text-sm tracking-wide">Contact Us</a>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
              {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
              <a href="#home" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors py-2">Home</a>
              <a href="#about" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors py-2">About Us</a>
              <a href="#services" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors py-2">Services</a>
              <a href="#why-choose-us" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors py-2">Why Choose Us</a>
              <a href="#testimonials" className="text-sm tracking-wide text-zinc-400 hover:text-cyan-400 transition-colors py-2">Testimonials</a>
              <a href="#contact" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2.5 rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all text-sm tracking-wide text-center">Contact Us</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-zinc-950"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-cyan-950/30 backdrop-blur-sm border border-cyan-700/30 rounded-full px-4 py-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-cyan-300 tracking-wide">Connecting Skills with Success</span>
              </div>

              <h1 className="text-6xl lg:text-7xl font-light tracking-tight leading-tight">
                Building Your<br />
                <span className="text-zinc-400">Dream</span><br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Team</span>
              </h1>

              <p className="text-xl text-cyan-300/80 font-light">
                Reliable Manpower Support. Engineered for Growth.
              </p>

              <div className="w-32 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

              <p className="text-lg text-zinc-300 leading-relaxed font-light">
                Youth Careers is your trusted HR partner, specializing in manpower services and recruitment services. We connect talented professionals with growing organizations across India.
              </p>

              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="group flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#services" className="flex items-center gap-2 border border-cyan-500/50 text-cyan-300 px-8 py-4 rounded-full hover:bg-cyan-950/50 transition-all">
                  <span>Our Services</span>
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-6">
                <div className="border border-cyan-900/50 bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 hover:border-cyan-700/50 transition-all">
                  <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-4 bg-cyan-950/30">
                    <Users className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-3xl font-light text-white mb-2">500+</p>
                  <p className="text-sm text-cyan-400">Successful Placements</p>
                </div>

                <div className="border border-cyan-900/50 bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 hover:border-cyan-700/50 transition-all">
                  <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-4 bg-cyan-950/30">
                    <Building2 className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-3xl font-light text-white mb-2">100+</p>
                  <p className="text-sm text-cyan-400">Partner Companies</p>
                </div>

                <div className="border border-cyan-900/50 bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 hover:border-cyan-700/50 transition-all">
                  <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-4 bg-cyan-950/30">
                    <Award className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-3xl font-light text-white mb-2">98%</p>
                  <p className="text-sm text-cyan-400">Client Satisfaction</p>
                </div>

                <div className="border border-cyan-900/50 bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 hover:border-cyan-700/50 transition-all">
                  <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-4 bg-cyan-950/30">
                    <MapPin className="w-6 h-6 text-cyan-400" />
                  </div>
                  <p className="text-3xl font-light text-white mb-2">PAN</p>
                  <p className="text-sm text-cyan-400">India Coverage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-cyan-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <Zap className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <p className="text-xs text-cyan-500 tracking-widest uppercase">Speed</p>
              <p className="text-sm text-zinc-400">Fast Deployment</p>
            </div>
            <div className="text-center space-y-2">
              <Target className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <p className="text-xs text-cyan-500 tracking-widest uppercase">Precision</p>
              <p className="text-sm text-zinc-400">Perfect Matches</p>
            </div>
            <div className="text-center space-y-2">
              <TrendingUp className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <p className="text-xs text-cyan-500 tracking-widest uppercase">Scale</p>
              <p className="text-sm text-zinc-400">Unlimited Growth</p>
            </div>
            <div className="text-center space-y-2">
              <Award className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <p className="text-xs text-cyan-500 tracking-widest uppercase">Quality</p>
              <p className="text-sm text-zinc-400">Zero Compromise</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">About</p>
            <h2 className="text-5xl font-light mb-6">Who We Are</h2>
            <div className="w-20 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 mb-20">
            <div className="space-y-6">
              <div className="border-l-2 border-cyan-500 pl-6">
                <h3 className="text-2xl font-light mb-4 text-cyan-200">Identity</h3>
                <p className="text-zinc-400 leading-relaxed font-light">
                  Youth Careers is a specialized manpower support company built for speed, quality, and consistency.
                  We understand that hiring is not just an operational requirement — it is a critical driver of business success.
                </p>
                <p className="text-zinc-400 leading-relaxed font-light mt-4">
                  We operate with a clear focus: Deliver the right people, at the right time, with zero compromise on quality.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-zinc-900/50 border border-cyan-900/40 rounded-2xl p-8 hover:border-cyan-700/50 transition-colors">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-3">Vision</p>
                <p className="text-zinc-300 leading-relaxed font-light">
                  To redefine manpower support as a strategic growth engine, not just a hiring function.
                  Making hiring a competitive advantage, not a challenge.
                </p>
              </div>

              <div className="bg-zinc-900/50 border border-cyan-900/40 rounded-2xl p-8 hover:border-cyan-700/50 transition-colors">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-3">Mission</p>
                <p className="text-zinc-300 leading-relaxed font-light">
                  To provide intelligent, reliable, and fast manpower solutions that empower businesses to grow
                  without delays while creating real career opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Strategy */}
          <div className="bg-zinc-900/30 border border-cyan-900/30 rounded-3xl p-12">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-6">Strategy</p>
            <h3 className="text-3xl font-light mb-12">Our Strength Lies in Execution Excellence</h3>

            <div className="grid md:grid-cols-5 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center bg-cyan-950/30">
                  <Target className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-sm font-light">Precision-Driven Hiring</h4>
                <p className="text-xs text-zinc-500 font-light leading-relaxed">
                  Deep understanding of culture and outcomes
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center bg-cyan-950/30">
                  <Users className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-sm font-light">Always-Active Talent Engine</h4>
                <p className="text-xs text-zinc-500 font-light leading-relaxed">
                  Ready candidate pool for immediate deployment
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center bg-cyan-950/30">
                  <Zap className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-sm font-light">Speed with Structure</h4>
                <p className="text-xs text-zinc-500 font-light leading-relaxed">
                  System-backed fast turnaround
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center bg-cyan-950/30">
                  <TrendingUp className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-sm font-light">Scalable Hiring Model</h4>
                <p className="text-xs text-zinc-500 font-light leading-relaxed">
                  Individual to bulk with same efficiency
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center bg-cyan-950/30">
                  <Award className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-sm font-light">Focused Expertise</h4>
                <p className="text-xs text-zinc-500 font-light leading-relaxed">
                  Pure manpower support specialization
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">Services</p>
            <h2 className="text-5xl font-light mb-6">What We Offer</h2>
            <div className="w-20 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Manpower Support */}
            <div className="border border-cyan-900/40 rounded-3xl p-10 bg-zinc-950/50 backdrop-blur-sm hover:border-cyan-700/50 transition-colors">
              <div className="w-14 h-14 border border-cyan-700/50 rounded-2xl flex items-center justify-center mb-8 bg-cyan-950/30">
                <Users className="w-7 h-7 text-cyan-400" />
              </div>

              <h3 className="text-2xl font-light mb-4">Manpower Support</h3>
              <p className="text-zinc-400 font-light mb-8 leading-relaxed">
                End-to-end manpower support designed for businesses that need reliable and scalable hiring solutions.
              </p>

              <div className="space-y-4 mb-8">
                <p className="text-xs text-cyan-500 tracking-widest uppercase">Capabilities</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Candidate sourcing and screening</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Bulk / volume hiring execution</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Fast turnaround hiring</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">PAN India manpower support</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Customized hiring strategies</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-zinc-500 font-light italic">
                Your execution partner for workforce needs.
              </p>
            </div>

            {/* Internship */}
            <div className="border border-cyan-900/40 rounded-3xl p-10 bg-zinc-950/50 backdrop-blur-sm hover:border-cyan-700/50 transition-colors">
              <div className="w-14 h-14 border border-cyan-700/50 rounded-2xl flex items-center justify-center mb-8 bg-cyan-950/30">
                <Award className="w-7 h-7 text-cyan-400" />
              </div>

              <h3 className="text-2xl font-light mb-4">HR Recruiter Internship</h3>
              <p className="text-zinc-400 font-light mb-8 leading-relaxed">
                Building future recruitment professionals with real-world exposure to the recruitment industry.
              </p>

              <div className="space-y-4 mb-8">
                <p className="text-xs text-cyan-500 tracking-widest uppercase">Benefits</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Hands-on sourcing experience</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Understanding of real hiring processes</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Interview coordination skills</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Official certification</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-cyan-600 rounded-full mt-2"></div>
                    <span className="text-sm text-zinc-400 font-light">Performance-based full-time opportunity</span>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-800/50 border border-cyan-700 rounded-xl p-4">
                <p className="text-sm text-cyan-300 font-light">Start your career in recruitment with real experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">Why Choose Us</p>
            <h2 className="text-5xl font-light mb-6">Excellence in Execution</h2>
            <div className="w-20 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-cyan-900/30 rounded-2xl p-8 hover:border-cyan-700/50 transition-all group">
              <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-6 bg-cyan-950/30 group-hover:bg-cyan-900/50 transition-colors">
                <Target className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-light text-lg mb-3">Execution-Focused</h3>
              <p className="text-sm text-zinc-500 font-light">Precision-driven hiring that delivers results</p>
            </div>

            <div className="border border-cyan-900/30 rounded-2xl p-8 hover:border-cyan-700/50 transition-all group">
              <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-6 bg-cyan-950/30 group-hover:bg-cyan-900/50 transition-colors">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-light text-lg mb-3">Fast & Reliable</h3>
              <p className="text-sm text-zinc-500 font-light">Quick turnaround with quality assurance</p>
            </div>

            <div className="border border-cyan-900/30 rounded-2xl p-8 hover:border-cyan-700/50 transition-all group">
              <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-6 bg-cyan-950/30 group-hover:bg-cyan-900/50 transition-colors">
                <Users className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-light text-lg mb-3">Strong Network</h3>
              <p className="text-sm text-zinc-500 font-light">Access to top talent across India</p>
            </div>

            <div className="border border-cyan-900/30 rounded-2xl p-8 hover:border-cyan-700/50 transition-all group">
              <div className="w-12 h-12 border border-cyan-700/50 rounded-xl flex items-center justify-center mb-6 bg-cyan-950/30 group-hover:bg-cyan-900/50 transition-colors">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-light text-lg mb-3">Scalable Solutions</h3>
              <p className="text-sm text-zinc-500 font-light">From 1 to 1000+ with same efficiency</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">Testimonials</p>
            <h2 className="text-5xl font-light mb-6">Client Experiences</h2>
            <div className="w-20 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-cyan-900/40 rounded-2xl p-8 bg-zinc-950/50 hover:border-cyan-700/50 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              </div>
              <Quote className="w-8 h-8 text-cyan-900 mb-4" />
              <p className="text-zinc-300 mb-6 leading-relaxed font-light text-sm">
                "Youth Careers delivered exceptional candidates within 48 hours. Their understanding of our requirements was spot-on. Highly recommend for fast, quality hiring!"
              </p>
              <div className="flex items-center gap-3 border-t border-cyan-900/30 pt-6">
                <div className="w-10 h-10 border border-cyan-700/50 rounded-xl flex items-center justify-center text-cyan-400 font-light text-sm bg-cyan-950/30">
                  RS
                </div>
                <div>
                  <p className="font-light text-sm text-white">Rajesh Sharma</p>
                  <p className="text-xs text-zinc-500">HR Manager, Tech Solutions</p>
                </div>
              </div>
            </div>

            <div className="border border-cyan-900/40 rounded-2xl p-8 bg-zinc-950/50 hover:border-cyan-700/50 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              </div>
              <Quote className="w-8 h-8 text-cyan-900 mb-4" />
              <p className="text-zinc-300 mb-6 leading-relaxed font-light text-sm">
                "As a fresh graduate, Youth Careers helped me land my first HR role. Their internship program gave me real industry experience and confidence!"
              </p>
              <div className="flex items-center gap-3 border-t border-cyan-900/30 pt-6">
                <div className="w-10 h-10 border border-cyan-700/50 rounded-xl flex items-center justify-center text-cyan-400 font-light text-sm bg-cyan-950/30">
                  PK
                </div>
                <div>
                  <p className="font-light text-sm text-white">Priya Krishnan</p>
                  <p className="text-xs text-zinc-500">HR Recruiter, Bangalore</p>
                </div>
              </div>
            </div>

            <div className="border border-cyan-900/40 rounded-2xl p-8 bg-zinc-950/50 hover:border-cyan-700/50 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              </div>
              <Quote className="w-8 h-8 text-cyan-900 mb-4" />
              <p className="text-zinc-300 mb-6 leading-relaxed font-light text-sm">
                "We needed to scale our team from 10 to 50 in 2 months. Youth Careers made it happen seamlessly. True execution partners!"
              </p>
              <div className="flex items-center gap-3 border-t border-cyan-900/30 pt-6">
                <div className="w-10 h-10 border border-cyan-700/50 rounded-xl flex items-center justify-center text-cyan-400 font-light text-sm bg-cyan-950/30">
                  AV
                </div>
                <div>
                  <p className="font-light text-sm text-white">Amit Verma</p>
                  <p className="text-xs text-zinc-500">Operations Head, Logistics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 border-y border-cyan-900/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">Philosophy</p>
            <h2 className="text-4xl font-light mb-8 leading-relaxed">
              Workforce is not a resource.<br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">It is an advantage.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-cyan-900/30 rounded-2xl p-8 space-y-3 hover:border-cyan-700/50 transition-colors">
              <div className="w-8 h-8 border border-cyan-700/50 rounded-lg flex items-center justify-center bg-cyan-950/30">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-zinc-300 font-light">We treat hiring as a strategic function</p>
            </div>
            <div className="border border-cyan-900/30 rounded-2xl p-8 space-y-3 hover:border-cyan-700/50 transition-colors">
              <div className="w-8 h-8 border border-cyan-700/50 rounded-lg flex items-center justify-center bg-cyan-950/30">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-zinc-300 font-light">We focus on long-term fit, not short-term closures</p>
            </div>
            <div className="border border-cyan-900/30 rounded-2xl p-8 space-y-3 hover:border-cyan-700/50 transition-colors">
              <div className="w-8 h-8 border border-cyan-700/50 rounded-lg flex items-center justify-center bg-cyan-950/30">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-zinc-300 font-light">We believe speed and quality must co-exist</p>
            </div>
            <div className="border border-cyan-900/30 rounded-2xl p-8 space-y-3 hover:border-cyan-700/50 transition-colors">
              <div className="w-8 h-8 border border-cyan-700/50 rounded-lg flex items-center justify-center bg-cyan-950/30">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-zinc-300 font-light">We value consistency over promises</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-zinc-500 font-light italic">
              A trusted execution partner in business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">Contact</p>
            <h2 className="text-5xl font-light mb-6">Let's Build Your Workforce</h2>
            <div className="w-20 h-px bg-gradient-to-r from-cyan-500 to-blue-500"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="border-l-2 border-cyan-500 pl-6 py-4">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-2">Name</p>
                <p className="text-xl text-zinc-200 font-light">Kevin Jack</p>
              </div>
              <div className="border-l-2 border-cyan-500 pl-6 py-4">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-2">Phone</p>
                <p className="text-xl text-zinc-200 font-light">9591395936</p>
              </div>
              <div className="border-l-2 border-cyan-500 pl-6 py-4">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-2">Website</p>
                <p className="text-xl text-zinc-200 font-light">Youth.careers.in</p>
              </div>
              <div className="border-l-2 border-cyan-500 pl-6 py-4">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-2">Location</p>
                <p className="text-xl text-zinc-200 font-light">Bangalore, India</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border border-cyan-900/40 rounded-2xl p-10 bg-zinc-900/50 hover:border-cyan-700/50 transition-colors">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">For Employers</p>
                <h3 className="text-2xl font-light mb-4">Scale Your Workforce</h3>
                <p className="text-zinc-400 font-light mb-6 leading-relaxed">
                  Get job-ready candidates quickly, without compromising on standards.
                </p>
                <button className="group flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                  <span>Partner with us</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="border border-cyan-900/40 rounded-2xl p-10 bg-zinc-900/50 hover:border-cyan-700/50 transition-colors">
                <p className="text-xs text-cyan-500 tracking-widest uppercase mb-4">For Candidates</p>
                <h3 className="text-2xl font-light mb-4">Build Your Career</h3>
                <p className="text-zinc-400 font-light mb-6 leading-relaxed">
                  Start your career journey the right way with opportunities that match your potential.
                </p>
                <button className="group flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                  <span>Explore opportunities</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan-900/20 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-sm text-cyan-500 font-light">© 2026 Youth Careers. All rights reserved.</p>
          <p className="text-xs text-zinc-600 font-light max-w-2xl mx-auto">
            We don't aim to be just another vendor — we position ourselves as a trusted execution partner in business growth.
          </p>
        </div>
      </footer>
    </div>
  );
}