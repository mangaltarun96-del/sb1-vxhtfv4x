import { Users, Award, Target, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Accurate financial management with attention to every detail.',
    },
    {
      icon: Heart,
      title: 'Dedication',
      description: 'Committed to your business growth and success.',
    },
    {
      icon: Award,
      title: 'Expertise',
      description: 'Years of experience in Indian financial compliances.',
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'We work as an extension of your team.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-emerald-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              About Cazflo
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Your Trusted Partner in
              <span className="text-emerald-600"> Financial Excellence</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Cazflo is a team of dedicated financial professionals specializing in
              comprehensive financial services for Indian businesses. We understand the unique
              challenges faced by proprietors and small-to-medium enterprises in navigating
              India's complex regulatory landscape.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our mission is to simplify your financial operations, ensure complete compliance
              with GST, TDS, and Income Tax regulations, and help you focus on what matters most -
              growing your business. We believe in creating value through process optimization
              and strategic financial planning.
            </p>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{value.title}</h3>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 relative z-10">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mx-auto flex items-center justify-center mb-4">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Expert Team</h3>
                <p className="text-gray-600">Qualified professionals at your service</p>
              </div>

              <div className="space-y-4">
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Chartered Accountants</span>
                    <span className="text-emerald-600 font-bold">5+</span>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Tax Consultants</span>
                    <span className="text-blue-600 font-bold">8+</span>
                  </div>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Accounting Specialists</span>
                    <span className="text-emerald-600 font-bold">12+</span>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Years Combined Experience</span>
                    <span className="text-blue-600 font-bold">75+</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                <p className="text-sm text-gray-500 mb-3">Certifications & Memberships</p>
                <div className="flex justify-center gap-2 flex-wrap">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    ICAI
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    GST Practitioner
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    ISO Certified
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-emerald-200 to-blue-200 rounded-3xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-100 rounded-full opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
