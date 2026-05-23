import { Calculator, TrendingUp, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Bookkeeping Services',
    'GST Compliance',
    'TDS Returns',
    'Income Tax Filing',
    'Business Registration',
    'Financial Advisory',
  ];

  const usefulLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Refund Policy', href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="relative">
                <Calculator className="w-10 h-10 text-emerald-400" />
                <TrendingUp className="w-5 h-5 absolute -top-1 -right-1 text-blue-400" />
              </div>
              <span className="text-2xl font-bold">
                <span className="text-emerald-400">Caz</span>
                <span className="text-blue-400">flo</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner for comprehensive financial services. We help Indian businesses
              simplify their accounting, GST, TDS, and Income Tax compliances.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 text-emerald-400" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 text-emerald-400" />
                <span>info@cazflo.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 relative inline-block">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-emerald-500"></div>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors duration-200 inline-flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-emerald-400 group-hover:w-4 transition-all duration-200 mr-0"></span>
                    <span className="group-hover:pl-3 transition-all duration-200">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 relative inline-block">
              Our Services
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-blue-500"></div>
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 inline-flex items-center group"
                  >
                    <span className="w-0 h-0.5 bg-blue-400 group-hover:w-4 transition-all duration-200 mr-0"></span>
                    <span className="group-hover:pl-3 transition-all duration-200">{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Useful Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 relative inline-block">
              Stay Updated
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-emerald-500"></div>
            </h3>
            <p className="text-gray-400 mb-4">
              Get updates on tax changes and compliance deadlines.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none transition-colors duration-200"
              />
              <button className="w-full py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors duration-200">
                Subscribe
              </button>
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-semibold text-gray-500 mb-3">Legal</h4>
              <ul className="space-y-2">
                {usefulLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-emerald-400 transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Cazflo. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <span>Made with care in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
