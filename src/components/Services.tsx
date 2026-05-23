import { BookOpen, Calculator, FileText, Building2, ClipboardCheck, TrendingUp, Receipt, PieChart, Settings } from 'lucide-react';

const services = [
  {
    icon: BookOpen,
    title: 'Bookkeeping Services',
    description: 'Accurate and timely recording of financial transactions. We maintain your books with precision, ensuring compliance with Indian accounting standards.',
    color: 'emerald',
  },
  {
    icon: Calculator,
    title: 'Accounting Services',
    description: 'Complete accounting solutions including preparation of financial statements, trial balance, profit & loss accounts, and balance sheets.',
    color: 'blue',
  },
  {
    icon: Receipt,
    title: 'GST Compliance',
    description: 'End-to-end GST services including registration, monthly/quarterly returns, annual filing, and GST audit support. Stay compliant, avoid penalties.',
    color: 'emerald',
  },
  {
    icon: FileText,
    title: 'TDS Returns',
    description: 'Timely TDS filing and compliance. We handle all TDS-related filings, corrections, and reconciliation to ensure smooth operations.',
    color: 'blue',
  },
  {
    icon: PieChart,
    title: 'Income Tax Filing',
    description: 'Expert ITR filing for individuals and businesses. Tax planning, assessment handling, and compliance with Income Tax Act provisions.',
    color: 'emerald',
  },
  {
    icon: Building2,
    title: 'Business Registration',
    description: 'Complete support for Sole Proprietorship, Partnership, LLP, and Private Limited company registration. PAN, TAN, and other registrations.',
    color: 'blue',
  },
  {
    icon: Settings,
    title: 'Business Process Setup',
    description: 'Streamline your operations with proper accounting systems, internal controls, and SOPs tailored for Indian SMEs and proprietors.',
    color: 'emerald',
  },
  {
    icon: TrendingUp,
    title: 'Financial Advisory',
    description: 'Strategic financial advice to improve profitability, optimize cash flow, and scale your business sustainably.',
    color: 'blue',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_25%_25%,_#10b981_0%,_transparent_50%)]"></div>
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_75%_75%,_#3b82f6_0%,_transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Financial Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From daily bookkeeping to complex tax compliances, we provide end-to-end financial services
            tailored for Indian businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const colorClass = service.color === 'emerald' ? 'emerald' : 'blue';
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
                    colorClass === 'emerald'
                      ? 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
                      : 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -right-10 -top-10 w-40 h-40 border-4 border-white rounded-full"></div>
            <div className="absolute -left-10 -bottom-10 w-60 h-60 border-4 border-white rounded-full"></div>
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Need a Custom Solution?
              </h3>
              <p className="text-emerald-100 text-lg">
                Let us design a financial package tailored to your business needs.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-white text-emerald-700 rounded-full font-semibold text-lg hover:bg-emerald-50 transition-all duration-300 shadow-lg whitespace-nowrap"
            >
              <ClipboardCheck className="w-5 h-5 mr-2" />
              Get Custom Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
