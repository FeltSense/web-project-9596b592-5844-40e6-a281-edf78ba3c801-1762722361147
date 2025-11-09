'use client';

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'The care I received was exceptional. The staff was professional, compassionate, and truly listened to my concerns. I felt valued as a patient.'
  },
  {
    name: 'Michael Chen',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'Outstanding service from start to finish. The doctors are knowledgeable and take time to explain everything. Highly recommend to anyone seeking quality healthcare.'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'I\'ve been a patient for three years now, and the consistency in quality care is remarkable. They truly care about their patients\' wellbeing.'
  },
  {
    name: 'David Thompson',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'The urgent care service saved me when I needed it most. Fast, efficient, and professional. I can\'t thank the team enough for their excellent care.'
  },
  {
    name: 'Lisa Anderson',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    quote: 'As a busy mom, I appreciate the family-friendly approach. They care for my entire family with patience and expertise. Truly a five-star experience.'
  },
  {
    name: 'James Wilson',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'The preventive care program has transformed my health. The team is proactive, supportive, and genuinely invested in helping me live a healthier life.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Don't just take our word for it. Hear from the people who matter most – our patients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Quote className="text-white" size={24} />
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={18} />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}