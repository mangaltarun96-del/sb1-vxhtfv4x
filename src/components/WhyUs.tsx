import { CheckCircle, Shield, Clock, Headphones, TrendingUp, Zap } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: '100% Compliance Guarantee',
    description: 'We ensure all your GST, TDS, and Income Tax filings are accurate and on time, protecting you from penalties.',
  },
  {
    icon: Clock,
    title: 'Timely Service Delivery',
    description: 'Never miss a deadline. We proactively manage all your compliance dates and filings.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Get a dedicated relationship manager who understands your business and is always available.',
  },
  {
    icon: TrendingUp,
    title: 'Business Growth Focus',
    description: 'Beyond compliance, we provide strategic insights to improve your financial health and profitability.',
  },
  {
    icon: Zap,
    title: 'Process Optimization',
    description: 'We set up efficient accounting systems and workflows that save time and reduce errors.',
  },
  {
    icon: CheckCircle,
    title: 'Transparent Pricing',
    description: 'No hidden charges. Clear, upfront pricing with flexible plans for businesses of all sizes.',
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            The Cazflo Advantage
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We go beyond traditional accounting to become true partners in your business success.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-emerald-200 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-20 bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 sm:p-12 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            How We Compare
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-4 text-left text-gray-600 font-medium">Feature</th>
                  <th className="py-4 px-4 text-center text-emerald-600 font-bold">Cazflo</th>
                  <th className="py-4 px-4 text-center text-gray-400 font-medium">Others</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-4 px-4 text-gray-700">Dedicated Account Manager</td>
                  <td className="py-4 px-4 text-center"><CheckCircle className="w-6 h-6 text-emerald-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><span className="text-gray-400">Sometimes</span></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">GST Reconciliation</td>
                  <td className="py-4 px-4 text-center"><CheckCircle className="w-6 h-6 text-emerald-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><span className="text-gray-400">Extra Cost</span></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Deadline Reminders</td>
                  <td className="py-4 px-4 text-center"><CheckCircle className="w-6 h-6 text-emerald-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><span className="text-gray-400">No</span></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Business Advisory Support</td>
                  <td className="py-4 px-4 text-center"><CheckCircle className="w-6 h-6 text-emerald-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><span className="text-gray-400">Limited</span></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Process Documentation</td>
                  <td className="py-4 px-4 text-center"><CheckCircle className="w-6 h-6 text-emerald-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><span className="text-gray-400">No</span></td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700">Transparent Pricing</td>
                  <td className="py-4 px-4 text-center"><CheckCircle className="w-6 h-6 text-emerald-500 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><span className="text-gray-400">Variable</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
