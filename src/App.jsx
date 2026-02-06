import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Flowcharts from './components/Flowcharts';
import Metrics from './components/Metrics';
import LogoSlider from './components/LogoSlider';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Flowcharts />
      <Metrics />
      <LogoSlider />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  );
}

export default App;
