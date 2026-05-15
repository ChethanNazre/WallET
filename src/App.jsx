import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Logos from './components/Logos';
import Showcase from './components/Showcase';
import Features from './components/Features';
import Testimonial from './components/Testimonial';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Logos />
      <Showcase />
      <Features />
      <Testimonial />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;