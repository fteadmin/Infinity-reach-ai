import React from 'react';
import { Code, Palette, Search, Smartphone, Globe, BarChart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="h-10 w-10 text-blue-500" />,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies and best practices.",
      features: ["Responsive Design", "Fast Performance", "SEO Optimized", "Secure & Reliable"]
    },
    {
      icon: <Palette className="h-10 w-10 text-blue-500" />,
      title: "UI/UX Design",
      description: "Beautiful, user-friendly designs that enhance user experience and drive engagement.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"]
    },
    {
      icon: <Search className="h-10 w-10 text-blue-500" />,
      title: "SEO Optimization",
      description: "Improve your search engine rankings and drive more organic traffic to your website.",
      features: ["Keyword Research", "On-Page SEO", "Technical SEO", "Content Strategy"]
    },
    {
      icon: <Smartphone className="h-10 w-10 text-blue-500" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      features: ["iOS Development", "Android Development", "Cross-Platform", "App Store Optimization"]
    },
    {
      icon: <Globe className="h-10 w-10 text-blue-500" />,
      title: "E-commerce",
      description: "Complete e-commerce solutions to help you sell online and grow your business.",
      features: ["Online Stores", "Payment Integration", "Inventory Management", "Analytics"]
    },
    {
      icon: <BarChart className="h-10 w-10 text-blue-500" />,
      title: "Digital Marketing",
      description: "Comprehensive marketing strategies to reach your audience and drive conversions.",
      features: ["Social Media Marketing", "Email Campaigns", "Content Marketing", "PPC Advertising"]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We offer comprehensive solutions to help your business grow and succeed 
            in today's competitive digital landscape.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We follow a proven methodology to ensure successful project delivery and client satisfaction.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "We understand your goals, requirements, and challenges." },
              { step: "02", title: "Strategy", description: "We develop a comprehensive plan tailored to your needs." },
              { step: "03", title: "Execution", description: "Our team brings your project to life with precision." },
              { step: "04", title: "Launch", description: "We deploy and monitor to ensure everything works perfectly." }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-xl font-bold mb-4">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{phase.title}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let's discuss how we can help you achieve your business goals with our expert services.
          </p>
          <a
            href="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block"
          >
            Get a Free Consultation
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;