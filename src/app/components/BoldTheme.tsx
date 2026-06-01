import { Phone, Mail, MapPin, CheckCircle, Users, Zap, Target, TrendingUp, Award, Clock, Rocket, Briefcase, Star, Quote, Building2, Menu, X, Sun, Moon } from 'lucide-react';
import logo from '../../imports/WhatsApp_Image_2026-04-22_at_6.42.17_PM__2_.jpeg';
import { useState } from 'react';

export function BoldTheme() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`w-full ${darkMode ? 'bg-gradient-to-br from-gray-900 to-slate-900' : 'bg-gradient-to-br from-cyan-50 to-sky-50'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-900 border-b-4 border-cyan-500' : 'bg-white border-b-4 border-cyan-500'} sticky top-0 z-40 shadow-xl`}>
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Youth Careers" className="h-14 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <a href="#home" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm`}>Home</a>
              <a href="#about" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm`}>About Us</a>
              <a href="#services" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm`}>Services</a>
              <a href="#why-choose-us" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm`}>Why Choose Us</a>
              <a href="#testimonials" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm`}>Testimonials</a>
              <a href="#contact" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg font-black uppercase text-sm">
                Contact Us
              </a>
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all`}
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700" />
                )}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
              {mobileMenuOpen ? <X className={`w-6 h-6 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`} /> : <Menu className={`w-6 h-6 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
              <a href="#home" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm py-2`}>Home</a>
              <a href="#about" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm py-2`}>About Us</a>
              <a href="#services" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm py-2`}>Services</a>
              <a href="#why-choose-us" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm py-2`}>Why Choose Us</a>
              <a href="#testimonials" className={`font-bold ${darkMode ? 'text-gray-200 hover:text-cyan-400' : 'text-gray-800 hover:text-cyan-600'} transition-colors uppercase text-sm py-2`}>Testimonials</a>
              <a href="#contact" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg font-black uppercase text-sm text-center">
                Contact Us
              </a>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-all flex items-center justify-center gap-2 font-bold uppercase text-sm`}
              >
                {darkMode ? (
                  <>
                    <Sun className="w-5 h-5 text-yellow-400" />
                    <span className="text-gray-200">Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-5 h-5 text-gray-700" />
                    <span className="text-gray-800">Dark Mode</span>
                  </>
                )}
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-24 px-6 relative overflow-hidden">
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-gray-800 via-slate-800 to-gray-900 opacity-70' : 'bg-gradient-to-br from-cyan-100 via-sky-50 to-blue-50 opacity-70'}`}></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-cyan-400 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-400 rounded-full blur-3xl opacity-20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-6">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-full font-black text-sm uppercase tracking-wider shadow-lg">
                  🚀 CONNECTING SKILLS WITH SUCCESS
                </span>
              </div>
              <h1 className={`text-6xl lg:text-7xl font-black ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 leading-tight`}>
                BUILDING YOUR<br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">DREAM TEAM</span>
              </h1>
              <p className={`text-2xl font-bold ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                Reliable Manpower Support. Engineered for Growth.
              </p>
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-8 leading-relaxed`}>
                Youth Careers is your trusted HR partner, specializing in manpower services and recruitment services. We connect talented professionals with growing organizations across India.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-10 py-4 rounded-full hover:from-cyan-600 hover:to-blue-700 transition-all shadow-2xl hover:shadow-3xl font-black uppercase transform hover:scale-105">
                  GET STARTED NOW
                </a>
                <a href="#services" className="bg-white text-cyan-600 px-10 py-4 rounded-full hover:bg-gray-50 transition-all shadow-2xl hover:shadow-3xl font-black uppercase border-4 border-cyan-500 transform hover:scale-105">
                  VIEW SERVICES
                </a>
              </div>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-6 text-white shadow-2xl transform hover:scale-105 transition-transform">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-cyan-600" />
                  </div>
                  <p className="text-4xl font-black mb-2">500+</p>
                  <p className="font-bold text-cyan-100">Successful Placements</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-6 text-white shadow-2xl transform hover:scale-105 transition-transform">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4">
                    <Building2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-4xl font-black mb-2">100+</p>
                  <p className="font-bold text-blue-100">Partner Companies</p>
                </div>

                <div className="bg-gradient-to-br from-sky-500 to-cyan-500 rounded-3xl p-6 text-white shadow-2xl transform hover:scale-105 transition-transform">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4">
                    <Award className="w-8 h-8 text-sky-600" />
                  </div>
                  <p className="text-4xl font-black mb-2">98%</p>
                  <p className="font-bold text-sky-100">Client Satisfaction</p>
                </div>

                <div className="bg-gradient-to-br from-blue-600 to-sky-600 rounded-3xl p-6 text-white shadow-2xl transform hover:scale-105 transition-transform">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4">
                    <Zap className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-4xl font-black mb-2">PAN INDIA</p>
                  <p className="font-bold text-blue-100">Coverage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>WHO WE ARE</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className={`${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-700' : 'bg-gradient-to-br from-cyan-50 to-cyan-100'} rounded-3xl p-10 border-l-8 border-cyan-600 shadow-2xl transform hover:scale-105 transition-transform`}>
              <Briefcase className="w-14 h-14 text-cyan-400 mb-6" />
              <h3 className={`text-2xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>WHO WE ARE</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed font-medium`}>
                Youth Careers is a specialized manpower support company built for <span className={`font-black ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>speed, quality, and consistency</span>. We understand that hiring is a critical driver of business success.
              </p>
            </div>

            <div className={`${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-700' : 'bg-gradient-to-br from-sky-50 to-sky-100'} rounded-3xl p-10 border-l-8 border-sky-500 shadow-2xl transform hover:scale-105 transition-transform`}>
              <Target className="w-14 h-14 text-sky-400 mb-6" />
              <h3 className={`text-2xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>OUR VISION</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed font-medium`}>
                To redefine manpower support as a <span className={`font-black ${darkMode ? 'text-sky-400' : 'text-sky-600'}`}>strategic growth engine</span>, making hiring a competitive advantage, not a challenge.
              </p>
            </div>

            <div className={`${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-700' : 'bg-gradient-to-br from-blue-50 to-blue-100'} rounded-3xl p-10 border-l-8 border-blue-500 shadow-2xl transform hover:scale-105 transition-transform`}>
              <Rocket className="w-14 h-14 text-blue-400 mb-6" />
              <h3 className={`text-2xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>OUR MISSION</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed font-medium`}>
                To provide <span className={`font-black ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>intelligent, reliable, and fast</span> manpower solutions that empower businesses to grow without delays.
              </p>
            </div>
          </div>

          {/* Strategy */}
          <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-sky-600 rounded-3xl p-12 text-white shadow-2xl">
            <h3 className="text-4xl font-black mb-10 text-center uppercase">OUR WINNING STRATEGY</h3>
            <div className="grid md:grid-cols-5 gap-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-110 transition-transform">
                  <Target className="w-10 h-10" />
                </div>
                <h4 className="font-black text-sm mb-2 uppercase">PRECISION HIRING</h4>
                <p className="text-xs text-cyan-100">Culture & outcome focused</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-110 transition-transform">
                  <Users className="w-10 h-10" />
                </div>
                <h4 className="font-black text-sm mb-2 uppercase">TALENT ENGINE</h4>
                <p className="text-xs text-cyan-100">Always-ready candidates</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-110 transition-transform">
                  <Zap className="w-10 h-10" />
                </div>
                <h4 className="font-black text-sm mb-2 uppercase">SPEED + STRUCTURE</h4>
                <p className="text-xs text-cyan-100">System-backed delivery</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-110 transition-transform">
                  <TrendingUp className="w-10 h-10" />
                </div>
                <h4 className="font-black text-sm mb-2 uppercase">SCALABLE MODEL</h4>
                <p className="text-xs text-cyan-100">1 to 1000+ hires</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-110 transition-transform">
                  <Award className="w-10 h-10" />
                </div>
                <h4 className="font-black text-sm mb-2 uppercase">FOCUSED EXPERTISE</h4>
                <p className="text-xs text-cyan-100">Manpower specialists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={`py-20 px-6 ${darkMode ? 'bg-gradient-to-br from-gray-800 to-slate-800' : 'bg-gradient-to-br from-cyan-50 to-sky-50'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>OUR SERVICES</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Manpower Support */}
            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-2xl p-10 border-t-8 border-cyan-600 transform hover:scale-105 transition-transform`}>
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className={`text-3xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>MANPOWER SUPPORT</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 font-medium`}>
                End-to-end manpower support designed for businesses that need <span className={`${darkMode ? 'text-cyan-400' : 'text-cyan-600'} font-black`}>reliable and scalable</span> hiring solutions.
              </p>
              <div className={`${darkMode ? 'bg-gray-800' : 'bg-cyan-50'} rounded-2xl p-6`}>
                <h4 className={`font-black mb-4 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} text-lg uppercase`}>OUR CAPABILITIES:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Candidate sourcing and screening</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Bulk / volume hiring execution</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Fast turnaround hiring</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>PAN India manpower support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Customized hiring strategies</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Internship */}
            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-2xl p-10 border-t-8 border-sky-600 transform hover:scale-105 transition-transform`}>
              <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className={`text-3xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>HR RECRUITER INTERNSHIP</h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 font-medium`}>
                Building future recruitment professionals with <span className={`${darkMode ? 'text-sky-400' : 'text-sky-600'} font-black`}>real-world exposure</span> to the recruitment industry.
              </p>
              <div className={`${darkMode ? 'bg-gray-800' : 'bg-sky-50'} rounded-2xl p-6 mb-6`}>
                <h4 className={`font-black mb-4 ${darkMode ? 'text-sky-400' : 'text-sky-600'} text-lg uppercase`}>WHAT YOU GAIN:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Hands-on sourcing experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Real hiring process knowledge</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Interview coordination skills</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Official certification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-6 h-6 ${darkMode ? 'text-sky-400' : 'text-sky-600'} mt-0.5 flex-shrink-0`} />
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Full-time opportunity</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-xl p-5 text-center font-black shadow-lg uppercase">
                🚀 START YOUR RECRUITMENT CAREER TODAY!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>WHY CHOOSE US</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto rounded-full mb-6"></div>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto font-bold`}>
              YOUR TRUSTED EXECUTION PARTNER IN BUSINESS GROWTH
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Target className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="font-black text-xl mb-3 uppercase">EXECUTION-FOCUSED</h3>
              <p className="text-cyan-100 font-medium">Precision-driven hiring that delivers results</p>
            </div>

            <div className="group bg-gradient-to-br from-sky-500 to-cyan-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Zap className="w-8 h-8 text-sky-600" />
              </div>
              <h3 className="font-black text-xl mb-3 uppercase">FAST & RELIABLE</h3>
              <p className="text-sky-100 font-medium">Quick turnaround with quality assurance</p>
            </div>

            <div className="group bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-black text-xl mb-3 uppercase">STRONG NETWORK</h3>
              <p className="text-blue-100 font-medium">Access to top talent across India</p>
            </div>

            <div className="group bg-gradient-to-br from-cyan-600 to-sky-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <TrendingUp className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="font-black text-xl mb-3 uppercase">SCALABLE SOLUTIONS</h3>
              <p className="text-cyan-100 font-medium">From 1 to 1000+ with same efficiency</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className={`py-20 px-6 ${darkMode ? 'bg-gradient-to-br from-gray-800 to-slate-800' : 'bg-gradient-to-br from-cyan-50 to-sky-50'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>CLIENT SUCCESS STORIES</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto rounded-full mb-6"></div>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto font-bold`}>
              HEAR FROM BUSINESSES WHO TRUST US
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-shadow border-l-8 border-cyan-500`}>
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              </div>
              <Quote className={`w-12 h-12 ${darkMode ? 'text-gray-700' : 'text-cyan-200'} mb-4`} />
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed font-medium`}>
                "Youth Careers delivered exceptional candidates within 48 hours. Their understanding of our requirements was spot-on. Highly recommend for fast, quality hiring!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-lg">
                  RS
                </div>
                <div>
                  <p className={`font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>RAJESH SHARMA</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>HR Manager, Tech Solutions Ltd</p>
                </div>
              </div>
            </div>

            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-shadow border-l-8 border-sky-500`}>
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              </div>
              <Quote className={`w-12 h-12 ${darkMode ? 'text-gray-700' : 'text-sky-200'} mb-4`} />
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed font-medium`}>
                "As a fresh graduate, Youth Careers helped me land my first HR role. Their internship program gave me real industry experience and confidence!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-black text-lg">
                  PK
                </div>
                <div>
                  <p className={`font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>PRIYA KRISHNAN</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>HR Recruiter, Bangalore</p>
                </div>
              </div>
            </div>

            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-shadow border-l-8 border-blue-500`}>
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              </div>
              <Quote className={`w-12 h-12 ${darkMode ? 'text-gray-700' : 'text-blue-200'} mb-4`} />
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed font-medium`}>
                "We needed to scale our team from 10 to 50 in 2 months. Youth Careers made it happen seamlessly. True execution partners!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-black text-lg">
                  AV
                </div>
                <div>
                  <p className={`font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>AMIT VERMA</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Operations Head, Logistics Co</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className={`py-20 px-6 ${darkMode ? 'bg-gradient-to-r from-black via-gray-900 to-black' : 'bg-gradient-to-r from-gray-900 via-cyan-900 to-blue-900'} text-white`}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-8 uppercase">OUR PHILOSOPHY</h2>
          <p className="text-4xl font-black mb-12 text-sky-300">
            Workforce is not a resource.<br />It is an ADVANTAGE.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-cyan-400 transform hover:scale-105 transition-transform">
              <CheckCircle className="w-8 h-8 mb-3 text-cyan-300" />
              <p className="font-bold text-lg uppercase">Hiring as a STRATEGIC function</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-sky-400 transform hover:scale-105 transition-transform">
              <CheckCircle className="w-8 h-8 mb-3 text-sky-300" />
              <p className="font-bold text-lg uppercase">LONG-TERM fit over quick closures</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-blue-400 transform hover:scale-105 transition-transform">
              <CheckCircle className="w-8 h-8 mb-3 text-blue-300" />
              <p className="font-bold text-lg uppercase">SPEED + QUALITY co-exist</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-sky-400 transform hover:scale-105 transition-transform">
              <CheckCircle className="w-8 h-8 mb-3 text-sky-300" />
              <p className="font-bold text-lg uppercase">CONSISTENCY over promises</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>GET IN TOUCH</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto rounded-full mb-6"></div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'} uppercase`}>Let's Build Your Workforce Together!</p>
          </div>

          <div className={`${darkMode ? 'bg-gradient-to-br from-gray-800 to-slate-800 border-4 border-gray-700' : 'bg-gradient-to-br from-cyan-50 to-blue-50 border-4 border-cyan-200'} rounded-3xl p-10 shadow-2xl`}>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl p-6 shadow-lg flex items-center gap-4 transform hover:scale-105 transition-transform`}>
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'} uppercase`}>Kevin Jack</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Contact Person</p>
                </div>
              </div>
              <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl p-6 shadow-lg flex items-center gap-4 transform hover:scale-105 transition-transform`}>
                <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>9591395936</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Phone Number</p>
                </div>
              </div>
              <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl p-6 shadow-lg flex items-center gap-4 transform hover:scale-105 transition-transform`}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Youth.careers.in</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Website</p>
                </div>
              </div>
              <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl p-6 shadow-lg flex items-center gap-4 transform hover:scale-105 transition-transform`}>
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className={`font-black text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Bangalore, India</p>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Location</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-600 text-white rounded-2xl p-8 text-center shadow-xl transform hover:scale-105 transition-transform">
                <Briefcase className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-black text-xl mb-3 uppercase">FOR EMPLOYERS</h3>
                <p className="mb-6 text-cyan-100 font-medium">Scale with confidence</p>
                <button className="bg-white text-cyan-600 px-8 py-3 rounded-xl font-black hover:bg-cyan-50 transition-colors shadow-lg uppercase w-full">
                  PARTNER NOW
                </button>
              </div>
              <div className="bg-gradient-to-br from-sky-500 to-cyan-500 text-white rounded-2xl p-8 text-center shadow-xl transform hover:scale-105 transition-transform">
                <Rocket className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-black text-xl mb-3 uppercase">FOR CANDIDATES</h3>
                <p className="mb-6 text-sky-100 font-medium">Launch your career</p>
                <button className="bg-white text-sky-600 px-8 py-3 rounded-xl font-black hover:bg-sky-50 transition-colors shadow-lg uppercase w-full">
                  JOIN US
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gradient-to-r from-black to-gray-900' : 'bg-gradient-to-r from-gray-900 to-cyan-900'} text-white py-10 px-6`}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-bold text-cyan-300 text-lg mb-2 uppercase">© 2026 Youth Careers. All rights reserved.</p>
          <p className={`${darkMode ? 'text-gray-500' : 'text-gray-400'} font-medium`}>Your trusted execution partner in business growth.</p>
        </div>
      </footer>
    </div>
  );
}