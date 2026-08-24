import { AppProvider } from '@/context/AppContext';
import { useScrollReveal } from '@/hooks/useScroll';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Goals } from '@/components/Goals';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';

function Content() {
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={revealRef} className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Goals />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <Content />
    </AppProvider>
  );
}

export default App;
