import { ArrowRight, FileText, Calculator, BarChart3, Receipt } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-blue-50"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200 rounded-full blur-3xl"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-32 right-20 animate-float">
        <FileText className="w-16 h-16 text-emerald-300 opacity-50" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float delay-1000">
        <Calculator className="w-20 h-20 text-blue-300 opacity-50" />
      </div>
      <div className="absolute top-1/2 right-1/4 animate-float delay-500">
        <Receipt className="w-12 h-12 text-emerald-300 opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
              Trusted by 500+ Indian Businesses
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Simplify Your
              <span className="block text-emerald-600">Financial Journey</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl">
              Expert financial services for Indian businesses. From bookkeeping to GST compliance,
              we help proprietors and SMEs streamline processes and create lasting value.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                Get Free Consultation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-emerald-600 text-emerald-600 rounded-full font-semibold text-lg hover:bg-emerald-50 transition-all duration-300"
              >
                Explore Services
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Trusted by businesses across India</p>
              <div className="flex flex-wrap gap-6 items-center justify-center lg:justify-start">
                <div className="text-center">
                  <p className="text-3xl font-bold text-emerald-600">500+</p>
                  <p className="text-sm text-gray-600">Happy Clients</p>
                </div>
                <div className="text-center border-l border-gray-200 pl-6">
                  <p className="text-3xl font-bold text-blue-600">10+</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
                <div className="text-center border-l border-gray-200 pl-6">
                  <p className="text-3xl font-bold text-emerald-600">99%</p>
                  <p className="text-sm text-gray-600">Client Retention</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="hidden lg:block relative">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-8 h-8 text-emerald-600" />
                    <span className="font-semibold text-gray-800">Financial Overview</span>
                  </div>
                  <span className="text-sm text-gray-500">FY 2024-25</span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <p className="text-xs text-emerald-600 font-medium">GST Filed</p>
                    <p className="text-2xl font-bold text-emerald-700 mt-1">100%</p>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-xs text-blue-600 font-medium">TDS Return</p>
                    <p className="text-2xl font-bold text-blue-700 mt-1">Done</p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <p className="text-xs text-emerald-600 font-medium">ITR Status</p>
                    <p className="text-2xl font-bold text-emerald-700 mt-1">Filed</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl p-4 text-white">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm opacity-90">Business Growth</p>
                      <p className="text-2xl font-bold mt-1">+27%</p>
                    </div>
                    <ArrowRight className="w-10 h-10 opacity-80" />
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-gray-600">All compliances up to date</p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 animate-bounce-slow">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Receipt className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">GST Ready</p>
                  <p className="text-xs text-gray-500">Compliance Done</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
