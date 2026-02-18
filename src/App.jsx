import PixelTracker from './components/PixelTracker';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Portfolio from './components/Portfolio';
import VideoCarousel from './components/VideoCarousel';
import Process from './components/Process';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <div className="app-container">
      <PixelTracker />
      <Hero />
      <Problem />
      <Solution />
      <Portfolio />
      <VideoCarousel />
      <Process />
      <FinalCTA />

      <footer style={{
        padding: '2rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: '#666',
        background: '#050505',
        borderTop: '1px solid #111'
      }}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} LID AI Growth. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
