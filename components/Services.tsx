'use client';

import { Stethoscope, Heart, Activity, Users, Clock, Shield } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'Primary Care',
    description: 'Comprehensive primary care services for all ages. Regular check-ups, preventive care, and ongoing health management.',
    color: 'blue'
  },
  {
    icon: Heart,
    title: 'Cardiology',
    description: 'Advanced cardiac care with state-of-the-art diagnostics. Heart health monitoring and specialized treatment plans.',
    color: 'red'
  },
  {
    icon: Activity,
    title: 'Diagnostics',
    description: 'Cutting-edge diagnostic services with rapid results. Lab work, imaging, and comprehensive health screenings.',
    color: 'green'
  },
  {
    icon: Users,
    title: 'Family Medicine',
    description: 'Complete healthcare for your entire family. From pediatrics to geriatrics, we care for all generations.',
    color: 'purple'
  },
  {
    icon: Clock,
    title: 'Urgent Care',
    description: '24/7 urgent care services for non-emergency situations. Quick, professional care when you need it most.',
    color: 'orange'
  },
  {
    icon: Shield,
    title: 'Preventive Care',
    description: 'Proactive health management and wellness programs. Stay healthy with regular screenings and lifestyle guidance.',
    color: 'teal'
  }
];

const colorClasses = {
  blue: 'from-blue-500 to-blue-600',
  red: 'from-red-500 to-red-600',
  green: 'from-green-500 to-green-600',
  purple: 'from-purple-500 to-purple-600',
  orange: 'from-orange-500 to-orange-600',
  teal: 'from-teal-500 to-teal-600'
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Comprehensive Healthcare Services
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            From routine check-ups to specialized care, we offer a full range of medical services to keep you and your family healthy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses[service.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}