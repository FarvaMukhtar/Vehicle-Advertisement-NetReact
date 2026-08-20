import LenisProvider from './components/LenisProvider';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Story from './components/Story';
import Amenities from './components/Amenities';
import Residences from './components/Residences';
import Location from './components/Location';
import Gallery from './components/Gallery';
import Enquire from './components/Enquire';
import Footer from './components/Footer';

function App() {
  return (
    <LenisProvider>
      <Navigation />
      <main>
        <Hero />
        <Story />
        <Amenities />
        <Residences />
        <Location />
        <Gallery />
        <Enquire />
      </main>
      <Footer />
    </LenisProvider>
  );
}

export default App;