import React from 'react';
import { Award, Users, Clock } from 'lucide-react';

const Trainers = () => {
  const trainers = [
    {
      name: "Priya Sharma",
      specialty: "Strength & Conditioning",
      experience: "8 Years",
      image: "https://images.pexels.com/photos/3775540/pexels-photo-3775540.jpeg?auto=compress&cs=tinysrgb&w=400",
      certifications: ["ACSM Certified", "Nutrition Specialist"],
      clients: "100+"
    },
    {
      name: "Rajesh Kumar",
      specialty: "CrossFit & HIIT",
      experience: "6 Years",
      image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400",
      certifications: ["CrossFit Level 2", "Sports Performance"],
      clients: "80+"
    },
    {
      name: "Anita Patel",
      specialty: "Yoga & Pilates",
      experience: "10 Years",
      image: "https://images.pexels.com/photos/3823063/pexels-photo-3823063.jpeg?auto=compress&cs=tinysrgb&w=400",
      certifications: ["200hr YTT", "Pilates Instructor"],
      clients: "150+"
    },
    {
      name: "Vikram Singh",
      specialty: "Bodybuilding & Nutrition",
      experience: "12 Years",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400",
      certifications: ["IFBB Pro", "Certified Nutritionist"],
      clients: "200+"
    }
  ];

  return (
    <section id="trainers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Expert <span className="text-orange-500">Trainers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from certified professionals who are passionate about helping you achieve your fitness goals safely and effectively.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{trainer.name}</h3>
                <p className="text-orange-500 font-semibold mb-4">{trainer.specialty}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-orange-500" />
                    {trainer.experience} Experience
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-2 text-orange-500" />
                    {trainer.clients} Clients Trained
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="w-4 h-4 mr-2 text-orange-500" />
                    {trainer.certifications.join(", ")}
                  </div>
                </div>

                <button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-2xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200">
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;