import React from 'react';
import { Dumbbell, Heart, Users, Target, Clock, Zap, TrendingDown, Apple, User } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "Strength Training",
      description: "Build muscle and increase strength with our state-of-the-art equipment and expert guidance.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Cardio Workouts",
      description: "Improve cardiovascular health with our diverse range of cardio equipment and classes.",
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Group Classes",
      description: "Join energizing group fitness classes including yoga, pilates, zumba, and more.",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Personal Training",
      description: "Get personalized workout plans and one-on-one coaching from certified trainers.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Flexible Timing",
      description: "Train on your schedule with our 24/7 access and flexible membership options.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "HIIT Training",
      description: "High-intensity interval training sessions for maximum results in minimum time.",
      color: "from-red-500 to-pink-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover a comprehensive range of fitness services designed to help you achieve your health and wellness goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Strength Training</h3>
            <p className="text-gray-600">Build muscle and increase strength with our comprehensive strength training programs.</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Cardio</h3>
            <p className="text-gray-600">Improve cardiovascular health and endurance with our cardio training sessions.</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fat Loss Program</h3>
            <p className="text-gray-600">Specialized programs designed to help you lose fat and achieve your weight loss goals.</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <Apple className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Diet Solution</h3>
            <p className="text-gray-600">Personalized nutrition plans and dietary guidance to complement your fitness journey.</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <User className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Personal Training</h3>
            <p className="text-gray-600">One-on-one training sessions with certified personal trainers for maximum results.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;