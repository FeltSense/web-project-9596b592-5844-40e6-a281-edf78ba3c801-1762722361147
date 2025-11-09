'use client';

import { Check, Shield, Clock, Heart } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Quality healthcare shouldn't be complicated. Our membership plan gives you access to comprehensive care at an affordable price.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl p-12 shadow-2xl border-2 border-blue-100">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Pricing */}
              <div>
                <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  Most Popular
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">
                  Healthcare Membership
                </h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-6xl font-bold text-blue-600">$29</span>
                  <span className="text-2xl text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Get unlimited access to our healthcare services with our affordable monthly membership. No hidden fees, no surprises.
                </p>
                <a
                  href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 text-white text-center px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-300 hover:shadow-xl font-semibold text-lg"
                >
                  Get Started Now
                </a>
              </div>

              {/* Right Side - Features */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">Unlimited Consultations</div>
                    <div className="text-gray-600">24/7 access to healthcare professionals</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">Preventive Care</div>
                    <div className="text-gray-600">Annual check-ups and health screenings</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">Prescription Discounts</div>
                    <div className="text-gray-600">Save up to 80% on medications</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">Priority Scheduling</div>
                    <div className="text-gray-600">Skip the wait with priority appointments</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={16} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">Family Coverage</div>
                    <div className="text-gray-600">Add family members at discounted rates</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-blue-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="text-white" size={24} />
                </div>
                <div className="font-semibold text-gray-900">Secure Payment</div>
                <div className="text-sm text-gray-600">256-bit SSL encrypted</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Clock className="text-white" size={24} />
                </div>
                <div className="font-semibold text-gray-900">Cancel Anytime</div>
                <div className="text-sm text-gray-600">No long-term commitment</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Heart className="text-white" size={24} />
                </div>
                <div className="font-semibold text-gray-900">Money-Back</div>
                <div className="text-sm text-gray-600">30-day guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}