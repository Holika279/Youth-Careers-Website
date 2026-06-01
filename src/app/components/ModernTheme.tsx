import { Phone, Mail, MapPin, CheckCircle, Users, Zap, Target, TrendingUp, Award, Clock, Star, Quote, Building2, Menu, X } from 'lucide-react';
import logo from '../../imports/WhatsApp_Image_2026-04-22_at_6.42.17_PM__2_.jpeg';
import { useState } from 'react';

export function ModernTheme() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Youth Careers" className="h-12 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">Home</a>
              <a href="#about" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">About Us</a>
              <a href="#services" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">Services</a>
              <a href="#why-choose-us" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">Why Choose Us</a>
              <a href="#testimonials" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">Testimonials</a>
              <a href="#contact" className="bg-cyan-500 text-white px-6 py-2.5 rounded-full hover:bg-cyan-600 transition-colors font-medium">Contact Us</a>
            </nav>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
              {mobileMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
              <a href="#home" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium py-2">Home</a>
              <a href="#about" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium py-2">About Us</a>
              <a href="#services" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium py-2">Services</a>
              <a href="#why-choose-us" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium py-2">Why Choose Us</a>
              <a href="#testimonials" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium py-2">Testimonials</a>
              <a href="#contact" className="bg-cyan-500 text-white px-6 py-2.5 rounded-full hover:bg-cyan-600 transition-colors font-medium text-center">Contact Us</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-cyan-50 via-blue-50 to-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4">
                <span className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold">
                  Connecting Skills with Success
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Building Your <span className="text-cyan-600">Dream Team</span>
              </h1>
              <p className="text-xl text-gray-600 mb-4 leading-relaxed">
                Reliable Manpower Support. Engineered for Growth.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Youth Careers is your trusted HR partner, specializing in manpower services and recruitment services. We connect talented professionals with growing organizations across India.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="bg-cyan-500 text-white px-8 py-4 rounded-full hover:bg-cyan-600 transition-all shadow-lg hover:shadow-xl font-semibold">
                  Get Started
                </a>
                <a href="#services" className="bg-white text-cyan-600 px-8 py-4 rounded-full hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl font-semibold border-2 border-cyan-500">
                  Our Services
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-cyan-600" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-2xl">500+</p>
                        <p className="text-cyan-100 text-sm">Successful Placements</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-cyan-600" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-2xl">100+</p>
                        <p className="text-cyan-100 text-sm">Partner Companies</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <Award className="w-6 h-6 text-cyan-600" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-2xl">98%</p>
                        <p className="text-cyan-100 text-sm">Client Satisfaction</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">About Us</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-cyan-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-cyan-600">Who We Are</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Youth Careers is a specialized manpower support company built for speed, quality, and consistency.
                We understand that hiring is not just an operational requirement — it is a critical driver of business success.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our approach focuses on aligning the right talent with the right opportunity, ensuring both performance
                and long-term value. We operate with a clear focus: Deliver the right people, at the right time, with
                zero compromise on quality.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                To redefine manpower support as a strategic growth engine, not just a hiring function. We envision
                a future where companies scale effortlessly with a workforce that is agile, aligned, and performance-driven
                — making hiring a competitive advantage, not a challenge.
              </p>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide intelligent, reliable, and fast manpower solutions that empower businesses to grow without
                delays. At the same time, we are committed to creating real career opportunities, helping individuals
                step into the workforce with confidence and clarity.
              </p>
            </div>
          </div>

          {/* Strategy Grid */}
          <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-8 text-center">Our Strategy</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Target className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Precision-Driven Hiring</h4>
                <p className="text-sm text-cyan-100">
                  We deeply understand client requirements — not just roles, but expectations, culture, and outcomes.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Users className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Always-Active Talent Engine</h4>
                <p className="text-sm text-cyan-100">
                  We maintain a ready and continuously growing pool of candidates, ensuring immediate deployment.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Zap className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Speed with Structure</h4>
                <p className="text-sm text-cyan-100">
                  Our fast turnaround is backed by a strong system — not guesswork.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <TrendingUp className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Scalable Hiring Model</h4>
                <p className="text-sm text-cyan-100">
                  From individual roles to bulk hiring, we deliver with the same level of efficiency and control.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Award className="w-10 h-10 mb-4" />
                <h4 className="font-bold text-lg mb-2">Focused Expertise</h4>
                <p className="text-sm text-cyan-100">
                  We specialize purely in manpower support — allowing us to operate with clarity and depth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Services</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Manpower Support */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Manpower Support</h3>
              <p className="text-gray-700 mb-6">
                We provide end-to-end manpower support designed for businesses that need reliable and scalable hiring solutions.
              </p>
              <h4 className="font-semibold mb-3 text-gray-900">Our Capabilities:</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Candidate sourcing and screening</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Bulk / volume hiring execution</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Fast turnaround hiring</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">PAN India manpower support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Customized hiring strategies</span>
                </li>
              </ul>
            </div>

            {/* Internship Program */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">HR Recruiter Internship</h3>
              <p className="text-gray-700 mb-6">
                At Youth Careers, we believe in building future recruitment professionals. Our internship program
                is designed to provide real-world exposure to the recruitment industry.
              </p>
              <h4 className="font-semibold mb-3 text-gray-900">What You Will Gain:</h4>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Hands-on experience in sourcing and screening</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Understanding of real hiring processes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Interview coordination skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Internship certification</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Performance-based full-time opportunity</span>
                </li>
              </ul>
              <div className="bg-cyan-50 rounded-lg p-4">
                <p className="text-cyan-800 font-semibold">👉 Start your career in recruitment with real experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Choose Youth Careers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We position ourselves as a trusted execution partner in business growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900 text-center">Execution-Focused Approach</h3>
              <p className="text-gray-600 text-center">Precision-driven hiring that delivers results</p>
            </div>

            <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900 text-center">Fast & Reliable Support</h3>
              <p className="text-gray-600 text-center">Quick turnaround with quality assurance</p>
            </div>

            <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900 text-center">Strong Candidate Network</h3>
              <p className="text-gray-600 text-center">Access to top talent across India</p>
            </div>

            <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900 text-center">Scalable Solutions</h3>
              <p className="text-gray-600 text-center">From 1 to 1000+ hires with same efficiency</p>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-10 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">Dedicated Recruitment Expertise</h3>
            <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
              We specialize purely in manpower support — allowing us to operate with clarity and depth
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-gradient-to-br from-gray-50 to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Client Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from businesses and candidates who have experienced our commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </div>
              <Quote className="w-10 h-10 text-cyan-200 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Youth Careers delivered exceptional candidates within 48 hours. Their understanding of our requirements was spot-on. Highly recommend for fast, quality hiring!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  RS
                </div>
                <div>
                  <p className="font-bold text-gray-900">Rajesh Sharma</p>
                  <p className="text-sm text-gray-600">HR Manager, Tech Solutions Ltd</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </div>
              <Quote className="w-10 h-10 text-cyan-200 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed">
                "As a fresh graduate, Youth Careers helped me land my first HR role. Their internship program gave me real industry experience and confidence!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  PK
                </div>
                <div>
                  <p className="font-bold text-gray-900">Priya Krishnan</p>
                  <p className="text-sm text-gray-600">HR Recruiter, Bangalore</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </div>
              <Quote className="w-10 h-10 text-cyan-200 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed">
                "We needed to scale our team from 10 to 50 in 2 months. Youth Careers made it happen seamlessly. True execution partners!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  AV
                </div>
                <div>
                  <p className="font-bold text-gray-900">Amit Verma</p>
                  <p className="text-sm text-gray-600">Operations Head, Logistics Co</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6 bg-gradient-to-br from-cyan-600 to-cyan-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Our Philosophy</h2>
          <p className="text-3xl font-bold mb-8">Workforce is not a resource. It is an advantage.</p>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <CheckCircle className="w-6 h-6 mb-2" />
              <p>We treat hiring as a strategic function</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <CheckCircle className="w-6 h-6 mb-2" />
              <p>We focus on long-term fit, not short-term closures</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <CheckCircle className="w-6 h-6 mb-2" />
              <p>We believe speed and quality must co-exist</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <CheckCircle className="w-6 h-6 mb-2" />
              <p>We value consistency over promises</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Contact Us</h2>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <p className="text-xl text-center mb-8 text-gray-700">Let's Build Your Workforce</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg">
                <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Kevin Jack</p>
                  <p className="text-gray-600">Contact Person</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg">
                <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">9591395936</p>
                  <p className="text-gray-600">Phone</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg">
                <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Youth.careers.in</p>
                  <p className="text-gray-600">Website</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg">
                <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Bangalore, India</p>
                  <p className="text-gray-600">Location</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-6 text-center">
                <h3 className="font-bold text-lg mb-2 text-gray-900">For Employers</h3>
                <p className="text-gray-700 mb-4">Scale Your Workforce with Confidence</p>
                <button className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700 transition-colors">
                  Partner with Us
                </button>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 text-center">
                <h3 className="font-bold text-lg mb-2 text-gray-900">For Candidates</h3>
                <p className="text-gray-700 mb-4">Build Your Career with Us</p>
                <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  Explore Opportunities
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2026 Youth Careers. All rights reserved.</p>
          <p className="text-gray-500 mt-2">We don't aim to be just another vendor — we position ourselves as a trusted execution partner in business growth.</p>
        </div>
      </footer>
    </div>
  );
}