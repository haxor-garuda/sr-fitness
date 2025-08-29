import React from 'react';
import { Check, Star } from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹1,999",
      period: "/month",
      description: "Perfect for beginners starting their fitness journey",
      features: [
        "Access to gym equipment",
        "Basic workout guidance",
        "Locker facility",
        "Monday to Friday access",
        "Basic health assessment"
      ],
      color: "from-gray-500 to-gray-600",
      popular: false
    },
    {
      name: "Premium",
      price: "₹2,999",
      period: "/month",
      description: "Most popular choice for serious fitness enthusiasts",
      features: [
        "24/7 gym access",
        "All group classes included",
        "Personal trainer consultation",
        "Nutrition guidance",
        "Locker + towel service",
        "Guest pass (2/month)"
      ],
      color: "from-orange-500 to-red-500",
      popular: true
    },
    {
      name: "Elite",
      price: "₹4,999",
      period: "/month",
      description: "Ultimate fitness experience with premium services",
      features: [
        "Everything in Premium",
        "Dedicated personal trainer",
        "Custom meal plans",
        "Recovery & spa services",
        "Priority class booking",
        "Unlimited guest passes",
        "Body composition analysis"
      ],
      color: "from-purple-500 to-pink-500",
      popular: false
    }
  ];

  return (
    <section id="plans" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Membership <span className="text-orange-500">Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan that fits your fitness goals and lifestyle. All plans come with our satisfaction guarantee.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`relative bg-white rounded-3xl p-8 shadow-lg border-2 ${plan.popular ? 'border-orange-500 transform scale-105' : 'border-gray-200'} transition-all duration-300 hover:shadow-2xl`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 px-6 rounded-2xl font-semibold text-white bg-gradient-to-r ${plan.color} hover:shadow-lg transition-all duration-200 transform hover:scale-105`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;