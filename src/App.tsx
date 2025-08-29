import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Plans from './components/Plans';
import Trainers from './components/Trainers';
import Facilities from './components/Facilities';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Plans />
      <Trainers />
      <Facilities />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;