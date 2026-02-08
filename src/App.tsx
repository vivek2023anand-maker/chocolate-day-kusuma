import Hero from './components/Hero';
import Reasons from './components/Reasons';
import ChocolateBox from './components/ChocolateBox';
//import Memory from './components/Memory';
import FinalSurprise from './components/FinalSurprise';
import ChocolateDrip from './components/ChocolateDrip';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream via-white to-cream overflow-x-hidden">
      <ChocolateDrip />

      <Hero />

      <Reasons />

      <ChocolateBox />

      <FinalSurprise />

      <footer className="bg-chocolate-dark text-cream py-8 text-center">
        <p className="text-sm md:text-base font-light tracking-widest">
          ⚠️ Warning: Excessive sweetness detected. Source: Kusuma. ❤️
        </p>
      </footer>
    </div>
  );
}

export default App;
